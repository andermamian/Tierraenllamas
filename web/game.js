var rf=0,Oh=1,of=2;var Lr=1,wl=2,_a=3,as=0,si=1,li=2,ws=0,ba=1,Bh=2,zh=3,kh=4,lf=5;var As=100,cf=101,hf=102,uf=103,df=104,ff=200,pf=201,mf=202,gf=203,Hh=204,Vh=205,xf=206,vf=207,yf=208,_f=209,bf=210,Mf=211,Sf=212,Ef=213,Tf=214,Go=0,Wo=1,qo=2,ia=3,Xo=4,jo=5,Yo=6,$o=7,Al=0,wf=1,Af=2,Mn=0,Gh=1,Wh=2,qh=3,Ir=4,Xh=5,jh=6,Yh=7;var $h=300,kn=301,rs=302,Dr=303,Nr=304,Fn=1e3,xn=1001,Zo=1002,Gt=1003,Cl=1004;var Zh=1005;var di=1006,Cf=1007;var Hn=1008;var Li=1009,Jh=1010,Kh=1011,Ma=1012,Rl=1013,rn=1014,Ai=1015,ki=1016,Pl=1017,Ll=1018,Cs=1020,Qh=35902,eu=35899,tu=1021,iu=1022,on=1023,vn=1026,Sn=1027,Sa=1028,Il=1029,os=1030,Dl=1031;var Nl=1033,Fr=33776,Ur=33777,Or=33778,Br=33779,Fl=35840,Ul=35841,Ol=35842,Bl=35843,zl=36196,kl=37492,Hl=37496,Vl=37488,Gl=37489,zr=37490,Wl=37491,ql=37808,Xl=37809,jl=37810,Yl=37811,$l=37812,Zl=37813,Jl=37814,Kl=37815,Ql=37816,ec=37817,tc=37818,ic=37819,nc=37820,sc=37821,ac=36492,rc=36494,oc=36495,lc=36283,cc=36284,kr=36285,hc=36286;var Qa=2300,Jo=2301,Ho=2302,Sh=2303,Eh=2400,Th=2401,wh=2402;var Rf=3200;var Hr=0,Pf=1,Vn="",ui="srgb",er="srgb-linear",tr="linear",Ct="srgb";var Vo=7680;var Lf=519,If=512,Df=513,Nf=514,nu=515,Ff=516,Uf=517,su=518,au=519,ru=35044;var ou="300 es",Vi=2e3,na=2001;function A0(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var C0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(C0.Float16Array=Float16Array);function R0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ir(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Of(){let n=ir("canvas");return n.style.display="block",n}var md={},sa=null;function nr(...n){let e="THREE."+n.shift();sa?sa("log",e,...n):console.log(e,...n)}function Bf(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function $e(...n){n=Bf(n);let e="THREE."+n.shift();if(sa)sa("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ye(...n){n=Bf(n);let e="THREE."+n.shift();if(sa)sa("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Gi(...n){let e=n.join(" ");e in md||(md[e]=!0,$e(...n))}function zf(n,e,t){return new Promise(function(i,s){function a(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}setTimeout(a,t)})}var kf={[Go]:Go,[qo]:Yo,[Xo]:Xo,[ia]:jo,[Wo]:Wo,[Yo]:qo,[$o]:$o,[jo]:ia},yn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let a=s.indexOf(t);a!==-1&&s.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,e);e.target=null}}},xi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],gd=1234567,ea=Math.PI/180,vs=180/Math.PI;function Gn(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(xi[n&255]+xi[n>>8&255]+xi[n>>16&255]+xi[n>>24&255]+"-"+xi[e&255]+xi[e>>8&255]+"-"+xi[e>>16&15|64]+xi[e>>24&255]+"-"+xi[t&63|128]+xi[t>>8&255]+"-"+xi[t>>16&255]+xi[t>>24&255]+xi[i&255]+xi[i>>8&255]+xi[i>>16&255]+xi[i>>24&255]).toLowerCase()}function pt(n,e,t){return Math.max(e,Math.min(t,n))}function lu(n,e){return(n%e+e)%e}function P0(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function L0(n,e,t){return n!==e?(t-n)/(e-n):0}function Za(n,e,t){return(1-t)*n+t*e}function I0(n,e,t,i){return Za(n,e,1-Math.exp(-t*i))}function D0(n,e=1){return e-Math.abs(lu(n,e*2)-e)}function N0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function F0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function U0(n,e){return n+Math.floor(Math.random()*(e-n+1))}function O0(n,e){return n+Math.random()*(e-n)}function B0(n){return n*(.5-Math.random())}function z0(n){n!==void 0&&(gd=n);let e=gd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function k0(n){return n*ea}function H0(n){return n*vs}function V0(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function G0(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function Vr(n){return Math.pow(2,Math.floor(Math.log2(n)))}function W0(n,e,t,i,s){let a=Math.cos,r=Math.sin,o=a(t/2),l=r(t/2),c=a((e+i)/2),h=r((e+i)/2),u=a((e-i)/2),d=r((e-i)/2),f=a((i-e)/2),p=r((i-e)/2);switch(s){case"XYX":n.set(o*h,l*u,l*d,o*c);break;case"YZY":n.set(l*d,o*h,l*u,o*c);break;case"ZXZ":n.set(l*u,l*d,o*h,o*c);break;case"XZX":n.set(o*h,l*p,l*f,o*c);break;case"YXY":n.set(l*f,o*h,l*p,o*c);break;case"ZYZ":n.set(l*p,l*f,o*h,o*c);break;default:$e("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function uc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function cu(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=uc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function hu(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=uc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Gr={DEG2RAD:ea,RAD2DEG:vs,generateUUID:Gn,clamp:pt,euclideanModulo:lu,mapLinear:P0,inverseLerp:L0,lerp:Za,damp:I0,pingpong:D0,smoothstep:N0,smootherstep:F0,randInt:U0,randFloat:O0,randFloatSpread:B0,seededRandom:z0,degToRad:k0,radToDeg:H0,isPowerOfTwo:V0,ceilPowerOfTwo:G0,floorPowerOfTwo:Vr,setQuaternionFromProperEuler:W0,normalize:hu,denormalize:cu},gu=class gu{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(pt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),a=this.x-e.x,r=this.y-e.y;return this.x=a*i-r*s+e.x,this.y=a*s+r*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};gu.prototype.isVector2=!0;var pe=gu,Ri=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,a,r,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=a[r+0],f=a[r+1],p=a[r+2],_=a[r+3];if(u!==_||l!==d||c!==f||h!==p){let g=l*d+c*f+h*p+u*_;g<0&&(d=-d,f=-f,p=-p,_=-_,g=-g);let m=1-o;if(g<.9995){let b=Math.acos(g),T=Math.sin(b);m=Math.sin(m*b)/T,o=Math.sin(o*b)/T,l=l*m+d*o,c=c*m+f*o,h=h*m+p*o,u=u*m+_*o}else{l=l*m+d*o,c=c*m+f*o,h=h*m+p*o,u=u*m+_*o;let b=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=b,c*=b,h*=b,u*=b}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,a,r){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=a[r],d=a[r+1],f=a[r+2],p=a[r+3];return e[t]=o*p+h*u+l*f-c*d,e[t+1]=l*p+h*d+c*u-o*f,e[t+2]=c*p+h*f+o*d-l*u,e[t+3]=h*p-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,a=e._z,r=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(a/2),d=l(i/2),f=l(s/2),p=l(a/2);switch(r){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:$e("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],a=t[8],r=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(a-c)*f,this._z=(r-s)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(a+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(a-c)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(r-s)/f,this._x=(a+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,a=e._z,r=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+r*o+s*c-a*l,this._y=s*h+r*l+a*o-i*c,this._z=a*h+r*c+i*l-s*o,this._w=r*h-i*o-s*l-a*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,a=e._z,r=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,a=-a,r=-r,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+a*t,this._w=this._w*l+r*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+a*t,this._w=this._w*l+r*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},xu=class xu{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(xd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(xd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*s,this.y=a[1]*t+a[4]*i+a[7]*s,this.z=a[2]*t+a[5]*i+a[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,a=e.elements,r=1/(a[3]*t+a[7]*i+a[11]*s+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*s+a[12])*r,this.y=(a[1]*t+a[5]*i+a[9]*s+a[13])*r,this.z=(a[2]*t+a[6]*i+a[10]*s+a[14])*r,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,a=e.x,r=e.y,o=e.z,l=e.w,c=2*(r*s-o*i),h=2*(o*t-a*s),u=2*(a*i-r*t);return this.x=t+l*c+r*u-o*h,this.y=i+l*h+o*c-a*u,this.z=s+l*u+a*h-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s,this.y=a[1]*t+a[5]*i+a[9]*s,this.z=a[2]*t+a[6]*i+a[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,a=e.z,r=t.x,o=t.y,l=t.z;return this.x=s*l-a*o,this.y=a*r-i*l,this.z=i*o-s*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return $c.copy(this).projectOnVector(e),this.sub($c)}reflect(e){return this.sub($c.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(pt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};xu.prototype.isVector3=!0;var F=xu,$c=new F,xd=new Ri,vu=class vu{constructor(e,t,i,s,a,r,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,a,r,o,l,c)}set(e,t,i,s,a,r,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=a,h[5]=l,h[6]=i,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,a=this.elements,r=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],p=i[8],_=s[0],g=s[3],m=s[6],b=s[1],T=s[4],M=s[7],C=s[2],E=s[5],v=s[8];return a[0]=r*_+o*b+l*C,a[3]=r*g+o*T+l*E,a[6]=r*m+o*M+l*v,a[1]=c*_+h*b+u*C,a[4]=c*g+h*T+u*E,a[7]=c*m+h*M+u*v,a[2]=d*_+f*b+p*C,a[5]=d*g+f*T+p*E,a[8]=d*m+f*M+p*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*r*h-t*o*c-i*a*h+i*o*l+s*a*c-s*r*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*r-o*c,d=o*l-h*a,f=c*a-r*l,p=t*u+i*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return e[0]=u*_,e[1]=(s*c-h*i)*_,e[2]=(o*i-s*r)*_,e[3]=d*_,e[4]=(h*t-s*l)*_,e[5]=(s*a-o*t)*_,e[6]=f*_,e[7]=(i*l-c*t)*_,e[8]=(r*t-i*a)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,a,r,o){let l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*r+c*o)+r+e,-s*c,s*l,-s*(-c*r+l*o)+o+t,0,0,1),this}scale(e,t){return Gi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Zc.makeScale(e,t)),this}rotate(e){return Gi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Zc.makeRotation(-e)),this}translate(e,t){return Gi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Zc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};vu.prototype.isMatrix3=!0;var et=vu,Zc=new et,vd=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yd=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function q0(){let n={enabled:!0,workingColorSpace:er,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===Ct&&(s.r=Nn(s.r),s.g=Nn(s.g),s.b=Nn(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Ct&&(s.r=ta(s.r),s.g=ta(s.g),s.b=ta(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Vn?tr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[er]:{primaries:e,whitePoint:i,transfer:tr,toXYZ:vd,fromXYZ:yd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ui},outputColorSpaceConfig:{drawingBufferColorSpace:ui}},[ui]:{primaries:e,whitePoint:i,transfer:Ct,toXYZ:vd,fromXYZ:yd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ui}}}),n}var bt=q0();function Nn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ta(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Us,Ko=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Us===void 0&&(Us=ir("canvas")),Us.width=e.width,Us.height=e.height;let s=Us.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Us}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ir("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=Nn(a[r]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Nn(t[i]/255)*255):t[i]=Nn(t[i]);return{data:t,width:e.width,height:e.height}}else return $e("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},X0=0,aa=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:X0++}),this.uuid=Gn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(Jc(s[r].image)):a.push(Jc(s[r]))}else a=Jc(s);i.url=a}return t||(e.images[this.uuid]=i),i}};function Jc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ko.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:($e("Texture: Unable to serialize Texture."),{})}var j0=0,Kc=new F,Ti=class n extends yn{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=xn,s=xn,a=di,r=Hn,o=on,l=Li,c=n.DEFAULT_ANISOTROPY,h=Vn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:j0++}),this.uuid=Gn(),this.name="",this.source=new aa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Kc).x}get height(){return this.source.getSize(Kc).y}get depth(){return this.source.getSize(Kc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){$e(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){$e(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$h)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Fn:e.x=e.x-Math.floor(e.x);break;case xn:e.x=e.x<0?0:1;break;case Zo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Fn:e.y=e.y-Math.floor(e.y);break;case xn:e.y=e.y<0?0:1;break;case Zo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ti.DEFAULT_IMAGE=null;Ti.DEFAULT_MAPPING=$h;Ti.DEFAULT_ANISOTROPY=1;var yu=class yu{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,a=this.w,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s+r[12]*a,this.y=r[1]*t+r[5]*i+r[9]*s+r[13]*a,this.z=r[2]*t+r[6]*i+r[10]*s+r[14]*a,this.w=r[3]*t+r[7]*i+r[11]*s+r[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=pt(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,a,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],_=l[2],g=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,M=(f+1)/2,C=(m+1)/2,E=(h+d)/4,v=(u+_)/4,S=(p+g)/4;return T>M&&T>C?T<.01?(i=0,s=.707106781,a=.707106781):(i=Math.sqrt(T),s=E/i,a=v/i):M>C?M<.01?(i=.707106781,s=0,a=.707106781):(s=Math.sqrt(M),i=E/s,a=S/s):C<.01?(i=.707106781,s=.707106781,a=0):(a=Math.sqrt(C),i=v/a,s=S/a),this.set(i,s,a,t),this}let b=Math.sqrt((g-p)*(g-p)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(g-p)/b,this.y=(u-_)/b,this.z=(d-h)/b,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this.w=pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this.w=pt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};yu.prototype.isVector4=!0;var Rt=yu,Qo=class extends yn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:di,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Rt(0,0,e,t),this.scissorTest=!1,this.viewport=new Rt(0,0,e,t),this.textures=[];let s=i.count;for(let a=0;a<s;a++)this.textures[a]=new Ti({width:e,height:t,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:di,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let a=0,r=this.textures.length;a<r;a++){let o=this.textures[a],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new aa(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},wi=class extends Qo{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},sr=class extends Ti{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var el=class extends Ti{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Tl=class Tl{constructor(e,t,i,s,a,r,o,l,c,h,u,d,f,p,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,a,r,o,l,c,h,u,d,f,p,_,g)}set(e,t,i,s,a,r,o,l,c,h,u,d,f,p,_,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=a,m[5]=r,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Tl().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Os.setFromMatrixColumn(e,0).length(),a=1/Os.setFromMatrixColumn(e,1).length(),r=1/Os.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*r,t[9]=i[9]*r,t[10]=i[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,a=e.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(a),u=Math.sin(a);if(e.order==="XYZ"){let d=r*h,f=r*u,p=o*h,_=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+p*c,t[5]=d-_*c,t[9]=-o*l,t[2]=_-d*c,t[6]=p+f*c,t[10]=r*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,p=c*h,_=c*u;t[0]=d+_*o,t[4]=p*o-f,t[8]=r*c,t[1]=r*u,t[5]=r*h,t[9]=-o,t[2]=f*o-p,t[6]=_+d*o,t[10]=r*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,p=c*h,_=c*u;t[0]=d-_*o,t[4]=-r*u,t[8]=p+f*o,t[1]=f+p*o,t[5]=r*h,t[9]=_-d*o,t[2]=-r*c,t[6]=o,t[10]=r*l}else if(e.order==="ZYX"){let d=r*h,f=r*u,p=o*h,_=o*u;t[0]=l*h,t[4]=p*c-f,t[8]=d*c+_,t[1]=l*u,t[5]=_*c+d,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=r*l}else if(e.order==="YZX"){let d=r*l,f=r*c,p=o*l,_=o*c;t[0]=l*h,t[4]=_-d*u,t[8]=p*u+f,t[1]=u,t[5]=r*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+p,t[10]=d-_*u}else if(e.order==="XZY"){let d=r*l,f=r*c,p=o*l,_=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+_,t[5]=r*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=o*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Y0,e,$0)}lookAt(e,t,i){let s=this.elements;return Ni.subVectors(e,t),Ni.lengthSq()===0&&(Ni.z=1),Ni.normalize(),Zn.crossVectors(i,Ni),Zn.lengthSq()===0&&(Math.abs(i.z)===1?Ni.x+=1e-4:Ni.z+=1e-4,Ni.normalize(),Zn.crossVectors(i,Ni)),Zn.normalize(),so.crossVectors(Ni,Zn),s[0]=Zn.x,s[4]=so.x,s[8]=Ni.x,s[1]=Zn.y,s[5]=so.y,s[9]=Ni.y,s[2]=Zn.z,s[6]=so.z,s[10]=Ni.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,a=this.elements,r=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],p=i[2],_=i[6],g=i[10],m=i[14],b=i[3],T=i[7],M=i[11],C=i[15],E=s[0],v=s[4],S=s[8],U=s[12],L=s[1],V=s[5],G=s[9],O=s[13],W=s[2],Z=s[6],ne=s[10],j=s[14],ae=s[3],ie=s[7],re=s[11],se=s[15];return a[0]=r*E+o*L+l*W+c*ae,a[4]=r*v+o*V+l*Z+c*ie,a[8]=r*S+o*G+l*ne+c*re,a[12]=r*U+o*O+l*j+c*se,a[1]=h*E+u*L+d*W+f*ae,a[5]=h*v+u*V+d*Z+f*ie,a[9]=h*S+u*G+d*ne+f*re,a[13]=h*U+u*O+d*j+f*se,a[2]=p*E+_*L+g*W+m*ae,a[6]=p*v+_*V+g*Z+m*ie,a[10]=p*S+_*G+g*ne+m*re,a[14]=p*U+_*O+g*j+m*se,a[3]=b*E+T*L+M*W+C*ae,a[7]=b*v+T*V+M*Z+C*ie,a[11]=b*S+T*G+M*ne+C*re,a[15]=b*U+T*O+M*j+C*se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],a=e[12],r=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],_=e[7],g=e[11],m=e[15],b=l*f-c*d,T=o*f-c*u,M=o*d-l*u,C=r*f-c*h,E=r*d-l*h,v=r*u-o*h;return t*(_*b-g*T+m*M)-i*(p*b-g*C+m*E)+s*(p*T-_*C+m*v)-a*(p*M-_*E+g*v)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],a=e[1],r=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(r*h-o*c)-i*(a*h-o*l)+s*(a*c-r*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],_=e[13],g=e[14],m=e[15],b=t*o-i*r,T=t*l-s*r,M=t*c-a*r,C=i*l-s*o,E=i*c-a*o,v=s*c-a*l,S=h*_-u*p,U=h*g-d*p,L=h*m-f*p,V=u*g-d*_,G=u*m-f*_,O=d*m-f*g,W=b*O-T*G+M*V+C*L-E*U+v*S;if(W===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Z=1/W;return e[0]=(o*O-l*G+c*V)*Z,e[1]=(s*G-i*O-a*V)*Z,e[2]=(_*v-g*E+m*C)*Z,e[3]=(d*E-u*v-f*C)*Z,e[4]=(l*L-r*O-c*U)*Z,e[5]=(t*O-s*L+a*U)*Z,e[6]=(g*M-p*v-m*T)*Z,e[7]=(h*v-d*M+f*T)*Z,e[8]=(r*G-o*L+c*S)*Z,e[9]=(i*L-t*G-a*S)*Z,e[10]=(p*E-_*M+m*b)*Z,e[11]=(u*M-h*E-f*b)*Z,e[12]=(o*U-r*V-l*S)*Z,e[13]=(t*V-i*U+s*S)*Z,e[14]=(_*T-p*C-g*b)*Z,e[15]=(h*C-u*T+d*b)*Z,this}scale(e){let t=this.elements,i=e.x,s=e.y,a=e.z;return t[0]*=i,t[4]*=s,t[8]*=a,t[1]*=i,t[5]*=s,t[9]*=a,t[2]*=i,t[6]*=s,t[10]*=a,t[3]*=i,t[7]*=s,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),a=1-i,r=e.x,o=e.y,l=e.z,c=a*r,h=a*o;return this.set(c*r+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*r,0,c*l-s*o,h*l+s*r,a*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,a,r){return this.set(1,i,a,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,a=t._x,r=t._y,o=t._z,l=t._w,c=a+a,h=r+r,u=o+o,d=a*c,f=a*h,p=a*u,_=r*h,g=r*u,m=o*u,b=l*c,T=l*h,M=l*u,C=i.x,E=i.y,v=i.z;return s[0]=(1-(_+m))*C,s[1]=(f+M)*C,s[2]=(p-T)*C,s[3]=0,s[4]=(f-M)*E,s[5]=(1-(d+m))*E,s[6]=(g+b)*E,s[7]=0,s[8]=(p+T)*v,s[9]=(g-b)*v,s[10]=(1-(d+_))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let a=this.determinantAffine();if(a===0)return i.set(1,1,1),t.identity(),this;let r=Os.set(s[0],s[1],s[2]).length(),o=Os.set(s[4],s[5],s[6]).length(),l=Os.set(s[8],s[9],s[10]).length();a<0&&(r=-r),Ji.copy(this);let c=1/r,h=1/o,u=1/l;return Ji.elements[0]*=c,Ji.elements[1]*=c,Ji.elements[2]*=c,Ji.elements[4]*=h,Ji.elements[5]*=h,Ji.elements[6]*=h,Ji.elements[8]*=u,Ji.elements[9]*=u,Ji.elements[10]*=u,t.setFromRotationMatrix(Ji),i.x=r,i.y=o,i.z=l,this}makePerspective(e,t,i,s,a,r,o=Vi,l=!1){let c=this.elements,h=2*a/(t-e),u=2*a/(i-s),d=(t+e)/(t-e),f=(i+s)/(i-s),p,_;if(l)p=a/(r-a),_=r*a/(r-a);else if(o===Vi)p=-(r+a)/(r-a),_=-2*r*a/(r-a);else if(o===na)p=-r/(r-a),_=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,a,r,o=Vi,l=!1){let c=this.elements,h=2/(t-e),u=2/(i-s),d=-(t+e)/(t-e),f=-(i+s)/(i-s),p,_;if(l)p=1/(r-a),_=r/(r-a);else if(o===Vi)p=-2/(r-a),_=-(r+a)/(r-a);else if(o===na)p=-1/(r-a),_=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Tl.prototype.isMatrix4=!0;var Mt=Tl,Os=new F,Ji=new Mt,Y0=new F(0,0,0),$0=new F(1,1,1),Zn=new F,so=new F,Ni=new F,_d=new Mt,bd=new Ri,Pi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,a=s[0],r=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(pt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-pt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(pt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-pt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,f),this._y=0);break;default:$e("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return _d.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_d,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return bd.setFromEuler(this),this.setFromQuaternion(bd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pi.DEFAULT_ORDER="XYZ";var ra=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Z0=0,Md=new F,Bs=new Ri,Rn=new Mt,ao=new F,za=new F,J0=new F,K0=new Ri,Sd=new F(1,0,0),Ed=new F(0,1,0),Td=new F(0,0,1),wd={type:"added"},Q0={type:"removed"},zs={type:"childadded",child:null},Qc={type:"childremoved",child:null},eh=!0,th=!0,Qt=class n extends yn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Z0++}),this.uuid=Gn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new F,t=new Pi,i=new Ri,s=new F(1,1,1);function a(){i.setFromEuler(t,!1)}function r(){t.setFromQuaternion(i,void 0,!1)}t._onChange(a),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Mt},normalMatrix:{value:new et}}),this.matrix=new Mt,this.matrixWorld=new Mt,this.matrixAutoUpdate=eh,this.matrixWorldAutoUpdate=th,this.matrixWorldNeedsUpdate=!1,this.layers=new ra,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Bs.setFromAxisAngle(e,t),this.quaternion.multiply(Bs),this}rotateOnWorldAxis(e,t){return Bs.setFromAxisAngle(e,t),this.quaternion.premultiply(Bs),this}rotateX(e){return this.rotateOnAxis(Sd,e)}rotateY(e){return this.rotateOnAxis(Ed,e)}rotateZ(e){return this.rotateOnAxis(Td,e)}translateOnAxis(e,t){return Md.copy(e).applyQuaternion(this.quaternion),this.position.add(Md.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Sd,e)}translateY(e){return this.translateOnAxis(Ed,e)}translateZ(e){return this.translateOnAxis(Td,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Rn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ao.copy(e):ao.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),za.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Rn.lookAt(za,ao,this.up):Rn.lookAt(ao,za,this.up),this.quaternion.setFromRotationMatrix(Rn),s&&(Rn.extractRotation(s.matrixWorld),Bs.setFromRotationMatrix(Rn),this.quaternion.premultiply(Bs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ye("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(wd),zs.child=e,this.dispatchEvent(zs),zs.child=null):Ye("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Q0),Qc.child=e,this.dispatchEvent(Qc),Qc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Rn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Rn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Rn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(wd),zs.child=e,this.dispatchEvent(zs),zs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let r=this.children[i].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(za,e,J0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(za,K0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*i-a[8]*s,a[13]+=i-a[1]*t-a[5]*i-a[9]*s,a[14]+=s-a[2]*t-a[6]*i-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];a(e.shapes,u)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));s.material=o}else s.material=a(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(a(e.animations,l))}}if(t){let o=r(e.geometries),l=r(e.materials),c=r(e.textures),h=r(e.images),u=r(e.shapes),d=r(e.skeletons),f=r(e.animations),p=r(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=s,i;function r(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Gi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),eh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Gi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),eh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Gi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),th}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Gi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),th=e}};Qt.DEFAULT_UP=new F(0,1,0);var Kt=class extends Qt{constructor(){super(),this.isGroup=!0,this.type="Group"}},em={type:"move"},oa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,a=null,r=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(let _ of e.hand.values()){let g=t.getJointPose(_,i),m=this._getHandJoint(c,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(em)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Kt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Hf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ki={h:0,s:0,l:0},ds={h:0,s:0,l:0};function ih(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var we=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ui){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,bt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=bt.workingColorSpace){return this.r=e,this.g=t,this.b=i,bt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=bt.workingColorSpace){if(e=lu(e,1),t=pt(t,0,1),i=pt(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,r=2*i-a;this.r=ih(r,a,e+1/3),this.g=ih(r,a,e),this.b=ih(r,a,e-1/3)}return bt.colorSpaceToWorking(this,s),this}setStyle(e,t=ui){function i(a){a!==void 0&&parseFloat(a)<1&&$e("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:$e("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(a,16),t);$e("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ui){let i=Hf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):$e("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Nn(e.r),this.g=Nn(e.g),this.b=Nn(e.b),this}copyLinearToSRGB(e){return this.r=ta(e.r),this.g=ta(e.g),this.b=ta(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ui){return bt.workingToColorSpace(vi.copy(this),e),Math.round(pt(vi.r*255,0,255))*65536+Math.round(pt(vi.g*255,0,255))*256+Math.round(pt(vi.b*255,0,255))}getHexString(e=ui){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=bt.workingColorSpace){bt.workingToColorSpace(vi.copy(this),t);let i=vi.r,s=vi.g,a=vi.b,r=Math.max(i,s,a),o=Math.min(i,s,a),l,c,h=(o+r)/2;if(o===r)l=0,c=0;else{let u=r-o;switch(c=h<=.5?u/(r+o):u/(2-r-o),r){case i:l=(s-a)/u+(s<a?6:0);break;case s:l=(a-i)/u+2;break;case a:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=bt.workingColorSpace){return bt.workingToColorSpace(vi.copy(this),t),e.r=vi.r,e.g=vi.g,e.b=vi.b,e}getStyle(e=ui){bt.workingToColorSpace(vi.copy(this),e);let t=vi.r,i=vi.g,s=vi.b;return e!==ui?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ki),this.setHSL(Ki.h+e,Ki.s+t,Ki.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ki),e.getHSL(ds),Ki.s===0&&(Ki.h=ds.h),ds.s===0&&(ds.h=Ki.h);let i=Za(Ki.h,ds.h,t),s=Za(Ki.s,ds.s,t),a=Za(Ki.l,ds.l,t);return this.setHSL(i,s,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*s,this.g=a[1]*t+a[4]*i+a[7]*s,this.b=a[2]*t+a[5]*i+a[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vi=new we;we.NAMES=Hf;var ar=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new we(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},rr=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new we(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},nn=class extends Qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pi,this.environmentIntensity=1,this.environmentRotation=new Pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Qi=new F,Pn=new F,nh=new F,Ln=new F,ks=new F,Hs=new F,Ad=new F,sh=new F,ah=new F,rh=new F,oh=new Rt,lh=new Rt,ch=new Rt,ys=class n{constructor(e=new F,t=new F,i=new F){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Qi.subVectors(e,t),s.cross(Qi);let a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(e,t,i,s,a){Qi.subVectors(s,t),Pn.subVectors(i,t),nh.subVectors(e,t);let r=Qi.dot(Qi),o=Qi.dot(Pn),l=Qi.dot(nh),c=Pn.dot(Pn),h=Pn.dot(nh),u=r*c-o*o;if(u===0)return a.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(r*h-o*l)*d;return a.set(1-f-p,p,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ln)===null?!1:Ln.x>=0&&Ln.y>=0&&Ln.x+Ln.y<=1}static getInterpolation(e,t,i,s,a,r,o,l){return this.getBarycoord(e,t,i,s,Ln)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Ln.x),l.addScaledVector(r,Ln.y),l.addScaledVector(o,Ln.z),l)}static getInterpolatedAttribute(e,t,i,s,a,r){return oh.setScalar(0),lh.setScalar(0),ch.setScalar(0),oh.fromBufferAttribute(e,t),lh.fromBufferAttribute(e,i),ch.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(oh,a.x),r.addScaledVector(lh,a.y),r.addScaledVector(ch,a.z),r}static isFrontFacing(e,t,i,s){return Qi.subVectors(i,t),Pn.subVectors(e,t),Qi.cross(Pn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Qi.subVectors(this.c,this.b),Pn.subVectors(this.a,this.b),Qi.cross(Pn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,a){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,a)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,a=this.c,r,o;ks.subVectors(s,i),Hs.subVectors(a,i),sh.subVectors(e,i);let l=ks.dot(sh),c=Hs.dot(sh);if(l<=0&&c<=0)return t.copy(i);ah.subVectors(e,s);let h=ks.dot(ah),u=Hs.dot(ah);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return r=l/(l-h),t.copy(i).addScaledVector(ks,r);rh.subVectors(e,a);let f=ks.dot(rh),p=Hs.dot(rh);if(p>=0&&f<=p)return t.copy(a);let _=f*c-l*p;if(_<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(i).addScaledVector(Hs,o);let g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return Ad.subVectors(a,s),o=(u-h)/(u-h+(f-p)),t.copy(s).addScaledVector(Ad,o);let m=1/(g+_+d);return r=_*m,o=d*m,t.copy(i).addScaledVector(ks,r).addScaledVector(Hs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},_n=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(en.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(en.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=en.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,o=a.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,en):en.fromBufferAttribute(a,r),en.applyMatrix4(e.matrixWorld),this.expandByPoint(en);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ro.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ro.copy(i.boundingBox)),ro.applyMatrix4(e.matrixWorld),this.union(ro)}let s=e.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,en),en.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ka),oo.subVectors(this.max,ka),Vs.subVectors(e.a,ka),Gs.subVectors(e.b,ka),Ws.subVectors(e.c,ka),!hh(tm,Vs,Gs,Ws,oo)))return!1;Jn.subVectors(Gs,Vs),Kn.subVectors(Ws,Gs),fs.subVectors(Vs,Ws);let t=[0,-Jn.z,Jn.y,0,-Kn.z,Kn.y,0,-fs.z,fs.y,Jn.z,0,-Jn.x,Kn.z,0,-Kn.x,fs.z,0,-fs.x,-Jn.y,Jn.x,0,-Kn.y,Kn.x,0,-fs.y,fs.x,0];return hh(t,Vs,Gs,Ws,oo)?(lo.crossVectors(Jn,Kn),t=[lo.x,lo.y,lo.z],hh(t,Vs,Gs,Ws,oo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,en).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(en).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(In[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),In[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),In[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),In[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),In[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),In[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),In[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),In[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(In),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},In=[new F,new F,new F,new F,new F,new F,new F,new F],en=new F,ro=new _n,Vs=new F,Gs=new F,Ws=new F,Jn=new F,Kn=new F,fs=new F,ka=new F,oo=new F,lo=new F,ps=new F,tm=[1,0,0,0,1,0,0,0,1];function hh(n,e,t,i,s){for(let a=0,r=n.length-3;a<=r;a+=3){ps.fromArray(n,a);let o=s.x*Math.abs(ps.x)+s.y*Math.abs(ps.y)+s.z*Math.abs(ps.z),l=e.dot(ps),c=t.dot(ps),h=i.dot(ps);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var ii=new F,co=new pe,im=0,Nt=class extends yn{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:im++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ru,this.updateRanges=[],this.gpuType=Ai,this.version=0,this._normalizationScale=e!==void 0?uc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)co.fromBufferAttribute(this,t),co.applyMatrix3(e),this.setXY(t,co.x,co.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)ii.fromBufferAttribute(this,t),ii.applyMatrix3(e),this.setXYZ(t,ii.x,ii.y,ii.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)ii.fromBufferAttribute(this,t),ii.applyMatrix4(e),this.setXYZ(t,ii.x,ii.y,ii.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ii.fromBufferAttribute(this,t),ii.applyNormalMatrix(e),this.setXYZ(t,ii.x,ii.y,ii.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ii.fromBufferAttribute(this,t),ii.transformDirection(e),this.setXYZ(t,ii.x,ii.y,ii.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):cu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):hu(e,this.array)}};var la=class extends Nt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var ca=class extends Nt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var gt=class extends Nt{constructor(e,t,i){super(new Float32Array(e),t,i)}},nm=new _n,Ha=new F,uh=new F,Un=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):nm.setFromPoints(e).getCenter(i);let s=0;for(let a=0,r=e.length;a<r;a++)s=Math.max(s,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ha.subVectors(e,this.center);let t=Ha.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Ha,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(uh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ha.copy(e.center).add(uh)),this.expandByPoint(Ha.copy(e.center).sub(uh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},sm=0,Hi=new Mt,dh=new Qt,qs=new F,Fi=new _n,Va=new _n,mn=new F,ho=new F,uo=new F,Ft=class n extends yn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sm++}),this.uuid=Gn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(A0(e)?ca:la)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new et().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Hi.makeRotationFromQuaternion(e),this.applyMatrix4(Hi),this}rotateX(e){return Hi.makeRotationX(e),this.applyMatrix4(Hi),this}rotateY(e){return Hi.makeRotationY(e),this.applyMatrix4(Hi),this}rotateZ(e){return Hi.makeRotationZ(e),this.applyMatrix4(Hi),this}translate(e,t,i){return Hi.makeTranslation(e,t,i),this.applyMatrix4(Hi),this}scale(e,t,i){return Hi.makeScale(e,t,i),this.applyMatrix4(Hi),this}lookAt(e){return dh.lookAt(e),dh.updateMatrix(),this.applyMatrix4(dh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qs).negate(),this.translate(qs.x,qs.y,qs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,a=e.length;s<a;s++){let r=e[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new gt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let a=e[s];t.setXYZ(s,a.x,a.y,a.z||0)}e.length>t.count&&$e("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _n);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ye("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let a=t[i];Fi.setFromBufferAttribute(a),this.morphTargetsRelative?(ho.addVectors(this.boundingBox.min,Fi.min),uo.addVectors(this.boundingBox.max,Fi.max),this.boundingBox.expandByPoint(ho),this.boundingBox.expandByPoint(uo)):(this.boundingBox.expandByPoint(Fi.min),this.boundingBox.expandByPoint(Fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ye('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Un);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ye("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let i=this.boundingSphere.center;if(Fi.setFromBufferAttribute(e),t)for(let a=0,r=t.length;a<r;a++){let o=t[a];Va.setFromBufferAttribute(o),this.morphTargetsRelative?(ho.addVectors(Fi.min,Va.min),uo.addVectors(Fi.max,Va.max),Fi.expandByPoint(ho),Fi.expandByPoint(uo)):(Fi.expandByPoint(Va.min),Fi.expandByPoint(Va.max))}Fi.getCenter(i);let s=0;for(let a=0,r=e.count;a<r;a++)mn.fromBufferAttribute(e,a),s=Math.max(s,i.distanceToSquared(mn));if(t)for(let a=0,r=t.length;a<r;a++){let o=t[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)mn.fromBufferAttribute(o,c),l&&(qs.fromBufferAttribute(e,c),mn.add(qs)),s=Math.max(s,i.distanceToSquared(mn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ye('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ye("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,a=t.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new Nt(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));let o=[],l=[],c=new Uint8Array(i.count);for(let U=0;U<i.count;U++)o[U]=new F,l[U]=new F;let h=new F,u=new F,d=new F,f=new pe,p=new pe,_=new pe,g=new F,m=new F;function b(U,L,V){c[U]=c[L]=c[V]=1,h.fromBufferAttribute(i,U),u.fromBufferAttribute(i,L),d.fromBufferAttribute(i,V),f.fromBufferAttribute(a,U),p.fromBufferAttribute(a,L),_.fromBufferAttribute(a,V),u.sub(h),d.sub(h),p.sub(f),_.sub(f);let G=1/(p.x*_.y-_.x*p.y);isFinite(G)&&(g.copy(u).multiplyScalar(_.y).addScaledVector(d,-p.y).multiplyScalar(G),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-_.x).multiplyScalar(G),o[U].add(g),o[L].add(g),o[V].add(g),l[U].add(m),l[L].add(m),l[V].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let U=0,L=T.length;U<L;++U){let V=T[U],G=V.start,O=V.count;for(let W=G,Z=Math.min(e.count,G+O);W<Z;W+=3)b(e.getX(W+0),e.getX(W+1),e.getX(W+2))}let M=new F,C=new F,E=new F,v=new F;function S(U){E.fromBufferAttribute(s,U),v.copy(E);let L=o[U];M.copy(L),M.sub(E.multiplyScalar(E.dot(L))).normalize(),M.lengthSq()===0&&(Math.abs(v.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(v,M).normalize()),C.crossVectors(v,L);let G=C.dot(l[U])<0?-1:1;r.setXYZW(U,M.x,M.y,M.z,G)}for(let U=0,L=i.count;U<L;++U)c[U]&&S(U);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Nt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new F,a=new F,r=new F,o=new F,l=new F,c=new F,h=new F,u=new F;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),_=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,p),a.fromBufferAttribute(t,_),r.fromBufferAttribute(t,g),h.subVectors(r,a),u.subVectors(s,a),h.cross(u),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),a.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),h.subVectors(r,a),u.subVectors(s,a),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)mn.fromBufferAttribute(e,t),mn.normalize(),e.setXYZ(t,mn.x,mn.y,mn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let _=0,g=l.length;_<g;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let m=0;m<h;m++)d[p++]=c[f++]}return new Nt(d,h,u)}if(this.index===null)return $e("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,l=r.length;o<l;o++){let c=r[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,a=!0)}a&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let a=e.morphAttributes;for(let c in a){let h=[],u=a[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let c=0,h=r.length;c<h;c++){let u=r[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},or=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ru,this.updateRanges=[],this.version=0,this.uuid=Gn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,a=this.stride;s<a;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Cd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Cd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Cd(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Gn()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Ei=new F,ha=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?uc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Ei.fromBufferAttribute(this,t),Ei.applyMatrix4(e),this.setXYZ(t,Ei.x,Ei.y,Ei.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ei.fromBufferAttribute(this,t),Ei.applyNormalMatrix(e),this.setXYZ(t,Ei.x,Ei.y,Ei.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ei.fromBufferAttribute(this,t),Ei.transformDirection(e),this.setXYZ(t,Ei.x,Ei.y,Ei.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),a=this._normalize(a)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=a,this}clone(e){if(e===void 0){nr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[s+a])}return new Nt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){nr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[s+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):cu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):hu(e,this.data.array)}},fh=new F,am=new F,rm=new et,tn=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=fh.subVectors(i,t).cross(am.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(fh),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(s,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||rm.getNormalMatrix(e),s=this.coplanarPoint(fh).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},om=0,sn=class extends yn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=Gn(),this.name="",this.type="Material",this.blending=ba,this.side=as,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hh,this.blendDst=Vh,this.blendEquation=As,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new we(0,0,0),this.blendAlpha=0,this.depthFunc=ia,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Lf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vo,this.stencilZFail=Vo,this.stencilZPass=Vo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){$e(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){$e(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(a){let r=[];for(let o in a){let l=a[o];delete l.metadata,r.push(l)}return r}if(t){let a=s(e.textures),r=s(e.images);a.length>0&&(i.textures=a),r.length>0&&(i.images=r)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new we().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new tn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new pe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let a=0;a!==s;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ua=class extends sn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new we(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Xs,Ga=new F,js=new F,Ys=new F,$s=new pe,Wa=new pe,Vf=new Mt,fo=new F,qa=new F,po=new F,Rd=new pe,ph=new pe,Pd=new pe,lr=class extends Qt{constructor(e=new ua){if(super(),this.isSprite=!0,this.type="Sprite",Xs===void 0){Xs=new Ft;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new or(t,5);Xs.setIndex([0,1,2,0,2,3]),Xs.setAttribute("position",new ha(i,3,0,!1)),Xs.setAttribute("uv",new ha(i,2,3,!1))}this.geometry=Xs,this.material=e,this.center=new pe(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ye('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),js.setFromMatrixScale(this.matrixWorld),Vf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ys.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&js.multiplyScalar(-Ys.z);let i=this.material.rotation,s,a;i!==0&&(a=Math.cos(i),s=Math.sin(i));let r=this.center;mo(fo.set(-.5,-.5,0),Ys,r,js,s,a),mo(qa.set(.5,-.5,0),Ys,r,js,s,a),mo(po.set(.5,.5,0),Ys,r,js,s,a),Rd.set(0,0),ph.set(1,0),Pd.set(1,1);let o=e.ray.intersectTriangle(fo,qa,po,!1,Ga);if(o===null&&(mo(qa.set(-.5,.5,0),Ys,r,js,s,a),ph.set(0,1),o=e.ray.intersectTriangle(fo,po,qa,!1,Ga),o===null))return;let l=e.ray.origin.distanceTo(Ga);l<e.near||l>e.far||t.push({distance:l,point:Ga.clone(),uv:ys.getInterpolation(Ga,fo,qa,po,Rd,ph,Pd,new pe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function mo(n,e,t,i,s,a){$s.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Wa.x=a*$s.x-s*$s.y,Wa.y=s*$s.x+a*$s.y):Wa.copy($s),n.copy(e),n.x+=Wa.x,n.y+=Wa.y,n.applyMatrix4(Vf)}var Dn=new F,mh=new F,go=new F,xo=new F,da=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Dn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Dn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Dn.copy(this.origin).addScaledVector(this.direction,t),Dn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){mh.copy(e).add(t).multiplyScalar(.5),go.copy(t).sub(e).normalize(),xo.copy(this.origin).sub(mh);let a=e.distanceTo(t)*.5,r=-this.direction.dot(go),o=xo.dot(this.direction),l=-xo.dot(go),c=xo.lengthSq(),h=Math.abs(1-r*r),u,d,f,p;if(h>0)if(u=r*l-o,d=r*o-l,p=a*h,u>=0)if(d>=-p)if(d<=p){let _=1/h;u*=_,d*=_,f=u*(u+r*d+2*o)+d*(r*u+d+2*l)+c}else d=a,u=Math.max(0,-(r*d+o)),f=-u*u+d*(d+2*l)+c;else d=-a,u=Math.max(0,-(r*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-r*a+o)),d=u>0?-a:Math.min(Math.max(-a,-l),a),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-a,-l),a),f=d*(d+2*l)+c):(u=Math.max(0,-(r*a+o)),d=u>0?a:Math.min(Math.max(-a,-l),a),f=-u*u+d*(d+2*l)+c);else d=r>0?-a:a,u=Math.max(0,-(r*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(mh).addScaledVector(go,d),f}intersectSphere(e,t){if(e.radius<0)return null;Dn.subVectors(e.center,this.origin);let i=Dn.dot(this.direction),s=Dn.dot(Dn)-i*i,a=e.radius*e.radius;if(s>a)return null;let r=Math.sqrt(a-s),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,a,r,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(a=(e.min.y-d.y)*h,r=(e.max.y-d.y)*h):(a=(e.max.y-d.y)*h,r=(e.min.y-d.y)*h),i>r||a>s||((a>i||isNaN(i))&&(i=a),(r<s||isNaN(s))&&(s=r),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Dn)!==null}intersectTriangle(e,t,i,s,a){let r=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-r.x,d=e.y-r.y,f=e.z-r.z,p=t.x-r.x,_=t.y-r.y,g=t.z-r.z,m=i.x-r.x,b=i.y-r.y,T=i.z-r.z,M=Math.abs(l),C=Math.abs(c),E=Math.abs(h),v,S,U,L,V,G,O,W,Z,ne,j,ae;if(M>=C&&M>=E?(U=l,G=u,Z=p,ae=m,l>=0?(v=c,S=h,L=d,V=f,O=_,W=g,ne=b,j=T):(v=h,S=c,L=f,V=d,O=g,W=_,ne=T,j=b)):C>=E?(U=c,G=d,Z=_,ae=b,c>=0?(v=h,S=l,L=f,V=u,O=g,W=p,ne=T,j=m):(v=l,S=h,L=u,V=f,O=p,W=g,ne=m,j=T)):(U=h,G=f,Z=g,ae=T,h>=0?(v=l,S=c,L=u,V=d,O=p,W=_,ne=m,j=b):(v=c,S=l,L=d,V=u,O=_,W=p,ne=b,j=m)),U===0)return null;let ie=v/U,re=S/U,se=1/U,ue=L-ie*G,qe=V-re*G,ee=O-ie*Z,Ee=W-re*Z,Ue=ne-ie*ae,We=j-re*ae,de=Ue*Ee-We*ee,ze=ue*We-qe*Ue,Pt=ee*qe-Ee*ue;if(s){if(de<0||ze<0||Pt<0)return null}else if((de<0||ze<0||Pt<0)&&(de>0||ze>0||Pt>0))return null;let Xe=de+ze+Pt;if(Xe===0)return null;let ot=se*(de*G+ze*Z+Pt*ae);return(Xe>0?ot<0:ot>0)?null:this.at(ot/Xe,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},yi=class extends sn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new we(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=Al,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ld=new Mt,ms=new da,vo=new Un,Id=new F,yo=new F,_o=new F,bo=new F,Dd=new F,Nd=new F,Fd=new F,Mo=new pe,So=new pe,Eo=new pe,gh=new Rt,To=new Rt,Ud=new F,wo=new F,Be=class extends Qt{constructor(e=new Ft,t=new yi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,a=s.attributes[e],r=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(a,t);let l=this.morphTargetInfluences;if(r&&l){To.setScalar(0);for(let c=0,h=r.length;c<h;c++){let u=l[c];u!==0&&(gh.fromBufferAttribute(r[c],t),o?To.addScaledVector(gh,u):To.addScaledVector(gh.sub(i),u))}i.add(To)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),vo.copy(i.boundingSphere),vo.applyMatrix4(a),ms.copy(e.ray).recast(e.near),!(vo.containsPoint(ms.origin)===!1&&(ms.intersectSphere(vo,Id)===null||ms.origin.distanceToSquared(Id)>(e.far-e.near)**2))&&(Ld.copy(a).invert(),ms.copy(e.ray).applyMatrix4(Ld),!(i.boundingBox!==null&&ms.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ms)))}_computeIntersections(e,t,i){let s,a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,u=a.attributes.normal,d=a.groups,f=a.drawRange;if(o!==null)if(Array.isArray(r))for(let p=0,_=d.length;p<_;p++){let g=d[p],m=r[g.materialIndex],b=Math.max(g.start,f.start),T=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let M=b,C=T;M<C;M+=3){let E=o.getX(M),v=o.getX(M+1),S=o.getX(M+2);s=Ao(this,m,e,i,c,h,u,E,v,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let g=p,m=_;g<m;g+=3){let b=o.getX(g),T=o.getX(g+1),M=o.getX(g+2);s=Ao(this,r,e,i,c,h,u,b,T,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let p=0,_=d.length;p<_;p++){let g=d[p],m=r[g.materialIndex],b=Math.max(g.start,f.start),T=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let M=b,C=T;M<C;M+=3){let E=M,v=M+1,S=M+2;s=Ao(this,m,e,i,c,h,u,E,v,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let g=p,m=_;g<m;g+=3){let b=g,T=g+1,M=g+2;s=Ao(this,r,e,i,c,h,u,b,T,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function lm(n,e,t,i,s,a,r,o){let l;if(e.side===si?l=i.intersectTriangle(r,a,s,!0,o):l=i.intersectTriangle(s,a,r,e.side===as,o),l===null)return null;wo.copy(o),wo.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(wo);return c<t.near||c>t.far?null:{distance:c,point:wo.clone(),object:n}}function Ao(n,e,t,i,s,a,r,o,l,c){n.getVertexAttribute("position",o,yo),n.getVertexAttribute("position",l,_o),n.getVertexAttribute("position",c,bo);let h=lm(n,e,t,i,yo,_o,bo,Ud);if(h){let u=new F;ys.getBarycoord(Ud,yo,_o,bo,u),s&&(n.getVertexAttribute("uv",o,Mo),n.getVertexAttribute("uv",l,So),n.getVertexAttribute("uv",c,Eo),h.uv=new pe().addScaledVector(Mo,u.x).addScaledVector(So,u.y).addScaledVector(Eo,u.z)),a&&(n.getVertexAttribute("uv1",o,Mo),n.getVertexAttribute("uv1",l,So),n.getVertexAttribute("uv1",c,Eo),h.uv1=new pe().addScaledVector(Mo,u.x).addScaledVector(So,u.y).addScaledVector(Eo,u.z)),r&&(n.getVertexAttribute("normal",o,Dd),n.getVertexAttribute("normal",l,Nd),n.getVertexAttribute("normal",c,Fd),h.normal=new F().addScaledVector(Dd,u.x).addScaledVector(Nd,u.y).addScaledVector(Fd,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new F,materialIndex:0};ys.getNormal(yo,_o,bo,d.normal),h.face=d,h.barycoord=u}return h}var cr=class extends Ti{constructor(e=null,t=1,i=1,s,a,r,o,l,c=Gt,h=Gt,u,d){super(null,r,o,l,c,h,s,a,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fa=class extends Nt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Zs=new Mt,Od=new Mt,Co=[],Bd=new _n,cm=new Mt,Xa=new Be,ja=new Un,pa=class extends Be{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new fa(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,cm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new _n),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Zs),Bd.copy(e.boundingBox).applyMatrix4(Zs),this.boundingBox.union(Bd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Un),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Zs),ja.copy(e.boundingSphere).applyMatrix4(Zs),this.boundingSphere.union(ja)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,a=i.length+1,r=e*a+1;for(let o=0;o<i.length;o++)i[o]=s[r+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Xa.geometry=this.geometry,Xa.material=this.material,Xa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ja.copy(this.boundingSphere),ja.applyMatrix4(i),e.ray.intersectsSphere(ja)!==!1))for(let a=0;a<s;a++){this.getMatrixAt(a,Zs),Od.multiplyMatrices(i,Zs),Xa.matrixWorld=Od,Xa.raycast(e,Co);for(let r=0,o=Co.length;r<o;r++){let l=Co[r];l.instanceId=a,l.object=this,t.push(l)}Co.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new fa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new cr(new Float32Array(s*this.count),s,this.count,Sa,Ai));let a=this.morphTexture.source.data.data,r=0;for(let c=0;c<i.length;c++)r+=i[c];let o=this.geometry.morphTargetsRelative?1:1-r,l=s*e;return a[l]=o,a.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},gs=new Un,hm=new pe(.5,.5),Ro=new F,es=class{constructor(e=new tn,t=new tn,i=new tn,s=new tn,a=new tn,r=new tn){this.planes=[e,t,i,s,a,r]}set(e,t,i,s,a,r){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Vi,i=!1){let s=this.planes,a=e.elements,r=a[0],o=a[1],l=a[2],c=a[3],h=a[4],u=a[5],d=a[6],f=a[7],p=a[8],_=a[9],g=a[10],m=a[11],b=a[12],T=a[13],M=a[14],C=a[15];if(s[0].setComponents(c-r,f-h,m-p,C-b).normalize(),s[1].setComponents(c+r,f+h,m+p,C+b).normalize(),s[2].setComponents(c+o,f+u,m+_,C+T).normalize(),s[3].setComponents(c-o,f-u,m-_,C-T).normalize(),i)s[4].setComponents(l,d,g,M).normalize(),s[5].setComponents(c-l,f-d,m-g,C-M).normalize();else if(s[4].setComponents(c-l,f-d,m-g,C-M).normalize(),t===Vi)s[5].setComponents(c+l,f+d,m+g,C+M).normalize();else if(t===na)s[5].setComponents(l,d,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gs)}intersectsSprite(e){gs.center.set(0,0,0);let t=hm.distanceTo(e.center);return gs.radius=.7071067811865476+t,gs.applyMatrix4(e.matrixWorld),this.intersectsSphere(gs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Ro.x=s.normal.x>0?e.max.x:e.min.x,Ro.y=s.normal.y>0?e.max.y:e.min.y,Ro.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ro)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},zd=new Mt,tl=class n{constructor(){this.coordinateSystem=Vi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let a=t[s];zd.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),i[s]===void 0&&(i[s]=new es),i[s].setFromProjectionMatrix(zd,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new es),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Wi=class extends sn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new we(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},il=new F,nl=new F,kd=new Mt,Ya=new da,Po=new Un,xh=new F,Hd=new F,_s=class extends Qt{constructor(e=new Ft,t=new Wi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,a=t.count;s<a;s++)il.fromBufferAttribute(t,s-1),nl.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=il.distanceTo(nl);e.setAttribute("lineDistance",new gt(i,1))}else $e("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,a=e.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Po.copy(i.boundingSphere),Po.applyMatrix4(s),Po.radius+=a,e.ray.intersectsSphere(Po)===!1)return;kd.copy(s).invert(),Ya.copy(e.ray).applyMatrix4(kd);let o=a/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,r.start),p=Math.min(h.count,r.start+r.count);for(let _=f,g=p-1;_<g;_+=c){let m=h.getX(_),b=h.getX(_+1),T=Lo(this,e,Ya,l,m,b,_);T&&t.push(T)}if(this.isLineLoop){let _=h.getX(p-1),g=h.getX(f),m=Lo(this,e,Ya,l,_,g,p-1);m&&t.push(m)}}else{let f=Math.max(0,r.start),p=Math.min(d.count,r.start+r.count);for(let _=f,g=p-1;_<g;_+=c){let m=Lo(this,e,Ya,l,_,_+1,_);m&&t.push(m)}if(this.isLineLoop){let _=Lo(this,e,Ya,l,p-1,f,p-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}};function Lo(n,e,t,i,s,a,r){let o=n.geometry.attributes.position;if(il.fromBufferAttribute(o,s),nl.fromBufferAttribute(o,a),t.distanceSqToSegment(il,nl,xh,Hd)>i)return;xh.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(xh);if(!(c<e.near||c>e.far))return{distance:c,point:Hd.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}var Vd=new F,Gd=new F,ts=class extends _s{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,a=t.count;s<a;s+=2)Vd.fromBufferAttribute(t,s),Gd.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Vd.distanceTo(Gd);e.setAttribute("lineDistance",new gt(i,1))}else $e("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var hr=class extends Ti{constructor(e=[],t=kn,i,s,a,r,o,l,c,h){super(e,t,i,s,a,r,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},bs=class extends Ti{constructor(e,t,i,s,a,r,o,l,c){super(e,t,i,s,a,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var On=class extends Ti{constructor(e,t,i=rn,s,a,r,o=Gt,l=Gt,c,h=vn,u=1){if(h!==vn&&h!==Sn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,a,r,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new aa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ur=class extends On{constructor(e,t=rn,i=kn,s,a,r=Gt,o=Gt,l,c=vn){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,s,a,r,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},dr=class extends Ti{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},qi=class n extends Ft{constructor(e=1,t=1,i=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:a,depthSegments:r};let o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,i,t,e,r,a,0),p("z","y","x",1,-1,i,t,-e,r,a,1),p("x","z","y",1,1,e,i,t,s,r,2),p("x","z","y",1,-1,e,i,-t,s,r,3),p("x","y","z",1,-1,e,t,i,s,a,4),p("x","y","z",-1,-1,e,t,-i,s,a,5),this.setIndex(l),this.setAttribute("position",new gt(c,3)),this.setAttribute("normal",new gt(h,3)),this.setAttribute("uv",new gt(u,2));function p(_,g,m,b,T,M,C,E,v,S,U){let L=M/v,V=C/S,G=M/2,O=C/2,W=E/2,Z=v+1,ne=S+1,j=0,ae=0,ie=new F;for(let re=0;re<ne;re++){let se=re*V-O;for(let ue=0;ue<Z;ue++){let qe=ue*L-G;ie[_]=qe*b,ie[g]=se*T,ie[m]=W,c.push(ie.x,ie.y,ie.z),ie[_]=0,ie[g]=0,ie[m]=E>0?1:-1,h.push(ie.x,ie.y,ie.z),u.push(ue/v),u.push(1-re/S),j+=1}}for(let re=0;re<S;re++)for(let se=0;se<v;se++){let ue=d+se+Z*re,qe=d+se+Z*(re+1),ee=d+(se+1)+Z*(re+1),Ee=d+(se+1)+Z*re;l.push(ue,qe,Ee),l.push(qe,ee,Ee),ae+=6}o.addGroup(f,ae,U),f+=ae,d+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var fr=class n extends Ft{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let a=[],r=[],o=[],l=[],c=new F,h=new pe;r.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=i+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),r.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(r[d]/e+1)/2,h.y=(r[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)a.push(u,u+1,0);this.setIndex(a),this.setAttribute("position",new gt(r,3)),this.setAttribute("normal",new gt(o,3)),this.setAttribute("uv",new gt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Xi=class n extends Ft{constructor(e=1,t=1,i=1,s=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),a=Math.floor(a);let h=[],u=[],d=[],f=[],p=0,_=[],g=i/2,m=0;b(),r===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new gt(u,3)),this.setAttribute("normal",new gt(d,3)),this.setAttribute("uv",new gt(f,2));function b(){let M=new F,C=new F,E=0,v=(t-e)/i;for(let S=0;S<=a;S++){let U=[],L=S/a,V=L*(t-e)+e;for(let G=0;G<=s;G++){let O=G/s,W=O*l+o,Z=Math.sin(W),ne=Math.cos(W);C.x=V*Z,C.y=-L*i+g,C.z=V*ne,u.push(C.x,C.y,C.z),M.set(Z,v,ne).normalize(),d.push(M.x,M.y,M.z),f.push(O,1-L),U.push(p++)}_.push(U)}for(let S=0;S<s;S++)for(let U=0;U<a;U++){let L=_[U][S],V=_[U+1][S],G=_[U+1][S+1],O=_[U][S+1];(e>0||U!==0)&&(h.push(L,V,O),E+=3),(t>0||U!==a-1)&&(h.push(V,G,O),E+=3)}c.addGroup(m,E,0),m+=E}function T(M){let C=p,E=new pe,v=new F,S=0,U=M===!0?e:t,L=M===!0?1:-1;for(let G=1;G<=s;G++)u.push(0,g*L,0),d.push(0,L,0),f.push(.5,.5),p++;let V=p;for(let G=0;G<=s;G++){let W=G/s*l+o,Z=Math.cos(W),ne=Math.sin(W);v.x=U*ne,v.y=g*L,v.z=U*Z,u.push(v.x,v.y,v.z),d.push(0,L,0),E.x=Z*.5+.5,E.y=ne*.5*L+.5,f.push(E.x,E.y),p++}for(let G=0;G<s;G++){let O=C+G,W=V+G;M===!0?h.push(W,W+1,O):h.push(W+1,W,O),S+=3}c.addGroup(m,S,M===!0?1:2),m+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},bn=class n extends Xi{constructor(e=1,t=1,i=32,s=1,a=!1,r=0,o=Math.PI*2){super(0,e,t,i,s,a,r,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:r,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},sl=class n extends Ft{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let a=[],r=[];o(s),c(i),h(),this.setAttribute("position",new gt(a,3)),this.setAttribute("normal",new gt(a.slice(),3)),this.setAttribute("uv",new gt(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let T=new F,M=new F,C=new F;for(let E=0;E<t.length;E+=3)f(t[E+0],T),f(t[E+1],M),f(t[E+2],C),l(T,M,C,b)}function l(b,T,M,C){let E=C+1,v=[];for(let S=0;S<=E;S++){v[S]=[];let U=b.clone().lerp(M,S/E),L=T.clone().lerp(M,S/E),V=E-S;for(let G=0;G<=V;G++)G===0&&S===E?v[S][G]=U:v[S][G]=U.clone().lerp(L,G/V)}for(let S=0;S<E;S++)for(let U=0;U<2*(E-S)-1;U++){let L=Math.floor(U/2);U%2===0?(d(v[S][L+1]),d(v[S+1][L]),d(v[S][L])):(d(v[S][L+1]),d(v[S+1][L+1]),d(v[S+1][L]))}}function c(b){let T=new F;for(let M=0;M<a.length;M+=3)T.x=a[M+0],T.y=a[M+1],T.z=a[M+2],T.normalize().multiplyScalar(b),a[M+0]=T.x,a[M+1]=T.y,a[M+2]=T.z}function h(){let b=new F;for(let T=0;T<a.length;T+=3){b.x=a[T+0],b.y=a[T+1],b.z=a[T+2];let M=g(b)/2/Math.PI+.5,C=m(b)/Math.PI+.5;r.push(M,1-C)}p(),u()}function u(){for(let b=0;b<r.length;b+=6){let T=r[b+0],M=r[b+2],C=r[b+4],E=Math.max(T,M,C),v=Math.min(T,M,C);E>.9&&v<.1&&(T<.2&&(r[b+0]+=1),M<.2&&(r[b+2]+=1),C<.2&&(r[b+4]+=1))}}function d(b){a.push(b.x,b.y,b.z)}function f(b,T){let M=b*3;T.x=e[M+0],T.y=e[M+1],T.z=e[M+2]}function p(){let b=new F,T=new F,M=new F,C=new F,E=new pe,v=new pe,S=new pe;for(let U=0,L=0;U<a.length;U+=9,L+=6){b.set(a[U+0],a[U+1],a[U+2]),T.set(a[U+3],a[U+4],a[U+5]),M.set(a[U+6],a[U+7],a[U+8]),E.set(r[L+0],r[L+1]),v.set(r[L+2],r[L+3]),S.set(r[L+4],r[L+5]),C.copy(b).add(T).add(M).divideScalar(3);let V=g(C);_(E,L+0,b,V),_(v,L+2,T,V),_(S,L+4,M,V)}}function _(b,T,M,C){C<0&&b.x===1&&(r[T]=b.x-1),M.x===0&&M.z===0&&(r[T]=C/2/Math.PI+.5)}function g(b){return Math.atan2(b.z,-b.x)}function m(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var Io=new F,Do=new F,vh=new F,No=new ys,pr=class extends Ft{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),a=Math.cos(ea*t),r=e.getIndex(),o=e.getAttribute("position"),l=r?r.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d=new Map,f=[];for(let p=0;p<l;p+=3){r?(c[0]=r.getX(p),c[1]=r.getX(p+1),c[2]=r.getX(p+2)):(c[0]=p,c[1]=p+1,c[2]=p+2);let{a:_,b:g,c:m}=No;if(_.fromBufferAttribute(o,c[0]),g.fromBufferAttribute(o,c[1]),m.fromBufferAttribute(o,c[2]),No.getNormal(vh),u[0]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,u[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,u[2]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let b=0;b<3;b++){let T=(b+1)%3,M=u[b],C=u[T],E=No[h[b]],v=No[h[T]],S=`${M}_${C}`,U=`${C}_${M}`,L=d.get(U);L?(vh.dot(L.normal)<=a&&(f.push(E.x,E.y,E.z),f.push(v.x,v.y,v.z)),d.set(U,null)):d.has(S)||d.set(S,{index0:c[b],index1:c[T],normal:vh.clone()})}}for(let p of d.values())if(p){let{index0:_,index1:g}=p;Io.fromBufferAttribute(o,_),Do.fromBufferAttribute(o,g),f.push(Io.x,Io.y,Io.z),f.push(Do.x,Do.y,Do.z)}this.setAttribute("position",new gt(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Ui=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){$e("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),a=0;t.push(0);for(let r=1;r<=e;r++)i=this.getPoint(r/e),a+=i.distanceTo(s),t.push(a),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,a=i.length,r;t?r=t:r=e*i[a-1];let o=0,l=a-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-r,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===r)return s/(a-1);let h=i[s],d=i[s+1]-h,f=(r-h)/d;return(s+f)/(a-1)}getTangent(e,t){let s=e-1e-4,a=e+1e-4;s<0&&(s=0),a>1&&(a=1);let r=this.getPoint(s),o=this.getPoint(a),l=t||(r.isVector2?new pe:new F);return l.copy(o).sub(r).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new F,s=[],a=[],r=[],o=new F,l=new Mt;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new F)}a[0]=new F,r[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),a[0].crossVectors(s[0],o),r[0].crossVectors(s[0],a[0]);for(let f=1;f<=e;f++){if(a[f]=a[f-1].clone(),r[f]=r[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(pt(s[f-1].dot(s[f]),-1,1));a[f].applyMatrix4(l.makeRotationAxis(o,p))}r[f].crossVectors(s[f],a[f])}if(t===!0){let f=Math.acos(pt(a[0].dot(a[e]),-1,1));f/=e,s[0].dot(o.crossVectors(a[0],a[e]))>0&&(f=-f);for(let p=1;p<=e;p++)a[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),r[p].crossVectors(s[p],a[p])}return{tangents:s,normals:a,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ma=class extends Ui{constructor(e=0,t=0,i=1,s=1,a=0,r=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=a,this.aEndAngle=r,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new pe){let i=t,s=Math.PI*2,a=this.aEndAngle-this.aStartAngle,r=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=s;for(;a>s;)a-=s;a<Number.EPSILON&&(r?a=0:a=s),this.aClockwise===!0&&!r&&(a===s?a=-s:a=a-s);let o=this.aStartAngle+e*a,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},al=class extends ma{constructor(e,t,i,s,a,r){super(e,t,i,i,s,a,r),this.isArcCurve=!0,this.type="ArcCurve"}};function uu(){let n=0,e=0,t=0,i=0;function s(a,r,o,l){n=a,e=o,t=-3*a+3*r-2*o-l,i=2*a-2*r+o+l}return{initCatmullRom:function(a,r,o,l,c){s(r,o,c*(o-a),c*(l-r))},initNonuniformCatmullRom:function(a,r,o,l,c,h,u){let d=(r-a)/c-(o-a)/(c+h)+(o-r)/h,f=(o-r)/h-(l-r)/(h+u)+(l-o)/u;d*=h,f*=h,s(r,o,d,f)},calc:function(a){let r=a*a,o=r*a;return n+e*a+t*r+i*o}}}var Wd=new F,qd=new F,yh=new uu,_h=new uu,bh=new uu,rl=class extends Ui{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new F){let i=t,s=this.points,a=s.length,r=(a-(this.closed?0:1))*e,o=Math.floor(r),l=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:l===0&&o===a-1&&(o=a-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%a]:(qd.subVectors(s[0],s[1]).add(s[0]),c=qd);let u=s[o%a],d=s[(o+1)%a];if(this.closed||o+2<a?h=s[(o+2)%a]:(Wd.subVectors(s[a-1],s[a-2]).add(s[a-1]),h=Wd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),p<1e-4&&(p=_),g<1e-4&&(g=_),yh.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,_,g),_h.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,_,g),bh.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,_,g)}else this.curveType==="catmullrom"&&(yh.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),_h.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),bh.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(yh.calc(l),_h.calc(l),bh.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new F().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Xd(n,e,t,i,s){let a=(i-e)*.5,r=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+a+r)*l+(-3*t+3*i-2*a-r)*o+a*n+t}function um(n,e){let t=1-n;return t*t*e}function dm(n,e){return 2*(1-n)*n*e}function fm(n,e){return n*n*e}function Ja(n,e,t,i){return um(n,e)+dm(n,t)+fm(n,i)}function pm(n,e){let t=1-n;return t*t*t*e}function mm(n,e){let t=1-n;return 3*t*t*n*e}function gm(n,e){return 3*(1-n)*n*n*e}function xm(n,e){return n*n*n*e}function Ka(n,e,t,i,s){return pm(n,e)+mm(n,t)+gm(n,i)+xm(n,s)}var mr=class extends Ui{constructor(e=new pe,t=new pe,i=new pe,s=new pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new pe){let i=t,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return i.set(Ka(e,s.x,a.x,r.x,o.x),Ka(e,s.y,a.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ol=class extends Ui{constructor(e=new F,t=new F,i=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new F){let i=t,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return i.set(Ka(e,s.x,a.x,r.x,o.x),Ka(e,s.y,a.y,r.y,o.y),Ka(e,s.z,a.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},gr=class extends Ui{constructor(e=new pe,t=new pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new pe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ll=class extends Ui{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xr=class extends Ui{constructor(e=new pe,t=new pe,i=new pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new pe){let i=t,s=this.v0,a=this.v1,r=this.v2;return i.set(Ja(e,s.x,a.x,r.x),Ja(e,s.y,a.y,r.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cl=class extends Ui{constructor(e=new F,t=new F,i=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new F){let i=t,s=this.v0,a=this.v1,r=this.v2;return i.set(Ja(e,s.x,a.x,r.x),Ja(e,s.y,a.y,r.y),Ja(e,s.z,a.z,r.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vr=class extends Ui{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new pe){let i=t,s=this.points,a=(s.length-1)*e,r=Math.floor(a),o=a-r,l=s[r===0?r:r-1],c=s[r],h=s[r>s.length-2?s.length-1:r+1],u=s[r>s.length-3?s.length-1:r+2];return i.set(Xd(o,l.x,c.x,h.x,u.x),Xd(o,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new pe().fromArray(s))}return this}},Ah=Object.freeze({__proto__:null,ArcCurve:al,CatmullRomCurve3:rl,CubicBezierCurve:mr,CubicBezierCurve3:ol,EllipseCurve:ma,LineCurve:gr,LineCurve3:ll,QuadraticBezierCurve:xr,QuadraticBezierCurve3:cl,SplineCurve:vr}),hl=class extends Ui{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ah[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),a=0;for(;a<s.length;){if(s[a]>=i){let r=s[a]-i,o=this.curves[a],l=o.getLength(),c=l===0?0:1-r/l;return o.getPointAt(c,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,a=this.curves;s<a.length;s++){let r=a[s],o=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,l=r.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Ah[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},yr=class extends hl{constructor(e){super(),this.type="Path",this.currentPoint=new pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new gr(this.currentPoint.clone(),new pe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let a=new xr(this.currentPoint.clone(),new pe(e,t),new pe(i,s));return this.curves.push(a),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,a,r){let o=new mr(this.currentPoint.clone(),new pe(e,t),new pe(i,s),new pe(a,r));return this.curves.push(o),this.currentPoint.set(a,r),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new vr(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,a,r){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,a,r),this}absarc(e,t,i,s,a,r){return this.absellipse(e,t,i,i,s,a,r),this}ellipse(e,t,i,s,a,r,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,a,r,o,l),this}absellipse(e,t,i,s,a,r,o,l){let c=new ma(e,t,i,s,a,r,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ga=class extends yr{constructor(e){super(e),this.uuid=Gn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new yr().fromJSON(s))}return this}};function vm(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,a=Gf(n,0,s,t,!0),r=[];if(!a||a.next===a.prev)return r;let o,l,c;if(i&&(a=Sm(n,e,a,t)),n.length>80*t){o=n[0],l=n[1];let h=o,u=l;for(let d=t;d<s;d+=t){let f=n[d],p=n[d+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return _r(a,r,t,o,l,c,0),r}function Gf(n,e,t,i,s){let a;if(s===Nm(n,e,t,i)>0)for(let r=e;r<t;r+=i)a=jd(r/i|0,n[r],n[r+1],a);else for(let r=t-i;r>=e;r-=i)a=jd(r/i|0,n[r],n[r+1],a);return a&&xa(a,a.next)&&(Mr(a),a=a.next),a}function Ms(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(xa(t,t.next)||Vt(t.prev,t,t.next)===0)){if(Mr(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function _r(n,e,t,i,s,a,r){if(!n)return;!r&&a&&Cm(n,i,s,a);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(a?_m(n,i,s,a):ym(n)){e.push(l.i,n.i,c.i),Mr(n),n=c.next,o=c.next;continue}if(n=c,n===o){r?r===1?(n=bm(Ms(n),e),_r(n,e,t,i,s,a,2)):r===2&&Mm(n,e,t,i,s,a):_r(Ms(n),e,t,i,s,a,1);break}}}function ym(n){let e=n.prev,t=n,i=n.next;if(Vt(e,t,i)>=0)return!1;let s=e.x,a=t.x,r=i.x,o=e.y,l=t.y,c=i.y,h=Math.min(s,a,r),u=Math.min(o,l,c),d=Math.max(s,a,r),f=Math.max(o,l,c),p=i.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&$a(s,o,a,l,r,c,p.x,p.y)&&Vt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function _m(n,e,t,i){let s=n.prev,a=n,r=n.next;if(Vt(s,a,r)>=0)return!1;let o=s.x,l=a.x,c=r.x,h=s.y,u=a.y,d=r.y,f=Math.min(o,l,c),p=Math.min(h,u,d),_=Math.max(o,l,c),g=Math.max(h,u,d),m=Ch(f,p,e,t,i),b=Ch(_,g,e,t,i),T=n.prevZ,M=n.nextZ;for(;T&&T.z>=m&&M&&M.z<=b;){if(T.x>=f&&T.x<=_&&T.y>=p&&T.y<=g&&T!==s&&T!==r&&$a(o,h,l,u,c,d,T.x,T.y)&&Vt(T.prev,T,T.next)>=0||(T=T.prevZ,M.x>=f&&M.x<=_&&M.y>=p&&M.y<=g&&M!==s&&M!==r&&$a(o,h,l,u,c,d,M.x,M.y)&&Vt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;T&&T.z>=m;){if(T.x>=f&&T.x<=_&&T.y>=p&&T.y<=g&&T!==s&&T!==r&&$a(o,h,l,u,c,d,T.x,T.y)&&Vt(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;M&&M.z<=b;){if(M.x>=f&&M.x<=_&&M.y>=p&&M.y<=g&&M!==s&&M!==r&&$a(o,h,l,u,c,d,M.x,M.y)&&Vt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function bm(n,e){let t=n;do{let i=t.prev,s=t.next.next;!xa(i,s)&&qf(i,t,t.next,s)&&br(i,s)&&br(s,i)&&(e.push(i.i,t.i,s.i),Mr(t),Mr(t.next),t=n=s),t=t.next}while(t!==n);return Ms(t)}function Mm(n,e,t,i,s,a){let r=n;do{let o=r.next.next;for(;o!==r.prev;){if(r.i!==o.i&&Lm(r,o)){let l=Xf(r,o);r=Ms(r,r.next),l=Ms(l,l.next),_r(r,e,t,i,s,a,0),_r(l,e,t,i,s,a,0);return}o=o.next}r=r.next}while(r!==n)}function Sm(n,e,t,i){let s=[];for(let a=0,r=e.length;a<r;a++){let o=e[a]*i,l=a<r-1?e[a+1]*i:n.length,c=Gf(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Pm(c))}s.sort(Em);for(let a=0;a<s.length;a++)t=Tm(s[a],t);return t}function Em(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function Tm(n,e){let t=wm(n,e);if(!t)return e;let i=Xf(t,n);return Ms(i,i.next),Ms(t,t.next)}function wm(n,e){let t=e,i=n.x,s=n.y,a=-1/0,r;if(xa(n,t))return t;do{if(xa(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>a&&(a=u,r=t.x<t.next.x?t:t.next,u===i))return r}t=t.next}while(t!==e);if(!r)return null;let o=r,l=r.x,c=r.y,h=1/0;t=r;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Wf(s<c?i:a,s,l,c,s<c?a:i,s,t.x,t.y)){let u=Math.abs(s-t.y)/(i-t.x);br(t,n)&&(u<h||u===h&&(t.x>r.x||t.x===r.x&&Am(r,t)))&&(r=t,h=u)}t=t.next}while(t!==o);return r}function Am(n,e){return Vt(n.prev,n,e.prev)<0&&Vt(e.next,n,n.next)<0}function Cm(n,e,t,i){let s=n;do s.z===0&&(s.z=Ch(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Rm(s)}function Rm(n){let e,t=1;do{let i=n,s;n=null;let a=null;for(e=0;i;){e++;let r=i,o=0;for(let c=0;c<t&&(o++,r=r.nextZ,!!r);c++);let l=t;for(;o>0||l>0&&r;)o!==0&&(l===0||!r||i.z<=r.z)?(s=i,i=i.nextZ,o--):(s=r,r=r.nextZ,l--),a?a.nextZ=s:n=s,s.prevZ=a,a=s;i=r}a.nextZ=null,t*=2}while(e>1);return n}function Ch(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Pm(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Wf(n,e,t,i,s,a,r,o){return(s-r)*(e-o)>=(n-r)*(a-o)&&(n-r)*(i-o)>=(t-r)*(e-o)&&(t-r)*(a-o)>=(s-r)*(i-o)}function $a(n,e,t,i,s,a,r,o){return!(n===r&&e===o)&&Wf(n,e,t,i,s,a,r,o)}function Lm(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Im(n,e)&&(br(n,e)&&br(e,n)&&Dm(n,e)&&(Vt(n.prev,n,e.prev)||Vt(n,e.prev,e))||xa(n,e)&&Vt(n.prev,n,n.next)>0&&Vt(e.prev,e,e.next)>0)}function Vt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function xa(n,e){return n.x===e.x&&n.y===e.y}function qf(n,e,t,i){let s=Uo(Vt(n,e,t)),a=Uo(Vt(n,e,i)),r=Uo(Vt(t,i,n)),o=Uo(Vt(t,i,e));return!!(s!==a&&r!==o||s===0&&Fo(n,t,e)||a===0&&Fo(n,i,e)||r===0&&Fo(t,n,i)||o===0&&Fo(t,e,i))}function Fo(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Uo(n){return n>0?1:n<0?-1:0}function Im(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&qf(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function br(n,e){return Vt(n.prev,n,n.next)<0?Vt(n,e,n.next)>=0&&Vt(n,n.prev,e)>=0:Vt(n,e,n.prev)<0||Vt(n,n.next,e)<0}function Dm(n,e){let t=n,i=!1,s=(n.x+e.x)/2,a=(n.y+e.y)/2;do t.y>a!=t.next.y>a&&t.next.y!==t.y&&s<(t.next.x-t.x)*(a-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Xf(n,e){let t=Rh(n.i,n.x,n.y),i=Rh(e.i,e.x,e.y),s=n.next,a=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,a.next=i,i.prev=a,i}function jd(n,e,t,i){let s=Rh(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Mr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Rh(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Nm(n,e,t,i){let s=0;for(let a=e,r=t-i;a<t;a+=i)s+=(n[r]-n[a])*(n[a+1]+n[r+1]),r=a;return s}var Ph=class{static triangulate(e,t,i=2){return vm(e,t,i)}},xs=class n{static area(e){let t=e.length,i=0;for(let s=t-1,a=0;a<t;s=a++)i+=e[s].x*e[a].y-e[a].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],a=[];Yd(e),$d(i,e);let r=e.length;t.forEach(Yd);for(let l=0;l<t.length;l++)s.push(r),r+=t[l].length,$d(i,t[l]);let o=Ph.triangulate(i,s);for(let l=0;l<o.length;l+=3)a.push(o.slice(l,l+3));return a}};function Yd(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function $d(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Sr=class n extends Ft{constructor(e=new ga([new pe(.5,.5),new pe(-.5,.5),new pe(-.5,-.5),new pe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];r(c)}this.setAttribute("position",new gt(s,3)),this.setAttribute("uv",new gt(a,2)),this.computeVertexNormals();function r(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:Fm,T,M=!1,C,E,v,S;if(m){T=m.getSpacedPoints(h),M=!0,d=!1;let oe=m.isCatmullRomCurve3?m.closed:!1;C=m.computeFrenetFrames(h,oe),E=new F,v=new F,S=new F}d||(g=0,f=0,p=0,_=0);let U=o.extractPoints(c),L=U.shape,V=U.holes;!xs.isClockWise(L)&&(L=L.reverse());for(let oe=0,ye=V.length;oe<ye;oe++){let me=V[oe];xs.isClockWise(me)&&(V[oe]=me.reverse())}function O(oe){let me=10000000000000001e-36,Ne=oe[0];for(let Me=1;Me<=oe.length;Me++){let Qe=Me%oe.length,Oe=oe[Qe],it=Oe.x-Ne.x,nt=Oe.y-Ne.y,ft=it*it+nt*nt,B=Math.max(Math.abs(Oe.x),Math.abs(Oe.y),Math.abs(Ne.x),Math.abs(Ne.y)),jt=me*B*B;if(ft<=jt){oe.splice(Qe,1),Me--;continue}Ne=Oe}}O(L),V.forEach(O);let W=V.length,Z=L;for(let oe=0;oe<W;oe++){let ye=V[oe];L=L.concat(ye)}function ne(oe,ye,me){return ye||Ye("ExtrudeGeometry: vec does not exist"),oe.clone().addScaledVector(ye,me)}let j=L.length;function ae(oe,ye,me){let Ne,Me,Qe,Oe=oe.x-ye.x,it=oe.y-ye.y,nt=me.x-oe.x,ft=me.y-oe.y,B=Oe*Oe+it*it,jt=Oe*ft-it*nt;if(Math.abs(jt)>Number.EPSILON){let st=Math.sqrt(B),St=Math.sqrt(nt*nt+ft*ft),be=ye.x-it/st,Et=ye.y+Oe/st,A=me.x-ft/St,P=me.y+nt/St,y=((A-be)*ft-(P-Et)*nt)/(Oe*ft-it*nt);Ne=be+Oe*y-oe.x,Me=Et+it*y-oe.y;let x=Ne*Ne+Me*Me;if(x<=2)return new pe(Ne,Me);Qe=Math.sqrt(x/2)}else{let st=!1;Oe>Number.EPSILON?nt>Number.EPSILON&&(st=!0):Oe<-Number.EPSILON?nt<-Number.EPSILON&&(st=!0):Math.sign(it)===Math.sign(ft)&&(st=!0),st?(Ne=-it,Me=Oe,Qe=Math.sqrt(B)):(Ne=Oe,Me=it,Qe=Math.sqrt(B/2))}return new pe(Ne/Qe,Me/Qe)}let ie=[];for(let oe=0,ye=Z.length,me=ye-1,Ne=oe+1;oe<ye;oe++,me++,Ne++)me===ye&&(me=0),Ne===ye&&(Ne=0),ie[oe]=ae(Z[oe],Z[me],Z[Ne]);let re=[],se,ue=ie.concat();for(let oe=0,ye=W;oe<ye;oe++){let me=V[oe];se=[];for(let Ne=0,Me=me.length,Qe=Me-1,Oe=Ne+1;Ne<Me;Ne++,Qe++,Oe++)Qe===Me&&(Qe=0),Oe===Me&&(Oe=0),se[Ne]=ae(me[Ne],me[Qe],me[Oe]);re.push(se),ue=ue.concat(se)}let qe;if(g===0)qe=xs.triangulateShape(Z,V);else{let oe=[],ye=[];for(let me=0;me<g;me++){let Ne=me/g,Me=f*Math.cos(Ne*Math.PI/2),Qe=p*Math.sin(Ne*Math.PI/2)+_;for(let Oe=0,it=Z.length;Oe<it;Oe++){let nt=ne(Z[Oe],ie[Oe],Qe);ze(nt.x,nt.y,-Me),Ne===0&&oe.push(nt)}for(let Oe=0,it=W;Oe<it;Oe++){let nt=V[Oe];se=re[Oe];let ft=[];for(let B=0,jt=nt.length;B<jt;B++){let st=ne(nt[B],se[B],Qe);ze(st.x,st.y,-Me),Ne===0&&ft.push(st)}Ne===0&&ye.push(ft)}}qe=xs.triangulateShape(oe,ye)}let ee=qe.length,Ee=p+_;for(let oe=0;oe<j;oe++){let ye=d?ne(L[oe],ue[oe],Ee):L[oe];M?(v.copy(C.normals[0]).multiplyScalar(ye.x),E.copy(C.binormals[0]).multiplyScalar(ye.y),S.copy(T[0]).add(v).add(E),ze(S.x,S.y,S.z)):ze(ye.x,ye.y,0)}for(let oe=1;oe<=h;oe++)for(let ye=0;ye<j;ye++){let me=d?ne(L[ye],ue[ye],Ee):L[ye];M?(v.copy(C.normals[oe]).multiplyScalar(me.x),E.copy(C.binormals[oe]).multiplyScalar(me.y),S.copy(T[oe]).add(v).add(E),ze(S.x,S.y,S.z)):ze(me.x,me.y,u/h*oe)}for(let oe=g-1;oe>=0;oe--){let ye=oe/g,me=f*Math.cos(ye*Math.PI/2),Ne=p*Math.sin(ye*Math.PI/2)+_;for(let Me=0,Qe=Z.length;Me<Qe;Me++){let Oe=ne(Z[Me],ie[Me],Ne);ze(Oe.x,Oe.y,u+me)}for(let Me=0,Qe=V.length;Me<Qe;Me++){let Oe=V[Me];se=re[Me];for(let it=0,nt=Oe.length;it<nt;it++){let ft=ne(Oe[it],se[it],Ne);M?ze(ft.x,ft.y+T[h-1].y,T[h-1].x+me):ze(ft.x,ft.y,u+me)}}}Ue(),We();function Ue(){let oe=s.length/3;if(d){let ye=0,me=j*ye;for(let Ne=0;Ne<ee;Ne++){let Me=qe[Ne];Pt(Me[2]+me,Me[1]+me,Me[0]+me)}ye=h+g*2,me=j*ye;for(let Ne=0;Ne<ee;Ne++){let Me=qe[Ne];Pt(Me[0]+me,Me[1]+me,Me[2]+me)}}else{for(let ye=0;ye<ee;ye++){let me=qe[ye];Pt(me[2],me[1],me[0])}for(let ye=0;ye<ee;ye++){let me=qe[ye];Pt(me[0]+j*h,me[1]+j*h,me[2]+j*h)}}i.addGroup(oe,s.length/3-oe,0)}function We(){let oe=s.length/3,ye=0;de(Z,ye),ye+=Z.length;for(let me=0,Ne=V.length;me<Ne;me++){let Me=V[me];de(Me,ye),ye+=Me.length}i.addGroup(oe,s.length/3-oe,1)}function de(oe,ye){let me=oe.length;for(;--me>=0;){let Ne=me,Me=me-1;Me<0&&(Me=oe.length-1);for(let Qe=0,Oe=h+g*2;Qe<Oe;Qe++){let it=j*Qe,nt=j*(Qe+1),ft=ye+Ne+it,B=ye+Me+it,jt=ye+Me+nt,st=ye+Ne+nt;Xe(ft,B,jt,st)}}}function ze(oe,ye,me){l.push(oe),l.push(ye),l.push(me)}function Pt(oe,ye,me){ot(oe),ot(ye),ot(me);let Ne=s.length/3,Me=b.generateTopUV(i,s,Ne-3,Ne-2,Ne-1);ht(Me[0]),ht(Me[1]),ht(Me[2])}function Xe(oe,ye,me,Ne){ot(oe),ot(ye),ot(Ne),ot(ye),ot(me),ot(Ne);let Me=s.length/3,Qe=b.generateSideWallUV(i,s,Me-6,Me-3,Me-2,Me-1);ht(Qe[0]),ht(Qe[1]),ht(Qe[3]),ht(Qe[1]),ht(Qe[2]),ht(Qe[3])}function ot(oe){s.push(l[oe*3+0]),s.push(l[oe*3+1]),s.push(l[oe*3+2])}function ht(oe){a.push(oe.x),a.push(oe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Um(t,i,e)}static fromJSON(e,t){let i=[];for(let a=0,r=e.shapes.length;a<r;a++){let o=t[e.shapes[a]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ah[s.type]().fromJSON(s)),new n(i,e.options)}},Fm={generateTopUV:function(n,e,t,i,s){let a=e[t*3],r=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new pe(a,r),new pe(o,l),new pe(c,h)]},generateSideWallUV:function(n,e,t,i,s,a){let r=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],u=e[i*3+2],d=e[s*3],f=e[s*3+1],p=e[s*3+2],_=e[a*3],g=e[a*3+1],m=e[a*3+2];return Math.abs(o-h)<Math.abs(r-c)?[new pe(r,1-l),new pe(c,1-u),new pe(d,1-p),new pe(_,1-m)]:[new pe(o,1-l),new pe(h,1-u),new pe(f,1-p),new pe(g,1-m)]}};function Um(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let a=n[i];t.shapes.push(a.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Er=class n extends sl{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,a,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Oi=class n extends Ft{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let a=e/2,r=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,f=[],p=[],_=[],g=[];for(let m=0;m<h;m++){let b=m*d-r;for(let T=0;T<c;T++){let M=T*u-a;p.push(M,-b,0),_.push(0,0,1),g.push(T/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let b=0;b<o;b++){let T=b+c*m,M=b+c*(m+1),C=b+1+c*(m+1),E=b+1+c*m;f.push(T,M,E),f.push(M,C,E)}this.setIndex(f),this.setAttribute("position",new gt(p,3)),this.setAttribute("normal",new gt(_,3)),this.setAttribute("uv",new gt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Ss=class n extends Ft{constructor(e=.5,t=1,i=32,s=1,a=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:a,thetaLength:r},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/s,f=new F,p=new pe;for(let _=0;_<=s;_++){for(let g=0;g<=i;g++){let m=a+g/i*r;f.x=u*Math.cos(m),f.y=u*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,h.push(p.x,p.y)}u+=d}for(let _=0;_<s;_++){let g=_*(i+1);for(let m=0;m<i;m++){let b=m+g,T=b,M=b+i+1,C=b+i+2,E=b+1;o.push(T,M,E),o.push(M,C,E)}}this.setIndex(o),this.setAttribute("position",new gt(l,3)),this.setAttribute("normal",new gt(c,3)),this.setAttribute("uv",new gt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var an=class n extends Ft{constructor(e=1,t=32,i=16,s=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:a,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(r+o,Math.PI),c=0,h=[],u=new F,d=new F,f=[],p=[],_=[],g=[];for(let m=0;m<=i;m++){let b=[],T=m/i,M=r+T*o,C=e*Math.cos(M),E=Math.sqrt(e*e-C*C),v=0;m===0&&r===0?v=.5/t:m===i&&l===Math.PI&&(v=-.5/t);for(let S=0;S<=t;S++){let U=S/t,L=s+U*a;u.x=-E*Math.cos(L),u.y=C,u.z=E*Math.sin(L),p.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),g.push(U+v,1-T),b.push(c++)}h.push(b)}for(let m=0;m<i;m++)for(let b=0;b<t;b++){let T=h[m][b+1],M=h[m][b],C=h[m+1][b],E=h[m+1][b+1];(m!==0||r>0)&&f.push(T,M,E),(m!==i-1||l<Math.PI)&&f.push(M,C,E)}this.setIndex(f),this.setAttribute("position",new gt(p,3)),this.setAttribute("normal",new gt(_,3)),this.setAttribute("uv",new gt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Rs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Zd(s))s.isRenderTargetTexture?($e("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Zd(s[0])){let a=[];for(let r=0,o=s.length;r<o;r++)a[r]=s[r].clone();e[t][i]=a}else e[t][i]=s.slice();else e[t][i]=s}}return e}function bi(n){let e={};for(let t=0;t<n.length;t++){let i=Rs(n[t]);for(let s in i)e[s]=i[s]}return e}function Zd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Om(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function du(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:bt.workingColorSpace}var dc={clone:Rs,merge:bi},Bm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Bi=class extends sn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bm,this.fragmentShader=zm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Rs(e.uniforms),this.uniformsGroups=Om(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new we().setHex(s.value);break;case"v2":this.uniforms[i].value=new pe().fromArray(s.value);break;case"v3":this.uniforms[i].value=new F().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Rt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new et().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Mt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ul=class extends Bi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},_i=class extends sn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new we(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new we(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hr,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Wt=class extends sn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new we(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new we(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hr,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=Al,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},dl=class extends sn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Rf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},fl=class extends sn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Js(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Oo(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var is=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],a=t[i-1];i:{e:{let r;t:{n:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<a)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=s,s=t[++i],e<s)break e}r=t.length;break t}if(!(e>=a)){let o=t[1];e<o&&(i=2,a=o);for(let l=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=a,a=t[--i-1],e>=a)break e}r=i,i=0;break t}break i}for(;i<r;){let o=i+r>>>1;e<t[o]?r=o:i=o+1}if(s=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,s)}return this.interpolate_(i,a,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,a=e*s;for(let r=0;r!==s;++r)t[r]=i[a+r];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},pl=class extends is{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Eh,endingEnd:Eh}}intervalChanged_(e,t,i){let s=this.parameterPositions,a=e-2,r=e+1,o=s[a],l=s[r];if(o===void 0)switch(this.getSettings_().endingStart){case Th:a=e,o=2*t-i;break;case wh:a=s.length-2,o=t+s[a]-s[a+1];break;default:a=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Th:r=e,l=2*i-t;break;case wh:r=1,l=i+s[1]-s[0];break;default:r=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=a*h,this._offsetNext=r*h}interpolate_(e,t,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-t)/(s-t),_=p*p,g=_*p,m=-d*g+2*d*_-d*p,b=(1+d)*g+(-1.5-2*d)*_+(-.5+d)*p+1,T=(-1-f)*g+(1.5+f)*_+.5*p,M=f*g-f*_;for(let C=0;C!==o;++C)a[C]=m*r[h+C]+b*r[c+C]+T*r[l+C]+M*r[u+C];return a}},ml=class extends is{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)a[d]=r[c+d]*u+r[l+d]*h;return a}},gl=class extends is{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},xl=class extends is{interpolate_(e,t,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-t)/(s-t),_=1-p;for(let g=0;g!==o;++g)a[g]=r[c+g]*_+r[l+g]*p;return a}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let _=r[c+p],g=r[l+p],m=f*d+p*2,b=u[m],T=u[m+1],M=e*d+p*2,C=h[M],E=h[M+1],v=Hm(i,t,b,C,s);a[p]=jf(v,_,T,E,g)}return a}};function jf(n,e,t,i,s){let a=1-n;return a*a*a*e+3*a*a*n*t+3*a*n*n*i+n*n*n*s}function km(n,e,t,i,s){let a=1-n;return 3*a*a*(t-e)+6*a*n*(i-t)+3*n*n*(s-i)}function Hm(n,e,t,i,s){let a=(n-e)/(s-e);for(let r=0;r<8;r++){let o=jf(a,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=km(a,e,t,i,s);if(Math.abs(l)<1e-10)break;a=Math.max(0,Math.min(1,a-o/l))}return a}var zi=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Js(t,this.TimeBufferType),this.values=Js(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Js(e.times,Array),values:Js(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Oo(e.settings)&&(i.settings={inTangents:Js(e.settings.inTangents,Array),outTangents:Js(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new gl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ml(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new pl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new xl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Qa:t=this.InterpolantFactoryMethodDiscrete;break;case Jo:t=this.InterpolantFactoryMethodLinear;break;case Ho:t=this.InterpolantFactoryMethodSmooth;break;case Sh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return $e("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qa;case this.InterpolantFactoryMethodLinear:return Jo;case this.InterpolantFactoryMethodSmooth:return Ho;case this.InterpolantFactoryMethodBezier:return Sh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Oo(this.settings)&&(Jd(this.settings.inTangents,e),Jd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Oo(this.settings)&&(Kd(this.settings.inTangents,e),Kd(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,a=0,r=s-1;for(;a!==s&&i[a]<e;)++a;for(;r!==-1&&i[r]>t;)--r;if(++r,a!==0||r!==s){a>=r&&(r=Math.max(r,1),a=r-1);let o=this.getValueSize();this.times=i.slice(a,r),this.values=this.values.slice(a*o,r*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ye("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,a=i.length;a===0&&(Ye("KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==a;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Ye("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(r!==null&&r>l){Ye("KeyframeTrack: Out of order keys.",this,o,l,r),e=!1;break}r=l}if(s!==void 0&&R0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ye("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ho,a=e.length-1,r=1;for(let o=1;o<a;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*i,d=u-i,f=u+i;for(let p=0;p!==i;++p){let _=t[u+p];if(_!==t[d+p]||_!==t[f+p]){l=!0;break}}}if(l){if(o!==r){e[r]=e[o];let u=o*i,d=r*i;for(let f=0;f!==i;++f)t[d+f]=t[u+f]}++r}}if(a>0){e[r]=e[a];for(let o=a*i,l=r*i,c=0;c!==i;++c)t[l+c]=t[o+c];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Oo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Jd(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Kd(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}zi.prototype.ValueTypeName="";zi.prototype.TimeBufferType=Float32Array;zi.prototype.ValueBufferType=Float32Array;zi.prototype.DefaultInterpolation=Jo;var ns=class extends zi{constructor(e,t,i){super(e,t,i)}};ns.prototype.ValueTypeName="bool";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=Qa;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var vl=class extends zi{constructor(e,t,i,s){super(e,t,i,s)}};vl.prototype.ValueTypeName="color";var yl=class extends zi{constructor(e,t,i,s){super(e,t,i,s)}};yl.prototype.ValueTypeName="number";var _l=class extends is{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Ri.slerpFlat(a,0,r,c-o,r,c,l);return a}},Tr=class extends zi{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new _l(this.times,this.values,this.getValueSize(),e)}};Tr.prototype.ValueTypeName="quaternion";Tr.prototype.InterpolantFactoryMethodSmooth=void 0;var ss=class extends zi{constructor(e,t,i){super(e,t,i)}};ss.prototype.ValueTypeName="string";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=Qa;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var bl=class extends zi{constructor(e,t,i,s){super(e,t,i,s)}};bl.prototype.ValueTypeName="vector";var Ml=class{constructor(e,t,i){let s=this,a=!1,r=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,a===!1&&s.onStart!==void 0&&s.onStart(h,r,o),a=!0},this.itemEnd=function(h){r++,s.onProgress!==void 0&&s.onProgress(h,r,o),r===o&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Yf=new Ml,Sl=class{constructor(e){this.manager=e!==void 0?e:Yf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,a){i.load(e,s,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Sl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Es=class extends Qt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new we(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Bn=class extends Es{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new we(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Mh=new Mt,Qd=new F,ef=new F,va=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pe(512,512),this.mapType=Li,this.map=null,this.mapPass=null,this.matrix=new Mt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new es,this._frameExtents=new pe(1,1),this._viewportCount=1,this._viewports=[new Rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Qd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Qd),ef.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ef),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Mh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Mh,e.coordinateSystem,e.reversedDepth);let a=this._frameExtents,r=s?s.z/a.x:1,o=s?s.w/a.y:1,l=s?s.x/a.x:0,c=s?s.y/a.y:0;e.coordinateSystem===na||e.reversedDepth?t.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Mh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Bo=new F,zo=new Ri,gn=new F,wr=class extends Qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Mt,this.projectionMatrix=new Mt,this.projectionMatrixInverse=new Mt,this.coordinateSystem=Vi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Bo,zo,gn),gn.x===1&&gn.y===1&&gn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bo,zo,gn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Bo,zo,gn),gn.x===1&&gn.y===1&&gn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bo,zo,gn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Qn=new F,tf=new pe,nf=new pe,Jt=class extends wr{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=vs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ea*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return vs*2*Math.atan(Math.tan(ea*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Qn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Qn.x,Qn.y).multiplyScalar(-e/Qn.z),Qn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Qn.x,Qn.y).multiplyScalar(-e/Qn.z)}getViewSize(e,t){return this.getViewBounds(e,tf,nf),t.subVectors(nf,tf)}setViewOffset(e,t,i,s,a,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ea*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,a=-.5*s,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*s/l,t-=r.offsetY*i/c,s*=r.width/l,i*=r.height/c}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Lh=class extends va{constructor(){super(new Jt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=vs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,a=e.distance||t.far;(i!==t.fov||s!==t.aspect||a!==t.far)&&(t.fov=i,t.aspect=s,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Ar=class extends Es{constructor(e,t,i=0,s=Math.PI/3,a=0,r=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.target=new Qt,this.distance=i,this.angle=s,this.penumbra=a,this.decay=r,this.map=null,this.shadow=new Lh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Ih=class extends va{constructor(){super(new Jt(90,1,.5,500)),this.isPointLightShadow=!0}},Cr=class extends Es{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Ih}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ts=class extends wr{constructor(e=-1,t=1,i=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,a=i-e,r=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Dh=class extends va{constructor(){super(new Ts(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},zn=class extends Es{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.target=new Qt,this.shadow=new Dh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ks=-90,Qs=1,ya=class extends Qt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Jt(Ks,Qs,e,t);s.layers=this.layers,this.add(s);let a=new Jt(Ks,Qs,e,t);a.layers=this.layers,this.add(a);let r=new Jt(Ks,Qs,e,t);r.layers=this.layers,this.add(r);let o=new Jt(Ks,Qs,e,t);o.layers=this.layers,this.add(o);let l=new Jt(Ks,Qs,e,t);l.layers=this.layers,this.add(l);let c=new Jt(Ks,Qs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,a,r,o,l]=t;for(let c of t)this.remove(c);if(e===Vi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===na)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,r,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},El=class extends Jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var fu="\\[\\]\\.:\\/",Vm=new RegExp("["+fu+"]","g"),pu="[^"+fu+"]",Gm="[^"+fu.replace("\\.","")+"]",Wm=/((?:WC+[\/:])*)/.source.replace("WC",pu),qm=/(WCOD+)?/.source.replace("WCOD",Gm),Xm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",pu),jm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",pu),Ym=new RegExp("^"+Wm+qm+Xm+jm+"$"),$m=["material","materials","bones","map"],ko=["__proto__","constructor","prototype"],Nh=class{constructor(e,t,i){let s=i||kt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,a=i.length;s!==a;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},kt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Vm,"")}static parseTrackName(e){let t=Ym.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let a=i.nodeName.substring(s+1);$m.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(a){for(let r=0;r<a.length;r++){let o=a[r];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,a=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){$e("PropertyBinding: No target node found for track: "+this.path+".");return}if(ko.includes(i)||ko.includes(t.objectIndex)||ko.includes(s)||ko.includes(a)){Ye("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ye("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ye("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ye("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ye("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Ye("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let r=e[s];if(r===void 0){let c=t.nodeName;Ye("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}if(r[a]===void 0){Ye("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=a}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};kt.Composite=Nh;kt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};kt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};kt.prototype.GetterByBindingType=[kt.prototype._getValue_direct,kt.prototype._getValue_array,kt.prototype._getValue_arrayElement,kt.prototype._getValue_toArray];kt.prototype.SetterByBindingTypeAndVersioning=[[kt.prototype._setValue_direct,kt.prototype._setValue_direct_setNeedsUpdate,kt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_array,kt.prototype._setValue_array_setNeedsUpdate,kt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_arrayElement,kt.prototype._setValue_arrayElement_setNeedsUpdate,kt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_fromArray,kt.prototype._setValue_fromArray_setNeedsUpdate,kt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var r_=new Float32Array(1);var sf=new Mt,Rr=class{constructor(e,t,i=0,s=1/0){this.ray=new da(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new ra,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ye("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return sf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(sf),this}intersectObject(e,t=!0,i=[]){return Fh(e,this,i,t),i.sort(af),i}intersectObjects(e,t=!0,i=[]){for(let s=0,a=e.length;s<a;s++)Fh(e[s],this,i,t);return i.sort(af),i}};function af(n,e){return n.distance-e.distance}function Fh(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let a=n.children;for(let r=0,o=a.length;r<o;r++)Fh(a[r],e,t,!0)}}var _u=class _u{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let a=this.elements;return a[0]=e,a[2]=t,a[1]=i,a[3]=s,this}};_u.prototype.isMatrix2=!0;var Uh=_u;var Pr=class extends ts{constructor(e=10,t=10,i=4473924,s=8947848){i=new we(i),s=new we(s);let a=t/2,r=e/t,o=e/2,l=[],c=[];for(let d=0,f=0,p=-o;d<=t;d++,p+=r){l.push(-o,0,p,o,0,p),l.push(p,0,-o,p,0,o);let _=d===a?i:s;_.toArray(c,f),f+=3,_.toArray(c,f),f+=3,_.toArray(c,f),f+=3,_.toArray(c,f),f+=3}let h=new Ft;h.setAttribute("position",new gt(l,3)),h.setAttribute("color",new gt(c,3));let u=new Wi({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function mu(n,e,t,i){let s=Zm(i);switch(t){case tu:return n*e;case Sa:return n*e/s.components*s.byteLength;case Il:return n*e/s.components*s.byteLength;case os:return n*e*2/s.components*s.byteLength;case Dl:return n*e*2/s.components*s.byteLength;case iu:return n*e*3/s.components*s.byteLength;case on:return n*e*4/s.components*s.byteLength;case Nl:return n*e*4/s.components*s.byteLength;case Fr:case Ur:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Or:case Br:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ul:case Bl:return Math.max(n,16)*Math.max(e,8)/4;case Fl:case Ol:return Math.max(n,8)*Math.max(e,8)/2;case zl:case kl:case Vl:case Gl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Hl:case zr:case Wl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ql:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Xl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case jl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Yl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case $l:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Zl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Jl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Kl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Ql:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case ec:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case tc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case ic:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case nc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case sc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ac:case rc:case oc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case lc:case cc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case kr:case hc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Zm(n){switch(n){case Li:case Jh:return{byteLength:1,components:1};case Ma:case Kh:case ki:return{byteLength:2,components:1};case Pl:case Ll:return{byteLength:2,components:4};case rn:case Rl:case Ai:return{byteLength:4,components:1};case Qh:case eu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?$e("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function gp(){let n=null,e=!1,t=null,i=null;function s(a,r){i=n.requestAnimationFrame(s),t(a,r)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function tg(n){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=n.HALF_FLOAT;else if(h instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=n.SHORT;else if(h instanceof Uint32Array)p=n.UNSIGNED_INT;else if(h instanceof Int32Array)p=n.INT;else if(h instanceof Int8Array)p=n.BYTE;else if(h instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,h){let u=c.array,d=c.updateRanges;if(n.bindBuffer(h,l),d.length===0)n.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let p=1;p<d.length;p++){let _=d[f],g=d[p];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++f,d[f]=g)}d.length=f+1;for(let p=0,_=d.length;p<_;p++){let g=d[p];n.bufferSubData(h,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function a(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:a,remove:r,update:o}}var ig=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ng=`#ifdef USE_ALPHAHASH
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
#endif`,sg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ag=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,og=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lg=`#ifdef USE_AOMAP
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
#endif`,cg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hg=`#ifdef USE_BATCHING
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
#endif`,ug=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,dg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,pg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,mg=`#ifdef USE_IRIDESCENCE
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
#endif`,gg=`#ifdef USE_BUMPMAP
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
#endif`,xg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_g=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Mg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Sg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Eg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Tg=`#define PI 3.141592653589793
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
} // validated`,wg=`vec3 transformedNormal = objectNormal;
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
#endif`,Ag=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Pg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Lg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ig=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Dg=`#ifdef USE_ENVMAP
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
#endif`,Ng=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Fg=`#ifdef USE_ENVMAP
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
#endif`,Ug=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Og=`#ifdef USE_ENVMAP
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
#endif`,Bg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vg=`#ifdef USE_GRADIENTMAP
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
}`,Gg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,jg=`#ifdef USE_ANISOTROPY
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
#endif`,Yg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$g=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Kg=`PhysicalMaterial material;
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
#endif`,Qg=`uniform sampler2D dfgLUT;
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
}`,e1=`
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
#endif`,t1=`#if defined( RE_IndirectDiffuse )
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
#endif`,i1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,n1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,s1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,a1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,r1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,o1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,l1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,c1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,h1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,u1=`#if defined( USE_POINTS_UV )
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
#endif`,d1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,f1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,p1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,m1=`#if defined( USE_MORPHCOLORS )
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
#endif`,g1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,x1=`#ifdef USE_MORPHTARGETS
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
#endif`,v1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,y1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,b1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,M1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,S1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,E1=`#ifdef USE_NORMALMAP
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
#endif`,T1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,w1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,A1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,C1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,R1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,P1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,L1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,I1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,D1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,N1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,F1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,U1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,O1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,B1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,z1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,k1=`float getShadowMask() {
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
}`,H1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,V1=`#ifdef USE_SKINNING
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
#endif`,G1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,W1=`#ifdef USE_SKINNING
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
#endif`,q1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,X1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,j1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Y1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$1=`#ifdef USE_TRANSMISSION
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
#endif`,Z1=`#ifdef USE_TRANSMISSION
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
#endif`,J1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ex=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,tx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ix=`uniform sampler2D t2D;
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
}`,nx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sx=`uniform float backgroundBlurriness;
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
}`,ax=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ox=`#include <common>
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
}`,lx=`#if DEPTH_PACKING == 3200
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
}`,cx=`#define DISTANCE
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
}`,hx=`#define DISTANCE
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
}`,ux=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fx=`uniform float scale;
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
}`,px=`uniform vec3 diffuse;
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
}`,mx=`#include <common>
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
}`,gx=`uniform vec3 diffuse;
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
}`,xx=`#define LAMBERT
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
}`,vx=`#define LAMBERT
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
}`,yx=`#define MATCAP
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
}`,_x=`#define MATCAP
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
}`,bx=`#define NORMAL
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
}`,Mx=`#define NORMAL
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
}`,Sx=`#define PHONG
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
}`,Ex=`#define PHONG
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
}`,Tx=`#define STANDARD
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
}`,wx=`#define STANDARD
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
}`,Ax=`#define TOON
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
}`,Cx=`#define TOON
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
}`,Rx=`uniform float size;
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
}`,Px=`uniform vec3 diffuse;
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
}`,Lx=`#include <common>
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
}`,Ix=`uniform vec3 color;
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
}`,Dx=`uniform float rotation;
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
}`,Nx=`uniform vec3 diffuse;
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
}`,dt={alphahash_fragment:ig,alphahash_pars_fragment:ng,alphamap_fragment:sg,alphamap_pars_fragment:ag,alphatest_fragment:rg,alphatest_pars_fragment:og,aomap_fragment:lg,aomap_pars_fragment:cg,batching_pars_vertex:hg,batching_vertex:ug,begin_vertex:dg,beginnormal_vertex:fg,bsdfs:pg,iridescence_fragment:mg,bumpmap_pars_fragment:gg,clipping_planes_fragment:xg,clipping_planes_pars_fragment:vg,clipping_planes_pars_vertex:yg,clipping_planes_vertex:_g,color_fragment:bg,color_pars_fragment:Mg,color_pars_vertex:Sg,color_vertex:Eg,common:Tg,defaultnormal_vertex:wg,displacementmap_pars_vertex:Ag,displacementmap_vertex:Cg,emissivemap_fragment:Rg,emissivemap_pars_fragment:Pg,colorspace_fragment:Lg,colorspace_pars_fragment:Ig,envmap_fragment:Dg,envmap_common_pars_fragment:Ng,envmap_pars_fragment:Fg,envmap_pars_vertex:Ug,envmap_physical_pars_fragment:jg,envmap_vertex:Og,fog_vertex:Bg,fog_pars_vertex:zg,fog_fragment:kg,fog_pars_fragment:Hg,gradientmap_pars_fragment:Vg,lightmap_pars_fragment:Gg,lights_lambert_fragment:Wg,lights_lambert_pars_fragment:qg,lights_pars_begin:Xg,lights_toon_fragment:Yg,lights_toon_pars_fragment:$g,lights_phong_fragment:Zg,lights_phong_pars_fragment:Jg,lights_physical_fragment:Kg,lights_physical_pars_fragment:Qg,lights_fragment_begin:e1,lights_fragment_maps:t1,lights_fragment_end:i1,lightprobes_pars_fragment:n1,logdepthbuf_fragment:s1,logdepthbuf_pars_fragment:a1,logdepthbuf_pars_vertex:r1,logdepthbuf_vertex:o1,map_fragment:l1,map_pars_fragment:c1,map_particle_fragment:h1,map_particle_pars_fragment:u1,metalnessmap_fragment:d1,metalnessmap_pars_fragment:f1,morphinstance_vertex:p1,morphcolor_vertex:m1,morphnormal_vertex:g1,morphtarget_pars_vertex:x1,morphtarget_vertex:v1,normal_fragment_begin:y1,normal_fragment_maps:_1,normal_pars_fragment:b1,normal_pars_vertex:M1,normal_vertex:S1,normalmap_pars_fragment:E1,clearcoat_normal_fragment_begin:T1,clearcoat_normal_fragment_maps:w1,clearcoat_pars_fragment:A1,iridescence_pars_fragment:C1,opaque_fragment:R1,packing:P1,premultiplied_alpha_fragment:L1,project_vertex:I1,dithering_fragment:D1,dithering_pars_fragment:N1,roughnessmap_fragment:F1,roughnessmap_pars_fragment:U1,shadowmap_pars_fragment:O1,shadowmap_pars_vertex:B1,shadowmap_vertex:z1,shadowmask_pars_fragment:k1,skinbase_vertex:H1,skinning_pars_vertex:V1,skinning_vertex:G1,skinnormal_vertex:W1,specularmap_fragment:q1,specularmap_pars_fragment:X1,tonemapping_fragment:j1,tonemapping_pars_fragment:Y1,transmission_fragment:$1,transmission_pars_fragment:Z1,uv_pars_fragment:J1,uv_pars_vertex:K1,uv_vertex:Q1,worldpos_vertex:ex,background_vert:tx,background_frag:ix,backgroundCube_vert:nx,backgroundCube_frag:sx,cube_vert:ax,cube_frag:rx,depth_vert:ox,depth_frag:lx,distance_vert:cx,distance_frag:hx,equirect_vert:ux,equirect_frag:dx,linedashed_vert:fx,linedashed_frag:px,meshbasic_vert:mx,meshbasic_frag:gx,meshlambert_vert:xx,meshlambert_frag:vx,meshmatcap_vert:yx,meshmatcap_frag:_x,meshnormal_vert:bx,meshnormal_frag:Mx,meshphong_vert:Sx,meshphong_frag:Ex,meshphysical_vert:Tx,meshphysical_frag:wx,meshtoon_vert:Ax,meshtoon_frag:Cx,points_vert:Rx,points_frag:Px,shadow_vert:Lx,shadow_frag:Ix,sprite_vert:Dx,sprite_frag:Nx},Xr=class extends wi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new hr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new qi(5,5,5),a=new Bi({name:"CubemapFromEquirect",uniforms:Rs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:si,blending:ws});a.uniforms.tEquirect.value=t;let r=new Be(s,a),o=t.minFilter;return t.minFilter===Hn&&(t.minFilter=di),new ya(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let a=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,i,s);e.setRenderTarget(a)}},mc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ya(1,10,null),this._boxMesh=new Be(new qi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===kn||e.mapping===rs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zf(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=$f(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,a=this._cubeCamera;s.material=i,a.renderTarget=e,a.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),a.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$f(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function gc(n,e,t){return new Xr(n,{minFilter:Hn,generateMipmaps:e,type:ki,colorSpace:er,depthBuffer:t})}function Aa(n,e,t){return new Bi({name:n,uniforms:e,vertexShader:dt.cube_vert,fragmentShader:t,side:si,blending:ws,depthTest:!1,depthWrite:!1})}function $f(n){return Aa(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Zf(n){return Aa(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Fx=256,Jf=256,Ux=512,Su=class{constructor(e){this._cubeMapGenerator=new mc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,a=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,r=Math.min(Math.max(Vr(6/a),16),Fx),o=Math.min(2*r,Jf),l=2/o,c=2/r,h=Math.max(Math.sqrt(Math.max(a*a-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==r&&(i.dispose(),i=null),i===null&&(i=gc(r,!1,!1),i.texture.minFilter=di);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Ox());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=r>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===kn||e.mapping===rs?t[0].width||t[0].image.width:t.width/8,a=Math.min(Math.max(Vr(s),Jf),Ux);return this._sourceTarget!==null&&this._sourceTarget.width!==a&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=gc(a,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Ox(){return Aa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Le={common:{diffuse:{value:new we(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new we(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new we(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new we(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},Tn={basic:{uniforms:bi([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:bi([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new we(0)},envMapIntensity:{value:1}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:bi([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new we(0)},specular:{value:new we(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:bi([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new we(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:bi([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new we(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:bi([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:bi([Le.points,Le.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:bi([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:bi([Le.common,Le.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:bi([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:bi([Le.sprite,Le.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distance:{uniforms:bi([Le.common,Le.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distance_vert,fragmentShader:dt.distance_frag},shadow:{uniforms:bi([Le.lights,Le.fog,{color:{value:new we(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};Tn.physical={uniforms:bi([Tn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new et},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new we(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new we(0)},specularColor:{value:new we(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};var fc={r:0,b:0,g:0},Bx=new Mt,xp=new et;xp.set(-1,0,0,0,1,0,0,0,1);function zx(n,e,t,i,s,a){let r=new we(0),o=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,p=null;function _(C){let E=C.isScene===!0?C.background:null;if(E&&E.isTexture){let v=E.mapping;(v===kn||v===rs||v===Dr||v===Nr)&&C.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=g(C):E=e.get(E)}return E}function g(C){let E=C.background,v=f.get(C);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},f.set(C,v));let S=C.backgroundBlurriness;if(v.texture!==E||v.version!==E.pmremVersion||v.blurriness!==S){let U=E.image;if(!(U&&(E.isCubeTexture===!0?U.length===6&&U.includes(void 0)===!1:U.height>0)))return null;p===null&&(p=new Su(n)),v.renderTarget=p.fromTexture(E,S,v.renderTarget),v.texture!==E&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),E.addEventListener("dispose",v.onTextureDispose),v.texture=E),v.version=E.pmremVersion,v.blurriness=S}return v.renderTarget.texture}function m(C){let E=!1,v=_(C);v===null?T(r,o):v&&v.isColor&&(T(v,1),E=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,a):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(n.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function b(C,E){let v=_(E);v&&v.isCubeTexture?(c===void 0&&(c=new Be(new qi(1,1,1),new Bi({name:"BackgroundCubeMaterial",uniforms:Rs(Tn.backgroundCube.uniforms),vertexShader:Tn.backgroundCube.vertexShader,fragmentShader:Tn.backgroundCube.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,U,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Bx.makeRotationFromEuler(E.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(xp),c.material.toneMapped=bt.getTransfer(v.colorSpace)!==Ct,(h!==v||u!==v.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,d=n.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Be(new Oi(2,2),new Bi({name:"BackgroundMaterial",uniforms:Rs(Tn.background.uniforms),vertexShader:Tn.background.vertexShader,fragmentShader:Tn.background.fragmentShader,side:as,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=bt.getTransfer(v.colorSpace)!==Ct,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,d=n.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null))}function T(C,E){C.getRGB(fc,du(n)),t.buffers.color.setClear(fc.r,fc.g,fc.b,E,a)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return r},setClearColor:function(C,E=1){r.set(C),o=E,T(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(C){o=C,T(r,o)},render:m,addToRenderList:b,dispose:M}}function kx(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),a=s,r=!1;function o(V,G,O,W,Z){let ne=!1,j=u(V,W,O,G);a!==j&&(a=j,c(a.object)),ne=f(V,W,O,Z),ne&&p(V,W,O,Z),Z!==null&&e.update(Z,n.ELEMENT_ARRAY_BUFFER),(ne||r)&&(r=!1,M(V,G,O,W),Z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(Z).buffer))}function l(){return n.createVertexArray()}function c(V){return n.bindVertexArray(V)}function h(V){return n.deleteVertexArray(V)}function u(V,G,O,W){let Z=W.wireframe===!0,ne=i[G.id];ne===void 0&&(ne={},i[G.id]=ne);let j=V.isInstancedMesh===!0?V.id:0,ae=ne[j];ae===void 0&&(ae={},ne[j]=ae);let ie=ae[O.id];ie===void 0&&(ie={},ae[O.id]=ie);let re=ie[Z];return re===void 0&&(re=d(l()),ie[Z]=re),re}function d(V){let G=[],O=[],W=[];for(let Z=0;Z<t;Z++)G[Z]=0,O[Z]=0,W[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:O,attributeDivisors:W,object:V,attributes:{},index:null}}function f(V,G,O,W){let Z=a.attributes,ne=G.attributes,j=0,ae=O.getAttributes();for(let ie in ae)if(ae[ie].location>=0){let se=Z[ie],ue=ne[ie];if(ue===void 0&&(ie==="instanceMatrix"&&V.instanceMatrix&&(ue=V.instanceMatrix),ie==="instanceColor"&&V.instanceColor&&(ue=V.instanceColor)),se===void 0||se.attribute!==ue||ue&&se.data!==ue.data)return!0;j++}return a.attributesNum!==j||a.index!==W}function p(V,G,O,W){let Z={},ne=G.attributes,j=0,ae=O.getAttributes();for(let ie in ae)if(ae[ie].location>=0){let se=ne[ie];se===void 0&&(ie==="instanceMatrix"&&V.instanceMatrix&&(se=V.instanceMatrix),ie==="instanceColor"&&V.instanceColor&&(se=V.instanceColor));let ue={};ue.attribute=se,se&&se.data&&(ue.data=se.data),Z[ie]=ue,j++}a.attributes=Z,a.attributesNum=j,a.index=W}function _(){let V=a.newAttributes;for(let G=0,O=V.length;G<O;G++)V[G]=0}function g(V){m(V,0)}function m(V,G){let O=a.newAttributes,W=a.enabledAttributes,Z=a.attributeDivisors;O[V]=1,W[V]===0&&(n.enableVertexAttribArray(V),W[V]=1),Z[V]!==G&&(n.vertexAttribDivisor(V,G),Z[V]=G)}function b(){let V=a.newAttributes,G=a.enabledAttributes;for(let O=0,W=G.length;O<W;O++)G[O]!==V[O]&&(n.disableVertexAttribArray(O),G[O]=0)}function T(V,G,O,W,Z,ne,j){j===!0?n.vertexAttribIPointer(V,G,O,Z,ne):n.vertexAttribPointer(V,G,O,W,Z,ne)}function M(V,G,O,W){_();let Z=W.attributes,ne=O.getAttributes(),j=G.defaultAttributeValues;for(let ae in ne){let ie=ne[ae];if(ie.location>=0){let re=Z[ae];if(re===void 0&&(ae==="instanceMatrix"&&V.instanceMatrix&&(re=V.instanceMatrix),ae==="instanceColor"&&V.instanceColor&&(re=V.instanceColor)),re!==void 0){let se=re.normalized,ue=re.itemSize,qe=e.get(re);if(qe===void 0)continue;let ee=qe.buffer,Ee=qe.type,Ue=qe.bytesPerElement,We=Ee===n.INT||Ee===n.UNSIGNED_INT||re.gpuType===Rl;if(re.isInterleavedBufferAttribute){let de=re.data,ze=de.isInterleavedBuffer===!0?de.stride:de.itemSize,Pt=re.offset;if(de.isInstancedInterleavedBuffer||de.isInstancedBufferAttribute){for(let Xe=0;Xe<ie.locationSize;Xe++)m(ie.location+Xe,de.meshPerAttribute);V.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let Xe=0;Xe<ie.locationSize;Xe++)g(ie.location+Xe);n.bindBuffer(n.ARRAY_BUFFER,ee);for(let Xe=0;Xe<ie.locationSize;Xe++)T(ie.location+Xe,ue/ie.locationSize,Ee,se,ze*Ue,(Pt+ue/ie.locationSize*Xe)*Ue,We)}else{if(re.isInstancedBufferAttribute){for(let de=0;de<ie.locationSize;de++)m(ie.location+de,re.meshPerAttribute);V.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let de=0;de<ie.locationSize;de++)g(ie.location+de);n.bindBuffer(n.ARRAY_BUFFER,ee);for(let de=0;de<ie.locationSize;de++)T(ie.location+de,ue/ie.locationSize,Ee,se,ue*Ue,ue/ie.locationSize*de*Ue,We)}}else if(j!==void 0){let se=j[ae];if(se!==void 0)switch(se.length){case 2:n.vertexAttrib2fv(ie.location,se);break;case 3:n.vertexAttrib3fv(ie.location,se);break;case 4:n.vertexAttrib4fv(ie.location,se);break;default:n.vertexAttrib1fv(ie.location,se)}}}}b()}function C(){U();for(let V in i){let G=i[V];for(let O in G){let W=G[O];for(let Z in W){let ne=W[Z];for(let j in ne)h(ne[j].object),delete ne[j];delete W[Z]}}delete i[V]}}function E(V){if(i[V.id]===void 0)return;let G=i[V.id];for(let O in G){let W=G[O];for(let Z in W){let ne=W[Z];for(let j in ne)h(ne[j].object),delete ne[j];delete W[Z]}}delete i[V.id]}function v(V){for(let G in i){let O=i[G];for(let W in O){let Z=O[W];if(Z[V.id]===void 0)continue;let ne=Z[V.id];for(let j in ne)h(ne[j].object),delete ne[j];delete Z[V.id]}}}function S(V){for(let G in i){let O=i[G],W=V.isInstancedMesh===!0?V.id:0,Z=O[W];if(Z!==void 0){for(let ne in Z){let j=Z[ne];for(let ae in j)h(j[ae].object),delete j[ae];delete Z[ne]}delete O[W],Object.keys(O).length===0&&delete i[G]}}}function U(){L(),r=!0,a!==s&&(a=s,c(a.object))}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:U,resetDefaultState:L,dispose:C,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:v,initAttributes:_,enableAttribute:g,disableUnusedAttributes:b}}function Hx(n,e,t){let i;function s(l){i=l}function a(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function r(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,i,1)}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function Vx(n,e,t,i){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(v){return!(v!==on&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let S=v===ki&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==Li&&v!==Ai&&!S&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&($e("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&$e("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&$e("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:b,maxVaryings:T,maxFragmentUniforms:M,maxSamples:C,samples:E}}function Gx(n){let e=this,t=null,i=0,s=!1,a=!1,r=new tn,o=new et,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,m=n.get(u);if(!s||p===null||p.length===0||a&&!g)a?h(null):c();else{let b=a?0:i,T=b*4,M=m.clippingState||null;l.value=M,M=h(p,d,T,f);for(let C=0;C!==T;++C)M[C]=t[C];m.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,p){let _=u!==null?u.length:0,g=null;if(_!==0){if(g=l.value,p!==!0||g===null){let m=f+_*4,b=d.matrixWorldInverse;o.getNormalMatrix(b),(g===null||g.length<m)&&(g=new Float32Array(m));for(let T=0,M=f;T!==_;++T,M+=4)r.copy(u[T]).applyMatrix4(b,o),r.normal.toArray(g,M),g[M+3]=r.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}var Kf=256,Wx=3,qx=20,vp=256,yp=16,Xx=3,jx=new F,Yx=new we,Ta=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new mc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,a={}){let{size:r=256,position:o=jx}=a,l=this._renderer;this._setSize(r);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(Yx));let g=new ya(i,s,h);return g.position.copy(o),g.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Kf,Vr(e))}_fromTexture(e,t){e.mapping===kn||e.mapping===rs?this._setSize(e.image.length===0?Kf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=gc(e,!1,!1),i=Math.log2(e)-Wx;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=gc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=$x(),this._integrationMaterial=Zx());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/yp);for(let r=0;r<=i;r++){let o=n.lodToRoughness(r,i);if(r>i-Xx)a.roughness.value=o,this._cubeMapGenerator.render(e,r,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(vp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,r,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Jx());let i=this._blurMaterial,s=i.uniforms,a=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=a.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(a,0,i)}};function $x(){return Aa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${vp}u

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
	`)}function Zx(){return Aa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:yp}},`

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
	`)}function Jx(){return Aa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${qx}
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
	`)}function Kx(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?r(d):a(d)}function a(d){if(d&&d.isTexture){let f=d.mapping;if(f===Dr||f===Nr)if(e.has(d)){let p=e.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let _=new Xr(p.height);return _.fromEquirectangularTexture(n,d),e.set(d,_),d.addEventListener("dispose",c),o(_.texture,d.mapping)}else return null}}return d}function r(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===Dr||f===Nr,_=f===kn||f===rs;if(p||_){let g=t.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new Ta(n)),g=p?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let b=d.image;return p&&b&&b.height>0||_&&b&&l(b)?(i===null&&(i=new Ta(n)),g=p?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function o(d,f){return f===Dr?d.mapping=kn:f===Nr&&(d.mapping=rs),d}function l(d){let f=0,p=6;for(let _=0;_<p;_++)d[_]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function Qx(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Gi("WebGLRenderer: "+i+" extension not supported."),s}}}function ev(n,e,t,i){let s={},a=new WeakMap,r=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],r.unregister(p);let _=a.get(p);_&&(e.remove(_),a.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),r.register(_,_.id,_),t.memory.geometries++),_}function h(p){let _=p.attributes;for(let g in _)e.update(_[g],n.ARRAY_BUFFER)}function u(p){let _=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let b=_!==null?_.count:g.count-1,T=g.count>=65535?ca:la,M=new T(Math.ceil(b/3)*6,1),C=M.array;if(_!==null){let v=_.array;m=_.version;for(let S=0,U=0;S<b;S+=3){let L=v[S+0],V=v[S+1],G=v[S+2];C[U++]=L,C[U++]=V,C[U++]=V,C[U++]=G,C[U++]=G,C[U++]=L}}else{m=g.version;for(let v=0,S=0;v<b;v+=3){let U=v+0,L=v+1,V=v+2;C[S++]=U,C[S++]=L,C[S++]=L,C[S++]=V,C[S++]=V,C[S++]=U}}M.version=m;let E=a.get(p);E&&e.remove(E),a.set(p,M)}function d(p){let _=a.get(p);if(_){let g=p.index;g!==null&&_.version<g.version&&u(p)}else u(p);return a.get(p)}function f(){for(let p in s){let _=s[p].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function tv(n,e,t){let i;function s(u){i=u}let a,r;function o(u){a=u.type,r=u.bytesPerElement}function l(u,d){n.drawElements(i,d,a,u*r),t.update(d,i,1)}function c(u,d,f){f!==0&&(n.drawElementsInstanced(i,d,a,u*r,f),t.update(d,i,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,a,u,0,f);let _=0;for(let g=0;g<f;g++)_+=d[g];t.update(_,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function iv(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,o){switch(t.calls++,r){case n.TRIANGLES:t.triangles+=o*(a/3);break;case n.LINES:t.lines+=o*(a/2);break;case n.LINE_STRIP:t.lines+=o*(a-1);break;case n.LINE_LOOP:t.lines+=o*a;break;case n.POINTS:t.points+=o*a;break;default:Ye("WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function nv(n,e,t){let i=new WeakMap,s=new Rt;function a(r,o,l){let c=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let U=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",U)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],T=0;f===!0&&(T=1),p===!0&&(T=2),_===!0&&(T=3);let M=o.attributes.position.count*T,C=1;M>e.maxTextureSize&&(C=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let E=new Float32Array(M*C*4*u),v=new sr(E,M,C,u);v.type=Ai,v.needsUpdate=!0;let S=T*4;for(let L=0;L<u;L++){let V=g[L],G=m[L],O=b[L],W=M*C*4*L;for(let Z=0;Z<V.count;Z++){let ne=Z*S;f===!0&&(s.fromBufferAttribute(V,Z),E[W+ne+0]=s.x,E[W+ne+1]=s.y,E[W+ne+2]=s.z,E[W+ne+3]=0),p===!0&&(s.fromBufferAttribute(G,Z),E[W+ne+4]=s.x,E[W+ne+5]=s.y,E[W+ne+6]=s.z,E[W+ne+7]=0),_===!0&&(s.fromBufferAttribute(O,Z),E[W+ne+8]=s.x,E[W+ne+9]=s.y,E[W+ne+10]=s.z,E[W+ne+11]=O.itemSize===4?s.w:1)}}d={count:u,texture:v,size:new pe(M,C)},i.set(o,d),o.addEventListener("dispose",U)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",r.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:a}}function sv(n,e,t,i,s){let a=new WeakMap;function r(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(a.get(d)!==h&&(e.update(d),a.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),a.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),a.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;a.get(f)!==h&&(f.update(),a.set(f,h))}return d}function o(){a=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:r,dispose:o}}var av={[Gh]:"LINEAR_TONE_MAPPING",[Wh]:"REINHARD_TONE_MAPPING",[qh]:"CINEON_TONE_MAPPING",[Ir]:"ACES_FILMIC_TONE_MAPPING",[jh]:"AGX_TONE_MAPPING",[Yh]:"NEUTRAL_TONE_MAPPING",[Xh]:"CUSTOM_TONE_MAPPING"};function rv(n,e,t,i,s,a){let r=new wi(e,t,{type:n,depthBuffer:s,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ft;h.setAttribute("position",new gt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new gt([0,2,0,0,2,0],2));let u=new ul({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Be(h,u),f=new Ts(-1,1,1,-1,0,1),p=null,_=null,g=!1,m,b=null,T=[],M=!1,C=performance.now();this.setSize=function(E,v){r.setSize(E,v),o!==null&&o.setSize(E,v),l!==null&&l.setSize(E,v);for(let S=0;S<T.length;S++){let U=T[S];U.setSize&&U.setSize(E,v)}},this.setEffects=function(E){T=E,M=T.length>0&&T[0].isRenderPass===!0;let v=r.width,S=r.height;T.length>0&&o===null&&(o=new wi(v,S,{type:ki,depthBuffer:!1,stencilBuffer:!1}),l=new wi(v,S,{type:ki,depthBuffer:!1,stencilBuffer:!1}));let U=s===!0&&T.some(L=>L.needsDepthTexture===!0);U!==(r.depthTexture!==null)&&(U===!0&&c===null&&(c=new On(v,S),a===!0&&(c.format=Sn,c.type=Cs)),r.dispose(),r.depthTexture=U?c:null,r.resolveDepthBuffer=U,r.storeMultisampledDepthBuffer=U);for(let L=0;L<T.length;L++){let V=T[L];V.setSize&&V.setSize(v,S),U&&V.needsDepthTexture===!0&&V.setDepthTexture&&V.setDepthTexture(c)}},this.begin=function(E,v){if(g||E.toneMapping===Mn&&T.length===0)return!1;if(b=v,v!==null){let S=v.width,U=v.height;(r.width!==S||r.height!==U)&&this.setSize(S,U)}return M===!1&&E.setRenderTarget(r),m=E.toneMapping,E.toneMapping=Mn,!0},this.hasRenderPass=function(){return M},this.end=function(E){E.toneMapping=m,g=!0;let v=performance.now(),S=(v-C)/1e3;C=v;let U=r,L=o;for(let V=0;V<T.length;V++){let G=T[V];G.enabled!==!1&&(G.render(E,L,U,S),G.needsSwap!==!1&&(U=L,L=L===o?l:o))}if(p!==E.outputColorSpace||_!==E.toneMapping){p=E.outputColorSpace,_=E.toneMapping,u.defines={},bt.getTransfer(p)===Ct&&(u.defines.SRGB_TRANSFER="");let V=av[_];V&&(u.defines[V]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=U.texture,E.setRenderTarget(b),E.render(d,f),b=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var _p=new Ti,bp=new On(1,1),Mp=new ur(1),Sp=new sr,Ep=new el,Tp=new hr,Qf=[],ep=[],tp=new Float32Array(16),ip=new Float32Array(9),np=new Float32Array(4);function Ca(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,a=Qf[s];if(a===void 0&&(a=new Float32Array(s),Qf[s]=a),e!==0){i.toArray(a,0);for(let r=1,o=0;r!==e;++r)o+=t,n[r].toArray(a,o)}return a}function ai(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function ri(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function xc(n,e){let t=ep[e];t===void 0&&(t=new Int32Array(e),ep[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function ov(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function lv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ai(t,e))return;n.uniform2fv(this.addr,e),ri(t,e)}}function cv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ai(t,e))return;n.uniform3fv(this.addr,e),ri(t,e)}}function hv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ai(t,e))return;n.uniform4fv(this.addr,e),ri(t,e)}}function uv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(ai(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),ri(t,e)}else{if(ai(t,i))return;np.set(i),n.uniformMatrix2fv(this.addr,!1,np),ri(t,i)}}function dv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(ai(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),ri(t,e)}else{if(ai(t,i))return;ip.set(i),n.uniformMatrix3fv(this.addr,!1,ip),ri(t,i)}}function fv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(ai(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),ri(t,e)}else{if(ai(t,i))return;tp.set(i),n.uniformMatrix4fv(this.addr,!1,tp),ri(t,i)}}function pv(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function mv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ai(t,e))return;n.uniform2iv(this.addr,e),ri(t,e)}}function gv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ai(t,e))return;n.uniform3iv(this.addr,e),ri(t,e)}}function xv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ai(t,e))return;n.uniform4iv(this.addr,e),ri(t,e)}}function vv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function yv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ai(t,e))return;n.uniform2uiv(this.addr,e),ri(t,e)}}function _v(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ai(t,e))return;n.uniform3uiv(this.addr,e),ri(t,e)}}function bv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ai(t,e))return;n.uniform4uiv(this.addr,e),ri(t,e)}}function vc(n){return n.version===0&&(n.compareFunction=au,n.needsUpdate=!0),n}function Mv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let a;this.type===n.SAMPLER_2D_SHADOW?a=vc(bp):a=_p,t.setTexture2D(e||a,s)}function Sv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Ep,s)}function Ev(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let a;this.type===n.SAMPLER_CUBE_SHADOW?a=vc(Mp):a=Tp,t.setTextureCube(e||a,s)}function Tv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Sp,s)}function wv(n){switch(n){case 5126:return ov;case 35664:return lv;case 35665:return cv;case 35666:return hv;case 35674:return uv;case 35675:return dv;case 35676:return fv;case 5124:case 35670:return pv;case 35667:case 35671:return mv;case 35668:case 35672:return gv;case 35669:case 35673:return xv;case 5125:return vv;case 36294:return yv;case 36295:return _v;case 36296:return bv;case 35678:case 36198:case 36298:case 36306:case 35682:return Mv;case 35679:case 36299:case 36307:return Sv;case 35680:case 36300:case 36308:case 36293:return Ev;case 36289:case 36303:case 36311:case 36292:return Tv}}function Av(n,e){n.uniform1fv(this.addr,e)}function Cv(n,e){let t=Ca(e,this.size,2);n.uniform2fv(this.addr,t)}function Rv(n,e){let t=Ca(e,this.size,3);n.uniform3fv(this.addr,t)}function Pv(n,e){let t=Ca(e,this.size,4);n.uniform4fv(this.addr,t)}function Lv(n,e){let t=Ca(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Iv(n,e){let t=Ca(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Dv(n,e){let t=Ca(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Nv(n,e){n.uniform1iv(this.addr,e)}function Fv(n,e){n.uniform2iv(this.addr,e)}function Uv(n,e){n.uniform3iv(this.addr,e)}function Ov(n,e){n.uniform4iv(this.addr,e)}function Bv(n,e){n.uniform1uiv(this.addr,e)}function zv(n,e){n.uniform2uiv(this.addr,e)}function kv(n,e){n.uniform3uiv(this.addr,e)}function Hv(n,e){n.uniform4uiv(this.addr,e)}function Vv(n,e,t){let i=this.cache,s=e.length,a=xc(t,s);ai(i,a)||(n.uniform1iv(this.addr,a),ri(i,a));let r;this.type===n.SAMPLER_2D_SHADOW?r=vc(bp):r=_p;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||r,a[o])}function Gv(n,e,t){let i=this.cache,s=e.length,a=xc(t,s);ai(i,a)||(n.uniform1iv(this.addr,a),ri(i,a));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||Ep,a[r])}function Wv(n,e,t){let i=this.cache,s=e.length,a=xc(t,s);ai(i,a)||(n.uniform1iv(this.addr,a),ri(i,a));let r;this.type===n.SAMPLER_CUBE_SHADOW?r=vc(Mp):r=Tp;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||r,a[o])}function qv(n,e,t){let i=this.cache,s=e.length,a=xc(t,s);ai(i,a)||(n.uniform1iv(this.addr,a),ri(i,a));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||Sp,a[r])}function Xv(n){switch(n){case 5126:return Av;case 35664:return Cv;case 35665:return Rv;case 35666:return Pv;case 35674:return Lv;case 35675:return Iv;case 35676:return Dv;case 5124:case 35670:return Nv;case 35667:case 35671:return Fv;case 35668:case 35672:return Uv;case 35669:case 35673:return Ov;case 5125:return Bv;case 36294:return zv;case 36295:return kv;case 36296:return Hv;case 35678:case 36198:case 36298:case 36306:case 35682:return Vv;case 35679:case 36299:case 36307:return Gv;case 35680:case 36300:case 36308:case 36293:return Wv;case 36289:case 36303:case 36311:case 36292:return qv}}var Eu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=wv(t.type)}},Tu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Xv(t.type)}},wu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let a=0,r=s.length;a!==r;++a){let o=s[a];o.setValue(e,t[o.id],i)}}},bu=/(\w+)(\])?(\[|\.)?/g;function sp(n,e){n.seq.push(e),n.map[e.id]=e}function jv(n,e,t){let i=n.name,s=i.length;for(bu.lastIndex=0;;){let a=bu.exec(i),r=bu.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===s){sp(t,c===void 0?new Eu(o,n,e):new Tu(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new wu(o),sp(t,u)),t=u}}}var Ea=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let o=e.getActiveUniform(t,r),l=e.getUniformLocation(t,o.name);jv(o,l,this)}let s=[],a=[];for(let r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(r):a.push(r);s.length>0&&(this.seq=s.concat(a))}setValue(e,t,i,s){let a=this.map[t];a!==void 0&&a.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let a=0,r=t.length;a!==r;++a){let o=t[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,a=e.length;s!==a;++s){let r=e[s];r.id in t&&i.push(r)}return i}};function ap(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Yv=37297,$v=0;function Zv(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let r=s;r<a;r++){let o=r+1;i.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return i.join(`
`)}var rp=new et;function Jv(n){bt._getMatrix(rp,bt.workingColorSpace,n);let e=`mat3( ${rp.elements.map(t=>t.toFixed(4))} )`;switch(bt.getTransfer(n)){case tr:return[e,"LinearTransferOETF"];case Ct:return[e,"sRGBTransferOETF"];default:return $e("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function op(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),a=(n.getShaderInfoLog(e)||"").trim();if(i&&a==="")return"";let r=/ERROR: 0:(\d+)/.exec(a);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+a+`

`+Zv(n.getShaderSource(e),o)}else return a}function Kv(n,e){let t=Jv(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Qv={[Gh]:"Linear",[Wh]:"Reinhard",[qh]:"Cineon",[Ir]:"ACESFilmic",[jh]:"AgX",[Yh]:"Neutral",[Xh]:"Custom"};function ey(n,e){let t=Qv[e];return t===void 0?($e("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var pc=new F;function ty(){bt.getLuminanceCoefficients(pc);let n=pc.x.toFixed(4),e=pc.y.toFixed(4),t=pc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function iy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qr).join(`
`)}function ny(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function sy(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let a=n.getActiveAttrib(e,s),r=a.name,o=1;a.type===n.FLOAT_MAT2&&(o=2),a.type===n.FLOAT_MAT3&&(o=3),a.type===n.FLOAT_MAT4&&(o=4),t[r]={type:a.type,location:n.getAttribLocation(e,r),locationSize:o}}return t}function qr(n){return n!==""}function lp(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function cp(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ay=/^[ \t]*#include +<([\w\d./]+)>/gm;function Au(n){return n.replace(ay,ry)}function ry(n,e){let t=dt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Au(t)}var oy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hp(n){return n.replace(oy,ly)}function ly(n,e,t,i){let s="";for(let a=parseInt(e);a<parseInt(t);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function up(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var cy={[Lr]:"SHADOWMAP_TYPE_PCF",[_a]:"SHADOWMAP_TYPE_VSM"};function hy(n){return cy[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var uy={[rs]:"ENVMAP_MODE_REFRACTION"};function dy(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":uy[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var fy={[Al]:"ENVMAP_BLENDING_MULTIPLY",[wf]:"ENVMAP_BLENDING_MIX",[Af]:"ENVMAP_BLENDING_ADD"};function py(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":fy[n.combine]||"ENVMAP_BLENDING_NONE"}function my(n,e,t,i){let s=n.getContext(),a=t.defines,r=t.vertexShader,o=t.fragmentShader,l=hy(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=dy(t),u=py(t),d=iy(t),f=ny(a),p=s.createProgram(),_,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(qr).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(qr).join(`
`),g.length>0&&(g+=`
`)):(_=[up(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qr).join(`
`),g=[up(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Mn?"#define TONE_MAPPING":"",t.toneMapping!==Mn?dt.tonemapping_pars_fragment:"",t.toneMapping!==Mn?ey("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,Kv("linearToOutputTexel",t.outputColorSpace),ty(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(qr).join(`
`)),r=Au(r),r=lp(r,t),r=cp(r,t),o=Au(o),o=lp(o,t),o=cp(o,t),r=hp(r),o=hp(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",t.glslVersion===ou?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ou?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let b=m+_+r,T=m+g+o,M=ap(s,s.VERTEX_SHADER,b),C=ap(s,s.FRAGMENT_SHADER,T);s.attachShader(p,M),s.attachShader(p,C),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function E(L){if(n.debug.checkShaderErrors){let V=s.getProgramInfoLog(p)||"",G=s.getShaderInfoLog(M)||"",O=s.getShaderInfoLog(C)||"",W=V.trim(),Z=G.trim(),ne=O.trim(),j=!0,ae=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(j=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,M,C);else{let ie=op(s,M,"vertex"),re=op(s,C,"fragment");Ye("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+W+`
`+ie+`
`+re)}else W!==""?$e("WebGLProgram: Program Info Log:",W):(Z===""||ne==="")&&(ae=!1);ae&&(L.diagnostics={runnable:j,programLog:W,vertexShader:{log:Z,prefix:_},fragmentShader:{log:ne,prefix:g}})}s.deleteShader(M),s.deleteShader(C),v=new Ea(s,p),S=sy(s,p)}let v;this.getUniforms=function(){return v===void 0&&E(this),v};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(p,Yv)),U},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=$v++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=C,this}var gy=0,Cu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Ru(e),t.set(e,i)),i}},Ru=class{constructor(e){this.id=gy++,this.code=e,this.usedTimes=0}};function xy(n){return n===os||n===zr||n===kr}function vy(n,e,t,i,s,a){let r=new ra,o=new Cu,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,S,U,L,V,G){let O=L.fog,W=V.geometry,Z=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?L.environment:null,ne=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,j=e.get(v.envMap||Z,ne),ae=d[v.type],ie=i.precision;v.precision!==null&&(ie=i.getMaxPrecision(v.precision),ie!==v.precision&&$e("WebGLProgram.getParameters:",v.precision,"not supported, using",ie,"instead."));let re=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,se=re!==void 0?re.length:0,ue=0;W.morphAttributes.position!==void 0&&(ue=1),W.morphAttributes.normal!==void 0&&(ue=2),W.morphAttributes.color!==void 0&&(ue=3);let qe,ee,Ee,Ue;if(ae){let Pe=Tn[ae];qe=Pe.vertexShader,ee=Pe.fragmentShader}else{qe=v.vertexShader,ee=v.fragmentShader;let Pe=o.getVertexShaderStage(v),ut=o.getFragmentShaderStage(v);o.update(v,Pe,ut),Ee=Pe.id,Ue=ut.id}let We=n.getRenderTarget(),de=n.state.buffers.depth.getReversed(),ze=V.isInstancedMesh===!0,Pt=V.isBatchedMesh===!0,Xe=!!v.map,ot=!!v.matcap,ht=!!j,oe=ht&&j.isPMREMTexture===!0,ye=!!v.aoMap,me=!!v.lightMap,Ne=!!v.bumpMap&&v.wireframe===!1,Me=!!v.normalMap,Qe=!!v.displacementMap,Oe=!!v.emissiveMap,it=!!v.metalnessMap,nt=!!v.roughnessMap,ft=v.anisotropy>0,B=v.clearcoat>0,jt=v.diffuseRoughness>0,st=v.dispersion>0,St=v.retroreflectivity>0,be=v.iridescence>0,Et=v.sheen>0,A=v.transmission>0,P=ft&&!!v.anisotropyMap,y=B&&!!v.clearcoatMap,x=B&&!!v.clearcoatNormalMap,R=B&&!!v.clearcoatRoughnessMap,k=jt&&!!v.diffuseRoughnessMap,H=be&&!!v.iridescenceMap,Q=be&&!!v.iridescenceThicknessMap,he=Et&&!!v.sheenColorMap,te=Et&&!!v.sheenRoughnessMap,X=!!v.specularMap,le=!!v.specularColorMap,Se=!!v.specularIntensityMap,I=A&&!!v.transmissionMap,J=A&&!!v.thicknessMap,ce=!!v.gradientMap,ge=!!v.alphaMap,Te=v.alphaTest>0,Re=!!v.alphaHash,Je=!!v.extensions,fe=Mn;v.toneMapped&&(We===null||We.isXRRenderTarget===!0)&&(fe=n.toneMapping);let lt=oe?j.isCompressedCubeTexture?j.image[0].mipmaps:j.mipmaps:null,Ge={shaderID:ae,shaderType:v.type,shaderName:v.name,vertexShader:qe,fragmentShader:ee,defines:v.defines,customVertexShaderID:Ee,customFragmentShaderID:Ue,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:ie,batching:Pt,batchingColor:Pt&&V._colorsTexture!==null,instancing:ze,instancingColor:ze&&V.instanceColor!==null,instancingMorph:ze&&V.morphTexture!==null,outputColorSpace:We===null?n.outputColorSpace:We.isXRRenderTarget===!0?We.texture.colorSpace:bt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Xe,matcap:ot,envMap:ht,envMapMode:ht&&j.mapping,envMapPMREM:oe,envMapMaxLod:oe?lt.length-1:null,envMapSize:oe?lt[0].width:null,aoMap:ye,lightMap:me,bumpMap:Ne,normalMap:Me,displacementMap:Qe,emissiveMap:Oe,normalMapObjectSpace:Me&&v.normalMapType===Pf,normalMapTangentSpace:Me&&v.normalMapType===Hr,packedNormalMap:Me&&v.normalMapType===Hr&&xy(v.normalMap.format),metalnessMap:it,roughnessMap:nt,anisotropy:ft,anisotropyMap:P,clearcoat:B,clearcoatMap:y,clearcoatNormalMap:x,clearcoatRoughnessMap:R,diffuseRoughness:jt,diffuseRoughnessMap:k,dispersion:st,retroreflection:St,iridescence:be,iridescenceMap:H,iridescenceThicknessMap:Q,sheen:Et,sheenColorMap:he,sheenRoughnessMap:te,specularMap:X,specularColorMap:le,specularIntensityMap:Se,transmission:A,transmissionMap:I,thicknessMap:J,gradientMap:ce,opaque:v.transparent===!1&&v.blending===ba&&v.alphaToCoverage===!1,alphaMap:ge,alphaTest:Te,alphaHash:Re,combine:v.combine,mapUv:Xe&&f(v.map.channel),aoMapUv:ye&&f(v.aoMap.channel),lightMapUv:me&&f(v.lightMap.channel),bumpMapUv:Ne&&f(v.bumpMap.channel),normalMapUv:Me&&f(v.normalMap.channel),displacementMapUv:Qe&&f(v.displacementMap.channel),emissiveMapUv:Oe&&f(v.emissiveMap.channel),metalnessMapUv:it&&f(v.metalnessMap.channel),roughnessMapUv:nt&&f(v.roughnessMap.channel),anisotropyMapUv:P&&f(v.anisotropyMap.channel),clearcoatMapUv:y&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:x&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:R&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:k&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:H&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:Q&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:he&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:te&&f(v.sheenRoughnessMap.channel),specularMapUv:X&&f(v.specularMap.channel),specularColorMapUv:le&&f(v.specularColorMap.channel),specularIntensityMapUv:Se&&f(v.specularIntensityMap.channel),transmissionMapUv:I&&f(v.transmissionMap.channel),thicknessMapUv:J&&f(v.thicknessMap.channel),alphaMapUv:ge&&f(v.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Me||ft),vertexNormals:!!W.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!W.attributes.uv&&(Xe||ge),fog:!!O,useFog:v.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||W.attributes.normal===void 0&&Me===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:de,skinning:V.isSkinnedMesh===!0,hasPositionAttribute:W.attributes.position!==void 0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:ue,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:G.filter(Pe=>Pe.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&U.length>0,shadowMapType:n.shadowMap.type,toneMapping:fe,decodeVideoTexture:Xe&&v.map.isVideoTexture===!0&&bt.getTransfer(v.map.colorSpace)===Ct,decodeVideoTextureEmissive:Oe&&v.emissiveMap.isVideoTexture===!0&&bt.getTransfer(v.emissiveMap.colorSpace)===Ct,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===li,flipSided:v.side===si,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Je&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Je&&v.extensions.multiDraw===!0||Pt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ge.vertexUv1s=l.has(1),Ge.vertexUv2s=l.has(2),Ge.vertexUv3s=l.has(3),l.clear(),Ge}function _(v){let S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(let U in v.defines)S.push(U),S.push(v.defines[U]);return v.isRawShaderMaterial===!1&&(g(S,v),m(S,v)),S.push(v.customProgramCacheKey),S.join()}function g(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapPMREM),v.push(S.envMapMaxLod),v.push(S.envMapSize),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.diffuseRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.numSunLights),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numSunLightShadows),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbeGrids),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function m(v,S){r.disableAll(),S.instancing&&r.enable(0),S.instancingColor&&r.enable(1),S.instancingMorph&&r.enable(2),S.matcap&&r.enable(3),S.envMap&&r.enable(4),S.normalMapObjectSpace&&r.enable(5),S.normalMapTangentSpace&&r.enable(6),S.clearcoat&&r.enable(7),S.iridescence&&r.enable(8),S.alphaTest&&r.enable(9),S.vertexColors&&r.enable(10),S.vertexAlphas&&r.enable(11),S.vertexUv1s&&r.enable(12),S.vertexUv2s&&r.enable(13),S.vertexUv3s&&r.enable(14),S.vertexTangents&&r.enable(15),S.anisotropy&&r.enable(16),S.alphaHash&&r.enable(17),S.batching&&r.enable(18),S.dispersion&&r.enable(19),S.retroreflection&&r.enable(24),S.diffuseRoughness&&r.enable(25),S.batchingColor&&r.enable(20),S.gradientMap&&r.enable(21),S.packedNormalMap&&r.enable(22),S.vertexNormals&&r.enable(23),v.push(r.mask),r.disableAll(),S.fog&&r.enable(0),S.useFog&&r.enable(1),S.flatShading&&r.enable(2),S.logarithmicDepthBuffer&&r.enable(3),S.reversedDepthBuffer&&r.enable(4),S.skinning&&r.enable(5),S.morphTargets&&r.enable(6),S.morphNormals&&r.enable(7),S.morphColors&&r.enable(8),S.premultipliedAlpha&&r.enable(9),S.shadowMapEnabled&&r.enable(10),S.doubleSided&&r.enable(11),S.flipSided&&r.enable(12),S.useDepthPacking&&r.enable(13),S.dithering&&r.enable(14),S.transmission&&r.enable(15),S.sheen&&r.enable(16),S.opaque&&r.enable(17),S.pointsUvs&&r.enable(18),S.decodeVideoTexture&&r.enable(19),S.decodeVideoTextureEmissive&&r.enable(20),S.alphaToCoverage&&r.enable(21),S.numLightProbeGrids>0&&r.enable(22),S.hasPositionAttribute&&r.enable(23),v.push(r.mask)}function b(v){let S=d[v.type],U;if(S){let L=Tn[S];U=dc.clone(L.uniforms)}else U=v.uniforms;return U}function T(v,S){let U=h.get(S);return U!==void 0?++U.usedTimes:(U=new my(n,S,v,s),c.push(U),h.set(S,U)),U}function M(v){if(--v.usedTimes===0){let S=c.indexOf(v);c[S]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function C(v){o.remove(v)}function E(){o.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:b,acquireProgram:T,releaseProgram:M,releaseShaderCache:C,programs:c,dispose:E}}function yy(){let n=new WeakMap;function e(r){return n.has(r)}function t(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function i(r){n.delete(r)}function s(r,o,l){n.get(r)[o]=l}function a(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:a}}function _y(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function dp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function fp(){let n=[],e=0,t=[],i=[],s=[];function a(){e=0,t.length=0,i.length=0,s.length=0}function r(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,_,g,m){let b=n[e];return b===void 0?(b={id:d.id,object:d,geometry:f,material:p,materialVariant:r(d),groupOrder:_,renderOrder:d.renderOrder,z:g,group:m},n[e]=b):(b.id=d.id,b.object=d,b.geometry=f,b.material=p,b.materialVariant=r(d),b.groupOrder=_,b.renderOrder=d.renderOrder,b.z=g,b.group=m),e++,b}function l(d,f,p,_,g,m,b){b.reversedDepth===!0&&(g=-g);let T=o(d,f,p,_,g,m);p.transmission>0?i.push(T):p.transparent===!0?s.push(T):t.push(T)}function c(d,f,p,_,g,m){let b=o(d,f,p,_,g,m);p.transmission>0?i.unshift(b):p.transparent===!0?s.unshift(b):t.unshift(b)}function h(d,f){t.length>1&&t.sort(d||_y),i.length>1&&i.sort(f||dp),s.length>1&&s.sort(f||dp)}function u(){for(let d=e,f=n.length;d<f;d++){let p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:a,push:l,unshift:c,finish:u,sort:h}}function by(){let n=new WeakMap;function e(i,s){let a=n.get(i),r;return a===void 0?(r=new fp,n.set(i,[r])):s>=a.length?(r=new fp,a.push(r)):r=a[s],r}function t(){n=new WeakMap}return{get:e,dispose:t}}function My(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new we};break;case"SpotLight":t={position:new F,direction:new F,color:new we,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new we,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new we,groundColor:new we};break;case"RectAreaLight":t={color:new we,position:new F,halfWidth:new F,halfHeight:new F};break}return n[e.id]=t,t}}}function Sy(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Ey=0;function Ty(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function wy(n){let e=new My,t=Sy(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new F,a=new Mt,r=new Mt;function o(c){let h=0,u=0,d=0,f=0,p=0,_=0,g=0,m=0,b=0,T=0,M=0,C=0,E=0,v=0,S=0,U=0;c.sort(Ty);for(let V=0,G=c.length;V<G;V++){let O=c[V],W=O.color,Z=O.intensity,ne=O.distance,j=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===os?j=O.shadow.map.texture:j=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)h+=W.r*Z,u+=W.g*Z,d+=W.b*Z;else if(O.isSunLight){let ae=e.get(O);if(ae.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let ie=O.shadow,re=t.get(O);re.shadowIntensity=ie.intensity,re.shadowBias=ie.bias,re.shadowNormalBias=ie.normalBias,re.shadowRadius=ie.radius,re.shadowMapSize.copy(ie.mapSize).multiply(ie.getFrameExtents()),i.sunShadow[p]=re,i.sunShadowMap[p]=j;let se=ie.getViewportCount();for(let ue=0;ue<se;ue++)i.sunShadowMatrix[_+ue]=ie.getMatrix(ue),i.sunShadowCascade[_+ue]=ie._cascadeData[ue];_+=se,p++}i.sun[f]=ae,f++}else if(O.isDirectionalLight){let ae=e.get(O);if(ae.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let ie=O.shadow,re=t.get(O);re.shadowIntensity=ie.intensity,re.shadowBias=ie.bias,re.shadowNormalBias=ie.normalBias,re.shadowRadius=ie.radius,re.shadowMapSize=ie.mapSize,i.directionalShadow[g]=re,i.directionalShadowMap[g]=j,i.directionalShadowMatrix[g]=O.shadow.matrix,C++}i.directional[g]=ae,g++}else if(O.isSpotLight){let ae=e.get(O);ae.position.setFromMatrixPosition(O.matrixWorld),ae.color.copy(W).multiplyScalar(Z),ae.distance=ne,ae.coneCos=Math.cos(O.angle),ae.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),ae.decay=O.decay,i.spot[b]=ae;let ie=O.shadow;if(O.map&&(i.spotLightMap[S]=O.map,S++,ie.updateMatrices(O),O.castShadow&&U++),i.spotLightMatrix[b]=ie.matrix,O.castShadow){let re=t.get(O);re.shadowIntensity=ie.intensity,re.shadowBias=ie.bias,re.shadowNormalBias=ie.normalBias,re.shadowRadius=ie.radius,re.shadowMapSize=ie.mapSize,i.spotShadow[b]=re,i.spotShadowMap[b]=j,v++}b++}else if(O.isRectAreaLight){let ae=e.get(O);ae.color.copy(W).multiplyScalar(Z),ae.halfWidth.set(O.width*.5,0,0),ae.halfHeight.set(0,O.height*.5,0),i.rectArea[T]=ae,T++}else if(O.isPointLight){let ae=e.get(O);if(ae.color.copy(O.color).multiplyScalar(O.intensity),ae.distance=O.distance,ae.decay=O.decay,O.castShadow){let ie=O.shadow,re=t.get(O);re.shadowIntensity=ie.intensity,re.shadowBias=ie.bias,re.shadowNormalBias=ie.normalBias,re.shadowRadius=ie.radius,re.shadowMapSize=ie.mapSize,re.shadowCameraNear=ie.camera.near,re.shadowCameraFar=ie.camera.far,i.pointShadow[m]=re,i.pointShadowMap[m]=j,i.pointShadowMatrix[m]=O.shadow.matrix,E++}i.point[m]=ae,m++}else if(O.isHemisphereLight){let ae=e.get(O);ae.skyColor.copy(O.color).multiplyScalar(Z),ae.groundColor.copy(O.groundColor).multiplyScalar(Z),i.hemi[M]=ae,M++}}T>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Le.LTC_FLOAT_1,i.rectAreaLTC2=Le.LTC_FLOAT_2):(i.rectAreaLTC1=Le.LTC_HALF_1,i.rectAreaLTC2=Le.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let L=i.hash;(L.sunLength!==f||L.directionalLength!==g||L.pointLength!==m||L.spotLength!==b||L.rectAreaLength!==T||L.hemiLength!==M||L.numSunShadows!==p||L.numDirectionalShadows!==C||L.numPointShadows!==E||L.numSpotShadows!==v||L.numSpotMaps!==S)&&(i.sun.length=f,i.directional.length=g,i.spot.length=b,i.rectArea.length=T,i.point.length=m,i.hemi.length=M,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=C,i.directionalShadowMap.length=C,i.directionalShadowMatrix.length=C,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+S-U,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=U,L.sunLength=f,L.directionalLength=g,L.pointLength=m,L.spotLength=b,L.rectAreaLength=T,L.hemiLength=M,L.numSunShadows=p,L.numDirectionalShadows=C,L.numPointShadows=E,L.numSpotShadows=v,L.numSpotMaps=S,i.version=Ey++)}function l(c,h){let u=0,d=0,f=0,p=0,_=0,g=0,m=h.matrixWorldInverse;for(let b=0,T=c.length;b<T;b++){let M=c[b];if(M.isSunLight){let C=i.sun[u];C.direction.setFromMatrixPosition(M.matrixWorld),C.direction.transformDirection(m),u++}else if(M.isDirectionalLight){let C=i.directional[d];C.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(m),d++}else if(M.isSpotLight){let C=i.spot[p];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(m),C.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(m),p++}else if(M.isRectAreaLight){let C=i.rectArea[_];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(m),r.identity(),a.copy(M.matrixWorld),a.premultiply(m),r.extractRotation(a),C.halfWidth.set(M.width*.5,0,0),C.halfHeight.set(0,M.height*.5,0),C.halfWidth.applyMatrix4(r),C.halfHeight.applyMatrix4(r),_++}else if(M.isPointLight){let C=i.point[f];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){let C=i.hemi[g];C.direction.setFromMatrixPosition(M.matrixWorld),C.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function pp(n){let e=new wy(n),t=[],i=[],s=[];function a(u){h.camera=u,t.length=0,i.length=0,s.length=0}function r(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){i.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:h,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:o}}function Ay(n){let e=new WeakMap;function t(s,a=0){let r=e.get(s),o;return r===void 0?(o=new pp(n),e.set(s,[o])):a>=r.length?(o=new pp(n),r.push(o)):o=r[a],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var Cy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ry=`uniform sampler2D shadow_pass;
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
}`,Py=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],Ly=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],mp=new Mt,Wr=new F,Mu=new F;function Iy(n,e,t){let i=new es,s=new pe,a=new pe,r=new Rt,o=new dl,l=new fl,c={},h=t.maxTextureSize,u={[as]:si,[si]:as,[li]:li},d=new Bi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:Cy,fragmentShader:Ry}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Ft;p.setAttribute("position",new Nt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Be(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Lr;let m=this.type;this.render=function(E,v,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;this.type===wl&&($e("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Lr);let U=n.getRenderTarget(),L=n.getActiveCubeFace(),V=n.getActiveMipmapLevel(),G=n.state;G.setBlending(ws),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let O=m!==this.type;O&&v.traverse(function(W){W.material&&(Array.isArray(W.material)?W.material.forEach(Z=>Z.needsUpdate=!0):W.material.needsUpdate=!0)});for(let W=0,Z=E.length;W<Z;W++){let ne=E[W],j=ne.shadow;if(j===void 0){$e("WebGLShadowMap:",ne,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;s.copy(j.mapSize);let ae=j.getFrameExtents();s.multiply(ae),a.copy(j.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(a.x=Math.floor(h/ae.x),s.x=a.x*ae.x,j.mapSize.x=a.x),s.y>h&&(a.y=Math.floor(h/ae.y),s.y=a.y*ae.y,j.mapSize.y=a.y));let ie=n.state.buffers.depth.getReversed();if(j.camera._reversedDepth=ie,j.map===null||O===!0){if(j.map!==null&&(j.map.depthTexture!==null&&(j.map.depthTexture.dispose(),j.map.depthTexture=null),j.map.dispose()),this.type===_a){if(ne.isPointLight){$e("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}j.map=new wi(s.x,s.y,{format:os,type:ki,minFilter:di,magFilter:di,generateMipmaps:!1}),j.map.texture.name=ne.name+".shadowMap",j.map.depthTexture=new On(s.x,s.y,Ai),j.map.depthTexture.name=ne.name+".shadowMapDepth",j.map.depthTexture.format=vn,j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=Gt,j.map.depthTexture.magFilter=Gt}else ne.isPointLight?(j.map=new Xr(s.x),j.map.depthTexture=new ur(s.x,rn)):(j.map=new wi(s.x,s.y),j.map.depthTexture=new On(s.x,s.y,rn)),j.map.depthTexture.name=ne.name+".shadowMap",j.map.depthTexture.format=vn,this.type===Lr?(j.map.depthTexture.compareFunction=ie?su:nu,j.map.depthTexture.minFilter=di,j.map.depthTexture.magFilter=di):(j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=Gt,j.map.depthTexture.magFilter=Gt);j.camera.updateProjectionMatrix()}j.map.isWebGLCubeRenderTarget!==!0&&(j.map.width!==s.x||j.map.height!==s.y)&&j.map.setSize(s.x,s.y);let re=j.map.isWebGLCubeRenderTarget?6:j.getViewportCount();ne.isPointLight!==!0&&j.updateMatrices(ne,S);let se=(j.camera.layers.mask&4294967294)!==0?j.camera.layers:S.layers;for(let ue=0;ue<re;ue++){let qe=j.getCamera(ue);if(ne.isPointLight){let ee=j.camera,Ee=j.matrix,Ue=ne.distance||ee.far;Ue!==ee.far&&(ee.far=Ue,ee.updateProjectionMatrix()),Wr.setFromMatrixPosition(ne.matrixWorld),ee.position.copy(Wr),Mu.copy(ee.position),Mu.add(Py[ue]),ee.up.copy(Ly[ue]),ee.lookAt(Mu),ee.updateMatrixWorld(),Ee.makeTranslation(-Wr.x,-Wr.y,-Wr.z),mp.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),j._frustum.setFromProjectionMatrix(mp,ee.coordinateSystem,ee.reversedDepth)}if(j.map.isWebGLCubeRenderTarget)n.setRenderTarget(j.map,ue),n.clear();else{ue===0&&(n.setRenderTarget(j.map),n.clear());let ee=j.getViewport(ue);r.set(a.x*ee.x,a.y*ee.y,a.x*ee.z,a.y*ee.w),G.viewport(r)}i=j.getFrustum(ue),M(v,S,qe,ne,se,this.type)}j.isPointLightShadow!==!0&&this.type===_a&&b(j,S),j.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(U,L,V)};function b(E,v){let S=e.update(_);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new wi(s.x,s.y,{format:os,type:ki}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(v,null,S,d,_,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(v,null,S,f,_,null)}function T(E,v,S,U){let L=null,V=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(V!==void 0)L=V;else if(L=S.isPointLight===!0?l:o,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let G=L.uuid,O=v.uuid,W=c[G];W===void 0&&(W={},c[G]=W);let Z=W[O];Z===void 0&&(Z=L.clone(),W[O]=Z,v.addEventListener("dispose",C)),L=Z}if(L.visible=v.visible,L.wireframe=v.wireframe,U===_a?L.side=v.shadowSide!==null?v.shadowSide:v.side:L.side=v.shadowSide!==null?v.shadowSide:u[v.side],L.alphaMap=v.alphaMap,L.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,L.map=v.map,L.clipShadows=v.clipShadows,L.clippingPlanes=v.clippingPlanes,L.clipIntersection=v.clipIntersection,L.displacementMap=v.displacementMap,L.displacementScale=v.displacementScale,L.displacementBias=v.displacementBias,L.wireframeLinewidth=v.wireframeLinewidth,L.linewidth=v.linewidth,S.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let G=n.properties.get(L);G.light=S}return L}function M(E,v,S,U,L,V){if(E.visible===!1)return;if(E.layers.test(L)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&V===_a)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);let W=e.update(E),Z=E.material;if(Array.isArray(Z)){let ne=W.groups;for(let j=0,ae=ne.length;j<ae;j++){let ie=ne[j],re=Z[ie.materialIndex];if(re&&re.visible){let se=T(E,re,U,V);E.onBeforeShadow(n,E,v,S,W,se,ie),n.renderBufferDirect(S,null,W,se,E,ie),E.onAfterShadow(n,E,v,S,W,se,ie)}}}else if(Z.visible){let ne=T(E,Z,U,V);E.onBeforeShadow(n,E,v,S,W,ne,null),n.renderBufferDirect(S,null,W,ne,E,null),E.onAfterShadow(n,E,v,S,W,ne,null)}}let O=E.children;for(let W=0,Z=O.length;W<Z;W++)M(O[W],v,S,U,L,V)}function C(E){E.target.removeEventListener("dispose",C);for(let S in c){let U=c[S],L=E.target.uuid;L in U&&(U[L].dispose(),delete U[L])}}}function Dy(n,e){function t(){let I=!1,J=new Rt,ce=null,ge=new Rt(0,0,0,0);return{setMask:function(Te){ce!==Te&&!I&&(n.colorMask(Te,Te,Te,Te),ce=Te)},setLocked:function(Te){I=Te},setClear:function(Te,Re,Je,fe,lt){lt===!0&&(Te*=fe,Re*=fe,Je*=fe),J.set(Te,Re,Je,fe),ge.equals(J)===!1&&(n.clearColor(Te,Re,Je,fe),ge.copy(J))},reset:function(){I=!1,ce=null,ge.set(-1,0,0,0)}}}function i(){let I=!1,J=!1,ce=null,ge=null,Te=null;return{setReversed:function(Re){if(J!==Re){let Je=e.get("EXT_clip_control");Re?Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.ZERO_TO_ONE_EXT):Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.NEGATIVE_ONE_TO_ONE_EXT),J=Re;let fe=Te;Te=null,this.setClear(fe)}},getReversed:function(){return J},setTest:function(Re){Re?de(n.DEPTH_TEST):ze(n.DEPTH_TEST)},setMask:function(Re){ce!==Re&&!I&&(n.depthMask(Re),ce=Re)},setFunc:function(Re){if(J&&(Re=kf[Re]),ge!==Re){switch(Re){case Go:n.depthFunc(n.NEVER);break;case Wo:n.depthFunc(n.ALWAYS);break;case qo:n.depthFunc(n.LESS);break;case ia:n.depthFunc(n.LEQUAL);break;case Xo:n.depthFunc(n.EQUAL);break;case jo:n.depthFunc(n.GEQUAL);break;case Yo:n.depthFunc(n.GREATER);break;case $o:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ge=Re}},setLocked:function(Re){I=Re},setClear:function(Re){Te!==Re&&(Te=Re,J&&(Re=1-Re),n.clearDepth(Re))},reset:function(){I=!1,ce=null,ge=null,Te=null,J=!1}}}function s(){let I=!1,J=null,ce=null,ge=null,Te=null,Re=null,Je=null,fe=null,lt=null;return{setTest:function(Ge){I||(Ge?de(n.STENCIL_TEST):ze(n.STENCIL_TEST))},setMask:function(Ge){J!==Ge&&!I&&(n.stencilMask(Ge),J=Ge)},setFunc:function(Ge,Pe,ut){(ce!==Ge||ge!==Pe||Te!==ut)&&(n.stencilFunc(Ge,Pe,ut),ce=Ge,ge=Pe,Te=ut)},setOp:function(Ge,Pe,ut){(Re!==Ge||Je!==Pe||fe!==ut)&&(n.stencilOp(Ge,Pe,ut),Re=Ge,Je=Pe,fe=ut)},setLocked:function(Ge){I=Ge},setClear:function(Ge){lt!==Ge&&(n.clearStencil(Ge),lt=Ge)},reset:function(){I=!1,J=null,ce=null,ge=null,Te=null,Re=null,Je=null,fe=null,lt=null}}}let a=new t,r=new i,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],_=null,g=!1,m=null,b=null,T=null,M=null,C=null,E=null,v=null,S=new we(0,0,0),U=0,L=!1,V=null,G=null,O=null,W=null,Z=null,ne=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,ae=0,ie=n.getParameter(n.VERSION);ie.indexOf("WebGL")!==-1?(ae=parseFloat(/^WebGL (\d)/.exec(ie)[1]),j=ae>=1):ie.indexOf("OpenGL ES")!==-1&&(ae=parseFloat(/^OpenGL ES (\d)/.exec(ie)[1]),j=ae>=2);let re=null,se={},ue=n.getParameter(n.SCISSOR_BOX),qe=n.getParameter(n.VIEWPORT),ee=new Rt().fromArray(ue),Ee=new Rt().fromArray(qe);function Ue(I,J,ce,ge){let Te=new Uint8Array(4),Re=n.createTexture();n.bindTexture(I,Re),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Je=0;Je<ce;Je++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(J,0,n.RGBA,1,1,ge,0,n.RGBA,n.UNSIGNED_BYTE,Te):n.texImage2D(J+Je,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Te);return Re}let We={};We[n.TEXTURE_2D]=Ue(n.TEXTURE_2D,n.TEXTURE_2D,1),We[n.TEXTURE_CUBE_MAP]=Ue(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),We[n.TEXTURE_2D_ARRAY]=Ue(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),We[n.TEXTURE_3D]=Ue(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),de(n.DEPTH_TEST),r.setFunc(ia),Me(!1),Qe(Oh),de(n.CULL_FACE),me(ws);function de(I){h[I]!==!0&&(n.enable(I),h[I]=!0)}function ze(I){h[I]!==!1&&(n.disable(I),h[I]=!1)}function Pt(I,J){return I===n.FRAMEBUFFER?d[n.DRAW_FRAMEBUFFER]===J&&d[n.READ_FRAMEBUFFER]===J?!1:(n.bindFramebuffer(n.FRAMEBUFFER,J),d[n.DRAW_FRAMEBUFFER]=J,d[n.READ_FRAMEBUFFER]=J,!0):d[I]===J?!1:(n.bindFramebuffer(I,J),d[I]=J,!0)}function Xe(I){return I===n.FRAMEBUFFER&&(I=n.DRAW_FRAMEBUFFER),d[I]||null}function ot(I,J){let ce=p,ge=!1;if(I){ce=f.get(J),ce===void 0&&(ce=[],f.set(J,ce));let Te=I.textures;if(ce.length!==Te.length||ce[0]!==n.COLOR_ATTACHMENT0){for(let Re=0,Je=Te.length;Re<Je;Re++)ce[Re]=n.COLOR_ATTACHMENT0+Re;ce.length=Te.length,ge=!0}}else ce[0]!==n.BACK&&(ce[0]=n.BACK,ge=!0);ge&&n.drawBuffers(ce)}function ht(I){return _!==I?(n.useProgram(I),_=I,!0):!1}let oe={[As]:n.FUNC_ADD,[cf]:n.FUNC_SUBTRACT,[hf]:n.FUNC_REVERSE_SUBTRACT};oe[uf]=n.MIN,oe[df]=n.MAX;let ye={[ff]:n.ZERO,[pf]:n.ONE,[mf]:n.SRC_COLOR,[Hh]:n.SRC_ALPHA,[bf]:n.SRC_ALPHA_SATURATE,[yf]:n.DST_COLOR,[xf]:n.DST_ALPHA,[gf]:n.ONE_MINUS_SRC_COLOR,[Vh]:n.ONE_MINUS_SRC_ALPHA,[_f]:n.ONE_MINUS_DST_COLOR,[vf]:n.ONE_MINUS_DST_ALPHA,[Mf]:n.CONSTANT_COLOR,[Sf]:n.ONE_MINUS_CONSTANT_COLOR,[Ef]:n.CONSTANT_ALPHA,[Tf]:n.ONE_MINUS_CONSTANT_ALPHA};function me(I,J,ce,ge,Te,Re,Je,fe,lt,Ge){if(I===ws){g===!0&&(ze(n.BLEND),g=!1);return}if(g===!1&&(de(n.BLEND),g=!0),I!==lf){if(I!==m||Ge!==L){if((b!==As||C!==As)&&(n.blendEquation(n.FUNC_ADD),b=As,C=As),Ge)switch(I){case ba:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Bh:n.blendFunc(n.ONE,n.ONE);break;case zh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case kh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ye("WebGLState: Invalid blending: ",I);break}else switch(I){case ba:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Bh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case zh:Ye("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case kh:Ye("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ye("WebGLState: Invalid blending: ",I);break}T=null,M=null,E=null,v=null,S.set(0,0,0),U=0,m=I,L=Ge}return}Te=Te||J,Re=Re||ce,Je=Je||ge,(J!==b||Te!==C)&&(n.blendEquationSeparate(oe[J],oe[Te]),b=J,C=Te),(ce!==T||ge!==M||Re!==E||Je!==v)&&(n.blendFuncSeparate(ye[ce],ye[ge],ye[Re],ye[Je]),T=ce,M=ge,E=Re,v=Je),(fe.equals(S)===!1||lt!==U)&&(n.blendColor(fe.r,fe.g,fe.b,lt),S.copy(fe),U=lt),m=I,L=!1}function Ne(I,J){I.side===li?ze(n.CULL_FACE):de(n.CULL_FACE);let ce=I.side===si;J&&(ce=!ce),Me(ce),I.blending===ba&&I.transparent===!1?me(ws):me(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),r.setFunc(I.depthFunc),r.setTest(I.depthTest),r.setMask(I.depthWrite),a.setMask(I.colorWrite);let ge=I.stencilWrite;o.setTest(ge),ge&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),it(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?de(n.SAMPLE_ALPHA_TO_COVERAGE):ze(n.SAMPLE_ALPHA_TO_COVERAGE)}function Me(I){V!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),V=I)}function Qe(I){I!==rf?(de(n.CULL_FACE),I!==G&&(I===Oh?n.cullFace(n.BACK):I===of?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ze(n.CULL_FACE),G=I}function Oe(I){I!==O&&(j&&n.lineWidth(I),O=I)}function it(I,J,ce){I?(de(n.POLYGON_OFFSET_FILL),(W!==J||Z!==ce)&&(W=J,Z=ce,r.getReversed()&&(J=-J,ce=-ce),n.polygonOffset(J,ce))):ze(n.POLYGON_OFFSET_FILL)}function nt(I){I?de(n.SCISSOR_TEST):ze(n.SCISSOR_TEST)}function ft(I){I===void 0&&(I=n.TEXTURE0+ne-1),re!==I&&(n.activeTexture(I),re=I)}function B(I,J,ce){ce===void 0&&(re===null?ce=n.TEXTURE0+ne-1:ce=re);let ge=se[ce];ge===void 0&&(ge={type:void 0,texture:void 0},se[ce]=ge),(ge.type!==I||ge.texture!==J)&&(re!==ce&&(n.activeTexture(ce),re=ce),n.bindTexture(I,J||We[I]),ge.type=I,ge.texture=J)}function jt(){let I=se[re];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function st(){try{n.compressedTexImage2D(...arguments)}catch(I){Ye("WebGLState:",I)}}function St(){try{n.compressedTexImage3D(...arguments)}catch(I){Ye("WebGLState:",I)}}function be(){try{n.texSubImage2D(...arguments)}catch(I){Ye("WebGLState:",I)}}function Et(){try{n.texSubImage3D(...arguments)}catch(I){Ye("WebGLState:",I)}}function A(){try{n.compressedTexSubImage2D(...arguments)}catch(I){Ye("WebGLState:",I)}}function P(){try{n.compressedTexSubImage3D(...arguments)}catch(I){Ye("WebGLState:",I)}}function y(){try{n.texStorage2D(...arguments)}catch(I){Ye("WebGLState:",I)}}function x(){try{n.texStorage3D(...arguments)}catch(I){Ye("WebGLState:",I)}}function R(){try{n.texImage2D(...arguments)}catch(I){Ye("WebGLState:",I)}}function k(){try{n.texImage3D(...arguments)}catch(I){Ye("WebGLState:",I)}}function H(I){return u[I]!==void 0?u[I]:n.getParameter(I)}function Q(I,J){u[I]!==J&&(n.pixelStorei(I,J),u[I]=J)}function he(I){ee.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),ee.copy(I))}function te(I){Ee.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),Ee.copy(I))}function X(I,J){let ce=c.get(J);ce===void 0&&(ce=new WeakMap,c.set(J,ce));let ge=ce.get(I);ge===void 0&&(ge=n.getUniformBlockIndex(J,I.name),n.uniformBlockBinding(J,ge,ge),ce.set(I,ge))}function le(I,J,ce){let Te=c.get(J).get(I);l[Te]!==ce&&(n.bindBufferBase(n.UNIFORM_BUFFER,Te,ce),l[Te]=ce)}function Se(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},re=null,se={},d={},l={},f=new WeakMap,p=[],_=null,g=!1,m=null,b=null,T=null,M=null,C=null,E=null,v=null,S=new we(0,0,0),U=0,L=!1,V=null,G=null,O=null,W=null,Z=null,ee.set(0,0,n.canvas.width,n.canvas.height),Ee.set(0,0,n.canvas.width,n.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:de,disable:ze,bindFramebuffer:Pt,getBoundFramebuffer:Xe,drawBuffers:ot,useProgram:ht,setBlending:me,setMaterial:Ne,setFlipSided:Me,setCullFace:Qe,setLineWidth:Oe,setPolygonOffset:it,setScissorTest:nt,activeTexture:ft,bindTexture:B,unbindTexture:jt,compressedTexImage2D:st,compressedTexImage3D:St,texImage2D:R,texImage3D:k,pixelStorei:Q,getParameter:H,updateUBOMapping:X,uniformBlockBinding:le,texStorage2D:y,texStorage3D:x,texSubImage2D:be,texSubImage3D:Et,compressedTexSubImage2D:A,compressedTexSubImage3D:P,scissor:he,viewport:te,reset:Se}}function Ny(n,e,t,i,s,a,r){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pe,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,_=new FinalizationRegistry(y=>p.delete(y)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(y,x){return g?new OffscreenCanvas(y,x):ir("canvas")}function b(y,x,R){let k=1,H=P(y);if((H.width>R||H.height>R)&&(k=R/Math.max(H.width,H.height)),k<1)if(typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&y instanceof ImageBitmap||typeof VideoFrame<"u"&&y instanceof VideoFrame){let Q=Math.floor(k*H.width),he=Math.floor(k*H.height);d===void 0&&(d=m(Q,he));let te=x?m(Q,he):d;return te.width=Q,te.height=he,te.getContext("2d").drawImage(y,0,0,Q,he),$e("WebGLRenderer: Texture has been resized from ("+H.width+"x"+H.height+") to ("+Q+"x"+he+")."),te}else return"data"in y&&$e("WebGLRenderer: Image in DataTexture is too big ("+H.width+"x"+H.height+")."),y;return y}function T(y){return y.type===Ai&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:y.generateMipmaps}function M(y){n.generateMipmap(y)}function C(y){return y.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:y.isWebGL3DRenderTarget?n.TEXTURE_3D:y.isWebGLArrayRenderTarget||y.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(y,x,R,k,H,Q=!1){if(y!==null){if(n[y]!==void 0)return n[y];$e("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+y+"'")}let he;k&&(he=e.get("EXT_texture_norm16"),he||$e("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let te=x;if(x===n.RED&&(R===n.FLOAT&&(te=n.R32F),R===n.HALF_FLOAT&&(te=n.R16F),R===n.UNSIGNED_BYTE&&(te=n.R8),R===n.UNSIGNED_SHORT&&he&&(te=he.R16_EXT),R===n.SHORT&&he&&(te=he.R16_SNORM_EXT)),x===n.RED_INTEGER&&(R===n.UNSIGNED_BYTE&&(te=n.R8UI),R===n.UNSIGNED_SHORT&&(te=n.R16UI),R===n.UNSIGNED_INT&&(te=n.R32UI),R===n.BYTE&&(te=n.R8I),R===n.SHORT&&(te=n.R16I),R===n.INT&&(te=n.R32I)),x===n.RG&&(R===n.FLOAT&&(te=n.RG32F),R===n.HALF_FLOAT&&(te=n.RG16F),R===n.UNSIGNED_BYTE&&(te=n.RG8),R===n.UNSIGNED_SHORT&&he&&(te=he.RG16_EXT),R===n.SHORT&&he&&(te=he.RG16_SNORM_EXT)),x===n.RG_INTEGER&&(R===n.UNSIGNED_BYTE&&(te=n.RG8UI),R===n.UNSIGNED_SHORT&&(te=n.RG16UI),R===n.UNSIGNED_INT&&(te=n.RG32UI),R===n.BYTE&&(te=n.RG8I),R===n.SHORT&&(te=n.RG16I),R===n.INT&&(te=n.RG32I)),x===n.RGB_INTEGER&&(R===n.UNSIGNED_BYTE&&(te=n.RGB8UI),R===n.UNSIGNED_SHORT&&(te=n.RGB16UI),R===n.UNSIGNED_INT&&(te=n.RGB32UI),R===n.BYTE&&(te=n.RGB8I),R===n.SHORT&&(te=n.RGB16I),R===n.INT&&(te=n.RGB32I)),x===n.RGBA_INTEGER&&(R===n.UNSIGNED_BYTE&&(te=n.RGBA8UI),R===n.UNSIGNED_SHORT&&(te=n.RGBA16UI),R===n.UNSIGNED_INT&&(te=n.RGBA32UI),R===n.BYTE&&(te=n.RGBA8I),R===n.SHORT&&(te=n.RGBA16I),R===n.INT&&(te=n.RGBA32I)),x===n.RGB&&(R===n.UNSIGNED_SHORT&&he&&(te=he.RGB16_EXT),R===n.SHORT&&he&&(te=he.RGB16_SNORM_EXT),R===n.UNSIGNED_INT_5_9_9_9_REV&&(te=n.RGB9_E5),R===n.UNSIGNED_INT_10F_11F_11F_REV&&(te=n.R11F_G11F_B10F)),x===n.RGBA){let X=Q?tr:bt.getTransfer(H);R===n.FLOAT&&(te=n.RGBA32F),R===n.HALF_FLOAT&&(te=n.RGBA16F),R===n.UNSIGNED_BYTE&&(te=X===Ct?n.SRGB8_ALPHA8:n.RGBA8),R===n.UNSIGNED_SHORT&&he&&(te=he.RGBA16_EXT),R===n.SHORT&&he&&(te=he.RGBA16_SNORM_EXT),R===n.UNSIGNED_SHORT_4_4_4_4&&(te=n.RGBA4),R===n.UNSIGNED_SHORT_5_5_5_1&&(te=n.RGB5_A1)}return(te===n.R16F||te===n.R32F||te===n.RG16F||te===n.RG32F||te===n.RGBA16F||te===n.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function v(y,x){let R;return y?x===null||x===rn||x===Cs?R=n.DEPTH24_STENCIL8:x===Ai?R=n.DEPTH32F_STENCIL8:x===Ma&&(R=n.DEPTH24_STENCIL8,$e("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===rn||x===Cs?R=n.DEPTH_COMPONENT24:x===Ai?R=n.DEPTH_COMPONENT32F:x===Ma&&(R=n.DEPTH_COMPONENT16),R}function S(y,x){return T(y)===!0||y.isFramebufferTexture&&y.minFilter!==Gt&&y.minFilter!==di?Math.log2(Math.max(x.width,x.height))+1:y.mipmaps.length>0?y.mipmaps.length:y.isCompressedTexture&&Array.isArray(y.image)?x.mipmaps.length:1}function U(y){let x=new WeakRef(y);i.get(y).__ref=x,p.add(x),_.register(y,x,x)}function L(y){let x=i.get(y).__ref;x!==void 0&&(p.delete(x),_.unregister(x))}function V(y){O(y.target)}function G(y){W(y.target)}function O(y){y.removeEventListener("dispose",V),L(y),ne(y),y.isVideoTexture&&h.delete(y),y.isHTMLTexture&&u.delete(y)}function W(y){y.removeEventListener("dispose",G),L(y),ae(y)}function Z(){for(let y of p){let x=y.deref();x!==void 0&&(x.isRenderTarget===!0?W(x):O(x))}p.clear(),u.clear()}function ne(y){let x=i.get(y);if(x.__webglInit===void 0)return;let R=y.source,k=f.get(R);if(k){let H=k[x.__cacheKey];H.usedTimes--,H.usedTimes===0&&j(y),Object.keys(k).length===0&&f.delete(R)}i.remove(y)}function j(y){let x=i.get(y);n.deleteTexture(x.__webglTexture);let R=y.source,k=f.get(R);delete k[x.__cacheKey],r.memory.textures--}function ae(y){let x=i.get(y);x.__depthDisposeCallback&&x.__depthDisposeCallback();let R=y.depthTexture;if(R&&R.renderTarget===y&&O(R),y.isWebGLCubeRenderTarget)for(let H=0;H<6;H++){if(Array.isArray(x.__webglFramebuffer[H]))for(let Q=0;Q<x.__webglFramebuffer[H].length;Q++)n.deleteFramebuffer(x.__webglFramebuffer[H][Q]);else n.deleteFramebuffer(x.__webglFramebuffer[H]);x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer[H])}else{if(Array.isArray(x.__webglFramebuffer))for(let H=0;H<x.__webglFramebuffer.length;H++)n.deleteFramebuffer(x.__webglFramebuffer[H]);else n.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&n.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let H=0;H<x.__webglColorRenderbuffer.length;H++)x.__webglColorRenderbuffer[H]&&n.deleteRenderbuffer(x.__webglColorRenderbuffer[H]);x.__webglDepthRenderbuffer&&n.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let k=y.textures;for(let H=0,Q=k.length;H<Q;H++){let he=i.get(k[H]);he.__webglTexture&&(n.deleteTexture(he.__webglTexture),r.memory.textures--),i.remove(k[H])}i.remove(y)}let ie=0;function re(){ie=0}function se(){return ie}function ue(y){ie=y}function qe(){let y=ie;return y>=s.maxTextures&&$e("WebGLTextures: Trying to use "+(y+1)+" texture units while this GPU supports only "+s.maxTextures),ie+=1,y}function ee(y){let x=[];return x.push(y.wrapS),x.push(y.wrapT),x.push(y.wrapR||0),x.push(y.magFilter),x.push(y.minFilter),x.push(y.anisotropy),x.push(y.internalFormat),x.push(y.format),x.push(y.type),x.push(y.generateMipmaps),x.push(y.mipmapsAutoUpdate),x.push(y.premultiplyAlpha),x.push(y.flipY),x.push(y.unpackAlignment),x.push(y.colorSpace),x.join()}function Ee(y,x){let R=i.get(y);if(y.isVideoTexture&&Et(y),y.isRenderTargetTexture===!1&&y.isExternalTexture!==!0&&y.version>0&&R.__version!==y.version){let k=y.image;if(k===null)$e("WebGLRenderer: Texture marked for update but no image data found.");else if(k.complete===!1)$e("WebGLRenderer: Texture marked for update but image is incomplete");else{me(R,y,x);return}}else y.isExternalTexture&&(R.__webglTexture=y.sourceTexture?y.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,R.__webglTexture,n.TEXTURE0+x)}function Ue(y,x){let R=i.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&R.__version!==y.version){me(R,y,x);return}else y.isExternalTexture&&(R.__webglTexture=y.sourceTexture?y.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,R.__webglTexture,n.TEXTURE0+x)}function We(y,x){let R=i.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&R.__version!==y.version){me(R,y,x);return}t.bindTexture(n.TEXTURE_3D,R.__webglTexture,n.TEXTURE0+x)}function de(y,x){let R=i.get(y);if(y.version>0&&R.__version!==y.version){Ne(R,y,x);return}t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+x)}let ze={[Fn]:n.REPEAT,[xn]:n.CLAMP_TO_EDGE,[Zo]:n.MIRRORED_REPEAT},Pt={[Gt]:n.NEAREST,[Cl]:n.NEAREST_MIPMAP_NEAREST,[Zh]:n.NEAREST_MIPMAP_LINEAR,[di]:n.LINEAR,[Cf]:n.LINEAR_MIPMAP_NEAREST,[Hn]:n.LINEAR_MIPMAP_LINEAR},Xe={[If]:n.NEVER,[au]:n.ALWAYS,[Df]:n.LESS,[nu]:n.LEQUAL,[Nf]:n.EQUAL,[su]:n.GEQUAL,[Ff]:n.GREATER,[Uf]:n.NOTEQUAL};function ot(y,x){let R=x.magFilter,k=x.minFilter;if(x.type===Ai&&x.format!==vn&&x.format!==Sn&&e.has("OES_texture_float_linear")===!1&&((R!==Gt||k!==Gt&&k!==Cl)&&Gi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),R=Gt,k=k!==Gt&&k!==di&&x.mipmaps.length>0?Cl:Gt),n.texParameteri(y,n.TEXTURE_WRAP_S,ze[x.wrapS]),n.texParameteri(y,n.TEXTURE_WRAP_T,ze[x.wrapT]),(y===n.TEXTURE_3D||y===n.TEXTURE_2D_ARRAY)&&n.texParameteri(y,n.TEXTURE_WRAP_R,ze[x.wrapR]),n.texParameteri(y,n.TEXTURE_MAG_FILTER,Pt[R]),n.texParameteri(y,n.TEXTURE_MIN_FILTER,Pt[k]),x.compareFunction&&(n.texParameteri(y,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(y,n.TEXTURE_COMPARE_FUNC,Xe[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Gt||x.minFilter!==Zh&&x.minFilter!==Hn||x.type===Ai&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");n.texParameterf(y,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function ht(y,x){let R=!1;y.__webglInit===void 0&&(y.__webglInit=!0,x.addEventListener("dispose",V),U(x));let k=x.source,H=f.get(k);H===void 0&&(H={},f.set(k,H));let Q=ee(x);if(Q!==y.__cacheKey){H[Q]===void 0&&(H[Q]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,R=!0),H[Q].usedTimes++;let he=H[y.__cacheKey];he!==void 0&&(H[y.__cacheKey].usedTimes--,he.usedTimes===0&&j(x)),y.__cacheKey=Q,y.__webglTexture=H[Q].texture}return R}function oe(y,x,R){return Math.floor(Math.floor(y/R)/x)}function ye(y,x,R,k){let Q=y.updateRanges;if(Q.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,x.width,x.height,R,k,x.data);else{Q.sort((Se,I)=>Se.start-I.start);let he=0;for(let Se=1;Se<Q.length;Se++){let I=Q[he],J=Q[Se],ce=I.start+I.count,ge=oe(J.start,x.width,4),Te=oe(I.start,x.width,4);J.start<=ce+1&&ge===Te&&oe(J.start+J.count-1,x.width,4)===ge?I.count=Math.max(I.count,J.start+J.count-I.start):(++he,Q[he]=J)}Q.length=he+1;let te=t.getParameter(n.UNPACK_ROW_LENGTH),X=t.getParameter(n.UNPACK_SKIP_PIXELS),le=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,x.width);for(let Se=0,I=Q.length;Se<I;Se++){let J=Q[Se],ce=Math.floor(J.start/4),ge=Math.ceil(J.count/4),Te=ce%x.width,Re=Math.floor(ce/x.width),Je=ge,fe=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Te),t.pixelStorei(n.UNPACK_SKIP_ROWS,Re),t.texSubImage2D(n.TEXTURE_2D,0,Te,Re,Je,fe,R,k,x.data)}y.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,te),t.pixelStorei(n.UNPACK_SKIP_PIXELS,X),t.pixelStorei(n.UNPACK_SKIP_ROWS,le)}}function me(y,x,R){let k=n.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(k=n.TEXTURE_2D_ARRAY),x.isData3DTexture&&(k=n.TEXTURE_3D);let H=ht(y,x),Q=x.source;t.bindTexture(k,y.__webglTexture,n.TEXTURE0+R);let he=i.get(Q);if(Q.version!==he.__version||H===!0){if(t.activeTexture(n.TEXTURE0+R),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let fe=bt.getPrimaries(bt.workingColorSpace),lt=x.colorSpace===Vn?null:bt.getPrimaries(x.colorSpace),Ge=x.colorSpace===Vn||fe===lt?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge)}t.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment);let X=b(x.image,!1,s.maxTextureSize);X=A(x,X);let le=a.convert(x.format,x.colorSpace),Se=a.convert(x.type),I=E(x.internalFormat,le,Se,x.normalized,x.colorSpace,x.isVideoTexture);ot(k,x);let J,ce=x.mipmaps,ge=x.isVideoTexture!==!0,Te=he.__version===void 0||H===!0,Re=Q.dataReady,Je=S(x,X);if(x.isDepthTexture)I=v(x.format===Sn,x.type),Te&&(ge?t.texStorage2D(n.TEXTURE_2D,1,I,X.width,X.height):t.texImage2D(n.TEXTURE_2D,0,I,X.width,X.height,0,le,Se,null));else if(x.isDataTexture)if(ce.length>0){ge&&Te&&t.texStorage2D(n.TEXTURE_2D,Je,I,ce[0].width,ce[0].height);for(let fe=0,lt=ce.length;fe<lt;fe++)J=ce[fe],ge?Re&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,J.width,J.height,le,Se,J.data):t.texImage2D(n.TEXTURE_2D,fe,I,J.width,J.height,0,le,Se,J.data);x.generateMipmaps=!1}else ge?(Te&&t.texStorage2D(n.TEXTURE_2D,Je,I,X.width,X.height),Re&&ye(x,X,le,Se)):t.texImage2D(n.TEXTURE_2D,0,I,X.width,X.height,0,le,Se,X.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){ge&&Te&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Je,I,ce[0].width,ce[0].height,X.depth);for(let fe=0,lt=ce.length;fe<lt;fe++)if(J=ce[fe],x.format!==on)if(le!==null)if(ge){if(Re)if(x.layerUpdates.size>0){let Ge=mu(J.width,J.height,x.format,x.type);for(let Pe of x.layerUpdates){let ut=J.data.subarray(Pe*Ge/J.data.BYTES_PER_ELEMENT,(Pe+1)*Ge/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,Pe,J.width,J.height,1,le,ut)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,0,J.width,J.height,X.depth,le,J.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,fe,I,J.width,J.height,X.depth,0,J.data,0,0);else $e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ge?Re&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,0,J.width,J.height,X.depth,le,Se,J.data):t.texImage3D(n.TEXTURE_2D_ARRAY,fe,I,J.width,J.height,X.depth,0,le,Se,J.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{ge&&Te&&t.texStorage2D(n.TEXTURE_2D,Je,I,ce[0].width,ce[0].height);for(let fe=0,lt=ce.length;fe<lt;fe++)J=ce[fe],x.format!==on?le!==null?ge?Re&&t.compressedTexSubImage2D(n.TEXTURE_2D,fe,0,0,J.width,J.height,le,J.data):t.compressedTexImage2D(n.TEXTURE_2D,fe,I,J.width,J.height,0,J.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ge?Re&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,J.width,J.height,le,Se,J.data):t.texImage2D(n.TEXTURE_2D,fe,I,J.width,J.height,0,le,Se,J.data)}else if(x.isDataArrayTexture)if(ge){if(Te&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Je,I,X.width,X.height,X.depth),Re)if(x.layerUpdates.size>0){let fe=mu(X.width,X.height,x.format,x.type);for(let lt of x.layerUpdates){let Ge=X.data.subarray(lt*fe/X.data.BYTES_PER_ELEMENT,(lt+1)*fe/X.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,lt,X.width,X.height,1,le,Se,Ge)}x.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,X.width,X.height,X.depth,le,Se,X.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,I,X.width,X.height,X.depth,0,le,Se,X.data);else if(x.isData3DTexture)ge?(Te&&t.texStorage3D(n.TEXTURE_3D,Je,I,X.width,X.height,X.depth),Re&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,X.width,X.height,X.depth,le,Se,X.data)):t.texImage3D(n.TEXTURE_3D,0,I,X.width,X.height,X.depth,0,le,Se,X.data);else if(x.isFramebufferTexture){if(Te)if(ge)t.texStorage2D(n.TEXTURE_2D,Je,I,X.width,X.height);else{let fe=X.width,lt=X.height;for(let Ge=0;Ge<Je;Ge++)t.texImage2D(n.TEXTURE_2D,Ge,I,fe,lt,0,le,Se,null),fe>>=1,lt>>=1}}else if(x.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let fe=n.canvas;if(fe.getAttribute("content")!=="drawable"&&fe.setAttribute("content","drawable"),X.hasAttribute("drawable")||X.setAttribute("drawable",""),X.parentNode!==fe){fe.appendChild(X),u.add(x),fe.onpaint=ut=>{let ti=ut.changedElements;for(let $i of u)ti.includes($i.image)&&($i.needsUpdate=!0)},fe.requestPaint();return}let lt;try{lt=fe.getElementImageDefaultSize(X)}catch(ut){if(ut.name!=="InvalidStateError")throw ut;fe.requestPaint();return}let Ge=Math.ceil(lt.width),Pe=Math.ceil(lt.height);if(Ge===0||Pe===0)return;(Te||y.__width!==Ge||y.__height!==Pe)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ge,Pe,0,n.RGBA,n.UNSIGNED_BYTE,null),y.__width=Ge,y.__height=Pe),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,X,{width:Ge,height:Pe}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ce.length>0){if(ge&&Te){let fe=P(ce[0]);t.texStorage2D(n.TEXTURE_2D,Je,I,fe.width,fe.height)}for(let fe=0,lt=ce.length;fe<lt;fe++)J=ce[fe],ge?Re&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,le,Se,J):t.texImage2D(n.TEXTURE_2D,fe,I,le,Se,J);x.generateMipmaps=!1}else if(ge){if(Te){let fe=P(X);t.texStorage2D(n.TEXTURE_2D,Je,I,fe.width,fe.height)}Re&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,le,Se,X)}else t.texImage2D(n.TEXTURE_2D,0,I,le,Se,X);T(x)&&x.mipmapsAutoUpdate===!0&&M(k),he.__version=Q.version,x.onUpdate&&x.onUpdate(x)}y.__version=x.version}function Ne(y,x,R){if(x.image.length!==6)return;let k=ht(y,x),H=x.source;t.bindTexture(n.TEXTURE_CUBE_MAP,y.__webglTexture,n.TEXTURE0+R);let Q=i.get(H);if(H.version!==Q.__version||k===!0){t.activeTexture(n.TEXTURE0+R);let he=bt.getPrimaries(bt.workingColorSpace),te=x.colorSpace===Vn?null:bt.getPrimaries(x.colorSpace),X=x.colorSpace===Vn||he===te?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,X);let le=x.isCompressedTexture||x.image[0].isCompressedTexture,Se=x.image[0]&&x.image[0].isDataTexture,I=[];for(let Pe=0;Pe<6;Pe++)!le&&!Se?I[Pe]=b(x.image[Pe],!0,s.maxCubemapSize):I[Pe]=Se?x.image[Pe].image:x.image[Pe],I[Pe]=A(x,I[Pe]);let J=I[0],ce=a.convert(x.format,x.colorSpace),ge=a.convert(x.type),Te=E(x.internalFormat,ce,ge,x.normalized,x.colorSpace),Re=x.isVideoTexture!==!0,Je=Q.__version===void 0||k===!0,fe=H.dataReady,lt=S(x,J);ot(n.TEXTURE_CUBE_MAP,x);let Ge;if(x.isDepthTexture){if(Te=v(x.format===Sn,x.type),Je)if(Re)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Te,J.width,J.height);else for(let Pe=0;Pe<6;Pe++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Te,J.width,J.height,0,ce,ge,null)}else if(le){Re&&Je&&t.texStorage2D(n.TEXTURE_CUBE_MAP,lt,Te,J.width,J.height);for(let Pe=0;Pe<6;Pe++){Ge=I[Pe].mipmaps;for(let ut=0;ut<Ge.length;ut++){let ti=Ge[ut];x.format!==on?ce!==null?Re?fe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,ut,0,0,ti.width,ti.height,ce,ti.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,ut,Te,ti.width,ti.height,0,ti.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Re?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,ut,0,0,ti.width,ti.height,ce,ge,ti.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,ut,Te,ti.width,ti.height,0,ce,ge,ti.data)}}}else{if(Ge=x.mipmaps,Re&&Je){Ge.length>0&&lt++;let Pe=P(I[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,lt,Te,Pe.width,Pe.height)}for(let Pe=0;Pe<6;Pe++)if(Se){Re?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,I[Pe].width,I[Pe].height,ce,ge,I[Pe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Te,I[Pe].width,I[Pe].height,0,ce,ge,I[Pe].data);for(let ut=0;ut<Ge.length;ut++){let $i=Ge[ut].image[Pe].image;Re?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,ut+1,0,0,$i.width,$i.height,ce,ge,$i.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,ut+1,Te,$i.width,$i.height,0,ce,ge,$i.data)}}else{Re?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,ce,ge,I[Pe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Te,ce,ge,I[Pe]);for(let ut=0;ut<Ge.length;ut++){let ti=Ge[ut];Re?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,ut+1,0,0,ce,ge,ti.image[Pe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,ut+1,Te,ce,ge,ti.image[Pe])}}}T(x)&&x.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),Q.__version=H.version,x.onUpdate&&x.onUpdate(x)}y.__version=x.version}function Me(y,x,R,k,H,Q){let he=a.convert(R.format,R.colorSpace),te=a.convert(R.type),X=E(R.internalFormat,he,te,R.normalized,R.colorSpace),le=i.get(x),Se=i.get(R);if(Se.__renderTarget=x,!le.__hasExternalTextures){let I=Math.max(1,x.width>>Q),J=Math.max(1,x.height>>Q);H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY?t.texImage3D(H,Q,X,I,J,x.depth,0,he,te,null):t.texImage2D(H,Q,X,I,J,0,he,te,null)}t.bindFramebuffer(n.FRAMEBUFFER,y),be(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,k,H,Se.__webglTexture,0,St(x)):(H===n.TEXTURE_2D||H>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&H<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,k,H,Se.__webglTexture,Q),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Qe(y,x,R){if(n.bindRenderbuffer(n.RENDERBUFFER,y),x.depthBuffer){let k=x.depthTexture,H=k&&k.isDepthTexture?k.type:null,Q=v(x.stencilBuffer,H),he=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;be(x)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,St(x),Q,x.width,x.height):R?n.renderbufferStorageMultisample(n.RENDERBUFFER,St(x),Q,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,Q,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,y)}else{let k=x.textures;for(let H=0;H<k.length;H++){let Q=k[H],he=a.convert(Q.format,Q.colorSpace),te=a.convert(Q.type),X=E(Q.internalFormat,he,te,Q.normalized,Q.colorSpace);be(x)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,St(x),X,x.width,x.height):R?n.renderbufferStorageMultisample(n.RENDERBUFFER,St(x),X,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,X,x.width,x.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Oe(y,x,R){let k=x.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,y),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let H=i.get(x.depthTexture);H.__renderTarget=x;let Q=k?x.depthTexture.image[0]:x.depthTexture.image;(!H.__webglTexture||Q.width!==x.width||Q.height!==x.height)&&(Q.width=x.width,Q.height=x.height,x.depthTexture.needsUpdate=!0),k?de(x.depthTexture,0):Ee(x.depthTexture,0);let he=H.__webglTexture,te=St(x),X=k?n.TEXTURE_CUBE_MAP_POSITIVE_X+R:n.TEXTURE_2D,le=x.depthTexture.format===Sn?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(x.depthTexture.format===vn)be(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,le,X,he,0,te):n.framebufferTexture2D(n.FRAMEBUFFER,le,X,he,0);else if(x.depthTexture.format===Sn)be(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,le,X,he,0,te):n.framebufferTexture2D(n.FRAMEBUFFER,le,X,he,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function it(y){let x=i.get(y),R=y.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==y.depthTexture){let k=y.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),k){let H=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,k.removeEventListener("dispose",H)};k.addEventListener("dispose",H),x.__depthDisposeCallback=H}x.__boundDepthTexture=k}if(y.depthTexture&&!x.__autoAllocateDepthBuffer)if(R)for(let k=0;k<6;k++)Oe(x.__webglFramebuffer[k],y,k);else y.texture.mipmaps.length>0?Oe(x.__webglFramebuffer[0],y,0):Oe(x.__webglFramebuffer,y,0);else if(R){x.__webglDepthbuffer=[];for(let k=0;k<6;k++)if(t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[k]),x.__webglDepthbuffer[k]===void 0)x.__webglDepthbuffer[k]=n.createRenderbuffer(),Qe(x.__webglDepthbuffer[k],y,!1);else{let H=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=x.__webglDepthbuffer[k];n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,H,n.RENDERBUFFER,Q)}}else if(y.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=n.createRenderbuffer(),Qe(x.__webglDepthbuffer,y,!1);else{let H=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=x.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,H,n.RENDERBUFFER,Q)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function nt(y,x,R){let k=i.get(y);x!==void 0&&Me(k.__webglFramebuffer,y,y.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),R!==void 0&&it(y)}function ft(y){let x=y.texture,R=i.get(y),k=i.get(x);y.addEventListener("dispose",G),U(y);let H=y.textures,Q=y.isWebGLCubeRenderTarget===!0,he=H.length>1;if(he||(k.__webglTexture===void 0&&(k.__webglTexture=n.createTexture()),k.__version=x.version,r.memory.textures++),Q){R.__webglFramebuffer=[];for(let te=0;te<6;te++)if(x.mipmaps.length>0){R.__webglFramebuffer[te]=[];for(let X=0;X<x.mipmaps.length;X++)R.__webglFramebuffer[te][X]=n.createFramebuffer()}else R.__webglFramebuffer[te]=n.createFramebuffer()}else{if(x.mipmaps.length>0){R.__webglFramebuffer=[];for(let te=0;te<x.mipmaps.length;te++)R.__webglFramebuffer[te]=n.createFramebuffer()}else R.__webglFramebuffer=n.createFramebuffer();if(he)for(let te=0,X=H.length;te<X;te++){let le=i.get(H[te]);le.__webglTexture===void 0&&(le.__webglTexture=n.createTexture(),r.memory.textures++)}if(y.samples>0&&be(y)===!1){R.__webglMultisampledFramebuffer=n.createFramebuffer(),R.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,R.__webglMultisampledFramebuffer);for(let te=0;te<H.length;te++){let X=H[te];R.__webglColorRenderbuffer[te]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,R.__webglColorRenderbuffer[te]);let le=a.convert(X.format,X.colorSpace),Se=a.convert(X.type),I=E(X.internalFormat,le,Se,X.normalized,X.colorSpace,y.isXRRenderTarget===!0),J=St(y);n.renderbufferStorageMultisample(n.RENDERBUFFER,J,I,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+te,n.RENDERBUFFER,R.__webglColorRenderbuffer[te])}n.bindRenderbuffer(n.RENDERBUFFER,null),y.depthBuffer&&(R.__webglDepthRenderbuffer=n.createRenderbuffer(),Qe(R.__webglDepthRenderbuffer,y,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Q){t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture),ot(n.TEXTURE_CUBE_MAP,x);for(let te=0;te<6;te++)if(x.mipmaps.length>0)for(let X=0;X<x.mipmaps.length;X++)Me(R.__webglFramebuffer[te][X],y,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+te,X);else Me(R.__webglFramebuffer[te],y,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);T(x)?M(n.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}else if(he){for(let te=0,X=H.length;te<X;te++){let le=H[te],Se=i.get(le),I=n.TEXTURE_2D;(y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(I=y.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(I,Se.__webglTexture),ot(I,le),Me(R.__webglFramebuffer,y,le,n.COLOR_ATTACHMENT0+te,I,0),T(le)&&M(I)}t.unbindTexture()}else{let te=n.TEXTURE_2D;if((y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(te=y.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(te,k.__webglTexture),ot(te,x),x.mipmaps.length>0)for(let X=0;X<x.mipmaps.length;X++)Me(R.__webglFramebuffer[X],y,x,n.COLOR_ATTACHMENT0,te,X);else Me(R.__webglFramebuffer,y,x,n.COLOR_ATTACHMENT0,te,0);T(x)?M(te):x.mipmaps.length>0&&n.texParameteri(te,n.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}y.depthBuffer&&it(y)}function B(y){let x=y.textures;for(let R=0,k=x.length;R<k;R++){let H=x[R];if(T(H)&&H.mipmapsAutoUpdate===!0){let Q=C(y),he=i.get(H).__webglTexture;t.bindTexture(Q,he),M(Q),t.unbindTexture()}}}let jt=[];function st(y){if(y.samples>0){if(be(y)===!1){let x=y.textures,R=y.width,k=y.height,H=n.COLOR_BUFFER_BIT,Q=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=i.get(y),te=x.length>1;if(te)for(let le=0;le<x.length;le++)t.bindFramebuffer(n.FRAMEBUFFER,he.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,he.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,he.__webglMultisampledFramebuffer),y.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,he.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let le=0;le<x.length;le++){if(y.resolveDepthBuffer&&(y.depthBuffer&&(H|=n.DEPTH_BUFFER_BIT),y.stencilBuffer&&y.resolveStencilBuffer&&(H|=n.STENCIL_BUFFER_BIT)),te){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,he.__webglColorRenderbuffer[le]);let Se=i.get(x[le]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Se,0)}n.blitFramebuffer(0,0,R,k,0,0,R,k,H,n.NEAREST),l===!0&&(jt.length=0,jt.push(n.COLOR_ATTACHMENT0+le),y.depthBuffer&&y.storeMultisampledDepthBuffer===!1&&jt.push(Q),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,jt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),te)for(let le=0;le<x.length;le++){t.bindFramebuffer(n.FRAMEBUFFER,he.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.RENDERBUFFER,he.__webglColorRenderbuffer[le]);let Se=i.get(x[le]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,he.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.TEXTURE_2D,Se,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,he.__webglMultisampledFramebuffer)}else if(y.depthBuffer&&y.storeMultisampledDepthBuffer===!1&&l){let x=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[x])}}}function St(y){return Math.min(s.maxSamples,y.samples)}function be(y){let x=i.get(y);return y.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Et(y){let x=r.render.frame;h.get(y)!==x&&(h.set(y,x),y.update())}function A(y,x){let R=y.colorSpace,k=y.format,H=y.type;return y.isCompressedTexture===!0||y.isVideoTexture===!0||R!==er&&R!==Vn&&(bt.getTransfer(R)===Ct?(k!==on||H!==Li)&&$e("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ye("WebGLTextures: Unsupported texture color space:",R)),x}function P(y){return typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement?(c.width=y.naturalWidth||y.width,c.height=y.naturalHeight||y.height):typeof VideoFrame<"u"&&y instanceof VideoFrame?(c.width=y.displayWidth,c.height=y.displayHeight):(c.width=y.width,c.height=y.height),c}this.allocateTextureUnit=qe,this.resetTextureUnits=re,this.getTextureUnits=se,this.setTextureUnits=ue,this.setTexture2D=Ee,this.setTexture2DArray=Ue,this.setTexture3D=We,this.setTextureCube=de,this.rebindTextures=nt,this.setupRenderTarget=ft,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=st,this.setupDepthRenderbuffer=it,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=be,this.dispose=Z}function Fy(n,e){function t(i,s=Vn){let a,r=bt.getTransfer(s);if(i===Li)return n.UNSIGNED_BYTE;if(i===Pl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ll)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Qh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===eu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Jh)return n.BYTE;if(i===Kh)return n.SHORT;if(i===Ma)return n.UNSIGNED_SHORT;if(i===Rl)return n.INT;if(i===rn)return n.UNSIGNED_INT;if(i===Ai)return n.FLOAT;if(i===ki)return n.HALF_FLOAT;if(i===tu)return n.ALPHA;if(i===iu)return n.RGB;if(i===on)return n.RGBA;if(i===vn)return n.DEPTH_COMPONENT;if(i===Sn)return n.DEPTH_STENCIL;if(i===Sa)return n.RED;if(i===Il)return n.RED_INTEGER;if(i===os)return n.RG;if(i===Dl)return n.RG_INTEGER;if(i===Nl)return n.RGBA_INTEGER;if(i===Fr||i===Ur||i===Or||i===Br)if(r===Ct)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===Fr)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ur)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Or)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Br)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===Fr)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ur)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Or)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Br)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Fl||i===Ul||i===Ol||i===Bl)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===Fl)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ul)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ol)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Bl)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===zl||i===kl||i===Hl||i===Vl||i===Gl||i===zr||i===Wl)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===zl||i===kl)return r===Ct?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===Hl)return r===Ct?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===Vl)return a.COMPRESSED_R11_EAC;if(i===Gl)return a.COMPRESSED_SIGNED_R11_EAC;if(i===zr)return a.COMPRESSED_RG11_EAC;if(i===Wl)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ql||i===Xl||i===jl||i===Yl||i===$l||i===Zl||i===Jl||i===Kl||i===Ql||i===ec||i===tc||i===ic||i===nc||i===sc)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===ql)return r===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Xl)return r===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===jl)return r===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Yl)return r===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===$l)return r===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Zl)return r===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Jl)return r===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Kl)return r===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ql)return r===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ec)return r===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===tc)return r===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ic)return r===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===nc)return r===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===sc)return r===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ac||i===rc||i===oc)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===ac)return r===Ct?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===rc)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===oc)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===lc||i===cc||i===kr||i===hc)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===lc)return a.COMPRESSED_RED_RGTC1_EXT;if(i===cc)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===kr)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===hc)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Cs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Uy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Oy=`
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

}`,Pu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new dr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Bi({vertexShader:Uy,fragmentShader:Oy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Be(new Oi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Lu=class extends yn{constructor(e,t){super();let i=this,s=null,a=1,r=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,_=typeof XRWebGLBinding<"u",g=new Pu,m={},b=t.getContextAttributes(),T=null,M=null,C=[],E=[],v=new pe,S=null,U=null,L=new Jt;L.viewport=new Rt;let V=new Jt;V.viewport=new Rt;let G=[L,V],O=new El,W=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let Ee=C[ee];return Ee===void 0&&(Ee=new oa,C[ee]=Ee),Ee.getTargetRaySpace()},this.getControllerGrip=function(ee){let Ee=C[ee];return Ee===void 0&&(Ee=new oa,C[ee]=Ee),Ee.getGripSpace()},this.getHand=function(ee){let Ee=C[ee];return Ee===void 0&&(Ee=new oa,C[ee]=Ee),Ee.getHandSpace()};function ne(ee){let Ee=E.indexOf(ee.inputSource);if(Ee===-1)return;let Ue=C[Ee];Ue!==void 0&&(Ue.update(ee.inputSource,ee.frame,c||r),Ue.dispatchEvent({type:ee.type,data:ee.inputSource}))}function j(){s.removeEventListener("select",ne),s.removeEventListener("selectstart",ne),s.removeEventListener("selectend",ne),s.removeEventListener("squeeze",ne),s.removeEventListener("squeezestart",ne),s.removeEventListener("squeezeend",ne),s.removeEventListener("end",j),s.removeEventListener("inputsourceschange",ae);for(let ee=0;ee<C.length;ee++){let Ee=E[ee];Ee!==null&&(E[ee]=null,C[ee].disconnect(Ee))}W=null,Z=null,g.reset();for(let ee in m)delete m[ee];if(e.setRenderTarget(T),f=null,d=null,u=null,s=null,M=null,qe.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(v.width,v.height,!1),U!==null){let ee=U.camera;ee.fov=U.fov,ee.zoom=U.zoom,ee.updateProjectionMatrix(),U=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){a=ee,i.isPresenting===!0&&$e("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){o=ee,i.isPresenting===!0&&$e("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(ee){c=ee},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(ee){if(s=ee,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",ne),s.addEventListener("selectstart",ne),s.addEventListener("selectend",ne),s.addEventListener("squeeze",ne),s.addEventListener("squeezestart",ne),s.addEventListener("squeezeend",ne),s.addEventListener("end",j),s.addEventListener("inputsourceschange",ae),b.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(v),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ue=null,We=null,de=null;b.depth&&(de=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ue=b.stencil?Sn:vn,We=b.stencil?Cs:rn);let ze={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:a};u=this.getBinding(),d=u.createProjectionLayer(ze),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new wi(d.textureWidth,d.textureHeight,{format:on,type:Li,depthTexture:new On(d.textureWidth,d.textureHeight,We,void 0,void 0,void 0,void 0,void 0,void 0,Ue),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Ue={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(s,t,Ue),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new wi(f.framebufferWidth,f.framebufferHeight,{format:on,type:Li,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(o),qe.setContext(s),qe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ae(ee){for(let Ee=0;Ee<ee.removed.length;Ee++){let Ue=ee.removed[Ee],We=E.indexOf(Ue);We>=0&&(E[We]=null,C[We].disconnect(Ue))}for(let Ee=0;Ee<ee.added.length;Ee++){let Ue=ee.added[Ee],We=E.indexOf(Ue);if(We===-1){for(let ze=0;ze<C.length;ze++)if(ze>=E.length){E.push(Ue),We=ze;break}else if(E[ze]===null){E[ze]=Ue,We=ze;break}if(We===-1)break}let de=C[We];de&&de.connect(Ue)}}function ie(ee,Ee){Ee===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(Ee.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(s===null)return;let Ee=ee.near,Ue=ee.far;g.texture!==null&&(g.depthNear>0&&(Ee=g.depthNear),g.depthFar>0&&(Ue=g.depthFar)),O.near=V.near=L.near=Ee,O.far=V.far=L.far=Ue,(W!==O.near||Z!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),W=O.near,Z=O.far),O.layers.mask=ee.layers.mask|6,L.layers.mask=O.layers.mask&-5,V.layers.mask=O.layers.mask&-3;let We=ee.parent,de=O.cameras;ie(O,We);for(let ze=0;ze<de.length;ze++)ie(de[ze],We);O.projectionMatrix.copy(L.projectionMatrix),O.projectionMatrixInverse.copy(L.projectionMatrixInverse),U===null&&ee.isPerspectiveCamera&&(U={camera:ee,fov:ee.fov,zoom:ee.zoom}),re(ee,O,We)};function re(ee,Ee,Ue){Ue===null?ee.matrix.copy(Ee.matrixWorld):(ee.matrix.copy(Ue.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(Ee.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(Ee.projectionMatrix),ee.projectionMatrixInverse.copy(Ee.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=vs*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(ee){l=ee,d!==null&&(d.fixedFoveation=ee),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ee)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(O)},this.getCameraTexture=function(ee){return m[ee]};let se=null;function ue(ee,Ee){if(h=Ee.getViewerPose(c||r),p=Ee,h!==null){let Ue=h.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let We=!1;Ue.length!==O.cameras.length&&(O.cameras.length=0,We=!0);for(let Xe=0;Xe<Ue.length;Xe++){let ot=Ue[Xe],ht=null;if(f!==null)ht=f.getViewport(ot);else{let ye=u.getViewSubImage(d,ot);ht=ye.viewport,Xe===0&&(e.setRenderTargetTextures(M,ye.colorTexture,ye.depthStencilTexture),e.setRenderTarget(M))}let oe=G[Xe];oe===void 0&&(oe=new Jt,oe.layers.enable(Xe),oe.viewport=new Rt,G[Xe]=oe),oe.matrix.fromArray(ot.transform.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.projectionMatrix.fromArray(ot.projectionMatrix),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert(),oe.viewport.set(ht.x,ht.y,ht.width,ht.height),Xe===0&&(O.matrix.copy(oe.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),We===!0&&O.cameras.push(oe)}let de=s.enabledFeatures;if(de&&de.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=i.getBinding();let Xe=u.getDepthInformation(Ue[0]);Xe&&Xe.isValid&&Xe.texture&&g.init(Xe,s.renderState)}if(de&&de.includes("camera-access")&&_){e.state.unbindTexture(),u=i.getBinding();for(let Xe=0;Xe<Ue.length;Xe++){let ot=Ue[Xe].camera;if(ot){let ht=m[ot];ht||(ht=new dr,m[ot]=ht);let oe=u.getCameraImage(ot);ht.sourceTexture=oe}}}}for(let Ue=0;Ue<C.length;Ue++){let We=E[Ue],de=C[Ue];We!==null&&de!==void 0&&de.update(We,Ee,c||r)}se&&se(ee,Ee),Ee.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Ee}),p=null}let qe=new gp;qe.setAnimationLoop(ue),this.setAnimationLoop=function(ee){se=ee},this.dispose=function(){}}},By=new Mt,wp=new et;wp.set(-1,0,0,0,1,0,0,0,1);function zy(n,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,du(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,b,T,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?a(g,m):m.isMeshLambertMaterial?(a(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(a(g,m),u(g,m)):m.isMeshPhongMaterial?(a(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(a(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,M)):m.isMeshMatcapMaterial?(a(g,m),p(g,m)):m.isMeshDepthMaterial?a(g,m):m.isMeshDistanceMaterial?(a(g,m),_(g,m)):m.isMeshNormalMaterial?a(g,m):m.isLineBasicMaterial?(r(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,b,T):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function a(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===si&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===si&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let b=e.get(m),T=b.envMap,M=b.envMapRotation;T&&(g.envMap.value=T,g.envMapRotation.value.setFromMatrix4(By.makeRotationFromEuler(M)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(wp),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function r(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,b,T){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*b,g.scale.value=T*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,b){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===si&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){let b=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function ky(n,e,t,i){let s={},a={};function r(b,T){let M=T.program;i.uniformBlockBinding(b,M,s[b.id])}function o(b,T){let M=s[b.id];M===void 0&&(p(b),M=l(b),s[b.id]=M,b.addEventListener("dispose",g));let C=T.program;i.updateUBOMapping(b,C);let E=e.render.frame;a[b.id]!==E&&(c(b),a[b.id]=E)}function l(b){let T=n.createBuffer(),M=b.__size,C=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,M,C),n.bindBuffer(n.UNIFORM_BUFFER,null),T}function c(b){let T=s[b.id],M=b.uniforms,C=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let E=0,v=M.length;E<v;E++){let S=M[E];if(Array.isArray(S))for(let U=0,L=S.length;U<L;U++)h(S[U],E,U,C);else h(S,E,0,C)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(b,T,M,C){if(d(b,T,M,C)===!0){let E=b.__offset,v=b.value;if(Array.isArray(v)){let S=0;for(let U=0;U<v.length;U++){let L=v[U],V=_(L,!0);u(L,b.__data,S),S+=V.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,b.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,b.__data)}}function u(b,T,M){typeof b=="number"||typeof b=="boolean"?T[M]=b:b.isMatrix3?(T[M]=b.elements[0],T[M+1]=b.elements[1],T[M+2]=b.elements[2],T[M+3]=0,T[M+4]=b.elements[3],T[M+5]=b.elements[4],T[M+6]=b.elements[5],T[M+7]=0,T[M+8]=b.elements[6],T[M+9]=b.elements[7],T[M+10]=b.elements[8],T[M+11]=0):ArrayBuffer.isView(b)?T.set(b.subarray(0,T.length-M),M):b.toArray(T,M)}function d(b,T,M,C){let E=b.value,v=T+"_"+M;if(Array.isArray(E)){C[v]===void 0&&(C[v]=[]);let S=C[v],U=!1;for(let L=0;L<E.length;L++)f(E[L],S,L)===!0&&(U=!0);return U}return f(E,C,v)}function f(b,T,M){if(T[M]===void 0)return typeof b=="number"||typeof b=="boolean"?T[M]=b:ArrayBuffer.isView(b)?T[M]=b.slice():T[M]=b.clone(),!0;{let C=T[M];if(typeof b=="number"||typeof b=="boolean"){if(C!==b)return T[M]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(C.equals(b)===!1)return C.copy(b),!0}}return!1}function p(b){let T=b.uniforms,M=0,C=16;for(let v=0,S=T.length;v<S;v++){let U=Array.isArray(T[v])?T[v]:[T[v]];for(let L=0,V=U.length;L<V;L++){let G=U[L],O=Array.isArray(G.value)?G.value:[G.value],W=Array.isArray(T[v])||Array.isArray(G.value),Z=M;for(let j=0,ae=O.length;j<ae;j++){let ie=O[j],re=_(ie,W),se=M%C,ue=se%re.boundary,qe=se+ue;M+=ue,qe!==0&&C-qe<re.storage&&(M+=C-qe),j===0&&(Z=M),M+=re.storage}let ne=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new ne((M-Z)/Float32Array.BYTES_PER_ELEMENT),G.__offset=Z}}let E=M%C;return E>0&&(M+=C-E),b.__size=M,b.__cache={},this}function _(b,T){let M={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(M.boundary=4,M.storage=4):b.isVector2?(M.boundary=8,M.storage=8):b.isVector3||b.isColor?(M.boundary=16,M.storage=12):b.isVector4?(M.boundary=16,M.storage=16):b.isMatrix3?(M.boundary=16,M.storage=48):b.isMatrix4?(M.boundary=16,M.storage=64):b.isTexture?$e("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(M.boundary=16,M.storage=b.byteLength):$e("WebGLRenderer: Unsupported uniform value type.",b),T===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(b){let T=b.target;T.removeEventListener("dispose",g),n.deleteBuffer(s[T.id]),delete s[T.id],delete a[T.id]}function m(){for(let b in s)n.deleteBuffer(s[b]);s={},a={}}return{bind:r,update:o,dispose:m}}var Hy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),En=null;function Vy(){return En===null&&(En=new cr(Hy,16,16,os,ki),En.name="DFG_LUT",En.minFilter=di,En.magFilter=di,En.wrapS=xn,En.wrapT=xn,En.generateMipmaps=!1,En.needsUpdate=!0),En}var wa=class{constructor(e={}){let{canvas:t=Of(),context:i=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Li}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=r;let _=f,g=new Set([Nl,Dl,Il]),m=new Set([Li,rn,Ma,Cs,Pl,Ll]),b=new Uint32Array(4),T=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,E=null,v=[],S=[],U=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Mn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,V=!1,G=null,O=null,W=null,Z=null;this._outputColorSpace=ui;let ne=0,j=0,ae=null,ie=-1,re=null,se=new Rt,ue=new Rt,qe=null,ee=new we(0),Ee=0,Ue=t.width,We=t.height,de=1,ze=null,Pt=null,Xe=new Rt(0,0,Ue,We),ot=new Rt(0,0,Ue,We),ht=!1,oe=new es,ye=new tl,me=!1,Ne=!1,Me=new Mt,Qe=new F,Oe=new Rt,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},nt=!1;function ft(){return ae===null?de:1}let B=i;function jt(w,z){return t.getContext(w,z)}let st,St,be,Et,A,P,y,x,R,k,H,Q,he,te,X,le,Se,I,J,ce,ge,Te,Re;try{let w={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",lt,!1),t.addEventListener("webglcontextrestored",Ge,!1),t.addEventListener("webglcontextcreationerror",Pe,!1),B===null){let z="webgl2";if(B=jt(z,w),B===null)throw jt(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Je()}catch(w){throw t.removeEventListener("webglcontextlost",lt,!1),t.removeEventListener("webglcontextrestored",Ge,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),Ye("WebGLRenderer: "+w.message),w}function Je(){st=new Qx(B),st.init(),ge=new Fy(B,st),St=new Vx(B,st,e,ge),be=new Dy(B,st),St.reversedDepthBuffer&&d&&be.buffers.depth.setReversed(!0),O=B.createFramebuffer(),W=B.createFramebuffer(),Z=B.createFramebuffer(),Et=new iv(B),A=new yy,P=new Ny(B,st,be,A,St,ge,Et),y=new Kx(L),x=new tg(B),Te=new kx(B,x),R=new ev(B,x,Et,Te),k=new sv(B,R,x,Te,Et),I=new nv(B,St,P),X=new Gx(A),H=new vy(L,y,st,St,Te,X),Q=new zy(L,A),he=new by,te=new Ay(st),Se=new zx(L,y,be,k,p,l),le=new Iy(L,k,St),Re=new ky(B,Et,St,be),J=new Hx(B,st,Et),ce=new tv(B,st,Et),Et.programs=H.programs,L.capabilities=St,L.extensions=st,L.properties=A,L.renderLists=he,L.shadowMap=le,L.state=be,L.info=Et}_!==Li&&(U=new rv(_,t.width,t.height,o,s,a));let fe=new Lu(L,B);this.xr=fe,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let w=st.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=st.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return de},this.setPixelRatio=function(w){w===void 0||w===de||(de=w,this.setSize(Ue,We,!1))},this.getSize=function(w){return w.set(Ue,We)},this.setSize=function(w,z,K=!0){if(fe.isPresenting){$e("WebGLRenderer: Can't change size while VR device is presenting.");return}Ue=w,We=z,t.width=Math.floor(w*de),t.height=Math.floor(z*de),K===!0&&(t.style.width=w+"px",t.style.height=z+"px"),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,w,z)},this.getDrawingBufferSize=function(w){return w.set(Ue*de,We*de).floor()},this.setDrawingBufferSize=function(w,z,K){Ue=w,We=z,de=K,t.width=Math.floor(w*K),t.height=Math.floor(z*K),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,w,z)},this.setEffects=function(w){if(_===Li){Ye("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let z=0;z<w.length;z++)if(w[z].isOutputPass===!0){$e("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(se)},this.getViewport=function(w){return w.copy(Xe)},this.setViewport=function(w,z,K,q){w.isVector4?Xe.set(w.x,w.y,w.z,w.w):Xe.set(w,z,K,q),be.viewport(se.copy(Xe).multiplyScalar(ft()).round())},this.getScissor=function(w){return w.copy(ot)},this.setScissor=function(w,z,K,q){w.isVector4?ot.set(w.x,w.y,w.z,w.w):ot.set(w,z,K,q),be.scissor(ue.copy(ot).multiplyScalar(ft()).round())},this.getScissorTest=function(){return ht},this.setScissorTest=function(w){be.setScissorTest(ht=w)},this.setOpaqueSort=function(w){ze=w},this.setTransparentSort=function(w){Pt=w},this.getClearColor=function(w){return w.copy(Se.getClearColor())},this.setClearColor=function(){Se.setClearColor(...arguments)},this.getClearAlpha=function(){return Se.getClearAlpha()},this.setClearAlpha=function(){Se.setClearAlpha(...arguments)},this.clear=function(w=!0,z=!0,K=!0){let q=0;if(w){let Y=!1;if(ae!==null){let Ae=ae.texture.format;Y=g.has(Ae)}if(Y){let Ae=ae.texture.type,ke=m.has(Ae),Ce=Se.getClearColor(),Ie=Se.getClearAlpha(),je=Ce.r,Ke=Ce.g,_t=Ce.b;ke?(b[0]=je,b[1]=Ke,b[2]=_t,b[3]=Ie,B.clearBufferuiv(B.COLOR,0,b)):(T[0]=je,T[1]=Ke,T[2]=_t,T[3]=Ie,B.clearBufferiv(B.COLOR,0,T))}else q|=B.COLOR_BUFFER_BIT}z&&(q|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(q|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&B.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),G=w},this.dispose=function(){t.removeEventListener("webglcontextlost",lt,!1),t.removeEventListener("webglcontextrestored",Ge,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),U!==null&&U.dispose(),Se.dispose(),he.dispose(),te.dispose(),P.dispose(),A.dispose(),y.dispose(),k.dispose(),R.dispose(),Te.dispose(),Re.dispose(),H.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",ad),fe.removeEventListener("sessionend",rd),cs.stop()};function lt(w){w.preventDefault(),nr("WebGLRenderer: Context Lost."),V=!0}function Ge(){nr("WebGLRenderer: Context Restored."),V=!1;let w=Et.autoReset,z=le.enabled,K=le.autoUpdate,q=le.needsUpdate,Y=le.type;Je(),Et.autoReset=w,le.enabled=z,le.autoUpdate=K,le.needsUpdate=q,le.type=Y}function Pe(w){Ye("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ut(w){let z=w.target;z.removeEventListener("dispose",ut),ti(z)}function ti(w){$i(w),A.remove(w)}function $i(w){let z=A.get(w).programs;z!==void 0&&(z.forEach(function(K){H.releaseProgram(K)}),(w.isShaderMaterial||w.isNodeMaterial)&&H.releaseShaderCache(w))}this.renderBufferDirect=function(w,z,K,q,Y,Ae){z===null&&(z=it);let ke=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,Ce=E0(w,z,K,q,Y);be.setMaterial(q,ke);let Ie=K.index,je=1;if(q.wireframe===!0){if(Ie=R.getWireframeAttribute(K),Ie===void 0)return;je=2}let Ke=K.drawRange,_t=K.attributes.position,Ve=Ke.start*je,mt=(Ke.start+Ke.count)*je;Ae!==null&&(Ve=Math.max(Ve,Ae.start*je),mt=Math.min(mt,(Ae.start+Ae.count)*je)),Ie!==null?(Ve=Math.max(Ve,0),mt=Math.min(mt,Ie.count)):_t!=null&&(Ve=Math.max(Ve,0),mt=Math.min(mt,_t.count));let Yt=mt-Ve;if(Yt<0||Yt===1/0)return;Te.setup(Y,q,Ce,K,Ie);let Ut,Dt=J;if(Ie!==null&&(Ut=x.get(Ie),Dt=ce,Dt.setIndex(Ut)),Y.isMesh)q.wireframe===!0?(be.setLineWidth(q.wireframeLinewidth*ft()),Dt.setMode(B.LINES)):Dt.setMode(B.TRIANGLES);else if(Y.isLine){let mi=q.linewidth;mi===void 0&&(mi=1),be.setLineWidth(mi*ft()),Y.isLineSegments?Dt.setMode(B.LINES):Y.isLineLoop?Dt.setMode(B.LINE_LOOP):Dt.setMode(B.LINE_STRIP)}else Y.isPoints?Dt.setMode(B.POINTS):Y.isSprite&&Dt.setMode(B.TRIANGLES);if(Y.isBatchedMesh)if(st.get("WEBGL_multi_draw"))Dt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let mi=Y._multiDrawStarts,He=Y._multiDrawCounts,Si=Y._multiDrawCount,wt=Ie?x.get(Ie).bytesPerElement:1,hs=A.get(q).currentProgram.getUniforms();for(let gi=0;gi<Si;gi++)hs.setValue(B,"_gl_DrawID",gi),Dt.render(mi[gi]/wt,He[gi])}else if(Y.isInstancedMesh)Dt.renderInstances(Ve,Yt,Y.count);else if(K.isInstancedBufferGeometry){let mi=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,He=Math.min(K.instanceCount,mi);Dt.renderInstances(Ve,Yt,He)}else Dt.render(Ve,Yt)};function sd(w,z,K,q){G!==null&&w.isNodeMaterial&&G.setObject(q,w),me===!0&&X.setState(w,K,!1),w.transparent===!0&&w.side===li&&w.forceSinglePass===!1?(w.side=si,w.needsUpdate=!0,Ba(w,z,q),w.side=as,w.needsUpdate=!0,Ba(w,z,q),w.side=li):Ba(w,z,q)}this.compile=function(w,z,K=null){K===null&&(K=w),G!==null&&G.renderStart(w,z,K),E=te.get(K),E.init(z),S.push(E),K.traverseVisible(function(Y){Y.isLight&&Y.layers.test(z.layers)&&(E.pushLight(Y),Y.castShadow&&E.pushShadow(Y))}),w!==K&&w.traverseVisible(function(Y){Y.isLight&&Y.layers.test(z.layers)&&(E.pushLight(Y),Y.castShadow&&E.pushShadow(Y))}),E.setupLights(),G!==null&&G.updateLights(E.state.lightsArray),Ne=this.localClippingEnabled,me=X.init(this.clippingPlanes,Ne),me===!0&&X.setGlobalState(this.clippingPlanes,z),G!==null&&le.render(E.state.shadowsArray,K,z);let q=new Set;return w.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let Ae=Y.material;if(Ae)if(Array.isArray(Ae))for(let ke=0;ke<Ae.length;ke++){let Ce=Ae[ke];sd(Ce,K,z,Y),q.add(Ce)}else sd(Ae,K,z,Y),q.add(Ae)}),E=S.pop(),G!==null&&G.renderEnd(),q},this.compileAsync=function(w,z,K=null){let q=this.compile(w,z,K);return new Promise(Y=>{function Ae(){if(q.forEach(function(ke){let Ie=A.get(ke).currentProgram;(Ie===void 0||Ie.isReady())&&q.delete(ke)}),q.size===0){Y(w);return}setTimeout(Ae,10)}st.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let jc=null;function M0(w){jc&&jc(w)}function ad(){cs.stop()}function rd(){cs.start()}let cs=new gp;cs.setAnimationLoop(M0),typeof self<"u"&&cs.setContext(self),this.setAnimationLoop=function(w){jc=w,fe.setAnimationLoop(w),w===null?cs.stop():cs.start()},fe.addEventListener("sessionstart",ad),fe.addEventListener("sessionend",rd),this.render=function(w,z){if(z!==void 0&&z.isCamera!==!0){Ye("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(V===!0)return;G!==null&&G.renderStart(w,z);let K=fe.enabled===!0&&fe.isPresenting===!0,q=U!==null&&(ae===null||K)&&U.begin(L,ae);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(z),z=fe.getCamera()),w.isScene===!0&&w.onBeforeRender(L,w,z,ae),E=te.get(w,S.length),E.init(z),E.state.textureUnits=P.getTextureUnits(),S.push(E),Me.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?ye.setFromArrayCamera(z):oe.setFromProjectionMatrix(Me,Vi,z.reversedDepth),Ne=this.localClippingEnabled,me=X.init(this.clippingPlanes,Ne),C=he.get(w,v.length),C.init(),v.push(C),this.info.render.frame++,fe.enabled===!0&&fe.isPresenting===!0){let ke=L.xr.getDepthSensingMesh();ke!==null&&Yc(ke,z,-1/0,L.sortObjects)}Yc(w,z,0,L.sortObjects),C.finish(),G!==null&&G.updateLights(E.state.lightsArray),L.sortObjects===!0&&C.sort(ze,Pt),nt=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,nt&&Se.addToRenderList(C,w),this.info.autoReset===!0&&this.info.reset(),me===!0&&X.beginShadows();let Y=E.state.shadowsArray;if(le.render(Y,w,z),me===!0&&X.endShadows(),(q&&U.hasRenderPass())===!1){let ke=C.opaque,Ce=C.transmissive;if(E.setupLights(),z.isArrayCamera){let Ie=z.cameras;if(Ce.length>0)for(let je=0,Ke=Ie.length;je<Ke;je++){let _t=Ie[je];ld(ke,Ce,w,_t)}nt&&Se.render(w);for(let je=0,Ke=Ie.length;je<Ke;je++){let _t=Ie[je];od(C,w,_t,_t.viewport)}}else Ce.length>0&&ld(ke,Ce,w,z),nt&&Se.render(w),od(C,w,z)}ae!==null&&j===0&&(P.updateMultisampleRenderTarget(ae),P.updateRenderTargetMipmap(ae)),q&&U.end(L),w.isScene===!0&&w.onAfterRender(L,w,z),Te.resetDefaultState(),ie=-1,re=null,S.pop(),S.length>0?(E=S[S.length-1],P.setTextureUnits(E.state.textureUnits),me===!0&&X.setGlobalState(L.clippingPlanes,E.state.camera)):E=null,v.pop(),v.length>0?C=v[v.length-1]:C=null,G!==null&&G.renderEnd()};function Yc(w,z,K,q){if(w.visible===!1)return;if(w.layers.test(z.layers)){if(w.isGroup)K=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(z);else if(w.isLight)E.pushLight(w),w.castShadow&&E.pushShadow(w);else if(w.isSprite){let ke=z.isArrayCamera?ye:oe;if(!w.frustumCulled||w.intersectsFrustum(ke)){q&&Oe.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Me);let Ce=k.update(w),Ie=w.material;Ie.visible&&C.push(w,Ce,Ie,K,Oe.z,null,z)}}else if(w.isMesh||w.isLine||w.isPoints){let ke=z.isArrayCamera?ye:oe;if(!w.frustumCulled||w.intersectsFrustum(ke)){let Ce=k.update(w),Ie=w.material;if(q&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Oe.copy(w.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),Oe.copy(Ce.boundingSphere.center)),Oe.applyMatrix4(w.matrixWorld).applyMatrix4(Me)),Array.isArray(Ie)){let je=Ce.groups;for(let Ke=0,_t=je.length;Ke<_t;Ke++){let Ve=je[Ke],mt=Ie[Ve.materialIndex];mt&&mt.visible&&C.push(w,Ce,mt,K,Oe.z,Ve,z)}}else Ie.visible&&C.push(w,Ce,Ie,K,Oe.z,null,z)}}}let Ae=w.children;for(let ke=0,Ce=Ae.length;ke<Ce;ke++)Yc(Ae[ke],z,K,q)}function od(w,z,K,q){let{opaque:Y,transmissive:Ae,transparent:ke}=w;E.setupLightsView(K),me===!0&&X.setGlobalState(L.clippingPlanes,K),q&&be.viewport(se.copy(q)),Y.length>0&&io(Y,z,K),Ae.length>0&&io(Ae,z,K),ke.length>0&&io(ke,z,K),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function ld(w,z,K,q){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[q.id]===void 0){let Ve=st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[q.id]=new wi(1,1,{generateMipmaps:!0,type:Ve?ki:Li,minFilter:Hn,samples:Math.max(4,St.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:bt.workingColorSpace})}let Ae=E.state.transmissionRenderTarget[q.id],ke=q.viewport||se;Ae.setSize(ke.z*L.transmissionResolutionScale,ke.w*L.transmissionResolutionScale);let Ce=L.getRenderTarget(),Ie=L.getActiveCubeFace(),je=L.getActiveMipmapLevel();L.setRenderTarget(Ae),L.getClearColor(ee),Ee=L.getClearAlpha(),Ee<1&&L.setClearColor(16777215,.5),L.clear(),nt&&Se.render(K);let Ke=L.toneMapping;L.toneMapping=Mn;let _t=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),E.setupLightsView(q),me===!0&&X.setGlobalState(L.clippingPlanes,q),io(w,K,q),P.updateMultisampleRenderTarget(Ae),P.updateRenderTargetMipmap(Ae),st.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let mt=0,Yt=z.length;mt<Yt;mt++){let Ut=z[mt],{object:Dt,geometry:mi,material:He,group:Si}=Ut;if(He.side===li&&Dt.layers.test(q.layers)){let wt=He.side;He.side=si,He.needsUpdate=!0,cd(Dt,K,q,mi,He,Si),He.side=wt,He.needsUpdate=!0,Ve=!0}}Ve===!0&&(P.updateMultisampleRenderTarget(Ae),P.updateRenderTargetMipmap(Ae))}L.setRenderTarget(Ce,Ie,je),L.setClearColor(ee,Ee),_t!==void 0&&(q.viewport=_t),L.toneMapping=Ke}function io(w,z,K){let q=z.isScene===!0?z.overrideMaterial:null;for(let Y=0,Ae=w.length;Y<Ae;Y++){let ke=w[Y],{object:Ce,geometry:Ie,group:je}=ke,Ke=ke.material;Ke.allowOverride===!0&&q!==null&&(Ke=q),Ce.layers.test(K.layers)&&cd(Ce,z,K,Ie,Ke,je)}}function cd(w,z,K,q,Y,Ae){G!==null&&Y.isNodeMaterial&&G.setObject(w,Y),w.onBeforeRender(L,z,K,q,Y,Ae),w.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),Y.onBeforeRender(L,z,K,q,w,Ae),Y.transparent===!0&&Y.side===li&&Y.forceSinglePass===!1?(Y.side=si,Y.needsUpdate=!0,L.renderBufferDirect(K,z,q,Y,w,Ae),Y.side=as,Y.needsUpdate=!0,L.renderBufferDirect(K,z,q,Y,w,Ae),Y.side=li):L.renderBufferDirect(K,z,q,Y,w,Ae),w.onAfterRender(L,z,K,q,Y,Ae)}function hd(w){let z=0;for(let K of w)K.texture!==null&&z++;return z}function Ba(w,z,K){z.isScene!==!0&&(z=it);let q=A.get(w),Y=E.state.lights,Ae=E.state.shadowsArray,ke=Y.state.version,Ce=H.getParameters(w,Y.state,Ae,z,K,E.state.lightProbeGridArray),Ie=H.getProgramCacheKey(Ce),je=q.programs;q.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?z.environment:null,q.fog=z.fog;let Ke=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;q.envMap=y.get(w.envMap||q.environment,Ke),q.envMapRotation=q.environment!==null&&w.envMap===null?z.environmentRotation:w.envMapRotation,je===void 0&&(w.addEventListener("dispose",ut),je=new Map,q.programs=je,q.programVariants=new Map);let _t=je.get(Ie);if(_t!==void 0){if(q.currentProgram===_t&&q.lightsStateVersion===ke)return dd(w,Ce),_t}else Ce.uniforms=H.getUniforms(w),G!==null&&w.isNodeMaterial&&G.build(w,K,Ce),w.onBeforeCompile(Ce,L),_t=H.acquireProgram(Ce,Ie),je.set(Ie,_t),q.uniforms=Ce.uniforms;let Ve=q.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ve.clippingPlanes=X.uniform),dd(w,Ce),q.needsLights=w0(w),q.lightsStateVersion=ke,q.needsLights&&(Ve.ambientLightColor.value=Y.state.ambient,Ve.sunLights.value=Y.state.sun,Ve.sunLightShadows.value=Y.state.sunShadow,Ve.directionalLights.value=Y.state.directional,Ve.directionalLightShadows.value=Y.state.directionalShadow,Ve.spotLights.value=Y.state.spot,Ve.spotLightShadows.value=Y.state.spotShadow,Ve.rectAreaLights.value=Y.state.rectArea,Ve.ltc_1.value=Y.state.rectAreaLTC1,Ve.ltc_2.value=Y.state.rectAreaLTC2,Ve.pointLights.value=Y.state.point,Ve.pointLightShadows.value=Y.state.pointShadow,Ve.hemisphereLights.value=Y.state.hemi,Ve.sunShadowMatrix.value=Y.state.sunShadowMatrix,Ve.sunShadowCascade.value=Y.state.sunShadowCascade,Ve.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Ve.spotLightMatrix.value=Y.state.spotLightMatrix,Ve.spotLightMap.value=Y.state.spotLightMap,Ve.pointShadowMatrix.value=Y.state.pointShadowMatrix),q.numLightProbeGrids=hd(E.state.lightProbeGridArray),q.currentProgram=_t,q.uniformsList=null,_t}function S0(w,z,K,q,Y){let Ae=A.get(w),ke=Ae.currentProgram.id+","+q+","+Y,Ce=Ae.programVariants.get(ke);return Ce===void 0?(Ce=Ba(w,z,K),Ae.programVariants.set(ke,Ce)):(Ae.currentProgram=Ce,Ae.uniformsList=null,Ae.outputColorSpace=q,Ae.toneMapping=Y),Ce}function ud(w){if(w.uniformsList===null){let z=w.currentProgram.getUniforms();w.uniformsList=Ea.seqWithValue(z.seq,w.uniforms)}return w.uniformsList}function dd(w,z){let K=A.get(w);K.outputColorSpace=z.outputColorSpace,K.batching=z.batching,K.batchingColor=z.batchingColor,K.instancing=z.instancing,K.instancingColor=z.instancingColor,K.instancingMorph=z.instancingMorph,K.skinning=z.skinning,K.morphTargets=z.morphTargets,K.morphNormals=z.morphNormals,K.morphColors=z.morphColors,K.morphTargetsCount=z.morphTargetsCount,K.numClippingPlanes=z.numClippingPlanes,K.numIntersection=z.numClipIntersection,K.vertexAlphas=z.vertexAlphas,K.vertexTangents=z.vertexTangents,K.toneMapping=z.toneMapping}function E0(w,z,K,q,Y){z.isScene!==!0&&(z=it),P.resetTextureUnits();let Ae=z.fog,ke=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?z.environment:null,Ce=ae===null?L.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:bt.workingColorSpace,Ie=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,je=y.get(q.envMap||ke,Ie),Ke=q.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,_t=!!K.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ve=!!K.morphAttributes.position,mt=!!K.morphAttributes.normal,Yt=!!K.morphAttributes.color,Ut=Mn;q.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(Ut=L.toneMapping);let Dt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,mi=Dt!==void 0?Dt.length:0,He=A.get(q),Si=E.state.lights;if(me===!0&&(Ne===!0||w!==re)){let zt=w===re&&q.id===ie;X.setState(q,w,zt)}let wt=!1,hs=!1;q.version===He.__version?He.needsLights&&He.lightsStateVersion!==Si.state.version||Y.isBatchedMesh&&He.batching===!1||!Y.isBatchedMesh&&He.batching===!0||Y.isBatchedMesh&&He.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&He.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&He.instancing===!1||!Y.isInstancedMesh&&He.instancing===!0||Y.isSkinnedMesh&&He.skinning===!1||!Y.isSkinnedMesh&&He.skinning===!0||Y.isInstancedMesh&&He.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&He.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&He.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&He.instancingMorph===!1&&Y.morphTexture!==null||He.envMap!==je||q.fog===!0&&He.fog!==Ae||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==X.numPlanes||He.numIntersection!==X.numIntersection)||He.vertexAlphas!==Ke||He.vertexTangents!==_t||He.morphTargets!==Ve||He.morphNormals!==mt||He.morphColors!==Yt||He.morphTargetsCount!==mi||He.numLightProbeGrids!==hd(E.state.lightProbeGridArray)?wt=!0:(He.outputColorSpace!==Ce||He.toneMapping!==Ut)&&(hs=!0):(wt=!0,He.__version=q.version);let gi=He.currentProgram;(wt===!0||hs===!0)&&(gi=hs===!0?S0(q,z,Y,Ce,Ut):Ba(q,z,Y),G&&q.isNodeMaterial&&G.onUpdateProgram(q,gi,He));let no=!1,$n=!1,us=!1,Tt=gi.getUniforms(),oi=He.uniforms;if(be.useProgram(gi.program)&&(no=!0,$n=!0,us=!0),q.id!==ie&&(ie=q.id,$n=!0),no||re!==w){be.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Tt.setValue(B,"projectionMatrix",w.projectionMatrix),Tt.setValue(B,"viewMatrix",w.matrixWorldInverse);let ni=Tt.map.cameraPosition;ni!==void 0&&ni.setValue(B,Qe.setFromMatrixPosition(w.matrixWorld)),St.logarithmicDepthBuffer&&Tt.setValue(B,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Tt.setValue(B,"isOrthographic",w.isOrthographicCamera===!0),re!==w&&(re=w,$n=!0,us=!0)}if(He.needsLights&&(Si.state.sunShadowMap.length>0&&Tt.setValue(B,"sunShadowMap",Si.state.sunShadowMap,P),Si.state.directionalShadowMap.length>0&&Tt.setValue(B,"directionalShadowMap",Si.state.directionalShadowMap,P),Si.state.spotShadowMap.length>0&&Tt.setValue(B,"spotShadowMap",Si.state.spotShadowMap,P),Si.state.pointShadowMap.length>0&&Tt.setValue(B,"pointShadowMap",Si.state.pointShadowMap,P)),Y.isSkinnedMesh){Tt.setOptional(B,Y,"bindMatrix"),Tt.setOptional(B,Y,"bindMatrixInverse");let zt=Y.skeleton;zt&&(zt.boneTexture===null&&zt.computeBoneTexture(),Tt.setValue(B,"boneTexture",zt.boneTexture,P))}Y.isBatchedMesh&&(Tt.setOptional(B,Y,"batchingTexture"),Tt.setValue(B,"batchingTexture",Y._matricesTexture,P),Tt.setOptional(B,Y,"batchingIdTexture"),Tt.setValue(B,"batchingIdTexture",Y._indirectTexture,P),Tt.setOptional(B,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Tt.setValue(B,"batchingColorTexture",Y._colorsTexture,P));let Zi=K.morphAttributes;if((Zi.position!==void 0||Zi.normal!==void 0||Zi.color!==void 0)&&I.update(Y,K,gi),($n||He.receiveShadow!==Y.receiveShadow)&&(He.receiveShadow=Y.receiveShadow,Tt.setValue(B,"receiveShadow",Y.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&z.environment!==null&&(oi.envMapIntensity.value=z.environmentIntensity),oi.dfgLUT!==void 0&&(oi.dfgLUT.value=Vy()),$n){if(Tt.setValue(B,"toneMappingExposure",L.toneMappingExposure),He.needsLights&&T0(oi,us),Ae&&q.fog===!0&&Q.refreshFogUniforms(oi,Ae),Q.refreshMaterialUniforms(oi,q,de,We,E.state.transmissionRenderTarget[w.id]),He.needsLights&&He.numLightProbeGrids>0){let zt=M,ni=0;for(let pn of E.state.lightProbeGridArray)pn.texture!==null&&(zt.textures[ni]=pn.texture,zt.min[ni]=pn.boundingBox.min,zt.max[ni]=pn.boundingBox.max,zt.resolution[ni]=pn.resolution,zt.intensity[ni]=pn.intensity,ni++);for(let pn in zt)zt[pn].length=ni;oi.probesSH.value=zt.textures,oi.probesMin.value=zt.min,oi.probesMax.value=zt.max,oi.probesResolution.value=zt.resolution,oi.probesIntensity.value=zt.intensity}Ea.upload(B,ud(He),oi,P)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Ea.upload(B,ud(He),oi,P),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Tt.setValue(B,"center",Y.center),Tt.setValue(B,"modelViewMatrix",Y.modelViewMatrix),Tt.setValue(B,"normalMatrix",Y.normalMatrix),Tt.setValue(B,"modelMatrix",Y.matrixWorld),q.uniformsGroups!==void 0){let zt=q.uniformsGroups;for(let ni=0,pn=zt.length;ni<pn;ni++){let pd=zt[ni];Re.update(pd,gi),Re.bind(pd,gi)}}return gi}function T0(w,z){w.ambientLightColor.needsUpdate=z,w.sunLights.needsUpdate=z,w.sunLightShadows.needsUpdate=z,w.directionalLights.needsUpdate=z,w.directionalLightShadows.needsUpdate=z,w.pointLights.needsUpdate=z,w.pointLightShadows.needsUpdate=z,w.spotLights.needsUpdate=z,w.spotLightShadows.needsUpdate=z,w.rectAreaLights.needsUpdate=z,w.hemisphereLights.needsUpdate=z}function w0(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return ne},this.getActiveMipmapLevel=function(){return j},this.getRenderTarget=function(){return ae},this.setRenderTargetTextures=function(w,z,K){let q=A.get(w);q.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),A.get(w.texture).__webglTexture=z,A.get(w.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:K,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,z){let K=A.get(w);K.__webglFramebuffer=z,K.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(w,z=0,K=0){ae=w,ne=z,j=K;let q=null,Y=!1,Ae=!1;if(w){let Ce=A.get(w);if(Ce.__useDefaultFramebuffer!==void 0){be.bindFramebuffer(B.FRAMEBUFFER,Ce.__webglFramebuffer),se.copy(w.viewport),ue.copy(w.scissor),qe=w.scissorTest,be.viewport(se),be.scissor(ue),be.setScissorTest(qe),ie=-1;return}else if(Ce.__webglFramebuffer===void 0)P.setupRenderTarget(w);else if(Ce.__hasExternalTextures)P.rebindTextures(w,A.get(w.texture).__webglTexture,A.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Ke=w.depthTexture;if(Ce.__boundDepthTexture!==Ke){if(Ke!==null&&A.has(Ke)&&(w.width!==Ke.image.width||w.height!==Ke.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(w)}}let Ie=w.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(Ae=!0);let je=A.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(je[z])?q=je[z][K]:q=je[z],Y=!0):w.samples>0&&P.useMultisampledRTT(w)===!1?q=A.get(w).__webglMultisampledFramebuffer:Array.isArray(je)?q=je[K]:q=je,se.copy(w.viewport),ue.copy(w.scissor),qe=w.scissorTest}else se.copy(Xe).multiplyScalar(de).round(),ue.copy(ot).multiplyScalar(de).round(),qe=ht;if(K!==0&&(q=O),be.bindFramebuffer(B.FRAMEBUFFER,q)&&be.drawBuffers(w,q),be.viewport(se),be.scissor(ue),be.setScissorTest(qe),Y){let Ce=A.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+z,Ce.__webglTexture,K)}else if(Ae){let Ce=z;for(let Ie=0;Ie<w.textures.length;Ie++){let je=A.get(w.textures[Ie]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Ie,je.__webglTexture,K,Ce)}}else if(w!==null&&K!==0){let Ce=A.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ce.__webglTexture,K)}ie=-1};function fd(w){let z=A.get(w);return(z.__readFormat!==w.format||z.__readType!==w.type)&&(z.__readFormat=w.format,z.__readType=w.type,z.__formatReadable=St.textureFormatReadable(w.format),z.__typeReadable=St.textureTypeReadable(w.type)),z}this.readRenderTargetPixels=function(w,z,K,q,Y,Ae,ke,Ce=0){if(!(w&&w.isWebGLRenderTarget)){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=A.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ke!==void 0&&(Ie=Ie[ke]),Array.isArray(Ie)&&(Ie=Ie[0]),Ie){let je=be.getBoundFramebuffer(B.READ_FRAMEBUFFER);be.bindFramebuffer(B.READ_FRAMEBUFFER,Ie);try{let Ke=w.textures[Ce],_t=Ke.format,Ve=Ke.type;w.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ce);let mt=fd(Ke);if(mt.__formatReadable===!1){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(mt.__typeReadable===!1){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=w.width-q&&K>=0&&K<=w.height-Y&&B.readPixels(z,K,q,Y,ge.convert(_t),ge.convert(Ve),Ae)}finally{be.bindFramebuffer(B.READ_FRAMEBUFFER,je)}}},this.readRenderTargetPixelsAsync=async function(w,z,K,q,Y,Ae,ke,Ce=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=A.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ke!==void 0&&(Ie=Ie[ke]),Array.isArray(Ie)&&(Ie=Ie[0]),Ie)if(z>=0&&z<=w.width-q&&K>=0&&K<=w.height-Y){let je=be.getBoundFramebuffer(B.READ_FRAMEBUFFER);be.bindFramebuffer(B.READ_FRAMEBUFFER,Ie);let Ke=w.textures[Ce],_t=Ke.format,Ve=Ke.type;w.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ce);let mt=fd(Ke);if(mt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(mt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Yt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Yt),B.bufferData(B.PIXEL_PACK_BUFFER,Ae.byteLength,B.STREAM_READ),B.readPixels(z,K,q,Y,ge.convert(_t),ge.convert(Ve),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),be.bindFramebuffer(B.READ_FRAMEBUFFER,je);let Ut=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await zf(B,Ut,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Yt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Ae),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Yt),B.deleteSync(Ut),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,z=null,K=0){let q=Math.pow(2,-K),Y=Math.floor(w.image.width*q),Ae=Math.floor(w.image.height*q),ke=z!==null?z.x:0,Ce=z!==null?z.y:0;P.setTexture2D(w,0),be.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,K,0,0,ke,Ce,Y,Ae),be.unbindTexture()},this.copyTextureToTexture=function(w,z,K=null,q=null,Y=0,Ae=0){let ke,Ce,Ie,je,Ke,_t,Ve,mt,Yt,Ut=w.isCompressedTexture?w.mipmaps[Ae]:w.image;if(K!==null)ke=K.max.x-K.min.x,Ce=K.max.y-K.min.y,Ie=K.isBox3?K.max.z-K.min.z:1,je=K.min.x,Ke=K.min.y,_t=K.isBox3?K.min.z:0;else{let Tt=Math.pow(2,-Y);ke=Math.floor(w.width*Tt),Ce=Math.floor(w.height*Tt),w.isDataArrayTexture?Ie=Ut.depth:w.isData3DTexture?Ie=Math.floor(Ut.depth*Tt):Ie=1,je=0,Ke=0,_t=0}q!==null?(Ve=q.x,mt=q.y,Yt=q.z):(Ve=0,mt=0,Yt=0);let Dt=ge.convert(z.format),mi=ge.convert(z.type),He;z.isData3DTexture?(P.setTexture3D(z,0),He=B.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(P.setTexture2DArray(z,0),He=B.TEXTURE_2D_ARRAY):(P.setTexture2D(z,0),He=B.TEXTURE_2D),be.activeTexture(B.TEXTURE0),be.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,z.flipY),be.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),be.pixelStorei(B.UNPACK_ALIGNMENT,z.unpackAlignment);let Si=be.getParameter(B.UNPACK_ROW_LENGTH),wt=be.getParameter(B.UNPACK_IMAGE_HEIGHT),hs=be.getParameter(B.UNPACK_SKIP_PIXELS),gi=be.getParameter(B.UNPACK_SKIP_ROWS),no=be.getParameter(B.UNPACK_SKIP_IMAGES);be.pixelStorei(B.UNPACK_ROW_LENGTH,Ut.width),be.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ut.height),be.pixelStorei(B.UNPACK_SKIP_PIXELS,je),be.pixelStorei(B.UNPACK_SKIP_ROWS,Ke),be.pixelStorei(B.UNPACK_SKIP_IMAGES,_t);let $n=w.isDataArrayTexture||w.isData3DTexture,us=z.isDataArrayTexture||z.isData3DTexture;if(w.isDepthTexture){let Tt=A.get(w),oi=A.get(z),Zi=A.get(Tt.__renderTarget),zt=A.get(oi.__renderTarget);be.bindFramebuffer(B.READ_FRAMEBUFFER,Zi.__webglFramebuffer),be.bindFramebuffer(B.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let ni=0;ni<Ie;ni++)$n&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,A.get(w).__webglTexture,Y,_t+ni),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,A.get(z).__webglTexture,Ae,Yt+ni)),B.blitFramebuffer(je,Ke,je+ke,Ke+Ce,Ve,mt,Ve+ke,mt+Ce,B.DEPTH_BUFFER_BIT,B.NEAREST);be.bindFramebuffer(B.READ_FRAMEBUFFER,null),be.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(Y!==0||w.isRenderTargetTexture||A.has(w)){let Tt=A.get(w),oi=A.get(z);be.bindFramebuffer(B.READ_FRAMEBUFFER,W),be.bindFramebuffer(B.DRAW_FRAMEBUFFER,Z);for(let Zi=0;Zi<Ie;Zi++)$n?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Tt.__webglTexture,Y,_t+Zi):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Tt.__webglTexture,Y),us?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,oi.__webglTexture,Ae,Yt+Zi):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,oi.__webglTexture,Ae),Y!==0?B.blitFramebuffer(je,Ke,je+ke,Ke+Ce,Ve,mt,Ve+ke,mt+Ce,B.COLOR_BUFFER_BIT,B.NEAREST):us?B.copyTexSubImage3D(He,Ae,Ve,mt,Yt+Zi,je,Ke,ke,Ce):B.copyTexSubImage2D(He,Ae,Ve,mt,je,Ke,ke,Ce);be.bindFramebuffer(B.READ_FRAMEBUFFER,null),be.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else us?w.isDataTexture||w.isData3DTexture?B.texSubImage3D(He,Ae,Ve,mt,Yt,ke,Ce,Ie,Dt,mi,Ut.data):z.isCompressedArrayTexture?B.compressedTexSubImage3D(He,Ae,Ve,mt,Yt,Ut.width,Ut.height,Ie,Dt,Ut.data):B.texSubImage3D(He,Ae,Ve,mt,Yt,ke,Ce,Ie,Dt,mi,Ut):w.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Ae,Ve,mt,ke,Ce,Dt,mi,Ut.data):w.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Ae,Ve,mt,Ut.width,Ut.height,Dt,Ut.data):B.texSubImage2D(B.TEXTURE_2D,Ae,Ve,mt,ke,Ce,Dt,mi,Ut);be.pixelStorei(B.UNPACK_ROW_LENGTH,Si),be.pixelStorei(B.UNPACK_IMAGE_HEIGHT,wt),be.pixelStorei(B.UNPACK_SKIP_PIXELS,hs),be.pixelStorei(B.UNPACK_SKIP_ROWS,gi),be.pixelStorei(B.UNPACK_SKIP_IMAGES,no),Ae===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&B.generateMipmap(He),be.unbindTexture()},this.initRenderTarget=function(w){A.get(w).__webglFramebuffer===void 0&&P.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?P.setTextureCube(w,0):w.isData3DTexture?P.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?P.setTexture2DArray(w,0):P.setTexture2D(w,0),be.unbindTexture()},this.resetState=function(){ne=0,j=0,ae=null,be.reset(),Te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=bt._getDrawingBufferColorSpace(e),t.unpackColorSpace=bt._getUnpackColorSpace()}};var Ls={FrenteAmazonico:{name:"Frente Amaz\xF3nico",color:4156202,css:"#4f8a34",desc:"Guerrilla ideol\xF3gica de la selva. Disciplina f\xE9rrea y un c\xF3digo propio."},FuerzaNacional:{name:"Fuerza Nacional",color:3100538,css:"#3d6fb0",desc:"Ej\xE9rcito del Estado. Entre ellos hay oficiales honestos y otros que no lo son."},Halcones:{name:"Los Halcones",color:7039851,css:"#9a9a9a",desc:"Paramilitares de uniforme gris. Siembran terror para quedarse con la tierra."},CartelDelNorte:{name:"Cartel del Norte",color:9052706,css:"#c43b3b",desc:"Narcotr\xE1fico, miner\xEDa ilegal y contrabando. Todo tiene precio."},Civiles:{name:"Civiles y ONG",color:13214247,css:"#e0b52c",desc:"Campesinos, comunidades ind\xEDgenas y afro, maestros y m\xE9dicos. Los que siempre ponen los muertos."}},Iu={FrenteAmazonico:60,FuerzaNacional:20,Halcones:0,CartelDelNorte:30,Civiles:40},Ra=[{id:"protagonista",name:"T\xFA \u2014 \u201CCeniza\u201D",age:24,origin:"Caquet\xE1",faction:"FrenteAmazonico",role:"Protagonista",desc:"Hijo de campesinos del Caquet\xE1. La noche que quemaron la finca familiar perdi\xF3 a sus padres y a su hermana Luc\xEDa desapareci\xF3. Despierta con fiebre en un campamento del Frente Amaz\xF3nico sin recordar c\xF3mo lleg\xF3. Lo llaman \u201CCeniza\u201D porque lo encontraron entre los escombros.",look:{uniform:"guerrilla",boots:"caucho",skin:9263675,hat:"panoleta",hatColor:8003359,hair:1709072}},{id:"lucia",name:"Luc\xEDa R\xEDos",age:16,origin:"Caquet\xE1",faction:"Civiles",role:"Hermana desaparecida",desc:"La hermana menor del protagonista. Vio qui\xE9n orden\xF3 quemar la finca. Por eso se la llevaron. Su rastro cruza todo el pa\xEDs.",look:{skin:9263675,top:14272928,pants:3885675,hat:"none",hair:1709072,longHair:!0,female:!0}},{id:"comandante_arana",name:"Comandante Ara\xF1a",age:45,origin:"Meta",faction:"FrenteAmazonico",role:"Mentor / antagonista potencial",desc:"Veinte a\xF1os de guerra en la selva. Pragm\xE1tico, despiadado y con un c\xF3digo de honor propio. Te salv\xF3 la vida, y espera que se la pagues.",look:{uniform:"guerrilla",boots:"caucho",skin:8014640,hat:"boina",hatColor:1907997,hair:2763306,beard:!0,extra:"canana"}},{id:"marcos",name:"Marcos \u201CEl Flaco\u201D",age:19,origin:"Putumayo",faction:"FrenteAmazonico",role:"Compa\xF1ero",desc:"Tu mejor amigo en el campamento. Impulsivo, chistoso y leal hasta los huesos. Sue\xF1a con ser futbolista cuando acabe la guerra.",look:{uniform:"guerrilla",boots:"caucho",plainTop:!0,top:5134900,skin:10118724,hat:"gorra",hatColor:3818536,hair:1314828,slim:!0}},{id:"la_doctora",name:"Dra. In\xE9s Caicedo",age:32,origin:"Bogot\xE1",faction:"Civiles",role:"Aliada (ONG)",desc:"M\xE9dica de una ONG que atiende a todos los heridos sin preguntar el bando. Valiente e idealista. Si alguien puede llevar la verdad a la mesa de paz, es ella.",look:{skin:13212534,top:15921906,pants:4872826,hat:"none",hair:3810582,longHair:!0,female:!0,extra:"cruz"}},{id:"capitana_restrepo",name:"Capitana Sof\xEDa Restrepo",age:34,origin:"Antioquia",faction:"FuerzaNacional",role:"Aliada potencial",desc:"Oficial de la Fuerza Nacional que investiga la corrupci\xF3n dentro de su propia instituci\xF3n. Desconf\xEDa de ti, pero necesita lo que t\xFA sabes.",look:{uniform:"ejercito",vestOn:!0,boots:"cuero",bootColor:2760728,patch:!0,skin:11895902,hat:"casco",hair:2759184,female:!0}},{id:"coronel_vargas",name:"Coronel Vargas",age:50,origin:"Boyac\xE1",faction:"FuerzaNacional",role:"Antagonista",desc:"Oficial de inteligencia que no distingue entre guerrilleros y civiles. Cobra en secreto al Senador V\xE9lez por mirar hacia otro lado.",look:{uniform:"ejercito",boots:"cuero",bootColor:2760728,patch:!0,skin:12751472,hat:"quepis",hatColor:4082226,hair:9079434,mustache:!0}},{id:"buitre_salcedo",name:"Comandante \u201CBuitre\u201D Salcedo",age:47,origin:"C\xF3rdoba",faction:"Halcones",role:"Antagonista",desc:"Jefe militar de Los Halcones. Fr\xEDo, met\xF3dico, siempre con gafas oscuras. Fue \xE9l quien quem\xF3 tu finca.",look:{uniform:"paramilitar",boots:"cuero",bootColor:1447446,armband:1118481,skin:11565653,hat:"gorra",hatColor:1118481,hair:1118481,beard:!0,glasses:!0}},{id:"el_patron",name:"Don Aurelio \u201CEl Patr\xF3n\u201D",age:55,origin:"Antioquia",faction:"CartelDelNorte",role:"Antagonista / aliado potencial",desc:"Jefe del Cartel del Norte. Carism\xE1tico, generoso con los suyos y brutal con todos los dem\xE1s. Te ofrecer\xE1 riqueza a cambio de lealtad.",look:{skin:13606778,top:15788248,pants:14209215,hat:"aguadeno",hatColor:15260864,hair:5592405,mustache:!0,extra:"cadena",heavy:!0}},{id:"senador_velez",name:"Senador Esteban V\xE9lez",age:61,origin:"Bogot\xE1",faction:"Halcones",role:"Villano final",desc:"Pol\xEDtico respetado en Bogot\xE1. Detr\xE1s de su discurso de paz financia a Los Halcones y lava el dinero de El Patr\xF3n. Quiere sabotear el acuerdo para quedarse con las tierras de los desplazados.",look:{skin:14266508,top:1909811,pants:1909811,hat:"none",hair:11579568,extra:"corbata",heavy:!0}},{id:"taita_uriel",name:"Taita Uriel",age:70,origin:"Amazonas",faction:"Civiles",role:"Gu\xEDa",desc:"Sabedor ind\xEDgena del Amazonas. Conoce cada r\xEDo y cada trocha. Te recuerda que la selva no tiene bando.",look:{skin:8016434,top:14205066,pants:9071162,hat:"corona",hatColor:13647904,hair:1052688,longHair:!0}},{id:"profe_yolanda",name:"Profe Yolanda",age:41,origin:"Choc\xF3",faction:"Civiles",role:"Aliada",desc:"Maestra de una escuela palaf\xEDtica en el Atrato. Protege a sus estudiantes del reclutamiento como una leona.",look:{skin:4860956,top:15777856,pants:2767466,hat:"turbante",hatColor:13656112,hair:657930,female:!0}},{id:"sargento_ortega",name:"Sargento Ortega",age:44,origin:"Huila",faction:"FuerzaNacional",role:"Mentor (campa\xF1a del soldado)",desc:"Veinticinco a\xF1os en el Ej\xE9rcito, tres heridas de guerra y ning\xFAn ascenso. Cree en la ley y en sus muchachos, no en los coroneles de escritorio.",look:{uniform:"ejercito",vestOn:!0,boots:"cuero",bootColor:2760728,patch:!0,skin:9263675,hat:"casco",hair:3815994,mustache:!0,heavy:!0}},{id:"soldado_rojas",name:"Soldado \u201CPecas\u201D Rojas",age:20,origin:"Boyac\xE1",faction:"FuerzaNacional",role:"Compa\xF1ero (campa\xF1a del soldado)",desc:"Prest\xF3 servicio militar y se qued\xF3 como soldado profesional para mandarle plata a su mam\xE1. Habla sin parar y le tiene p\xE1nico a las culebras.",look:{uniform:"ejercito",vestOn:!0,boots:"cuero",bootColor:2760728,patch:!0,skin:14266508,hat:"casco",hair:6961690,slim:!0}}],Bt={machete:{name:"Machete",type:"Melee",slot:1,damage:60,rpm:90,mag:0,reserve:0,reload:0,range:2.6,spread:0,auto:!1,pellets:1,desc:"Herramienta y arma de la selva. Silencioso y letal de cerca.",color:10133670},beretta92:{name:"Beretta 92",type:"Pistol",slot:2,damage:25,rpm:300,mag:15,reserve:60,reload:1.5,range:60,spread:.018,auto:!1,pellets:1,recoil:.018,desc:"Pistola semiautom\xE1tica. Arma secundaria est\xE1ndar.",color:2763306},ak47:{name:"AK-47",type:"AssaultRifle",slot:3,damage:35,rpm:600,mag:30,reserve:120,reload:2.5,range:140,spread:.028,auto:!0,pellets:1,recoil:.022,desc:"Fusil de asalto sovi\xE9tico. Confiable en cualquier condici\xF3n.",color:5913122},remington870:{name:"Remington 870",type:"Shotgun",slot:4,damage:16,rpm:70,mag:7,reserve:28,reload:3.2,range:30,spread:.09,auto:!1,pellets:8,recoil:.06,desc:"Escopeta de bombeo. Devastadora a corta distancia.",color:4861984},galil:{name:"Galil ACE",type:"AssaultRifle",slot:5,damage:38,rpm:680,mag:35,reserve:140,reload:2.3,range:160,spread:.022,auto:!0,pellets:1,recoil:.018,desc:"Fusil est\xE1ndar de las Fuerzas Militares. Preciso y moderno.",color:2829099},mini_uzi:{name:"Mini Uzi",type:"SMG",slot:6,damage:22,rpm:950,mag:32,reserve:128,reload:1.8,range:50,spread:.045,auto:!0,pellets:1,recoil:.014,desc:"Subfusil compacto. Favorito de sicarios y escoltas.",color:2039583},dragunov:{name:"SVD Dragunov",type:"SniperRifle",slot:7,damage:95,rpm:45,mag:10,reserve:40,reload:3,range:320,spread:.002,auto:!1,pellets:1,recoil:.08,scope:!0,desc:"Rifle de francotirador. Preciso a larga distancia. Mant\xE9n apuntado para usar la mira.",color:5913122},m4a1:{name:"M4A1",type:"AssaultRifle",slot:8,damage:33,rpm:720,mag:30,reserve:150,reload:2.1,range:150,spread:.017,auto:!0,pellets:1,recoil:.014,desc:"Carabina ligera y precisa, usada por fuerzas especiales.",color:2763304},m60:{name:"M60",type:"MachineGun",slot:9,damage:40,rpm:550,mag:100,reserve:200,reload:5,range:150,spread:.04,auto:!0,pellets:1,recoil:.02,desc:"Ametralladora pesada. Fuego de supresi\xF3n incansable, pero lenta de recargar.",color:2763304},rpg7:{name:"RPG-7",type:"Launcher",slot:10,damage:300,rpm:12,mag:1,reserve:4,reload:4,range:200,spread:.01,auto:!1,pellets:1,recoil:.1,projectile:!0,splash:8,desc:"Lanzacohetes. Destruye veh\xEDculos, helic\xF3pteros y posiciones fortificadas.",color:4872762}},Ap=["machete","beretta92","ak47"],yc={frag:{name:"Granada de fragmentaci\xF3n",damage:150,radius:9,fuse:2.6,key:"G"},molotov:{name:"C\xF3ctel molotov",damage:20,radius:5,fuse:0,dps:22,duration:7,key:"G"}},Pa=[{id:0,name:"Explorador",desc:"Disfruta la historia sin frustraci\xF3n.",enemyDmg:.45,playerDmg:1.5,enemyAcc:.35,aimAssist:.8,decisionTime:2,res:1.5,count:.75},{id:1,name:"Guerrillero",desc:"Experiencia balanceada. Combate desafiante con narrativa rica.",enemyDmg:1,playerDmg:1,enemyAcc:.6,aimAssist:.4,decisionTime:1,res:1,count:1},{id:2,name:"Veterano",desc:"Para jugadores experimentados. Cada bala cuenta.",enemyDmg:1.5,playerDmg:.85,enemyAcc:.75,aimAssist:.1,decisionTime:.7,res:.65,count:1.25},{id:3,name:"Realista",desc:"Un par de disparos te matan. Sin HUD de ayuda. Sin piedad.",enemyDmg:2.5,playerDmg:.6,enemyAcc:.85,aimAssist:0,decisionTime:.5,res:.35,count:1.4,noHud:!0}],_c={selva:{name:"Selva amaz\xF3nica",ground:[3099166,4087334,4864546],sky:10470568,fog:8232068,fogDensity:.016,hills:6,trees:520,treeKinds:["ceiba","palma","arbusto"],water:"rio",grass:4090410},pacifico:{name:"Selva del Pac\xEDfico",ground:[2771492,3495210,3813408],sky:9084576,fog:7308676,fogDensity:.02,hills:5,trees:460,treeKinds:["ceiba","palma","arbusto"],water:"rio",grass:3498020,stilts:!0},andes:{name:"Monta\xF1a andina",ground:[4876852,6126140,6969920],sky:11060444,fog:10466500,fogDensity:.011,hills:22,trees:260,treeKinds:["pino","arbusto","cafeto"],water:"quebrada",grass:5929524},cafetero:{name:"Eje cafetero",ground:[5208624,6261304,6967352],sky:11128294,fog:11125972,fogDensity:.012,hills:18,trees:300,treeKinds:["palma_cera","cafeto","cafeto","platano","guadua"],water:"quebrada",grass:5933620},paramo:{name:"P\xE1ramo",ground:[6975560,8026704,5921352],sky:12109004,fog:11581628,fogDensity:.022,hills:16,trees:380,treeKinds:["frailejon","arbusto"],water:"laguna",grass:7371336},llanos:{name:"Llanos orientales",ground:[7241260,8293430,6969906],sky:10932464,fog:13031648,fogDensity:.007,hills:1.5,trees:160,treeKinds:["moriche","arbusto"],water:"rio",grass:8161840},caribe:{name:"Costa Caribe",ground:[10132048,11575392,14207120],sky:9227248,fog:12640496,fogDensity:.006,hills:3,trees:200,treeKinds:["coco","arbusto","platano"],water:"mar",grass:9083456},desierto:{name:"Desierto",ground:[13146714,14200944,11565632],sky:11064560,fog:14733488,fogDensity:.007,hills:4,trees:140,treeKinds:["cactus","trupillo"],water:"none",grass:11571280},ciudad:{name:"Ciudad",ground:[5921368,6974054,4868680],sky:9082536,fog:8029332,fogDensity:.012,hills:2,trees:60,treeKinds:["arbol_urbano"],water:"none",grass:4876852,urban:!0},isla:{name:"Isla caribe\xF1a",ground:[10133584,12628080,15260848],sky:8177908,fog:12576502,fogDensity:.005,hills:3,trees:180,treeKinds:["coco","arbusto"],water:"mar",grass:9084992}},qn={eliminar:n=>"Neutraliza a todos los hostiles",rescatar:n=>n.n===1?"Libera a Luc\xEDa (USAR) y ll\xE9vala a la extracci\xF3n":`Libera a ${n.n} rehenes (USAR) y ll\xE9valos a la extracci\xF3n`,sabotaje:n=>`Sabotea ${n.n} objetivos (mant\xE9n USAR)`,recuperar:n=>`Recupera ${n.n} documentos de inteligencia`,defender:n=>`Defiende la posici\xF3n durante ${n.t} s`,extraccion:n=>"Llega al punto de extracci\xF3n",jefe:n=>`Derrota a ${n.boss}`},Du=[{id:1,name:"La Selva No Perdona",region:"Amazon\xEDa"},{id:2,name:"R\xEDos de Sangre",region:"Pac\xEDfico y Macizo"},{id:3,name:"Luces y Sombras",region:"Antioquia y Eje Cafetero"},{id:4,name:"Fuego en la Llanura y el Mar",region:"Orinoqu\xEDa, Caribe e Insular"},{id:5,name:"Cenizas",region:"Andes nororientales y la Capital"}],Zt="Comandante Ara\xF1a",Ot="Marcos",xe="Narrador",ei="Dra. In\xE9s",De="Capitana Restrepo",Mi="Don Aurelio",ln="Taita Uriel",Wn="Profe Yolanda",wn="Coronel Vargas",Cp="Buitre Salcedo",Rp="Senador V\xE9lez",Pp="Luc\xEDa",hi="Ceniza",cn=[{id:"PUT",dept:"Putumayo",capital:"Mocoa",chapter:1,biome:"selva",time:"amanecer",weather:"lluvia",landmark:"campamento",skull:1,title:"Despertar en la Selva",obj:{type:"eliminar"},e:["Halcones",5,["fusilero","fusilero","escopetero"]],civ:0,allies:1,tutorial:!0,brief:[[Zt,"Al fin despertaste, hermano. Tres d\xEDas con fiebre... pensamos que la selva te iba a tragar."],[Zt,"Aqu\xED no hay hospital ni mam\xE1 que te cuide. Aqu\xED sobrevives o te pudres. As\xED de simple."],[Ot,"\xA1Comandante! \xA1Paracos en la orilla! \xA1Vienen hacia el campamento!"]],choice:{who:Zt,text:"Te necesito operativo. \xBFEst\xE1s listo?",opts:[{t:"Estoy listo, Comandante. Cuente conmigo.",honor:5,fac:{FrenteAmazonico:5},mod:"municion",note:"Mostr\xE9 lealtad al Comandante Ara\xF1a."},{t:"\xBFQu\xE9 pas\xF3 mientras estuve inconsciente?",note:"Ped\xED informaci\xF3n antes de comprometerme.",mod:"botiquin"},{t:"No s\xE9 si esto es lo que quiero...",honor:-5,hum:5,fac:{FrenteAmazonico:-3},note:"Expres\xE9 dudas sobre mi lugar en la guerrilla."}]},outro:[[Ot,"\xA1Eso, Ceniza! Pens\xE9 que te hab\xEDas olvidado de disparar."],[Zt,"No est\xE1 mal para un muerto. Ma\xF1ana salimos r\xEDo abajo, hacia el Caquet\xE1. Dicen que all\xE1 alguien pregunta por ti."]]},{id:"CAQ",dept:"Caquet\xE1",capital:"Florencia",chapter:1,biome:"selva",time:"atardecer",weather:"claro",landmark:"finca_quemada",skull:1,title:"Las Cenizas de Casa",obj:{type:"recuperar",n:3},e:["Halcones",8,["fusilero","fusilero","escopetero"]],civ:2,allies:1,unlock:"remington870",brief:[[xe,"La finca de tu familia. O lo que queda de ella. Las vigas negras todav\xEDa huelen a humo."],[hi,"(interno) Aqu\xED jugaba con Luc\xEDa... aqu\xED nos escond\xEDamos de los aguaceros."],[Ot,"Hay Halcones vigilando las ruinas. \xBFPor qu\xE9 cuidar\xEDan una casa quemada?"]],choice:{who:Ot,text:"Un campesino dice que vio todo esa noche. Est\xE1 muerto del miedo.",opts:[{t:"H\xE1blale con calma. Nadie le va a hacer da\xF1o.",hum:6,fac:{Civiles:6},mod:"menos",note:"Proteg\xED al testigo. Me cont\xF3 por d\xF3nde patrullan."},{t:"Que hable ya o que se atenga.",honor:2,hum:-6,fac:{Civiles:-6},mod:"municion",note:"Amenac\xE9 a un campesino asustado."}]},outro:[[xe,"Entre los papeles quemados aparece una foto: Luc\xEDa, viva, subida a un cami\xF3n de Los Halcones. Al reverso, una firma: \u201CB. Salcedo\u201D."],[hi,"Est\xE1 viva. Luc\xEDa est\xE1 viva."]]},{id:"GUV",dept:"Guaviare",capital:"San Jos\xE9 del Guaviare",chapter:1,biome:"selva",time:"dia",weather:"niebla",landmark:"trocha",skull:2,title:"Emboscada en la Trocha",obj:{type:"eliminar"},e:["FuerzaNacional",9,["fusilero","fusilero","ametrallador"]],civ:0,allies:2,brief:[[Zt,"Un convoy de la Fuerza Nacional sube por la trocha. Traen pertrechos y un oficial de inteligencia."],[Zt,"Los emboscamos en la curva del ca\xF1o. Nadie dispara antes de mi orden."],[Ot,"Hermano... yo nunca he disparado contra soldados. \xBFT\xFA s\xED?"]],choice:{who:Zt,text:"Cuando caigan, \xBFqu\xE9 hacemos con los heridos?",opts:[{t:"Los heridos se respetan. Se les deja agua y se les deja ir.",hum:8,honor:3,fac:{FuerzaNacional:6,FrenteAmazonico:-4},note:"Ped\xED respetar a los soldados heridos."},{t:"Usted da las \xF3rdenes, Comandante.",honor:4,fac:{FrenteAmazonico:5},mod:"aliado",note:"Obedec\xED sin cuestionar."},{t:"Ni uno debe quedar para contarlo.",hum:-10,fac:{FrenteAmazonico:6,FuerzaNacional:-12},mod:"granadas",note:"Ped\xED no dejar testigos."}]},outro:[[xe,"Entre los documentos del convoy hay una lista: nombres de campesinos se\xF1alados como \u201Ccolaboradores\u201D. La firma un tal Coronel Vargas."],[Zt,"Vargas... ese perro sigue vivo. Guarda esa lista, Ceniza."]]},{id:"AMA",dept:"Amazonas",capital:"Leticia",chapter:1,biome:"selva",time:"dia",weather:"lluvia",landmark:"rio_amazonas",skull:2,title:"El R\xEDo de los Tres Pa\xEDses",obj:{type:"rescatar",n:3},e:["CartelDelNorte",9,["fusilero","sicario","escopetero"]],civ:2,allies:0,brief:[[ln,"Los del Norte se llevaron a tres de nuestros j\xF3venes para cargar su mercanc\xEDa por el r\xEDo."],[ln,"La selva no tiene bando, muchacho. Pero t\xFA s\xED. Escoge bien."],[hi,"Los traer\xE9 de vuelta, Taita."]],choice:{who:ln,text:"Te ofrezco medicina de la selva para el camino. \xBFLa aceptas?",opts:[{t:"La acepto con respeto, Taita.",hum:4,fac:{Civiles:6},mod:"botiquin",note:"Acept\xE9 la medicina del Taita Uriel."},{t:"No necesito rezos, necesito balas.",honor:2,fac:{Civiles:-4},mod:"municion",note:"Rechac\xE9 la ayuda del Taita."}]},outro:[[ln,"Los muchachos est\xE1n en casa. La selva te lo va a recordar."],[ln,"Uno de ellos vio a una muchacha de Caquet\xE1 en una lancha gris. Iba hacia el norte... hacia el Vaup\xE9s."]]},{id:"VAU",dept:"Vaup\xE9s",capital:"Mit\xFA",chapter:1,biome:"selva",time:"atardecer",weather:"niebla",landmark:"aldea",skull:2,title:"La Aldea Silenciosa",obj:{type:"rescatar",n:4},e:["Halcones",10,["fusilero","fusilero","escopetero","francotirador"]],civ:3,allies:1,brief:[[xe,"La aldea no ha respondido por radio en tres d\xEDas. Ni un perro ladra."],[xe,"Un anciano sale de entre las malocas con las manos arriba: \u201C\xA1No dispare! Somos gente de paz.\u201D"],[xe,"\u201CVinieron los hombres de gris. Se llevaron a los j\xF3venes. Dijeron que volver\xEDan a quemar todo si habl\xE1bamos con la guerrilla.\u201D"]],choice:{who:xe,text:"El anciano tiembla. Sabe d\xF3nde est\xE1n los Halcones.",opts:[{t:"No le vamos a hacer da\xF1o, abuelo. Ay\xFAdenos a ayudarlos.",hum:8,fac:{Civiles:8},mod:"menos",note:"Calm\xE9 al anciano. Me mostr\xF3 la ruta sin vigilancia."},{t:"Necesito saber d\xF3nde est\xE1n. Ahora.",hum:-2,mod:"alerta",note:"Presion\xE9 al anciano. Los Halcones oyeron el esc\xE1ndalo."},{t:"\xBFY c\xF3mo s\xE9 que ustedes no son informantes?",hum:-8,honor:2,fac:{Civiles:-10},note:"Trat\xE9 a la aldea como enemiga."}]},outro:[[xe,"Los rehenes vuelven a sus malocas. Uno de los Halcones capturados habla antes de huir:"],[xe,"\u201CLa muchacha de Caquet\xE1... Salcedo la mand\xF3 al Guain\xEDa, a las dragas de oro. All\xE1 trabajan para El Patr\xF3n.\u201D"]]},{id:"GUA",dept:"Guain\xEDa",capital:"In\xEDrida",chapter:1,biome:"selva",time:"noche",weather:"claro",landmark:"cerros_mavecure",skull:2,title:"Los Cerros de Mavecure",obj:{type:"sabotaje",n:3},e:["CartelDelNorte",11,["fusilero","sicario","ametrallador"]],civ:0,allies:1,brief:[[Zt,"Las dragas de oro del Cartel envenenan el r\xEDo con mercurio. Quiero esas tres m\xE1quinas hundidas."],[Ot,"Dicen que esos cerros tienen esp\xEDritus. Yo no les tengo miedo... casi."],[Zt,"Pon las cargas y sal de ah\xED. Sin hero\xEDsmos."]],choice:{who:Ot,text:"Hay mineros obligados a trabajar en las dragas. \xBFLos sacamos primero?",opts:[{t:"Primero la gente. Despu\xE9s las m\xE1quinas.",hum:8,honor:2,fac:{Civiles:6,CartelDelNorte:-6},mod:"alerta",note:"Saqu\xE9 a los mineros antes de sabotear."},{t:"No hay tiempo. Que corran cuando suene.",hum:-4,honor:3,mod:"menos",note:"Prioric\xE9 la misi\xF3n sobre los mineros."}]},outro:[[xe,"Las dragas arden bajo los cerros. En la cabina de una aparece un registro: \u201CCarga especial \u2014 Luc\xEDa R. \u2014 trasladada a Nari\xF1o\u201D."],[Zt,"Se acab\xF3 la selva para ti, Ceniza. Te vas al sur, con la ONG. Y no me preguntes por qu\xE9."]]},{id:"NAR",dept:"Nari\xF1o",capital:"Pasto",chapter:2,biome:"andes",time:"dia",weather:"niebla",landmark:"volcan",skull:2,title:"La Frontera del Volc\xE1n",obj:{type:"extraccion"},e:["CartelDelNorte",10,["fusilero","sicario","francotirador"]],e2:["Halcones",5,["fusilero"]],civ:2,allies:0,brief:[[ei,"Soy In\xE9s Caicedo, m\xE9dica. Ara\xF1a dice que eres de fiar. Yo no estoy tan segura."],[ei,"El Cartel y Los Halcones se pelean esta frontera. Mi brigada qued\xF3 atrapada al otro lado del volc\xE1n."],[ei,"Llega a la camioneta de la ONG. Si los dos bandos se matan entre ellos, mejor para nosotros."]],choice:{who:ei,text:"\xBFPor qu\xE9 un guerrillero ayuda a una ONG?",opts:[{t:"Porque busco a mi hermana. Y porque usted cura a todos.",hum:6,fac:{Civiles:8},mod:"botiquin",note:"Le cont\xE9 a In\xE9s la verdad sobre Luc\xEDa."},{t:"Porque me lo ordenaron.",honor:4,fac:{FrenteAmazonico:3},mod:"municion",note:"Fui fr\xEDo con la Dra. In\xE9s."}]},outro:[[ei,"Llegamos. Gracias... Ceniza. Vi un nombre en los registros de mis pacientes: Luc\xEDa R\xEDos. Pas\xF3 por mi cl\xEDnica en Popay\xE1n hace un mes."]]},{id:"CAU",dept:"Cauca",capital:"Popay\xE1n",chapter:2,biome:"andes",time:"atardecer",weather:"claro",landmark:"ciudad_blanca",skull:3,title:"La Ciudad Blanca",obj:{type:"defender",t:120},e:["Halcones",14,["fusilero","escopetero","ametrallador"]],civ:3,allies:2,unlock:"galil",brief:[[ei,"Los Halcones vienen por la cl\xEDnica. Saben que guardamos las historias cl\xEDnicas de las v\xEDctimas."],[ei,"Ah\xED est\xE1n las pruebas de lo que hicieron. Si las queman, nadie nos creer\xE1 nunca."],[xe,"A lo lejos, camionetas grises suben por la calle empedrada."]],choice:{who:ei,text:"Mis enfermeros quieren ayudar a pelear. \xBFLes das armas?",opts:[{t:"S\xED. Que defiendan lo suyo.",honor:3,hum:-2,mod:"aliado",note:"Arm\xE9 a los enfermeros de la cl\xEDnica."},{t:"No. Ustedes curan, nosotros peleamos.",hum:6,fac:{Civiles:6},mod:"botiquin",note:"Proteg\xED a los enfermeros de la pelea."}]},outro:[[ei,"Las historias siguen a salvo. Y encontr\xE9 la de Luc\xEDa: la trataron por una herida leve y la llevaron a Cali. Un tal Don Aurelio pag\xF3 la cuenta."],[hi,"El Patr\xF3n. \xBFQu\xE9 quiere El Patr\xF3n con mi hermana?"]]},{id:"VAC",dept:"Valle del Cauca",capital:"Cali",chapter:2,biome:"ciudad",time:"noche",weather:"claro",landmark:"bodegas",skull:3,title:"Salsa y Plomo",obj:{type:"recuperar",n:3},e:["CartelDelNorte",13,["sicario","sicario","fusilero","escopetero"]],civ:4,allies:0,unlock:"mini_uzi",brief:[[xe,"Cali de noche: salsa en cada esquina y bodegas del Cartel junto al r\xEDo."],[ei,"Los contadores de El Patr\xF3n guardan memorias USB en tres bodegas. Ah\xED est\xE1 el rastro del dinero."],[ei,"Hay rumba cerca. Cuidado con los civiles."]],choice:{who:xe,text:"Un sicario joven te reconoce y baja el arma: \u201CYo no quiero morir por esto, parce.\u201D",opts:[{t:"Vete. Y no vuelvas a esta vida.",hum:8,fac:{CartelDelNorte:-2},mod:"menos",note:"Dej\xE9 ir a un sicario arrepentido."},{t:"Dime d\xF3nde est\xE1n las USB y vivir\xE1s.",honor:3,mod:"municion",note:"Us\xE9 a un sicario como informante."},{t:"Trabajas para El Patr\xF3n. Eso basta.",hum:-10,fac:{CartelDelNorte:-6},note:"Ejecut\xE9 a un sicario que se rend\xEDa."}]},outro:[[xe,"Las memorias muestran transferencias entre El Patr\xF3n, Los Halcones y una cuenta en Bogot\xE1: \u201CE. V\xE9lez\u201D."],[ei,"V\xE9lez... el senador que da discursos de paz en la televisi\xF3n. Dios m\xEDo."]]},{id:"CHO",dept:"Choc\xF3",capital:"Quibd\xF3",chapter:2,biome:"pacifico",time:"dia",weather:"tormenta",landmark:"escuela_palafito",skull:3,title:"La Escuela sobre el R\xEDo",obj:{type:"defender",t:150},e:["CartelDelNorte",15,["fusilero","sicario","escopetero"]],civ:4,allies:1,brief:[[Wn,"Soy la profe Yolanda. Ayer vinieron en lancha a llevarse a mis muchachos para \u201Ctrabajar\u201D."],[Wn,"Hoy vuelven. Y mis muchachos no se van. Primero me llevan a m\xED."],[hi,"Nadie se lleva a sus estudiantes, profe."]],choice:{who:Wn,text:"\xBFMe ayuda a esconder a los ni\xF1os en la iglesia o se quedan en el sal\xF3n?",opts:[{t:"A la iglesia. Que no vean nada de esto.",hum:8,fac:{Civiles:8},note:"Escond\xED a los ni\xF1os lejos del combate."},{t:"Que se queden. As\xED s\xE9 d\xF3nde est\xE1n.",honor:2,hum:-3,mod:"aliado",note:"Mantuve a los ni\xF1os cerca del combate."}]},outro:[[Wn,"Ninguno se fue. Ninguno. Que Dios se lo pague, mijo."],[Wn,"Los lancheros hablaban de un francotirador de Los Halcones en la Tatacoa, \u201CEl B\xFAho\u201D. Dicen que \xE9l custodi\xF3 a una muchacha de Caquet\xE1."]]},{id:"HUI",dept:"Huila",capital:"Neiva",chapter:2,biome:"desierto",time:"atardecer",weather:"claro",landmark:"tatacoa",skull:3,title:"El Desierto de la Tatacoa",obj:{type:"jefe",boss:"\u201CEl B\xFAho\u201D"},e:["Halcones",10,["francotirador","fusilero","fusilero"]],civ:0,allies:0,unlock:"dragunov",boss:{name:"El B\xFAho",type:"francotirador",hp:450},brief:[[xe,"Laberintos de arcilla roja y gris. En alg\xFAn lugar, una mira te observa."],[Ot,"(radio) Ceniza, me mandaron a cubrirte. Si ves un destello en las rocas... ag\xE1chate."],[xe,"Toma el rifle de un francotirador ca\xEDdo. Vas a necesitarlo."]],choice:{who:Ot,text:"\xBFLo quieres vivo o muerto?",opts:[{t:"Vivo. Sabe d\xF3nde est\xE1 Luc\xEDa.",hum:4,honor:4,note:"Quise capturar al B\xFAho con vida."},{t:"Muerto. Que pague.",hum:-6,honor:2,mod:"municion",note:"Fui a matar al B\xFAho."}]},outro:[[xe,"El B\xFAho, herido, escupe arena: \u201CLa muchacha est\xE1 en el Tolima... con la gente de Salcedo. Pero ya no importa: el Senador va a firmar la paz encima de sus tumbas.\u201D"]]},{id:"TOL",dept:"Tolima",capital:"Ibagu\xE9",chapter:3,biome:"cafetero",time:"dia",weather:"claro",landmark:"antenas",skull:3,title:"La Capital Musical",obj:{type:"sabotaje",n:3},e:["Halcones",13,["fusilero","ametrallador","francotirador"]],civ:2,allies:1,brief:[[Ot,"\xA1Ceniza! Ara\xF1a me mand\xF3 contigo. Dice que no conf\xEDa en que vuelvas solo."],[Ot,"Los Halcones tienen tres antenas en esas monta\xF1as. As\xED coordinan sus patrullas."],[Ot,"Sin antenas, quedan sordos. Y los sordos se pierden."]],choice:{who:Ot,text:"Ara\xF1a dice que est\xE1s cambiando, que la doctora te abland\xF3. \xBFEs cierto?",opts:[{t:"Estoy abriendo los ojos, Flaco. Esta guerra se come a los pobres.",hum:6,fac:{FrenteAmazonico:-4,Civiles:4},note:"Le confes\xE9 mis dudas a Marcos."},{t:"Sigo siendo del Frente. Hasta el final.",honor:5,fac:{FrenteAmazonico:6},mod:"aliado",note:"Reafirm\xE9 mi lealtad al Frente."}]},outro:[[xe,"Las antenas caen. En la radio muerta queda una \xFAltima transmisi\xF3n: \u201CPaquete R\xEDos trasladado a Medell\xEDn. Lo recibe El Patr\xF3n.\u201D"]]},{id:"QUI",dept:"Quind\xEDo",capital:"Armenia",chapter:3,biome:"cafetero",time:"amanecer",weather:"niebla",landmark:"cocora",skull:3,title:"Las Palmas de Cocora",obj:{type:"extraccion"},e:["FuerzaNacional",12,["fusilero","fusilero","francotirador"]],civ:0,allies:0,brief:[[xe,"Palmas de cera m\xE1s altas que edificios entre la niebla. Hermoso... y lleno de soldados."],[wn,"(radio interceptada) Todas las unidades: el guerrillero \u201CCeniza\u201D cruza el valle. Lo quiero en una bolsa."],[hi,"Vargas me est\xE1 cazando. Tengo que cruzar el valle hasta el puente."]],choice:{who:xe,text:"Un soldado joven se separ\xF3 de su patrulla y est\xE1 perdido en la niebla.",opts:[{t:"Esquivarlo. \xC9l no es el enemigo.",hum:6,fac:{FuerzaNacional:6},mod:"menos",note:"Evit\xE9 a un soldado perdido."},{t:"Quitarle el radio para escuchar a Vargas.",honor:3,fac:{FuerzaNacional:-3},mod:"alerta",note:"Rob\xE9 el radio de un soldado."}]},outro:[[De,"(por el radio robado) Aqu\xED Capitana Restrepo. S\xE9 qui\xE9n eres. Y s\xE9 que Vargas trabaja para alguien. Cuando quieras hablar, b\xFAscame en el Meta."]]},{id:"RIS",dept:"Risaralda",capital:"Pereira",chapter:3,biome:"ciudad",time:"noche",weather:"lluvia",landmark:"viaducto",skull:3,title:"El Viaducto",obj:{type:"eliminar"},e:["CartelDelNorte",14,["sicario","fusilero","escopetero","ametrallador"]],civ:3,allies:1,brief:[[Ot,"Una c\xE9lula del Cartel cobra \u201Cvacunas\u201D a todo el barrio bajo el viaducto."],[Ot,"Si los sacamos, El Patr\xF3n va a saber que vamos por \xE9l. Y nos va a llamar."],[hi,"Que llame."]],choice:{who:Ot,text:"Los comerciantes ofrecen pagarte por limpiar el barrio.",opts:[{t:"No cobramos por proteger a la gente.",hum:5,honor:4,fac:{Civiles:8},note:"Rechac\xE9 el pago de los comerciantes."},{t:"Acepto. La guerra no se paga sola.",honor:-6,fac:{Civiles:-4,CartelDelNorte:2},mod:"municion",note:"Cobr\xE9 a los comerciantes."}]},outro:[[xe,"Suena un celular en el bolsillo de un sicario ca\xEDdo. Una voz tranquila: \u201CMuchacho, soy Aurelio. Ven a Medell\xEDn. Tu hermana te manda saludos.\u201D"]]},{id:"CAL",dept:"Caldas",capital:"Manizales",chapter:3,biome:"paramo",time:"dia",weather:"niebla",landmark:"nevado",skull:3,title:"Entre Nevados",obj:{type:"recuperar",n:4},e:["FuerzaNacional",12,["fusilero","ametrallador","francotirador"]],civ:0,allies:1,brief:[[Zt,"(radio) Un avi\xF3n nuestro cay\xF3 en el p\xE1ramo del nevado. Lleva cuatro cajas: munici\xF3n y medicinas."],[Zt,"Recup\xE9ralas antes que el ej\xE9rcito. Y Ceniza... no vayas a Medell\xEDn. Es una trampa."],[hi,"(interno) Si es una trampa, ella est\xE1 ah\xED."]],choice:{who:Zt,text:"\xBFMe vas a obedecer?",opts:[{t:"Ir\xE9 a Medell\xEDn, Comandante. Es mi hermana.",hum:4,fac:{FrenteAmazonico:-6},note:"Desobedec\xED a Ara\xF1a por Luc\xEDa."},{t:"Har\xE9 lo que el Frente necesite.",honor:6,fac:{FrenteAmazonico:6},mod:"municion",note:"Promet\xED obediencia a Ara\xF1a."}]},outro:[[xe,"El fr\xEDo cala hasta los huesos. Entre las medicinas del avi\xF3n hay vacunas con el sello de la ONG de la Dra. In\xE9s. Robadas."]]},{id:"ANT",dept:"Antioquia",capital:"Medell\xEDn",chapter:3,biome:"ciudad",time:"noche",weather:"claro",landmark:"metrocable",skull:4,title:"Luces y Sombras",obj:{type:"jefe",boss:"los escoltas de El Patr\xF3n"},e:["CartelDelNorte",16,["sicario","sicario","fusilero","escopetero","ametrallador"]],civ:4,allies:0,boss:{name:"Jefe de escoltas \u201CTornillo\u201D",type:"escopetero",hp:520},brief:[[Mi,"Bienvenido a Medell\xEDn, muchacho. Si\xE9ntate. \xBFAguardientico?"],[Mi,"Tu hermana est\xE1 bien. Yo la saqu\xE9 de las manos de Salcedo. Ese hombre es un animal."],[Mi,"Te la devuelvo. Solo te pido una cosa: trabaja para m\xED. Con tu cabeza y mi plata, este pa\xEDs es nuestro."]],choice:{who:Mi,text:"\xBFQu\xE9 me dices, muchacho?",opts:[{t:"Acepto, Don Aurelio. Por ahora.",honor:-8,fac:{CartelDelNorte:20,FrenteAmazonico:-8},mod:"menos",note:"Acept\xE9 trabajar para El Patr\xF3n."},{t:"Mi hermana no es mercanc\xEDa. No hay trato.",honor:6,hum:4,fac:{CartelDelNorte:-15},note:"Rechac\xE9 a El Patr\xF3n en su propia casa."},{t:"D\xE9jeme pensarlo... (buscar una salida)",honor:-2,mod:"alerta",note:"Intent\xE9 enga\xF1ar a El Patr\xF3n."}]},outro:[[Mi,"Eres terco como tu pap\xE1. Tu hermana ya no est\xE1 aqu\xED: Salcedo la recuper\xF3 anoche. Se la llev\xF3 a C\xF3rdoba."],[Mi,"Si cambias de idea, ya sabes d\xF3nde encontrarme."]]},{id:"COR",dept:"C\xF3rdoba",capital:"Monter\xEDa",chapter:3,biome:"llanos",time:"atardecer",weather:"claro",landmark:"hacienda",skull:4,title:"El R\xEDo Sin\xFA",obj:{type:"rescatar",n:4},e:["Halcones",15,["fusilero","escopetero","ametrallador","francotirador"]],civ:2,allies:1,brief:[[xe,"La hacienda de Salcedo a orillas del Sin\xFA. Ganado, palmas... y una casa donde encierran campesinos."],[Ot,"No veo a Luc\xEDa, hermano. Pero hay cuatro personas amarradas en el corral."],[hi,"Las sacamos a todas."]],choice:{who:Ot,text:"Podr\xEDamos quemar la hacienda para distraerlos.",opts:[{t:"No. Hay animales y peones que no tienen la culpa.",hum:6,fac:{Civiles:4},note:"Me negu\xE9 a quemar la hacienda."},{t:"Que arda. Es de Salcedo.",hum:-6,honor:2,fac:{Halcones:-6},mod:"menos",note:"Quem\xE9 la hacienda de Salcedo."}]},outro:[[xe,"Uno de los rescatados era capataz de Salcedo: \u201CLa muchacha se la llevaron a los Llanos. Al Meta. All\xE1 Salcedo se re\xFAne con un coronel del ej\xE9rcito.\u201D"]]},{id:"MET",dept:"Meta",capital:"Villavicencio",chapter:4,biome:"llanos",time:"dia",weather:"claro",landmark:"cano_cristales",skull:4,title:"Ca\xF1o Cristales",obj:{type:"eliminar"},e:["Halcones",15,["fusilero","fusilero","ametrallador","francotirador"]],civ:0,allies:2,unlock:"m4a1",brief:[[De,"As\xED que t\xFA eres Ceniza. M\xE1s flaco de lo que pensaba."],[De,"Vargas y Salcedo se re\xFAnen junto al Ca\xF1o Cristales. Si los atrapamos juntos, tengo c\xF3mo probar la corrupci\xF3n."],[De,"No me caes bien. Pero hoy peleamos del mismo lado."]],choice:{who:De,text:"Mis superiores dicen que te arreste despu\xE9s. \xBFConf\xEDas en m\xED?",opts:[{t:"Conf\xEDo en usted, Capitana. Hag\xE1moslo bien.",honor:4,fac:{FuerzaNacional:12},mod:"aliado",note:"Me ali\xE9 con la Capitana Restrepo."},{t:"Conf\xEDo en mi fusil. Usted cubra el flanco.",fac:{FuerzaNacional:3},mod:"municion",note:"Cooper\xE9 con Restrepo, con distancia."}]},outro:[[De,"Vargas escap\xF3. Pero encontramos esto: un contrato. Tierras de desplazados en Casanare y Arauca, a nombre de una empresa del Senador V\xE9lez."],[De,"Esto es m\xE1s grande de lo que pensaba."]]},{id:"CAS",dept:"Casanare",capital:"Yopal",chapter:4,biome:"llanos",time:"atardecer",weather:"claro",landmark:"pozos",skull:4,title:"Oro Negro",obj:{type:"sabotaje",n:3},e:["CartelDelNorte",15,["fusilero","sicario","ametrallador"]],civ:2,allies:1,brief:[[De,"El Cartel roba combustible de los oleoductos para procesar droga. Tres v\xE1lvulas ilegales."],[De,"Ci\xE9rralas sin hacer volar todo el Llano, por favor."],[Ot,"Uy, qu\xE9 olor a gasolina... nadie prenda un cigarrillo."]],choice:{who:De,text:"Los trabajadores de las v\xE1lvulas son campesinos endeudados con el Cartel.",opts:[{t:"Avis\xE9mosles para que se vayan antes.",hum:6,fac:{Civiles:6},mod:"alerta",note:"Avis\xE9 a los trabajadores endeudados."},{t:"Si est\xE1n ah\xED, es su problema.",hum:-5,mod:"menos",note:"Ignor\xE9 a los trabajadores."}]},outro:[[xe,"Las v\xE1lvulas cerradas. En la oficina del Cartel, un mapa marca un punto en Arauca, en la frontera: \u201CEntrega R\xEDos\u201D."]]},{id:"ARA",dept:"Arauca",capital:"Arauca",chapter:4,biome:"llanos",time:"dia",weather:"claro",landmark:"rio_frontera",skull:4,title:"La Frontera Caliente",obj:{type:"eliminar"},e:["CartelDelNorte",10,["sicario","fusilero","ametrallador"]],e2:["Halcones",10,["fusilero","escopetero","ametrallador"]],civ:2,allies:1,unlock:"m60",brief:[[xe,"En la frontera, el Cartel y Los Halcones se disputan un cargamento. Y a una prisionera."],[Ot,"Se est\xE1n matando entre ellos, hermano. Dejemos que se cansen."],[hi,"Y cuando se cansen, entramos."]],choice:{who:Ot,text:"\xBFApoyamos a un bando para inclinar la pelea?",opts:[{t:"Que se destruyan solos.",honor:3,note:"Dej\xE9 que Cartel y Halcones se desangraran."},{t:"Ayudemos al Cartel. El Patr\xF3n me debe una.",honor:-4,fac:{CartelDelNorte:10,Halcones:-10},mod:"menos",note:"Ayud\xE9 al Cartel en la frontera."}]},outro:[[xe,"Entre los cajones hay una ametralladora M60. Y una celda vac\xEDa con unas iniciales rayadas en la pared: \u201CL.R. \u2014 mar\u201D."],[hi,"El mar... se la llevan a la costa."]]},{id:"VID",dept:"Vichada",capital:"Puerto Carre\xF1o",chapter:4,biome:"llanos",time:"dia",weather:"claro",landmark:"tuparro",skull:4,title:"El Tuparro",obj:{type:"recuperar",n:4},e:["Halcones",14,["fusilero","francotirador","ametrallador"]],civ:0,allies:1,brief:[[De,"Una avioneta de V\xE9lez se estrell\xF3 en el Tuparro. Lleva documentos que lo hunden."],[De,"Los Halcones ya est\xE1n all\xE1. Recupera las cuatro cajas."],[ln,"(por radio, desde lejos) Cuida las rocas sagradas, muchacho."]],choice:{who:De,text:"Si los documentos son reales, \xBFa qui\xE9n se los damos?",opts:[{t:"A la Dra. In\xE9s. Que lleguen a la mesa de paz.",hum:6,fac:{Civiles:8},note:"Decid\xED que las pruebas ir\xEDan a la mesa de paz."},{t:"A usted, Capitana. Que el Estado limpie su casa.",honor:4,fac:{FuerzaNacional:10},note:"Confi\xE9 las pruebas al Estado."},{t:"Me las quedo. Valen mucho.",honor:-6,fac:{CartelDelNorte:6},mod:"municion",note:"Me qued\xE9 con las pruebas para negociar."}]},outro:[[xe,"Los papeles son claros: V\xE9lez financia a Los Halcones para sabotear la paz y quedarse con millones de hect\xE1reas."]]},{id:"SUC",dept:"Sucre",capital:"Sincelejo",chapter:4,biome:"caribe",time:"dia",weather:"claro",landmark:"sabana",skull:4,title:"Sabanas de Sucre",obj:{type:"rescatar",n:4},e:["Halcones",15,["fusilero","escopetero","ametrallador"]],civ:3,allies:1,brief:[[xe,"Sabanas calientes, sombreros vueltiaos y el olor del mar cerca."],[ei,"Los Halcones tienen a cuatro l\xEDderes sociales encerrados en una finca. Los van a \u201Cdesaparecer\u201D esta noche."],[hi,"No esta noche."]],choice:{who:ei,text:"Uno de los l\xEDderes es el que denunci\xF3 a tu Frente por reclutamiento.",opts:[{t:"No importa. Lo saco igual.",hum:8,honor:4,fac:{Civiles:8,FrenteAmazonico:-4},note:"Rescat\xE9 tambi\xE9n al l\xEDder que denunci\xF3 al Frente."},{t:"Que lo saque otro.",hum:-8,fac:{FrenteAmazonico:4,Civiles:-8},mod:"menos",note:"Me negu\xE9 a rescatar al denunciante."}]},outro:[[xe,"Los l\xEDderes llegan a salvo. Uno de ellos te da la mano: \u201CSu hermana pas\xF3 por aqu\xED. La embarcaron en Cartagena.\u201D"]]},{id:"BOL",dept:"Bol\xEDvar",capital:"Cartagena",chapter:4,biome:"caribe",time:"atardecer",weather:"claro",landmark:"murallas",skull:4,title:"La Ciudad Amurallada",obj:{type:"recuperar",n:3},e:["CartelDelNorte",16,["sicario","fusilero","escopetero","ametrallador"]],civ:4,allies:0,unlock:"rpg7",brief:[[xe,"Murallas de piedra, balcones de colores y un puerto lleno de contenedores del Cartel."],[ei,"Los manifiestos de carga prueban el lavado de dinero. Est\xE1n en tres oficinas del puerto."],[Mi,"(llamada) Muchacho... en Cartagena no te puedo proteger. Aqu\xED mandan los de V\xE9lez."]],choice:{who:Mi,text:"Te ofrezco un lanzacohetes a cambio de que no toques mi contenedor.",opts:[{t:"Trato hecho, Don Aurelio.",honor:-5,fac:{CartelDelNorte:10},mod:"municion",note:"Hice un trato con El Patr\xF3n en Cartagena."},{t:"Sus contenedores se hunden con todo lo dem\xE1s.",honor:4,fac:{CartelDelNorte:-10,Civiles:4},note:"Rechac\xE9 el trato de El Patr\xF3n."}]},outro:[[xe,"Los manifiestos muestran un yate: \u201CEsperanza\u201D, rumbo a San Andr\xE9s. Pasajera: Luc\xEDa R\xEDos."]]},{id:"ATL",dept:"Atl\xE1ntico",capital:"Barranquilla",chapter:4,biome:"ciudad",time:"dia",weather:"claro",landmark:"carnaval",skull:4,title:"Carnaval de P\xF3lvora",obj:{type:"eliminar"},e:["Halcones",14,["sicario","fusilero","escopetero"]],civ:8,allies:1,brief:[[xe,"Barranquilla en Carnaval: marimondas, cumbia y miles de personas en la calle."],[De,"Hay un comando de Halcones disfrazado entre la gente. Quieren matar a un fiscal que investiga a V\xE9lez."],[De,"Mucho cuidado: hay civiles por todas partes. Cada bala cuenta."]],choice:{who:De,text:"\xBFEvacuamos la calle o seguimos ocultos?",opts:[{t:"Evacuar. Las vidas primero.",hum:8,fac:{Civiles:6},mod:"alerta",note:"Orden\xE9 evacuar el Carnaval."},{t:"Ocultos. Si nos ven, el fiscal muere.",honor:3,mod:"menos",note:"Pele\xE9 oculto entre la multitud."}]},outro:[[De,"El fiscal est\xE1 vivo. Y nos dio una pista: V\xE9lez tiene una \u201Ccasa de descanso\u201D en la Sierra Nevada, donde guarda a los testigos."]]},{id:"MAG",dept:"Magdalena",capital:"Santa Marta",chapter:4,biome:"selva",time:"amanecer",weather:"niebla",landmark:"sierra_nevada",skull:4,title:"La Sierra Nevada",obj:{type:"rescatar",n:3},e:["Halcones",15,["fusilero","francotirador","ametrallador","escopetero"]],civ:2,allies:0,brief:[[xe,"Terrazas de piedra antiguas, r\xEDos fr\xEDos y bosque de niebla. La Sierra es el coraz\xF3n del mundo, dicen sus pueblos."],[xe,"Un mamo te detiene en el camino: \u201CAqu\xED no se derrama sangre sin pagar el precio.\u201D"],[hi,"Vengo por tres testigos, abuelo. Solo eso."]],choice:{who:xe,text:"El mamo te pide dejar las armas pesadas fuera de la tierra sagrada.",opts:[{t:"Respeto su tierra. Entro solo con lo necesario.",hum:6,fac:{Civiles:8},mod:"menos",note:"Respet\xE9 la tierra sagrada de la Sierra."},{t:"Lo siento, abuelo. No puedo.",honor:2,fac:{Civiles:-6},mod:"municion",note:"Entr\xE9 armado a la tierra sagrada."}]},outro:[[xe,"Uno de los testigos rescatados era el piloto del yate \u201CEsperanza\u201D: \u201CLa muchacha no fue a San Andr\xE9s. Fue un se\xF1uelo. Pero en la isla est\xE1 el libro contable de V\xE9lez.\u201D"]]},{id:"CES",dept:"Cesar",capital:"Valledupar",chapter:4,biome:"caribe",time:"atardecer",weather:"claro",landmark:"acordeones",skull:4,title:"Tierra de Acordeones",obj:{type:"sabotaje",n:3},e:["Halcones",16,["fusilero","ametrallador","escopetero","francotirador"]],civ:3,allies:1,brief:[[Ot,"\xA1Ceniza! Hay festival vallenato en el pueblo. Hasta la guerra se detiene por un acorde\xF3n."],[Ot,"Pero los Halcones no. Tienen tres camiones con armas para el golpe en Bogot\xE1."],[hi,"Entonces esos camiones no llegan a Bogot\xE1."]],choice:{who:Ot,text:"Hermano... cuando esto acabe, \xBFme vas a ayudar a ser futbolista?",opts:[{t:"Te voy a ver jugar en el Camp\xEDn, Flaco. Te lo juro.",hum:6,mod:"aliado",note:"Le promet\xED a Marcos verlo jugar."},{t:"Conc\xE9ntrate. No hay \u201Cdespu\xE9s\u201D en la guerra.",honor:4,mod:"municion",note:"Le cort\xE9 el sue\xF1o a Marcos."}]},outro:[[xe,"Los camiones arden. Marcos toca un acorde\xF3n abandonado, desafinado, y por un momento todos se r\xEDen."]]},{id:"LAG",dept:"La Guajira",capital:"Riohacha",chapter:4,biome:"desierto",time:"dia",weather:"claro",landmark:"molinos",skull:5,title:"El Viento del Desierto",obj:{type:"extraccion"},e:["CartelDelNorte",17,["sicario","fusilero","ametrallador","francotirador"]],civ:2,allies:0,brief:[[xe,"Dunas, molinos de viento y el mar m\xE1s azul que has visto. Tierra wayuu."],[xe,"Los contrabandistas del Cartel controlan las trochas al Cabo de la Vela. Ah\xED te espera una lancha a San Andr\xE9s."],[xe,"Una mujer wayuu teje a la sombra de una enramada: \u201CEl viento ve todo, alijuna. Cu\xEDdate de \xE9l.\u201D"]],choice:{who:xe,text:"La mujer ofrece guiarte por un camino escondido si compartes tu agua.",opts:[{t:"Le doy mi agua. Gracias, se\xF1ora.",hum:6,fac:{Civiles:6},mod:"menos",note:"Compart\xED mi agua con una tejedora wayuu."},{t:"Necesito mi agua. Ir\xE9 por la trocha.",honor:2,mod:"municion",note:"Segu\xED solo por el desierto."}]},outro:[[xe,"La lancha arranca hacia el norte. Atr\xE1s, el Cabo de la Vela se ti\xF1e de naranja."]]},{id:"SAP",dept:"San Andr\xE9s y Providencia",capital:"San Andr\xE9s",chapter:4,biome:"isla",time:"dia",weather:"claro",landmark:"mar_siete_colores",skull:4,title:"El Mar de Siete Colores",obj:{type:"jefe",boss:"el contador \u201CGringo\u201D Lemaitre"},e:["CartelDelNorte",14,["sicario","sicario","fusilero","escopetero"]],civ:4,allies:0,boss:{name:"Contador \u201CGringo\u201D Lemaitre",type:"ametrallador",hp:600},brief:[[xe,"Agua de siete azules, m\xFAsica kriol y un yate de lujo atracado en el muelle."],[xe,"El contador de V\xE9lez y El Patr\xF3n guarda el libro contable en su villa. \xC9l sabe a d\xF3nde llevaron a Luc\xEDa."],[hi,"Despu\xE9s de esto, se acaba el escondite, Senador."]],choice:{who:xe,text:"El contador ofrece una fortuna en d\xF3lares por tu silencio.",opts:[{t:"Gu\xE1rdese su plata.",honor:6,hum:2,fac:{CartelDelNorte:-8},note:"Rechac\xE9 el soborno del contador."},{t:"Acepto la plata... y el libro tambi\xE9n.",honor:-10,fac:{CartelDelNorte:12},mod:"municion",note:"Acept\xE9 el soborno del contador."}]},outro:[[xe,"El libro tiene todo: nombres, fechas, cuentas. Y una nota: \u201CTestigo L. R\xEDos \u2014 base Guatavita. Eliminar tras la firma.\u201D"],[hi,"Guatavita... Cundinamarca. Voy por ti, Luc\xEDa."]]},{id:"NSA",dept:"Norte de Santander",capital:"C\xFAcuta",chapter:5,biome:"ciudad",time:"atardecer",weather:"claro",landmark:"puente_frontera",skull:5,title:"El Puente de la Frontera",obj:{type:"eliminar"},e:["Halcones",18,["fusilero","escopetero","ametrallador","francotirador","sicario"]],civ:4,allies:2,brief:[[Zt,"Ceniza. Volv\xED por ti. Los Halcones se reagrupan en C\xFAcuta antes de subir a Bogot\xE1."],[Zt,"S\xE9 que hablas con la Capitana. S\xE9 que la doctora te cambi\xF3. No importa: hoy peleamos juntos."],[Zt,"Despu\xE9s de esto... tendremos que hablar."]],choice:{who:Zt,text:"\xBFSigues siendo de los nuestros, Ceniza?",opts:[{t:"Siempre fui del Frente, Comandante.",honor:6,fac:{FrenteAmazonico:10},mod:"aliado",note:"Le dije a Ara\xF1a que segu\xEDa con el Frente."},{t:"Soy de mi gente, Comandante. No de un bando.",hum:6,fac:{FrenteAmazonico:-6,Civiles:6},note:"Le dije a Ara\xF1a que ya no ten\xEDa bando."}]},outro:[[Zt,"Peleaste bien. Ma\xF1ana, Santander. El ca\xF1\xF3n es el \xFAnico camino que Vargas no vigila."]]},{id:"SAN",dept:"Santander",capital:"Bucaramanga",chapter:5,biome:"andes",time:"dia",weather:"claro",landmark:"chicamocha",skull:5,title:"El Ca\xF1\xF3n del Chicamocha",obj:{type:"extraccion"},e:["FuerzaNacional",17,["fusilero","francotirador","ametrallador"]],e2:["Halcones",6,["fusilero"]],civ:0,allies:1,brief:[[xe,"El ca\xF1\xF3n: kil\xF3metros de roca dorada cayendo hacia el r\xEDo. Un error y no hay regreso."],[wn,"(radio) Ceniza... s\xE9 que tienes el libro. Entr\xE9gamelo y te dejo vivir."],[De,"(radio) No le creas. Vargas ya no tiene nada que perder."]],choice:{who:wn,text:"\xBFQu\xE9 me respondes, guerrillero?",opts:[{t:"Venga a buscarlo, Coronel.",honor:6,fac:{FuerzaNacional:-4},mod:"alerta",note:"Desafi\xE9 a Vargas por radio."},{t:"(silencio de radio y avanzar escondido)",honor:1,mod:"menos",note:"Ignor\xE9 a Vargas y avanc\xE9 en silencio."}]},outro:[[De,"Lo lograste. Vargas se repleg\xF3 a Boyac\xE1, al puente hist\xF3rico. Quiere cerrarte el paso a Bogot\xE1."]]},{id:"BOY",dept:"Boyac\xE1",capital:"Tunja",chapter:5,biome:"paramo",time:"amanecer",weather:"niebla",landmark:"puente_boyaca",skull:5,title:"El Puente de Boyac\xE1",obj:{type:"jefe",boss:"el Coronel Vargas"},e:["FuerzaNacional",16,["fusilero","ametrallador","francotirador","escopetero"]],civ:0,allies:1,boss:{name:"Coronel Vargas",type:"fusilero",hp:650,char:"coronel_vargas"},brief:[[xe,"Niebla sobre el p\xE1ramo y un peque\xF1o puente de piedra donde una vez se gan\xF3 la independencia."],[wn,"Aqu\xED empez\xF3 este pa\xEDs, guerrillero. Y aqu\xED se acaba tu historia."],[De,"Ceniza, mis soldados no saben que Vargas es corrupto. No los mates si puedes evitarlo."]],choice:{who:De,text:"Si capturamos a Vargas vivo, puede declarar contra V\xE9lez.",opts:[{t:"Lo quiero vivo. Que hable en un juicio.",hum:6,honor:6,fac:{FuerzaNacional:10},note:"Decid\xED entregar a Vargas a la justicia."},{t:"Vargas firm\xF3 la lista de mi pueblo. Se acaba hoy.",hum:-6,fac:{FrenteAmazonico:6,FuerzaNacional:-6},mod:"municion",note:"Fui a matar a Vargas."}]},outro:[[wn,"(herido) V\xE9lez... me va a matar de todas formas... La muchacha... est\xE1 en Guatavita... con Salcedo. Corran."]]},{id:"CUN",dept:"Cundinamarca",capital:"Bogot\xE1 (sede)",chapter:5,biome:"paramo",time:"noche",weather:"lluvia",landmark:"guatavita",skull:5,title:"La Laguna Sagrada",obj:{type:"rescatar",n:1},e:["Halcones",18,["fusilero","escopetero","ametrallador","francotirador"]],civ:0,allies:1,rescueLucia:!0,boss:{name:"Buitre Salcedo",type:"escopetero",hp:700,char:"buitre_salcedo"},brief:[[xe,"La laguna de Guatavita, redonda como un espejo negro bajo la lluvia. En la orilla, una base de Los Halcones."],[Cp,"(meg\xE1fono) \xA1Ceniza! Tu hermana est\xE1 aqu\xED. Ven por ella... si te atreves."],[Ot,"Hermano, es una trampa. Lo s\xE9. Pero voy contigo."]],choice:{who:Ot,text:"Si las cosas salen mal... \xBFa qui\xE9n salvo primero, a Luc\xEDa o a ti?",opts:[{t:"A Luc\xEDa. Siempre a Luc\xEDa.",hum:6,honor:4,mod:"aliado",note:"Le ped\xED a Marcos salvar primero a Luc\xEDa."},{t:"Nadie se queda atr\xE1s. Ni t\xFA, Flaco.",honor:6,mod:"botiquin",note:"Promet\xED que nadie se quedaba atr\xE1s."}]},outro:[[Pp,"\xBF...Hermano? \xA1Hermano! Sab\xEDa que vendr\xEDas. Yo los vi, esa noche. Vi al Senador en la finca, dando la orden."],[hi,"Ya pas\xF3, Luc\xEDa. Ya pas\xF3. Ahora vamos a Bogot\xE1. Todo el pa\xEDs lo va a saber."]]},{id:"DC",dept:"Bogot\xE1 D.C.",capital:"Bogot\xE1",chapter:5,biome:"ciudad",time:"atardecer",weather:"lluvia",landmark:"monserrate",skull:5,final:!0,title:"La Capital Gris",obj:{type:"jefe",boss:"la guardia del Senador V\xE9lez"},e:["Halcones",20,["fusilero","escopetero","ametrallador","francotirador","sicario"]],civ:5,allies:2,heli:!0,boss:{name:"Senador V\xE9lez (guardia blindada)",type:"ametrallador",hp:900,char:"senador_velez"},brief:[[xe,"Bogot\xE1. Lluvia fr\xEDa, cerros envueltos en niebla y la mesa de paz instalada en el centro."],[ei,"Tenemos el libro, los documentos y a Luc\xEDa. Si llegamos a la mesa, V\xE9lez cae."],[Rp,"(televisi\xF3n) \u201CColombia merece paz. Y yo, Esteban V\xE9lez, la voy a firmar.\u201D"],[De,"Su guardia privada y un helic\xF3ptero de Los Halcones cubren el edificio. Es ahora o nunca."]],choice:{who:xe,text:"Antes de entrar, todos te miran: Ara\xF1a, In\xE9s, Restrepo, Luc\xEDa. Y tu tel\xE9fono suena: es El Patr\xF3n.",opts:[{t:"Llevar las pruebas a la mesa de paz, a la vista de todo el pa\xEDs.",hum:15,honor:10,fac:{Civiles:15},final:"la_paz_imperfecta",note:"Eleg\xED llevar la verdad a la mesa de paz."},{t:"Entregar todo a la Capitana Restrepo y a la justicia del Estado.",honor:12,fac:{FuerzaNacional:25},final:"el_hombre_del_estado",note:"Eleg\xED entregar todo al Estado."},{t:"Hacer justicia a la manera del Frente: V\xE9lez no sale vivo.",hum:-12,fac:{FrenteAmazonico:25},final:"la_selva_lo_reclamo",note:"Eleg\xED la justicia del Frente."},{t:"Contestar a El Patr\xF3n: con el libro, el pa\xEDs es nuestro.",honor:-15,fac:{CartelDelNorte:30},final:"el_senor_del_norte",note:"Eleg\xED el poder de El Patr\xF3n."}]},outro:[[xe,"El helic\xF3ptero cae envuelto en humo sobre los cerros. V\xE9lez, rodeado, ya no tiene a d\xF3nde huir."]]}],Nu={la_paz_imperfecta:{name:"La Paz Imperfecta",tone:"Esperanzador pero agridulce",color:"#e0b52c",test:n=>n.hum>=60&&n.honor>=50,text:["Las pruebas se leen en voz alta frente a las c\xE1maras. El Senador V\xE9lez sale esposado del recinto mientras la lluvia lava las escalinatas.","El acuerdo se firma meses despu\xE9s. No es perfecto: hay quienes no lo cumplen y la tierra tarda en volver a sus due\xF1os. Pero hay pueblos donde por primera vez en d\xE9cadas los ni\xF1os duermen sin o\xEDr disparos.","Luc\xEDa declara ante la Comisi\xF3n de la Verdad. La Dra. In\xE9s abre una cl\xEDnica en el Caquet\xE1. La profe Yolanda te manda una foto: todos sus muchachos, graduados.","T\xFA siembras cacao en la tierra de tus padres. Cuando te preguntan tu nombre, ya no dices \u201CCeniza\u201D."]},el_hombre_del_estado:{name:"El Hombre del Estado",tone:"Autoritario, fr\xEDo",color:"#3d6fb0",test:n=>n.fac.FuerzaNacional>=60&&n.honor>=45,text:["Entregas todo a la Capitana Restrepo. V\xE9lez cae, pero el juicio es a puerta cerrada y la verdad completa nunca llega al p\xFAblico.","Te ofrecen un indulto a cambio de servir como informante. Aceptas. Con los a\xF1os, Restrepo asciende a general y t\xFA te vuelves su sombra.","Hay orden en las carreteras. Tambi\xE9n hay silencio. Luc\xEDa vive protegida bajo otro nombre, lejos de ti.","A veces, en las noches fr\xEDas de Bogot\xE1, te preguntas si cambiaste de bando... o solo de uniforme."]},la_selva_lo_reclamo:{name:"La Selva lo Reclam\xF3",tone:"Tr\xE1gico, inevitable",color:"#4f8a34",test:n=>n.fac.FrenteAmazonico>=65&&n.hum<60,text:["V\xE9lez muere en las escalinatas del Capitolio. El pa\xEDs entero lo ve. La mesa de paz se rompe esa misma noche.","El Comandante Ara\xF1a cae meses despu\xE9s en un bombardeo. Los muchachos te miran a ti. Ahora el comandante eres t\xFA.","Luc\xEDa no te habla. In\xE9s tampoco. Marcos guarda un bal\xF3n desinflado en su equipo, por si acaso.","La selva te recibe como a uno de los suyos. Y como a todos los suyos, alg\xFAn d\xEDa te va a tragar."]},el_senor_del_norte:{name:"El Se\xF1or del Norte",tone:"Oscuro, corrupto",color:"#c43b3b",test:n=>n.fac.CartelDelNorte>=55&&n.honor<45,text:["Con el libro contable en tus manos, V\xE9lez se arrodilla. Y El Patr\xF3n sonr\xEDe: ahora el Senador trabaja para ustedes.","Las rutas del Pac\xEDfico, las dragas del Guain\xEDa, los puertos de Cartagena. Todo es tuyo cuando Don Aurelio muere \u201Cde un infarto\u201D.","Tienes fincas, helic\xF3pteros y guardaespaldas. Luc\xEDa se fue al extranjero y no contesta tus llamadas.","En el espejo de tu mansi\xF3n en Medell\xEDn ya no ves a un muchacho del Caquet\xE1. Ves a El Patr\xF3n."]},la_ceniza:{name:"La Ceniza",tone:"Nihilista, devastador",color:"#888888",test:()=>!0,text:["Nadie conf\xEDa en ti. El Frente te llama traidor, el Estado te busca, El Patr\xF3n te puso precio.","Las pruebas desaparecen en un \u201Cincendio\u201D en un archivo. V\xE9lez da otro discurso sobre la paz.","Te encuentran en una trocha del Caquet\xE1, cerca de la finca donde todo empez\xF3. Solo. Sin bando. Sin causa.","Luc\xEDa sobrevive. Ella s\xED cuenta la historia. Y en su historia, t\xFA no eres un villano: eres una v\xEDctima m\xE1s de una guerra que se come a sus hijos."]}},Lp=["la_paz_imperfecta","el_hombre_del_estado","la_selva_lo_reclamo","el_senor_del_norte","la_ceniza"],Fu={fusilero:{name:"Fusilero",hp:100,weapon:"ak47",speed:3.2,range:55,burst:4,cd:1.1},escopetero:{name:"Escopetero",hp:130,weapon:"remington870",speed:3.8,range:16,burst:1,cd:1.2},ametrallador:{name:"Ametrallador",hp:170,weapon:"m60",speed:2.4,range:60,burst:6,cd:1.9},francotirador:{name:"Francotirador",hp:80,weapon:"dragunov",speed:2.6,range:140,burst:1,cd:3.2},sicario:{name:"Sicario",hp:85,weapon:"mini_uzi",speed:4.2,range:28,burst:6,cd:.9}},Ip={FrenteAmazonico:"ak47",FuerzaNacional:"galil",Halcones:"ak47",CartelDelNorte:"ak47"},Xn={Ejercito:{name:"Ej\xE9rcito",css:"#6b8a4a",look:{uniform:"ejercito",vestOn:!0,boots:"cuero",bootColor:2760728,patch:!0,hat:"casco"},weapon:"galil"},Policia:{name:"Polic\xEDa",css:"#3f7a4a",look:{uniform:"policia",vestPat:"chaleco",vest:13164592,hat:"gorra",hatColor:2767402,boots:"cuero",bootColor:1118481},weapon:"galil"},Guerrilla:{name:"Guerrilla",css:"#8a7a3a",look:{uniform:"guerrilla",boots:"caucho",hat:"boina",hatColor:1907997,extra:"canana"},weapon:"ak47"},Paramilitares:{name:"Paramilitares",css:"#7a7a7a",look:{uniform:"paramilitar",boots:"cuero",bootColor:1447446,armband:1118481,hat:"gorra",hatColor:1118481},weapon:"ak47"},Rescate:{name:"Brigada de rescate",css:"#e07020",look:{top:14708768,pants:2767450,pantsPat:"liso",hat:"casco",hatColor:15790320,boots:"cuero",bootColor:2760728},weapon:"beretta92"},Humanitaria:{name:"Misi\xF3n \u201Chumanitaria\u201D",css:"#f0f0f0",look:{top:15921906,pants:3820138,hat:"gorra",hatColor:15921906,extra:"cruz",boots:"cuero",bootColor:3811866},weapon:"beretta92"}},ci="Narrador",La=[{id:"delicias",dept:"PUT",name:"Toma de la base de Las Delicias",date:"30 de agosto de 1996",place:"Base militar Las Delicias, La Tagua, Puerto Legu\xEDzamo (Putumayo)",kind:"Ataque guerrillero",playable:!0,summary:"Hacia las 7 de la noche, mientras la tropa estaba en formaci\xF3n, el Bloque Sur de las FARC atac\xF3 la base militar de Las Delicias. Muchos soldados llevaban apenas meses de servicio. Fue el primero de una serie de grandes ataques de esa guerrilla en los a\xF1os noventa y el inicio del largo pulso por el \u201Ccanje\u201D de uniformados secuestrados.",toll:"El Consejo de Estado registra 27 soldados muertos, 17 heridos y 60 secuestrados (otras fuentes hablan de hasta 31 muertos). La justicia conden\xF3 a la Naci\xF3n por fallas de planeaci\xF3n y seguridad.",memory:"Los soldados secuestrados fueron liberados tiempo despu\xE9s en un acuerdo humanitario. Los sobrevivientes y sus familias siguen reclamando reparaci\xF3n.",sources:["https://www.colombia.com/actualidad/nacionales/sdi/11898/estado-debe-pagar-millonaria-indemnizacion-por-toma-de-base-militar-en-1996","https://www.bluradio.com/nacion/estado-debe-pagar-mas-de-800-millones-a-un-soldado-y-su-familia-por-toma-de-las-delicias-rg10"],game:{side:"Ejercito",biome:"selva",time:"noche",weather:"lluvia",landmark:"base_militar",obj:{type:"rescatar",n:5,who:"Soldado herido",hostageFaction:"Ejercito",text:"Rescata a 5 soldados heridos (USAR) y ll\xE9valos a la lancha"},allies:4,enemies:["Guerrilla",26,["fusilero","fusilero","ametrallador","escopetero"]],civ:0,loadout:["machete","beretta92","galil"],skull:3,intro:[[ci,"Putumayo, 30 de agosto de 1996. Cae la noche y la base est\xE1 siendo rodeada."],[ci,"Recreaci\xF3n: eres parte de la patrulla de refuerzo. Rescata a los soldados heridos y ll\xE9valos a la lancha de evacuaci\xF3n."]]}},{id:"billar",dept:"CAQ",name:"Batalla de El Billar",date:"1 al 3 de marzo de 1998",place:"Quebrada El Billar, Cartagena del Chair\xE1 (Caquet\xE1)",kind:"Ataque guerrillero",playable:!0,summary:"El Batall\xF3n de Contraguerrillas n.\xB0 52 de la Brigada M\xF3vil n.\xB0 3 fue atacado por varias estructuras de las FARC cerca de la quebrada El Billar. Es recordada como una de las mayores derrotas militares del Ej\xE9rcito. Los an\xE1lisis posteriores se\xF1alaron falta de apoyo a\xE9reo, de inteligencia y de material de guerra.",toll:"Seg\xFAn el Ej\xE9rcito, 64 soldados murieron, 19 resultaron heridos y 43 fueron secuestrados (otras fuentes judiciales citan 61 muertos). Algunos secuestrados permanecieron m\xE1s de una d\xE9cada en cautiverio.",memory:"Ante la JEP, excomandantes de las FARC reconocieron su responsabilidad por los secuestros de El Billar.",sources:["https://www.cgfm.mil.co/fr/node/14954","https://www.elespectador.com/judicial/el-billar-caqueta-grave-error-operacional-article-514605/"],game:{side:"Ejercito",biome:"selva",time:"dia",weather:"niebla",landmark:"trocha",obj:{type:"extraccion",text:"Rompe el cerco y llega con tu escuadra a la extracci\xF3n"},allies:7,enemies:["Guerrilla",32,["fusilero","fusilero","ametrallador","francotirador","escopetero"]],civ:0,loadout:["machete","beretta92","galil","m60"],skull:4,intro:[[ci,"Caquet\xE1, marzo de 1998. El batall\xF3n est\xE1 rodeado en la selva, sin apoyo a\xE9reo."],[ci,"Recreaci\xF3n: abre paso con tu escuadra hasta el punto de extracci\xF3n."]]}},{id:"jaque",dept:"GUV",name:"Operaci\xF3n Jaque",date:"2 de julio de 2008",place:"Selva del Guaviare, cerca del r\xEDo Apaporis",kind:"Operaci\xF3n de la Fuerza P\xFAblica",playable:!0,stealth:!0,summary:"Tras infiltrar las comunicaciones de las FARC, el Ej\xE9rcito mont\xF3 una falsa misi\xF3n humanitaria: dos helic\xF3pteros pintados como de una ONG llegaron a recoger a los secuestrados como si fuera un traslado ordenado por la propia guerrilla. Un hombre y una mujer se hicieron pasar por m\xE9dico y enfermera. El rescate dur\xF3 22 minutos y se hizo sin disparar.",toll:"Fueron liberadas 15 personas: \xCDngrid Betancourt, tres contratistas estadounidenses y once militares y polic\xEDas. No hubo muertos.",memory:"Algunos rescatados llevaban m\xE1s de diez a\xF1os secuestrados. La operaci\xF3n se cita como ejemplo de que la inteligencia puede salvar m\xE1s vidas que la fuerza.",sources:["https://www.elpais.com.co/colombia/operacion-jaque-18-anos-de-la-historica-liberacion-de-15-secuestrados-0223.html","https://www.noticiasrcn.com/colombia/operacion-jaque-recuento-del-2-de-julio-de-2008-449119"],game:{side:"Humanitaria",biome:"selva",time:"dia",weather:"claro",landmark:"none",obj:{type:"rescatar",n:5,who:"Secuestrado",text:"Gu\xEDa a 5 secuestrados (USAR) al helic\xF3ptero sin disparar"},allies:0,enemies:["Guerrilla",16,["fusilero","fusilero","ametrallador"]],civ:0,loadout:["beretta92"],skull:3,heliExtract:!0,intro:[[ci,"Guaviare, 2 de julio de 2008. Llegas en un helic\xF3ptero pintado de blanco, con chaleco de \u201Cmisi\xF3n humanitaria\u201D."],[ci,"Recreaci\xF3n de sigilo: nadie debe descubrir el enga\xF1o. Si disparas, la operaci\xF3n fracasa. Gu\xEDa a los secuestrados hasta el helic\xF3ptero."]]}},{id:"mitu",dept:"VAU",name:"Toma de Mit\xFA y Operaci\xF3n Vuelo de \xC1ngel",date:"1 al 4 de noviembre de 1998",place:"Mit\xFA, capital del Vaup\xE9s",kind:"Ataque guerrillero y retoma",playable:!0,summary:"Antes del amanecer, cerca de 1.500 guerrilleros de las FARC atacaron Mit\xFA con fusiles y cilindros bomba. Unos 120 polic\xEDas resistieron en su estaci\xF3n hasta quedarse sin munici\xF3n. El Ej\xE9rcito retom\xF3 la ciudad d\xEDas despu\xE9s en la llamada Operaci\xF3n Vuelo de \xC1ngel.",toll:"Murieron 16 polic\xEDas, 14 militares y 11 civiles seg\xFAn Blu Radio (otras cifras llegan a 43 muertos). Decenas de polic\xEDas fueron secuestrados, entre ellos su comandante, que pas\xF3 cerca de 12 a\xF1os en cautiverio.",memory:"La justicia conden\xF3 al Estado por no proteger a la poblaci\xF3n. Las v\xEDctimas de Mit\xFA a\xFAn piden verdad y reparaci\xF3n.",sources:["https://www.bluradio.com/nacion/se-cumplen-28-anos-de-la-toma-de-las-farc-a-mitu-que-se-extendio-por-tres-dias-y-dejo-41-muertos-rg10","https://www.semana.com/nacion/articulo/toma-de-mitu-20-anos-despues/589108/"],game:{side:"Policia",biome:"selva",time:"amanecer",weather:"niebla",landmark:"pueblo",obj:{type:"defender",t:150,text:"Resiste en la estaci\xF3n de Polic\xEDa (zona azul)"},allies:6,enemies:["Guerrilla",34,["fusilero","fusilero","ametrallador","escopetero","francotirador"]],civ:8,loadout:["machete","beretta92","galil","remington870"],skull:4,intro:[[ci,"Mit\xFA, 1 de noviembre de 1998, 4:30 a. m. Las primeras explosiones despiertan al pueblo."],[ci,"Recreaci\xF3n: resiste con los polic\xEDas en la estaci\xF3n hasta que llegue el Ej\xE9rcito. Protege a los civiles."]]}},{id:"patascoy",dept:"NAR",name:"Ataque al cerro de Patascoy",date:"21 de diciembre de 1997",place:"Base de comunicaciones del Ej\xE9rcito, cerro Patascoy (l\xEDmites de Nari\xF1o y Putumayo)",kind:"Ataque guerrillero",playable:!0,summary:"De madrugada, en un cerro fr\xEDo y nublado, cerca de 300 guerrilleros de las FARC atacaron a los soldados que custodiaban la estaci\xF3n de comunicaciones del Ej\xE9rcito. Casi todos eran j\xF3venes que prestaban servicio militar.",toll:"Murieron 10 militares y 18 fueron secuestrados. Uno de ellos, Libio Jos\xE9 Mart\xEDnez, pas\xF3 14 a\xF1os secuestrado y muri\xF3 en cautiverio en 2011.",memory:"El secuestro del cabo Pablo Emilio Moncayo inspir\xF3 las largas caminatas de su padre, el \u201Cprofesor Moncayo\u201D, por la liberaci\xF3n de los secuestrados.",sources:["https://www.elespectador.com/colombia/mas-regiones/libio-jose-martinez-espero-14-anos-su-libertad-article-136226/","https://diariodelsur.com.co/noticias/patascoy-la-memoria-escrita-de-1-286-dias-de-secuestro-en-la-selva"],game:{side:"Ejercito",biome:"paramo",time:"noche",weather:"niebla",landmark:"base_militar",antenas:!0,obj:{type:"defender",t:120,text:"Defiende la estaci\xF3n de comunicaciones (zona azul)"},allies:4,enemies:["Guerrilla",26,["fusilero","fusilero","ametrallador","escopetero"]],civ:0,loadout:["machete","beretta92","galil"],skull:4,intro:[[ci,"Cerro Patascoy, 21 de diciembre de 1997, 2 de la madrugada. Fr\xEDo, niebla y un estallido."],[ci,"Recreaci\xF3n: defiende la estaci\xF3n de comunicaciones hasta el amanecer."]]}},{id:"libertad1",dept:"CUN",name:"Operaci\xF3n Libertad I",date:"Junio a diciembre de 2003",place:"La Palma, Yacop\xED, Caparrap\xED y otros municipios de Cundinamarca",kind:"Operaci\xF3n de la Fuerza P\xFAblica",playable:!0,defuse:!0,summary:"Ofensiva de m\xE1s de 8.000 militares para recuperar municipios de Cundinamarca disputados entre las FARC y las AUC, y frenar el cerco que la guerrilla montaba alrededor de Bogot\xE1. Los soldados avanzaron entre campos minados.",toll:"En sus primeras semanas el Ej\xE9rcito desactiv\xF3 cerca de 160 minas antipersonal, algunas de las cuales ya hab\xEDan dejado v\xEDctimas. En seis meses quedaron fuera de combate cinco jefes de frentes guerrilleros.",memory:"Las minas antipersonal siguen siendo una de las heridas m\xE1s duraderas del conflicto para campesinos y soldados.",sources:["https://www.semana.com/noticias/articulo/libertad-uno-batalla-contra-farc/59347-3","https://www.eluniverso.com/2004/04/26/0001/14/C91F86B86703445EBCD0BA9DD3DF4B9B.html"],game:{side:"Ejercito",biome:"andes",time:"dia",weather:"claro",landmark:"none",obj:{type:"sabotaje",n:4,label:"Desactivar mina (mant\xE9n)",text:"Desactiva 4 minas antipersonal (mant\xE9n USAR)"},allies:8,enemies:["Guerrilla",20,["fusilero","francotirador","ametrallador"]],e2:["Paramilitares",10,["fusilero","escopetero"]],civ:4,loadout:["machete","beretta92","galil","dragunov"],skull:4,intro:[[ci,"Cundinamarca, 2003. El campo est\xE1 sembrado de minas y dos grupos armados se disputan las veredas."],[ci,"Recreaci\xF3n: desactiva las minas para abrir el paso a los campesinos y a tu batall\xF3n."]]}},{id:"sodoma",dept:"MET",name:"Operaci\xF3n Sodoma",date:"22 y 23 de septiembre de 2010",place:"Vereda La Escalera, serran\xEDa de La Macarena (Meta)",kind:"Operaci\xF3n de la Fuerza P\xFAblica",playable:!0,airstrike:!0,summary:"Tras meses de inteligencia de la Polic\xEDa, la Fuerza P\xFAblica bombarde\xF3 durante unas dos horas el campamento del jefe militar de las FARC y luego desembarc\xF3 tropas en medio de varios combates. Fue el mayor despliegue de su tipo hasta entonces.",toll:"Participaron unos 400 integrantes de fuerzas especiales y 56 aeronaves. Muri\xF3 el jefe militar de las FARC junto con otros guerrilleros, y dos uniformados perdieron la vida.",memory:"Para los habitantes de La Macarena, el fin de la presencia guerrillera no trajo por s\xED solo el desarrollo prometido.",sources:["https://www.noticiasrcn.com/nacional/operacion-sodoma-10-anos-despues-del-operativo-que-puso-fin-la-leyenda-del-mono-jojoy","https://www.lafm.com.co/judicial/el-dia-en-que-el-mono-jojoy-cayo-por-sus-zapatos"],game:{side:"Ejercito",biome:"selva",time:"amanecer",weather:"claro",landmark:"none",obj:{type:"eliminar",text:"Asegura el campamento tras el bombardeo"},allies:9,enemies:["Guerrilla",28,["fusilero","fusilero","ametrallador","escopetero","francotirador"]],civ:0,loadout:["machete","beretta92","m4a1","m60"],skull:4,intro:[[ci,"La Macarena, septiembre de 2010. Primero vienen los aviones. Despu\xE9s, t\xFA."],[ci,"Recreaci\xF3n: tras el bombardeo, asegura el campamento con tu escuadra de fuerzas especiales."]]}},{id:"odiseo",dept:"CAU",name:"Operaci\xF3n Odiseo",date:"4 de noviembre de 2011",place:"Vereda El Chirriadero, Su\xE1rez (Cauca)",kind:"Operaci\xF3n de la Fuerza P\xFAblica",playable:!0,helis:!0,summary:"Tras meses de persecuci\xF3n por Tolima, Huila, Valle y Cauca, Ej\xE9rcito, Fuerza A\xE9rea y Polic\xEDa cercaron al m\xE1ximo jefe de las FARC en las monta\xF1as de Su\xE1rez. Las tropas descendieron de helic\xF3pteros en menos de un minuto y combatieron durante horas.",toll:"Participaron entre 800 y 1.000 uniformados con decenas de helic\xF3pteros. Murieron el m\xE1ximo comandante de las FARC y otros dos guerrilleros. Un soldado result\xF3 herido.",memory:"Un a\xF1o despu\xE9s comenzaron en La Habana los di\xE1logos de paz que llevaron al acuerdo de 2016.",sources:["https://www.vanguardia.com/colombia/2011/11/06/vea-las-imagenes-de-la-primera-fase-de-la-operacion-odiseo/","https://www.ecoi.net/de/dokument/1056747.html"],game:{side:"Ejercito",biome:"andes",time:"dia",weather:"niebla",landmark:"none",obj:{type:"jefe",boss:"el comandante de la columna",text:"Encuentra y neutraliza al comandante de la columna"},boss:{name:"Comandante de la columna (personaje ficticio)",type:"fusilero",hp:500},allies:9,enemies:["Guerrilla",24,["fusilero","fusilero","ametrallador","francotirador"]],civ:0,loadout:["machete","beretta92","m4a1","dragunov"],skull:4,intro:[[ci,"Su\xE1rez, Cauca, noviembre de 2011. Los helic\xF3pteros te dejan en una ladera cubierta de niebla."],[ci,"Recreaci\xF3n: persigue a la columna guerrillera y captura o neutraliza a su comandante."]]}},{id:"bojaya",dept:"CHO",name:"Masacre de Bojay\xE1",date:"2 de mayo de 2002",place:"Bellavista, Bojay\xE1 (Choc\xF3), a orillas del r\xEDo Atrato",kind:"Crimen contra la poblaci\xF3n civil",playable:!0,humanitarian:!0,summary:"Durante combates entre las FARC y paramilitares de las AUC dentro del pueblo, cientos de habitantes se refugiaron en la iglesia de San Pablo Ap\xF3stol. Un cilindro bomba lanzado por las FARC cay\xF3 dentro de la iglesia.",toll:"Murieron al menos 79 personas, entre ellas 48 menores de edad, seg\xFAn el registro oficial citado por RCN; otras fuentes hablan de hasta 119 v\xEDctimas. Miles de personas fueron desplazadas.",memory:"El 2 de mayo es el D\xEDa Conmemorativo de las V\xEDctimas de Bojay\xE1. La comunidad dice que est\xE1 dispuesta a perdonar, pero no a olvidar.",sources:["https://www.noticiasrcn.com/colombia/asi-va-reparacion-a-victimas-de-la-masacre-de-bojaya-689457","https://www.unidadvictimas.gov.co/wp-content/uploads/2021/04/paperbojayaimpresion.pdf"],game:{side:"Rescate",biome:"pacifico",time:"dia",weather:"lluvia",landmark:"pueblo",obj:{type:"rescatar",n:6,who:"Habitante",evac:!0,text:"Gu\xEDa a 6 habitantes (USAR) lejos del fuego cruzado"},allies:3,allyFaction:"Ejercito",enemies:["Guerrilla",12,["fusilero","fusilero","ametrallador"]],e2:["Paramilitares",12,["fusilero","escopetero","ametrallador"]],civ:6,loadout:["beretta92"],skull:3,intro:[[ci,"Bojay\xE1, 2002. Dos grupos armados combaten en medio de las casas. La gente no tiene a d\xF3nde huir."],[ci,"Misi\xF3n humanitaria inspirada en los hechos: gu\xEDa a los habitantes lejos del fuego cruzado, hasta las lanchas."]]}},{id:"marquetalia",dept:"TOL",name:"Operaci\xF3n Marquetalia",date:"Mayo de 1964",place:"Marquetalia, Planadas (Tolima)",kind:"Operaci\xF3n de la Fuerza P\xFAblica",playable:!1,summary:"El Gobierno lanz\xF3 una gran ofensiva militar para recuperar la regi\xF3n de Marquetalia, donde se hab\xEDa asentado un n\xFAcleo de autodefensa campesina armada. El Ej\xE9rcito la present\xF3 como una acci\xF3n c\xEDvico-militar; los campesinos la denunciaron como una agresi\xF3n. Sus combatientes escaparon.",toll:"Las fuentes coinciden en que hab\xEDa 48 hombres armados entre una poblaci\xF3n de cerca de mil habitantes. El n\xFAmero de soldados es objeto de debate.",memory:"Los sobrevivientes fundaron las FARC ese mismo a\xF1o. Marquetalia sigue siendo un punto central en el debate sobre el origen del conflicto.",sources:["https://www.semana.com/especiales/articulo/mayo-27-1964brel-huevo-serpiente/65764-3/","https://www.semana.com/nacion/galeria/fotos-ineditas-de-las-farc-53-anos-en-marquetalia/526706"]},{id:"palacio",dept:"DC",name:"Toma y retoma del Palacio de Justicia",date:"6 y 7 de noviembre de 1985",place:"Plaza de Bol\xEDvar, Bogot\xE1",kind:"Ataque guerrillero y retoma militar",playable:!1,summary:"Un comando del M-19 tom\xF3 por la fuerza el Palacio de Justicia con m\xE1s de cien personas adentro. El Ej\xE9rcito respondi\xF3 con una retoma militar que dur\xF3 unas 28 horas. El edificio ardi\xF3.",toll:"Murieron decenas de personas, entre ellas magistrados de la Corte Suprema, empleados, visitantes, soldados y guerrilleros; a\xFAn no hay certeza sobre la cifra final. Varias personas que salieron con vida desaparecieron.",memory:"En 2014 la Corte Interamericana declar\xF3 al Estado responsable por los desaparecidos y las torturas tras la retoma.",sources:["https://www.comisiondelaverdad.co/sites/default/files/2022-08/Caso%20Palacio%20de%20Justicia-pdf-676kb.pdf","https://www.elheraldo.co/nacional/dos-dias-que-estremecieron-colombia-226785"]},{id:"orion",dept:"ANT",name:"Operaci\xF3n Ori\xF3n",date:"16 y 17 de octubre de 2002",place:"Comuna 13 (San Javier), Medell\xEDn",kind:"Operaci\xF3n con graves cr\xEDmenes investigados",playable:!1,summary:"M\xE1s de 2.000 uniformados del Ej\xE9rcito y la Polic\xEDa entraron a la Comuna 13 con el prop\xF3sito declarado de expulsar a las milicias urbanas de las FARC y el ELN. Despu\xE9s vinieron capturas arbitrarias y desapariciones, y la JEP investiga la alianza con paramilitares.",toll:"La JEP registra 459 v\xEDctimas de desaparici\xF3n en la Comuna 13 entre 1978 y 2016, cerca de 200 de ellas en 2002. En La Escombrera se buscan restos.",memory:"Las madres de la Comuna 13 siguen buscando a sus hijos. La JEP ha imputado a militares y polic\xEDas por estos hechos.",sources:["https://cambiocolombia.com/conflicto-armado-en-colombia/articulo/2022/11/asi-sera-la-busqueda-de-desaparecidos-en-la-escombrera-de-la-comuna-13-de","https://www.publimetro.co/medellin/2026/10/30/operacion-orion-vuelve-a-sacudir-a-medellin-jep-imputa-a-12-militares-y-policias-por-graves-crimenes-en-la-comuna-13/"]},{id:"berlin",dept:"SAN",name:"Operaci\xF3n Berl\xEDn",date:"Noviembre de 2000 a enero de 2001",place:"P\xE1ramo de Berl\xEDn y Surat\xE1 (Santander)",kind:"Operaci\xF3n con graves cr\xEDmenes investigados",playable:!1,summary:"La Quinta Brigada del Ej\xE9rcito enfrent\xF3 a la columna m\xF3vil Arturo Ruiz de las FARC, que hab\xEDa salido de la zona de distensi\xF3n hacia los Santanderes. Gran parte de esa columna eran ni\xF1os reclutados.",toll:"Se habla de cerca de 70 menores muertos, aunque la cifra exacta nunca se ha establecido. La Unidad de B\xFAsqueda ha exhumado cuerpos de menores en el cementerio de Bucaramanga.",memory:"Es una herida doble: el reclutamiento de menores por las FARC y los abusos denunciados contra la tropa. No es una misi\xF3n jugable.",sources:["https://www.vanguardia.com/area-metropolitana/bucaramanga/2024/08/16/unidad-de-busqueda-intervendra-en-el-cementerio-municipal-de-bucaramanga-para-identificar-desaparecidos-de-la-operacion-berlin/","https://www.noticiascaracol.com/los-informantes/operacion-berlin-desvelando-la-barbarie-que-acabo-con-la-vida-de-cerca-de-70-menores-pr30"]},{id:"miraflores",dept:"GUV",name:"Toma de Miraflores",date:"3 y 4 de agosto de 1998",place:"Miraflores (Guaviare)",kind:"Ataque guerrillero",playable:!1,summary:"Unos mil guerrilleros del Bloque Oriental de las FARC atacaron la base antinarc\xF3ticos de Miraflores, defendida por menos de 200 soldados y polic\xEDas, usando cilindros bomba. Con la toma, las FARC consolidaron su control sobre el municipio.",toll:"1998 fue el a\xF1o con m\xE1s tomas guerrilleras registradas: 58, de las cuales 44 fueron de las FARC.",memory:"Meses despu\xE9s, la misma guerrilla atac\xF3 Mit\xFA.",sources:["https://datospaz.unidadvictimas.gov.co/wp-content/uploads/2026/08/ESPECIAL-MIRAFLORES.pdf","https://www.semana.com/nacion/articulo/toma-de-mitu-20-anos-despues/589108/"]},{id:"camaleon",dept:"GUV",name:"Operaci\xF3n Camale\xF3n",date:"13 de junio de 2010",place:"Selva del Guaviare",kind:"Operaci\xF3n de la Fuerza P\xFAblica",playable:!1,summary:"A unos 28 kil\xF3metros del lugar de la Operaci\xF3n Jaque, la Fuerza P\xFAblica rescat\xF3 a cuatro uniformados secuestrados por las FARC, entre ellos el oficial que comandaba la Polic\xEDa en Mit\xFA durante la toma de 1998.",toll:"Fueron rescatados un general de la Polic\xEDa, dos coroneles y un sargento del Ej\xE9rcito. Algunos llevaban casi 12 a\xF1os secuestrados.",memory:"A\xFAn quedaban entonces 19 uniformados en poder de las FARC.",sources:["https://www.elespectador.com/?p=2959954","https://www.libertaddigital.com/mundo/una-operacion-historica-1276402621/"]}];for(let n of Object.keys(qn)){let e=qn[n];qn[n]=t=>t.text||e(t)}var Ia={guerrillero:{name:"Guerrillero del Frente Amaz\xF3nico",short:"Guerrillero",faction:"FrenteAmazonico",uniform:"guerrilla",desc:"Eres \u201CCeniza\u201D, un campesino del Caquet\xE1 que despierta en un campamento guerrillero. Buscas a tu hermana Luc\xEDa y descubres el Pacto de las Cenizas desde la selva.",startWeapons:["machete","beretta92","ak47"],startFactions:{FrenteAmazonico:60,FuerzaNacional:20,Halcones:0,CartelDelNorte:30,Civiles:40}},soldado:{name:"Soldado profesional de la Fuerza Nacional",short:"Soldado",faction:"FuerzaNacional",uniform:"ejercito",desc:"Eres un soldado profesional del Batall\xF3n de Selva. Tu unidad recibe \xF3rdenes extra\xF1as de un coronel; con la Capitana Restrepo descubres que el enemigo tambi\xE9n viste uniforme.",startWeapons:["machete","beretta92","galil"],startFactions:{FrenteAmazonico:10,FuerzaNacional:60,Halcones:10,CartelDelNorte:20,Civiles:40}}},$t="Sargento Ortega",Lt="Pecas Rojas",Gy={PUT:{title:"Bautismo de Fuego",obj:{type:"eliminar"},e:["FrenteAmazonico",5,["fusilero","fusilero","escopetero"]],allies:1,tutorial:!0,brief:[[$t,"Bienvenido al Batall\xF3n de Selva, muchacho. Aqu\xED no hay h\xE9roes: hay soldados vivos y soldados muertos."],[Lt,"\xA1Mi sargento! Disparos en el caser\xEDo del r\xEDo. Dicen que es el Frente Amaz\xF3nico."],[$t,"Pues vamos. Usted va detr\xE1s de m\xED y no dispara a nada que no le dispare primero."]],choice:{who:$t,text:"Antes de salir: \xBFpor qu\xE9 se meti\xF3 al Ej\xE9rcito?",opts:[{t:"Para proteger a la gente, mi sargento.",hum:4,fac:{Civiles:4},mod:"botiquin",note:"Le dije al sargento que me enlist\xE9 para proteger a la gente."},{t:"Por el sueldo. En mi pueblo no hay m\xE1s.",honor:2,mod:"municion",note:"Fui honesto: me enlist\xE9 por necesidad."},{t:"Para acabar con la guerrilla.",hum:-4,honor:3,fac:{FuerzaNacional:4},mod:"granadas",note:"Dije que vine a acabar con la guerrilla."}]},outro:[[$t,"Nada mal. Ahora escuche: el coronel Vargas nos manda al Caquet\xE1 a \u201Cverificar\u201D una finca quemada. Raro que le interese."]]},CAQ:{title:"El Informe Falso",obj:{type:"recuperar",n:3},e:["Halcones",8,["fusilero","fusilero","escopetero"]],allies:2,unlock:"remington870",brief:[[xe,"Una finca quemada en el Caquet\xE1. El informe oficial dice que fue la guerrilla."],[Lt,"Mi sargento... estos casquillos no son de fusiles de la guerrilla. Y hay hombres de gris vigilando."],[$t,"Halcones. Recojan todo lo que encuentren. Y nadie habla de esto por radio."]],choice:{who:Lt,text:"Un ni\xF1o del caser\xEDo dice que vio qui\xE9n quem\xF3 la finca.",opts:[{t:"Que hable tranquilo. Nadie lo va a tocar.",hum:6,fac:{Civiles:6},mod:"menos",note:"Proteg\xED al ni\xF1o testigo."},{t:"Que no hable. Es peligroso para \xE9l.",honor:3,mod:"municion",note:"Le ped\xED al ni\xF1o guardar silencio por su seguridad."}]},outro:[[xe,"Entre las cenizas: una foto de una muchacha subida a un cami\xF3n gris y una orden firmada \u201CCnel. Vargas\u201D."],[$t,"Esto no lo vio nadie. Gu\xE1rdelo. Si Vargas sabe que lo tenemos, estamos muertos."]]},GUV:{title:"El Convoy",obj:{type:"defender",t:120},e:["FrenteAmazonico",12,["fusilero","fusilero","ametrallador"]],allies:3,brief:[[$t,"Escoltamos un convoy de v\xEDveres por la trocha. El Frente del Comandante Ara\xF1a ronda la zona."],[Lt,"\xBFY por qu\xE9 el convoy lleva cajas selladas que dicen \u201Cmedicinas\u201D y pesan como plomo?"],[$t,"Porque no es asunto suyo, soldado. Todav\xEDa."]],choice:{who:$t,text:"Capturamos a un guerrillero joven, herido. Dice llamarse Marcos.",opts:[{t:"Ati\xE9ndanlo y entr\xE9guenlo a la justicia.",hum:8,honor:3,fac:{FrenteAmazonico:4},note:"Orden\xE9 atender al guerrillero herido."},{t:"Interr\xF3guenlo aqu\xED. Necesitamos saber d\xF3nde est\xE1 Ara\xF1a.",honor:2,hum:-3,mod:"aliado",note:"Interrogamos a Marcos en el terreno."},{t:"Que lo trate como \xE9l trata a los nuestros.",hum:-10,fac:{FrenteAmazonico:-8},mod:"granadas",note:"Ped\xED mano dura con el prisionero."}]},outro:[[xe,"Las cajas selladas no tienen medicinas: tienen fusiles nuevos. Destino: \u201CHalcones \u2014 Hacienda Monter\xEDa\u201D."],[$t,"El Ej\xE9rcito armando paramilitares... Que Dios nos ampare."]]},AMA:{title:"La Frontera de los Tres Pa\xEDses",obj:{type:"rescatar",n:3},e:["CartelDelNorte",9,["fusilero","sicario","escopetero"]],allies:2,civ:2,brief:[[ln,"Soldado. Los del Norte se llevaron a tres muchachos de mi comunidad para cargar su mercanc\xEDa."],[ln,"Ustedes casi nunca vienen. Hoy vinieron. Demuestren que sirven para algo."],[$t,"Los traemos de vuelta, Taita. Palabra de soldado."]],choice:{who:ln,text:"\xBFMe permite guiarlos? Conozco la trocha.",opts:[{t:"Ser\xE1 un honor, Taita.",hum:4,fac:{Civiles:6},mod:"menos",note:"Acept\xE9 que el Taita Uriel nos guiara."},{t:"Es muy peligroso para usted. Qu\xE9dese.",honor:2,mod:"botiquin",note:"Proteg\xED al Taita dej\xE1ndolo en la comunidad."}]},outro:[[ln,"Usted es distinto, muchacho. Un consejo: el que firma las \xF3rdenes en Bogot\xE1 no es el que se muere aqu\xED."]]},VAU:{title:"La Aldea",obj:{type:"rescatar",n:4},e:["Halcones",10,["fusilero","fusilero","escopetero","francotirador"]],allies:2,civ:3,brief:[[xe,"Una aldea ind\xEDgena del Vaup\xE9s sin se\xF1al desde hace tres d\xEDas."],[Lt,"Mi sargento, la orden del coronel dice \u201Cno intervenir\u201D. \xBFNo intervenir en qu\xE9?"],[$t,"En lo que sea que est\xE9n haciendo sus amigos de gris. Vamos a intervenir."]],choice:{who:$t,text:"Esto es desobedecer una orden directa. \xBFEst\xE1 conmigo?",opts:[{t:"Con usted, mi sargento. La gente primero.",hum:8,honor:2,fac:{Civiles:8,FuerzaNacional:-4},mod:"aliado",note:"Desobedec\xED a Vargas para salvar la aldea."},{t:"Cumplo \xF3rdenes, pero no voy a dejar morir a nadie.",honor:4,mod:"municion",note:"Segu\xED al sargento sin desafiar abiertamente al coronel."}]},outro:[[xe,"Un Halc\xF3n capturado confiesa: \u201CVargas nos paga. Llevamos a una muchacha de Caquet\xE1 a las dragas del Guain\xEDa. Es testigo de algo grande.\u201D"]]},GUA:{title:"Las Dragas de Mercurio",obj:{type:"sabotaje",n:3},e:["CartelDelNorte",11,["fusilero","sicario","ametrallador"]],allies:2,brief:[[$t,"Tres dragas ilegales del Cartel en el r\xEDo In\xEDrida. Envenenan el agua con mercurio."],[Lt,"Esos cerros parecen gigantes dormidos, mi sargento."],[$t,"Pues no los despierte. Cargas en las dragas y salimos."]],choice:{who:Lt,text:"Hay mineros esclavizados en las dragas.",opts:[{t:"Los sacamos primero.",hum:8,fac:{Civiles:6,CartelDelNorte:-4},mod:"alerta",note:"Liber\xE9 a los mineros antes de volar las dragas."},{t:"Les avisamos y que corran. No hay tiempo.",hum:-2,honor:3,mod:"menos",note:"Prioric\xE9 la misi\xF3n sobre los mineros."}]},outro:[[xe,"En una draga: el registro de \u201Ccarga especial \u2014 L. R\xEDos\u201D, trasladada al sur. Y un sobre con d\xF3lares a nombre de Vargas."],[$t,"Me trasladaron a Bogot\xE1, muchacho. Usted queda con una capitana nueva: Restrepo. Conf\xEDe en ella."]]},NAR:{title:"Escolta en el Volc\xE1n",obj:{type:"extraccion"},e:["CartelDelNorte",10,["fusilero","sicario","francotirador"]],e2:["Halcones",5,["fusilero"]],allies:1,brief:[[De,"Capitana Sof\xEDa Restrepo. Usted es el que encontr\xF3 la orden de Vargas. Bien: ahora es mi problema tambi\xE9n."],[De,"Hay una m\xE9dica de una ONG atrapada al otro lado del volc\xE1n. Tiene historias cl\xEDnicas de v\xEDctimas de los Halcones."],[De,"La sacamos viva. Esas historias son pruebas."]],choice:{who:De,text:"\xBFPor qu\xE9 le importa esto a un soldado raso?",opts:[{t:"Porque el uniforme no es para tapar cr\xEDmenes.",hum:4,honor:6,fac:{FuerzaNacional:6},mod:"botiquin",note:"Le dije a Restrepo que el uniforme no tapa cr\xEDmenes."},{t:"Porque si Vargas cae, yo quedo libre de sospecha.",honor:-2,mod:"municion",note:"Fui pragm\xE1tico con Restrepo."}]},outro:[[ei,"In\xE9s Caicedo. Gracias, soldado. Atend\xED a una muchacha llamada Luc\xEDa R\xEDos en Popay\xE1n. Estaba asustada: dec\xEDa haber visto a un senador en una finca quemada."]]},CAU:{title:"La Cl\xEDnica de Popay\xE1n",obj:{type:"defender",t:120},e:["Halcones",14,["fusilero","escopetero","ametrallador"]],allies:3,civ:3,unlock:"ak47",brief:[[ei,"Los Halcones vienen por mi cl\xEDnica. Quieren quemar los archivos de las v\xEDctimas."],[De,"Defendemos la cl\xEDnica. Sin permiso del coronel, claro."],[Lt,"Ya nos acostumbramos a desobedecer, mi capitana."]],choice:{who:ei,text:"Mis enfermeros quieren ayudar. \xBFLes damos armas?",opts:[{t:"No. Ustedes curan, nosotros peleamos.",hum:6,fac:{Civiles:6},mod:"botiquin",note:"Mantuve a los enfermeros fuera del combate."},{t:"Que se cubran detr\xE1s de nosotros y pasen munici\xF3n.",honor:3,mod:"municion",note:"Organic\xE9 a los enfermeros como apoyo."}]},outro:[[ei,"Los archivos est\xE1n a salvo. Luc\xEDa pas\xF3 por aqu\xED y la sacaron hacia Cali. Pag\xF3 su cuenta un tal Don Aurelio."],[De,"El Patr\xF3n. El dinero de Vargas viene de alg\xFAn lado."]]},VAC:{title:"Las Bodegas de Cali",obj:{type:"recuperar",n:3},e:["CartelDelNorte",13,["sicario","sicario","fusilero","escopetero"]],allies:1,civ:4,unlock:"mini_uzi",brief:[[De,"Allanamiento a tres bodegas del Cartel junto al r\xEDo Cali. Buscamos memorias USB de su contador."],[De,"Hay rumba en el barrio. Un tiro mal puesto y salimos en las noticias por las razones equivocadas."],[Lt,"Uy, mi capitana, \xBFy si despu\xE9s nos tomamos un champ\xFAs?"]],choice:{who:xe,text:"Un sicario adolescente tira el arma y llora: \u201CNo me mate, soldado\u201D.",opts:[{t:"Esposado y a Bienestar Familiar. Es un ni\xF1o.",hum:8,fac:{CartelDelNorte:-2},mod:"menos",note:"Entregu\xE9 al sicario menor de edad a Bienestar Familiar."},{t:"\xBFD\xF3nde est\xE1n las USB? Hable y le va mejor.",honor:3,mod:"municion",note:"Us\xE9 al muchacho como informante."}]},outro:[[xe,"Las USB muestran transferencias entre El Patr\xF3n, los Halcones, una cuenta de \u201CCnel. Vargas\u201D y otra de \u201CE. V\xE9lez\u201D."],[De,"El Senador V\xE9lez. El de los discursos de paz. Si esto sale mal, nos fusilan a los dos."]]},CHO:{title:"La Escuela del Atrato",obj:{type:"defender",t:150},e:["CartelDelNorte",15,["fusilero","sicario","escopetero"]],allies:2,civ:4,brief:[[Wn,"Soy la profe Yolanda. Ustedes son los primeros soldados que vienen a cuidar y no a requisar."],[Wn,"Hoy vienen en lancha a llevarse a mis muchachos \u201Ca trabajar\u201D. No se van."],[De,"No se va nadie, profe."]],choice:{who:Wn,text:"\xBFEscondo a los ni\xF1os en la iglesia o los dejo en el sal\xF3n?",opts:[{t:"A la iglesia, lejos del combate.",hum:8,fac:{Civiles:8},note:"Escond\xED a los ni\xF1os lejos del combate."},{t:"En el sal\xF3n, donde los podamos ver.",honor:2,hum:-3,mod:"aliado",note:"Mantuve a los ni\xF1os cerca de la l\xEDnea de defensa."}]},outro:[[Wn,"Ninguno se fue. Dios le pague, mijo. Unos lancheros hablan de un francotirador de los Halcones en la Tatacoa que cuid\xF3 a una muchacha de Caquet\xE1."]]},HUI:{title:"El B\xFAho",obj:{type:"jefe",boss:"\u201CEl B\xFAho\u201D"},e:["Halcones",10,["francotirador","fusilero","fusilero"]],allies:1,unlock:"dragunov",boss:{name:"El B\xFAho",type:"francotirador",hp:450},brief:[[De,"Un francotirador de los Halcones mat\xF3 a dos soldados nuestros. Vargas dijo que fue la guerrilla."],[Lt,"Mi capitana, en ese desierto hasta las piedras le apuntan a uno."],[De,"Atento a los destellos. Tome el Dragunov del primer francotirador que caiga."]],choice:{who:De,text:"\xBFVivo o muerto?",opts:[{t:"Vivo. Tiene que declarar contra Vargas.",hum:4,honor:6,fac:{FuerzaNacional:4},note:"Quise capturar al B\xFAho para que declarara."},{t:"Mat\xF3 a dos de los nuestros. Que caiga.",hum:-6,honor:2,mod:"municion",note:"Fui por la cabeza del B\xFAho."}]},outro:[[xe,"El B\xFAho, herido: \u201CVargas me paga... la muchacha est\xE1 con Salcedo... en el Tolima... El senador va a firmar la paz sobre las tumbas\u201D."]]},TOL:{title:"Sordos y Ciegos",obj:{type:"sabotaje",n:3},e:["Halcones",13,["fusilero","ametrallador","francotirador"]],allies:2,brief:[[De,"Los Halcones tienen tres antenas en la cordillera, conectadas con la oficina de inteligencia de Vargas."],[De,"Si las tumbamos, Vargas queda sordo y nosotros ganamos tiempo."],[Lt,"Me encanta cuando la capitana dice \u201Ctumbar\u201D."]],choice:{who:Lt,text:"Mi cabo... \xBFusted cree que nos van a meter presos por esto?",opts:[{t:"Si hacemos lo correcto, que nos juzguen.",honor:6,hum:2,fac:{FuerzaNacional:4},note:"Le dije a Pecas que lo correcto vale el riesgo."},{t:"No si nadie se entera. Cero fotos, cero radio.",honor:-2,mod:"menos",note:"Le ped\xED a Pecas sigilo absoluto."}]},outro:[[xe,"\xDAltima transmisi\xF3n interceptada: \u201CPaquete R\xEDos a Medell\xEDn. Lo recibe El Patr\xF3n\u201D."]]},QUI:{title:"La Trampa del Coronel",obj:{type:"extraccion"},e:["Halcones",12,["fusilero","fusilero","francotirador"]],allies:1,brief:[[wn,"(radio) Cabo, felicitaciones por su servicio. Lo espero en el valle de Cocora para condecorarlo."],[De,"(radio privada) Es una trampa. Ese valle est\xE1 lleno de Halcones con uniformes prestados."],[xe,"Palmas de cera entre la niebla. Hermosas. Y llenas de miras."]],choice:{who:De,text:"Vargas espera que usted llegue al puente. \xBFQu\xE9 hace?",opts:[{t:"Voy por el camino largo, sin pelear si puedo.",hum:4,mod:"menos",note:"Evit\xE9 la emboscada de Vargas por el camino largo."},{t:"Que vengan. Grabo todo con la c\xE1mara del casco.",honor:4,mod:"alerta",note:"Me dej\xE9 emboscar para grabar a los Halcones."}]},outro:[[De,"Si sigues vivo es porque Vargas tiene miedo. Desde hoy eres \u201Cdesertor\u201D en los papeles. Bienvenido a la clandestinidad, cabo."]]},RIS:{title:"Bajo el Viaducto",obj:{type:"eliminar"},e:["CartelDelNorte",14,["sicario","fusilero","escopetero","ametrallador"]],allies:1,civ:3,brief:[[De,"Una c\xE9lula del Cartel cobra vacunas bajo el viaducto de Pereira. Sus celulares conectan con El Patr\xF3n."],[De,"Sin uniforme y sin apoyo oficial. Solo nosotros."],[Lt,"Me fui con ustedes, mi capitana. Si me van a echar, que sea por algo bueno."]],choice:{who:Lt,text:"Los comerciantes ofrecen plata por limpiar el barrio.",opts:[{t:"No cobramos por hacer nuestro trabajo.",hum:4,honor:5,fac:{Civiles:8},note:"Rechac\xE9 el pago de los comerciantes."},{t:"Acepto. Estamos sin sueldo y sin apoyo.",honor:-6,fac:{Civiles:-4},mod:"municion",note:"Acept\xE9 el dinero de los comerciantes."}]},outro:[[Mi,"(celular) Soldadito... soy Aurelio. Usted me cae bien. Venga a Medell\xEDn, hablemos como gente decente."]]},CAL:{title:"Entre Nevados",obj:{type:"recuperar",n:4},e:["FrenteAmazonico",12,["fusilero","ametrallador","francotirador"]],allies:2,brief:[[De,"Un avi\xF3n con medicinas robadas a la ONG de In\xE9s cay\xF3 en el p\xE1ramo. El Frente Amaz\xF3nico ya va por las cajas."],[Zt,"(radio interceptada) Muchachos: cajas primero, soldados despu\xE9s."],[Lt,"Mi capitana, aqu\xED hace un fr\xEDo que ni las culebras."]],choice:{who:De,text:"Podemos negociar con el Frente: las medicinas son para todos.",opts:[{t:"Intentemos hablar antes de disparar.",hum:6,honor:2,fac:{FrenteAmazonico:6},mod:"menos",note:"Intent\xE9 negociar con el Frente las medicinas."},{t:"No se negocia con la guerrilla.",honor:4,fac:{FrenteAmazonico:-6,FuerzaNacional:4},mod:"municion",note:"Me negu\xE9 a negociar con el Frente."}]},outro:[[Zt,"(radio) Soldado... soy Ara\xF1a. Usted tiene algo de mi gente: un muchacho, Marcos. Y yo s\xE9 d\xF3nde est\xE1 la hermana del que usted busca. Hablemos en Medell\xEDn."]]},ANT:{title:"La Casa del Patr\xF3n",obj:{type:"jefe",boss:"los escoltas de El Patr\xF3n"},e:["CartelDelNorte",16,["sicario","sicario","fusilero","escopetero","ametrallador"]],civ:4,allies:0,boss:{name:"Jefe de escoltas \u201CTornillo\u201D",type:"escopetero",hp:520},brief:[[Mi,"Si\xE9ntese, soldado. \xBFAguardientico? Usted y yo queremos lo mismo: ver caer a Vargas."],[Mi,"Vargas me rob\xF3. Le doy todas las pruebas contra \xE9l... si usted olvida mi nombre en el informe."],[Mi,"La muchacha R\xEDos ya no est\xE1 aqu\xED. Salcedo se la llev\xF3 a C\xF3rdoba."]],choice:{who:Mi,text:"\xBFTrato hecho?",opts:[{t:"Acepto las pruebas. Y su nombre tambi\xE9n va al informe.",honor:8,hum:2,fac:{CartelDelNorte:-15},note:"Rechac\xE9 el trato de El Patr\xF3n."},{t:"Trato hecho, Don Aurelio.",honor:-10,fac:{CartelDelNorte:20,FuerzaNacional:-6},mod:"menos",note:"Acept\xE9 el trato de El Patr\xF3n."}]},outro:[[Mi,"Terco como todos los soldados honrados. Por eso los entierran j\xF3venes. Salga por la puerta de atr\xE1s... si puede."]]},COR:{title:"La Hacienda del Sin\xFA",obj:{type:"rescatar",n:4},e:["Halcones",15,["fusilero","escopetero","ametrallador","francotirador"]],allies:2,civ:2,brief:[[De,"La hacienda de Salcedo a orillas del Sin\xFA. Ah\xED llegaron los fusiles de aquel convoy."],[Lt,"Veo cuatro campesinos amarrados en el corral. A Luc\xEDa no la veo."],[De,"Los sacamos a todos y nos llevamos las pruebas."]],choice:{who:De,text:"Podr\xEDamos llamar a la Fiscal\xEDa y esperar. O entrar ya.",opts:[{t:"Llamemos a la Fiscal\xEDa y entramos con ellos al terminar.",honor:6,fac:{FuerzaNacional:6},mod:"alerta",note:"Llam\xE9 a la Fiscal\xEDa antes del asalto."},{t:"Entramos ya. Esa gente no aguanta otra noche.",hum:6,mod:"menos",note:"Entr\xE9 de inmediato para salvar a los campesinos."}]},outro:[[xe,"Un capataz liberado: \u201CLa muchacha la movieron a los Llanos, al Meta. Salcedo y un coronel se re\xFAnen junto al r\xEDo rojo\u201D."]]},MET:{title:"El R\xEDo de Cinco Colores",obj:{type:"eliminar"},e:["Halcones",15,["fusilero","fusilero","ametrallador","francotirador"]],allies:3,unlock:"m4a1",brief:[[De,"Vargas y Salcedo se re\xFAnen junto a Ca\xF1o Cristales. Fuerzas especiales leales a la Fiscal\xEDa nos apoyan."],[De,"Si los capturamos juntos, el caso queda sellado."],[Lt,"Qu\xE9 belleza de r\xEDo, mi cabo. L\xE1stima que hoy vamos a ensuciarlo."]],choice:{who:De,text:"Hay guardias de Vargas que son soldados enga\xF1ados. \xBFQu\xE9 hacemos con ellos?",opts:[{t:"Que se rindan. Son de los nuestros.",hum:6,honor:4,fac:{FuerzaNacional:10},mod:"aliado",note:"Ofrec\xED rendici\xF3n a los soldados enga\xF1ados por Vargas."},{t:"El que dispare contra nosotros es enemigo.",honor:2,mod:"municion",note:"Trat\xE9 a todos los guardias de Vargas como enemigos."}]},outro:[[De,"Vargas escap\xF3 otra vez. Pero tenemos el contrato: tierras de desplazados en Casanare y Arauca para una empresa de V\xE9lez."]]},CAS:{title:"Oro Negro",obj:{type:"sabotaje",n:3},e:["CartelDelNorte",15,["fusilero","sicario","ametrallador"]],allies:2,civ:2,brief:[[De,"El Cartel roba combustible del oleoducto para sus laboratorios. Tres v\xE1lvulas ilegales."],[Lt,"Huele a gasolina. Nadie fume, por favor, que quiero conocer el mar."],[De,"Ci\xE9rrelas sin incendiar el Llano."]],choice:{who:De,text:"Los trabajadores de las v\xE1lvulas son campesinos endeudados.",opts:[{t:"Avis\xE9mosles para que se vayan.",hum:6,fac:{Civiles:6},mod:"alerta",note:"Avis\xE9 a los trabajadores endeudados."},{t:"Los capturamos: pueden declarar.",honor:4,mod:"menos",note:"Captur\xE9 a los trabajadores como testigos."}]},outro:[[xe,"En la oficina del Cartel: un mapa con un punto en Arauca, en la frontera. \u201CEntrega R\xEDos\u201D."]]},ARA:{title:"La Frontera Caliente",obj:{type:"eliminar"},e:["CartelDelNorte",10,["sicario","fusilero","ametrallador"]],e2:["FrenteAmazonico",10,["fusilero","escopetero","ametrallador"]],allies:3,unlock:"m60",brief:[[xe,"En la frontera, el Cartel y el Frente Amaz\xF3nico se disputan un cargamento y una prisionera."],[Lt,"Se est\xE1n matando entre ellos, mi capitana."],[De,"Y cuando se cansen, entramos nosotros."]],choice:{who:De,text:"Ara\xF1a ofrece por radio una tregua de una hora para sacar a la prisionera.",opts:[{t:"Aceptamos. Primero la vida de la muchacha.",hum:6,fac:{FrenteAmazonico:8},mod:"menos",note:"Acept\xE9 una tregua con Ara\xF1a para salvar a la prisionera."},{t:"No hay treguas con la guerrilla.",honor:3,fac:{FrenteAmazonico:-6},note:"Rechac\xE9 la tregua de Ara\xF1a."}]},outro:[[xe,"La celda est\xE1 vac\xEDa. En la pared, rayado: \u201CL.R. \u2014 mar\u201D."],[Zt,"(radio) Se la llevaron a la costa, soldado. Esta vez no fui yo."]]},VID:{title:"La Avioneta del Senador",obj:{type:"recuperar",n:4},e:["Halcones",14,["fusilero","francotirador","ametrallador"]],allies:2,brief:[[De,"Una avioneta de V\xE9lez cay\xF3 en el Tuparro con documentos de la compra de tierras."],[De,"Los Halcones ya est\xE1n all\xE1. Cuatro cajas."],[ln,"(radio) Cuiden las piedras sagradas, muchachos."]],choice:{who:De,text:"Cuando las tengamos, \xBFa qui\xE9n se las damos?",opts:[{t:"A la Fiscal\xEDa y a la Comisi\xF3n de la Verdad.",hum:6,honor:4,fac:{Civiles:8},note:"Decid\xED que las pruebas ir\xEDan a la Fiscal\xEDa y a la Comisi\xF3n."},{t:"Al alto mando. Que el Ej\xE9rcito limpie su casa.",honor:4,fac:{FuerzaNacional:10},note:"Decid\xED entregar las pruebas al alto mando."}]},outro:[[xe,"Los papeles son claros: V\xE9lez financia a los Halcones para sabotear la paz y quedarse con millones de hect\xE1reas."]]},SUC:{title:"L\xEDderes Sociales",obj:{type:"rescatar",n:4},e:["Halcones",15,["fusilero","escopetero","ametrallador"]],allies:2,civ:3,brief:[[ei,"Los Halcones tienen a cuatro l\xEDderes sociales en una finca. Los van a desaparecer esta noche."],[De,"No esta noche."],[Lt,"Mi capitana, uno de ellos es el que denunci\xF3 a nuestro batall\xF3n por un falso positivo."]],choice:{who:Lt,text:"\xBFLo sacamos igual?",opts:[{t:"Claro que s\xED. Y lo protegemos para que declare.",hum:8,honor:6,fac:{Civiles:8,FuerzaNacional:-4},note:"Rescat\xE9 tambi\xE9n al l\xEDder que denunci\xF3 al batall\xF3n."},{t:"Lo sacamos, pero que no hable del batall\xF3n.",honor:-4,fac:{FuerzaNacional:4},mod:"menos",note:"Le ped\xED al l\xEDder callar lo del batall\xF3n."}]},outro:[[xe,"El l\xEDder te da la mano: \u201CUsted no es como los otros\u201D. Y agrega: \u201CA la muchacha la embarcaron en Cartagena\u201D."]]},BOL:{title:"El Puerto",obj:{type:"recuperar",n:3},e:["CartelDelNorte",16,["sicario","fusilero","escopetero","ametrallador"]],allies:1,civ:4,unlock:"rpg7",brief:[[De,"Manifiestos de carga del Cartel en tres oficinas del puerto. Ah\xED est\xE1 el lavado de dinero."],[xe,"Murallas color miel, balcones de colores y buganvilias. Y contenedores llenos de lo que no se ve."],[Mi,"(llamada) Soldadito, en Cartagena no lo puedo proteger. Aqu\xED mandan los de V\xE9lez."]],choice:{who:Mi,text:"Le cambio un lanzacohetes por no tocar mi contenedor.",opts:[{t:"Su contenedor tambi\xE9n va al informe.",honor:6,fac:{CartelDelNorte:-10,Civiles:4},note:"Rechac\xE9 el soborno de El Patr\xF3n en Cartagena."},{t:"Trato hecho.",honor:-6,fac:{CartelDelNorte:10},mod:"municion",note:"Hice un trato con El Patr\xF3n en Cartagena."}]},outro:[[xe,"Los manifiestos muestran un yate, \u201CEsperanza\u201D, rumbo a San Andr\xE9s. Pasajera: Luc\xEDa R\xEDos."]]},ATL:{title:"Carnaval de P\xF3lvora",obj:{type:"eliminar"},e:["Halcones",14,["sicario","fusilero","escopetero"]],allies:2,civ:8,brief:[[De,"Un comando de Halcones disfrazado en el Carnaval quiere matar a un fiscal que investiga a V\xE9lez."],[Lt,"\xA1Marimondas, mi capitana! Si salgo vivo me disfrazo de marimonda."],[De,"Cuidado: miles de civiles. Cada bala cuenta."]],choice:{who:De,text:"\xBFEvacuamos la calle o seguimos encubiertos?",opts:[{t:"Evacuar. Las vidas primero.",hum:8,fac:{Civiles:6},mod:"alerta",note:"Orden\xE9 evacuar el Carnaval."},{t:"Encubiertos. Si nos ven, el fiscal muere.",honor:3,mod:"menos",note:"Pele\xE9 encubierto entre la multitud."}]},outro:[[xe,"El fiscal sobrevive y entrega una pista: V\xE9lez guarda testigos en una casa de la Sierra Nevada."]]},MAG:{title:"La Sierra Nevada",obj:{type:"rescatar",n:3},e:["Halcones",15,["fusilero","francotirador","ametrallador","escopetero"]],allies:1,civ:2,brief:[[xe,"Terrazas de piedra, r\xEDos fr\xEDos y bosque de niebla. El coraz\xF3n del mundo, dicen sus pueblos."],[xe,"Un mamo te detiene: \u201CAqu\xED no se derrama sangre sin pagar el precio\u201D."],[De,"Venimos por tres testigos, abuelo. Nada m\xE1s."]],choice:{who:xe,text:"El mamo pide dejar las armas pesadas fuera de la tierra sagrada.",opts:[{t:"Respetamos su tierra.",hum:6,fac:{Civiles:8},mod:"menos",note:"Respet\xE9 la tierra sagrada de la Sierra."},{t:"Lo siento, abuelo. No podemos.",honor:2,fac:{Civiles:-6},mod:"municion",note:"Entr\xE9 armado a la tierra sagrada."}]},outro:[[xe,"Un testigo es el piloto del yate: \u201CLa muchacha no fue a San Andr\xE9s: fue un se\xF1uelo. Pero en la isla est\xE1 el libro contable de V\xE9lez\u201D."]]},CES:{title:"Tierra de Acordeones",obj:{type:"sabotaje",n:3},e:["Halcones",16,["fusilero","ametrallador","escopetero","francotirador"]],allies:2,civ:3,brief:[[Lt,"\xA1Festival vallenato, mi cabo! Hasta la guerra se detiene por un acorde\xF3n."],[De,"Los Halcones no. Tres camiones con armas para el golpe en Bogot\xE1."],[Lt,"Pues esos camiones no llegan a Bogot\xE1."]],choice:{who:Lt,text:"Mi cabo, cuando esto acabe, \xBFme acompa\xF1a a ver a mi mam\xE1 en Boyac\xE1?",opts:[{t:"Hecho, Pecas. Le llevo almoj\xE1banas.",hum:6,mod:"aliado",note:"Le promet\xED a Pecas visitar a su mam\xE1."},{t:"Conc\xE9ntrese. Primero sobrevivir.",honor:4,mod:"municion",note:"Le ped\xED a Pecas concentrarse."}]},outro:[[xe,"Los camiones arden. Pecas toca un acorde\xF3n abandonado, desafinado, y por un momento todos se r\xEDen."]]},LAG:{title:"El Viento de la Guajira",obj:{type:"extraccion"},e:["CartelDelNorte",17,["sicario","fusilero","ametrallador","francotirador"]],allies:1,civ:2,brief:[[xe,"Dunas, molinos de viento y el mar m\xE1s azul que has visto. Tierra wayuu."],[De,"Una lancha de la Armada nos espera en el Cabo de la Vela para ir a San Andr\xE9s."],[xe,"Una tejedora wayuu: \u201CEl viento ve todo, alijuna. Cu\xEDdate de \xE9l\u201D."]],choice:{who:xe,text:"La tejedora ofrece un camino escondido si compartes tu agua.",opts:[{t:"Le doy mi agua. Gracias, se\xF1ora.",hum:6,fac:{Civiles:6},mod:"menos",note:"Compart\xED mi agua con una tejedora wayuu."},{t:"Necesito el agua. Vamos por la trocha.",honor:2,mod:"municion",note:"Segu\xED por el desierto sin ayuda."}]},outro:[[xe,"La lancha arranca hacia el norte. Atr\xE1s, el Pil\xF3n de Az\xFAcar se ti\xF1e de naranja."]]},SAP:{title:"El Mar de Siete Colores",obj:{type:"jefe",boss:"el contador \u201CGringo\u201D Lemaitre"},e:["CartelDelNorte",14,["sicario","sicario","fusilero","escopetero"]],allies:1,civ:4,boss:{name:"Contador \u201CGringo\u201D Lemaitre",type:"ametrallador",hp:600},brief:[[xe,"Agua de siete azules, m\xFAsica kriol y un yate de lujo en el muelle."],[De,"El contador de V\xE9lez guarda el libro contable en su villa. Sabe d\xF3nde est\xE1 Luc\xEDa."],[Lt,"Mi capitana, \xBFse puede ser soldado y turista al mismo tiempo?"]],choice:{who:xe,text:"El contador ofrece una fortuna en d\xF3lares por tu silencio.",opts:[{t:"Gu\xE1rdese su plata.",honor:6,hum:2,fac:{CartelDelNorte:-8},note:"Rechac\xE9 el soborno del contador."},{t:"Acepto la plata... y el libro tambi\xE9n.",honor:-10,fac:{CartelDelNorte:12},mod:"municion",note:"Acept\xE9 el soborno del contador."}]},outro:[[xe,"El libro tiene todo. Y una nota: \u201CTestigo L. R\xEDos \u2014 base Guatavita. Eliminar tras la firma\u201D."]]},NSA:{title:"El Puente de la Frontera",obj:{type:"eliminar"},e:["Halcones",18,["fusilero","escopetero","ametrallador","francotirador","sicario"]],allies:3,civ:4,brief:[[$t,"\xA1Muchacho! Volv\xED. Me sacaron de Bogot\xE1 por hacer preguntas. Los Halcones se reagrupan en C\xFAcuta."],[De,"Sargento Ortega, bienvenido a la unidad de los \u201Cdesertores\u201D."],[$t,"Es un honor desertar con gente decente."]],choice:{who:$t,text:"Algunos soldados del batall\xF3n de Vargas quieren pasarse a nuestro lado.",opts:[{t:"Que vengan. Necesitamos a cada soldado honesto.",honor:4,fac:{FuerzaNacional:8},mod:"aliado",note:"Acept\xE9 a los soldados que dejaron a Vargas."},{t:"No conf\xEDo. Pueden ser esp\xEDas.",honor:2,mod:"municion",note:"Rechac\xE9 a los soldados de Vargas por desconfianza."}]},outro:[[$t,"Ma\xF1ana, Santander. El ca\xF1\xF3n es el \xFAnico camino que Vargas no vigila."]]},SAN:{title:"El Ca\xF1\xF3n del Chicamocha",obj:{type:"extraccion"},e:["Halcones",17,["fusilero","francotirador","ametrallador"]],e2:["FrenteAmazonico",6,["fusilero"]],allies:2,brief:[[xe,"Kil\xF3metros de roca dorada cayendo hacia el r\xEDo. Un error y no hay regreso."],[wn,"(radio) Cabo, entr\xE9gueme el libro y le devuelvo su carrera."],[De,"(radio) No le crea. Vargas ya no tiene nada que perder."]],choice:{who:wn,text:"\xBFQu\xE9 me responde, soldado?",opts:[{t:"Le respondo en el juicio, mi coronel.",honor:6,fac:{FuerzaNacional:4},mod:"alerta",note:"Desafi\xE9 a Vargas por radio."},{t:"(silencio de radio y avanzar)",honor:1,mod:"menos",note:"Ignor\xE9 a Vargas y avanc\xE9 en silencio."}]},outro:[[De,"Vargas se atrincher\xF3 en el Puente de Boyac\xE1. Quiere cerrarnos el paso a Bogot\xE1."]]},BOY:{title:"El Puente de Boyac\xE1",obj:{type:"jefe",boss:"el Coronel Vargas"},e:["Halcones",16,["fusilero","ametrallador","francotirador","escopetero"]],allies:3,boss:{name:"Coronel Vargas",type:"fusilero",hp:650,char:"coronel_vargas"},brief:[[xe,"Niebla sobre el p\xE1ramo y un puente de piedra donde se gan\xF3 la independencia."],[wn,"Aqu\xED naci\xF3 la patria, cabo. Y aqu\xED se muere su carrera."],[$t,"No, mi coronel. Aqu\xED se acaba la suya."]],choice:{who:De,text:"Si capturamos a Vargas vivo, declara contra V\xE9lez.",opts:[{t:"Vivo. Que lo juzgue un tribunal.",hum:6,honor:6,fac:{FuerzaNacional:10},note:"Decid\xED entregar a Vargas a la justicia."},{t:"Vargas mand\xF3 a matar soldados. Se acaba hoy.",hum:-6,fac:{FuerzaNacional:-4},mod:"municion",note:"Fui a matar a Vargas."}]},outro:[[wn,"(herido) V\xE9lez... me va a matar igual... La muchacha est\xE1 en Guatavita... con Salcedo. Corran."]]},CUN:{title:"La Laguna Sagrada",obj:{type:"rescatar",n:1},e:["Halcones",18,["fusilero","escopetero","ametrallador","francotirador"]],allies:2,rescueLucia:!0,boss:{name:"Buitre Salcedo",type:"escopetero",hp:700,char:"buitre_salcedo"},brief:[[xe,"La laguna de Guatavita, redonda como un espejo negro bajo la lluvia."],[Cp,"(meg\xE1fono) \xA1Soldadito! La testigo est\xE1 aqu\xED. Venga por ella."],[Lt,"Mi cabo... vamos juntos. Como siempre."]],choice:{who:Lt,text:"Si algo sale mal, \xBFa qui\xE9n salvo primero, a la muchacha o a usted?",opts:[{t:"A Luc\xEDa. Ella es la verdad de todo esto.",hum:6,honor:4,mod:"aliado",note:"Le ped\xED a Pecas salvar primero a Luc\xEDa."},{t:"Nadie se queda atr\xE1s.",honor:6,mod:"botiquin",note:"Promet\xED que nadie se quedaba atr\xE1s."}]},outro:[[Pp,"\xBFUsted es el soldado que me buscaba? Yo vi al Senador en la finca, dando la orden de quemar todo."],[hi,"Ya pas\xF3, Luc\xEDa. Ahora lo va a saber todo el pa\xEDs."]]},DC:{title:"La Capital Gris",obj:{type:"jefe",boss:"la guardia del Senador V\xE9lez"},e:["Halcones",20,["fusilero","escopetero","ametrallador","francotirador","sicario"]],allies:3,civ:5,heli:!0,final:!0,boss:{name:"Senador V\xE9lez (guardia blindada)",type:"ametrallador",hp:900,char:"senador_velez"},brief:[[xe,"Bogot\xE1. Lluvia fr\xEDa y la mesa de paz instalada en el centro."],[De,"Tenemos el libro, los documentos, a Luc\xEDa y a Vargas detenido."],[Rp,"(televisi\xF3n) \u201CColombia merece paz. Y yo la voy a firmar.\u201D"],[$t,"Su guardia privada y un helic\xF3ptero de los Halcones cubren el edificio."]],choice:{who:xe,text:"Antes de entrar, todos te miran: Ortega, Restrepo, Pecas, Luc\xEDa. Tu celular suena: es El Patr\xF3n.",opts:[{t:"Llevar a Luc\xEDa y las pruebas a la mesa de paz, ante el pa\xEDs.",hum:15,honor:10,fac:{Civiles:15},final:"sold_verdad",note:"Eleg\xED llevar la verdad a la mesa de paz."},{t:"Entregar todo al alto mando y a la Fiscal\xEDa, sin c\xE1maras.",honor:12,fac:{FuerzaNacional:25},final:"sold_uniforme",note:"Eleg\xED la justicia institucional."},{t:"V\xE9lez mand\xF3 a matar a mis compa\xF1eros. Justicia propia.",hum:-12,honor:-4,final:"sold_venganza",note:"Eleg\xED la venganza."},{t:"Contestar a El Patr\xF3n: el libro vale una fortuna.",honor:-15,fac:{CartelDelNorte:30},final:"sold_precio",note:"Eleg\xED venderme a El Patr\xF3n."}]},outro:[[xe,"El helic\xF3ptero cae envuelto en humo sobre los cerros. V\xE9lez, rodeado, ya no tiene a d\xF3nde huir."]]}},Uu={sold_verdad:{name:"La Verdad del Uniforme",tone:"Esperanzador",color:"#e0b52c",test:n=>n.hum>=60&&n.honor>=50,text:["Luc\xEDa declara frente a las c\xE1maras. Detr\xE1s de ella, un soldado de uniforme sostiene el libro contable. V\xE9lez sale esposado entre la lluvia.","Te dan de baja por insubordinaci\xF3n. Una semana despu\xE9s, la Comisi\xF3n de la Verdad te pide declarar. Cientos de soldados te escriben: \u201CGracias por recordarnos para qu\xE9 juramos\u201D.","Pecas visita a su mam\xE1 en Boyac\xE1, con almoj\xE1banas. El Sargento Ortega por fin recibe su ascenso, ya retirado.","T\xFA vuelves al Caquet\xE1, a la finca de Luc\xEDa, a ayudar a sembrar. Ya no llevas fusil. Sigues siendo soldado."]},sold_uniforme:{name:"El Uniforme Limpio",tone:"Institucional, agridulce",color:"#3d6fb0",test:n=>n.fac.FuerzaNacional>=65&&n.honor>=45,text:["Entregas todo al alto mando. V\xE9lez cae en un juicio a puerta cerrada; la mitad de la verdad nunca se publica.","La Capitana Restrepo es ascendida a coronel y te nombra su segundo. El batall\xF3n de Vargas se disuelve en silencio.","Hay orden. Tambi\xE9n hay archivos clasificados por cincuenta a\xF1os. Luc\xEDa vive protegida, lejos, con otro nombre.","Cada noviembre recibes una carta sin remitente: \u201CGracias, soldado. Pero el pa\xEDs merec\xEDa saberlo todo\u201D."]},sold_venganza:{name:"Fuego Amigo",tone:"Tr\xE1gico",color:"#a83a3a",test:n=>n.hum<55,text:["V\xE9lez cae en las escalinatas del Capitolio, frente a las c\xE1maras. El pa\xEDs entero lo ve. La mesa de paz se rompe esa misma noche.","Te juzga un consejo de guerra. Restrepo declara a tu favor; no alcanza.","Desde la c\xE1rcel ves en la televisi\xF3n c\xF3mo los Halcones cambian de nombre y vuelven a los Llanos.","Pecas te visita cada mes. Nunca te reprocha nada. Eso es lo que m\xE1s duele."]},sold_precio:{name:"El Precio",tone:"Oscuro, corrupto",color:"#c43b3b",test:n=>n.fac.CartelDelNorte>=50&&n.honor<45,text:["Con el libro en tus manos, V\xE9lez se arrodilla. Y El Patr\xF3n sonr\xEDe: ahora el Senador trabaja para ustedes.","Te ascienden r\xE1pido: alguien paga cada ascenso. Tienes escoltas, fincas y amigos que no te miran a los ojos.","Restrepo te arresta cinco a\xF1os despu\xE9s. Ortega se niega a saludarte en el juicio.","En la celda, recuerdas al muchacho que se enlist\xF3 para proteger a la gente. No sabes en qu\xE9 momento lo perdiste."]},sold_ceniza:{name:"Soldado Desconocido",tone:"Nihilista",color:"#888888",test:()=>!0,text:["Nadie te cree. El Ej\xE9rcito te llama desertor; el Cartel te pone precio; los Halcones te buscan.","Las pruebas desaparecen en un incendio de un archivo. V\xE9lez da otro discurso sobre la paz.","Te encuentran en una trocha del Caquet\xE1, cerca de la finca donde empez\xF3 todo.","Luc\xEDa sobrevive y cuenta la historia. En su historia eres el soldado que la busc\xF3 cuando nadie m\xE1s lo hizo."]}};function Dp(n="guerrillero"){return n!=="soldado"?cn:cn.map(e=>{let t=Gy[e.id];if(!t)return e;let i={...e,...t};return"e2"in t||delete i.e2,"boss"in t||delete i.boss,"heli"in t||delete i.heli,"rescueLucia"in t||delete i.rescueLucia,"unlock"in t||delete i.unlock,"tutorial"in t||delete i.tutorial,"final"in t||delete i.final,t.civ===void 0&&(i.civ=e.civ),i})}function bc(n){return n==="soldado"?Uu:Nu}var Np=["sold_verdad","sold_uniforme","sold_venganza","sold_precio","sold_ceniza"];var Fp="tierra_en_llamas_v1",Ou=n=>Math.max(0,Math.min(100,n)),Mc=class{constructor(){this.reset(),this.settings={sens:1,vol:.8,music:.5,infAmmo:!0,quality:/Android|iPhone|iPad|Mobi/i.test(navigator.userAgent)?0:1,invertY:!1},this.load()}reset(e=!0,t="guerrillero"){let i=this.settings;Object.assign(this,{started:!1,role:t,name:"Ceniza",look:{skin:9263675,hair:1709072,hat:"panoleta",hatColor:8003359},difficulty:1,honor:50,hum:50,fac:{...Ia[t]?.startFactions||Iu},completed:{},journal:[],choices:{},endings:[],opsDone:{}}),e&&i&&(this.settings=i)}load(){try{let e=localStorage.getItem(Fp);if(!e)return;let t=JSON.parse(e);Object.assign(this,t),this.settings={...this.settings,...t.settings||{}},this.fac={...Iu,...t.fac||{}},this.opsDone=t.opsDone||{},this.role=t.role||"guerrillero"}catch{}}persist(){try{let{started:e,role:t,name:i,look:s,difficulty:a,honor:r,hum:o,fac:l,completed:c,journal:h,choices:u,endings:d,settings:f,opsDone:p}=this;localStorage.setItem(Fp,JSON.stringify({started:e,role:t,name:i,look:s,difficulty:a,honor:r,hum:o,fac:l,completed:c,journal:h,choices:u,endings:d,settings:f,opsDone:p}))}catch{}}applyKarma(e={}){if(e.honor&&(this.honor=Ou(this.honor+e.honor)),e.hum&&(this.hum=Ou(this.hum+e.hum)),e.fac)for(let[t,i]of Object.entries(e.fac))this.fac[t]=Ou((this.fac[t]??0)+i)}get levels(){return Dp(this.role)}unlockedWeapons(){let e=[...Ia[this.role]?.startWeapons||Ap];for(let t of this.levels)t.unlock&&this.completed[t.id]&&!e.includes(t.unlock)&&e.push(t.unlock);return e.sort((t,i)=>Bt[t].slot-Bt[i].slot)}levelIndexAvailable(e){return e===0||!!this.completed[cn[e-1].id]}nextLevelIndex(){let e=cn.findIndex(t=>!this.completed[t.id]);return e<0?cn.length-1:e}get settingsInf(){return this.settings.infAmmo!==!1}get progress(){return Object.keys(this.completed).length}};var Sc=class{constructor(e){this.canvas=e,this.keys=new Set,this.pressed=new Set,this.move={x:0,y:0},this.lookDX=0,this.lookDY=0,this.fire=!1,this.aim=!1,this.interact=!1,this.sprint=!1,this.aimToggle=!1,this.enabled=!1,this.sens=1,this.invertY=!1,this.isTouch="ontouchstart"in window||navigator.maxTouchPoints>0,this.usingTouch=!1,this._bindKeyboard(),this._bindMouse(),this.touchUI=document.getElementById("touch"),this._bindTouch()}consume(e){return this.pressed.has(e)?(this.pressed.delete(e),!0):!1}takeLook(){let e=[this.lookDX,this.lookDY];return this.lookDX=this.lookDY=0,e}reset(){this.keys.clear(),this.pressed.clear(),this.fire=this.aim=this.interact=this.sprint=!1,this.aimToggle=!1,this.move.x=this.move.y=0,this.lookDX=this.lookDY=0}_bindKeyboard(){let e={KeyR:"reload",Space:"jump",KeyC:"crouch",ControlLeft:"crouch",KeyG:"grenade",KeyQ:"next",KeyH:"medkit",Escape:"pause",KeyP:"pause",KeyM:"map",Tab:"map",KeyV:"shoulder",KeyF:"melee",KeyB:"firemode"};window.addEventListener("keydown",t=>{t.target&&(t.target.tagName==="INPUT"||t.target.tagName==="TEXTAREA")||(this.usingTouch=!1,this.keys.has(t.code)||(e[t.code]&&this.pressed.add(e[t.code]),/^Digit[0-9]$/.test(t.code)&&this.pressed.add("slot"+(t.code==="Digit0"?10:+t.code.slice(5))),t.code==="Enter"&&this.pressed.add("enter")),this.keys.add(t.code),t.code==="KeyE"&&(this.interact=!0),["Tab","Space","ArrowUp","ArrowDown"].includes(t.code)&&this.enabled&&t.preventDefault(),this._kbMove())}),window.addEventListener("keyup",t=>{this.keys.delete(t.code),t.code==="KeyE"&&(this.interact=!1),this._kbMove()}),window.addEventListener("blur",()=>{this.keys.clear(),this.fire=!1,this.interact=!1,this._kbMove()})}_kbMove(){if(this.usingTouch)return;let e=this.keys;this.move.x=(e.has("KeyD")||e.has("ArrowRight")?1:0)-(e.has("KeyA")||e.has("ArrowLeft")?1:0),this.move.y=(e.has("KeyW")||e.has("ArrowUp")?1:0)-(e.has("KeyS")||e.has("ArrowDown")?1:0),this.sprint=e.has("ShiftLeft")||e.has("ShiftRight")}_bindMouse(){let e=this.canvas;e.addEventListener("mousedown",t=>{if(this.enabled){if(this.usingTouch=!1,document.pointerLockElement!==e){try{let i=e.requestPointerLock();i&&i.catch&&i.catch(()=>{})}catch{}return}t.button===0&&(this.fire=!0),t.button===2&&(this.aim=!0)}}),window.addEventListener("mouseup",t=>{t.button===0&&(this.fire=!1),t.button===2&&(this.aim=!1)}),e.addEventListener("contextmenu",t=>t.preventDefault()),window.addEventListener("mousemove",t=>{!this.enabled||document.pointerLockElement!==e||(this.lookDX+=t.movementX*.0022*this.sens,this.lookDY+=t.movementY*.0022*this.sens*(this.invertY?-1:1))}),e.addEventListener("wheel",t=>{this.enabled&&this.pressed.add(t.deltaY>0?"next":"prev")},{passive:!0}),document.addEventListener("pointerlockchange",()=>{document.pointerLockElement!==e&&this.enabled&&!this.usingTouch&&!this.isTouch&&this.pressed.add("lockLost")})}exitPointer(){document.pointerLockElement&&document.exitPointerLock()}_bindTouch(){let e=this.touchUI;if(!e)return;let t=e.querySelector("#joy"),i=e.querySelector("#joyKnob"),s=e.querySelector("#lookZone"),a=null,r=0,o=0,l=null,c=0,h=0,u=55,d=(_,g)=>{let m=_-r,b=g-o,T=Math.hypot(m,b);T>u&&(m=m/T*u,b=b/T*u),i.style.transform=`translate(${m}px, ${b}px)`,this.move.x=m/u,this.move.y=-b/u,this.sprint=T>u*1.25};t.addEventListener("touchstart",_=>{_.preventDefault(),this.usingTouch=!0;let g=_.changedTouches[0];a=g.identifier;let m=t.getBoundingClientRect();r=m.left+m.width/2,o=m.top+m.height/2,d(g.clientX,g.clientY)},{passive:!1});let f=_=>{l=_.identifier,c=_.clientX,h=_.clientY};s.addEventListener("touchstart",_=>{_.preventDefault(),this.usingTouch=!0,f(_.changedTouches[0])},{passive:!1}),window.addEventListener("touchmove",_=>{for(let g of _.changedTouches)if(g.identifier===a)d(g.clientX,g.clientY);else if(g.identifier===l||this._btnLook.has(g.identifier)){let m=this._btnLook.get(g.identifier)||{x:c,y:h},b=g.clientX-m.x,T=g.clientY-m.y,M=.0052*this.sens*(this.aim||this.aimToggle?.55:1);this.lookDX+=b*M,this.lookDY+=T*M*(this.invertY?-1:1),g.identifier===l?(c=g.clientX,h=g.clientY):this._btnLook.set(g.identifier,{x:g.clientX,y:g.clientY})}this.enabled&&_.cancelable&&_.preventDefault()},{passive:!1});let p=_=>{for(let g of _.changedTouches)g.identifier===a&&(a=null,i.style.transform="",this.move.x=this.move.y=0,this.sprint=!1),g.identifier===l&&(l=null),this._btnLook.delete(g.identifier)};window.addEventListener("touchend",p),window.addEventListener("touchcancel",p),this._btnLook=new Map,e.querySelectorAll("[data-btn]").forEach(_=>{let g=_.dataset.btn;_.addEventListener("touchstart",b=>{b.preventDefault(),b.stopPropagation(),this.usingTouch=!0,_.classList.add("on");let T=b.changedTouches[0];g==="fire"?(this.fire=!0,this._btnLook.set(T.identifier,{x:T.clientX,y:T.clientY})):g==="aim"?this.aimToggle=!this.aimToggle:g==="interact"?this.interact=!0:this.pressed.add(g)},{passive:!1});let m=b=>{_.classList.remove("on"),g==="fire"&&(this.fire=!1),g==="interact"&&(this.interact=!1);for(let T of b.changedTouches)this._btnLook.delete(T.identifier)};_.addEventListener("touchend",m),_.addEventListener("touchcancel",m)})}showTouch(e){this.touchUI&&(this.touchUI.style.display=e&&this.isTouch?"block":"none"),document.body.classList.toggle("touch",this.isTouch)}};function Op(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),a={},r={},o=n[0].morphTargetsRelative,l=new Ft;l.morphTargetsRelative=o;let c=0;for(let h=0;h<n.length;++h){let u=n[h],d=0,f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.attributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,u=[];for(let d=0;d<n.length;++d){let f=n[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=n[d].attributes.position.count}l.setIndex(u)}for(let h in a){let u=Up(a[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in r){let u=r[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let _=0;_<r[h].length;++_)f.push(r[h][_][d]);let p=Up(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Up(n){let e,t,i,s=-1,a=0;for(let c=0;c<n.length;++c){let h=n[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?Ai:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=h.count*t}let r=new e(a),o=new Nt(r,t,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<t;p++){let _=h.getComponent(d,p);o.setComponent(d+u,p,_)}}else r.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}var Wy=new Float64Array(1),rM=new Int32Array(Wy.buffer);var Is=n=>"#"+(n>>>0).toString(16).padStart(6,"0").slice(-6),ct=(()=>{let n=12345;return()=>{n|=0,n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}})();var An={liso(n,e,t,i,s,a){n.fillStyle=Is(a),n.fillRect(e,t,i,s),Ii(n,e,t,i,s,.07),jr(n,e,t,i,s)},pixelado(n,e,t,i,s){let a=["#5b6b45","#7a7a52","#3e4a30","#2a2c22","#8a845e"];n.fillStyle=a[0],n.fillRect(e,t,i,s);let r=Math.max(3,Math.round(i/32));for(let o=0;o<3;o++)for(let l=0;l<i*s/(r*r)*.45;l++){let c=e+Math.floor(ct()*i/r)*r,h=t+Math.floor(ct()*s/r)*r;n.fillStyle=a[1+Math.floor(ct()*4)];let u=r*(1+Math.floor(ct()*3)),d=r*(1+Math.floor(ct()*2));n.fillRect(c,h,Math.min(u,e+i-c),Math.min(d,t+s-h))}jr(n,e,t,i,s)},selva(n,e,t,i,s){n.fillStyle="#56603a",n.fillRect(e,t,i,s),n.save(),n.beginPath(),n.rect(e,t,i,s),n.clip();for(let[a,r,o]of[["#6e6a40",14,.16],["#3a3a24",12,.12],["#2a2418",10,.08],["#7a8a50",6,.1]]){n.fillStyle=a;for(let l=0;l<r;l++)qy(n,e+ct()*i,t+ct()*s,i*o*(.6+ct()),s*o*(.4+ct()*.7))}n.restore(),jr(n,e,t,i,s)},gris(n,e,t,i,s){n.fillStyle="#6c6c68",n.fillRect(e,t,i,s),n.save(),n.beginPath(),n.rect(e,t,i,s),n.clip();for(let[a,r]of[["#4a4a48",16],["#8a8a84",12],["#2c2c2c",10]]){n.fillStyle=a;for(let o=0;o<r;o++){let l=e+ct()*i,c=t+ct()*s;n.save(),n.translate(l,c),n.rotate(ct()*3),n.fillRect(-i*.12,-s*.03,i*(.1+ct()*.2),s*(.04+ct()*.05)),n.restore()}}n.restore(),jr(n,e,t,i,s)},policia(n,e,t,i,s){n.fillStyle="#3e5a3c",n.fillRect(e,t,i,s),Ii(n,e,t,i,s,.06),jr(n,e,t,i,s),n.fillStyle="rgba(0,0,0,.25)",n.fillRect(e+i*.48,t,i*.04,s)},chaleco(n,e,t,i,s){n.fillStyle="#c8e030",n.fillRect(e,t,i,s),Ii(n,e,t,i,s,.05),n.fillStyle="#d8d8d8",n.fillRect(e,t+s*.55,i,s*.08),n.fillRect(e,t+s*.72,i,s*.08),n.fillStyle="#1a3a1a",n.font=`bold ${Math.round(s*.16)}px sans-serif`,n.textAlign="center",n.fillText("POLIC\xCDA",e+i*.25,t+s*.4),n.fillText("POLIC\xCDA",e+i*.75,t+s*.4)},tactico(n,e,t,i,s){An.pixelado(n,e,t,i,s),n.fillStyle="rgba(30,30,20,.55)";for(let a=0;a<4;a++)n.fillRect(e+i*(.08+a*.23),t+s*.55,i*.18,s*.3);n.fillStyle="#f0d020",n.fillRect(e+i*.6,t+s*.08,i*.12,s*.05),n.fillStyle="#2050c0",n.fillRect(e+i*.6,t+s*.13,i*.12,s*.025),n.fillStyle="#d02020",n.fillRect(e+i*.6,t+s*.155,i*.12,s*.025)},jean(n,e,t,i,s,a){n.fillStyle=Is(a||2767450),n.fillRect(e,t,i,s),Ii(n,e,t,i,s,.12),n.strokeStyle="rgba(255,255,255,.06)";for(let r=0;r<i;r+=2)n.beginPath(),n.moveTo(e+r,t),n.lineTo(e+r+s*.3,t+s),n.stroke()},rayas(n,e,t,i,s,a){n.fillStyle=Is(a),n.fillRect(e,t,i,s),n.fillStyle="rgba(255,255,255,.35)";for(let r=0;r<s;r+=s/10)n.fillRect(e,t+r,i,s/30);Ii(n,e,t,i,s,.05)},cuadros(n,e,t,i,s,a){n.fillStyle=Is(a),n.fillRect(e,t,i,s),n.fillStyle="rgba(0,0,0,.22)";for(let r=0;r<i;r+=i/6)n.fillRect(e+r,t,i/14,s);for(let r=0;r<s;r+=s/6)n.fillRect(e,t+r,i,s/14);Ii(n,e,t,i,s,.05)},vueltiao(n,e,t,i,s){n.fillStyle="#e8dcc0",n.fillRect(e,t,i,s),n.fillStyle="#1a1a1a";for(let a=0;a<6;a++){let r=t+s*(.12+a*.15);for(let o=0;o<i;o+=8)n.fillRect(e+o,r+o/8%2*3,5,3)}Ii(n,e,t,i,s,.06)},caucho(n,e,t,i,s){let a=n.createLinearGradient(e,t,e+i,t);a.addColorStop(0,"#0c0c0c"),a.addColorStop(.5,"#2a2a2a"),a.addColorStop(1,"#0c0c0c"),n.fillStyle=a,n.fillRect(e,t,i,s)},cuero(n,e,t,i,s,a){n.fillStyle=Is(a||2760728),n.fillRect(e,t,i,s),Ii(n,e,t,i,s,.15)},piel(n,e,t,i,s,a){n.fillStyle=Is(a),n.fillRect(e,t,i,s),Ii(n,e,t,i,s,.035)},pelo(n,e,t,i,s,a){n.fillStyle=Is(a),n.fillRect(e,t,i,s),n.strokeStyle="rgba(255,255,255,.07)";for(let r=0;r<i*1.5;r++){let o=e+ct()*i;n.beginPath(),n.moveTo(o,t),n.lineTo(o+(ct()-.5)*6,t+s),n.stroke()}},metal(n,e,t,i,s){n.fillStyle="#26282a",n.fillRect(e,t,i,s),Ii(n,e,t,i,s,.18),n.strokeStyle="rgba(255,255,255,.05)";for(let a=0;a<s;a+=2)n.beginPath(),n.moveTo(e,t+a),n.lineTo(e+i,t+a),n.stroke()},madera(n,e,t,i,s){n.fillStyle="#6a3c1c",n.fillRect(e,t,i,s);for(let a=0;a<s;a++)n.fillStyle=`rgba(${40+ct()*30},${15+ct()*15},5,${.15+ct()*.25})`,n.fillRect(e,t+a,i,1);for(let a=0;a<6;a++)n.strokeStyle="rgba(30,10,0,.35)",n.beginPath(),n.ellipse(e+ct()*i,t+ct()*s,i*.2,s*.05,0,0,6.3),n.stroke()},polimero(n,e,t,i,s){n.fillStyle="#1a1b1c",n.fillRect(e,t,i,s),Ii(n,e,t,i,s,.1)},oliva(n,e,t,i,s){n.fillStyle="#4a5636",n.fillRect(e,t,i,s),Ii(n,e,t,i,s,.1)},laton(n,e,t,i,s){n.fillStyle="#b08a3a",n.fillRect(e,t,i,s),Ii(n,e,t,i,s,.1)},acero(n,e,t,i,s){let a=n.createLinearGradient(e,t,e,t+s);a.addColorStop(0,"#d8dde2"),a.addColorStop(.5,"#9aa2a8"),a.addColorStop(1,"#c8ced4"),n.fillStyle=a,n.fillRect(e,t,i,s),Ii(n,e,t,i,s,.08)}};function Ii(n,e,t,i,s,a){let r=Math.floor(i*s/6);for(let o=0;o<r;o++){let l=ct()<.5?0:255;n.fillStyle=`rgba(${l},${l},${l},${a*ct()})`,n.fillRect(e+ct()*i,t+ct()*s,1,1)}}function jr(n,e,t,i,s){n.fillStyle="rgba(0,0,0,.06)";for(let a=0;a<s;a+=2)n.fillRect(e,t+a,i,1)}function qy(n,e,t,i,s){n.beginPath();let a=9;for(let r=0;r<=a;r++){let o=r/a*Math.PI*2,l=.65+ct()*.5,c=e+Math.cos(o)*i*l,h=t+Math.sin(o)*s*l;r?n.lineTo(c,h):n.moveTo(c,h)}n.closePath(),n.fill()}var tt=512,hn={top:[0,.5,.5,1],pants:[.5,.5,1,1],vest:[0,.25,.5,.5],hat:[.5,.25,.75,.5],boots:[.75,.25,1,.5],skin:[0,0,.25,.25],hair:[.25,0,.5,.25],extra:[.5,0,.75,.25],white:[.78,.03,.97,.22]},ku={metal:[0,.5,.5,1],madera:[.5,.5,1,1],polimero:[0,0,.5,.5],oliva:[.5,.25,.75,.5],laton:[.75,.25,1,.5],acero:[.5,0,.75,.25],white:[.78,.03,.97,.22]};function jn(n,e,t,...i){let[s,a,r,o]=e;t(n,s*tt,(1-o)*tt,(r-s)*tt,(o-a)*tt,...i)}var Bu=new Map;function Ec(n,e,t=!0){if(Bu.has(e))return Bu.get(e);let i=document.createElement("canvas");i.width=i.height=tt;let s=i.getContext("2d");n(s);let a=new bs(i);return t&&(a.colorSpace=ui),a.anisotropy=4,Bu.set(e,a),a}var zu=new Map;function Bp(n,e=1){let t=JSON.stringify([n.uniform,n.top,n.pants,n.topPat,n.pantsPat,n.vestPat,n.vest,n.boots,n.bootColor,n.skin,n.hair,n.hat,n.hatColor,n.hatPat,n.plainTop,e]);if(zu.has(t))return zu.get(t);let i=Ec(a=>{a.fillStyle="#fff",a.fillRect(0,0,tt,tt);let r=n.uniform,o=r==="ejercito"?"pixelado":r==="guerrilla"?n.plainTop?"liso":"selva":r==="paramilitar"?"gris":r==="policia"?"policia":n.topPat||"liso";jn(a,hn.top,An[o],n.top??4876851);let l=r==="ejercito"?"pixelado":r==="guerrilla"?"selva":r==="paramilitar"?"gris":r==="policia"?"policia":n.pantsPat||"jean";jn(a,hn.pants,An[l],n.pants??2964002),jn(a,hn.vest,An[n.vestPat||(r==="ejercito"?"tactico":r==="policia"?"chaleco":"liso")],n.vest??3815978),jn(a,hn.hat,An[n.hatPat||(r==="ejercito"&&n.hat==="casco"?"pixelado":n.hat==="vueltiao"?"vueltiao":"liso")],n.hatColor??3355443),jn(a,hn.boots,An[n.boots==="caucho"?"caucho":"cuero"],n.bootColor),jn(a,hn.skin,An.piel,n.skin??10118724),jn(a,hn.hair,An.pelo,n.hair??1446416),jn(a,hn.extra,An.cuero,3811864)},"h"+t),s=e>=1?new _i({map:i,vertexColors:!0,roughness:.85,metalness:0}):new Wt({map:i,vertexColors:!0});return zu.set(t,s),s}var Da=null;function zp(n=1){if(Da&&Da.userData.q===n)return Da;let e=Ec(t=>{t.fillStyle="#fff",t.fillRect(0,0,tt,tt);for(let i of["metal","madera","polimero","oliva","laton","acero"])jn(t,ku[i],An[i])},"weapons");return Da=n>=1?new _i({map:e,vertexColors:!0,roughness:.45,metalness:.55}):new Wt({map:e,vertexColors:!0}),Da.userData.q=n,Da}function Hu(n="pasto"){return Ec(e=>{e.fillStyle="#d8d8d8",e.fillRect(0,0,tt,tt);let t=e.getImageData(0,0,tt,tt),i=t.data,s=(a,r,o)=>{let l=Math.floor(a/o),c=Math.floor(r/o),h=(T,M)=>{let C=Math.sin((T*127.1+M*311.7)%1e3)*43758.5453;return C-Math.floor(C)},u=a/o-l,d=r/o-c,f=T=>T*T*(3-2*T),p=tt/o,_=h(l%p,c%p),g=h((l+1)%p,c%p),m=h(l%p,(c+1)%p),b=h((l+1)%p,(c+1)%p);return(_+(g-_)*f(u))*(1-f(d))+(m+(b-m)*f(u))*f(d)};for(let a=0;a<tt;a++)for(let r=0;r<tt;r++){let o=s(r,a,64)*.4+s(r,a,16)*.35+s(r,a,4)*.25;n==="pasto"&&(o=o*.7+(ct()<.18?ct()*.5:.15)),n==="roca"&&(o=.5+(s(r,a,32)-.5)*.8+(ct()-.5)*.15),n==="arena"&&(o=.75+(s(r,a,8)-.5)*.3+(ct()-.5)*.1),n==="asfalto"&&(o=.5+(ct()-.5)*.3);let l=Math.max(0,Math.min(255,135+o*120)),c=(a*tt+r)*4;i[c]=i[c+1]=i[c+2]=l}if(e.putImageData(t,0,0),n==="pasto")for(let a=0;a<2200;a++){e.strokeStyle=`rgba(${ct()<.5?"255,255,255":"0,0,0"},${.08+ct()*.12})`;let r=ct()*tt,o=ct()*tt;e.beginPath(),e.moveTo(r,o),e.lineTo(r+(ct()-.5)*4,o-3-ct()*6),e.stroke()}},"td_"+n,!1)}function Vu(n="n",e=2.5,t=6){return Ec(i=>{let s=new Float32Array(tt*tt);for(let o=0;o<4;o++){let l=t*(1<<o);for(let c=0;c<260*(o+1);c++){let h=ct()*tt,u=ct()*tt,d=tt/l*(.5+ct());for(let f=-d;f<d;f++)for(let p=-d;p<d;p++){let _=(p*p+f*f)/(d*d);if(_>1)continue;let g=(Math.floor(h+p)%tt+tt)%tt,m=(Math.floor(u+f)%tt+tt)%tt;s[m*tt+g]+=(1-_)*(ct()<.5?1:-1)/(o+1)}}}let a=i.createImageData(tt,tt),r=a.data;for(let o=0;o<tt;o++)for(let l=0;l<tt;l++){let c=s[o*tt+(l-1+tt)%tt],h=s[o*tt+(l+1)%tt],u=s[(o+1)%tt*tt+l],d=s[(o-1+tt)%tt*tt+l],f=(c-h)*e,p=(u-d)*e,_=1,g=Math.hypot(f,p,_);f/=g,p/=g,_/=g;let m=(o*tt+l)*4;r[m]=(f*.5+.5)*255,r[m+1]=(p*.5+.5)*255,r[m+2]=(_*.5+.5)*255,r[m+3]=255}i.putImageData(a,0,0)},"nn_"+n,!1)}function Yr(n,e){let t=n.clone();return t.wrapS=t.wrapT=Fn,t.repeat.set(e,e),t.needsUpdate=!0,t}var $r=1,Ht=new _i({vertexColors:!0,roughness:.9}),qu=new _i({vertexColors:!0,roughness:.9,side:li});function qp(n){$r=n,Ht=n>=1?new _i({vertexColors:!0,roughness:.9}):new Wt({vertexColors:!0}),qu=n>=1?new _i({vertexColors:!0,roughness:.9,side:li}):new Wt({vertexColors:!0,side:li})}var Ds=new we;function Xp(n,e){return Ds.set(n),Ds.multiplyScalar(e),Ds.getHex()}var kp=new Mt,Hp=new Ri,Vp=new Pi,Gp=new F,Wp=new F;function jp(n,e,t,i,s,a,r,o,l,c){let h=n.index?n.toNonIndexed():n.clone();return Vp.set(s,a,r),Hp.setFromEuler(Vp),Wp.set(e,t,i),Gp.set(o,l,c),kp.compose(Wp,Hp,Gp),h.applyMatrix4(kp),h}function Yp(n,e){Ds.set(e);let t=n.attributes.position.count,i=new Float32Array(t*3);for(let s=0;s<t;s++)i[s*3]=Ds.r,i[s*3+1]=Ds.g,i[s*3+2]=Ds.b;n.setAttribute("color",new Nt(i,3))}function D(n,e,t=0,i=0,s=0,a=0,r=0,o=0,l=1,c=1,h=1){let u=jp(n,t,i,s,a,r,o,l,c,h);Yp(u,e);let d=u.attributes.position.count,f=new Float32Array(d*2),p=hn.white;for(let _=0;_<d;_++)f[_*2]=(p[0]+p[2])/2,f[_*2+1]=(p[1]+p[3])/2;return u.setAttribute("uv",new Nt(f,2)),u}function at(n,e,t=16777215,i=0,s=0,a=0,r=0,o=0,l=0,c=1,h=1,u=1,d=1){let f=jp(n,i,s,a,r,o,l,c,h,u);Yp(f,t);let p=f.attributes.uv;if(!p)return D(n,t,i,s,a,r,o,l,c,h,u);let[_,g,m,b]=e,T=.004;for(let M=0;M<p.count;M++){let C=(p.getX(M)*d%1+1)%1,E=(p.getY(M)*d%1+1)%1;p.setXY(M,_+T+C*(m-_-2*T),g+T+E*(b-g-2*T))}return f}function Fe(n){let e=Op(n,!1);return e.computeBoundingSphere(),e}var N=(n,e,t)=>new qi(n,e,t),xt=(n,e,t,i=8)=>new Xi(n,e,t,i),Xt=(n,e,t=8)=>new bn(n,e,t),qt=(n,e=1)=>new Er(n,e),fi=(n,e=12,t=9,i=0,s=Math.PI)=>new an(n,e,t,0,Math.PI*2,i,s),Ze=(n,e,t,i=10)=>new Xi(n,e,t,i,1),ve=ku,_e=(n,e,...t)=>at(n,e,16777215,...t);function Gu(n,e,t,i,s,a,r,o,l,c){let h=t,u=i,d=0;for(let f=0;f<s;f++)n.push(_e(N(r,a/s+.004,o),c,e,h,u,d,0,0)),h-=Math.cos(d)*a/s,u-=Math.sin(d)*a/s,d-=l/s}function Xy(n){let e=[];switch(n){case"machete":e.push(_e(Ze(.018,.02,.13,8),ve.madera,0,0,.04,Math.PI/2)),e.push(_e(N(.006,.075,.5),ve.acero,0,.012,-.29)),e.push(_e(N(.006,.05,.12),ve.acero,0,.028,-.58,.35)),e.push(_e(N(.03,.02,.012),ve.metal,0,0,-.03));break;case"beretta92":e.push(_e(N(.032,.035,.21),ve.metal,0,.068,-.07)),e.push(_e(N(.03,.03,.17),ve.metal,0,.038,-.06)),e.push(_e(Ze(.009,.009,.05,8),ve.acero,0,.07,-.19,Math.PI/2)),e.push(_e(N(.03,.12,.052),ve.polimero,0,-.025,.02,.22)),e.push(_e(N(.006,.03,.04),ve.metal,0,.02,-.02));break;case"remington870":e.push(_e(N(.05,.075,.38),ve.metal,0,.04,-.12)),e.push(_e(Ze(.018,.018,.62,10),ve.metal,0,.075,-.6,Math.PI/2)),e.push(_e(Ze(.016,.016,.5,10),ve.metal,0,.035,-.55,Math.PI/2)),e.push(_e(Ze(.03,.03,.22,10),ve.madera,0,.035,-.48,Math.PI/2)),e.push(_e(N(.045,.1,.06),ve.madera,0,-.03,.06,.35)),e.push(_e(N(.045,.11,.32),ve.madera,0,-.01,.24,-.12)),e.push(_e(N(.05,.12,.02),ve.polimero,0,-.02,.4,-.12));break;case"dragunov":e.push(_e(N(.045,.07,.34),ve.metal,0,.04,-.12)),e.push(_e(Ze(.013,.015,.62,10),ve.metal,0,.055,-.6,Math.PI/2)),e.push(_e(Ze(.02,.02,.06,10),ve.metal,0,.055,-.93,Math.PI/2)),e.push(_e(N(.05,.06,.26),ve.madera,0,.035,-.4)),Gu(e,0,0,-.08,3,.14,.04,.07,.25,ve.metal),e.push(_e(N(.035,.1,.045),ve.madera,0,-.04,.06,.3)),e.push(_e(N(.04,.03,.34),ve.madera,0,.06,.22)),e.push(_e(N(.04,.03,.3),ve.madera,0,-.06,.26,-.25)),e.push(_e(N(.04,.14,.03),ve.madera,0,-.01,.38)),e.push(_e(Ze(.022,.022,.26,10),ve.polimero,0,.12,-.12,Math.PI/2)),e.push(_e(Ze(.03,.022,.05,10),ve.polimero,0,.12,-.27,Math.PI/2)),e.push(_e(Ze(.026,.026,.04,10),ve.polimero,0,.12,.03,Math.PI/2)),e.push(_e(N(.02,.05,.05),ve.metal,0,.09,-.12));break;case"m60":e.push(_e(N(.08,.11,.5),ve.metal,0,.04,-.14)),e.push(_e(Ze(.022,.022,.6,10),ve.metal,0,.06,-.68,Math.PI/2)),e.push(_e(Ze(.03,.03,.08,10),ve.metal,0,.06,-.98,Math.PI/2)),e.push(_e(N(.07,.06,.24),ve.polimero,0,.02,-.45)),e.push(_e(N(.12,.12,.14),ve.oliva,.08,-.04,-.12));for(let i=0;i<6;i++)e.push(_e(Ze(.006,.006,.05,6),ve.laton,.03+i*.012,.03,-.12+i*.006,0,0,.4));e.push(_e(N(.03,.11,.05),ve.polimero,0,-.05,.03,.3)),e.push(_e(N(.06,.12,.28),ve.polimero,0,.01,.24)),e.push(_e(Ze(.006,.006,.3,6),ve.metal,.06,-.1,-.78,.5,0,.3),_e(Ze(.006,.006,.3,6),ve.metal,-.06,-.1,-.78,.5,0,-.3)),e.push(_e(N(.02,.06,.04),ve.metal,0,.12,-.9));break;case"rpg7":e.push(_e(Ze(.035,.035,.95,12),ve.oliva,0,.06,-.15,Math.PI/2)),e.push(_e(Ze(.06,.04,.22,12),ve.metal,0,.06,.38,Math.PI/2)),e.push(_e(Ze(.045,.045,.18,12),ve.madera,0,.06,-.15,Math.PI/2)),e.push(_e(Ze(.02,.04,.12,10),ve.oliva,0,.06,-.68,Math.PI/2)),e.push(_e(Xt(.065,.2,12),ve.oliva,0,.06,-.86,-Math.PI/2)),e.push(_e(Ze(.065,.065,.06,12),ve.oliva,0,.06,-.74,Math.PI/2)),e.push(_e(N(.03,.11,.045),ve.polimero,0,-.03,-.06,.2),_e(N(.03,.1,.04),ve.polimero,0,-.03,-.3,.2)),e.push(_e(N(.03,.06,.08),ve.metal,.05,.11,-.1));break;case"mini_uzi":e.push(_e(N(.045,.085,.26),ve.metal,0,.04,-.06)),e.push(_e(N(.032,.2,.038),ve.metal,0,-.08,-.02)),e.push(_e(Ze(.01,.01,.06,8),ve.metal,0,.06,-.21,Math.PI/2)),e.push(_e(N(.008,.02,.12),ve.metal,.018,.02,.1),_e(N(.008,.02,.12),ve.metal,-.018,.02,.1));break;case"galil":e.push(_e(N(.055,.09,.4),ve.polimero,0,.04,-.12)),e.push(_e(N(.045,.02,.38),ve.metal,0,.095,-.15)),e.push(_e(Ze(.014,.014,.38,10),ve.metal,0,.06,-.55,Math.PI/2)),e.push(_e(Ze(.02,.02,.06,10),ve.metal,0,.06,-.75,Math.PI/2)),e.push(_e(N(.06,.07,.24),ve.polimero,0,.04,-.42)),Gu(e,0,-.01,-.14,5,.22,.032,.07,.35,ve.polimero),e.push(_e(N(.04,.11,.05),ve.polimero,0,-.04,.03,.3)),e.push(_e(N(.035,.05,.22),ve.polimero,0,.04,.17),_e(N(.04,.12,.04),ve.polimero,0,0,.29)),e.push(_e(N(.02,.05,.03),ve.metal,0,.12,-.6),_e(N(.02,.04,.03),ve.metal,0,.12,.02));break;case"m4a1":e.push(_e(N(.05,.08,.36),ve.polimero,0,.04,-.1)),e.push(_e(N(.04,.02,.5),ve.metal,0,.09,-.2));for(let i=0;i<10;i++)e.push(_e(N(.044,.008,.012),ve.metal,0,.1,-.02-i*.045));e.push(_e(Ze(.032,.032,.25,10),ve.polimero,0,.05,-.4,Math.PI/2)),e.push(_e(Ze(.011,.011,.26,10),ve.metal,0,.05,-.6,Math.PI/2)),e.push(_e(Ze(.016,.016,.05,8),ve.metal,0,.05,-.74,Math.PI/2)),e.push(_e(N(.028,.17,.06),ve.metal,0,-.07,-.12,.08)),e.push(_e(N(.036,.1,.045),ve.polimero,0,-.04,.04,.3)),e.push(_e(Ze(.013,.013,.2,8),ve.metal,0,.06,.16,Math.PI/2)),e.push(_e(N(.045,.1,.13),ve.polimero,0,.03,.27)),e.push(_e(N(.03,.04,.05),ve.polimero,0,.13,-.06),_e(N(.02,.05,.02),ve.metal,0,.12,-.5));break;default:e.push(_e(N(.052,.075,.38),ve.metal,0,.04,-.1)),e.push(_e(Ze(.027,.027,.32,10,1),ve.metal,0,.078,-.08,Math.PI/2,0,0,1,1,.8)),e.push(_e(N(.056,.048,.24),ve.madera,0,.022,-.4)),e.push(_e(N(.044,.03,.2),ve.madera,0,.068,-.38)),e.push(_e(Ze(.012,.012,.22,10),ve.metal,0,.088,-.53,Math.PI/2)),e.push(_e(Ze(.012,.012,.42,10),ve.metal,0,.045,-.55,Math.PI/2)),e.push(_e(Ze(.017,.017,.05,10),ve.metal,0,.045,-.78,Math.PI/2)),e.push(_e(N(.02,.06,.025),ve.metal,0,.09,-.72)),e.push(_e(N(.03,.025,.04),ve.metal,0,.1,-.26)),Gu(e,0,0,-.13,6,.24,.03,.075,.55,ve.metal),e.push(_e(N(.036,.1,.045),ve.madera,0,-.04,.05,.38)),e.push(_e(N(.008,.03,.07),ve.metal,0,-.005,-.03)),e.push(_e(N(.045,.07,.3),ve.madera,0,.005,.25,-.12)),e.push(_e(N(.048,.11,.02),ve.metal,0,-.018,.4,-.12))}let t=Fe(e);return t.computeBoundingBox(),Tc[n]=n==="machete"?-.6:t.boundingBox.min.z+.02,t}var Tc={},Wu={};function Xu(n){Wu[n]||(Wu[n]=Xy(n));let e=new Be(Wu[n],zp($r));return e.castShadow=$r>=1,e.userData.weaponId=n,e}var $p={ejercito:{uniform:"ejercito",top:5991237,pants:5991237,hat:"casco",hatColor:5991237,vestOn:!0,boots:"cuero",bootColor:2760728,patch:!0},guerrilla:{uniform:"guerrilla",top:5660730,pants:5660730,hat:"boina",hatColor:1907997,boots:"caucho",extra:"canana",vestOn:!1},policia:{uniform:"policia",top:4086332,pants:4086332,hat:"gorra",hatColor:2767402,boots:"cuero",bootColor:1118481},paramilitar:{uniform:"paramilitar",top:7105640,pants:7105640,hat:"gorra",hatColor:1118481,boots:"cuero",bootColor:1447446,armband:1118481}};function Na(n={}){let e=n,t=e.uniform,i=e.heavy?1.14:e.slim?.9:e.female?.92:1,s=Bp(e,$r),a=hn,r=16777215,o=e.hair??1446416,l=new Kt,c=e.sleeves===!1,h=[];if(h.push(at(Ze(.165*i,.17*i,.17,12),a.pants,r,0,.03,0)),h.push(at(Ze(.17*i,.158*i,.24,12),a.top,r,0,.22,0,0,0,0,1,1,.78)),h.push(at(Ze(.2*i,.17*i,.26,12),a.top,r,0,.44,0,0,0,0,1,1,.72)),h.push(at(fi(.085*i,10,8),a.top,r,.19*i,.54,0),at(fi(.085*i,10,8),a.top,r,-.19*i,.54,0)),h.push(D(N(.36*i,.035,.27*i),2761240,0,.12,0)),e.female&&h.push(at(fi(.07,10,8),a.top,r,.075,.43,-.1,0,0,0,1,.8,.7),at(fi(.07,10,8),a.top,r,-.075,.43,-.1,0,0,0,1,.8,.7)),(e.vestOn||e.vest!==void 0)&&h.push(at(Ze(.215*i,.185*i,.34,12),a.vest,r,0,.38,0,0,0,0,1,1,.8)),e.extra==="canana"){for(let C=0;C<7;C++)h.push(at(N(.035,.05,.03),a.extra,12623968,-.13+C*.045,.3+C*.045,-.15*i,0,0,.7));h.push(at(N(.05,.62,.02),a.extra,r,0,.34,-.147*i,0,0,.75))}(e.extra==="mochila"||t==="guerrilla"||t==="ejercito")&&h.push(at(N(.3*i,.4,.15),t==="ejercito"?a.vest:a.top,r,0,.36,.17*i),D(N(.32*i,.1,.12),2763290,0,.12+.1,.17*i)),e.extra==="cruz"&&h.push(D(N(.09,.025,.01),13378082,.1,.48,-.145),D(N(.025,.09,.01),13378082,.1,.48,-.145)),e.extra==="corbata"&&h.push(D(N(.15,.38,.01),15790320,0,.42,-.132),D(N(.045,.32,.012),7999504,0,.42,-.14)),e.extra==="cadena"&&h.push(D(Ze(.07,.07,.01,12),14200880,0,.56,-.07,.6)),e.armband&&h.push(D(Ze(.06,.06,.05,8),e.armband,.215*i,.42,0)),e.patch&&h.push(D(N(.005,.03,.04),15781920,.205*i,.48,0),D(N(.005,.015,.04),2117824,.205*i,.457,0),D(N(.005,.015,.04),13639712,.205*i,.443,0)),h.push(at(Ze(.052,.058,.1,10),a.skin,r,0,.62,.005)),h.push(at(fi(.112,14,12),a.skin,r,0,.77,0,0,0,0,.92,1.1,1.02)),h.push(at(fi(.09,12,8),a.skin,r,0,.71,-.02,0,0,0,.88,.75,.95)),h.push(at(Xt(.022,.05,6),a.skin,15129804,0,.765,-.118,-Math.PI/2+.25)),h.push(at(fi(.025,8,6),a.skin,15129804,.105,.77,.005,0,0,0,.5,1,.8),at(fi(.025,8,6),a.skin,15129804,-.105,.77,.005,0,0,0,.5,1,.8));for(let C of[-1,1])h.push(D(fi(.017,8,6),15921902,C*.04,.792,-.093),D(fi(.009,6,4),1708556,C*.04,.792,-.108)),h.push(D(N(.045,.01,.015),o,C*.042,.818,-.1,0,0,C*-.12));h.push(D(N(.045,.008,.01),6961712,0,.718,-.1)),e.hat!=="casco"&&e.hat!=="turbante"&&h.push(at(fi(.118,14,8,0,Math.PI*.5),a.hair,r,0,.79,.01,-.35,0,0,.96,1,1.05)),e.longHair&&h.push(at(N(.22,.3,.06),a.hair,r,0,.66,.1),at(fi(.1,10,8),a.hair,r,0,.78,.06,0,0,0,1.12,1,1)),e.beard&&h.push(at(fi(.098,12,8,Math.PI*.55,Math.PI*.45),a.hair,r,0,.75,-.012,0,0,0,.92,1,1)),e.mustache&&h.push(D(N(.07,.014,.018),o,0,.735,-.104)),e.glasses&&h.push(D(N(.16,.035,.015),328965,0,.792,-.112),D(N(.005,.01,.1),328965,.08,.795,-.06),D(N(.005,.01,.1),328965,-.08,.795,-.06));let u=e.hatColor??3355443;switch(e.hat){case"casco":h.push(at(fi(.142,14,8,0,Math.PI*.52),a.hat,r,0,.8,.005,0,0,0,1,.92,1.05),at(Ze(.148,.15,.02,14),a.hat,13421772,0,.8,.005)),t==="ejercito"&&h.push(D(N(.06,.03,.02),1710618,0,.87,-.135));break;case"gorra":h.push(at(fi(.122,14,8,0,Math.PI*.5),a.hat,r,0,.8,0,0,0,0,1,.8,1.04),at(N(.17,.012,.11),a.hat,r,0,.805,-.15,.12)),t==="policia"&&h.push(D(N(.04,.03,.01),14200880,0,.86,-.12));break;case"boina":h.push(at(Ze(.13,.12,.05,14),a.hat,r,.015,.87,0,0,0,-.14,1,1,1.05),D(N(.02,.015,.02),12591136,.06,.88,-.11));break;case"panoleta":h.push(at(fi(.122,12,8,0,Math.PI*.5),a.hat,r,0,.8,0,-.1),at(N(.04,.12,.02),a.hat,r,.03,.75,.125,.3));break;case"aguadeno":case"vueltiao":h.push(at(Ze(.27,.27,.012,20),a.hat,r,0,.84,0),at(Ze(.11,.125,.12,16),a.hat,r,0,.9,0),D(Ze(.127,.127,.025,16),1710618,0,.86,0));break;case"quepis":h.push(at(Ze(.125,.118,.1,14),a.hat,r,0,.87,0),D(N(.17,.012,.09),1118481,0,.83,-.14,.15));break;case"corona":h.push(at(Ze(.13,.12,.06,12),a.hat,r,0,.86,0));for(let C=0;C<10;C++){let E=C/10*Math.PI*2;h.push(D(N(.025,.16,.008),C%2?14729248:2130128,Math.sin(E)*.12,.95,Math.cos(E)*.12,0,E,0))}break;case"turbante":h.push(at(fi(.135,12,8,0,Math.PI*.6),a.hat,r,0,.79,.01,0,0,0,1.05,1.1,1.08));break}let d=new Be(Fe(h),s);d.position.y=.95,l.add(d);let f=C=>{let E=new Kt;E.position.set(C*.215*i,.52,0),d.add(E);let v=new Be(Fe([at(Ze(.056*i,.048*i,.3,10),a.top,r,0,-.15,0)]),s);E.add(v);let S=new Kt;S.position.y=-.3,E.add(S);let U=new Be(Fe([at(Ze(.047*i,.039*i,.26,10),c?a.skin:a.top,r,0,-.13,0),at(N(.065,.09,.035),a.skin,r,0,-.305,0),at(N(.025,.05,.025),a.skin,r,C*-.035,-.28,-.01,0,0,C*.4)]),s);return S.add(U),{sh:E,el:S}},p=f(-1),_=f(1),g=e.boots==="caucho",m=C=>{let E=new Kt;E.position.set(C*.09*i,.95,0),l.add(E);let v=new Be(Fe([at(Ze(.088*i,.07*i,.46,10),a.pants,r,0,-.23,0)]),s);E.add(v);let S=new Kt;S.position.y=-.46,E.add(S);let U=[at(Ze(.068*i,.052,.42,10),a.pants,r,0,-.2,0)];U.push(at(Ze(g?.068:.06,.058,g?.36:.17,10),a.boots,r,0,g?-.25:-.345,0)),U.push(at(N(.1,.07,.26),a.boots,r,0,-.455,-.05),D(N(.105,.02,.27),657930,0,-.485,-.05));let L=new Be(Fe(U),s);return S.add(L),{hip:E,kn:S}},b=m(-1),T=m(1),M=new Kt;return M.position.set(.15,.46,-.22),d.add(M),l.userData={torso:d,armL:p.sh,armR:_.sh,elL:p.el,elR:_.el,legL:b.hip,legR:T.hip,knL:b.kn,knR:T.kn,mount:M,weapon:null,anim:0,mat:s},l.rotation.order="YXZ",l.traverse(C=>{C.isMesh&&(C.castShadow=$r>=1)}),l}function Ns(n,e){let t=n.userData;t.weapon&&(t.weapon.parent&&t.weapon.parent.remove(t.weapon),t.weapon=null),e?(t.weapon=Xu(e),t.weaponId=e,e==="machete"?(t.weapon.position.set(0,-.31,-.02),t.elR.add(t.weapon)):(t.weapon.position.set(e==="beretta92"?-.08:0,e==="beretta92"?.02:0,e==="beretta92"?-.12:0),t.mount.add(t.weapon))):t.weaponId=null}function Zr(n,e,t,i,s=0){let a=n.userData;a.anim+=e*(t*1.9+.001);let r=a.anim,o=Math.sin(r),l=Math.min(1,t/4.5)*.65,{torso:c,armL:h,armR:u,elL:d,elR:f,legL:p,legR:_,knL:g,knR:m,mount:b}=a,T=i==="crouch"||i==="kneel"||i==="cower",M=i==="run";p.rotation.set(o*l,0,0),_.rotation.set(-o*l,0,0),g.rotation.x=-Math.max(0,Math.sin(r+1.2))*l*(M?2:1.4)-.04,m.rotation.x=-Math.max(0,Math.sin(r+1.2+Math.PI))*l*(M?2:1.4)-.04;let C=.95-Math.abs(Math.sin(r))*.025*l;if(c.rotation.set(M?.18:.02,Math.sin(r)*.06*l,0),T){if(C=.62,i==="kneel")p.rotation.x=1.45,g.rotation.x=-1.5,_.rotation.x=-.1,m.rotation.x=-1.45,C=.55;else{let S=t>.3?o*.35:0;p.rotation.x=1.25+S,_.rotation.x=1-S,g.rotation.x=-1.9,m.rotation.x=-1.7}c.rotation.x=.22}c.position.y=C,p.position.y=_.position.y=C;let E=a.weaponId,v=!!a.weapon&&E!=="machete";if(a.weapon&&(a.weapon.visible=i!=="surrender"),i==="surrender"){h.rotation.set(Math.PI-.15,0,-.35),u.rotation.set(Math.PI-.15,0,.35),d.rotation.x=f.rotation.x=.4;return}if(i==="cower"){h.rotation.set(2.4,0,.5),u.rotation.set(2.4,0,-.5),d.rotation.x=f.rotation.x=1.9;return}if(i==="kneel"&&!v){h.rotation.set(.25,0,.25),u.rotation.set(.25,0,-.25),d.rotation.x=f.rotation.x=.9;return}if(v){let S=s;E==="beretta92"?(u.rotation.set(Math.PI/2+S-.05,0,-.12),f.rotation.x=.05,h.rotation.set(Math.PI/2+S-.1,0,.5),d.rotation.x=.15):E==="rpg7"?(u.rotation.set(Math.PI/2+S-.3,0,-.05),f.rotation.x=1.2,h.rotation.set(Math.PI/2+S-.2,0,.45),d.rotation.x=.6):(u.rotation.set(.45+S*.6,0,-.32),f.rotation.x=1.55+S*.4,h.rotation.set(Math.PI/2+S-.1,0,.72),d.rotation.x=.3),M&&i!=="aim"&&(u.rotation.x-=.5,h.rotation.x-=.5),b.rotation.x=S,b.position.y=.46+(M?-.06:0)}else h.rotation.set(-o*l*.9,0,.06),u.rotation.set(o*l*.9-(a.swing||0),0,-.06),d.rotation.x=.25+Math.max(0,-o)*l*.6,f.rotation.x=.25+Math.max(0,o)*l*.6+(a.swing?.6:0),b.rotation.x=0}function Zp(n,e=Math.random){let t=[];switch(n){case"ceiba":{t.push(D(xt(.45,.8,12,7),6969928,0,6,0));for(let o=0;o<4;o++)t.push(D(N(.25,1.4,1.6),6969928,0,.7,0,0,o*Math.PI/2,0));t.push(D(qt(4.5,0),3037730,0,13,0,0,0,0,1.3,.45,1.3)),t.push(D(qt(3.2,0),4160044,2,14,1,0,0,0,1.2,.5,1.2)),t.push(D(qt(3,0),4160044,-2,13.6,-1.5,0,0,0,1.2,.5,1.2));break}case"palma":case"coco":case"moriche":{let o=n==="moriche"?11:n==="coco"?8:7,l=n==="coco"?.18:.05;for(let u=0;u<5;u++)t.push(D(xt(.18,.24,o/5+.1,6),8022608,l*u*o/5,o/10+u*o/5,0,0,0,-l));let c=l*o,h=o;for(let u=0;u<8;u++){let d=u/8*Math.PI*2;t.push(D(N(.5,.04,2.6),u%2?4160044:5937720,c+Math.sin(d)*1.2,h-.3,Math.cos(d)*1.2,.45,d,0))}n==="coco"&&t.push(D(qt(.35,0),6965792,c,h-.4,.2)),n==="moriche"&&t.push(D(qt(1.2,0),4160044,c,h+.2,0,0,0,0,1,.6,1));break}case"palma_cera":{t.push(D(xt(.2,.28,24,6),14209216,0,12,0));for(let o=0;o<7;o++){let l=o/7*Math.PI*2;t.push(D(N(.4,.04,2.4),4160044,Math.sin(l)*1.1,23.8,Math.cos(l)*1.1,.5,l,0))}break}case"pino":t.push(D(xt(.2,.3,3,6),5914672,0,1.5,0)),t.push(D(Xt(2.2,4,7),3037730,0,4.5,0)),t.push(D(Xt(1.6,3.4,7),4160044,0,6.6,0)),t.push(D(Xt(1,2.4,7),4160044,0,8.3,0));break;case"cafeto":t.push(D(qt(1,0),3041834,0,1,0,0,0,0,1,1.1,1));for(let o=0;o<5;o++)t.push(D(qt(.09,0),12591136,Math.sin(o*2)*.8,.8+o%3*.3,Math.cos(o*2)*.8));break;case"platano":t.push(D(xt(.18,.25,2.5,6),8030784,0,1.25,0));for(let o=0;o<6;o++){let l=o/6*Math.PI*2;t.push(D(N(.6,.03,2),5937720,Math.sin(l)*.9,2.6,Math.cos(l)*.9,.6,l,0))}break;case"frailejon":t.push(D(xt(.22,.26,1.4,6),5917242,0,.7,0)),t.push(D(qt(.6,0),10528888,0,1.6,0,0,0,0,1,.7,1)),t.push(D(Xt(.1,.7,4),14729264,.3,2.1,0));break;case"cactus":t.push(D(xt(.25,.3,3.5,7),4880954,0,1.75,0)),t.push(D(xt(.15,.15,1.2,6),4880954,.45,2,0)),t.push(D(xt(.15,.15,.6,6),4880954,.3,1.5,0,0,0,1.2)),t.push(D(xt(.14,.14,1,6),4880954,-.4,2.4,0)),t.push(D(xt(.14,.14,.5,6),4880954,-.25,1.95,0,0,0,-1.2));break;case"trupillo":t.push(D(xt(.12,.2,2,5),6967360,0,1,0,0,0,.2)),t.push(D(qt(1.6,0),8030784,.4,2.4,0,0,0,0,1.3,.5,1.3));break;case"guadua":for(let o=0;o<8;o++){let l=o/8*6.28,c=Math.cos(l)*.5,h=Math.sin(l)*.5;t.push(D(xt(.06,.09,13,6),o%2?6982186:8034866,c+Math.cos(l)*1.2,6.5,h+Math.sin(l)*1.2,Math.sin(l)*.2,0,-Math.cos(l)*.2)),t.push(D(qt(1.1,0),5933612,c+Math.cos(l)*2.6,12.5,h+Math.sin(l)*2.6,0,0,0,1.3,.5,1.3))}break;case"arbol_urbano":t.push(D(xt(.15,.22,2.5,6),5914672,0,1.25,0)),t.push(D(qt(1.6,0),4160044,0,3.4,0));break;default:t.push(D(qt(1,0),4160044,0,.6,0,0,0,0,1.3,.8,1.3)),t.push(D(qt(.7,0),5937720,.5,.9,.3));break}return Fe(t)}var Jp={ceiba:.9,palma:.3,coco:.3,moriche:.3,palma_cera:.35,pino:.4,cafeto:0,platano:.3,frailejon:.3,cactus:.35,trupillo:.25,arbol_urbano:.3,arbusto:0,guadua:.9},Kp={ceiba:16,palma:8,coco:9,moriche:12,palma_cera:25,pino:9,cafeto:2,platano:3,frailejon:2,cactus:3.5,trupillo:3,arbol_urbano:4.5,arbusto:1.5,guadua:13};function Qp(n=15262940){let e=[D(N(.75,.75,1.7),n,0,1.05,0),D(N(.5,.35,.5),n,0,1.55,-.35),D(N(.38,.4,.55),n,0,1.25,-1.05,.3),D(N(.28,.22,.2),2763306,0,1.1,-1.38,.3),D(N(.5,.35,.25),n,0,.8,-.85),D(N(.05,.25,.05),14209208,.14,1.5,-1.05,0,0,-.5),D(N(.05,.25,.05),14209208,-.14,1.5,-1.05,0,0,.5),D(N(.05,.5,.05),n,0,1,.86,.3)];for(let t of[-.25,.25])for(let i of[-.6,.6])e.push(D(N(.15,.75,.15),n,t,.38,i),D(N(.16,.08,.16),1710618,t,.04,i));return Fe(e)}function e0(n=1){return Fe([D(qt(n,0),6973024,0,n*.5,0,.3,.5,0,1.2,.8,1)])}function Yn(n,e,t,i,s,a={}){let r=[];r.push(D(N(n,t,e),i,0,t/2,0));let o=a.lit?16767120:2765888,l=Math.max(1,Math.round(t/3));for(let c=0;c<l;c++){let h=1.6+c*3;if(h>t-.6)break;for(let u=-n/2+1.2;u<n/2-.6;u+=2.2)r.push(D(N(.9,1.1,.06),o,u,h,e/2+.02)),r.push(D(N(.9,1.1,.06),o,u,h,-e/2-.02))}if(r.push(D(N(1.1,2.1,.08),4860440,0,1.05,e/2+.03)),a.flat)r.push(D(N(n+.3,.3,e+.3),Xp(i,.8),0,t+.15,0));else{let c=new Xi(.01,Math.max(n,e)*.75,1.6,4,1);r.push(D(c,s,0,t+.8,0,0,Math.PI/4,0,n/Math.max(n,e)*1.05,1,e/Math.max(n,e)*1.05))}return a.balcony&&r.push(D(N(n*.6,.15,1),6961696,0,3.2,e/2+.5)),Fe(r)}function t0(n=3,e=3,t=10521184,i=12099680){return Fe([D(xt(n,n,e,10),t,0,e/2,0),D(Xt(n*1.35,e*1.3,10),i,0,e+e*.6,0),D(N(1,1.8,.2),2759184,0,.9,n)])}function ju(n=3820074){return Fe([D(xt(.01,2.2,2.2,4),n,0,1.1,0,0,Math.PI/4,0,1.4,1,1),D(N(.1,2.3,.1),5914672,0,1.15,0)])}function wc(n=6,e=5,t=9067066,i=9079434){let s=[];for(let a of[-1,1])for(let r of[-1,1])s.push(D(N(.25,3,.25),4861984,a*(n/2-.3),1.5,r*(e/2-.3)));return s.push(D(N(n,.25,e),6965802,0,3,0)),s.push(D(N(n,2.4,e),t,0,4.3,0)),s.push(D(N(n+.8,.12,e+.8),i,0,5.7,0,0,0,.12)),s.push(D(N(1,1.8,.1),2759184,0,4,e/2+.02)),Fe(s)}function i0(){return Fe([D(N(1.2,1.2,1.2),8018480,0,.6,0),D(N(1.2,1.2,1.2),6965800,1.3,.6,.1,0,.2,0),D(N(1.1,1.1,1.1),8018480,.6,1.75,0,0,.5,0)])}function Ac(){let n=[];for(let e=0;e<5;e++)for(let t=0;t<2;t++)n.push(D(N(.7,.35,.45),10127962,-1.5+e*.72+t*.3,.18+t*.36,0));return Fe(n)}function n0(n=3824186){return Fe([D(xt(.35,.35,1,10),n,0,.5,0),D(xt(.36,.36,.06,10),2236962,0,.75,0),D(xt(.36,.36,.06,10),2236962,0,.25,0)])}function Cc(n=3820074){let e=[];e.push(D(N(2,.9,4.2),n,0,1,0)),e.push(D(N(1.9,.7,1.8),Xp(n,.9),0,1.8,.4)),e.push(D(N(1.8,.55,.06),8954032,0,1.85,-.52));for(let t of[-1,1])for(let i of[-1.3,1.4])e.push(D(xt(.45,.45,.35,10),1118481,t*1,.45,i,0,0,Math.PI/2));return e.push(D(N(.3,.2,.05),16777164,-.6,1.2,-2.12)),e.push(D(N(.3,.2,.05),16777164,.6,1.2,-2.12)),Fe(e)}function Yu(n=6957610){let e=[];e.push(D(N(2.4,1.9,2.2),n,0,1.6,-2.8)),e.push(D(N(2.2,.6,.06),8954032,0,2.1,-3.92)),e.push(D(N(2.5,2.2,5.2),5921354,0,1.9,1));for(let t of[-1,1])for(let i of[-2.8,0,2.6])e.push(D(xt(.55,.55,.4,10),1118481,t*1.15,.55,i,0,0,Math.PI/2));return Fe(e)}function s0(n=8018490){return Fe([D(N(1.6,.6,7),n,0,.3,0),D(Xt(.8,1.6,4),n,0,.3,-4.2,-Math.PI/2,Math.PI/4,0,1,1,.4),D(N(.4,.5,.5),2236962,0,.7,3.2)])}function Rc(){let n=new Kt,e=new Be(Fe([D(qt(1.6,1),3815994,0,0,0,0,0,0,1,.9,1.6),D(N(.5,.5,6),3815994,0,.3,4.5),D(N(.1,1.4,.8),3815994,0,1,7.4),D(qt(1,1),2241348,0,.3,-1.6,0,0,0,1,.8,.9),D(N(.1,.1,3),1118481,-1,-1.5,0),D(N(.1,.1,3),1118481,1,-1.5,0),D(N(.1,.6,.1),1118481,-1,-1.2,0),D(N(.1,.6,.1),1118481,1,-1.2,0),D(N(.4,.12,.7),1118481,-1.6,-.4,-.5),D(N(.4,.12,.7),1118481,1.6,-.4,-.5)]),Ht),t=new Be(Fe([D(N(11,.06,.35),1381653,0,0,0),D(N(.35,.06,11),1381653,0,0,0),D(xt(.15,.15,.5),1381653,0,-.2,0)]),Ht);t.position.y=1.55;let i=new Be(Fe([D(N(.05,2,.2),1381653,0,0,0)]),Ht);return i.position.set(.3,1,7.4),n.add(e,t,i),n.userData={rotor:t,tail:i},n}function Pc(n,e){let t=document.createElement("canvas");t.width=t.height=96;let i=t.getContext("2d"),s=r=>"#"+r.toString(16).padStart(6,"0");if(i.fillStyle="#1b1b1b",i.fillRect(0,0,96,96),!n)return i.fillStyle="#c8a050",i.font="bold 44px sans-serif",i.textAlign="center",i.fillText((e||"?")[0],48,64),t.toDataURL();i.fillStyle=s(n.top??4876851),i.fillRect(14,70,68,30),i.fillStyle=s(n.skin??10118724),i.fillRect(40,58,16,14),i.fillRect(26,18,44,46),i.fillStyle=s(n.hair??1118481),i.fillRect(26,14,44,10),n.longHair&&(i.fillRect(20,20,8,50),i.fillRect(68,20,8,50)),i.fillStyle="#111",i.fillRect(34,36,8,5),i.fillRect(54,36,8,5),n.glasses&&i.fillRect(30,34,36,8),n.beard&&(i.fillStyle=s(n.hair??1118481),i.fillRect(26,52,44,12)),n.mustache&&(i.fillStyle=s(n.hair??1118481),i.fillRect(38,50,20,4));let a=s(n.hatColor??3355443);if((n.hat==="boina"||n.hat==="panoleta"||n.hat==="gorra"||n.hat==="quepis"||n.hat==="casco")&&(i.fillStyle=a,i.fillRect(22,8,52,14),n.hat==="gorra"&&i.fillRect(22,20,30,5)),(n.hat==="aguadeno"||n.hat==="vueltiao")&&(i.fillStyle=a,i.fillRect(8,16,80,6),i.fillRect(28,2,40,16),i.fillStyle="#111",i.fillRect(28,12,40,4)),n.hat==="corona"){i.fillStyle=a,i.fillRect(24,10,48,8);for(let r=0;r<6;r++)i.fillStyle=r%2?"#e0c020":"#2080d0",i.fillRect(26+r*8,0,4,12)}return n.hat==="turbante"&&(i.fillStyle=a,i.beginPath(),i.ellipse(48,14,28,14,0,0,Math.PI*2),i.fill()),n.extra==="corbata"&&(i.fillStyle="#eee",i.fillRect(40,72,16,24),i.fillStyle="#7a1010",i.fillRect(45,72,6,24)),t.toDataURL()}var At=null,ji=null,un=null,Cn=null,Ic=null,Dc=[],Lc=null,Nc={vol:.8,music:.5};function Fs(){if(At){At.state==="suspended"&&At.resume();return}try{At=new(window.AudioContext||window.webkitAudioContext),ji=At.createGain(),ji.gain.value=Nc.vol,ji.connect(At.destination),un=At.createGain(),un.connect(ji),Cn=At.createGain(),Cn.gain.value=Nc.music*.5,Cn.connect(ji),Ic=At.createBuffer(1,At.sampleRate*2,At.sampleRate);let n=Ic.getChannelData(0);for(let e=0;e<n.length;e++)n[e]=Math.random()*2-1}catch{At=null}}function r0(n,e){Nc.vol=n,Nc.music=e,ji&&(ji.gain.value=n),Cn&&(Cn.gain.value=e*.5)}function Ci(n,e,t,i,s,a=.001,r=un,o=0){if(!At)return;let l=At.currentTime+o,c=At.createBufferSource();c.buffer=Ic,c.playbackRate.value=.8+Math.random()*.4;let h=At.createBiquadFilter();h.type=e,h.frequency.value=t,h.Q.value=i;let u=At.createGain();return u.gain.setValueAtTime(1e-4,l),u.gain.exponentialRampToValueAtTime(s,l+a),u.gain.exponentialRampToValueAtTime(1e-4,l+n),c.connect(h),h.connect(u),u.connect(r),c.start(l,Math.random()),c.stop(l+n+.05),{f:h,g:u,t:l}}function pi(n,e,t="sine",i=.2,s=null,a=un,r=0){if(!At)return;let o=At.currentTime+r,l=At.createOscillator();l.type=t,l.frequency.setValueAtTime(n,o),s&&l.frequency.exponentialRampToValueAtTime(s,o+e);let c=At.createGain();c.gain.setValueAtTime(1e-4,o),c.gain.exponentialRampToValueAtTime(i,o+.005),c.gain.exponentialRampToValueAtTime(1e-4,o+e),l.connect(c),c.connect(a),l.start(o),l.stop(o+e+.05)}var a0={beretta92:[.16,2200,.5],ak47:[.22,1500,.7],galil:[.2,1700,.65],m4a1:[.18,1900,.6],mini_uzi:[.12,2400,.45],remington870:[.35,900,.9],dragunov:[.45,1100,.9],m60:[.24,1200,.75],rpg7:[.6,500,.9]};function Fc(n,e=0){if(!At)return;let t=a0[n]||a0.ak47,i=Math.max(.05,1-e/160),s=Math.max(500,t[1]*(1-e/220));Ci(t[0],"lowpass",s,.8,t[2]*i),pi(140-Math.random()*30,t[0]*.8,"triangle",.35*i,50),n==="remington870"&&Ci(.12,"bandpass",1800,2,.15*i,.001,un,.35)}function o0(){Ci(.18,"bandpass",2500,1.5,.25,.04)}function $u(n=!1){pi(n?1400:900,.07,"square",.08)}function l0(){Ci(.2,"lowpass",600,1,.4),pi(90,.2,"sine",.3,50)}function c0(){Ci(.05,"highpass",3e3,1,.25),Ci(.05,"highpass",2500,1,.25,.001,un,.35),Ci(.07,"bandpass",1500,2,.3,.001,un,.7)}function h0(){pi(2e3,.03,"square",.06)}function u0(n=0){if(!At)return;let e=Math.max(.08,1-n/200);Ci(1.6,"lowpass",700,.7,1*e,.005),pi(70,1,"sine",.8*e,25),Ci(.4,"highpass",2e3,.5,.3*e)}function Zu(){pi(660,.08,"triangle",.15),pi(990,.12,"triangle",.15,null,un,.07)}function Uc(){pi(520,.05,"triangle",.08)}function ls(){[523,659,784,1046].forEach((n,e)=>pi(n,.25,"triangle",.15,null,un,e*.09))}function d0(n){n?[660,880].forEach((e,t)=>pi(e,.2,"sine",.12,null,un,t*.1)):[330,247].forEach((e,t)=>pi(e,.25,"sawtooth",.06,null,un,t*.12))}function f0(){At&&Ci(3,"lowpass",250,.6,.7,.3)}function p0(n){Ci(.06,n?"bandpass":"lowpass",n?900:350,1,.06)}function Ju(){pi(1200,.06,"square",.05)}function m0(n){if(Ku(),!At)return;let e=n.biome,t=n.weather==="lluvia"||n.weather==="tormenta",i=(a,r,o)=>{let l=At.createBufferSource();l.buffer=Ic,l.loop=!0;let c=At.createBiquadFilter();c.type=r,c.frequency.value=a;let h=At.createGain();h.gain.value=o,l.connect(c),c.connect(h),h.connect(ji),l.start(),Dc.push(l)};t&&i(2500,"bandpass",.12),(e==="desierto"||e==="paramo"||e==="llanos")&&i(400,"lowpass",.08),(e==="caribe"||e==="isla")&&i(500,"lowpass",.07),e==="ciudad"&&i(180,"lowpass",.1),(e==="selva"||e==="pacifico"||e==="cafetero")&&i(4200,"highpass",.02);let s=setInterval(()=>{if(!(!At||Math.random()<.4))if(e==="selva"||e==="pacifico"||e==="cafetero"||e==="llanos"){let a=1400+Math.random()*1800,r=2+Math.floor(Math.random()*4);for(let o=0;o<r;o++)pi(a*(1+(Math.random()-.5)*.2),.09,"sine",.03,a*1.3,ji,o*.13);Math.random()<.12&&e==="selva"&&Ci(1.4,"bandpass",380,4,.08,.3,ji)}else e==="ciudad"&&Math.random()<.3?pi(600,.4,"square",.015,900,ji):(e==="caribe"||e==="isla")&&Ci(2.5,"lowpass",700,.5,.1,1,ji)},2200);Dc.push({stop:()=>clearInterval(s)})}function Ku(){Dc.forEach(n=>{try{n.stop()}catch{}}),Dc=[]}function Jr(n="menu"){if(Kr(),!At)return;let e=n==="combat"?112:96,t=60/e,i=0,s=n==="menu"?[55,55,82.4,73.4,55,55,65.4,61.7]:[49,49,58.3,55,49,49,65.4,61.7];Lc=setInterval(()=>{if(!At)return;let a=i++%16;a%4===0&&pi(60,.18,"sine",.5,40,Cn),a%2===1&&Ci(.06,"highpass",5e3,1,.18,.002,Cn),a%4===2&&Ci(.12,"bandpass",900,1.5,.15,.002,Cn),a%2===0&&pi(s[a/2%8],t*.9,"triangle",.22,null,Cn),n==="menu"&&a%8===4&&pi([330,392,440,494][Math.floor(Math.random()*4)],t*1.5,"sine",.05,null,Cn)},t*500)}function Kr(){Lc&&clearInterval(Lc),Lc=null}var jy={...Nu,...Uu};function Qr(n,e){let t=$p[Ia[e||n.role||"guerrillero"].uniform],i=n.look||{};return{...t,skin:i.skin??9263675,hair:i.hair??1709072,hat:(e||n.role)==="soldado"&&!["casco","gorra","boina"].includes(i.hat)?t.hat:i.hat??t.hat,hatColor:(e||n.role)==="soldado"&&!["casco","gorra","boina"].includes(i.hat)?t.hatColor:i.hatColor??t.hatColor,beard:!!i.beard,female:!!i.female,longHair:!!i.female}}var $=n=>document.getElementById(n),vt=n=>String(n).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),Yy={"Sargento Ortega":"sargento_ortega","Pecas Rojas":"soldado_rojas","Comandante Ara\xF1a":"comandante_arana",Marcos:"marcos","Dra. In\xE9s":"la_doctora","Capitana Restrepo":"capitana_restrepo","Don Aurelio":"el_patron","Taita Uriel":"taita_uriel","Profe Yolanda":"profe_yolanda","Coronel Vargas":"coronel_vargas","Buitre Salcedo":"buitre_salcedo","Senador V\xE9lez":"senador_velez",Luc\u00EDa:"lucia"},g0={1:"#4f8a34",2:"#2f8a8a",3:"#c06a2a",4:"#d0a020",5:"#a83a3a"},$y={dia:"D\xEDa",amanecer:"Amanecer",atardecer:"Atardecer",noche:"Noche"},Zy={claro:"despejado",lluvia:"lluvia",niebla:"niebla",tormenta:"tormenta"},Oc=["Ag\xE1chate (C) para que te detecten m\xE1s tarde.","Los enemigos con \u2691 se rindieron: perdonarlos sube tu Humanidad.","El machete elimina en silencio a quien no te ha visto.","Usa la mira (clic derecho) para disparar con precisi\xF3n.","Las granadas sacan a los enemigos de su cobertura.","Herir civiles baja tu Humanidad y la confianza de los Civiles.","Tus decisiones deciden cu\xE1l de los 5 finales vives.","El diamante dorado se\xF1ala tu siguiente objetivo."],Bc=class{constructor(e){this.canvas=e,this.r=new wa({canvas:e,antialias:!0,alpha:!0}),this.r.setPixelRatio(Math.min(2,devicePixelRatio)),this.scene=new nn,this.cam=new Jt(35,1,.1,50),this.scene.add(new Bn(16777215,4210736,1.6));let t=new zn(16777215,2);t.position.set(2,4,3),this.scene.add(t);let i=new Be(new fr(1.2,32),new Wt({color:2763300}));i.rotation.x=-Math.PI/2,this.scene.add(i),this.obj=null,this.spin=0,this.kind="human"}set(e,t="human"){this.obj&&this.scene.remove(this.obj),this.obj=e,this.kind=t,e&&this.scene.add(e),t==="human"?(this.cam.position.set(0,1.25,4.2),this.cam.lookAt(0,.95,0)):(this.cam.position.set(0,1.25,2.4),this.cam.lookAt(0,1,0))}render(e){let t=this.canvas.clientWidth,i=this.canvas.clientHeight;!t||!i||(this.canvas.width!==Math.floor(t*this.r.getPixelRatio())&&(this.r.setSize(t,i,!1),this.cam.aspect=t/i,this.cam.updateProjectionMatrix()),this.spin+=e*.7,this.obj&&(this.obj.rotation.y=this.spin,this.kind==="human"&&Zr(this.obj,e,0,"aim",0)),this.r.render(this.scene,this.cam))}},zc=class{constructor(e){this.app=e,this.save=e.save,this.hudCache={},this.toastT=0,this.buildTitle(),this.buildCreator(),this.buildMapUI(),this.buildSettings(),this.buildPause(),this.buildCodex(),$("btnControls").onclick=()=>this.show("controls",!0),$("ctClose").onclick=()=>this.hide("controls"),$("pControls").onclick=()=>this.show("controls",!0);let t=$("embers");for(let i=0;i<40;i++){let s=document.createElement("i");s.style.left=Math.random()*100+"%",s.style.animationDuration=5+Math.random()*8+"s",s.style.animationDelay=-Math.random()*10+"s";let a=2+Math.random()*4;s.style.width=s.style.height=a+"px",t.appendChild(s)}document.addEventListener("click",i=>{i.target.tagName==="BUTTON"&&Uc()})}askConfirm(e){return new Promise(t=>{$("confirmTxt").textContent=e,$("confirmBox").classList.add("on"),$("confirmYes").onclick=()=>{$("confirmBox").classList.remove("on"),t(!0)},$("confirmNo").onclick=()=>{$("confirmBox").classList.remove("on"),t(!1)}})}show(e,t=!1){t||document.querySelectorAll(".screen.on").forEach(i=>{i.id!==e&&i.classList.remove("on")}),$(e).classList.add("on")}hide(e){$(e).classList.remove("on")}buildTitle(){$("btnContinue").onclick=()=>{Fs(),this.app.openMap()},$("btnNew").onclick=async()=>{Fs(),!(this.save.started&&!await this.askConfirm("\xBFEmpezar de nuevo? Se borrar\xE1 el progreso de la campa\xF1a actual."))&&this.openCreator()},$("btnCodex").onclick=()=>{Fs(),this.openCodex()},$("btnSettings").onclick=()=>this.openSettings()}refreshTitle(){$("btnContinue").style.display=this.save.started?"":"none",$("btnNew").className=this.save.started?"":"primary"}buildCreator(){let e=[13212534,11895902,10118724,9263675,6963240,4860956],t=this.cr={role:"guerrillero",skin:9263675,hair:1709072,hat:"panoleta",hatColor:8003359,beard:!1,female:!1},i=$("cRole");i.innerHTML="",Object.entries(Ia).forEach(([r,o])=>{let l=document.createElement("button");l.dataset.role=r,l.innerHTML=`<b>${o.short}</b><small>${o.desc}</small>`,l.onclick=()=>{t.role=r,this.syncCreator()},i.appendChild(l)});let s=$("cSkin");s.innerHTML="",e.forEach((r,o)=>{let l=document.createElement("button");l.className="swatch"+(r===t.skin?" sel":""),l.style.background="#"+r.toString(16).padStart(6,"0"),l.setAttribute("aria-label","tono "+(o+1)),l.onclick=()=>{t.skin=r,s.querySelectorAll("button").forEach(c=>c.classList.remove("sel")),l.classList.add("sel"),this.updateCreator()},s.appendChild(l)});let a=$("cBody");a.innerHTML="",[["m","Hombre"],["f","Mujer"],["b","Barba"]].forEach(([r,o])=>{let l=document.createElement("button");l.textContent=o,l.dataset.k=r,l.onclick=()=>{r==="b"?t.beard=!t.beard:t.female=r==="f",t.female&&(t.beard=!1),this.syncCreator()},a.appendChild(l)}),this.diffButtons($("cDiff"),()=>this.creatorDiff,r=>this.creatorDiff=r),$("cBack").onclick=()=>{this.creatorOpen=!1,this.show("title")},$("cGo").onclick=()=>{let r=$("cName").value.trim()||(t.role==="soldado"?"R\xEDos":"Ceniza");this.save.reset(!0,t.role),this.save.started=!0,this.save.name=r,this.save.look={skin:t.skin,hair:t.hair,hat:t.hat,hatColor:t.hatColor,beard:t.beard,female:t.female},this.save.difficulty=this.creatorDiff,this.save.persist(),this.creatorOpen=!1,this.app.openMap(!0)}}syncCreator(){let e=this.cr;[...$("cRole").children].forEach(a=>a.classList.toggle("sel",a.dataset.role===e.role)),[...$("cBody").children].forEach(a=>a.classList.toggle("sel",a.dataset.k==="b"?e.beard:a.dataset.k==="f"===e.female)),$("cNameLbl").textContent=e.role==="soldado"?"Apellido (as\xED te llaman en el batall\xF3n)":"Nombre de guerra";let t=$("cName");(t.value==="Ceniza"||t.value==="R\xEDos"||!t.value)&&(t.value=e.role==="soldado"?"R\xEDos":"Ceniza");let i=e.role==="soldado"?[["casco","Casco",5991237],["gorra","Gorra",4871734],["boina","Boina",2767402]]:[["panoleta","Pa\xF1oleta roja",8003359],["boina","Boina",1907997],["gorra","Gorra",3818536],["vueltiao","Vueltiao",15260864],["none","Nada",0]];i.some(a=>a[0]===e.hat)||(e.hat=i[0][0],e.hatColor=i[0][2]);let s=$("cHat");s.innerHTML="",i.forEach(([a,r,o])=>{let l=document.createElement("button");l.textContent=r,a===e.hat&&l.classList.add("sel"),l.onclick=()=>{e.hat=a,e.hatColor=o,this.syncCreator()},s.appendChild(l)}),this.updateCreator()}diffButtons(e,t,i){e.innerHTML="",Pa.forEach((s,a)=>{let r=document.createElement("button");r.innerHTML=`<b>${s.name}</b><small>${s.desc}</small>`,r.onclick=()=>{i(a),[...e.children].forEach((o,l)=>o.classList.toggle("sel",l===a))},e.appendChild(r)}),[...e.children].forEach((s,a)=>s.classList.toggle("sel",a===t()))}openCreator(){this.creatorDiff=1,this.diffButtons($("cDiff"),()=>this.creatorDiff,e=>this.creatorDiff=e),this.show("creator"),this.creatorOpen=!0,this.cPrev||(this.cPrev=new Bc($("creatorView"))),this.syncCreator()}updateCreator(){let e=this.cr,t=Na(Qr({look:e,role:e.role},e.role));Ns(t,e.role==="soldado"?"galil":"ak47"),this.cPrev?.set(t)}buildMapUI(){$("mBack").onclick=()=>this.app.openTitle(),$("dcClose").onclick=()=>{$("deptCard").classList.remove("on"),this.app.map.selected=null},$("dcPlay").onclick=()=>{let e=this.save.levels.find(t=>t.id===this.app.map.selected);e&&this.app.playLevel(e)},$("mFactions").onclick=()=>{this.openCodex("facciones")},$("chapList").innerHTML=Du.map(e=>`<div><span style="background:${g0[e.id]}"></span><b>Cap. ${e.id}</b> ${e.name}</div>`).join("")+'<div class="dim" style="margin-top:6px">Toca un departamento. Arrastra para girar.</div>'}refreshMap(){let e=this.save;$("kHonor").textContent=Math.round(e.honor),$("mHonor").style.width=e.honor+"%",$("kHum").textContent=Math.round(e.hum),$("mHum").style.width=e.hum+"%"}showDept(e){let t=this.save.levels,i=t.find(u=>u.id===e);if(!i)return;let s=t.indexOf(i),a=this.save,r=a.levelIndexAvailable(s),o=a.completed[i.id],l=Du[i.chapter-1];$("dcChap").innerHTML=`<span style="color:${g0[i.chapter]}">Cap\xEDtulo ${i.chapter} \xB7 ${l.name}</span> \xB7 Misi\xF3n ${s+1}/33`,$("dcTitle").textContent=`${i.dept}: ${i.title}`,$("dcMeta").textContent=`${i.capital} \xB7 ${_c[i.biome].name} \xB7 ${$y[i.time]}, ${Zy[i.weather]} \xB7 Dificultad ${"\u2620".repeat(i.skull)}`,$("dcObj").innerHTML=`<b>Objetivo:</b> ${vt(qn[i.obj.type]({n:i.obj.n,t:i.obj.t,boss:i.obj.boss}))}`;let c=[i.e,i.e2].filter(Boolean).map(u=>`<span style="color:${Ls[u[0]].css}">${Ls[u[0]].name}</span>`).join(" y ");$("dcInfo").innerHTML=`Enemigos: ${c}${i.unlock?` \xB7 Desbloquea: <b>${Bt[i.unlock].name}</b>`:""}${r?"":'<br><b style="color:#e04a3a">Bloqueado:</b> completa la misi\xF3n anterior.'}`,$("dcStars").textContent=o?"\u2605".repeat(o.stars)+"\u2606".repeat(3-o.stars):"",$("dcPlay").disabled=!r,$("dcPlay").textContent=o?"Repetir":"Jugar historia";let h=La.filter(u=>u.dept===e);$("dcOps").innerHTML=h.length?'<div style="font-size:12px;color:var(--gold);letter-spacing:.06em">OPERACIONES HIST\xD3RICAS</div>'+h.map((u,d)=>`<div class="op"><span>${vt(u.name)} <span class="dim">\xB7 ${vt(u.date.replace(/.* de (\d{4})$/,"$1"))}</span>${a.opsDone[u.id]?` <span style="color:var(--gold)">${"\u2605".repeat(a.opsDone[u.id])}</span>`:""}</span><button data-op="${d}">${u.playable?"\u25B6 Operaci\xF3n":"\u{1F4D6} Memoria"}</button></div>`).join(""):"",$("dcOps").querySelectorAll("button").forEach(u=>u.onclick=()=>{let d=h[+u.dataset.op];this.showOpCard(d,null)}),$("deptCard").classList.add("on")}showOpCard(e,t,i=!1){let s=e.game?Xn[e.game.side]:null,a=e.game?[e.game.enemies,e.game.e2].filter(Boolean).map(r=>Xn[r[0]].name).join(" y "):"";$("opBody").innerHTML=`<div class="dim" style="font-size:12px;letter-spacing:.1em;text-transform:uppercase">${i?"Memoria \xB7 ":""}${vt(e.kind)}</div>
      <h2>${vt(e.name)}</h2><div class="meta">${vt(e.date)} \xB7 ${vt(e.place)}</div>
      <p>${vt(e.summary)}</p><p class="toll">${vt(e.toll)}</p><p class="dim">${vt(e.memory)}</p>
      ${e.playable&&!i?`<p style="font-size:13px"><b>En el juego:</b> juegas del lado de <span style="color:${s.css}">${vt(s.name)}</span>${a?` contra ${vt(a)}`:""}. ${vt(qn[e.game.obj.type]({...e.game.obj,boss:e.game.obj.boss}))}.</p>`:""}
      <p class="dim" style="font-size:12px">${e.playable?"Recreaci\xF3n jugable simplificada e inspirada en hechos reales. Ning\xFAn personaje del juego representa a una persona real.":"Ficha de memoria: por respeto a las v\xEDctimas este hecho no tiene misi\xF3n de combate."}</p>
      <div class="src"><span class="dim" style="font-size:12px">Fuentes:</span>${e.sources.map(r=>`<a href="${vt(r)}" target="_blank" rel="noopener">${vt(r.replace(/^https?:\/\/(www\.)?/,"").split("/")[0])}</a>`).join("")}</div>
      <div class="row" style="justify-content:flex-end;margin-top:12px"><button id="opClose">${i?"Volver al mapa":"Cerrar"}</button>${e.playable&&!i?'<button class="primary" id="opPlay">Jugar operaci\xF3n</button>':""}</div>`,this.show("opCard",!0),$("opClose").onclick=()=>{this.hide("opCard"),t&&t()},$("opPlay")&&($("opPlay").onclick=()=>{this.hide("opCard"),this.hide("codex"),this.codexOpen=!1,this.app.playOperation(e)})}async dialogue(e,t,i=null,s=!0){this.show("dialog"),$("dlgDept").textContent=s?`${e.dept} \xB7 ${e.capital}`:"",$("dlgTitle").textContent=s?e.title:"";for(let[a,r]of t)await this.say(a,r);return i?await this.ask(i,e):null}portrait(e){let t=Yy[e];return t?Pc(Ra.find(i=>i.id===t).look,e):e==="Ceniza"?Pc(Qr(this.save),e):Pc(null,e==="Narrador"?"\u2026":e)}say(e,t){return new Promise(i=>{let s=e==="Ceniza"?this.save.name:e;$("dlgWho").textContent=s,$("dlgImg").src=this.portrait(e),$("dlgOpts").innerHTML="",$("dlgTimer").style.width="0";let a=t.replace(/Ceniza/g,this.save.name),r=$("dlgTxt");r.textContent="";let o=0,l=!1,c=$("dlgNext");c.style.display="";let h=setInterval(()=>{o+=2,r.textContent=a.slice(0,o),o>=a.length&&(clearInterval(h),l=!0)},18),u=()=>{if(!l){clearInterval(h),r.textContent=a,l=!0;return}f(),i()},d=p=>{(p.code==="Enter"||p.code==="Space")&&(p.preventDefault(),u())},f=()=>{c.onclick=null,$("dialog").onclick=null,window.removeEventListener("keydown",d)};c.onclick=p=>{p.stopPropagation(),u()},$("dialog").onclick=()=>u(),window.addEventListener("keydown",d)})}ask(e,t){return new Promise(i=>{$("dlgWho").textContent=e.who,$("dlgImg").src=this.portrait(e.who),$("dlgTxt").textContent=e.text.replace(/Ceniza/g,this.save.name),$("dlgNext").style.display="none",$("dialog").onclick=null;let s=$("dlgOpts");s.innerHTML="";let a=30*Pa[this.save.difficulty].decisionTime,r=a,o=!1,l=u=>{o||(o=!0,clearInterval(h),s.innerHTML="",i(u))};e.opts.forEach((u,d)=>{let f=[];if(u.hum&&f.push(`Humanidad ${u.hum>0?"\u2191":"\u2193"}`),u.honor&&f.push(`Honor ${u.honor>0?"\u2191":"\u2193"}`),u.fac)for(let[g,m]of Object.entries(u.fac))f.push(`${Ls[g].name} ${m>0?"\u2191":"\u2193"}`);let p={aliado:"+1 aliado",menos:"menos enemigos",municion:"+munici\xF3n",botiquin:"+botiquines",alerta:"enemigos alerta",granadas:"+granadas"}[u.mod];p&&f.push(p);let _=document.createElement("button");_.innerHTML=`${d+1}. ${vt(u.t)}${f.length?`<small>${f.join(" \xB7 ")}</small>`:""}`,_.onclick=g=>{g.stopPropagation(),l(d)},s.appendChild(_)});let c=u=>{let d=+u.key;d>=1&&d<=e.opts.length&&(window.removeEventListener("keydown",c),l(d-1))};window.addEventListener("keydown",c);let h=setInterval(()=>{r-=.1,$("dlgTimer").style.width=Math.max(0,r/a*100)+"%",r<=0&&(window.removeEventListener("keydown",c),l(Math.min(1,e.opts.length-1)))},100)})}showHUD(e){$("hud").classList.toggle("on",e)}clearToasts(){$("toast").style.opacity=0,$("ktoast").style.opacity=0,$("prompt").style.display="none",this._pr=null,$("objList").style.display="none"}toast(e,t=3){let i=$("toast");i.textContent=e,i.style.opacity=1,clearTimeout(this._tt),this._tt=setTimeout(()=>i.style.opacity=0,t*1e3)}karmaToast(e,t,i){if(!e)return;let s=$("ktoast");s.innerHTML=`<b style="color:${i?"#5fbf4a":"#e04a3a"}">${vt(e)}</b><br><span class="dim">${vt(t)}</span>`,s.style.opacity=1,clearTimeout(this._kt),this._kt=setTimeout(()=>s.style.opacity=0,3e3)}hitmarker(e,t){let i=$("hit");i.className=e||t?"head":"",i.style.opacity=1,clearTimeout(this._ht),this._ht=setTimeout(()=>i.style.opacity=0,t?300:120)}damage(e,t){let i=$("dmg");i.style.boxShadow=`inset 0 0 140px ${40+e*60}px rgba(200,0,0,${.35+e*.35})`,clearTimeout(this._dt),this._dt=setTimeout(()=>i.style.boxShadow="inset 0 0 120px 40px rgba(200,0,0,0)",220);let s=$("dmgdir");s.style.transform=`rotate(${-t}rad)`,s.style.opacity=1,clearTimeout(this._dd),this._dd=setTimeout(()=>s.style.opacity=0,600)}scope(e){this._scope!==e&&(this._scope=e,$("scope").style.display=e?"block":"none",$("cross").style.display=e?"none":"block")}prompt(e,t){let i=$("prompt");if(!e){this._pr&&(i.style.display="none",this._pr=null);return}this._pr!==e&&(this._pr=e,i.style.display="block",$("promptTxt").textContent=(this.app.input.usingTouch?"\u270B ":"[E] ")+e),$("promptBar").style.width=t*100+"%",$("promptBar").parentElement.style.display=t>0?"block":"none"}objective(e,t){this.hudCache.obj!==e&&(this.hudCache.obj=e,$("objtxt").textContent=e),this.hudCache.prog!==t&&(this.hudCache.prog=t,$("objprog").textContent=t)}toggleObjectives(e){let t=$("objList");if(t.style.display==="block"){t.style.display="none";return}let i=e.level,s=this.save;t.innerHTML=`<h3>${vt(i.dept)}: ${vt(i.title)}</h3><p>${vt($("objtxt").textContent)} <b>${vt($("objprog").textContent)}</b></p><p class="dim">Enemigos restantes: ${e.remainingEnemies()} \xB7 Bajas: ${e.stats.kills} \xB7 Perdonados: ${e.stats.spared}</p><p>Honor ${Math.round(s.honor)} \xB7 Humanidad ${Math.round(s.hum)}</p><p class="dim" style="font-size:12px">Pulsa Tab / \u{1F4CB} para cerrar.</p>`,t.style.display="block"}updateHUD(e){let t=e.player,i=t.weapons[t.cur],s=Bt[i],a=this.hudCache,r=e.diff.noHud,o=Math.ceil(t.hp);a.hp!==o&&(a.hp=o,$("hpnum").textContent=r?"":o,$("hpbar").firstElementChild.style.width=o+"%");let l=Math.round(t.stamina);a.st!==l&&(a.st=l,$("stbar").firstElementChild.style.width=l+"%"),a.med!==t.medkits&&(a.med=t.medkits,$("nmed").textContent=t.medkits),a.gren!==t.grenades&&(a.gren=t.grenades,$("ngren").textContent=t.grenades);let c=t.crouch?"Agachado":t.sprinting?"Corriendo":"";a.stance!==c&&(a.stance=c,$("stance").textContent=c),a.w!==i&&(a.w=i,$("wname").textContent=`${t.cur+1}. ${s.name}`);let h=t.ammo[i],u=s.mag?`${h.mag}<small> / ${e.infAmmo?"\u221E":h.res}</small>`:"\u2014";a.am!==u&&(a.am=u,$("wammo").innerHTML=u);let d=t.reloadT>0?"Recargando\u2026":s.mag&&h.mag===0?h.res?"Recarga (R)":"Sin munici\xF3n":"";a.rl!==d&&(a.rl=d,$("reloadTxt").textContent=d);let f=$("bossbar"),p=e.boss&&e.boss.alive&&(e.boss.state==="combat"||e.boss.pos.distanceTo(t.pos)<45)?e.boss:e.heli&&e.heli.alive&&e.heli.active?e.heli:null;p?(f.style.display="block",$("bossname").textContent=p===e.heli?"Helic\xF3ptero de Los Halcones":p.name,$("bossfill").style.width=Math.max(0,p.hp/p.maxHp*100)+"%"):f.style.display="none";let _=$("mini");_.style.display=r?"none":"block",r||this.drawMini(e,_);let g=$("marker"),m=e.nextObjectivePos();if(m&&!r){let b=new F(m.x,m.y+2,m.z).project(e.camera),T=(b.x*.5+.5)*innerWidth,M=(-b.y*.5+.5)*innerHeight;b.z>1&&(T=innerWidth-T,M=innerHeight-30),T=Math.max(30,Math.min(innerWidth-30,T)),M=Math.max(60,Math.min(innerHeight-40,M)),g.style.display="block",g.style.left=T+"px",g.style.top=M+"px",g.lastElementChild.textContent=Math.round(m.distanceTo(t.pos))+" m"}else g.style.display="none"}drawMini(e,t){let i=t.getContext("2d"),s=t.width,a=t.height,r=e.player,o=1.1,l=s/2,c=a/2;i.clearRect(0,0,s,a),i.save(),i.beginPath(),i.arc(l,c,s/2-1,0,Math.PI*2),i.clip(),i.fillStyle="rgba(20,30,20,.55)",i.fillRect(0,0,s,a);let h=Math.cos(r.yaw),u=Math.sin(r.yaw),d=m=>{let b=m.x-r.pos.x,T=m.z-r.pos.z;return[l+(b*h-T*u)*o,c+(b*u+T*h)*o]},f=(m,b,T=3)=>{let[M,C]=d(m);i.fillStyle=b,i.beginPath(),i.arc(M,C,T,0,Math.PI*2),i.fill()},p=(m,b,T=4)=>{let[M,C]=d(m);i.fillStyle=b,i.fillRect(M-T,C-T,T*2,T*2)};if(e.W.extractMarker.ring.visible&&f(e.W.extract,"#40ff80",5),e.W.sites.defend){let[m,b]=d(e.W.sites.defend);i.strokeStyle="#4a8ad0",i.lineWidth=2,i.beginPath(),i.arc(m,b,16*o,0,Math.PI*2),i.stroke()}e.W.sites.intel?.forEach(m=>!m.done&&p(m.pos,"#f0d040")),e.W.sites.targets?.forEach(m=>!m.done&&p(m.pos,m.armed?"#ff3a3a":"#ff9a30"));for(let m of e.agents)m.alive&&(m.kind==="enemy"?m.surrendered?f(m.pos,"#ffffff",2.5):(m.state==="combat"||m.pos.distanceTo(r.pos)<28||m.boss)&&f(m.pos,m.team==="E2"?"#ff9a3a":"#ff3a3a",m.boss?5:3):m.kind==="ally"?f(m.pos,"#4a9aff",3):m.kind==="hostage"?f(m.pos,"#f0d040",4):f(m.pos,"#d8d0b0",2));e.heli?.alive&&e.heli.active&&f(e.heli.pos,"#ff3a3a",6),i.restore(),i.fillStyle="#fff",i.beginPath(),i.moveTo(l,c-7),i.lineTo(l-5,c+5),i.lineTo(l+5,c+5),i.closePath(),i.fill(),i.fillStyle="#e0b52c",i.font="bold 11px sans-serif",i.textAlign="center";let[_,g]=d({x:r.pos.x,z:r.pos.z-56/o});i.fillText("N",Math.max(8,Math.min(s-8,_)),Math.max(12,Math.min(a-4,g)))}buildPause(){$("pResume").onclick=()=>this.app.resume(),$("pRestart").onclick=()=>this.app.restartLevel(),$("pSettings").onclick=()=>this.openSettings(),$("pQuit").onclick=()=>{this.hide("pause"),this.app.openMap()}}pause(){this.app.pause()}showPause(e){$("pauseInfo").textContent=`${e.level.dept}: ${e.level.title}`,this.show("pause",!0)}buildSettings(){let e=this.save.settings;$("sSens").oninput=t=>{e.sens=+t.target.value,$("sSensV").textContent=e.sens.toFixed(1),this.app.applySettings()},$("sVol").oninput=t=>{e.vol=+t.target.value,this.app.applySettings()},$("sMusic").oninput=t=>{e.music=+t.target.value,this.app.applySettings()},$("sQual").querySelectorAll("button").forEach(t=>t.onclick=()=>{e.quality=+t.dataset.q,this.syncSettings(),this.app.applySettings()}),$("sInv").querySelectorAll("button").forEach(t=>t.onclick=()=>{e.invertY=t.dataset.i==="1",this.syncSettings(),this.app.applySettings()}),$("sAmmo").querySelectorAll("button").forEach(t=>t.onclick=()=>{e.infAmmo=t.dataset.a==="1",this.syncSettings()}),$("sClose").onclick=()=>{this.save.persist(),this.hide("settings")},$("sReset").onclick=async()=>{await this.askConfirm("\xBFBorrar todo el progreso? No se puede deshacer.")&&(this.save.reset(),this.save.persist(),this.hide("settings"),this.app.openTitle())}}syncSettings(){let e=this.save.settings;$("sSens").value=e.sens,$("sSensV").textContent=(+e.sens).toFixed(1),$("sVol").value=e.vol,$("sMusic").value=e.music,$("sQual").querySelectorAll("button").forEach(t=>t.classList.toggle("sel",+t.dataset.q===e.quality)),$("sInv").querySelectorAll("button").forEach(t=>t.classList.toggle("sel",t.dataset.i==="1"==!!e.invertY)),$("sAmmo").querySelectorAll("button").forEach(t=>t.classList.toggle("sel",t.dataset.a==="1"==(e.infAmmo!==!1))),this.diffButtons($("sDiff"),()=>this.save.difficulty,t=>{this.save.difficulty=t})}openSettings(){this.syncSettings(),this.show("settings",!0)}buildCodex(){$("cxClose").onclick=()=>{this.hide("codex"),this.codexOpen=!1};let e=[["personajes","Personajes"],["armas","Armas"],["facciones","Facciones"],["operaciones","Operaciones hist\xF3ricas"],["diario","Diario"]];$("cxTabs").innerHTML="",e.forEach(([t,i])=>{let s=document.createElement("button");s.textContent=i,s.dataset.t=t,s.onclick=()=>this.codexTab(t),$("cxTabs").appendChild(s)})}openCodex(e="personajes"){this.show("codex",!0),this.codexOpen=!0,this.xPrev||(this.xPrev=new Bc($("codexView"))),this.codexTab(e)}codexTab(e){[...$("cxTabs").children].forEach(s=>s.classList.toggle("sel",s.dataset.t===e));let t=$("cxBody"),i=this.save;if($("codexView").style.display=e==="personajes"||e==="armas"?"block":"none",e==="personajes"){t.innerHTML='<div class="clist" id="cxList"></div><div id="cxDesc" style="margin-top:10px;font-size:14px;line-height:1.5"></div>';let s=(a,r)=>{[...$("cxList").children].forEach(h=>h.classList.remove("sel")),r.classList.add("sel");let o=a.id==="protagonista"?Qr(i):a.look,l=Na(o),c={protagonista:"ak47",comandante_arana:"ak47",marcos:"ak47",capitana_restrepo:"galil",coronel_vargas:"m4a1",buitre_salcedo:"remington870",el_patron:"beretta92"}[a.id];c&&Ns(l,c),this.xPrev.set(l),$("cxDesc").innerHTML=`<b style="font-size:17px">${vt(a.id==="protagonista"?`${i.name} \u2014 \u201C${i.name}\u201D`:a.name)}</b><br><span class="dim">${a.role} \xB7 ${a.age} a\xF1os \xB7 ${a.origin} \xB7 <span style="color:${Ls[a.faction].css}">${Ls[a.faction].name}</span></span><p>${vt(a.desc)}</p>`};Ra.forEach((a,r)=>{let o=document.createElement("button");o.textContent=a.id==="protagonista"?`${i.name} (t\xFA)`:a.name,o.onclick=()=>s(a,o),$("cxList").appendChild(o),r===0&&s(a,o)})}else if(e==="armas"){let s=i.unlockedWeapons();t.innerHTML='<div class="clist" id="cxList"></div><div id="cxDesc" style="margin-top:10px;font-size:14px"></div>';let a=(o,l,c)=>`<div class="statbar"><span>${o}</span><div class="bar" style="margin:0"><i style="width:${Math.min(100,l/c*100)}%;background:var(--fire)"></i></div></div>`,r=(o,l)=>{[...$("cxList").children].forEach(f=>f.classList.remove("sel")),l.classList.add("sel");let c=Bt[o],h=Xu(o),u=new Kt;h.rotation.y=Math.PI/2,h.position.set(.2,1,0),h.scale.setScalar(1.4),u.add(h),this.xPrev.set(u,"weapon");let d=this.save.levels.find(f=>f.unlock===o);$("cxDesc").innerHTML=`<b style="font-size:17px">${c.name}</b> <span class="dim">(${c.type})</span><p>${vt(c.desc)}</p>${a("Da\xF1o",c.damage*(c.pellets||1),300)}${a("Cadencia",c.rpm,950)}${a("Alcance",c.range,320)}${a("Precisi\xF3n",c.spread?.1-c.spread:.1,.1)}${a("Cargador",c.mag,100)}<p class="dim">${s.includes(o)?"Disponible":`Se desbloquea en ${d?d.dept:"\u2014"}`}</p>`};Object.keys(Bt).forEach((o,l)=>{let c=document.createElement("button");c.textContent=(s.includes(o)?"":"\u{1F512} ")+Bt[o].name,c.onclick=()=>r(o,c),$("cxList").appendChild(c),l===2&&r(o,c)})}else e==="facciones"?(this.xPrev.set(null),t.innerHTML=Object.entries(Ls).map(([s,a])=>`<div style="margin:8px 0"><b style="color:${a.css}">${a.name}</b> <span class="dim">\u2014 ${Math.round(i.fac[s]??0)}/100</span><div class="bar"><i style="width:${i.fac[s]??0}%;background:${a.css}"></i></div><div class="dim" style="font-size:12px;margin-top:3px">${a.desc}</div></div>`).join("")+`<div style="margin-top:14px"><b>Honor</b> ${Math.round(i.honor)} \xB7 <b>Humanidad</b> ${Math.round(i.hum)}</div><p class="dim" style="font-size:12px">Honor: lealtad, palabra y disciplina. Humanidad: compasi\xF3n con civiles y enemigos. Las facciones recuerdan lo que haces.</p><div style="margin-top:10px"><b>Finales descubiertos:</b> ${i.endings.length?i.endings.map(s=>jy[s]?.name).join(", "):"ninguno todav\xEDa"}</div>`):e==="operaciones"?(this.xPrev.set(null),t.innerHTML='<p class="dim" style="font-size:13px">Hechos reales del conflicto armado. Las marcadas con \u25B6 tienen una misi\xF3n inspirada en ellos.</p><div class="clist" style="max-height:none">'+La.map((s,a)=>`<button data-k="${a}">${s.playable?"\u25B6":"\u{1F4D6}"} <b>${vt(s.name)}</b> <span class="dim">\xB7 ${vt(s.date)} \xB7 ${vt(cn.find(r=>r.id===s.dept).dept)}</span></button>`).join("")+"</div>",t.querySelectorAll("[data-k]").forEach(s=>s.onclick=()=>this.showOpCard(La[+s.dataset.k],null))):(this.xPrev.set(null),t.innerHTML=`<h3 style="font-size:16px">Diario de ${vt(i.name)}</h3>`+(i.journal.length?`<ul class="journal">${i.journal.map(s=>`<li><b>${vt(s.dept)}:</b> ${vt(s.note)}</li>`).join("")}</ul>`:'<p class="dim">A\xFAn no hay entradas. Tus decisiones quedar\xE1n aqu\xED.</p>'))}levelComplete(e){this.app.onLevelComplete(e)}levelFailed(e,t){this.clearToasts(),this.showHUD(!1),this.app.input.showTouch(!1),$("resPanel").innerHTML=`<h2 style="color:#e04a3a">Misi\xF3n fallida</h2><p>${vt(t)}</p><p class="dim">${vt(Oc[Math.floor(Math.random()*Oc.length)])}</p><div class="row" style="justify-content:flex-end;margin-top:14px"><button id="rMap">Volver al mapa</button><button class="primary" id="rRetry">Reintentar</button></div>`,this.show("results",!0),$("rRetry").onclick=()=>{this.hide("results"),this.app.restartLevel()},$("rMap").onclick=()=>{this.hide("results"),this.app.openMap()}}showResults(e,t,i,s){let a=e.stats,r=Math.floor(a.time/60),o=Math.floor(a.time%60),l=a.shots?Math.round(a.hits/a.shots*100):0;$("resPanel").innerHTML=`<div class="dim" style="letter-spacing:.15em;text-transform:uppercase;font-size:12px">${vt(e.level.dept)} \xB7 misi\xF3n cumplida</div><h2>${vt(e.level.title)}</h2>
      <div class="bigstars">${"\u2605".repeat(t)}${"\u2606".repeat(3-t)}</div>
      <div class="stats"><div><b>${r}:${String(o).padStart(2,"0")}</b><small>Tiempo</small></div><div><b>${a.kills}</b><small>Bajas (${a.heads} a la cabeza)</small></div><div><b>${l}%</b><small>Precisi\xF3n</small></div><div><b>${a.spared}</b><small>Enemigos perdonados</small></div><div><b style="color:${a.civHurt?"#e04a3a":"#5fbf4a"}">${a.civHurt}</b><small>Civiles heridos</small></div><div><b>${Math.round(this.save.honor)} / ${Math.round(this.save.hum)}</b><small>Honor / Humanidad</small></div></div>
      ${i?`<p style="color:var(--gold)">\u{1F513} Nueva arma desbloqueada: <b>${Bt[i].name}</b></p>`:""}
      <p class="dim" style="font-size:12px">\u2605 misi\xF3n cumplida \xB7 \u2605 sin civiles heridos ni ejecuciones \xB7 \u2605 r\xE1pido o en dificultad Veterano+</p>
      <div class="row" style="justify-content:flex-end"><button class="primary" id="rNext">Continuar \u25B8</button></div>`,this.show("results",!0),$("rNext").onclick=()=>{this.hide("results"),s()}}async showEnding(e){let t=bc(this.save.role),i=t[e],s=$("ending");this.show("ending"),s.innerHTML=`<div class="dim" style="letter-spacing:.3em;text-transform:uppercase;font-size:12px">Final ${Object.keys(t).indexOf(e)+1} de ${Object.keys(t).length} \xB7 ${vt(i.tone)}</div><h1 style="color:${i.color}">${vt(i.name)}</h1>`+i.text.map(r=>`<p>${vt(r.replace(/Ceniza/g,this.save.name))}</p>`).join("")+'<div id="endBtns" style="margin-top:20px;opacity:0;transition:opacity 1s" class="row"><button id="eCodex">Ver diario</button><button class="primary" id="eMenu">Volver al men\xFA</button></div><p class="dim" style="font-size:12px;margin-top:18px">Tierra en Llamas \xB7 Gracias por jugar. Hay 5 finales: tus decisiones cambian la historia.</p>';let a=s.querySelectorAll("p");for(let r=0;r<a.length-1;r++)await new Promise(o=>setTimeout(o,r?2600:600)),a[r].classList.add("on");a[a.length-1].classList.add("on"),$("endBtns").style.opacity=1,$("eMenu").onclick=()=>this.app.openTitle(),$("eCodex").onclick=()=>this.openCodex("diario")}loading(e){e?($("loadTip").textContent=Oc[Math.floor(Math.random()*Oc.length)],$("loading").classList.add("on")):$("loading").classList.remove("on")}renderPreviews(e){this.creatorOpen&&this.cPrev&&this.cPrev.render(e),this.codexOpen&&this.xPrev&&this.xPrev.render(e)}};var td=512,v0=32,x0=new Rt;function Jy(n,e){let t=n.value;Object.defineProperty(n,"value",{get:()=>t,set:i=>{Gi(e),t=i}})}var eo=class n extends Be{constructor(){let e=n.SkyShader,t=new Bi({name:e.name,uniforms:dc.clone(e.uniforms),vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,side:si,depthWrite:!1});super(new qi(1,1,1),t),Jy(t.uniforms.turbidity,'Sky: "turbidity" has been deprecated. Multiply "mieCoefficient" by turbidity / 2 instead.'),this.isSky=!0,this._noiseTarget=new wi(td,td,{type:ki,format:Sa,depthBuffer:!1,generateMipmaps:!0,minFilter:Hn,magFilter:di,wrapS:Fn,wrapT:Fn});let i=new Ft;i.setAttribute("position",new gt([-1,3,0,-1,-1,0,3,-1,0],3)),i.setAttribute("uv",new gt([0,2,0,0,2,0],2)),this._noiseMesh=new Be(i,new Bi({name:ed.name,vertexShader:ed.vertexShader,fragmentShader:ed.fragmentShader,depthTest:!1,depthWrite:!1})),this._noiseMesh.frustumCulled=!1;let s=new Ts(-1,1,1,-1,0,1),a=this._noiseTarget,r=this._noiseMesh,o=!0;t.uniforms.noiseMap.value=a.texture,t.onBeforeRender=function(c,h,u){o===!0&&(o=!1,l(c,u)),c.getCurrentViewport(x0),t.uniforms.pixelAngle.value=2/(u.projectionMatrix.elements[5]*x0.w),t.uniforms.cameraDirection.value.setFromMatrixColumn(u.matrixWorld,2).negate()};function l(c,h){let u=c.getRenderTarget(),d=c.getActiveCubeFace(),f=c.getActiveMipmapLevel(),p=c.xr.enabled,_=c.shadowMap.autoUpdate;c.xr.enabled=!1,c.shadowMap.autoUpdate=!1,c.setRenderTarget(a),c.render(r,s),c.xr.enabled=p,c.shadowMap.autoUpdate=_,c.setRenderTarget(u,d,f);let g=h.viewport;g!==void 0&&c.state.viewport(g)}}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose(),this._noiseTarget.dispose(),this._noiseMesh.geometry.dispose(),this._noiseMesh.material.dispose()}},ed={name:"SkyNoiseShader",vertexShader:`
		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = vec4( position.xy, 0.0, 1.0 );

		}`,fragmentShader:`
		varying vec2 vUv;

		const float NOISE_CELLS = ${v0}.0;

		// gradient at a lattice corner, wrapped so the texture tiles; sinless hash so every GPU produces the same clouds
		vec2 gradient( vec2 i ) {
			vec3 p = fract( mod( i, NOISE_CELLS ).xyx * vec3( 0.1031, 0.1030, 0.0973 ) );
			p += dot( p, p.yzx + 33.33 );
			return fract( ( p.xx + p.yz ) * p.zy ) * 2.0 - 1.0;
		}

		// 2D gradient noise: isotropic lobes like Perlin at value-noise cost
		float noise( vec2 p ) {
			vec2 i = floor( p );
			vec2 f = fract( p );
			vec2 u = f * f * f * ( f * ( f * 6.0 - 15.0 ) + 10.0 ); // quintic fade
			float a = dot( gradient( i ), f );
			float b = dot( gradient( i + vec2( 1.0, 0.0 ) ), f - vec2( 1.0, 0.0 ) );
			float c = dot( gradient( i + vec2( 0.0, 1.0 ) ), f - vec2( 0.0, 1.0 ) );
			float d = dot( gradient( i + vec2( 1.0, 1.0 ) ), f - vec2( 1.0, 1.0 ) );
			return mix( mix( a, b, u.x ), mix( c, d, u.x ), u.y ) * 1.6; // ~[-1,1]
		}

		void main() {

			gl_FragColor = vec4( noise( vUv * NOISE_CELLS ), 0.0, 0.0, 1.0 );

		}`};eo.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},mieDirectionalGSpread:{value:0},mieColor:{value:new we(.451084,.681483,1)},mieAlbedo:{value:new we(1,1,1)},absorptionScale:{value:1},absorptionColor:{value:new we(.3125,1,.04375)},sunPosition:{value:new F},sunSize:{value:1},cloudScale:{value:2e-4},cloudSpeed:{value:2e-5},cloudCoverage:{value:.4},cloudDensity:{value:.4},cloudElevation:{value:.5},showSunDisc:{value:1},time:{value:0},noiseMap:{value:null},pixelAngle:{value:.001},cameraDirection:{value:new F(0,0,-1)}},vertexShader:`
		uniform vec3 sunPosition;
		uniform float rayleigh;
		uniform float turbidity;
		uniform float mieCoefficient;
		uniform vec3 mieColor;
		uniform vec3 mieAlbedo;
		uniform float absorptionScale;
		uniform vec3 absorptionColor;

		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying vec3 vBetaMExt;
		varying vec3 vSunE;
		varying vec3 vSunFex;

		// constants for atmospheric scattering
		const float pi = 3.141592653589793238462643383279502884197169;

		// wavelength of used primaries, according to preetham
		const vec3 lambda = vec3( 680E-9, 550E-9, 450E-9 );
		// this pre-calculation replaces older TotalRayleigh(vec3 lambda) function:
		// (8.0 * pow(pi, 3.0) * pow(pow(n, 2.0) - 1.0, 2.0) * (6.0 + 3.0 * pn)) / (3.0 * N * pow(lambda, vec3(4.0)) * (6.0 - 7.0 * pn))
		const vec3 totalRayleigh = vec3( 5.804542996261093E-6, 1.3562911419845635E-5, 3.0265902468824876E-5 );

		// mie stuff
		// K coefficient for the primaries
		const float v = 4.0;
		const vec3 K = vec3( 0.686, 0.678, 0.666 );
		// MieConst = pi * pow( ( 2.0 * pi ) / lambda, vec3( v - 2.0 ) ) * K
		const float MieConst = 4.0790479543861094E14;

		// earth shadow hack
		// cutoffAngle = pi / 1.95;
		const float cutoffAngle = 1.6110731556870734;
		const float steepness = 1.5;
		const float EE = 1000.0;
		const float ozoneExtinction = 0.016;

		float sunIntensity( float zenithAngleCos ) {
			zenithAngleCos = clamp( zenithAngleCos, -1.0, 1.0 );
			return EE * max( 0.0, 1.0 - exp( -( ( cutoffAngle - acos( zenithAngleCos ) ) / steepness ) ) );
		}

		float totalMie( float T ) {
			float c = ( 0.2 * T ) * 10E-18;
			return 0.434 * c * MieConst;
		}

		void main() {

			vec4 worldPosition = modelMatrix * vec4( position, 1.0 );
			vWorldPosition = worldPosition.xyz;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#ifdef USE_REVERSED_DEPTH_BUFFER

				gl_Position.z = 0.0; // set z to camera.far

			#else

				gl_Position.z = gl_Position.w; // set z to camera.far

			#endif

			vSunDirection = normalize( sunPosition );

			// stratospheric ozone (Chappuis band) absorption along incoming sun path
			float sunCos = max( 0.0, vSunDirection.y );
			float sunOzoneAirMass = 1.0 / sqrt( sunCos * sunCos + 0.004 );
			vSunE = sunIntensity( vSunDirection.y ) * exp( -( absorptionScale * ozoneExtinction ) * absorptionColor * sunOzoneAirMass );

			float sunfade = 1.0 - clamp( 1.0 - exp( vSunDirection.y ), 0.0, 1.0 );

			float rayleighCoefficient = max( 0.0, rayleigh - ( 1.0 - sunfade ) );

			// extinction (absorption + out scattering)
			// rayleigh coefficients
			vBetaR = totalRayleigh * rayleighCoefficient;

			// mie coefficients, the aerosols scatter mieAlbedo of the light they extinguish
			vBetaMExt = totalMie( turbidity ) * mieCoefficient * mieColor;
			vBetaM = vBetaMExt * mieAlbedo;

			// sun-path transmittance through lower troposphere to cloud altitude (~2km)
			float sunCloudCos = max( 0.0, vSunDirection.y + 0.03 );
			float sunCloudAirMass = 2.0 / ( sunCloudCos + sqrt( sunCloudCos * sunCloudCos + 0.012 ) );
			vSunFex = exp( -( ( vBetaR * 4600.0 + vBetaMExt * 190.0 ) * sunCloudAirMass ) );

		}`,fragmentShader:`
		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying vec3 vBetaMExt;
		varying vec3 vSunE;
		varying vec3 vSunFex;

		uniform float mieDirectionalG;
		uniform float mieDirectionalGSpread;
		uniform float sunSize;
		uniform float cloudScale;
		uniform float cloudSpeed;
		uniform float cloudCoverage;
		uniform float cloudDensity;
		uniform float cloudElevation;
		uniform float showSunDisc;
		uniform float time;
		uniform sampler2D noiseMap;
		uniform float pixelAngle;
		uniform vec3 cameraDirection;

		const float NOISE_SIZE = ${td}.0;
		const float NOISE_CELLS = ${v0}.0;
		const float OCTAVE_LEVEL = 1.0566; // log2( 2.08 ), the mipmap step between noise octaves

		// gradient noise baked into a tiling texture; level picks the mipmap that fits the pixel footprint
		float noise( vec2 p, float level ) {
			return textureLod( noiseMap, p / NOISE_CELLS, level ).r;
		}

		// Fast scalar value noise for low-frequency macro weather modulation
		float hash( vec2 i ) {
			vec3 p = fract( vec3( i.xyx ) * 0.1031 );
			p += dot( p, p.yzx + 33.33 );
			return fract( ( p.x + p.y ) * p.z );
		}

		float vnoise( vec2 p ) {
			vec2 i = floor( p );
			vec2 f = fract( p );
			vec2 u = f * f * ( 3.0 - 2.0 * f );
			return mix(
				mix( hash( i ), hash( i + vec2( 1.0, 0.0 ) ), u.x ),
				mix( hash( i + vec2( 0.0, 1.0 ) ), hash( i + vec2( 1.0, 1.0 ) ), u.x ),
				u.y
			) * 2.0 - 1.0;
		}

		// Advance one rotated FBM octave (3-4-5 Pythagorean rotation avoids grid alignment)
		vec2 nextOctave( vec2 p, float drift ) {
			return vec2( p.x * 0.8 + p.y * 0.6, p.y * 0.8 - p.x * 0.6 ) * 2.08 + drift;
		}

		// 2-octave turret field for directional sun self-shadowing
		float cloudShadow( vec2 uv, float drift, float level ) {
			vec2 p = uv * 600.0;
			float base = 0.58 * noise( p, level );
			p = nextOctave( p, drift );
			base += 0.32 * noise( p, level + OCTAVE_LEVEL );
			return base * 0.72 + 0.5;
		}

		// optical length at zenith for molecules
		const float rayleighZenithLength = 8.4E3;
		const float mieZenithLength = 1.25E3;
		// angular radius of the sun disc in radians
		const float sunAngularRadius = 0.009308389071322325;

		// 3.0 / ( 16.0 * pi )
		const float THREE_OVER_SIXTEENPI = 0.05968310365946075;
		// 1.0 / ( 4.0 * pi )
		const float ONE_OVER_FOURPI = 0.07957747154594767;

		float rayleighPhase( float cosTheta ) {
			return THREE_OVER_SIXTEENPI * ( 1.0 + cosTheta * cosTheta );
		}

		vec3 hgPhase( float cosTheta, vec3 g ) {
			vec3 g2 = g * g;
			vec3 invSqrt = inversesqrt( max( vec3( 1e-4 ), 1.0 - 2.0 * g * cosTheta + g2 ) );
			return ONE_OVER_FOURPI * ( 1.0 - g2 ) * ( invSqrt * invSqrt * invSqrt );
		}

		void main() {

			vec3 direction = normalize( vWorldPosition - cameraPosition );

			// optical length (rational Kasten-Young air mass fit, <0.06% error on [0, 1])
			float cosZenith = max( 0.0, direction.y );
			float inverse = 1.0 / ( cosZenith + 0.02739 / ( 1.0 + cosZenith * ( 18.6 + 26.0 * cosZenith ) ) );
			float sR = rayleighZenithLength * inverse;
			float sM = mieZenithLength * inverse;

			// combined extinction factor
			vec3 Fex = exp( -( vBetaR * sR + vBetaMExt * sM ) );

			// in scattering
			float cosTheta = dot( direction, vSunDirection );
			float horizonMask = smoothstep( -0.15, 0.0, direction.y );

			float rPhase = rayleighPhase( ( cosTheta * horizonMask ) * 0.5 + 0.5 );
			vec3 betaRTheta = vBetaR * rPhase;

			// shorter wavelengths can scatter more strongly forward
			vec3 g = clamp( mieDirectionalG + mieDirectionalGSpread * vec3( -1.0, 0.0, 1.0 ), -0.99, 0.99 );
			vec3 mPhase = hgPhase( cosTheta, g ) * smoothstep( -0.06, 0.0, direction.y );
			vec3 betaMTheta = vBetaM * mPhase;

			vec3 betaScatOverExt = ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaMExt );
			vec3 LinBase = max( vec3( 0.0 ), vSunE * betaScatOverExt * ( 1.0 - Fex ) );
			vec3 Lin = LinBase * sqrt( LinBase );
			float sunHorizon = clamp( 1.0 - vSunDirection.y, 0.0, 1.0 );
			float sunHorizon2 = sunHorizon * sunHorizon;
			Lin *= mix( vec3( 1.0 ), sqrt( max( vec3( 0.0 ), vSunE * betaScatOverExt * Fex ) ), sunHorizon2 * sunHorizon2 * sunHorizon );

			// nightsky
			vec3 L0 = vec3( 0.1 ) * Fex;

			// composition + solar disc with photospheric limb darkening: a linear law per channel
			// ( u ~ 0.54, 0.62, 0.73 ), normalized so the disc keeps its average color
			// small angles: 1 - cos( x ) = x * x / 2
			float sunRadius = sunAngularRadius * sunSize;
			float mu2 = clamp( 1.0 - 2.0 * ( 1.0 - cosTheta ) / ( sunRadius * sunRadius ), 0.0, 1.0 );
			float mu = sqrt( mu2 );
			vec3 sundisc = smoothstep( 0.0, 0.1, mu2 ) * ( vec3( 0.561, 0.479, 0.3568 ) + vec3( 0.6585, 0.7815, 0.9648 ) * mu ) * showSunDisc * smoothstep( -0.002, 0.002, direction.y );
			vec3 sundiscColor = ( 760.0 * sundisc ) * min( vSunE * Fex, 80.0 );

			vec3 skyInscatter = Lin * 0.04 + vec3( 0.0, 0.0003, 0.00075 );
			vec3 texColor = skyInscatter + L0 * 0.04 + sundiscColor;

			// Volumetric Cloud Slab
			if ( direction.y > 0.0 && cloudCoverage > 0.0 ) {

				// Intersect view ray with base and top of a curved planetary cloud slab
				float elevation = mix( 1.0, 0.1, cloudElevation );
				float slabThickness = 0.26 * mix( 0.45, 1.0, smoothstep( 0.02, 0.20, direction.y ) );
				float shellBase = 2.0 / ( sqrt( direction.y * direction.y + 0.015 ) + direction.y );
				float shellTop = 2.0 * ( 1.0 + slabThickness ) / ( sqrt( direction.y * direction.y + 0.015 * ( 1.0 + slabThickness ) ) + direction.y );

				vec2 driftUV = vec2( time * cloudSpeed );
				vec2 uvBase = direction.xz * ( shellBase / elevation ) * cloudScale + driftUV;
				vec2 uvTop = direction.xz * ( shellTop / elevation ) * cloudScale + driftUV + vec2( 0.75, 0.3 ) * cloudScale;

				// mipmap level of the cloud noise, from the footprint of one pixel on the cloud layer:
				// the larger of the tangential and radial rates at which the shell coordinates change with view angle
				float shell = sqrt( direction.y * direction.y + 0.015 );
				float tangentialRate = 0.5 * shellBase;
				float radialRate = direction.y * tangentialRate + ( 1.0 - direction.y * direction.y ) * tangentialRate * tangentialRate * ( 1.0 + direction.y / shell );
				float footprint = pixelAngle * max( dot( direction, cameraDirection ), 0.05 ) * max( tangentialRate, radialRate );
				float noiseLevel = log2( footprint * cloudScale * ( 1200.0 * NOISE_SIZE / NOISE_CELLS ) / elevation + 1e-8 );

				float evolve = time * cloudSpeed * 200.0;
				float covEnv = cloudCoverage * ( 1.0 - cloudCoverage );
				float minThreshold = 1.0 - min( 1.0, cloudCoverage + covEnv * 0.75 );

				// Evaluate 2-octave macro field at slab base first to reject clear sky in 2 noise calls
				vec2 pBase = uvBase * 600.0;
				float macroBase = 0.55 * noise( pBase, noiseLevel );
				pBase = nextOctave( pBase, evolve );
				macroBase = ( macroBase + 0.275 * noise( pBase, noiseLevel + OCTAVE_LEVEL ) ) * 0.72 + 0.5;

				if ( macroBase + 0.34 > minThreshold ) {

					// Subtle large-scale weather modulation for natural cloud banks and storm breaks
					float weather = covEnv > 0.005 ? vnoise( ( uvBase + uvTop ) * 75.0 + vec2( 2.1, 1.3 ) ) : 0.0;
					float localCov = clamp( cloudCoverage + weather * covEnv * 0.65, 0.0, 1.0 );
					float threshold = 1.0 - localCov;

					if ( localCov > 0.005 && macroBase + 0.34 > threshold ) {

						vec2 pTop = uvTop * 600.0;
						float macroTop = 0.55 * noise( pTop, noiseLevel );
						pTop = nextOctave( pTop, evolve );
						macroTop = ( macroTop + 0.275 * noise( pTop, noiseLevel + OCTAVE_LEVEL ) ) * 0.72 + 0.5;

						if ( max( macroBase, macroTop ) + 0.24 > threshold ) {

							// Estimate smooth front-surface hit height to sample turret & billow detail once in 3D
							float baseHit = smoothstep( threshold - 0.12, threshold + 0.18, macroBase );
							float slopeDiff = macroTop - macroBase;
							float hPeak = clamp( 0.5 + 0.45 * slopeDiff / ( abs( slopeDiff ) + 0.12 ), 0.15, 0.82 );
							float hProbe = mix( hPeak, 0.18, baseHit * 0.80 );

							vec2 pHit = nextOctave( mix( pBase, pTop, hProbe ), evolve );
							float n3 = noise( pHit, noiseLevel + 2.0 * OCTAVE_LEVEL );
							pHit = nextOctave( pHit, evolve );
							float n4 = noise( pHit, noiseLevel + 3.0 * OCTAVE_LEVEL );

							// Feathery fractal wisps at fringes, transitioning to cauliflower billows on cumulus bodies
							float detailFade = smoothstep( 0.025, 0.24, direction.y );
							float micro = 0.0;
							float midMax = max( macroBase, macroTop ) + 0.12 * n3 + 0.06 * n4 * detailFade;

							if ( detailFade > 0.01 && midMax + 0.10 > threshold ) {

								pHit = nextOctave( pHit, evolve );
								float n5 = noise( pHit, noiseLevel + 4.0 * OCTAVE_LEVEL );
								vec2 ep = vec2( pHit.x * 0.8 + pHit.y * 0.6, pHit.y * 0.8 - pHit.x * 0.6 ) * 2.15 - evolve * 0.7;
								float n6 = noise( ep, noiseLevel + 4.0 * OCTAVE_LEVEL + 1.1043 ); // ep is scaled by 2.15, log2( 2.15 ) = 1.1043

								float wispy = 0.65 * n5 + 0.35 * n6;
								float billow = ( 0.66 * abs( n5 ) + 0.34 * abs( n6 ) - 0.46 ) * 1.45;
								float bodyMask = smoothstep( threshold - 0.01, threshold + 0.15, midMax );
								micro = mix( wispy * 0.09, billow * 0.16, bodyMask );

							}

							float sculpt = 0.12 * n3 + ( 0.06 * n4 + micro ) * detailFade;
							float fieldBase = clamp( macroBase + sculpt * mix( 0.90, 0.60, clamp( macroBase, 0.0, 1.0 ) ), 0.0, 1.0 );
							float fieldTop = clamp( macroTop + sculpt * mix( 1.20, 0.80, clamp( macroTop, 0.0, 1.0 ) ), 0.0, 1.0 );

							if ( max( fieldBase, fieldTop ) > threshold ) {

								float depthNorm = max( 0.18, 0.88 - threshold * 0.88 );
								float pathStretch = 1.0 / max( direction.y, 0.28 );
								float stepSigma = cloudDensity * ( 22.0 / 4.0 ) * mix( 1.0, pathStretch, 0.55 );

								float vis = 1.0;
								float densitySum = 0.0;
								float accumH = 0.0;
								float accumTower = 0.0;
								float accumField = 0.0;

								// Branchless 4-step slab integration (zero noise, sqrt, or exp inside loop)
								for ( int i = 0; i < 4; i ++ ) {

									float h = ( float( i ) + 0.5 ) * 0.25;
									float colNoise = mix( fieldBase, fieldTop, h );
									float colClamped = clamp( ( colNoise - threshold ) / depthNorm, 0.0, 1.0 );
									float towerHeight = ( 2.25 * colClamped ) / ( 1.0 + 1.25 * colClamped );

									float baseShape = smoothstep( 0.0, 0.13, h );
									float crownCap = smoothstep( 0.0, 0.32, towerHeight - h + 0.07 );
									float localDensity = colClamped * ( 0.45 + 0.75 * baseShape ) * crownCap;

									float x = localDensity * stepSigma;
									float stepTrans = 1.0 / ( 1.0 + x + 0.5 * x * x );
									float w = vis * ( 1.0 - stepTrans );
									accumH += w * h;
									accumTower += w * towerHeight;
									accumField += w * colNoise;
									vis *= stepTrans;
									densitySum += localDensity;

								}

								float horizonFade = smoothstep( 0.0, 0.015 + 0.03 * cloudElevation, direction.y );
								float alpha = ( 1.0 - exp( -densitySum * stepSigma ) ) * horizonFade;

								if ( alpha > 0.001 ) {

									float invW = 1.0 / max( 1.0 - vis, 1e-4 );
									float hEff = accumH * invW;
									float towerEff = accumTower * invW;
									float fieldEff = accumField * invW;

									// Project from 3D scattering point toward the sun for turret & belly self-shadowing
									vec2 uvHit = mix( uvBase, uvTop, hEff );
									float sunDist = mix( 0.95, 0.50, max( 0.0, vSunDirection.y ) ) * ( 1.15 - 0.50 * hEff );
									vec2 sunStep = vSunDirection.xz * ( ( sunDist / elevation ) * cloudScale );
									float sunRaw = cloudShadow( uvHit + sunStep, evolve, noiseLevel );
									float sunColDepth = clamp( ( sunRaw - threshold ) / depthNorm, 0.0, 1.0 );
									float sunTower = ( 2.25 * sunColDepth ) / ( 1.0 + 1.25 * sunColDepth );

									float sunRise = max( 0.0, vSunDirection.y ) * 0.26;
									float shadow3D = max( 0.0, sunTower - ( hEff + sunRise ) );
									float slopeShadow = max( 0.0, sunRaw - fieldEff );
									float overheadDepth = max( 0.0, towerEff - hEff );
									float densityExt = cloudDensity * ( 0.70 + 1.30 * cloudDensity );
									float tau = densityExt * ( shadow3D * 3.8 + slopeShadow * 6.0 + overheadDepth * mix( 0.8, 3.0, max( 0.0, vSunDirection.y ) ) + sunColDepth * 0.8 );

									// Dual-lobe Henyey-Greenstein phase + Beer-powder multiple scattering
									float fwdInv = inversesqrt( 1.5184 - 1.44 * cosTheta );
									float hgFwd = min( 0.4816 * fwdInv * fwdInv * fwdInv, 4.5 );
									float backInv = inversesqrt( 1.0625 + 0.5 * cosTheta );
									float hgBack = 0.9375 * backInv * backInv * backInv;
									float phase = mix( hgBack, hgFwd, 0.6 );

									float optDepth = densitySum * stepSigma;
									float powder = mix( 1.0 - 0.36 * exp( -optDepth * 1.3 ), 1.0, max( 0.0, cosTheta ) );
									// direct sunlight fades exponentially with depth; multiply scattered sunlight
									// fades with the slower two-stream law, which keeps thick clouds gray
									float scatter = exp( -tau ) * phase * powder
										+ 0.48 / ( 1.0 + 0.32 * tau ) * mix( 1.0, min( phase, 1.3 ), 0.28 );

									// Attenuate overhead sky ambient through column above hEff to shade flat cloud bases
									float dayFactor = max( smoothstep( -0.1, 0.02, vSunDirection.y ), 0.03 );
									vec3 sunColor = vSunE * vSunFex * mix( 0.011, 0.028, smoothstep( 0.0, 0.5, vSunDirection.y ) );
									vec3 ambientScat = ( vBetaR * ( THREE_OVER_SIXTEENPI * 1.5 ) + vBetaM * ONE_OVER_FOURPI ) / ( vBetaR + vBetaMExt );
									vec3 ambientBase = max( vec3( 0.0 ), vSunE * ambientScat * ( 1.0 - Fex ) );
									vec3 skyAmbientTop = ambientBase * sqrt( ambientBase ) * 0.04 + vec3( 0.0, 0.0003, 0.00075 );

									float baseAlbedo = mix( 0.42, 0.20, cloudDensity );
									float skyAccess = exp( -overheadDepth * ( 0.65 + 1.65 * cloudDensity ) );
									float heightBounce = baseAlbedo + ( 1.08 - baseAlbedo ) * skyAccess * mix( 0.72, 1.0, hEff );
									vec3 cloudColor = ( skyAmbientTop * heightBounce + sunColor * scatter ) * dayFactor;

									// Composite through sub-cloud airlight while occluding solar disc and nightsky behind clouds
									float airFraction = mix( 0.35, 0.08, cloudElevation );
									float cloudOpticalDepth = dot( vBetaR * sR * airFraction + vBetaMExt * sM * min( 1.0, airFraction * 2.5 ), vec3( 0.2126, 0.7152, 0.0722 ) );
									float cloudTransmittance = exp( -cloudOpticalDepth );
									vec3 aerialCloud = mix( skyInscatter, cloudColor, cloudTransmittance );
									texColor = mix( texColor, aerialCloud, alpha );

								}

							}

						}

					}

				}

			}

			gl_FragColor = vec4( texColor, 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var It=100,Di=101,kc=It*2/(Di-1);function Ky(n){let e=n>>>0;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Qy(n){let e=2166136261;for(let t of n)e^=t.charCodeAt(0),e=Math.imul(e,16777619);return e>>>0}function e_(n){let e=new Float32Array(65536);for(let a=0;a<e.length;a++)e[a]=n();let t=(a,r)=>e[(r&255)<<8|a&255],i=a=>a*a*(3-2*a),s=(a,r)=>{let o=Math.floor(a),l=Math.floor(r),c=i(a-o),h=i(r-l),u=t(o,l),d=t(o+1,l),f=t(o,l+1),p=t(o+1,l+1);return(u+(d-u)*c)*(1-h)+(f+(p-f)*c)*h};return(a,r)=>(s(a,r)*.55+s(a*2.03,r*2.03)*.28+s(a*4.1,r*4.1)*.17)*2-1}var y0={dia:{sun:16773853,sunI:1.6,hemiTop:14412031,hemiBot:4872762,hemiI:1.25,tint:null,elev:.9},amanecer:{sun:16760976,sunI:1.5,hemiTop:15780016,hemiBot:4866096,hemiI:1,tint:15775888,elev:.25},atardecer:{sun:16751200,sunI:1.5,hemiTop:15773840,hemiBot:4206632,hemiI:.95,tint:15243888,elev:.22},noche:{sun:8425664,sunI:.45,hemiTop:3361399,hemiBot:1053720,hemiI:.55,tint:791588,elev:.6}};function _0(n,e,t=1,i=null){let s=Ky(Qy(e.id)+7),a=e_(s),r=_c[e.biome],o=e.landmark,l=!!r.urban,c=o==="molinos"?"mar":r.water,h={level:e,biome:r,obstacles:[],covers:[],water:-999,waterKind:c,sites:{},outposts:[],updaters:[],hazards:[],lights:{}},u=new Kt;n.add(u),h.group=u;let d=[],f=(A,P,y)=>d.push({x:A,z:P,r:y});h.spawn=new F(0,0,e.biome==="isla"?76:84),f(0,h.spawn.z,12);let p=A=>30+Math.sin(A/27)*12,_={x:-10,z:-30,r:o==="guatavita"?26:20},g=(A,P,y=0)=>(c==="rio"||c==="quebrada")&&Math.abs(P-p(A))<16+y||c==="laguna"&&Math.hypot(A-_.x,P-_.z)<_.r+14+y||c==="mar"&&e.biome!=="isla"&&A>42-y||e.biome==="isla"&&Math.hypot(A*.95,P*.9)>72-y||o==="chicamocha"&&A>32-y,m=4+Math.floor(s()*2);for(let A=0;A<m;A++){let P,y,x=!1,R=0;for(;!x&&R++<60;)P=(s()*2-1)*70,y=-82+A/(m-1)*92+(s()-.5)*10,x=h.outposts.every(k=>Math.hypot(k.x-P,k.z-y)>30)&&Math.hypot(P-h.spawn.x,y-h.spawn.z)>45&&!g(P,y);h.outposts.push({x:P,z:y,r:11}),f(P,y,13)}h.extract=new F((s()-.5)*60,0,e.biome==="isla"?-78:-88),f(h.extract.x,h.extract.z,9),h.defend=new F(0,0,o==="pueblo"?6:-10),e.obj.type==="defender"&&(f(h.defend.x,h.defend.z,16),h.spawn.set(0,0,h.defend.z+20));let b=r.hills,T=(A,P)=>{let y=a(A/55+3,P/55+7)*b+a(A/14,P/14)*Math.min(1.2,b*.08)+2;l&&(y=a(A/80,P/80)*1.2+2);let x=Math.max(Math.abs(A),Math.abs(P));x>88&&c!=="mar"&&(y+=(x-88)*(b>8?2.2:.8));for(let R of d){let k=Math.hypot(A-R.x,P-R.z);if(k<R.r+10){let H=Math.min(1,Math.max(0,(k-R.r)/10)),Q=2+a(R.x/55+3,R.z/55+7)*b*.5;y=Q+(y-Q)*H}}if(c!=="none"&&y<1.6&&(y=Math.max(.6,1.6-(1.6-y)*.12)),c==="rio"||c==="quebrada"){let R=c==="rio"?o==="rio_amazonas"?16:9:3.5,k=Math.abs(P-p(A));if(k<R+6){let H=Math.max(0,(k-R)/6),Q=c==="rio"?-1.05:-.6;y=Q+(Math.min(y,2.4)-Q)*(H*H*(3-2*H))}}if(c==="laguna"){let R=Math.hypot(A-_.x,P-_.z);if(R<_.r+8){let k=Math.max(0,(R-_.r)/8);y=-3+(Math.min(y,3)+3)*(k*k)}}if(c==="mar")if(e.biome==="isla"){let R=Math.hypot(A*.95,P*.9);R>84&&(y=Math.min(y,2-(R-84)*.3))}else A>55&&(y=Math.min(y,2-(A-55)*.18));return o==="chicamocha"&&A>45&&(y-=Math.min(45,(A-45)*2.2)),o==="tatacoa"&&(y+=Math.max(0,a(A/9,P/9)-.35)*7),y},M=e.obj.type==="defender"?{x:0,z:-10}:{x:0,z:70};o==="base_militar"&&f(M.x,M.z,22),o==="pueblo"&&f(0,-18,36),({finca_quemada:[[-12,0,8]],aldea:[[-20,-15,22]],ciudad_blanca:[[-10,-10,30]],escuela_palafito:[[0,-26,8]],hacienda:[[-20,-30,10]],acordeones:[[20,0,9]],campamento:[[0,80,14]]}[o]||[]).forEach(([A,P,y])=>f(A,P,y));let C=new Float32Array(Di*Di);for(let A=0;A<Di;A++)for(let P=0;P<Di;P++)C[A*Di+P]=T(-It+P*kc,-It+A*kc);h.heightAt=(A,P)=>{let y=(A+It)/kc,x=(P+It)/kc,R=Math.max(0,Math.min(Di-2,Math.floor(y))),k=Math.max(0,Math.min(Di-2,Math.floor(x))),H=Math.min(1,Math.max(0,y-R)),Q=Math.min(1,Math.max(0,x-k)),he=C[k*Di+R],te=C[k*Di+R+1],X=C[(k+1)*Di+R],le=C[(k+1)*Di+R+1];return H+Q<=1?he+(te-he)*H+(X-he)*Q:le+(X-le)*(1-H)+(te-le)*(1-Q)},c!=="none"&&(h.water=0),h.isDeep=(A,P)=>h.heightAt(A,P)<h.water-1.25||o==="chicamocha"&&h.heightAt(A,P)<-6;let E=new Oi(It*2,It*2,Di-1,Di-1);E.rotateX(-Math.PI/2);let v=E.attributes.position,S=new Float32Array(v.count*3),U=new we(r.ground[0]),L=new we(r.ground[1]),V=new we(r.ground[2]),G=new we(e.biome==="pacifico"||e.biome==="selva"?6969914:14207120),O=new we,W=new we(o==="tatacoa"?11557424:o==="chicamocha"?11569744:9075306);for(let A=0;A<v.count;A++){let P=v.getX(A),y=v.getZ(A),x=h.heightAt(P,y);v.setY(A,x);let R=a(P/9+11,y/9+5)*.5+.5;O.copy(U).lerp(L,R);let k=Math.abs(h.heightAt(P+1.5,y)-x)+Math.abs(h.heightAt(P,y+1.5)-x);if(k>1.4&&O.lerp(o==="tatacoa"||o==="chicamocha"?W:V,Math.min(1,(k-1.4)*.6)),h.water>-100&&x<h.water+.8&&O.lerp(G,Math.min(1,(h.water+.8-x)*.8)),(e.biome==="paramo"||o==="nevado")&&x>14&&O.lerp(new we(15659766),Math.min(1,(x-14)/6)),o==="tatacoa"&&(O.lerp(new we(P<0?12085306:9342086),.75+R*.2),a(P/5,y/5)>.2&&O.lerp(new we(P<0?14196848:11579048),.35)),o==="chicamocha"&&P>30&&O.lerp(new we(12096602),Math.min(1,(P-30)/20)),o==="cano_cristales"&&x<h.water-.15){let H=a(P/7,y/7);O.set(H>.25?13114940:H>-.1?14700650:H>-.4?2779696:14200896)}(o==="cocora"||e.biome==="cafetero")&&O.lerp(new we(6986300),.25),S[A*3]=O.r,S[A*3+1]=O.g,S[A*3+2]=O.b}E.setAttribute("color",new Nt(S,3)),E.computeVertexNormals();for(let A=0;A<S.length;A++)S[A]=Math.min(1,S[A]*1.08);let Z=e.biome==="desierto"||e.biome==="caribe"||e.biome==="isla"?"arena":l?"asfalto":e.biome==="paramo"?"roca":"pasto",ne=t>=1?new _i({vertexColors:!0,map:Yr(Hu(Z),55),normalMap:Yr(Vu("terreno",2.2,6),40),normalScale:new pe(.9,.9),roughness:.95,metalness:0}):new Wt({vertexColors:!0,map:Yr(Hu(Z),55)}),j=new Be(E,ne);j.receiveShadow=!0,u.add(j),h.terrain=j;let ae=new Be(new Ss(It*1.38,900,24,1),new Wt({color:c==="mar"?2779786:U.getHex()}));ae.rotation.x=-Math.PI/2,ae.position.y=c==="mar"?-.2:1.5,u.add(ae);let ie=new Be(new Oi(It*2.8,It*2.8),ae.material);if(ie.rotation.x=-Math.PI/2,ie.position.y=c==="mar"?-.25:-6,u.add(ie),h.water>-100){let A=3108730,P=.78;(e.biome==="selva"||e.biome==="pacifico")&&(A=5921328),c==="mar"&&(A=e.biome==="isla"?2274760:2788008),o==="cano_cristales"&&(A=12593210),o==="guatavita"&&(A=1060922,P=.9),o==="cano_cristales"&&(A=10475752,P=.32),o==="cerros_mavecure"&&(A=2759178,P=.92),(e.biome==="pacifico"||o==="rio_amazonas")&&(A=6969912,P=.9);let y=Yr(Vu("agua",1.6,4),30),x=t>=1?new _i({color:A,transparent:!0,opacity:P,roughness:.06,metalness:.15,normalMap:y,normalScale:new pe(.35,.35)}):new Wt({color:A,transparent:!0,opacity:P});h.updaters.push((k,H)=>{y.offset.set(H*.012,H*.008)});let R=new Be(new Oi(It*2.8,It*2.8,1,1),x);if(R.rotation.x=-Math.PI/2,R.position.y=h.water-.15,u.add(R),h.waterMesh=R,e.biome==="isla")for(let[k,H]of[[78,6283472],[92,2274760],[115,1735344]]){let Q=new Be(new Ss(k-12,k,48),new yi({color:H,transparent:!0,opacity:.45}));Q.rotation.x=-Math.PI/2,Q.position.y=h.water-.1,u.add(Q)}}let re=[],se=(A,P,y,x=0,R=1,k=0)=>{let H=h.heightAt(P,y)+k,Q=A.clone(),he=new Mt().compose(new F(P,H,y),new Ri().setFromEuler(new Pi(0,x,0)),new F(R,R,R));return Q.applyMatrix4(he),re.push(Q),H},ue=(A,P,y,x,R,k=!0)=>{let H=h.heightAt(A,P);if(h.obstacles.push({t:"b",x:A,z:P,hw:y,hd:x,h:R,y0:H}),k&&R>.9)for(let[Q,he]of[[y+.7,0],[-y-.7,0],[0,x+.7],[0,-x-.7]])h.covers.push({x:A+Q,z:P+he,ox:A,oz:P})},qe=(A,P,y,x,R=!1)=>{let k=h.heightAt(A,P);if(h.obstacles.push({t:"c",x:A,z:P,r:y,h:x,y0:k}),R)for(let H=0;H<4;H++)h.covers.push({x:A+Math.cos(H*1.57)*(y+.7),z:P+Math.sin(H*1.57)*(y+.7),ox:A,oz:P})},ee=(A,P,y=1)=>h.obstacles.some(x=>x.t==="c"?Math.hypot(x.x-A,x.z-P)<x.r+y:Math.abs(x.x-A)<x.hw+y&&Math.abs(x.z-P)<x.hd+y),Ee=(A,P,y=0)=>d.some(x=>Math.hypot(x.x-A,x.z-P)<x.r+y);h.blocked=ee,h.freeSpot=(A,P,y,x=1)=>{for(let R=0;R<40;R++){let k=A+(s()*2-1)*y,H=P+(s()*2-1)*y;if(Math.abs(k)<It-6&&Math.abs(H)<It-6&&!ee(k,H,x)&&!h.isDeep(k,H))return new F(k,h.heightAt(k,H),H)}return new F(A,h.heightAt(A,P),P)};let Ue=l?o==="murallas"||o==="carnaval"?[15253568,4235456,14708816,15786176,8437872]:o==="metrocable"?[10506288,11558976,12619888,10111536]:[9079432,10131088,8026752,11577496,6975608]:[],We=[];if(l){let A=o==="monserrate"?1.8:o==="metrocable"?.5:1;for(let x=-84;x<=84;x+=28)for(let R=-84;R<=84;R+=28){if(Math.hypot(x-h.spawn.x,R-h.spawn.z)<20||h.outposts.some(H=>Math.hypot(H.x-x,H.z-R)<16)||Math.hypot(x-h.extract.x,R-h.extract.z)<14||s()<.12)continue;let k=1+Math.floor(s()*3);for(let H=0;H<k;H++){let Q=7+s()*8,he=7+s()*8,te=(4+s()*(o==="monserrate"?26:14))*A,X=x+(s()-.5)*(20-Q),le=R+(s()-.5)*(20-he);if(ee(X,le,Math.max(Q,he)/2+1))continue;let Se=Ue[Math.floor(s()*Ue.length)];se(Yn(Q,he,te,Se,8010282,{flat:te>7||s()<.5,lit:e.time==="noche",balcony:o==="murallas"&&s()<.6}),X,le,0),ue(X,le,Q/2,he/2,te)}}let P=[];for(let x=-98;x<=98;x+=28)P.push(D(N(200,.05,6),3026480,0,0,x+14)),P.push(D(N(6,.05,200),3026480,x+14,0,0));let y=new Be(Fe(P),Ht);y.position.y=2.06,u.add(y),We.push(y);for(let x=0;x<18;x++){let R=h.freeSpot((s()-.5)*170,(s()-.5)*170,2,3);if(Ee(R.x,R.z,-6))continue;let k=s()<.5?0:Math.PI/2;se(Cc([11542560,2117792,14737632,2105376,14729248][x%5]),R.x,R.z,k),k?ue(R.x,R.z,2.1,1.1,2.2):ue(R.x,R.z,1.1,2.1,2.2)}if(e.time==="noche"||e.time==="atardecer")for(let x=0;x<26;x++){let R=-84+x%7*28+4,k=-84+Math.floor(x/7)*28*1.6+4;se(Fe([D(xt(.08,.1,5),3355443,0,2.5,0),D(qt(.3,0),16769184,0,5.1,0)]),R,k)}}let de=A=>A(),ze=(A,P,y,x=1,R=null)=>{let k=A.clone();k.applyMatrix4(new Mt().makeScale(x,x,x)),k.translate(P,R??0,y),re.push(k)};switch(o){case"campamento":de(()=>{for(let A=0;A<6;A++){let P=A/6*Math.PI*2,y=Math.cos(P)*9,x=80+Math.sin(P)*7;se(ju(),y,x,P),ue(y,x,1.6,1.6,2)}se(Fe([D(xt(.6,.8,.3),3355443,0,.15,0),D(Xt(.4,.9),16742944,0,.6,0)]),0,78)});break;case"finca_quemada":de(()=>{f(-12,0,6);let y=[];for(let[x,R]of[[-4,-3],[4,-3],[-4,3],[4,3]])y.push(D(N(.4,3.5,.4),1709586,x,1.75,R));y.push(D(N(8.4,.4,.4),1709586,0,3.4,-3)),y.push(D(N(.4,.4,6.4),1709586,-4,3.4,0)),y.push(D(N(8,.2,6),2761760,0,.1,0)),y.push(D(N(3,1.2,.3),3814448,2,.6,3)),se(Fe(y),-12,0),ue(-10,3,1.5,.3,1.2)});break;case"aldea":de(()=>{for(let A=0;A<7;A++){let P=A/7*Math.PI*2,y=-20+Math.cos(P)*16,x=-15+Math.sin(P)*16;se(t0(3.2,3,10521184,12626032),y,x,-P-Math.PI/2),qe(y,x,3.2,5,!0)}});break;case"rio_amazonas":case"rio_frontera":de(()=>{for(let A=0;A<6;A++){let P=-70+A*28,y=p(P),x=s0(A%2?8018490:3824250),R=new Be(x,Ht);R.position.set(P,-.1,y+(s()-.5)*6),R.rotation.y=Math.PI/2+s()*.4,u.add(R)}if(o==="rio_frontera"){let A=[D(N(5,.6,34),9079424,0,3,0)];for(let P of[-12,0,12])A.push(D(N(1,4,1),8026736,0,1,P));A.push(D(N(.2,1,34),12632240,-2.4,3.8,0),D(N(.2,1,34),12632240,2.4,3.8,0)),ze(Fe(A),20,p(20),1,0)}});break;case"cerros_mavecure":case"tuparro":de(()=>{let A=o==="tuparro"?6:3;for(let P=0;P<A;P++){let y=(P-(A-1)/2)*(o==="tuparro"?30:55)+(s()-.5)*10,x=o==="tuparro"?-40+s()*40:-150-s()*20,R=o==="tuparro"?6+s()*5:40+P*15;ze(Fe([D(qt(1,2),3814964,0,0,0,0,0,0,1,1.4,1)]),y,x,R,h.heightAt(Math.max(-95,Math.min(95,y)),Math.max(-95,Math.min(95,x)))-1),o==="tuparro"&&qe(y,x,R*.95,R*1.3,!0)}});break;case"volcan":case"nevado":case"sierra_nevada":de(()=>{let A=o!=="volcan";if(ze(Fe([D(Xt(1,1,12),5918792,0,.5,0),D(Xt(.42,.42,12),A?15791352:4867136,0,.79,0)]),-60,-260,180),o==="volcan"){let P=new Be(qt(1,1),new Wt({color:9079434,transparent:!0,opacity:.5}));P.position.set(-60,190,-260),P.scale.set(30,18,30),u.add(P),h.updaters.push((y,x)=>{P.scale.y=18+Math.sin(x*.3)*3})}if(o==="sierra_nevada")for(let P=0;P<5;P++){let y=-30+P*6,x=-40-P*5;se(Fe([D(xt(5-P*.5,5.2-P*.5,.8,14),8026730,0,.4,0)]),y,x)}});break;case"ciudad_blanca":de(()=>{for(let A=0;A<10;A++){let P=-40+A%5*20,y=-30+Math.floor(A/5)*26;ee(P,y,6)||(se(Yn(10,8,6,16052970,10504752,{balcony:!0}),P,y),ue(P,y,5,4,6))}se(Fe([D(N(8,10,12),16052970,0,5,0),D(N(4,18,4),16052970,0,9,-6),D(Xt(2.8,4,4),10504752,0,20,-6,0,Math.PI/4)]),-10,-10),ue(-10,-10,4,6,10),ue(-10,-16,2,2,18)});break;case"bodegas":de(()=>{for(let A=0;A<5;A++){let P=-60+A*30,y=-50+A%2*30;ee(P,y,8)||(se(Yn(16,12,7,8026736,6974058,{flat:!0,lit:!0}),P,y),ue(P,y,8,6,7))}});break;case"escuela_palafito":de(()=>{for(let A=0;A<8;A++){let P=-50+A*14,y=p(-50+A*14)+(A%2?12:-12);se(wc(7,6,[3836608,14721072,4235360,12599360][A%4]),P,y),ue(P,y,3.5,3,6)}se(wc(10,8,15790320,6974058),0,-26),ue(0,-26,5,4,6)});break;case"tatacoa":de(()=>{for(let A=0;A<40;A++){let P=(s()-.5)*180,y=(s()-.5)*180;if(Ee(P,y,6)||ee(P,y,3))continue;let x=P<0,R=3+s()*7,k=1.2+s()*2.2,H=[];for(let Q=0;Q<4;Q++)H.push(D(xt(k*(1-Q*.18),k*(1.05-Q*.15),R/4,7),Q%2?x?12613704:10131604:x?11033138:8289400,0,R/8+Q*R/4,0));H.push(D(Xt(k*.5,R*.25,7),x?12085306:9078916,0,R+R*.12,0)),se(Fe(H),P,y,s()*3),qe(P,y,k,R,!0)}});break;case"antenas":de(()=>{});break;case"cocora":break;case"viaducto":case"puente_frontera":de(()=>{let A=[D(N(200,1.2,10),10132120,0,18,0)];for(let P of[-40,40]){A.push(D(N(2,44,2),13684944,P,22,-5.5),D(N(2,44,2),13684944,P,22,5.5));for(let y=0;y<8;y++)A.push(D(N(.12,26,.12),14737632,P+(y-3.5)*5,30,0,0,0,(y-3.5)*.18))}ze(Fe(A),0,-40,1,0);for(let P of[-40,40])ue(P,-40,1.5,6.5,40)});break;case"metrocable":de(()=>{for(let y=0;y<70;y++){let x=-95+s()*190,R=-150-s()*40;ze(Yn(4+s()*3,4,3+s()*3,[10506288,11558976,12619888,3832512,14729280][y%5],6961706,{flat:!0,lit:!0}),x,R,1,10+(R+150)*-.9+s()*4)}let A=new Be(Fe([D(N(.08,.08,260),1118481,0,0,0)]),Ht);A.position.set(30,30,-60),A.rotation.x=-.18,u.add(A);let P=[];for(let y=0;y<6;y++){let x=new Be(Fe([D(N(2,2,2),14737632,0,-1.4,0),D(N(2.05,.8,1.6),2241348,0,-1.1,0),D(N(.1,1.2,.1),1118481,0,-.2,0)]),Ht);u.add(x),P.push(x)}h.updaters.push((y,x)=>P.forEach((R,k)=>{let H=(x*.02+k/6)%1*2-1;R.position.set(30,30+Math.sin(.18)*H*130,-60-Math.cos(.18)*H*130)}))});break;case"hacienda":de(()=>{se(Yn(16,10,5,15788248,10504752,{balcony:!0}),-20,-30),ue(-20,-30,8,5,5);let A=[];for(let P=0;P<20;P++)A.push(D(N(.15,1.3,.15),5914672,P*2,.65,0));A.push(D(N(40,.1,.1),5914672,19,1.1,0),D(N(40,.1,.1),5914672,19,.6,0)),se(Fe(A),5,-50)});break;case"cano_cristales":de(()=>{for(let A=0;A<40;A++){let P=-90+A*4.5+s()*2,y=p(P)+(s()-.5)*14;se(Fe([D(qt(.5+s()*.9,0),4868678,0,.1,0,0,0,0,1.4,.45,1.1)]),P,y,s()*3)}});break;case"pozos":de(()=>{for(let A=0;A<4;A++){let P=-60+A*38,y=-60+A%2*30;if(ee(P,y,4))continue;let x=new Be(Fe([D(N(1,4,1),4210752,0,2,0),D(N(3,.6,2),4210752,0,.3,1.5)]),Ht),R=h.heightAt(P,y);x.position.set(P,R,y),u.add(x);let k=new Be(Fe([D(N(.5,.5,6),13672480,0,0,0),D(N(1.2,1.4,.6),13672480,0,-.5,-3)]),Ht);k.position.set(P,R+4.2,y),u.add(k),h.updaters.push((H,Q)=>{k.rotation.x=Math.sin(Q*1.2+A)*.3}),ue(P,y,1.5,2,4)}});break;case"murallas":de(()=>{let A=[];A.push(D(N(200,7,5),12755562,0,3.5,0));for(let P=-40;P<=40;P++)A.push(D(N(1.4,1,5.2),11571290,P*2.5,7.4,0));for(let P=-4;P<=4;P++)A.push(D(N(7,9,7),12097630,P*22,4.5,0),D(xt(.6,.6,1.6,8),11571290,P*22+3,9.5,3));A.push(D(N(8,16,6),15253568,0,8,4),D(N(4,6,.2),3811866,0,3,7.05),D(xt(1.4,1.4,.2,16),16053492,0,13,7.1,Math.PI/2),D(Xt(3.5,4,4),10107434,0,18,4,0,Math.PI/4)),ue(0,-92,4,3,16);for(let P=0;P<16;P++){let y=-80+P*10.5,x=-84+P%2*9,R=[15249472,4890824,14707280,15918792,9093232,14178954][P%6];ue(y,x,4.5,3.5,7),A.push(D(N(9,7,7),R,y,3.5,x- -96),D(N(6,.2,1.2),5911064,y,4.2,x- -96+4),D(N(6,1,.1),5911064,y,4.8,x- -96+4.55),D(qt(.9,0),13643898,y+3,5,x- -96+4))}ze(Fe(A),0,-96,1,h.heightAt(0,-95)),h.obstacles.push({t:"b",x:0,z:-96,hw:100,hd:2.5,h:7,y0:h.heightAt(0,-95)})});break;case"carnaval":de(()=>{let A=[],P=[14688288,14729248,2138176,2113760,14688448,16744480];for(let x=-84;x<=84;x+=28)for(let R=0;R<40;R++)A.push(D(Xt(.35,.6,3),P[R%6],-90+R*4.6,0,x+14,Math.PI,0,0));let y=new Be(Fe(A),qu);y.position.y=9,u.add(y)});break;case"acordeones":de(()=>{se(Fe([D(N(14,1.2,8),6965802,0,.6,0),D(N(14,6,.3),2763306,0,4,-3.8),D(N(.3,7,.3),3355443,-6.8,3.5,3.8),D(N(.3,7,.3),3355443,6.8,3.5,3.8),D(N(14,.4,8),14729248,0,7,0)]),20,0),ue(20,0,7,4,1.2)});break;case"molinos":de(()=>{ze(Fe([D(Xt(1,1,10),12615752,0,.5,0),D(xt(.02,.02,.06,6),16053492,0,1.02,0)]),85,-60,30,0);for(let A=0;A<7;A++){let P=-150+A*50,y=-150+A%2*20,x=new Be(Fe([D(xt(.8,1.4,40,8),15790320,0,20,0),D(N(2,2,4),15790320,0,40,0)]),Ht);x.position.set(P,0,y),u.add(x);let R=new Be(Fe([0,1,2].map(k=>D(N(1.2,18,.2),16316664,Math.sin(k*2.094)*9,Math.cos(k*2.094)*9,0,0,0,-k*2.094))),Ht);R.position.set(P,40,y-2.2),u.add(R),h.updaters.push(k=>{R.rotation.z+=k*.9})}});break;case"mar_siete_colores":de(()=>{let A=new Be(Fe([D(N(5,2,16),16316664,0,1,0),D(N(4,1.6,7),15790320,0,2.8,1),D(N(4.1,.6,7.1),2241348,0,2.9,1),D(Xt(2.5,4,4),16316664,0,1,-9.5,-Math.PI/2,Math.PI/4,0,1,1,.6)]),Ht);A.position.set(78,-.3,-20),A.rotation.y=.4,u.add(A),h.updaters.push((P,y)=>{A.position.y=-.3+Math.sin(y)*.15})});break;case"chicamocha":break;case"puente_boyaca":de(()=>{let A=[D(N(4,.6,12),9077880,0,1.6,0)];for(let P=-2;P<=2;P++)A.push(D(N(.3,.8,.3),9077880,1.9,2.3,P*2.5),D(N(.3,.8,.3),9077880,-1.9,2.3,P*2.5));se(Fe(A),0,p(0)),se(Fe([D(N(3,4,3),14209216,0,2,0),D(xt(.5,.6,8),14209216,0,8,0),D(qt(.9,0),12623920,0,12.6,0)]),14,p(14)-14),ue(14,p(14)-14,1.5,1.5,12)});break;case"guatavita":break;case"monserrate":de(()=>{ze(Fe([D(Xt(1,1,12),3033642,0,.5,0)]),30,-250,170),ze(Fe([D(Xt(1,1,10),3428398,0,.5,0)]),-120,-260,140),ze(Fe([D(N(8,6,14),16053492,0,3,0),D(N(3.5,12,3.5),16053492,-2.5,6,-6),D(N(3.5,12,3.5),16053492,2.5,6,-6),D(Xt(2.5,3,4),10107434,0,7.5,0,0,Math.PI/4)]),30,-250,1.4,168);let A=new Be(Fe([D(N(.06,.06,190),1118481,0,0,0)]),Ht);A.position.set(30,85,-160),A.rotation.x=-.82,u.add(A)});break;case"trocha":de(()=>{let A=[];for(let y=-90;y<90;y+=4){let x=Math.sin(y/30)*25;A.push(D(N(5,.05,4.2),6967344,x,0,y))}let P=new Be(Fe(A),Ht);u.add(P),P.geometry.attributes.position&&(()=>{let y=P.geometry.attributes.position;for(let x=0;x<y.count;x++)y.setY(x,h.heightAt(y.getX(x),y.getZ(x))+.06);y.needsUpdate=!0})(),se(Yu(3820074),25*Math.sin(-20/30),-20,0),ue(25*Math.sin(-20/30),-20,1.3,4,3),se(Cc(3820074),25*Math.sin(-35/30),-35,0),ue(25*Math.sin(-35/30),-35,1.1,2.1,2.2)});break;case"sabana":break;case"base_militar":de(()=>{let A=M.x,P=M.z,y=17;for(let x=0;x<Math.PI*2;x+=.32){if(Math.abs(Math.sin(x))>.92)continue;let R=A+Math.cos(x)*y,k=P+Math.sin(x)*y;se(Ac(),R,k,-x+Math.PI/2),qe(R,k,1.2,1.1,!0)}for(let[x,R]of[[-y+2,-y+4],[y-2,y-4]]){let k=[D(N(.3,6,.3),5914672,-1.2,3,-1.2),D(N(.3,6,.3),5914672,1.2,3,-1.2),D(N(.3,6,.3),5914672,-1.2,3,1.2),D(N(.3,6,.3),5914672,1.2,3,1.2),D(N(3,.3,3),6967344,0,6,0),D(N(3,1.2,.2),9079386,0,6.8,1.4),D(N(3,1.2,.2),9079386,0,6.8,-1.4),D(Xt(2.4,1.2,4),4868666,0,8,0,0,Math.PI/4,0)];se(Fe(k),A+x,P+R),ue(A+x,P+R,1.4,1.4,6)}for(let x of[-7,7])se(Yn(9,5,3,6974034,4872762,{flat:!0}),A+x,P+4),ue(A+x,P+4,4.5,2.5,3);if(se(Fe([D(N(.15,8,.15),11184810,0,4,0),D(N(1.2,.8,.02),15781920,.6,7.4,0),D(N(1.2,.4,.02),2117824,.6,6.8,0),D(N(1.2,.4,.02),13639712,.6,6.4,0)]),A,P-6),e.antenas)for(let x of[-5,5])se(Fe([D(N(1,16,1),11579568,0,8,0),D(N(.2,3,.2),13639712,0,17.5,0),D(xt(1.2,1.2,.2,10),13684944,.8,12,0,0,0,Math.PI/2)]),A+x,P-12),ue(A+x,P-12,.7,.7,16)});break;case"pueblo":de(()=>{let A=e.biome==="pacifico",P=[3836608,14721072,4235360,12599360,15786176,9067200];for(let y=0;y<16;y++){let x=y/16*Math.PI*2+s()*.2,R=14+y%3*7,k=Math.cos(x)*R,H=-18+Math.sin(x)*R;ee(k,H,4)||e.obj.type==="defender"&&Math.hypot(k-h.defend.x,H-h.defend.z)<13||(A?(se(wc(6,5,P[y%6]),k,H,-x),ue(k,H,3,3,6)):(se(Yn(6,5,3.2,P[y%6],9058858,{}),k,H,0),ue(k,H,3,2.5,3.2)))}if(se(Fe([D(N(7,6,11),15921384,0,3,0),D(N(3,13,3),15921384,0,6.5,-6),D(Xt(2.2,3,4),8010282,0,14.5,-6,0,Math.PI/4),D(N(.2,1.4,.2),2236962,0,16.6,-6),D(N(.9,.2,.2),2236962,0,16.6,-6),D(N(1.6,2.6,.1),5913120,0,1.3,5.52)]),0,-18),ue(0,-18,3.5,5.5,6),ue(0,-24,1.5,1.5,13),e.obj.type==="defender"){se(Yn(9,7,4,4020797,2763306,{flat:!0}),0,-2),ue(0,-2,4.5,3.5,4);for(let y of[-6,6])se(Ac(),y,4,0),ue(y,4,1.8,.4,1.1)}});break}let Pt={FuerzaNacional:3820090,Halcones:4868682,CartelDelNorte:6969920,FrenteAmazonico:3820074}[e.e[0]]||4868666;for(let A of h.outposts){let P=3+Math.floor(s()*3);for(let y=0;y<P;y++){let x=s()*Math.PI*2,R=4+s()*6,k=A.x+Math.cos(x)*R,H=A.z+Math.sin(x)*R;if(ee(k,H,1.8))continue;let Q=s();Q<.35?(se(Ac(),k,H,x+Math.PI/2),ue(k,H,1.8,1.8,1.1)):Q<.6?(se(i0(),k,H,x),ue(k+.6,H,1.4,1,2.2)):Q<.8&&!l?(se(ju(Pt),k,H,x),ue(k,H,1.5,1.5,2.1)):(se(n0([3824186,9054762,2771594][y%3]),k,H),qe(k,H,.4,1))}if(!l&&s()<.6){let y=A.x+8,x=A.z-4;ee(y,x,3)||(se(Cc(Pt),y,x,s()*3),ue(y,x,1.8,1.8,2.2))}}let Xe=r.treeKinds,ot=Math.round(r.trees*(t>=1?1:.6)),ht={};for(let A=0;A<ot;A++){let P=Xe[Math.floor(s()*Xe.length)];o==="cocora"&&s()<.75&&(P="palma_cera");let y=(s()*2-1)*(It+18),x=(s()*2-1)*(It+18),R=Math.abs(y)<It-2&&Math.abs(x)<It-2;if(R&&(Ee(y,x,2)||ee(y,x,1.5)))continue;let k=h.heightAt(Math.max(-It,Math.min(It,y)),Math.max(-It,Math.min(It,x)));if(h.water>-100&&k<h.water+.3||l&&R&&Math.abs((y+98)%28-14)>4&&Math.abs((x+98)%28-14)>4)continue;let H=.7+s()*.6;(ht[P]||(ht[P]=[])).push({x:y,z:x,y:k,s:H,ry:s()*Math.PI*2});let Q=Jp[P]*H;R&&Q>0&&qe(y,x,Q,Kp[P]*H,Q>.5)}let oe=[];for(let A=0;A<(e.biome==="desierto"||e.biome==="paramo"||e.biome==="andes"?60:25);A++){let P=(s()*2-1)*(It-5),y=(s()*2-1)*(It-5);if(Ee(P,y,3)||ee(P,y,2)||h.isDeep(P,y))continue;let x=.8+s()*1.8;oe.push({x:P,z:y,y:h.heightAt(P,y)-.2,s:x,ry:s()*6}),qe(P,y,x*1,x*1.4,x>1.4)}ht.__rock=oe;let ye=new Qt;for(let[A,P]of Object.entries(ht)){if(!P.length)continue;let y=A==="__rock"?e0(1):Zp(A),x=new pa(y,Ht,P.length);P.forEach((R,k)=>{ye.position.set(R.x,R.y,R.z),ye.rotation.set(0,R.ry,0),ye.scale.setScalar(R.s),ye.updateMatrix(),x.setMatrixAt(k,ye.matrix)}),x.castShadow=t>=1,x.receiveShadow=!1,u.add(x)}{let A={selva:.8,pacifico:.8,andes:.9,cafetero:1,paramo:.8,llanos:1.2,caribe:.45,desierto:.2,ciudad:.12,isla:.35}[e.biome]??.6,P=Math.round((t>=1?15e3:4500)*A),y=[];for(let X=0;X<3;X++){let le=new Oi(.07,.55,1,3);le.translate(0,.275,0);let Se=le.attributes.position;for(let I=0;I<Se.count;I++){let J=Se.getY(I);Se.setX(I,Se.getX(I)*(1-J/.6)),Se.setZ(I,(J/.55)**2*.08)}le.rotateY(X*Math.PI/3+.3),le.translate((X-1)*.04,0,X%2*.04),y.push(le)}let x=Fe(y.map(X=>{let le=new Float32Array(X.attributes.position.count*3),Se=new we(r.grass).multiplyScalar(.45),I=new we(r.grass).multiplyScalar(e.biome==="desierto"||e.biome==="caribe"?1.2:1);for(let ce=0;ce<X.attributes.position.count;ce++){let ge=X.attributes.position.getY(ce)/.55,Te=Se.clone().lerp(I,ge);le.set([Te.r,Te.g,Te.b],ce*3)}X.setAttribute("color",new Nt(le,3));let J=new Float32Array(X.attributes.position.count*2).fill(.85);return X.setAttribute("uv",new Nt(J,2)),X.deleteAttribute("normal"),X.computeVertexNormals(),X.index?X.toNonIndexed():X})),R=t>=1?new _i({vertexColors:!0,side:li,roughness:1}):new Wt({vertexColors:!0,side:li}),k={value:0};R.onBeforeCompile=X=>{X.uniforms.uTime=k,X.vertexShader=`uniform float uTime;
`+X.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
vec4 wpI = instanceMatrix * vec4(0.0,0.0,0.0,1.0);
#else
vec4 wpI = vec4(0.0);
#endif
float kW = max(0.0, position.y) * 1.6;
transformed.x += sin(uTime * 1.8 + wpI.x * 0.35 + wpI.z * 0.21) * 0.07 * kW;
transformed.z += cos(uTime * 1.4 + wpI.z * 0.31) * 0.05 * kW;`)};let H=new pa(x,R,P),Q=0,he=new Qt,te=new we;for(let X=0;X<P*2&&Q<P;X++){let le=(s()*2-1)*(It-2),Se=(s()*2-1)*(It-2),I=h.heightAt(le,Se);if(h.water>-100&&I<h.water+.15||Math.abs(h.heightAt(le+1,Se)-I)+Math.abs(h.heightAt(le,Se+1)-I)>1.3||l&&Math.abs((le+98)%28-14)>4&&Math.abs((Se+98)%28-14)>4&&s()<.8||ee(le,Se,.2))continue;he.position.set(le,I-.02,Se),he.rotation.set(0,s()*6.28,0);let J=(.6+s()*.8)*(e.biome==="llanos"?1.5:e.biome==="selva"||e.biome==="pacifico"?1.25:1);he.scale.set(J,J*(.8+s()*.6),J),he.updateMatrix(),H.setMatrixAt(Q,he.matrix),te.setHSL(0,0,.82+s()*.36),H.setColorAt(Q,te),Q++}H.count=Q,H.receiveShadow=t>=1,u.add(H),h.updaters.push((X,le)=>{k.value=le})}if(e.biome==="llanos"||o==="sabana"||o==="hacienda")for(let A=0;A<16;A++){let P=h.freeSpot((s()-.5)*160,(s()-.5)*120,4,1.5);Ee(P.x,P.z,4)||h.water>-100&&P.y<h.water+.3||(se(Qp(s()<.6?15262940:s()<.5?10132116:5913124),P.x,P.z,s()*6.28),qe(P.x,P.z,.9,1.5))}if(e.biome!=="isla"){let A={llanos:12,caribe:18,desierto:30,ciudad:70,paramo:90,andes:110,cafetero:90,selva:45,pacifico:60}[e.biome]??50,P=new Oi(1400,1400,90,90);P.rotateX(-Math.PI/2);let y=P.attributes.position,x=new Float32Array(y.count*3),R=new we(e.biome==="desierto"?11565640:e.biome==="llanos"?6978106:e.biome==="caribe"?8030784:2901028),k=new we(e.biome==="desierto"?10119742:5921354),H=new we(15790836);for(let Q=0;Q<y.count;Q++){let he=y.getX(Q),te=y.getZ(Q),X=Math.hypot(he,te);if(c==="mar"&&e.biome!=="isla"&&he>120){y.setY(Q,-30);continue}let le=Math.min(1,Math.max(0,(X-It*1.5)/160)),Se=1-Math.abs(a(he/160+9,te/160+4)),I=(Se*Se*.8+(a(he/45,te/45)*.5+.5)*.35)*A*le-6+le*4;y.setY(Q,I);let J=R.clone();I>A*.45&&J.lerp(k,Math.min(1,(I-A*.45)/(A*.25))),(e.biome==="andes"||e.biome==="paramo"||o==="nevado"||o==="sierra_nevada"||o==="volcan")&&I>A*.78&&J.lerp(H,Math.min(1,(I-A*.78)/(A*.12))),x[Q*3]=J.r,x[Q*3+1]=J.g,x[Q*3+2]=J.b}P.setAttribute("color",new Nt(x,3)),P.computeVertexNormals(),u.add(new Be(P,t>=1?new _i({vertexColors:!0,roughness:1,flatShading:!0}):new Wt({vertexColors:!0,flatShading:!0})))}if(re.length){let A=new Be(Fe(re),Ht);A.castShadow=t>=1,A.receiveShadow=!0,u.add(A)}let me=e.obj;h.sites.type=me.type;let Ne=[...h.outposts].sort((A,P)=>A.z-P.z),Me=A=>Ne[A%Ne.length];if(me.type==="recuperar"){h.sites.intel=[];for(let A=0;A<me.n;A++){let P=Me(A),y=h.freeSpot(P.x,P.z,6,1),x=new Be(Fe([D(N(.9,.8,.6),5914672,0,.4,0),D(N(.5,.05,.35),15781952,0,.83,0)]),Ht);x.position.copy(y),u.add(x),h.sites.intel.push({pos:y,mesh:x,done:!1})}}if(me.type==="sabotaje"){h.sites.targets=[];for(let A=0;A<me.n;A++){let P=Me(A),y=h.freeSpot(P.x,P.z,5,3),x;e.landmark==="antenas"?x=Fe([D(N(1.4,18,1.4),11579568,0,9,0),D(N(.2,4,.2),13639712,0,19.5,0),D(N(2,2,2),3815994,1.8,1,0)]):e.landmark==="cerros_mavecure"?x=Fe([D(N(4,1.2,7),6974042,0,.6,0),D(N(3,3,3),9071152,0,2.4,1),D(xt(.3,.3,4),3355443,0,3,-2,.8,0,0)]):e.landmark==="pozos"?x=Fe([D(xt(.5,.5,6),5921370,0,.6,0,0,0,Math.PI/2),D(xt(.6,.6,1.4,10),13639712,0,1.4,0),D(xt(.9,.9,.1,10),13639712,0,2.2,0)]):e.mines?x=Fe([D(xt(.35,.42,.16,10),4872762,0,.06,0),D(N(.12,.08,.12),2236962,0,.17,0),D(N(.06,1.1,.06),6967344,.9,.55,.6),D(N(.6,.45,.03),13639712,.9,1,.62),D(N(.5,.06,.04),15790320,.9,1,.64)]):x=Yu(5921354);let R=new Be(x,Ht);R.position.copy(y),R.rotation.y=s()*Math.PI,u.add(R),e.mines||ue(y.x,y.z,1.6,1.6,2.5),h.sites.targets.push({pos:y,mesh:R,done:!1,armed:!1,timer:0})}}if(me.type==="rescatar"){h.sites.hostages=[];for(let A=0;A<me.n;A++){let P=Me(A),y=h.freeSpot(P.x,P.z,4,1);h.sites.hostages.push(y)}}me.type==="defender"&&(h.sites.defend=h.defend.clone().setY(h.heightAt(h.defend.x,h.defend.z))),h.extract.y=h.heightAt(h.extract.x,h.extract.z),h.spawn.y=h.heightAt(h.spawn.x,h.spawn.z);let Qe=(A,P,y)=>{let x=new Be(new Ss(y-.4,y,32),new yi({color:P,transparent:!0,opacity:.7,side:li,depthWrite:!1}));x.rotation.x=-Math.PI/2,x.position.set(A.x,A.y+.25,A.z),u.add(x);let R=new Be(new Xi(y*.15,y*.15,60,8,1,!0),new yi({color:P,transparent:!0,opacity:.18,depthWrite:!1}));return R.position.set(A.x,A.y+30,A.z),u.add(R),{ring:x,beam:R}};h.extractMarker=Qe(h.extract,4259712,5),h.extractMarker.ring.visible=h.extractMarker.beam.visible=!1,h.sites.defend&&(h.defendMarker=Qe(h.sites.defend,4235519,14));let Oe=y0[e.time]||y0.dia,it=new we(r.sky),nt=new we(r.fog);Oe.tint&&(it.lerp(new we(Oe.tint),e.time==="noche"?.88:.45),nt.lerp(new we(Oe.tint),e.time==="noche"?.85:.4)),(e.weather==="lluvia"||e.weather==="tormenta")&&(it.lerp(new we(6975608),.45),nt.lerp(new we(6975608),.45));let ft=r.fogDensity;e.weather==="niebla"&&(ft*=2),e.weather==="lluvia"&&(ft*=1.3),e.weather==="tormenta"&&(ft*=1.6),e.time==="noche"&&(ft*=1.3),n.background=it,n.fog=new ar(nt,ft),h.fogDensity=ft;let B=e.weather==="lluvia"||e.weather==="tormenta"||e.time==="noche",jt={dia:58,amanecer:7,atardecer:6,noche:-10}[e.time]??50,st=new F().setFromSphericalCoords(1,Gr.degToRad(90-jt),Gr.degToRad(e.time==="atardecer"?-120:60)),St;if(B){let A=new an(700,16,10),P=new Float32Array(A.attributes.position.count*3),y=it.clone().multiplyScalar(e.time==="noche"?.55:.85),x=nt.clone();for(let R=0;R<A.attributes.position.count;R++){let k=Math.max(0,A.attributes.position.getY(R)/700),H=x.clone().lerp(y,Math.pow(k,.6));P[R*3]=H.r,P[R*3+1]=H.g,P[R*3+2]=H.b}A.setAttribute("color",new Nt(P,3)),St=new Be(A,new yi({vertexColors:!0,side:si,fog:!1,depthWrite:!1}))}else{St=new eo,St.scale.setScalar(1e3);let A=St.material.uniforms;A.turbidity.value=e.weather==="niebla"?12:e.biome==="desierto"||e.biome==="caribe"?4:7,A.rayleigh.value=e.time==="dia"?1.6:2.8,A.mieCoefficient.value=.006,A.mieDirectionalG.value=.8,A.sunPosition.value.copy(st),e.time==="dia"&&nt.lerp(new we(12110040),.2)}if(n.fog.color.copy(nt),i&&t>=1)try{let A=new Ta(i),P=new nn;P.add(St);let y=A.fromScene(P,0,.1,2e3);n.environment=y.texture,n.environmentIntensity=B?.25:e.time==="dia"?.18:.3,A.dispose(),h.envRT=y}catch{}u.add(St),h.sky=St;let be=new Bn(Oe.hemiTop,Oe.hemiBot,Oe.hemiI*(t>=1?.6:1));u.add(be);let Et=new zn(Oe.sun,(e.weather==="claro"?Oe.sunI:Oe.sunI*.55)*(t>=1?1.1:1));if(e.time==="noche"?Et.position.set(60,140*Oe.elev+20,40):Et.position.copy(st).multiplyScalar(160).setY(Math.max(25,st.y*160)),u.add(Et),u.add(Et.target),t>=1){Et.castShadow=!0,Et.shadow.mapSize.set(2048,2048);let A=Et.shadow.camera;A.left=A.bottom=-45,A.right=A.top=45,A.near=1,A.far=400,Et.shadow.bias=-8e-4}if(h.lights={hemi:be,sun:Et,baseSun:Et.intensity,baseHemi:be.intensity},h.sunOffset=Et.position.clone(),e.weather==="lluvia"||e.weather==="tormenta"){let A=t>=1?2200:1200,P=new Float32Array(A*6);for(let R=0;R<A;R++){let k=(s()-.5)*60,H=s()*30,Q=(s()-.5)*60;P.set([k,H,Q,k+.05,H-.9,Q],R*6)}let y=new Ft;y.setAttribute("position",new Nt(P,3));let x=new ts(y,new Wi({color:11189196,transparent:!0,opacity:.45}));x.frustumCulled=!1,u.add(x),h.rain=x}return h}function Hc(n,e,t,i){let s=i,a=null;for(let l of n.obstacles){let c,h;if(l.t==="c"){let g=e.x-l.x,m=e.z-l.z,b=t.x*t.x+t.z*t.z;if(b<1e-8)continue;let T=2*(g*t.x+m*t.z),M=g*g+m*m-l.r*l.r,C=T*T-4*b*M;if(C<0)continue;let E=Math.sqrt(C);c=(-T-E)/(2*b),h=(-T+E)/(2*b)}else{let g=-1/0,m=1/0;for(let[b,T,M,C]of[[e.x,t.x,l.x-l.hw,l.x+l.hw],[e.z,t.z,l.z-l.hd,l.z+l.hd]]){if(Math.abs(T)<1e-8){if(b<M||b>C){g=1/0;break}continue}let E=(M-b)/T,v=(C-b)/T;E>v&&([E,v]=[v,E]),g=Math.max(g,E),m=Math.min(m,v)}if(g>m)continue;c=g,h=m}if(h<0||c>s)continue;let u=Math.max(0,c),d=l.y0-.5,f=l.y0+l.h,p=e.y+t.y*u,_=e.y+t.y*Math.min(h,s);if(p>=d&&p<=f)u<s&&(s=u,a=l);else if(p>f&&_<f||p<d&&_>d){let g=p>f?f:d,m=t.y!==0?(g-e.y)/t.y:u;m>=0&&m<s&&(s=m,a=l)}}let r=1.2,o=!0;for(let l=.5;l<s;l+=r){let c=e.x+t.x*l,h=e.y+t.y*l,u=e.z+t.z*l;if(Math.abs(c)>140||Math.abs(u)>140)break;let d=n.heightAt(c,u);if(h<d){let f=l-r,p=l;for(let _=0;_<6;_++){let g=(f+p)/2;e.y+t.y*g<n.heightAt(e.x+t.x*g,e.z+t.z*g)?p=g:f=g}p<s&&(s=p,a="terrain");break}}return{dist:s,hit:a}}function Fa(n,e,t){let i=t.x-e.x,s=t.y-e.y,a=t.z-e.z,r=Math.hypot(i,s,a);if(r<.01)return!0;let o={x:i/r,y:s/r,z:a/r};return Hc(n,e,o,r-.3).hit===null}function Vc(n,e,t){for(let s of n.obstacles)if(!(e.y>s.y0+s.h-.3))if(s.t==="c"){let a=e.x-s.x,r=e.z-s.z,o=Math.hypot(a,r),l=s.r+t;o<l&&o>1e-4&&(e.x=s.x+a/o*l,e.z=s.z+r/o*l)}else{let a=Math.max(s.x-s.hw,Math.min(e.x,s.x+s.hw)),r=Math.max(s.z-s.hd,Math.min(e.z,s.z+s.hd)),o=e.x-a,l=e.z-r,c=Math.hypot(o,l);if(c<t)if(c>1e-4)e.x=a+o/c*t,e.z=r+l/c*t;else{let h=s.hw-Math.abs(e.x-s.x),u=s.hd-Math.abs(e.z-s.z);h<u?e.x=s.x+Math.sign(e.x-s.x||1)*(s.hw+t):e.z=s.z+Math.sign(e.z-s.z||1)*(s.hd+t)}}let i=It-3;e.x=Math.max(-i,Math.min(i,e.x)),e.z=Math.max(-i,Math.min(i,e.z))}var yt=(n=0,e=0,t=0)=>new F(n,e,t),fn=yt(),Gc=yt(),t_=yt(),Ua=(n,e=yt())=>e.set(-Math.sin(n),0,-Math.cos(n)),rt=(n,e)=>n+Math.random()*(e-n),Oa=(n,e,t)=>Math.max(e,Math.min(t,n)),Wc=(n,e)=>{let t=n-e;for(;t>Math.PI;)t-=Math.PI*2;for(;t<-Math.PI;)t+=Math.PI*2;return t},to=n=>Ra.find(e=>e.id===n)?.look;function id(n,e){let t=document.createElement("canvas");t.width=64,t.height=64;let i=t.getContext("2d");i.font="bold 52px sans-serif",i.textAlign="center",i.lineWidth=6,i.strokeStyle="#000",i.strokeText(n,32,50),i.fillStyle=e,i.fillText(n,32,50);let s=new lr(new ua({map:new bs(t),depthTest:!1,transparent:!0}));return s.scale.set(.7,.7,.7),s.renderOrder=10,s}var Yi=n=>n[Math.floor(Math.random()*n.length)],i_=[9263675,6963240,11895902,10118724,4860956,13212534,8014640];function n_(n,e,t,i){let s=Yi(i_),a=Yi([1118481,1709072,2759184,3815994]),r=i||t==="ametrallador",o=Xn[{FrenteAmazonico:"Guerrilla",FuerzaNacional:"Ejercito",Halcones:"Paramilitares"}[n]||n];if(o&&(e==="enemy"||e==="ally"||e==="neutral")){let c={...o.look,skin:s,hair:a,heavy:r};return c.uniform==="guerrilla"&&(c.hat=Yi(["boina","panoleta","gorra","none"]),c.hatColor=c.hat==="panoleta"?Yi([8003359,1907997]):c.hat==="gorra"?3818536:1907997,c.plainTop=Math.random()<.35,c.top=5134900,c.beard=Math.random()<.35,c.female=Math.random()<.3,c.longHair=c.female,c.extra=Math.random()<.6?"canana":void 0),c.uniform==="policia"&&Math.random()<.5&&(delete c.vestPat,delete c.vest),c.uniform==="ejercito"&&t==="francotirador"&&(c.hat="gorra"),c.uniform==="paramilitar"&&(c.beard=Math.random()<.4),c}if(n==="CartelDelNorte")return{skin:s,hair:a,heavy:r,top:Yi([14737632,2763306,8002074,3824288,13672512]),topPat:Yi(["liso","rayas","cuadros"]),pants:Yi([2767450,1714762,3815994]),pantsPat:"jean",hat:Yi(["gorra","none","aguadeno"]),hatColor:Yi([1118481,13639712,15260864]),boots:"cuero",bootColor:Yi([15790320,2236962]),extra:Math.random()<.3?"cadena":void 0,sleeves:Math.random()<.5?!1:void 0,vest:t==="ametrallador"?1710618:void 0};let l=[{top:13680800,pants:3816016,hat:"vueltiao"},{top:15790320,pants:5921370,hat:"aguadeno",hatColor:15260864},{top:3828400,topPat:"cuadros",pants:2763328},{top:12599360,pants:3816016,longHair:!0,female:!0},{top:14733376,pants:3820138,hat:"turbante",hatColor:13656112,longHair:!0,female:!0},{top:14205066,pants:9071162,hat:"corona",hatColor:13647904,longHair:!0},{top:2767450,pants:2763306,hat:"gorra",hatColor:1710618,vest:2112106},{top:15921906,pants:4872826,extra:"cruz"},{top:4235376,topPat:"rayas",pants:3816016,hat:"gorra",hatColor:13639712}];return{skin:s,hair:a,sleeves:!1,boots:"cuero",bootColor:Yi([3811866,1118481,15790320]),...Yi(l)}}var dn=class{constructor(e,t){this.g=e,this.kind=t.kind,this.faction=t.faction,this.team=t.team,this.type=t.type||"fusilero";let i=Fu[this.type]||Fu.fusilero;this.T=i,this.boss=!!t.boss,this.name=t.name||i.name,this.maxHp=t.hp||i.hp,this.hp=this.maxHp,this.alive=!0,this.pos=t.pos.clone(),this.home=t.pos.clone(),this.yaw=rt(0,Math.PI*2),this.state=t.state||(this.kind==="enemy"?"patrol":this.kind==="ally"?"follow":this.kind==="hostage"?"captive":"wander"),this.goal=null,this.target=null,this.lastSeen=null,this.lastSeenT=-99,this.suspicion=0,this.fireCd=rt(.5,1.5),this.burst=0,this.decideT=0,this.perceiveT=rt(0,.25),this.stuckT=0,this.lastPos=this.pos.clone(),this.weapon=t.weapon||(this.kind==="enemy"||this.kind==="ally"||this.kind==="neutral"?this.type==="fusilero"&&(Ip[this.faction]||Xn[this.faction]?.weapon)||i.weapon:null),this.speedNow=0,this.crouch=!1,this.downT=0,this.surrendered=!1,this.spared=!1,this.triedSurrender=!1,this.fleeT=0,this.deadT=0,this.grenadeT=rt(12,25),this.aimPitch=0,this.moveSpeed=(i.speed||3)*(this.kind==="civil"?.6:1);let s=t.look;s||(s=n_(this.faction,this.kind,this.type,this.boss)),this.model=Na(s),this.boss&&this.model.scale.setScalar(1.12),this.weapon&&Ns(this.model,this.weapon),this.model.position.copy(this.pos),this.model.traverse(a=>{a.isMesh&&(a.castShadow=e.quality>=1)}),e.scene.add(this.model),this.icon=null}get eye(){return t_.set(this.pos.x,this.pos.y+(this.crouch||this.state==="captive"?1:1.55),this.pos.z)}setIcon(e){this.iconT!==e&&(this.iconT=e,this.icon&&(this.model.remove(this.icon),this.icon=null),e&&(this.icon=this.g.icons[e].clone(),this.icon.position.y=2.3,this.model.add(this.icon)))}hostileTo(e){return!e.alive||e.surrendered||this.team==="C"||e.team==="C"||this.team==="N"||e.team==="N"||e.isPlayer&&this.g.disguised?!1:this.team!==e.team}hurt(e,t,i=!1){if(!this.alive)return;let s=this.g;if(this.kind==="ally"){this.hp-=e,this.hp<=0&&(this.hp=0,this.downT=10,this.state="down",s.msg(`${this.name} est\xE1 herido. Se recupera en unos segundos.`));return}if(this.hp-=e,t&&t.team&&this.kind==="enemy"&&this.alertTo(t.pos,t),this.kind==="neutral"){t&&t.isPlayer&&this.team==="N"&&(this.team="E3",s.karma({hum:-4,honor:-3},"Atacar a un uniformado que no te atacaba")),t&&t.isPlayer&&(this.target=t,this.lastSeen=t.pos.clone(),this.lastSeenT=s.time,this.state="combat"),this.hp<=0&&this.die(t);return}if(this.kind==="civil"||this.kind==="hostage"){t&&t.isPlayer?(this.die(t),s.karma({hum:-8,fac:{Civiles:-10}},"Herir a un civil inocente"),s.stats.civHurt++):this.hp<=0&&this.die(t),!this.alive&&this.kind==="hostage"?(s.msg(`${this.name} ha muerto.`,3),s.checkObjectives()):(this.state="flee",this.fleeFrom=t?t.pos.clone():this.pos.clone(),this.fleeT=6);return}if(this.surrendered){t&&t.isPlayer&&(s.karma({hum:-7,honor:-3},"Ejecutar a alguien que se rindi\xF3"),s.stats.execs++),this.die(t,i);return}if(this.hp<=0){this.die(t,i);return}!this.boss&&!this.triedSurrender&&this.hp<this.maxHp*.3&&this.kind==="enemy"&&(this.triedSurrender=!0,Math.random()<.22&&this.surrender())}surrender(){this.surrendered=!0,this.state="surrender",this.target=null,this.setIcon("flag"),this.model.userData.weapon&&(this.model.userData.weapon.visible=!1),this.g.msg("Un enemigo se rinde. Ac\xE9rcate y pulsa USAR (E) para perdonarlo."),this.g.onNeutralized(this)}spare(){this.spared=!0,this.state="fleeing",this.fleeT=20,this.g.karma({hum:4,honor:1},"Perdonar a un enemigo rendido"),this.g.stats.spared++,this.setIcon(null)}die(e,t){if(!this.alive)return;this.alive=!1,this.state="dead",this.deadT=0,this.setIcon(null);let i=this.g;this.kind==="enemy"&&(e&&e.isPlayer&&(i.stats.kills++,t&&i.stats.heads++),this.surrendered||i.onNeutralized(this),Math.random()<.4*i.diff.res+(this.boss?1:0)&&i.spawnPickup(this.pos.clone(),Math.random()<.7?"ammo":Math.random()<.6?"med":"gren"),this.boss&&(i.bossDead=!0,i.msg(`${this.name} ha ca\xEDdo.`),i.checkObjectives()))}alertTo(e,t){!this.alive||this.surrendered||this.kind!=="enemy"||(this.lastSeen=e.clone(),this.lastSeenT=this.g.time,t&&this.hostileTo(t)&&(this.target=t),(this.state==="patrol"||this.state==="search"||this.state==="investigate")&&(this.state="combat"),this.suspicion=1)}update(e){let t=this.g,i=t.W;if(!this.alive){this.laser&&(this.laser.visible=!1),this.deadT+=e;let l=Math.min(1,this.deadT*3);this.model.rotation.x=-l*Math.PI/2*.98,this.model.position.y=this.pos.y+l*.15,this.deadT>25&&(this.model.visible=!1);return}let s=null,a=0,r="idle",o=null;switch(this.perceiveT-=e,this.perceiveT<=0&&(this.kind==="enemy"||this.kind==="ally"||this.kind==="neutral")&&this.state!=="surrender"&&this.state!=="fleeing"&&this.state!=="down"&&(this.perceiveT=.25,this.perceive()),this.state){case"patrol":{!this.goal||this.pos.distanceTo(this.goal)<1.5?(this.waitT=(this.waitT??rt(1,4))-e,this.waitT<=0&&(this.goal=i.freeSpot(this.home.x,this.home.z,12),this.waitT=rt(2,6))):(s=this.goal,a=this.moveSpeed*.45);break}case"investigate":case"search":{this.lastSeen&&this.pos.distanceTo(this.lastSeen)>2?(s=this.lastSeen,a=this.moveSpeed*.8):(this.searchT=(this.searchT??6)-e,this.searchT<=0?(this.state="patrol",this.searchT=6,this.home.copy(this.pos),this.setIcon(null)):this.yaw+=e*1.2);break}case"combat":{let l=this.target,c=l&&l.alive&&this.canSeeT>0;this.decideT-=e;let h=l?this.pos.distanceTo(l.pos):99;if(l&&(c||t.time-this.lastSeenT<1.5)){if(o=Math.atan2(-(l.pos.x-this.pos.x),-(l.pos.z-this.pos.z)),this.decideT<=0){this.decideT=rt(.8,2);let u=this.T.range;h>u*.85?(this.goal=l.pos.clone(),this.mode="approach"):Math.random()<.55&&this.type!=="francotirador"?(this.goal=this.findCover(l)||this.strafePoint(l),this.mode="cover"):this.type==="escopetero"||this.type==="sicario"?(this.goal=l.pos.clone(),this.mode="rush"):(this.goal=Math.random()<.5?this.strafePoint(l):null,this.mode="hold")}if(this.goal&&this.pos.distanceTo(this.goal)>1?(s=this.goal,a=this.moveSpeed*(this.mode==="approach"||this.mode==="rush"?.95:.75)):this.crouch=this.mode==="cover"||this.type==="francotirador",this.type==="francotirador"&&c){if(!this.laser){let d=new Ft;d.setAttribute("position",new Nt(new Float32Array(6),3)),this.laser=new _s(d,new Wi({color:16719904,transparent:!0,opacity:.6})),this.laser.frustumCulled=!1,t.scene.add(this.laser)}let u=this.fireCd<1.3;if(this.laser.visible=u,u){let d=this.muzzlePos(),f=this.laser.geometry.attributes.position;f.setXYZ(0,d.x,d.y,d.z),f.setXYZ(1,l.pos.x,l.pos.y+1.3,l.pos.z),f.needsUpdate=!0}}else this.laser&&(this.laser.visible=!1);if(this.fireCd-=e,c&&this.fireCd<=0&&h<this.T.range*1.25){this.burst<=0&&(this.burst=this.T.burst+(this.boss?3:0)),this.shootAt(l,h),this.burst--;let u=Bt[this.weapon]||Bt.ak47;this.fireCd=this.burst>0?60/u.rpm*1.15:this.T.cd*rt(.8,1.4)*(this.boss?.7:1)}this.grenadeT-=e,!c&&this.kind==="enemy"&&this.grenadeT<=0&&h<28&&h>8&&(this.type==="fusilero"||this.boss)&&(this.grenadeT=rt(18,30),t.throwGrenade(this,l.pos.clone()))}else this.state=this.kind==="ally"?this.mode0||"follow":"search",this.searchT=8,this.target=null,this.crouch=!1,this.laser&&(this.laser.visible=!1),this.kind==="enemy"&&this.setIcon("q");break}case"advance":{if(!this.goal||this.pos.distanceTo(this.goal)<3||(this.advT=(this.advT||0)-e)<=0){this.advT=5;let l=null,c=1e9;for(let h of t.agents)if(h.kind==="enemy"&&h.alive&&!h.surrendered){let u=h.pos.distanceTo(this.pos);u<c&&(c=u,l=h)}this.goal=l?i.freeSpot(l.pos.x,l.pos.z,8):i.freeSpot(t.player.pos.x,t.player.pos.z,6)}s=this.goal,a=this.moveSpeed*.7;break}case"hold":{this.goal||(this.goal=i.freeSpot(this.home.x,this.home.z,9)),this.pos.distanceTo(this.goal)>1.2?(s=this.goal,a=this.moveSpeed*.8):this.crouch=!0;break}case"follow":{let l=t.player,c=this.pos.distanceTo(l.pos);c>7?(s=fn.copy(l.pos).addScaledVector(Ua(l.yaw+(this.slot||0),Gc),-3.5).clone(),a=c>14?this.moveSpeed*1.15:this.moveSpeed*.8):c<2.5&&(s=fn.copy(this.pos).add(Gc.copy(this.pos).sub(l.pos).setY(0).normalize().multiplyScalar(2)).clone(),a=1.5),c>45&&this.pos.copy(i.freeSpot(l.pos.x,l.pos.z,4));break}case"down":{this.downT-=e,r="kneel",this.downT<=0&&(this.hp=this.maxHp*.6,this.state=this.mode0||"follow");break}case"surrender":{r="surrender";break}case"fleeing":case"flee":{this.fleeT-=e;let l=this.fleeFrom||t.player.pos,c=fn.copy(this.pos).sub(l).setY(0);c.lengthSq()<.01&&c.set(1,0,0),c.normalize(),s=this.pos.clone().addScaledVector(c,6),a=this.moveSpeed*1.2,this.fleeT<=0&&(this.state==="fleeing"?(this.alive=!1,this.model.visible=!1):this.state="cower");break}case"cower":{r="cower",this.cowerT=(this.cowerT??8)-e,this.cowerT<=0&&(this.cowerT=8,this.state="wander");break}case"wander":{!this.goal||this.pos.distanceTo(this.goal)<1.2?(this.waitT=(this.waitT??2)-e,this.waitT<=0&&(this.goal=i.freeSpot(this.home.x,this.home.z,10),this.waitT=rt(3,8))):(s=this.goal,a=1.3);break}case"captive":{r="kneel";break}case"escort":{let l=t.player,c=this.pos.distanceTo(l.pos);c>3&&(s=l.pos,a=c>8?5.5:3.5),c>40&&this.pos.copy(i.freeSpot(l.pos.x,l.pos.z,3)),this.pos.distanceTo(i.extract)<5.5&&(this.state="saved",this.model.visible=!1,this.alive=!1,t.onHostageSaved(this));break}}if(s){let l=s.x-this.pos.x,c=s.z-this.pos.z,h=Math.hypot(l,c);if(h>.3){let u=a*(this.crouch?.5:1)*(i.water>-100&&this.pos.y<i.water-.3?.6:1),d=this.pos.x+l/h*u*e,f=this.pos.z+c/h*u*e;i.isDeep(d,f)?this.goal=null:(this.pos.x=d,this.pos.z=f),o===null&&(o=Math.atan2(-l,-c)),this.speedNow=u,a>.1&&r==="idle"&&(r=a>4?"run":"walk")}this.stuckT+=e,this.stuckT>1.2&&(this.pos.distanceTo(this.lastPos)<.4&&(this.goal=i.freeSpot(this.pos.x,this.pos.z,8),this.decideT=0),this.stuckT=0,this.lastPos.copy(this.pos))}else this.speedNow=0;this.state!=="captive"&&this.state!=="surrender"&&Vc(i,this.pos,.38),this.pos.y=i.heightAt(this.pos.x,this.pos.z),o!==null&&(this.yaw+=Wc(o,this.yaw)*Math.min(1,e*8)),this.crouch&&r==="idle"&&(r="crouch"),r==="idle"&&this.state==="combat"&&!s&&(r=this.crouch?"crouch":"aim"),this.model.position.copy(this.pos),this.model.rotation.y=this.yaw,Zr(this.model,e,this.speedNow,r,this.aimPitch)}perceive(){let e=this.g,t=e.W,i=[e.player,...e.agents.filter(h=>h!==this&&(h.kind==="enemy"||h.kind==="ally"||h.kind==="neutral"))],s=null,a=1e9,r=e.level.time==="noche"?.6:1,o=e.level.weather==="niebla"?.65:e.level.weather==="tormenta"?.75:1,l=(this.kind==="ally"?45:this.type==="francotirador"?110:60)*r*o,c=this.eye.clone();this.canSeeT=0;for(let h of i){if(!this.hostileTo(h))continue;let u=this.pos.distanceTo(h.pos),d=l*(h.isPlayer&&e.player.crouch?.6:1)*(h.isPlayer&&e.player.inBush?.7:1);if(this.state==="combat"&&(d*=1.4),u>d||Math.abs(Wc(Math.atan2(-(h.pos.x-this.pos.x),-(h.pos.z-this.pos.z)),this.yaw))>1.1&&u>10&&this.state!=="combat"&&this.kind!=="ally")continue;let p=yt(h.pos.x,h.pos.y+(h.crouch?.9:1.4),h.pos.z);Fa(t,c,p)&&u<a&&(a=u,s=h)}if(s){if(this.kind==="enemy"&&this.state!=="combat"){let h=s.isPlayer?(1.4-a/(l*1.1))*(e.player.crouch?.6:1.2)*(e.player.firing?3:1):2;if(this.suspicion+=Math.max(.15,h)*.25*2.2,this.setIcon("q"),this.suspicion<1){this.lastSeen=s.pos.clone(),this.state="investigate",this.searchT=6;return}e.agents.forEach(u=>{u!==this&&u.kind==="enemy"&&u.team===this.team&&u.pos.distanceTo(this.pos)<30&&u.alertTo(s.pos,s)})}this.target=s,this.lastSeen=s.pos.clone(),this.lastSeenT=e.time,this.canSeeT=1,this.state!=="combat"&&(this.state="combat",this.decideT=0,this.fireCd=Math.max(this.fireCd,rt(.6,1.3))),this.kind==="enemy"&&this.setIcon("ex")}else this.suspicion=Math.max(0,this.suspicion-.05),this.kind==="enemy"&&this.state==="patrol"&&this.setIcon(null)}findCover(e){let t=this.g.W,i=null,s=-1e9;for(let a of t.covers){let r=Math.hypot(a.x-this.pos.x,a.z-this.pos.z);if(r>16||r<1)continue;let o=a.ox-a.x,l=a.oz-a.z,c=e.pos.x-a.x,h=e.pos.z-a.z,u=(o*c+l*h)/(Math.hypot(o,l)*Math.hypot(c,h)+1e-6),d=Math.hypot(c,h);if(d<6||d>this.T.range)continue;let f=u*3-r*.15+Math.random()*.5;f>s&&(s=f,i=a)}return i&&s>1?yt(i.x,0,i.z):null}strafePoint(e){let t=fn.copy(e.pos).sub(this.pos).setY(0).normalize(),i=yt(-t.z,0,t.x).multiplyScalar(rt(-6,6));return this.g.W.freeSpot(this.pos.x+i.x,this.pos.z+i.z,1.5)}shootAt(e,t){let i=this.g,s=Bt[this.weapon]||Bt.ak47,a=this.kind!=="ally",r=a?i.diff.enemyAcc:.55;this.boss&&(r=Math.min(.95,r+.15));let o=r*.8*Oa(1.15-t/(this.T.range*1.5),.15,1);e.isPlayer&&(i.player.crouch&&(o*=.75),i.player.moving&&(o*=i.player.sprinting?.6:.82),i.player.inWater&&(o*=.9)),this.speedNow>.5&&(o*=.7),this.type==="francotirador"&&(o=Math.min(.85,o*1.25));let l=s.pellets||1,c=this.muzzlePos(),h=!1;for(let f=0;f<Math.min(l,3);f++){let p=Math.random()<o,_=yt(e.pos.x,e.pos.y+(e.crouch?.8:1.2),e.pos.z);p||_.add(yt(rt(-1.5,1.5),rt(-.5,1.5),rt(-1.5,1.5))),i.tracer(c,_,a?16756832:10551184),p&&(h=!0)}let u=this.type==="francotirador";if(h){let f=s.damage*(l>1?2.2:1)*(a?i.diff.enemyDmg*.24:.9);u&&(f*=.75),e.isPlayer?i.damagePlayer(f,this.pos):e.hurt(f,this)}let d=this.pos.distanceTo(i.player.pos);Fc(this.weapon,d),i.flash(c),u&&e.isPlayer&&t>25&&i.msg("\xA1Francotirador! Busca cobertura.",1.2)}muzzlePos(){let e=this.model.userData,t=yt(0,0,Tc[this.weapon]||-.7);return e.weapon?(this.model.updateMatrixWorld(!0),e.weapon.localToWorld(t)):t.copy(this.pos).setY(this.pos.y+1.4),t}},qc=class{constructor(e,t,i,s){this.renderer=e,this.ui=t,this.input=i,this.save=s,this.camera=new Jt(65,innerWidth/innerHeight,.1,1200),this.camera.rotation.order="YXZ",this.icons={q:id("?","#ffd23a"),ex:id("!","#ff3a3a"),flag:id("\u2691","#ffffff")},this.running=!1,this.paused=!1}get quality(){return this.save.settings.quality??1}start(e,t=[],i=null){this.dispose(),this.level=e,this.mods=t,this.op=i,this.disguised=!!i?.stealth,this.diff=Pa[this.save.difficulty??1],this.role=this.save.role||"guerrillero",this.infAmmo=this.save.settings.infAmmo!==!1&&!Pa[this.save.difficulty??1].noHud;let s=this.scene=new nn;this.W=_0(s,e,this.quality,this.renderer),this.time=0,this.agents=[],this.projectiles=[],this.effects=[],this.pickups=[],this.fires=[],this.stats={kills:0,heads:0,shots:0,hits:0,civHurt:0,execs:0,spared:0,time:0,karma:[]},this.bossDead=!e.boss,this.heliDead=!e.heli,this.neutralized=0,this.saved=0,this.collected=0,this.sabotaged=0,this.objDone=!1,this.needExtract=!1,this.ended=!1,this.defT=e.obj.t||0;let a=this.diff.res,r=this.player={isPlayer:!0,team:"P",alive:!0,pos:this.W.spawn.clone(),vy:0,onGround:!0,yaw:0,pitch:-.05,hp:100,maxHp:100,stamina:100,crouch:!1,aiming:!1,moving:!1,sprinting:!1,lastHurt:-99,fireCd:0,reloadT:0,recoil:0,swingT:0,interactT:0,shoulder:1,firing:!1,weapons:i?[...i.game.loadout]:this.save.unlockedWeapons(),cur:2,ammo:{},grenades:i?.stealth?0:Math.round(3*a),medkits:Math.max(1,Math.round(2*a))};r.cur=i?r.weapons.length-1:Math.min(2,r.weapons.length-1);for(let _ of r.weapons){let g=Bt[_];r.ammo[_]={mag:g.mag,res:Math.round(g.reserve*a)}}if(t.includes("municion"))for(let _ of r.weapons)r.ammo[_].res=Math.round(r.ammo[_].res*1.6);t.includes("botiquin")&&(r.medkits+=2),t.includes("granadas")&&(r.grenades+=2);let o=i?Xn[i.game.side].look:null,l=Qr(this.save);r.model=Na(o?{...o,skin:l.skin,hair:l.hair,beard:l.beard,female:l.female,longHair:l.female}:l),r.model.traverse(_=>{_.isMesh&&(_.castShadow=this.quality>=1)}),s.add(r.model),Ns(r.model,r.weapons[r.cur]);let c=e,h=this.diff.count*(t.includes("menos")?.75:1),u=(_,g)=>{if(!_)return;let[m,b,T]=_,M=Math.max(2,Math.round(b*h));for(let C=0;C<M;C++){let E=this.W.outposts[C%this.W.outposts.length],v=this.W.freeSpot(E.x,E.z,10),S=new dn(this,{kind:"enemy",faction:m,team:g,type:T[C%T.length],pos:v});t.includes("alerta")&&(S.state="search",S.lastSeen=this.W.spawn.clone().add(yt(rt(-20,20),0,rt(-30,-10)))),this.agents.push(S)}};if(c.obj.type==="defender"){this.reserve=[];let[_,g,m]=c.e,b=Math.round(g*h),T=Math.ceil(b*.35);u([_,T,m],"E1");for(let M=T;M<b;M++)this.reserve.push({fac:_,type:m[M%m.length]});this.waveT=8}else u(c.e,"E1");if(u(c.e2,"E2"),c.boss){let _=[...this.W.outposts].sort((m,b)=>m.z-b.z)[0],g=new dn(this,{kind:"enemy",faction:c.e[0],team:"E1",type:c.boss.type,pos:this.W.freeSpot(_.x,_.z,4),boss:!0,hp:c.boss.hp*(.7+this.diff.id*.15),name:c.boss.name,look:c.boss.char?to(c.boss.char):void 0});this.agents.push(g),this.boss=g}this.enemyTotal=this.agents.filter(_=>_.kind==="enemy").length+(this.reserve?.length||0);let d=(c.allies||0)+(t.includes("aliado")?1:0),f=["MET","BOY","SAN","ATL","QUI","VID"].includes(c.id);if(i){let _=i.game.allyFaction||i.game.side,g={Ejercito:"Soldado",Policia:"Polic\xEDa",Rescate:"Rescatista"}[_]||"Aliado",m=c.obj.type==="defender";for(let b=0;b<d;b++){let T=m?this.W.sites.defend:r.pos,M=new dn(this,{kind:"ally",faction:_,team:"P",type:b%4===3?"ametrallador":"fusilero",pos:this.W.freeSpot(T.x+(b%2?6:-6)+rt(-3,3),T.z+(m?0:7)+rt(-3,3),4),hp:180,name:`${g} ${b+1}`,weapon:b%4===3?"m60":Xn[_].weapon});M.mode0=m?"hold":b%2===0?"advance":"follow",M.state=M.mode0,M.home=T.clone(),M.slot=b%2?.8:-.8,this.agents.push(M)}}if(!i&&this.role==="soldado")for(let _=0;_<d;_++){let g=c.chapter,m=_===0?g===1||g===5?"sargento_ortega":"capitana_restrepo":_===1?"soldado_rojas":null,b=m?Ra.find(M=>M.id===m).name.replace(/ “.*”/,""):`Soldado ${_+1}`,T=new dn(this,{kind:"ally",faction:"FuerzaNacional",team:"P",type:"fusilero",pos:this.W.freeSpot(r.pos.x+(_%2?4:-4),r.pos.z+3,3),hp:220,name:m==="soldado_rojas"?"Pecas Rojas":b,look:m?to(m):void 0,weapon:_===0&&g>=3?"m4a1":"galil"});T.slot=_%2?.8:-.8,this.agents.push(T)}for(let _=0;_<(i||this.role==="soldado"?0:d);_++){let g=_===0&&!f&&c.chapter!==2,m=_===0&&f,b=new dn(this,{kind:"ally",faction:f?"FuerzaNacional":"FrenteAmazonico",team:"P",type:"fusilero",pos:this.W.freeSpot(r.pos.x+(_?3:-3),r.pos.z+2,2),hp:220,name:g?"Marcos":m?"Capitana Restrepo":"Aliado",look:g?to("marcos"):m?to("capitana_restrepo"):void 0,weapon:f?"galil":"ak47"});b.slot=_%2?.8:-.8,this.agents.push(b)}let p=i?c.civ||0:(c.civ||0)+3;for(let _=0;_<p;_++){let g=this.W.outposts[(_+1)%this.W.outposts.length],m=_%2?this.W.spawn.clone().add(yt(rt(-25,25),0,-20)):yt(g.x+rt(-15,15),0,g.z+18);this.agents.push(new dn(this,{kind:"civil",faction:"Civiles",team:"C",type:"fusilero",pos:this.W.freeSpot(m.x,m.z,6),hp:40}))}if(!i&&c.biome==="ciudad")for(let _=0;_<4;_++){let g=this.W.freeSpot(rt(-60,60),rt(-60,40),10),m=new dn(this,{kind:"neutral",faction:"Policia",team:"N",type:"fusilero",pos:g,hp:100,name:"Polic\xEDa",state:"patrol"});this.agents.push(m)}this.W.sites.hostages&&this.W.sites.hostages.forEach((_,g)=>{let m=c.obj.hostageFaction||(i?.stealth&&g%2?"Policia":null),b=c.rescueLucia?to("lucia"):m?{...Xn[m].look,skin:10118724,hair:1118481,hat:"none",vest:void 0}:void 0,T=new dn(this,{kind:"hostage",faction:"Civiles",team:"C",pos:_,hp:60,state:"captive",name:c.rescueLucia?"Luc\xEDa":c.obj.who||"Reh\xE9n",look:b});this.agents.push(T)}),c.heli&&(this.heli={model:Rc(),hp:900,maxHp:900,alive:!0,t:0,fireCd:3,active:!1,pos:yt(0,40,-120)},s.add(this.heli.model),this.heli.model.position.copy(this.heli.pos));for(let _ of this.W.outposts)Math.random()<.8&&this.spawnPickup(this.W.freeSpot(_.x,_.z,8),"ammo"),Math.random()<.4&&this.spawnPickup(this.W.freeSpot(_.x,_.z,8),"med");if(this.spawnPickup(this.W.freeSpot(r.pos.x+4,r.pos.z-4,2),"ammo"),this.tracerPool=[],this.flashMesh=new Be(new an(.18,6,4),new yi({color:16765056,transparent:!0,opacity:.9})),this.flashMesh.visible=!1,s.add(this.flashMesh),this.muzzleLight=new Cr(16756832,0,12),s.add(this.muzzleLight),c.time==="noche"&&(this.flashlight=new Ar(16773328,40,45,.45,.5,1.2),s.add(this.flashlight),s.add(this.flashlight.target)),this.partGeo=new qi(.12,.12,.12),this.airstrikes=[],i?.airstrike&&this.W.outposts.forEach((_,g)=>{for(let m=0;m<3;m++)this.airstrikes.push({t:2.5+g*1.3+m*.4,pos:yt(_.x+rt(-9,9),0,_.z+rt(-9,9))})}),this.ambientHelis=[],i?.helis)for(let _=0;_<2;_++){let g=Rc();g.position.set(-10+_*20,30,120),g.rotation.y=0,s.add(g),this.ambientHelis.push(g)}if(i?.game.heliExtract){let _=Rc();_.position.copy(this.W.extract).add(yt(7,1.6,0)),_.rotation.y=1.2,s.add(_),this.parkedHeli=_,this.W.extractMarker.ring.visible=this.W.extractMarker.beam.visible=!0}s.add(this.camera),this.camDist=3,this.shake=0,this.lightningT=rt(6,14),this.running=!0,this.paused=!1,this.updateObjectiveText(),this.msg(qn[c.obj.type](c.obj),5),c.tutorial&&setTimeout(()=>this.msg(this.input.isTouch?"Joystick izquierdo: moverte \xB7 Arrastra a la derecha: mirar \xB7 Bot\xF3n \u{1F525}: disparar":"WASD: moverte \xB7 Rat\xF3n: apuntar \xB7 Clic: disparar \xB7 Clic derecho: mira \xB7 R: recargar \xB7 E: usar \xB7 G: granada",7),1200),m0(c)}dispose(){this.scene&&(this.scene.traverse(e=>{e.geometry&&!e.geometry.userData?.shared&&e.geometry.dispose?.()}),this.scene=null,this.running=!1,Ku())}msg(e,t=3){this.ui.toast(e,t)}karma(e,t){this.save.applyKarma(e),this.stats.karma.push({ch:e,reason:t});let i=[];e.hum&&i.push(`Humanidad ${e.hum>0?"+":""}${e.hum}`),e.honor&&i.push(`Honor ${e.honor>0?"+":""}${e.honor}`),this.ui.karmaToast(i.join(" \xB7 "),t,(e.hum||0)+(e.honor||0)>=0),d0((e.hum||0)+(e.honor||0)>=0)}update(e){if(!this.running||this.paused)return;this.time+=e,this.stats.time+=e;let t=this.input,i=this.player,s=this.W;if(t.consume("pause")||t.consume("lockLost")){this.ui.pause();return}this.updatePlayer(e);for(let a of this.agents)a.update(e);this.heli&&this.updateHeli(e),this.updateProjectiles(e),this.updateEffects(e),this.updatePickups(e),this.updateObjectives(e);for(let a of s.updaters)a(e,this.time);for(let a of this.airstrikes)!a.done&&this.time>=a.t&&(a.done=!0,a.pos.y=s.heightAt(a.pos.x,a.pos.z)+.5,this.explode(a.pos,10,260,null),this.airMsg||(this.airMsg=!0,this.msg("\xA1Bombardeo sobre el campamento! Avanza cuando termine.",3)));if(this.ambientHelis.forEach((a,r)=>{a.position.z-=e*22,a.position.y=26+Math.sin(this.time+r)*2,a.rotation.y=Math.PI,a.userData.rotor.rotation.y+=e*30,a.position.z<-300&&(a.visible=!1)}),this.parkedHeli&&(this.parkedHeli.userData.rotor.rotation.y+=e*12),s.rain){s.rain.position.set(this.camera.position.x,this.camera.position.y-12,this.camera.position.z);let a=s.rain.geometry.attributes.position;for(let r=0;r<a.count;r+=2){let o=a.getY(r)-e*26;o<0&&(o+=30),a.setY(r,o),a.setY(r+1,o-.9)}a.needsUpdate=!0}this.level.weather==="tormenta"&&(this.lightningT-=e,this.lightningT<=0&&(this.lightningT=rt(7,16),this.lightning=.25,setTimeout(()=>f0(),600))),this.lightning>0&&(this.lightning-=e,s.lights.hemi.intensity=s.lights.baseHemi*(this.lightning>0?3:1)),s.lights.sun.position.copy(i.pos).add(s.sunOffset),s.lights.sun.target.position.copy(i.pos),s.sky&&s.sky.position.copy(this.camera.position),s.stars&&s.stars.position.copy(this.camera.position),this.flashlight&&(this.flashlight.position.copy(i.pos).add(yt(0,1.5,0)).addScaledVector(Ua(i.yaw,Gc),.5),Ua(i.yaw,fn),fn.y=Math.sin(i.pitch),this.flashlight.target.position.copy(this.camera.position).addScaledVector(fn,10)),this.ui.updateHUD(this)}updatePlayer(e){let t=this.input,i=this.player,s=this.W,[a,r]=t.takeLook(),l=i.aiming&&Bt[i.weapons[i.cur]].scope?.3:i.aiming?.6:1;i.yaw-=a*l,i.pitch=Oa(i.pitch-r*l,-1.2,1);let c=this.diff.aimAssist*(t.usingTouch?1:.35);if(c>0&&(i.aiming||t.fire)){let S=this.assistTarget(.12+c*.1);if(S){let U=S.eye,L=Math.atan2(-(U.x-this.camera.position.x),-(U.z-this.camera.position.z)),V=Math.atan2(U.y-.2-this.camera.position.y,Math.hypot(U.x-this.camera.position.x,U.z-this.camera.position.z));i.yaw+=Wc(L,i.yaw)*Math.min(1,e*4*c),i.pitch+=(V-i.pitch)*Math.min(1,e*3*c)}}t.consume("crouch")&&(i.crouch=!i.crouch),t.consume("shoulder")&&(i.shoulder*=-1),i.aiming=(t.aim||t.aimToggle)&&i.swingT<=0;let h=i.weapons[i.cur],u=Bt[h];for(let S=1;S<=10;S++)t.consume("slot"+S)&&S<=i.weapons.length&&this.switchWeapon(S-1);if(t.consume("next")&&this.switchWeapon((i.cur+1)%i.weapons.length),t.consume("prev")&&this.switchWeapon((i.cur-1+i.weapons.length)%i.weapons.length),t.consume("melee")&&h!=="machete"&&i.weapons.includes("machete")){let S=i.cur;this.switchWeapon(i.weapons.indexOf("machete")),this.fireWeapon(),i.backTo=S}if(t.consume("reload")&&this.reload(),t.consume("medkit")&&this.useMedkit(),t.consume("grenade"))if(i.grenades>0){i.grenades--;let S=this.camDir();this.throwGrenade(i,null,S)}else this.msg("Sin granadas");t.consume("map")&&this.ui.toggleObjectives(this);let d=t.move.x,f=t.move.y,p=Math.hypot(d,f);i.moving=p>.1,i.sprinting=t.sprint&&i.moving&&f>.2&&!i.aiming&&i.stamina>5&&!i.crouch,i.sprinting?i.stamina=Math.max(0,i.stamina-e*18):i.stamina=Math.min(100,i.stamina+e*14),i.inWater=s.water>-100&&i.pos.y<s.water-.25,t.fire&&i.sprinting&&(i.sprinting=!1);let _=i.sprinting?7.2:i.crouch?2.6:i.aiming?3.9:4.6;i.inWater&&(_*=.6);let g=Ua(i.yaw,fn),m=Gc.set(-g.z,0,g.x),b=i.pos.x,T=i.pos.z,M=s.heightAt(b,T);if(i.moving){let S=_*Math.min(1,p);i.pos.x+=(g.x*f+m.x*d)/Math.max(1,p)*S*e,i.pos.z+=(g.z*f+m.z*d)/Math.max(1,p)*S*e}Vc(s,i.pos,.42);let C=s.heightAt(i.pos.x,i.pos.z);(s.isDeep(i.pos.x,i.pos.z)||C-M>.8*Math.max(1,_*e*4)&&C>i.pos.y+.6)&&(i.pos.x=b,i.pos.z=T),t.consume("jump")&&i.onGround&&(i.vy=6.5,i.onGround=!1,i.crouch=!1),i.vy-=20*e,i.pos.y+=i.vy*e;let E=s.heightAt(i.pos.x,i.pos.z);i.pos.y<=E?(i.pos.y=E,i.vy=0,i.onGround=!0):i.pos.y-E>.25&&(i.onGround=!1),i.onGround&&i.pos.y<E+.3&&(i.pos.y=E),i.moving&&i.onGround&&(i.stepT=(i.stepT||0)-e*_,i.stepT<=0&&(i.stepT=1.7,p0(i.inWater))),!this.diff.noHud&&this.time-i.lastHurt>5&&i.hp<70&&(i.hp=Math.min(70,i.hp+e*6)),i.fireCd-=e,i.swingT-=e,i.recoil=Math.max(0,i.recoil-e*2.5),i.reloadT>0?(i.reloadT-=e,i.reloadT<=0&&this.finishReload()):u.mag&&i.ammo[h].mag===0&&(i.ammo[h].res>0||this.infAmmo)&&i.fireCd<=.05&&this.reload(),i.firing=!1,t.fire?((u.auto||!i.fireLatch)&&this.fireWeapon(),i.fireLatch=!0):i.fireLatch=!1,i.backTo!==void 0&&i.swingT<=0&&(this.switchWeapon(i.backTo),i.backTo=void 0),this.updateInteract(e),i.model.position.copy(i.pos),i.model.rotation.y=i.yaw;let v=i.swingT>0?"walk":i.crouch?"crouch":i.aiming||this.time-i.lastShot<.6?i.moving?"walk":"aim":i.moving?i.sprinting?"run":"walk":"idle";i.model.userData.swing=i.swingT>0?Math.sin((.35-i.swingT)/.35*Math.PI)*2.2:0,Zr(i.model,e,i.moving?_:0,v,i.pitch*.8),i.inBush=!1,this.updateCamera(e)}updateCamera(e){let t=this.player,i=this.W,s=this.camera,a=t.aiming&&Bt[t.weapons[t.cur]].scope,r=a?.01:t.aiming?1.9:3.6;this.camDist+=(r-this.camDist)*Math.min(1,e*12);let o=t.crouch?1.15:1.6,l=yt(t.pos.x,t.pos.y+o,t.pos.z),c=t.pitch+t.recoil*.4,h=yt(-Math.sin(t.yaw)*Math.cos(c),Math.sin(c),-Math.cos(t.yaw)*Math.cos(c)),u=yt(Math.cos(t.yaw),0,-Math.sin(t.yaw)),d=a?0:(t.aiming?.72:.85)*t.shoulder,f=l.clone().addScaledVector(u,d).add(yt(0,a?0:t.aiming?.22:.38,0)),p=f.clone().addScaledVector(h,-this.camDist),_=p.clone().sub(f),g=_.length();if(g>.05){let b=Hc(i,f,_.clone().divideScalar(g),g);b.hit&&(p=f.clone().addScaledVector(_,Math.max(.05,(b.dist-.25)/g)))}p.y=Math.max(p.y,i.heightAt(p.x,p.z)+.3),this.shake>0&&(this.shake-=e,p.add(yt(rt(-1,1),rt(-1,1),rt(-1,1)).multiplyScalar(this.shake*.4))),s.position.copy(p),s.rotation.set(c,t.yaw,0);let m=a?18:t.aiming?50:65;Math.abs(s.fov-m)>.1&&(s.fov+=(m-s.fov)*Math.min(1,e*14),s.updateProjectionMatrix()),t.model.visible=!a&&this.camDist>.6,this.ui.scope(a)}camDir(){let e=this.player,t=e.pitch+e.recoil*.4;return yt(-Math.sin(e.yaw)*Math.cos(t),Math.sin(t),-Math.cos(e.yaw)*Math.cos(t))}assistTarget(e){let t=this.camera.position,i=this.camDir(),s=null,a=e;for(let r of this.agents){if(!r.alive||r.kind!=="enemy"||r.surrendered)continue;let o=r.eye,l=fn.copy(o).sub(t),c=l.length();if(c>70)continue;l.divideScalar(c);let h=Math.acos(Oa(l.dot(i),-1,1));h<a&&Fa(this.W,t,o)&&(a=h,s=r)}return s}switchWeapon(e){let t=this.player;e===t.cur||e<0||e>=t.weapons.length||(t.cur=e,t.reloadT=0,t.fireCd=.35,Ns(t.model,t.weapons[e]),Uc())}reload(){let e=this.player,t=e.weapons[e.cur],i=Bt[t],s=e.ammo[t];this.infAmmo&&s.res<i.mag&&(s.res=i.reserve||i.mag),!(!i.mag||e.reloadT>0||s.mag>=i.mag||s.res<=0)&&(e.reloadT=i.reload,c0())}finishReload(){let e=this.player,t=e.weapons[e.cur],i=Bt[t],s=e.ammo[t],a=Math.min(i.mag-s.mag,s.res);s.mag+=a,this.infAmmo||(s.res-=a)}useMedkit(){let e=this.player;if(e.medkits<=0){this.msg("Sin botiquines");return}e.hp>=e.maxHp||(e.medkits--,e.hp=Math.min(e.maxHp,e.hp+55),Zu(),this.msg("Botiqu\xEDn usado (+55)"))}fireWeapon(){let e=this.player,t=e.weapons[e.cur],i=Bt[t];if(e.fireCd>0||e.reloadT>0)return;if(this.disguised){this.disguised=!1,this.fail("Disparaste y el enga\xF1o se descubri\xF3. La Operaci\xF3n Jaque real termin\xF3 sin un solo disparo.");return}if(i.type==="Melee"){this.melee();return}let s=e.ammo[t];if(s.mag<=0){h0(),e.fireCd=.3,s.res>0||this.infAmmo?this.reload():this.msg("Sin munici\xF3n. Cambia de arma (Q) o recoge cajas de munici\xF3n.",1.5);return}s.mag--,e.fireCd=60/i.rpm,e.lastShot=this.time,e.firing=!0,this.stats.shots++;let a=this.camera.position.clone(),r=this.camDir(),o=this.playerMuzzle();if(Fc(t,0),this.flash(o,!0),i.type!=="Shotgun"&&i.type!=="Launcher"){let u=yt(Math.cos(e.yaw),.6,-Math.sin(e.yaw));this.particles(o.clone().addScaledVector(Ua(e.yaw,yt()),.45),13148224,1,.35),this.effects[this.effects.length-1]&&this.effects[this.effects.length-1].v.copy(u).multiplyScalar(2.5)}let l=t==="beretta92"?30:60;for(let u of this.agents)u.kind==="enemy"&&u.alive&&u.pos.distanceTo(e.pos)<l&&u.alertTo(e.pos,e);for(let u of this.agents)u.kind==="civil"&&u.alive&&u.state!=="flee"&&u.pos.distanceTo(e.pos)<35&&(u.state="flee",u.fleeFrom=e.pos.clone(),u.fleeT=6);if(i.projectile){this.spawnRocket(o,r.clone(),e),e.recoil+=i.recoil;return}let c=i.spread*(e.aiming?.4:1)*(e.crouch?.75:1)*(e.moving?1.6:1)*(1+e.recoil*6)*(i.scope&&e.aiming?.2:1),h=!1;for(let u=0;u<(i.pellets||1);u++){let d=r.clone();d.x+=rt(-1,1)*c,d.y+=rt(-1,1)*c,d.z+=rt(-1,1)*c,d.normalize();let f=a.clone().addScaledVector(d,Math.max(0,this.camDist-.2)),p=this.traceShot(f,d,i.range*1.6),_=f.clone().addScaledVector(d,p.dist);if(this.tracer(o,_,16769184),p.agent){let g=p.dist>i.range?.5:1,m=i.damage*this.diff.playerDmg*g*(p.head?2.3:1);p.agent.state==="patrol"&&p.agent.kind==="enemy"&&i.type==="SniperRifle"&&(m*=1.5),p.agent.hurt(m,e,p.head),h=!0,this.particles(_,p.agent.kind==="enemy"||p.agent.kind==="ally"?7999504:9050650,5),this.stats.hits++,this.ui.hitmarker(p.head,!p.agent.alive),(p.agent.alive||p.head)&&$u(p.head)}else p.heli?(this.stats.heliHits=(this.stats.heliHits||0)+1,this.heli.hp-=i.damage*this.diff.playerDmg*.6,this.particles(_,16765056,4),this.ui.hitmarker(!1,!1),this.heli.hp<=0&&this.killHeli()):p.hit&&this.particles(_,p.hit==="terrain"?6969920:10132122,4)}e.recoil+=i.recoil*(e.aiming?.6:1)*(e.crouch?.7:1),e.pitch+=i.recoil*.35*(e.aiming?.6:1),e.yaw+=rt(-1,1)*i.recoil*.12}traceShot(e,t,i){let s=Hc(this.W,e,t,i),a=s.dist,r=null,o=!1,l=!1;for(let c of this.agents){if(!c.alive||c.kind==="ally"||c.state==="saved")continue;let h=c.crouch||c.state==="captive"||c.state==="cower"||c.state==="down",u=c.pos.y+.05,d=c.pos.y+(h?1.2:1.8)*(c.boss?1.12:1),f=e.x-c.pos.x,p=e.z-c.pos.z,_=t.x*t.x+t.z*t.z;if(_<1e-6)continue;let g=-(f*t.x+p*t.z)/_;if(g<0||g>a)continue;let m=f+t.x*g,b=p+t.z*g,T=m*m+b*b,M=c.boss?.45:.38;if(T>M*M)continue;let C=e.y+t.y*g;C<u||C>d||(a=g,r=c,o=C>d-.3)}if(this.heli&&this.heli.alive){let c=this.heli.pos,h=fn.copy(e).sub(c),u=h.dot(t),d=h.lengthSq()-9,f=u*u-d;if(f>0){let p=-u-Math.sqrt(f);p>0&&p<a&&(a=p,r=null,l=!0)}}return{dist:a,agent:r,head:o,heli:l,hit:r||l?null:s.hit}}melee(){let e=this.player;e.fireCd=.55,e.swingT=.35,o0();let t=Ua(e.yaw,yt());for(let i of this.agents){if(!i.alive||i.kind==="ally"||i.state==="saved")continue;let s=fn.copy(i.pos).sub(e.pos);if(s.length()>2.6||(s.y=0,s.normalize(),s.dot(t)<.55))continue;let r=i.kind==="enemy"&&i.state!=="combat"&&!i.surrendered;i.hurt(Bt.machete.damage*this.diff.playerDmg*(r?6:1),e,!1),this.particles(i.eye.clone(),7999504,6),$u(r),this.ui.hitmarker(r,!i.alive),r&&!i.alive&&this.msg("Eliminaci\xF3n silenciosa",1.2);break}}playerMuzzle(){let e=this.player,t=e.model.userData,i=e.weapons[e.cur];return!t.weapon||!e.model.visible?this.camera.position.clone().addScaledVector(this.camDir(),.8).add(yt(0,-.15,0)):(e.model.updateMatrixWorld(!0),t.weapon.localToWorld(yt(0,.05,Tc[i]||-.7)))}throwGrenade(e,t,i){let s=e.isPlayer?this.camera.position.clone().addScaledVector(this.camDir(),1.2):yt(e.pos.x,e.pos.y+1.6,e.pos.z),a;if(i)a=i.clone().multiplyScalar(17).add(yt(0,4.5,0));else{let o=t.clone().sub(s),l=Math.hypot(o.x,o.z),c=Oa(l/13,.6,2.2);a=yt(o.x/c,(o.y+.5*20*c*c)/c,o.z/c)}let r=new Be(Fe([D(new an(.11,6,4),2767394,0,0,0)]),Ht);r.position.copy(s),this.scene.add(r),this.projectiles.push({kind:"grenade",mesh:r,pos:s,vel:a,fuse:yc.frag.fuse,owner:e}),!e.isPlayer&&e.kind==="enemy"&&this.msg("\xA1Granada!",1.2)}spawnRocket(e,t,i){let s=new Be(Fe([D(new Xi(.06,.06,.6,6),4872762,0,0,0,Math.PI/2,0,0),D(new bn(.09,.25,6),5925434,0,0,-.4,-Math.PI/2,0,0)]),Ht);s.position.copy(e),s.lookAt(e.clone().add(t)),s.rotateY(Math.PI),this.scene.add(s),this.projectiles.push({kind:"rocket",mesh:s,pos:e.clone(),vel:t.clone().multiplyScalar(60),owner:i,life:4})}updateProjectiles(e){let t=this.W;for(let i of this.projectiles)if(!i.dead){if(i.kind==="grenade"){i.vel.y-=20*e;let s=i.pos.clone().addScaledVector(i.vel,e),a=t.heightAt(s.x,s.z);s.y<a+.1&&(s.y=a+.1,i.vel.y=Math.abs(i.vel.y)*.35,i.vel.x*=.55,i.vel.z*=.55);let r=s.clone();Vc(t,s,.15),r.x!==s.x&&(i.vel.x*=-.4),r.z!==s.z&&(i.vel.z*=-.4),i.pos.copy(s),i.mesh.position.copy(s),i.fuse-=e,i.fuse<=0&&(this.explode(i.pos,yc.frag.radius,yc.frag.damage,i.owner),i.dead=!0)}else if(i.kind==="rocket"){let s=i.vel.length()*e,a=i.vel.clone().normalize(),r=this.traceShot(i.pos,a,s);if(i.life-=e,r.dist<s||i.life<=0){let o=i.pos.clone().addScaledVector(a,Math.min(r.dist,s));r.heli&&(this.heli.hp-=520,this.heli.hp<=0&&this.killHeli()),this.explode(o,Bt.rpg7.splash,Bt.rpg7.damage,i.owner),i.dead=!0}else i.pos.addScaledVector(a,s),i.mesh.position.copy(i.pos),Math.random()<.7&&this.particles(i.pos.clone(),10132122,1,.3)}i.dead&&this.scene.remove(i.mesh)}this.projectiles=this.projectiles.filter(i=>!i.dead)}explode(e,t,i,s){let a=this.player,r=e.distanceTo(a.pos);u0(r),this.shake=Math.max(this.shake,Oa(1-r/40,0,.8));let o=new Be(new an(1,10,8),new yi({color:16752688,transparent:!0,opacity:.95}));o.position.copy(e),this.scene.add(o),this.effects.push({mesh:o,t:0,life:.5,kind:"fireball",r:t*.6}),this.particles(e,3815994,14,1.6),this.particles(e,16744480,8,1.2),this.muzzleLight.position.copy(e),this.muzzleLight.intensity=60,this.muzzleLight.distance=40;for(let l of this.agents){if(!l.alive)continue;let c=l.pos.distanceTo(e);if(c>t)continue;let h=1-c/t;l.hurt(i*h*(s?.isPlayer?this.diff.playerDmg:.8),s||null,!1)}if(r<t&&!(s&&s.team==="P"&&!s.isPlayer)&&this.damagePlayer(i*(1-r/t)*(s?.isPlayer?.5:this.diff.enemyDmg*.6),e),s?.isPlayer)for(let l of this.agents)l.kind==="enemy"&&l.alive&&l.pos.distanceTo(e)<50&&l.alertTo(a.pos,a);if(this.W.sites.targets)for(let l of this.W.sites.targets)!l.done&&l.pos.distanceTo(e)<3&&s?.isPlayer&&l.armed&&this.destroyTarget(l)}updateHeli(e){let t=this.heli,i=this.player;if(!t.alive){t.fallV=(t.fallV||0)+12*e,t.pos.y-=t.fallV*e,t.model.rotation.y+=e*3,t.model.position.copy(t.pos),t.pos.y<this.W.heightAt(t.pos.x,t.pos.z)&&!t.crashed&&(t.crashed=!0,this.explode(t.pos.clone(),10,120,null),t.model.visible=!1);return}if(!t.active)if(this.time>25||this.boss&&this.boss.hp<this.boss.maxHp*.6)t.active=!0,this.msg("\xA1Helic\xF3ptero de Los Halcones! Usa el RPG-7 o fuego sostenido.",4);else return;t.t+=e*.25;let s=yt(i.pos.x+Math.cos(t.t)*38,i.pos.y+24+Math.sin(t.t*2)*4,i.pos.z+Math.sin(t.t)*38);if(t.pos.lerp(s,Math.min(1,e*.8)),t.model.position.copy(t.pos),t.model.lookAt(i.pos.x,t.pos.y,i.pos.z),t.model.rotateY(Math.PI),t.model.rotation.z=Math.sin(t.t)*.12,t.model.userData.rotor.rotation.y+=e*30,t.model.userData.tail.rotation.x+=e*40,t.fireCd-=e,t.fireCd<=0&&(t.fireCd=rt(2.5,4),Fa(this.W,t.pos,yt(i.pos.x,i.pos.y+1.4,i.pos.z))))for(let r=0;r<6;r++)setTimeout(()=>{if(!this.running||!t.alive)return;let o=Math.random()<.28*this.diff.enemyAcc/.6*(i.moving?.7:1),l=yt(i.pos.x+(o?0:rt(-3,3)),i.pos.y+1.2,i.pos.z+(o?0:rt(-3,3)));this.tracer(t.pos.clone().add(yt(0,-1,0)),l,16756832),Fc("m60",t.pos.distanceTo(i.pos)),o&&this.damagePlayer(9*this.diff.enemyDmg,t.pos)},r*90);(!this.heliSoundT||this.time>this.heliSoundT)&&(this.heliSoundT=this.time+.12)}killHeli(){let e=this.heli;e.alive&&(e.alive=!1,this.heliDead=!0,this.msg("\xA1Helic\xF3ptero derribado!",3),this.explode(e.pos.clone(),6,0,this.player),this.checkObjectives())}damagePlayer(e,t){let i=this.player;if(!i.alive||this.ended)return;i.hp-=e,i.lastHurt=this.time,l0();let s=0;t&&(s=Wc(Math.atan2(-(t.x-i.pos.x),-(t.z-i.pos.z)),i.yaw)),this.ui.damage(Oa(e/30,.2,1),s),i.hp<=0&&(i.hp=0,i.alive=!1,this.fail("Has ca\xEDdo en combate."))}flash(e,t=!1){this.flashMesh.position.copy(e),this.flashMesh.visible=!0,this.flashT=.05,(t||Math.random()<.3)&&(this.muzzleLight.position.copy(e),this.muzzleLight.intensity=t?8:4,this.muzzleLight.distance=12)}tracer(e,t,i){let s=this.tracerPool.find(h=>!h.active);if(!s){let h=new Ft;h.setAttribute("position",new Nt(new Float32Array(6),3));let u=new _s(h,new Wi({color:i,transparent:!0,opacity:.85}));u.frustumCulled=!1,this.scene.add(u),s={line:u},this.tracerPool.push(s)}s.active=!0,s.life=.07,s.line.visible=!0,s.line.material.color.set(i);let a=s.line.geometry.attributes.position,r=t.clone().sub(e),o=r.length(),l=e.clone().addScaledVector(r,Math.random()*.3),c=e.clone().addScaledVector(r,Math.min(1,.35+Math.random()*.65));a.setXYZ(0,l.x,l.y,l.z),a.setXYZ(1,o>0?c.x:t.x,c.y,c.z),a.needsUpdate=!0}particles(e,t,i,s=.6){for(let a=0;a<i&&!(this.effects.length>220);a++){let r=new Be(this.partGeo,new yi({color:t,transparent:!0}));r.position.copy(e),this.scene.add(r),this.effects.push({mesh:r,t:0,life:rt(.35,.9)*(s>1?2:1),kind:"part",v:yt(rt(-1,1),rt(.2,1.6),rt(-1,1)).multiplyScalar(s*4),s:s>1?4:1})}}updateEffects(e){this.flashT>0&&(this.flashT-=e,this.flashT<=0&&(this.flashMesh.visible=!1)),this.muzzleLight.intensity*=Math.max(0,1-e*18);for(let t of this.tracerPool)t.active&&(t.life-=e,t.life<=0&&(t.active=!1,t.line.visible=!1));for(let t of this.effects){t.t+=e;let i=t.t/t.life;t.kind==="part"?(t.v.y-=6*e*(t.s>1?.1:1),t.mesh.position.addScaledVector(t.v,e),t.mesh.material.opacity=1-i,t.mesh.scale.setScalar(1+i*t.s)):t.kind==="fireball"?(t.mesh.scale.setScalar(.5+i*t.r),t.mesh.material.opacity=1-i):t.kind==="fire"&&(t.mesh.scale.y=1+Math.sin(this.time*20+t.t)*.25,t.life<900),i>=1&&t.kind!=="fire"&&(this.scene.remove(t.mesh),t.mesh.material.dispose(),t.dead=!0)}this.effects=this.effects.filter(t=>!t.dead)}spawnPickup(e,t){let i=t==="ammo"?12623904:t==="med"?15790320:3824170,s=[D(N(.6,.35,.4),i,0,.2,0)];t==="med"&&s.push(D(N(.3,.08,.02),13639712,0,.22,.21),D(N(.08,.3,.02),13639712,0,.22,.21)),t==="ammo"&&s.push(D(N(.62,.06,.42),4868650,0,.3,0));let a=new Be(Fe(s),Ht);a.position.copy(e),a.position.y=this.W.heightAt(e.x,e.z),this.scene.add(a),this.pickups.push({kind:t,mesh:a,pos:a.position})}updatePickups(e){let t=this.player;for(let i of this.pickups)if(!i.taken&&(i.mesh.rotation.y+=e*1.5,i.pos.distanceTo(t.pos)<1.6)){if(i.taken=!0,this.scene.remove(i.mesh),Zu(),i.kind==="ammo"){for(let s of t.weapons){let a=Bt[s];a.reserve&&(t.ammo[s].res=Math.min(a.reserve*2,t.ammo[s].res+Math.ceil(a.mag*(s==="rpg7"?1:1.2))))}this.msg("+ Munici\xF3n",1.2)}i.kind==="med"&&(t.medkits++,this.msg("+ Botiqu\xEDn",1.2)),i.kind==="gren"&&(t.grenades++,this.msg("+ Granada",1.2))}this.pickups=this.pickups.filter(i=>!i.taken)}updateInteract(e){let t=this.player,i=this.input,s=this.W.sites,a=null,r=null,o=0;for(let l of this.agents)if(!(!l.alive||l.pos.distanceTo(t.pos)>2.6)){if(l.state==="captive"){a=this.level.obj.evac?`Guiar a ${l.name} a un lugar seguro`:`Liberar a ${l.name}`,r=()=>{l.state="escort",this.W.extractMarker.ring.visible=this.W.extractMarker.beam.visible=!0,this.msg(`${l.name} te sigue. Ll\xE9valo a la extracci\xF3n (verde).`),ls(),this.updateObjectiveText()};break}if(l.state==="surrender"&&!l.spared){a="Perdonar y dejar ir",r=()=>l.spare();break}}if(!r&&s.intel){for(let l of s.intel)if(!l.done&&l.pos.distanceTo(t.pos)<2.4){a="Recoger documentos",r=()=>{l.done=!0,this.scene.remove(l.mesh),this.collected++,ls(),this.msg(`Documentos ${this.collected}/${this.level.obj.n}`),this.checkObjectives()};break}}if(!r&&s.targets){for(let l of s.targets)if(!l.done&&!l.armed&&l.pos.distanceTo(t.pos)<3.6){a=this.level.obj.label||"Colocar carga explosiva (mant\xE9n)",o=this.op?.defuse?3:1.8,r=()=>{if(this.op?.defuse){l.done=!0,l.mesh.scale.setScalar(.4),this.sabotaged++,ls(),this.msg(`Mina desactivada ${this.sabotaged}/${this.level.obj.n}`),this.checkObjectives();return}l.armed=!0,l.timer=4,this.msg("\xA1Carga colocada! Al\xE9jate.",2),Ju()};break}}if(r?o>0?i.interact?(t.interactT+=e,t.interactT>=o&&(t.interactT=0,r(),i.interact=!1)):t.interactT=0:i.interact&&(r(),i.interact=!1):t.interactT=0,this.ui.prompt(a,o?t.interactT/o:0),s.targets)for(let l of s.targets)l.armed&&!l.done&&(l.timer-=e,Math.floor(l.timer*2)!==Math.floor((l.timer+e)*2)&&Ju(),l.timer<=0&&this.destroyTarget(l))}destroyTarget(e){if(e.done)return;e.done=!0,this.explode(e.pos.clone().add(yt(0,1,0)),7,160,this.player),e.mesh.traverse(i=>{i.isMesh&&(i.material=new Wt({color:1709586}))}),e.mesh.scale.y=.6;let t=new Be(new bn(1.2,3,7),new yi({color:16740384,transparent:!0,opacity:.8}));t.position.copy(e.pos).add(yt(0,1.8,0)),this.scene.add(t),this.effects.push({mesh:t,t:0,life:1e9,kind:"fire"}),this.sabotaged++,ls(),this.msg(`Objetivo saboteado ${this.sabotaged}/${this.level.obj.n}`),this.checkObjectives()}onNeutralized(e){e.kind!=="enemy"||e._counted||(e._counted=!0,this.neutralized++,this.checkObjectives())}onHostageSaved(e){this.saved++,ls(),this.msg(`${e.name} a salvo (${this.saved}/${this.level.obj.n})`),this.checkObjectives()}remainingEnemies(){return this.agents.filter(e=>e.kind==="enemy"&&e.alive&&!e.surrendered).length+(this.reserve?.length||0)}checkObjectives(){if(this.ended||this.objDone)return;let e=this.level.obj,t=!1;switch(e.type){case"eliminar":t=this.remainingEnemies()===0;break;case"jefe":t=this.bossDead&&this.heliDead;break;case"recuperar":this.collected>=e.n&&!this.needExtract&&(this.needExtract=!0,this.showExtract("Inteligencia asegurada. Ve a la extracci\xF3n."));break;case"sabotaje":this.sabotaged>=e.n&&!this.needExtract&&(this.needExtract=!0,this.showExtract("Objetivos destruidos. Ve a la extracci\xF3n."));break;case"rescatar":{let i=this.agents.filter(s=>s.kind==="hostage"&&!s.alive&&s.state==="dead").length;if(i&&(this.level.rescueLucia||this.saved+i>=e.n&&this.saved===0)){this.fail(this.level.rescueLucia?"Luc\xEDa no sobrevivi\xF3.":"Ning\xFAn reh\xE9n sobrevivi\xF3.");return}t=this.saved>0&&this.saved+i>=e.n;break}case"defender":t=this.defT<=0;break;case"extraccion":break}this.updateObjectiveText(),t&&this.complete()}showExtract(e){this.W.extractMarker.ring.visible=this.W.extractMarker.beam.visible=!0,this.msg(e,4),ls(),this.updateObjectiveText()}updateObjectives(e){let t=this.level.obj,i=this.player;if(t.type==="extraccion"&&(this.W.extractMarker.ring.visible=this.W.extractMarker.beam.visible=!0,i.pos.distanceTo(this.W.extract)<5.5&&this.complete()),this.needExtract&&i.pos.distanceTo(this.W.extract)<5.5&&this.complete(),t.type==="defender"&&!this.objDone){if(i.pos.distanceTo(this.W.sites.defend)<16?this.defT-=e:Math.floor(this.time)%4===0&&Math.floor(this.time-e)%4!==0&&this.msg("\xA1Vuelve a la zona de defensa (azul)!",1.5),this.waveT-=e,this.waveT<=0&&this.reserve.length){this.waveT=10;let a=Math.min(4,this.reserve.length),r=rt(0,Math.PI*2);for(let o=0;o<a;o++){let l=this.reserve.shift(),c=this.W.freeSpot(Math.cos(r)*75,Math.sin(r)*75-10,10),h=new dn(this,{kind:"enemy",faction:l.fac,team:"E1",type:l.type,pos:c});h.state="search",h.lastSeen=this.W.sites.defend.clone(),this.agents.push(h)}this.msg("\xA1Llegan refuerzos enemigos!",2)}this.defT<=0&&this.checkObjectives()}this.updateObjectiveText(!0)}updateObjectiveText(e=!1){let t=this.level.obj,i=qn[t.type](t),s="";switch(t.type){case"eliminar":s=`${this.enemyTotal-this.remainingEnemies()}/${this.enemyTotal}`;break;case"recuperar":s=`${this.collected}/${t.n}`;break;case"sabotaje":s=`${this.sabotaged}/${t.n}`;break;case"rescatar":s=`${this.saved}/${t.n}`;break;case"defender":s=`${Math.max(0,Math.ceil(this.defT))} s`;break;case"jefe":s=this.bossDead?this.heliDead?"\u2714":"Derriba el helic\xF3ptero":"";break}this.needExtract&&(i="Llega al punto de extracci\xF3n (verde)",s=""),this.ui.objective(i,s)}nextObjectivePos(){let e=this.player,t=this.W.sites,i=this.level.obj;if(this.needExtract||i.type==="extraccion")return this.W.extract;let s=a=>a.reduce((r,o)=>!r||o.distanceTo(e.pos)<r.distanceTo(e.pos)?o:r,null);return i.type==="recuperar"?s(t.intel.filter(a=>!a.done).map(a=>a.pos)):i.type==="sabotaje"?s(t.targets.filter(a=>!a.done&&!a.armed).map(a=>a.pos)):i.type==="rescatar"?this.agents.some(a=>a.state==="escort")?this.W.extract:s(this.agents.filter(a=>a.state==="captive").map(a=>a.pos)):i.type==="defender"?t.defend:i.type==="jefe"&&this.boss&&this.boss.alive?this.boss.lastSeenT>-99||this.boss.pos.distanceTo(e.pos)<60?this.boss.pos:null:i.type==="jefe"&&this.heli&&this.heli.alive&&this.heli.active?this.heli.pos:i.type==="eliminar"&&this.remainingEnemies()<=3?s(this.agents.filter(a=>a.kind==="enemy"&&a.alive&&!a.surrendered).map(a=>a.pos)):null}complete(){this.ended||(this.objDone=!0,this.ended=!0,ls(),this.input.exitPointer(),setTimeout(()=>{this.running=!1,this.ui.levelComplete(this)},1200))}fail(e){this.ended||(this.ended=!0,this.input.exitPointer(),setTimeout(()=>{this.running=!1,this.ui.levelFailed(this,e)},1500))}render(){this.scene&&this.renderer.render(this.scene,this.camera)}resize(){this.camera.aspect=innerWidth/innerHeight,this.camera.updateProjectionMatrix()}};var b0={NAR:[[[-78.641,1.259],[-78.829,1.434],[-78.861,1.558],[-78.9,1.545],[-79.022,1.638],[-78.846,1.822],[-78.759,1.831],[-78.571,1.782],[-78.545,1.915],[-78.591,1.897],[-78.608,2.028],[-78.666,1.983],[-78.703,2.19],[-78.574,2.433],[-78.559,2.382],[-78.525,2.496],[-78.346,2.648],[-78.255,2.542],[-78.27,2.635],[-78.247,2.664],[-78.208,2.537],[-78.132,2.493],[-78.085,2.516],[-78.096,2.651],[-77.984,2.587],[-77.933,2.477],[-77.949,2.382],[-77.84,2.177],[-77.703,2.143],[-77.446,2.221],[-77.313,2.171],[-77.326,2.062],[-77.199,1.961],[-77.283,1.856],[-77.325,1.689],[-77.099,1.668],[-76.941,1.728],[-76.845,1.607],[-76.854,1.558],[-76.924,1.503],[-76.912,1.313],[-76.97,1.295],[-76.991,1.226],[-77.089,1.186],[-77.087,1.073],[-77.032,1.041],[-77.038,.996],[-77.119,.835],[-77.239,.697],[-77.109,.585],[-77.125,.54],[-77.086,.391],[-77.104,.354],[-77.185,.335],[-77.424,.408],[-77.468,.651],[-77.543,.656],[-77.646,.716],[-77.703,.843],[-77.848,.809],[-77.903,.832],[-77.918,.874],[-78.078,.901],[-78.349,1.056],[-78.485,1.193],[-78.57,1.196],[-78.602,1.264]],[[-78.131,2.627],[-78.096,2.54],[-78.134,2.504],[-78.207,2.575],[-78.217,2.67],[-78.166,2.686]]],PUT:[[[-76.178,.4],[-76.312,.459],[-76.416,.402],[-76.408,.255],[-76.565,.216],[-76.725,.278],[-76.734,.233],[-76.882,.24],[-77.104,.354],[-77.085,.397],[-77.112,.594],[-77.239,.697],[-77.119,.835],[-77.029,1.023],[-77.087,1.073],[-77.089,1.186],[-76.977,1.238],[-76.97,1.295],[-76.746,1.33],[-76.654,1.438],[-76.588,1.407],[-76.52,1.302],[-76.546,1.118],[-76.492,1.025],[-76.351,.977],[-76.21,.972],[-76.062,1.043],[-75.95,1.035],[-75.828,.879],[-75.6,.847],[-75.459,.749],[-75.274,.736],[-75.187,.496],[-75.096,.507],[-75.072,.473],[-74.996,.47],[-74.962,.271],[-74.743,.2],[-74.683,.151],[-74.664,-.054],[-74.559,-.117],[-74.47,-.126],[-74.43,-.083],[-74.399,-.132],[-74.328,-.123],[-74.252,-.221],[-74.193,-.22],[-74.169,-.258],[-74.117,-.246],[-73.99,-.35],[-73.864,-.393],[-74.415,-.564],[-74.642,-.34],[-74.687,-.353],[-74.791,-.313],[-74.755,-.278],[-74.825,-.17],[-74.873,-.222],[-74.933,-.209],[-75.142,-.043],[-75.222,-.032],[-75.283,-.107],[-75.465,-.04],[-75.627,.079],[-75.79,.084],[-75.952,.204],[-76.053,.364],[-76.12,.352],[-76.136,.397]]],CHO:[[[-77.469,8.538],[-77.434,8.628],[-77.367,8.678],[-77.275,8.496],[-77.144,8.421],[-77.053,8.276],[-76.985,8.256],[-76.96,8.065],[-77.022,7.898],[-77.12,7.842],[-77.126,7.781],[-76.877,7.565],[-76.692,7.354],[-76.543,7.267],[-76.508,7.186],[-76.505,7.074],[-76.546,6.991],[-76.683,7.026],[-76.817,7.008],[-76.811,6.863],[-76.973,6.81],[-76.949,6.732],[-76.97,6.705],[-76.932,6.672],[-76.906,6.694],[-76.901,6.65],[-76.866,6.64],[-76.893,6.582],[-76.788,6.483],[-76.798,6.301],[-76.674,6.162],[-76.35,6.192],[-76.258,6.174],[-76.217,6.035],[-76.111,5.976],[-76.136,5.837],[-76.088,5.728],[-76.098,5.643],[-76.042,5.577],[-76.093,5.455],[-76.166,5.409],[-76.183,5.352],[-76.098,5.175],[-76.076,5.036],[-76.17,4.889],[-76.299,4.764],[-76.317,4.679],[-76.427,4.582],[-76.456,4.421],[-76.547,4.392],[-76.496,4.32],[-76.497,4.238],[-76.443,4.188],[-76.575,4.056],[-76.654,4.063],[-76.743,3.995],[-76.893,4.042],[-76.957,4.123],[-77.066,4.104],[-77.155,4.183],[-77.221,4.168],[-77.254,4.242],[-77.236,4.265],[-77.337,4.269],[-77.387,4.347],[-77.313,4.471],[-77.333,4.471],[-77.319,4.684],[-77.299,4.656],[-77.292,4.682],[-77.326,4.753],[-77.258,4.704],[-77.349,4.854],[-77.373,5.149],[-77.346,5.245],[-77.381,5.375],[-77.409,5.386],[-77.381,5.403],[-77.462,5.501],[-77.559,5.503],[-77.491,5.595],[-77.405,5.628],[-77.333,5.615],[-77.246,5.734],[-77.353,6.026],[-77.367,5.999],[-77.484,6.189],[-77.483,6.294],[-77.415,6.239],[-77.381,6.301],[-77.399,6.388],[-77.36,6.39],[-77.381,6.445],[-77.345,6.566],[-77.415,6.636],[-77.411,6.694],[-77.463,6.721],[-77.538,6.664],[-77.532,6.712],[-77.593,6.828],[-77.671,6.88],[-77.696,6.849],[-77.665,7.016],[-77.696,7.075],[-77.696,7.047],[-77.896,7.235],[-77.82,7.477],[-77.755,7.486],[-77.731,7.53],[-77.764,7.706],[-77.74,7.719],[-77.68,7.671],[-77.613,7.537],[-77.58,7.528],[-77.34,7.707],[-77.38,7.774],[-77.3,7.902],[-77.163,7.939],[-77.317,8.251],[-77.374,8.289],[-77.422,8.456],[-77.489,8.474]],[[-77.435,4.153],[-77.36,4.221],[-77.285,4.211],[-77.299,4.179],[-77.35,4.195]],[[-77.353,4.265],[-77.272,4.258],[-77.303,4.218],[-77.333,4.245],[-77.55,4.205],[-77.5,4.261],[-77.436,4.258],[-77.463,4.286],[-77.428,4.286],[-77.452,4.292],[-77.415,4.321],[-77.428,4.341]]],GUA:[[[-67.065,1.173],[-67.098,1.253],[-67.074,1.541],[-67.117,1.71],[-67.382,2.123],[-67.44,2.14],[-67.593,2.055],[-67.821,1.784],[-67.929,1.741],[-68.032,1.778],[-68.111,1.942],[-68.177,1.973],[-68.192,2.015],[-68.28,1.829],[-68.163,1.721],[-69.352,1.72],[-69.542,1.773],[-69.841,1.708],[-70.05,1.781],[-70.164,1.885],[-70.103,2.122],[-69.994,2.213],[-70.037,2.277],[-70.285,2.258],[-70.304,2.226],[-70.407,2.263],[-70.493,2.245],[-70.503,2.276],[-70.622,2.328],[-70.747,2.529],[-70.909,2.611],[-70.5,2.785],[-70.359,2.861],[-70.281,2.942],[-70.292,3.03],[-70.263,3.063],[-70.309,3.084],[-70.203,3.196],[-70.164,3.186],[-70.16,3.228],[-70.129,3.204],[-70.142,3.276],[-70.116,3.29],[-70.151,3.348],[-70.12,3.417],[-70.069,3.425],[-70.055,3.485],[-70.083,3.525],[-69.963,3.505],[-69.894,3.566],[-69.867,3.531],[-69.849,3.559],[-69.722,3.569],[-69.658,3.532],[-69.649,3.595],[-69.611,3.619],[-69.612,3.686],[-69.474,3.716],[-69.431,3.686],[-69.302,3.7],[-69.28,3.729],[-69.184,3.652],[-69.14,3.675],[-69.106,3.656],[-69.09,3.609],[-69.041,3.655],[-68.962,3.641],[-68.938,3.707],[-68.804,3.69],[-68.81,3.728],[-68.744,3.736],[-68.74,3.773],[-68.689,3.798],[-68.546,3.796],[-68.438,3.873],[-68.445,3.913],[-68.373,3.924],[-68.356,4.02],[-68.268,4.003],[-68.252,3.943],[-68.188,3.973],[-68.183,3.922],[-68.093,4.005],[-68.049,3.956],[-68.013,3.998],[-67.999,3.936],[-67.951,3.957],[-67.877,3.923],[-67.797,3.954],[-67.717,4.04],[-67.632,3.762],[-67.5,3.718],[-67.404,3.504],[-67.305,3.426],[-67.396,3.267],[-67.839,2.886],[-67.856,2.79],[-67.751,2.842],[-67.69,2.806],[-67.627,2.813],[-67.576,2.691],[-67.5,2.675],[-67.325,2.475],[-67.19,2.394],[-67.174,2.336],[-67.217,2.266],[-67.178,2.154],[-67.115,2.103],[-67.133,1.991],[-67.067,1.894],[-66.934,1.502],[-66.933,1.425],[-66.884,1.35],[-66.901,1.289],[-66.875,1.223]]],VAU:[[[-69.841,1.708],[-69.852,1.059],[-69.75,1.091],[-69.716,1.059],[-69.478,1.061],[-69.418,1.029],[-69.339,1.064],[-69.233,.988],[-69.21,.908],[-69.152,.868],[-69.192,.729],[-69.141,.668],[-69.162,.631],[-69.297,.618],[-69.302,.657],[-69.363,.641],[-69.478,.733],[-69.594,.689],[-69.619,.651],[-69.695,.669],[-69.805,.607],[-70.054,.588],[-70.068,-.16],[-69.934,-.314],[-69.62,-.525],[-69.584,-.645],[-69.628,-.733],[-69.533,-.934],[-69.443,-1.008],[-69.448,-1.092],[-69.399,-1.183],[-69.421,-1.239],[-69.465,-1.18],[-69.564,-1.137],[-69.651,-1.16],[-69.649,-1.055],[-69.716,-.995],[-69.774,-1.044],[-69.865,-1.026],[-69.931,-1.055],[-69.947,-1.029],[-69.903,-.916],[-70.1,-.942],[-70.124,-.974],[-70.072,-1.044],[-70.138,-1.071],[-70.196,-1.023],[-70.186,-.956],[-70.242,-.988],[-70.28,-.934],[-70.213,-.852],[-70.273,-.752],[-70.235,-.72],[-70.244,-.564],[-70.305,-.534],[-70.216,-.423],[-70.28,-.405],[-70.33,-.434],[-70.334,-.472],[-70.448,-.466],[-70.501,-.36],[-70.567,-.36],[-70.741,-.279],[-70.787,-.322],[-70.847,-.321],[-70.984,.001],[-71.14,.038],[-71.174,.116],[-71.268,.098],[-71.421,.192],[-71.539,.178],[-71.689,.258],[-71.787,.373],[-71.847,.356],[-71.843,.417],[-71.936,.487],[-71.933,.555],[-71.995,.576],[-72.036,.664],[-71.757,.971],[-71.673,.982],[-71.61,1.043],[-71.553,1.161],[-71.505,1.115],[-71.552,1.262],[-71.405,1.599],[-71.391,1.732],[-71.264,1.673],[-70.905,1.919],[-70.655,1.904],[-70.444,1.988],[-70.202,2.031],[-70.105,2.101],[-70.157,1.869],[-70,1.755]]],AMA:[[[-69.421,-1.239],[-69.965,-4.236],[-70.031,-4.132],[-70.188,-4.029],[-70.217,-3.925],[-70.311,-3.829],[-70.378,-3.819],[-70.491,-3.878],[-70.734,-3.782],[-70.051,-2.715],[-70.095,-2.633],[-70.15,-2.669],[-70.184,-2.62],[-70.236,-2.625],[-70.274,-2.546],[-70.365,-2.558],[-70.358,-2.487],[-70.445,-2.499],[-70.579,-2.405],[-70.599,-2.447],[-70.648,-2.451],[-70.707,-2.328],[-70.788,-2.307],[-70.905,-2.211],[-71.021,-2.197],[-71.03,-2.264],[-71.12,-2.252],[-71.209,-2.339],[-71.315,-2.334],[-71.421,-2.376],[-71.412,-2.327],[-71.456,-2.255],[-71.498,-2.315],[-71.538,-2.223],[-71.679,-2.17],[-71.731,-2.19],[-71.746,-2.132],[-71.836,-2.18],[-71.949,-2.324],[-72.062,-2.32],[-72.176,-2.41],[-72.251,-2.396],[-72.284,-2.433],[-72.378,-2.451],[-72.644,-2.334],[-72.712,-2.422],[-72.734,-2.368],[-72.762,-2.402],[-72.805,-2.378],[-72.935,-2.425],[-72.988,-2.338],[-73.056,-2.3],[-73.084,-2.345],[-73.159,-2.293],[-73.198,-2.214],[-73.111,-2.073],[-73.169,-1.959],[-73.193,-1.789],[-73.257,-1.742],[-73.268,-1.772],[-73.351,-1.791],[-73.511,-1.699],[-73.529,-1.635],[-73.485,-1.572],[-73.497,-1.478],[-73.574,-1.417],[-73.563,-1.372],[-73.637,-1.255],[-73.755,-1.183],[-73.803,-1.224],[-73.857,-1.211],[-73.92,-1.114],[-73.981,-1.107],[-73.983,-1.066],[-74.037,-1.08],[-74.077,-.991],[-74.12,-1.021],[-74.267,-.972],[-74.344,-.859],[-74.289,-.836],[-74.303,-.785],[-74.385,-.722],[-74.365,-.676],[-74.415,-.564],[-73.864,-.393],[-73.714,-.387],[-73.554,-.521],[-73.389,-.531],[-73.332,-.507],[-73.165,-.608],[-73.081,-.594],[-72.997,-.527],[-72.885,-.602],[-72.75,-.559],[-72.55,-.683],[-72.422,-.557],[-72.325,-.629],[-72.28,-.621],[-72.242,-.587],[-72.232,-.467],[-72.129,-.326],[-72.037,-.26],[-71.774,-.225],[-71.689,-.086],[-71.39,.067],[-71.322,.133],[-71.252,.096],[-71.174,.116],[-71.14,.038],[-70.972,-.013],[-70.847,-.321],[-70.787,-.322],[-70.741,-.279],[-70.567,-.36],[-70.501,-.36],[-70.448,-.466],[-70.334,-.472],[-70.33,-.434],[-70.28,-.405],[-70.216,-.423],[-70.305,-.534],[-70.244,-.564],[-70.235,-.72],[-70.273,-.752],[-70.213,-.852],[-70.28,-.934],[-70.242,-.988],[-70.186,-.956],[-70.196,-1.023],[-70.138,-1.071],[-70.072,-1.044],[-70.124,-.974],[-70.1,-.942],[-69.903,-.916],[-69.947,-1.029],[-69.931,-1.055],[-69.865,-1.026],[-69.774,-1.044],[-69.716,-.995],[-69.649,-1.055],[-69.651,-1.16],[-69.564,-1.137],[-69.465,-1.18]]],LAG:[[[-71.328,11.85],[-71.991,11.649],[-72.267,11.155],[-72.499,11.121],[-72.576,10.957],[-72.683,10.856],[-72.754,10.675],[-72.915,10.428],[-73.14,10.404],[-73.181,10.457],[-73.075,10.63],[-73.25,10.734],[-73.285,10.852],[-73.606,10.846],[-73.65,11.01],[-73.638,11.139],[-73.582,11.191],[-73.566,11.277],[-73.292,11.294],[-72.741,11.708],[-72.433,11.796],[-72.263,11.886],[-72.139,12.105],[-72.171,12.234],[-71.97,12.255],[-72.015,12.194],[-71.967,12.153],[-71.938,12.166],[-71.868,12.208],[-71.871,12.256],[-71.961,12.283],[-71.829,12.376],[-71.809,12.372],[-71.843,12.338],[-71.803,12.324],[-71.733,12.41],[-71.694,12.365],[-71.631,12.427],[-71.679,12.417],[-71.659,12.44],[-71.694,12.427],[-71.686,12.455],[-71.735,12.414],[-71.697,12.464],[-71.511,12.443],[-71.227,12.305],[-71.107,12.075],[-71.138,12.016],[-71.299,11.92]]],CES:[[[-72.915,10.428],[-72.936,10.175],[-72.988,9.999],[-72.986,9.812],[-73.108,9.578],[-73.178,9.523],[-73.324,9.256],[-73.391,9.195],[-73.364,9.165],[-73.437,9.116],[-73.427,8.782],[-73.562,8.609],[-73.492,8.462],[-73.527,8.381],[-73.456,8.324],[-73.406,8.374],[-73.42,8.455],[-73.357,8.439],[-73.409,8.128],[-73.376,8.03],[-73.289,7.986],[-73.291,7.946],[-73.351,7.896],[-73.396,7.747],[-73.484,7.682],[-73.598,7.737],[-73.752,7.741],[-73.744,7.831],[-73.67,7.929],[-73.771,8.077],[-73.796,8.213],[-73.755,8.329],[-73.762,8.459],[-73.83,8.644],[-73.808,8.817],[-73.87,8.888],[-73.8,9.056],[-73.879,9.184],[-73.959,9.203],[-73.956,9.295],[-74.001,9.399],[-74.137,9.498],[-74.027,9.591],[-73.876,9.569],[-73.784,9.597],[-73.842,9.79],[-74.066,10.054],[-74.051,10.17],[-73.906,10.368],[-73.77,10.391],[-73.571,10.512],[-73.614,10.65],[-73.564,10.744],[-73.646,10.771],[-73.606,10.846],[-73.285,10.852],[-73.25,10.734],[-73.075,10.63],[-73.181,10.457],[-73.14,10.404]]],NSA:[[[-73.01,9.295],[-72.955,9.104],[-72.827,9.142],[-72.791,9.114],[-72.675,8.652],[-72.387,8.339],[-72.396,8.257],[-72.334,8.065],[-72.407,8.044],[-72.491,7.938],[-72.452,7.833],[-72.479,7.484],[-72.415,7.414],[-72.206,7.382],[-72.164,7.329],[-72.164,7.221],[-72.098,7.087],[-71.994,7.013],[-72.182,7.04],[-72.242,6.979],[-72.288,7.006],[-72.383,6.878],[-72.505,6.915],[-72.547,6.885],[-72.561,6.999],[-72.67,6.973],[-72.689,7.005],[-72.745,6.989],[-72.879,7.06],[-72.83,7.162],[-72.881,7.256],[-72.842,7.358],[-72.903,7.476],[-72.984,7.547],[-72.991,7.613],[-73.216,7.63],[-73.261,7.545],[-73.36,7.55],[-73.497,7.601],[-73.64,7.745],[-73.505,7.679],[-73.453,7.696],[-73.366,7.792],[-73.351,7.896],[-73.287,7.96],[-73.319,8.012],[-73.376,8.03],[-73.409,8.128],[-73.357,8.439],[-73.42,8.455],[-73.406,8.374],[-73.462,8.328],[-73.529,8.385],[-73.492,8.462],[-73.562,8.588],[-73.547,8.645],[-73.427,8.782],[-73.437,9.116],[-73.408,9.155],[-73.212,9.173]]],ARA:[[[-71.964,7.006],[-71.848,6.984],[-71.774,7.029],[-71.62,7.052],[-71.468,7.012],[-71.293,7.026],[-71.276,6.984],[-71.184,6.963],[-71.136,6.992],[-71.011,6.991],[-70.896,7.069],[-70.703,7.1],[-70.579,7.086],[-70.511,7.01],[-70.319,6.938],[-70.129,6.973],[-69.432,6.122],[-69.532,6.062],[-69.785,6.062],[-69.856,6.026],[-70.165,6.268],[-70.348,6.279],[-70.505,6.225],[-70.727,6.209],[-71.207,6.274],[-71.462,6.199],[-71.722,6.2],[-72.156,6.074],[-72.26,6.138],[-72.351,6.298],[-72.273,6.432],[-72.236,6.426],[-72.136,6.504],[-72.102,6.729]]],BOY:[[[-71.994,7.013],[-71.965,7.001],[-72.102,6.729],[-72.136,6.504],[-72.282,6.422],[-72.416,6.204],[-72.341,6.079],[-72.393,5.901],[-72.447,5.854],[-72.311,5.774],[-72.238,5.683],[-72.319,5.506],[-72.421,5.558],[-72.69,5.278],[-72.808,5.384],[-72.858,5.346],[-72.938,5.24],[-72.953,5.16],[-72.906,5.083],[-72.974,4.979],[-73.031,4.985],[-73.069,4.811],[-73.053,4.735],[-73.113,4.664],[-73.218,4.678],[-73.228,4.724],[-73.296,4.73],[-73.368,4.798],[-73.403,4.871],[-73.523,4.888],[-73.545,4.919],[-73.476,5.066],[-73.522,5.237],[-73.585,5.305],[-73.59,5.386],[-73.654,5.462],[-73.792,5.508],[-73.813,5.562],[-74,5.374],[-74.089,5.42],[-74.098,5.456],[-74.25,5.491],[-74.314,5.614],[-74.288,5.682],[-74.339,5.826],[-74.441,5.767],[-74.534,5.791],[-74.646,5.753],[-74.662,5.772],[-74.591,5.918],[-74.605,5.978],[-74.574,6.002],[-74.605,6.136],[-74.567,6.241],[-74.519,6.282],[-74.42,6.074],[-74.357,6.039],[-74.29,6.071],[-74.27,6.05],[-74.239,5.982],[-74.257,5.848],[-74.175,5.901],[-73.973,5.733],[-73.894,5.747],[-73.879,5.711],[-73.737,5.761],[-73.649,5.715],[-73.589,5.989],[-73.499,6.107],[-73.382,6.001],[-73.401,5.922],[-73.472,5.848],[-73.403,5.756],[-73.351,5.863],[-73.286,5.856],[-73.219,5.982],[-73.017,5.941],[-72.894,6.123],[-72.817,6.153],[-72.755,6.23],[-72.733,6.457],[-72.792,6.567],[-72.709,6.529],[-72.662,6.435],[-72.551,6.49],[-72.477,6.76],[-72.505,6.915],[-72.383,6.878],[-72.288,7.006],[-72.242,6.979],[-72.182,7.04]]],VID:[[[-67.456,6.193],[-67.491,6.114],[-67.429,6.038],[-67.422,5.978],[-67.625,5.785],[-67.649,5.656],[-67.617,5.542],[-67.652,5.478],[-67.81,5.379],[-67.844,5.297],[-67.815,5.21],[-67.827,5.12],[-67.793,5.063],[-67.875,4.533],[-67.793,4.429],[-67.799,4.235],[-67.714,4.056],[-67.797,3.954],[-67.838,3.924],[-67.951,3.957],[-67.999,3.936],[-68.013,3.998],[-68.049,3.956],[-68.093,4.005],[-68.169,3.92],[-68.188,3.973],[-68.252,3.943],[-68.268,4.003],[-68.356,4.02],[-68.373,3.924],[-68.445,3.913],[-68.438,3.873],[-68.546,3.796],[-68.689,3.798],[-68.74,3.773],[-68.744,3.736],[-68.81,3.728],[-68.804,3.69],[-68.938,3.707],[-68.962,3.641],[-69.041,3.655],[-69.09,3.609],[-69.106,3.656],[-69.14,3.675],[-69.184,3.652],[-69.28,3.729],[-69.302,3.7],[-69.431,3.686],[-69.474,3.716],[-69.603,3.692],[-69.658,3.532],[-69.722,3.569],[-69.849,3.559],[-69.867,3.531],[-69.894,3.566],[-69.963,3.505],[-70.083,3.525],[-70.055,3.485],[-70.069,3.425],[-70.12,3.417],[-70.151,3.348],[-70.116,3.29],[-70.142,3.276],[-70.129,3.204],[-70.16,3.228],[-70.164,3.186],[-70.203,3.196],[-70.309,3.084],[-70.263,3.063],[-70.292,3.03],[-70.275,2.96],[-70.383,2.847],[-70.5,2.785],[-70.695,2.869],[-70.686,2.823],[-70.735,2.783],[-70.748,2.814],[-70.811,2.792],[-70.962,2.866],[-70.98,2.813],[-70.987,2.855],[-71.064,2.869],[-71.06,4.919],[-70.96,5.118],[-70.696,5.314],[-70.679,5.389],[-70.449,5.533],[-70.123,5.621],[-69.987,5.779],[-69.899,5.971],[-69.817,6.055],[-69.532,6.062],[-69.331,6.156],[-69.246,6.081],[-69.061,6.218],[-68.635,6.136],[-68.449,6.195],[-68.304,6.177],[-68.147,6.224],[-68.019,6.212],[-67.924,6.235],[-67.827,6.313],[-67.574,6.266]]],CAU:[[[-77.902,2.696],[-77.785,2.594],[-77.888,2.594],[-77.868,2.64],[-77.914,2.659]],[[-77.806,2.662],[-77.759,2.603],[-77.847,2.648],[-77.883,2.725],[-77.847,2.724]],[[-78.074,2.647],[-77.95,2.675],[-77.888,2.635],[-77.904,2.58],[-77.76,2.592],[-77.812,2.764],[-77.734,2.786],[-77.786,2.795],[-77.765,2.816],[-77.689,2.792],[-77.735,2.822],[-77.708,2.848],[-77.668,2.867],[-77.642,2.846],[-77.658,2.877],[-77.709,2.861],[-77.716,2.898],[-77.696,2.929],[-77.64,2.9],[-77.627,2.991],[-77.722,2.982],[-77.54,3.197],[-77.48,3.227],[-77.542,3.246],[-77.465,3.302],[-77.372,3.17],[-77.319,3.175],[-77.261,3.124],[-77.11,3.192],[-76.87,3.093],[-76.779,3.184],[-76.673,3.108],[-76.553,3.11],[-76.448,3.204],[-76.463,3.285],[-76.437,3.318],[-76.076,3.213],[-76.113,3.095],[-76.045,3.036],[-76.024,2.912],[-75.781,2.67],[-75.823,2.53],[-75.795,2.475],[-75.878,2.427],[-75.966,2.491],[-76.05,2.421],[-76.234,2.352],[-76.379,2.42],[-76.393,2.367],[-76.357,2.272],[-76.417,2.131],[-76.551,2.122],[-76.601,1.959],[-76.577,1.88],[-76.382,1.659],[-76.145,1.576],[-76.282,1.34],[-76.297,1.196],[-76.255,1.138],[-76.16,1.133],[-76.061,1.044],[-76.078,1.021],[-76.21,.972],[-76.351,.977],[-76.512,1.039],[-76.546,1.118],[-76.52,1.302],[-76.588,1.407],[-76.654,1.438],[-76.773,1.314],[-76.912,1.313],[-76.924,1.503],[-76.844,1.599],[-76.924,1.72],[-77.099,1.668],[-77.325,1.689],[-77.283,1.856],[-77.199,1.961],[-77.326,2.062],[-77.313,2.171],[-77.446,2.221],[-77.703,2.143],[-77.84,2.177],[-77.949,2.382],[-77.953,2.556]],[[-78.187,2.99],[-78.164,3.002],[-78.167,2.96],[-78.22,2.934]]],VAC:[[[-77.465,3.302],[-77.469,3.345],[-77.381,3.388],[-77.319,3.32],[-77.367,3.402],[-77.353,3.43],[-77.333,3.412],[-77.333,3.512],[-77.264,3.471],[-77.299,3.512],[-77.275,3.533],[-77.322,3.548],[-77.278,3.546],[-77.285,3.581],[-77.21,3.581],[-77.189,3.663],[-77.118,3.678],[-77.171,3.677],[-77.126,3.717],[-77.185,3.704],[-77.201,3.743],[-77.126,3.734],[-77.175,3.758],[-77.126,3.779],[-77.15,3.814],[-77.12,3.799],[-77.114,3.853],[-77.032,3.916],[-77.126,3.93],[-77.123,3.886],[-77.181,3.853],[-77.292,3.861],[-77.272,3.885],[-77.312,3.908],[-77.3,3.969],[-77.21,3.977],[-77.244,3.977],[-77.189,4.067],[-77.264,4.108],[-77.264,4.067],[-77.319,4.053],[-77.362,3.928],[-77.431,4.013],[-77.408,4.046],[-77.435,4.153],[-77.35,4.195],[-77.299,4.179],[-77.254,4.242],[-77.221,4.168],[-77.155,4.183],[-77.066,4.104],[-76.957,4.123],[-76.893,4.042],[-76.761,3.996],[-76.654,4.063],[-76.575,4.056],[-76.44,4.201],[-76.497,4.238],[-76.496,4.32],[-76.546,4.395],[-76.456,4.421],[-76.427,4.582],[-76.317,4.679],[-76.299,4.764],[-76.17,4.889],[-76.076,5.036],[-75.981,4.873],[-75.922,4.872],[-75.919,4.77],[-75.852,4.777],[-75.854,4.732],[-75.714,4.713],[-75.716,4.659],[-75.825,4.664],[-75.862,4.613],[-75.89,4.424],[-75.809,4.397],[-75.788,4.351],[-75.838,4.122],[-75.745,4.042],[-75.796,4.008],[-75.989,3.647],[-76.076,3.213],[-76.437,3.318],[-76.463,3.285],[-76.448,3.204],[-76.553,3.11],[-76.673,3.108],[-76.779,3.184],[-76.87,3.093],[-77.11,3.192],[-77.261,3.124],[-77.319,3.175],[-77.372,3.17]]],ANT:[[[-76.985,8.256],[-76.962,8.267],[-76.963,8.204],[-76.918,8.189],[-76.943,8.129],[-76.832,8.137],[-76.847,8.096],[-76.825,8.103],[-76.86,8.083],[-76.839,8.055],[-76.866,8.062],[-76.832,8.027],[-76.908,8.044],[-76.934,7.965],[-76.854,7.913],[-76.757,7.924],[-76.731,8.051],[-76.759,8.115],[-76.775,8.417],[-76.839,8.5],[-76.947,8.545],[-76.894,8.62],[-76.66,8.687],[-76.647,8.747],[-76.56,8.775],[-76.445,8.87],[-76.346,8.675],[-76.229,8.578],[-76.214,8.453],[-76.419,8.099],[-76.419,7.979],[-76.505,7.741],[-76.498,7.6],[-76.408,7.38],[-75.857,7.367],[-75.769,7.499],[-75.59,7.57],[-75.459,7.808],[-75.229,8.046],[-74.943,8.073],[-74.835,8.189],[-74.552,7.929],[-74.522,7.772],[-74.481,7.724],[-74.574,7.606],[-74.563,7.424],[-74.508,7.363],[-74.469,7.361],[-74.364,7.489],[-74.347,7.433],[-74.396,7.343],[-74.405,7.2],[-74.344,7.01],[-74.253,6.996],[-73.93,7.301],[-73.927,7.126],[-73.888,7.02],[-74.016,6.928],[-74.109,6.79],[-74.293,6.654],[-74.386,6.626],[-74.406,6.475],[-74.379,6.423],[-74.58,6.216],[-74.605,6.136],[-74.574,6.002],[-74.605,5.978],[-74.591,5.918],[-74.662,5.772],[-74.715,5.773],[-74.744,5.7],[-74.777,5.69],[-74.867,5.744],[-75.091,5.66],[-75.092,5.596],[-75.134,5.535],[-75.216,5.503],[-75.276,5.434],[-75.291,5.474],[-75.318,5.464],[-75.385,5.674],[-75.426,5.694],[-75.487,5.67],[-75.601,5.735],[-75.586,5.519],[-75.725,5.559],[-75.858,5.489],[-75.925,5.494],[-76.098,5.643],[-76.088,5.728],[-76.136,5.837],[-76.111,5.976],[-76.217,6.035],[-76.258,6.174],[-76.714,6.178],[-76.798,6.301],[-76.788,6.483],[-76.893,6.582],[-76.866,6.64],[-76.901,6.65],[-76.906,6.694],[-76.932,6.672],[-76.97,6.705],[-76.949,6.732],[-76.973,6.81],[-76.811,6.863],[-76.817,7.008],[-76.683,7.026],[-76.546,6.991],[-76.505,7.074],[-76.508,7.186],[-76.543,7.267],[-76.692,7.354],[-76.877,7.565],[-77.126,7.781],[-77.12,7.842],[-77.022,7.898],[-76.96,8.065]]],COR:[[[-76.445,8.87],[-76.427,8.911],[-76.324,8.941],[-76.264,8.996],[-76.168,9.247],[-76.117,9.266],[-76.096,9.333],[-75.977,9.383],[-75.944,9.441],[-75.811,9.444],[-75.798,9.418],[-75.853,9.412],[-75.812,9.392],[-75.698,9.417],[-75.699,9.354],[-75.465,9.238],[-75.43,9.153],[-75.213,9.042],[-75.209,8.924],[-75.357,8.842],[-75.305,8.491],[-75.184,8.402],[-74.943,8.486],[-74.809,8.351],[-74.801,8.25],[-74.943,8.073],[-75.229,8.046],[-75.459,7.808],[-75.59,7.57],[-75.769,7.499],[-75.857,7.367],[-76.408,7.38],[-76.498,7.6],[-76.505,7.741],[-76.419,7.979],[-76.419,8.099],[-76.214,8.453],[-76.229,8.578],[-76.346,8.675]]],SUC:[[[-75.698,9.417],[-75.621,9.453],[-75.576,9.621],[-75.618,9.689],[-75.705,9.701],[-75.64,9.783],[-75.582,10.092],[-75.486,10.143],[-75.537,10.047],[-75.476,10.04],[-75.478,9.915],[-75.327,9.881],[-75.374,9.64],[-75.298,9.678],[-75.183,9.643],[-75.068,9.54],[-75.008,9.531],[-75.02,9.468],[-74.942,9.469],[-74.904,9.437],[-74.941,9.347],[-74.9,9.177],[-74.825,9.076],[-74.659,8.966],[-74.542,8.815],[-74.603,8.727],[-74.551,8.463],[-74.636,8.332],[-74.805,8.28],[-74.809,8.351],[-74.943,8.486],[-75.184,8.402],[-75.295,8.481],[-75.357,8.842],[-75.209,8.924],[-75.213,9.042],[-75.43,9.153],[-75.465,9.238],[-75.699,9.354]]],BOL:[[[-75.582,10.092],[-75.531,10.241],[-75.704,10.134],[-75.592,10.303],[-75.584,10.282],[-75.516,10.319],[-75.524,10.392],[-75.551,10.419],[-75.578,10.398],[-75.503,10.488],[-75.522,10.433],[-75.493,10.435],[-75.525,10.567],[-75.404,10.68],[-75.258,10.737],[-75.263,10.674],[-75.227,10.628],[-75.254,10.497],[-75.175,10.479],[-75.133,10.403],[-75.077,10.414],[-74.983,10.343],[-74.917,10.267],[-74.943,10.137],[-74.808,10.034],[-74.812,9.985],[-74.879,9.915],[-74.874,9.849],[-74.815,9.769],[-74.828,9.686],[-74.781,9.631],[-74.8,9.449],[-74.636,9.382],[-74.533,9.243],[-74.431,9.267],[-74.413,9.227],[-74.312,9.214],[-74.295,9.166],[-74.238,9.154],[-74.153,9.049],[-74.091,9.029],[-74.043,9.055],[-73.984,8.989],[-73.872,8.973],[-73.882,8.914],[-73.808,8.817],[-73.83,8.644],[-73.755,8.389],[-73.786,8.161],[-73.855,8.105],[-73.872,8.045],[-73.817,7.801],[-73.83,7.61],[-73.913,7.495],[-73.899,7.421],[-73.93,7.301],[-74.253,6.996],[-74.344,7.01],[-74.398,7.169],[-74.396,7.343],[-74.347,7.433],[-74.364,7.489],[-74.489,7.358],[-74.582,7.467],[-74.574,7.606],[-74.481,7.724],[-74.522,7.772],[-74.552,7.929],[-74.835,8.189],[-74.805,8.28],[-74.657,8.317],[-74.604,8.405],[-74.568,8.413],[-74.562,8.57],[-74.603,8.727],[-74.542,8.815],[-74.659,8.966],[-74.825,9.076],[-74.9,9.177],[-74.941,9.347],[-74.904,9.437],[-74.942,9.469],[-75.02,9.468],[-75.008,9.531],[-75.068,9.54],[-75.183,9.643],[-75.298,9.678],[-75.374,9.64],[-75.327,9.881],[-75.478,9.915],[-75.476,10.04],[-75.537,10.047],[-75.486,10.143]],[[-75.23,10.763],[-75.27,10.759],[-75.267,10.795],[-75.229,10.811]],[[-75.587,10.368],[-75.535,10.351],[-75.591,10.319]]],ATL:[[[-75.256,10.709],[-75.256,10.707],[-75.25,10.707],[-75.222,10.735],[-75.23,10.758],[-75.23,10.763],[-75.222,10.779],[-75.225,10.804],[-75.229,10.811],[-75.216,10.827],[-75.171,10.839],[-75.108,10.88],[-75.07,10.89],[-75.05,10.901],[-75.036,10.917],[-75.037,10.933],[-75.024,10.974],[-75,10.986],[-74.982,10.987],[-74.963,10.995],[-74.95,11.009],[-74.926,11.029],[-74.924,11.046],[-74.896,11.046],[-74.862,11.049],[-74.845,11.062],[-74.847,11.088],[-74.838,11.073],[-74.797,11.036],[-74.774,11.01],[-74.766,10.995],[-74.759,10.954],[-74.75,10.941],[-74.729,10.919],[-74.725,10.9],[-74.738,10.864],[-74.742,10.841],[-74.741,10.828],[-74.723,10.775],[-74.722,10.755],[-74.729,10.669],[-74.726,10.605],[-74.729,10.584],[-74.748,10.55],[-74.807,10.51],[-74.825,10.474],[-74.83,10.428],[-74.836,10.406],[-74.864,10.37],[-74.917,10.267],[-74.983,10.343],[-75.008,10.364],[-75.031,10.37],[-75.077,10.414],[-75.133,10.403],[-75.162,10.448],[-75.177,10.457],[-75.169,10.469],[-75.171,10.476],[-75.188,10.482],[-75.205,10.485],[-75.244,10.488],[-75.254,10.497],[-75.254,10.501],[-75.264,10.518],[-75.266,10.531],[-75.255,10.569],[-75.253,10.583],[-75.23,10.6],[-75.228,10.607],[-75.227,10.628],[-75.234,10.647],[-75.263,10.674],[-75.264,10.694]]],MAG:[[[-74.847,11.088],[-74.844,11.11],[-74.523,10.996],[-74.298,10.991],[-74.492,10.979],[-74.517,10.927],[-74.482,10.851],[-74.525,10.883],[-74.597,10.868],[-74.598,10.782],[-74.564,10.831],[-74.544,10.762],[-74.5,10.765],[-74.51,10.845],[-74.477,10.828],[-74.457,10.748],[-74.402,10.748],[-74.362,10.776],[-74.218,11.079],[-74.234,11.241],[-74.153,11.344],[-74.139,11.324],[-74.112,11.358],[-74.084,11.331],[-74.005,11.355],[-73.826,11.277],[-73.566,11.277],[-73.582,11.191],[-73.638,11.139],[-73.651,11],[-73.606,10.846],[-73.646,10.771],[-73.564,10.744],[-73.614,10.65],[-73.571,10.512],[-73.77,10.391],[-73.92,10.357],[-74.051,10.17],[-74.069,10.079],[-74.008,9.958],[-73.842,9.79],[-73.784,9.597],[-73.876,9.569],[-74.027,9.591],[-74.137,9.498],[-74.001,9.399],[-73.956,9.295],[-73.959,9.203],[-73.879,9.184],[-73.8,9.056],[-73.87,8.888],[-73.872,8.973],[-73.984,8.989],[-74.043,9.055],[-74.091,9.029],[-74.153,9.049],[-74.238,9.154],[-74.295,9.166],[-74.312,9.214],[-74.413,9.227],[-74.431,9.267],[-74.533,9.243],[-74.636,9.382],[-74.8,9.449],[-74.781,9.631],[-74.828,9.686],[-74.815,9.769],[-74.874,9.849],[-74.879,9.915],[-74.804,10.025],[-74.948,10.166],[-74.807,10.51],[-74.726,10.605],[-74.729,10.919]]],SAP:[[[-81.711,12.523],[-81.72,12.543],[-81.717,12.563],[-81.706,12.58],[-81.691,12.591],[-81.686,12.58],[-81.705,12.504],[-81.717,12.502],[-81.724,12.512]],[[-81.383,13.319],[-81.386,13.341],[-81.379,13.363],[-81.365,13.374],[-81.351,13.366],[-81.346,13.349],[-81.352,13.334],[-81.365,13.324]]],CAQ:[[[-75.156,2.524],[-75.003,2.638],[-75.053,2.768],[-74.923,2.942],[-74.713,2.897],[-74.596,2.721],[-74.659,2.383],[-74.646,2.318],[-74.544,2.182],[-74.616,2.043],[-74.607,1.962],[-74.551,1.871],[-73.918,1.635],[-73.675,1.625],[-73.443,1.302],[-73.426,1.209],[-73.135,.942],[-73.063,.925],[-73.011,.948],[-72.893,1.047],[-72.871,1.158],[-72.826,1.195],[-72.761,1.153],[-72.739,1.197],[-72.671,1.191],[-72.428,1.042],[-72.403,.947],[-72.362,.933],[-72.347,.877],[-72.312,.884],[-72.312,.814],[-72.238,.737],[-72.152,.728],[-72.02,.655],[-71.995,.576],[-71.933,.555],[-71.936,.487],[-71.843,.417],[-71.847,.356],[-71.787,.373],[-71.689,.258],[-71.539,.178],[-71.421,.192],[-71.322,.133],[-71.39,.067],[-71.689,-.086],[-71.774,-.225],[-72.012,-.248],[-72.129,-.326],[-72.232,-.467],[-72.242,-.587],[-72.28,-.621],[-72.325,-.629],[-72.422,-.557],[-72.564,-.685],[-72.75,-.559],[-72.885,-.602],[-72.997,-.527],[-73.081,-.594],[-73.165,-.608],[-73.332,-.507],[-73.389,-.531],[-73.554,-.521],[-73.696,-.394],[-73.787,-.407],[-73.942,-.37],[-74.117,-.246],[-74.24,-.228],[-74.328,-.123],[-74.399,-.132],[-74.43,-.083],[-74.47,-.126],[-74.593,-.102],[-74.61,-.064],[-74.664,-.054],[-74.683,.151],[-74.743,.2],[-74.962,.271],[-74.996,.47],[-75.072,.473],[-75.096,.507],[-75.187,.496],[-75.263,.729],[-75.459,.749],[-75.6,.847],[-75.828,.879],[-75.933,1.031],[-76.061,1.044],[-76.16,1.133],[-76.255,1.138],[-76.295,1.185],[-76.282,1.34],[-76.165,1.563],[-75.981,1.564],[-75.841,1.681],[-75.551,2.033],[-75.421,2.247],[-75.306,2.345],[-75.231,2.531]]],HUI:[[[-74.898,2.951],[-74.977,2.892],[-75.053,2.768],[-75.003,2.638],[-75.122,2.534],[-75.231,2.531],[-75.306,2.345],[-75.421,2.247],[-75.551,2.033],[-75.96,1.573],[-76.145,1.576],[-76.347,1.639],[-76.577,1.88],[-76.601,1.959],[-76.562,2.024],[-76.567,2.1],[-76.537,2.129],[-76.419,2.126],[-76.357,2.272],[-76.393,2.367],[-76.379,2.42],[-76.234,2.352],[-76.05,2.421],[-75.966,2.491],[-75.878,2.427],[-75.795,2.475],[-75.823,2.53],[-75.781,2.67],[-75.806,2.72],[-76.031,2.93],[-75.974,2.948],[-75.812,2.892],[-75.628,3.09],[-75.478,3.361],[-75.355,3.409],[-75.258,3.374],[-75.213,3.41],[-75.178,3.389],[-75.143,3.432],[-75.036,3.434],[-75.068,3.301],[-74.909,3.29],[-74.777,3.441],[-74.728,3.609],[-74.564,3.772],[-74.494,3.704],[-74.498,3.675],[-74.616,3.485],[-74.652,3.26],[-74.825,3.107]]],GUV:[[[-73.083,.924],[-73.176,.968],[-73.426,1.209],[-73.443,1.302],[-73.665,1.584],[-73.66,2.253],[-73.598,2.386],[-73.455,2.347],[-73.445,2.386],[-73.427,2.331],[-73.25,2.344],[-73.215,2.388],[-73.145,2.362],[-73.124,2.394],[-73.021,2.411],[-72.93,2.468],[-72.938,2.514],[-72.82,2.597],[-72.737,2.56],[-72.67,2.614],[-72.642,2.563],[-72.61,2.621],[-72.577,2.58],[-72.573,2.629],[-72.536,2.642],[-72.554,2.675],[-72.507,2.665],[-72.367,2.738],[-72.31,2.717],[-72.284,2.752],[-72.252,2.698],[-72.248,2.755],[-72.193,2.773],[-72.181,2.854],[-72.121,2.867],[-71.98,2.799],[-71.792,2.861],[-71.759,2.817],[-71.743,2.882],[-71.683,2.84],[-71.65,2.863],[-71.623,2.816],[-71.443,2.876],[-71.382,2.846],[-71.357,2.875],[-71.33,2.858],[-71.293,2.905],[-71.225,2.855],[-71.169,2.884],[-71.041,2.873],[-70.987,2.855],[-70.98,2.813],[-70.97,2.865],[-70.924,2.828],[-70.904,2.858],[-70.89,2.816],[-70.849,2.829],[-70.811,2.792],[-70.748,2.814],[-70.735,2.783],[-70.686,2.823],[-70.695,2.869],[-70.65,2.832],[-70.593,2.842],[-70.5,2.785],[-70.909,2.602],[-70.747,2.529],[-70.622,2.328],[-70.503,2.276],[-70.493,2.245],[-70.407,2.263],[-70.304,2.226],[-70.285,2.258],[-70.051,2.287],[-69.995,2.22],[-70.202,2.031],[-70.444,1.988],[-70.673,1.901],[-70.905,1.919],[-71.264,1.673],[-71.391,1.732],[-71.405,1.599],[-71.552,1.262],[-71.505,1.115],[-71.553,1.161],[-71.61,1.043],[-71.673,.982],[-71.757,.971],[-72.036,.664],[-72.152,.728],[-72.238,.737],[-72.312,.814],[-72.312,.884],[-72.347,.877],[-72.362,.933],[-72.403,.947],[-72.428,1.042],[-72.703,1.204],[-72.761,1.153],[-72.818,1.198],[-72.858,1.174],[-72.893,1.047],[-73.033,.932]]],CAL:[[[-74.662,5.772],[-74.632,5.703],[-74.66,5.574],[-74.641,5.563],[-74.678,5.549],[-74.66,5.458],[-74.749,5.291],[-74.833,5.314],[-75.013,5.294],[-75.063,5.269],[-75.125,5.164],[-75.294,5.132],[-75.348,5.06],[-75.317,5.027],[-75.354,4.939],[-75.331,4.879],[-75.378,4.8],[-75.492,4.919],[-75.611,4.934],[-75.638,4.974],[-75.706,4.949],[-75.748,5.045],[-75.819,4.92],[-75.896,4.973],[-75.927,5.043],[-75.888,5.124],[-75.838,5.111],[-75.804,5.208],[-75.817,5.272],[-75.692,5.257],[-75.644,5.304],[-75.719,5.396],[-75.856,5.374],[-75.858,5.489],[-75.725,5.559],[-75.586,5.519],[-75.613,5.735],[-75.487,5.67],[-75.426,5.694],[-75.385,5.674],[-75.318,5.464],[-75.291,5.474],[-75.276,5.434],[-75.216,5.503],[-75.134,5.535],[-75.092,5.596],[-75.091,5.66],[-74.867,5.744],[-74.777,5.69],[-74.744,5.7],[-74.715,5.773]]],CAS:[[[-72.322,6.351],[-72.351,6.288],[-72.323,6.226],[-72.246,6.127],[-72.131,6.069],[-71.946,6.15],[-71.722,6.2],[-71.462,6.199],[-71.207,6.274],[-70.96,6.222],[-70.672,6.209],[-70.348,6.279],[-70.118,6.25],[-69.856,6.026],[-70.091,5.645],[-70.185,5.587],[-70.449,5.533],[-70.662,5.405],[-70.696,5.314],[-70.96,5.118],[-71.049,4.93],[-71.215,4.816],[-71.809,4.578],[-72.012,4.399],[-72.07,4.394],[-72.15,4.451],[-72.323,4.41],[-72.367,4.344],[-72.433,4.355],[-72.505,4.321],[-72.56,4.355],[-72.595,4.306],[-72.718,4.298],[-73.041,4.694],[-73.066,4.83],[-73.031,4.985],[-72.974,4.979],[-72.906,5.083],[-72.953,5.16],[-72.938,5.24],[-72.858,5.346],[-72.808,5.384],[-72.69,5.278],[-72.421,5.558],[-72.319,5.506],[-72.238,5.683],[-72.448,5.874],[-72.393,5.901],[-72.341,6.079],[-72.416,6.204]]],MET:[[[-74.898,2.951],[-74.825,3.107],[-74.652,3.26],[-74.616,3.485],[-74.494,3.704],[-74.428,3.68],[-74.224,4.01],[-74.123,4.005],[-73.919,4.154],[-73.752,4.202],[-73.811,4.421],[-73.71,4.518],[-73.622,4.484],[-73.528,4.3],[-73.366,4.322],[-73.221,4.283],[-73.144,4.226],[-73.053,4.735],[-72.927,4.525],[-72.726,4.301],[-72.595,4.306],[-72.56,4.355],[-72.505,4.321],[-72.433,4.355],[-72.367,4.344],[-72.323,4.41],[-72.15,4.451],[-72.05,4.388],[-71.974,4.422],[-71.809,4.578],[-71.215,4.816],[-71.06,4.919],[-71.064,2.869],[-71.169,2.884],[-71.225,2.855],[-71.303,2.905],[-71.33,2.858],[-71.357,2.875],[-71.382,2.846],[-71.443,2.876],[-71.623,2.816],[-71.65,2.863],[-71.683,2.84],[-71.743,2.882],[-71.759,2.817],[-71.792,2.861],[-71.98,2.799],[-72.121,2.867],[-72.192,2.848],[-72.193,2.773],[-72.248,2.755],[-72.252,2.698],[-72.284,2.752],[-72.31,2.717],[-72.367,2.738],[-72.507,2.665],[-72.554,2.675],[-72.536,2.642],[-72.573,2.629],[-72.577,2.58],[-72.61,2.621],[-72.642,2.563],[-72.67,2.614],[-72.737,2.56],[-72.82,2.597],[-72.938,2.514],[-72.93,2.468],[-73.021,2.411],[-73.124,2.394],[-73.145,2.362],[-73.215,2.388],[-73.25,2.344],[-73.427,2.331],[-73.445,2.386],[-73.455,2.347],[-73.607,2.383],[-73.66,2.253],[-73.675,1.625],[-73.918,1.635],[-74.551,1.871],[-74.607,1.962],[-74.616,2.043],[-74.544,2.182],[-74.646,2.318],[-74.659,2.383],[-74.596,2.721],[-74.713,2.897]]],DC:[[[-74.154,4.007],[-74.208,4.02],[-74.224,4.01],[-74.243,3.969],[-74.256,3.948],[-74.31,3.887],[-74.309,3.865],[-74.317,3.843],[-74.337,3.81],[-74.402,3.731],[-74.415,3.702],[-74.422,3.693],[-74.428,3.68],[-74.436,3.675],[-74.465,3.678],[-74.494,3.704],[-74.421,3.805],[-74.396,3.851],[-74.37,3.909],[-74.361,3.945],[-74.363,3.967],[-74.37,3.987],[-74.372,4.034],[-74.342,4.113],[-74.328,4.126],[-74.297,4.106],[-74.273,4.099],[-74.267,4.101],[-74.263,4.109],[-74.25,4.153],[-74.251,4.196],[-74.231,4.22],[-74.214,4.256],[-74.203,4.34],[-74.192,4.377],[-74.192,4.394],[-74.196,4.401],[-74.216,4.399],[-74.179,4.501],[-74.177,4.541],[-74.189,4.582],[-74.195,4.592],[-74.212,4.606],[-74.225,4.629],[-74.198,4.65],[-74.172,4.662],[-74.166,4.668],[-74.161,4.676],[-74.162,4.68],[-74.164,4.683],[-74.174,4.683],[-74.175,4.699],[-74.157,4.711],[-74.151,4.726],[-74.134,4.731],[-74.111,4.784],[-74.104,4.792],[-74.09,4.799],[-74.085,4.807],[-74.082,4.813],[-74.081,4.825],[-74.085,4.833],[-74.081,4.836],[-74.067,4.829],[-74.039,4.827],[-74.011,4.815],[-74.017,4.791],[-74.019,4.772],[-74.016,4.691],[-74.014,4.682],[-74.016,4.671],[-74.026,4.664],[-74.03,4.658],[-74.031,4.651],[-74.029,4.643],[-74.014,4.631],[-73.995,4.632],[-74.014,4.567],[-74.029,4.559],[-74.035,4.553],[-74.088,4.467],[-74.106,4.453],[-74.113,4.444],[-74.116,4.43],[-74.116,4.405],[-74.103,4.372],[-74.108,4.342],[-74.149,4.277],[-74.153,4.249],[-74.139,4.209],[-74.115,4.181],[-74.104,4.163],[-74.094,4.142],[-74.095,4.132],[-74.104,4.118],[-74.129,4.097],[-74.133,4.088],[-74.136,4.056]]],SAN:[[[-73.625,7.735],[-73.497,7.601],[-73.36,7.55],[-73.261,7.545],[-73.216,7.63],[-72.991,7.613],[-72.984,7.547],[-72.903,7.476],[-72.842,7.358],[-72.881,7.256],[-72.83,7.162],[-72.879,7.06],[-72.745,6.989],[-72.689,7.005],[-72.67,6.973],[-72.561,6.999],[-72.547,6.885],[-72.505,6.915],[-72.478,6.844],[-72.481,6.722],[-72.542,6.503],[-72.617,6.438],[-72.662,6.435],[-72.709,6.529],[-72.792,6.567],[-72.733,6.457],[-72.748,6.241],[-72.817,6.153],[-72.894,6.123],[-73.017,5.941],[-73.219,5.982],[-73.286,5.856],[-73.351,5.863],[-73.415,5.755],[-73.472,5.848],[-73.401,5.922],[-73.382,6.001],[-73.499,6.107],[-73.614,5.922],[-73.638,5.723],[-73.737,5.761],[-73.879,5.711],[-73.894,5.747],[-74.008,5.752],[-74.175,5.901],[-74.257,5.848],[-74.239,5.982],[-74.27,6.05],[-74.29,6.071],[-74.357,6.039],[-74.42,6.074],[-74.519,6.282],[-74.379,6.423],[-74.406,6.475],[-74.386,6.626],[-74.293,6.654],[-74.109,6.79],[-74.016,6.928],[-73.888,7.02],[-73.937,7.254],[-73.899,7.421],[-73.913,7.495],[-73.835,7.595],[-73.823,7.672],[-73.817,7.801],[-73.874,8.026],[-73.855,8.105],[-73.786,8.161],[-73.729,7.987],[-73.67,7.929],[-73.744,7.831],[-73.752,7.741]]],TOL:[[[-74.564,3.772],[-74.728,3.609],[-74.777,3.441],[-74.909,3.29],[-75.068,3.301],[-75.036,3.434],[-75.143,3.432],[-75.178,3.389],[-75.213,3.41],[-75.258,3.374],[-75.355,3.409],[-75.492,3.347],[-75.628,3.09],[-75.812,2.892],[-75.974,2.948],[-76.031,2.93],[-76.045,3.036],[-76.113,3.106],[-76.044,3.314],[-76.065,3.358],[-75.989,3.647],[-75.796,4.008],[-75.745,4.042],[-75.762,4.079],[-75.601,4.296],[-75.582,4.427],[-75.513,4.559],[-75.422,4.637],[-75.331,4.879],[-75.354,4.939],[-75.317,5.027],[-75.339,5.086],[-75.28,5.139],[-75.125,5.164],[-75.063,5.269],[-74.941,5.309],[-74.749,5.291],[-74.729,4.985],[-74.763,4.964],[-74.767,4.787],[-74.828,4.722],[-74.791,4.652],[-74.818,4.608],[-74.806,4.505],[-74.891,4.28],[-74.784,4.284],[-74.655,4.209],[-74.581,4.273],[-74.524,4.243],[-74.48,4.133],[-74.525,4.052],[-74.511,3.937]]],QUI:[[[-75.39,4.717],[-75.39,4.709],[-75.417,4.661],[-75.422,4.637],[-75.428,4.627],[-75.435,4.62],[-75.483,4.594],[-75.505,4.57],[-75.513,4.559],[-75.53,4.512],[-75.559,4.476],[-75.582,4.427],[-75.59,4.359],[-75.601,4.296],[-75.637,4.243],[-75.659,4.226],[-75.666,4.208],[-75.687,4.181],[-75.711,4.137],[-75.762,4.079],[-75.781,4.086],[-75.8,4.099],[-75.83,4.109],[-75.838,4.122],[-75.838,4.154],[-75.83,4.174],[-75.828,4.21],[-75.819,4.232],[-75.806,4.251],[-75.79,4.288],[-75.788,4.351],[-75.809,4.397],[-75.854,4.415],[-75.873,4.416],[-75.89,4.424],[-75.884,4.444],[-75.867,4.458],[-75.875,4.477],[-75.877,4.553],[-75.868,4.586],[-75.86,4.6],[-75.862,4.613],[-75.825,4.664],[-75.756,4.654],[-75.746,4.658],[-75.716,4.659],[-75.708,4.668],[-75.714,4.713],[-75.703,4.72],[-75.695,4.72],[-75.668,4.705],[-75.659,4.703],[-75.57,4.704],[-75.533,4.699],[-75.497,4.673],[-75.485,4.671],[-75.471,4.678],[-75.441,4.685]]],CUN:[[[-74.494,3.704],[-74.564,3.772],[-74.511,3.937],[-74.525,4.052],[-74.48,4.133],[-74.524,4.243],[-74.581,4.273],[-74.655,4.209],[-74.784,4.284],[-74.891,4.28],[-74.806,4.505],[-74.818,4.608],[-74.791,4.652],[-74.828,4.722],[-74.767,4.787],[-74.763,4.964],[-74.729,4.985],[-74.751,5.302],[-74.66,5.458],[-74.68,5.54],[-74.641,5.563],[-74.646,5.753],[-74.534,5.791],[-74.441,5.767],[-74.348,5.826],[-74.288,5.682],[-74.314,5.614],[-74.244,5.484],[-74.098,5.456],[-74.089,5.42],[-74,5.374],[-73.798,5.564],[-73.792,5.508],[-73.654,5.462],[-73.59,5.386],[-73.585,5.305],[-73.522,5.237],[-73.476,5.066],[-73.545,4.932],[-73.523,4.888],[-73.412,4.878],[-73.296,4.73],[-73.228,4.724],[-73.218,4.678],[-73.113,4.664],[-73.053,4.735],[-73.138,4.23],[-73.366,4.322],[-73.528,4.3],[-73.622,4.484],[-73.697,4.521],[-73.811,4.421],[-73.752,4.202],[-73.919,4.154],[-74.154,4.007],[-74.094,4.142],[-74.153,4.249],[-74.108,4.342],[-74.116,4.43],[-73.995,4.632],[-74.031,4.651],[-74.011,4.815],[-74.085,4.833],[-74.175,4.699],[-74.166,4.668],[-74.225,4.629],[-74.179,4.501],[-74.263,4.109],[-74.342,4.113],[-74.37,3.909]]],RIS:[[[-75.858,5.489],[-75.856,5.374],[-75.719,5.396],[-75.644,5.304],[-75.692,5.257],[-75.817,5.272],[-75.804,5.208],[-75.838,5.111],[-75.888,5.124],[-75.927,5.043],[-75.896,4.973],[-75.819,4.92],[-75.748,5.045],[-75.706,4.949],[-75.638,4.974],[-75.611,4.934],[-75.492,4.919],[-75.378,4.8],[-75.39,4.717],[-75.441,4.685],[-75.854,4.732],[-75.852,4.777],[-75.924,4.775],[-75.922,4.872],[-75.981,4.873],[-76.076,5.036],[-76.098,5.175],[-76.18,5.309],[-76.166,5.409],[-76.093,5.455],[-76.042,5.577],[-75.96,5.507]]]};var s_={1:5212724,2:3115658,3:12610090,4:13672480,5:11024954},a_=(n,e)=>[(n+73.4)*5.2,-(e-4.3)*5.2],Xc=class{constructor(e){this.renderer=e;let t=this.scene=new nn;t.background=new we(922648),t.fog=new rr(922648,120,260),this.camera=new Jt(45,innerWidth/innerHeight,.1,1e3),t.add(new Bn(14543103,2105368,1.3));let i=new zn(16773336,2.2);i.position.set(-30,80,40),t.add(i);let s=new Be(new Oi(600,600),new Wt({color:1058874}));s.rotation.x=-Math.PI/2,s.position.y=-.6,t.add(s);let a=new Pr(400,80,1718858,1323070);a.position.y=-.55,t.add(a),this.depts={},this.pickables=[];for(let[r,o]of Object.entries(b0)){let l=cn.find(p=>p.id===r),c=new Kt;c.userData.code=r;let h=0,u=0,d=0;for(let p of o){if(r==="SAP"){let E=p.reduce((v,S)=>[v[0]+S[0]/p.length,v[1]+S[1]/p.length],[0,0]);p=p.map(v=>[-79.4+(v[0]-E[0])*7+(E[1]>13?1.2:0),11.4+(v[1]-E[1])*7+(E[1]>13?1.8:0)])}let _=p.map(([E,v])=>a_(E,v)),g=new ga(_.map(([E,v])=>new pe(E,-v))),m=r==="DC"?1.6:.8,b=new Sr(g,{depth:m,bevelEnabled:!1});b.rotateX(-Math.PI/2);let T=new Wt({color:3355443}),M=new Be(b,T);M.userData.code=r,c.add(M),this.pickables.push(M);let C=new ts(new pr(b,30),new Wi({color:723723}));c.add(C);for(let[E,v]of _)h+=E,u+=v,d++}h/=d,u/=d,r==="CUN"&&(h-=2,u+=2),r==="BOL"&&(u+=3);let f=new Be(new bn(.7,2.2,8),new yi({color:16742944}));f.rotation.x=Math.PI,f.position.set(h,3,u),f.visible=!1,c.add(f),t.add(c),this.depts[r]={grp:c,meshes:c.children.filter(p=>p.isMesh&&p!==f),pin:f,center:new F(h,0,u),level:l}}this.target=new F(0,0,0),this.theta=0,this.phi=.95,this.dist=105,this.selected=null,this.hover=null,this.t=0,this.ray=new Rr,this.mouse=new pe,this.active=!1}refresh(e){cn.forEach((t,i)=>{let s=this.depts[t.id];if(!s)return;let a=e.levelIndexAvailable(i),r=!!e.completed[t.id],o=new we(s_[t.chapter]);a?r||o.lerp(new we(16777215),.12):o.lerp(new we(2236962),.78),s.meshes.forEach(l=>{l.material.color.copy(o),l.material.emissive=new we(r?662024:0)}),s.state=r?"done":a?"avail":"locked",s.pin.visible=a&&!r,s.grp.position.y=r?.6:0})}select(e){this.selected=e;let t=this.depts[e];t&&this.target.copy(t.center)}update(e){this.t+=e;for(let s of Object.values(this.depts)){s.pin.visible&&(s.pin.position.y=3+Math.sin(this.t*3)*.5,s.pin.rotation.y+=e*2);let r=this.selected&&s.level&&s.level.id===this.selected?2.2:this.hover===s.level?.id?1:0;s.grp.position.y+=((s.state==="done"?.6:0)+r-s.grp.position.y)*Math.min(1,e*8)}!this.dragging&&!this.selected&&(this.theta+=e*.03);let t=this.camera,i=this.phi;t.position.set(this.target.x+Math.sin(this.theta)*Math.sin(i)*this.dist,this.target.y+Math.cos(i)*this.dist,this.target.z+Math.cos(this.theta)*Math.sin(i)*this.dist),t.lookAt(this.target)}pick(e,t){this.mouse.set(e/innerWidth*2-1,-(t/innerHeight)*2+1),this.ray.setFromCamera(this.mouse,this.camera);let i=this.ray.intersectObjects(this.pickables,!1);if(!i.length)return null;let s=i.find(a=>a.object.userData.code==="DC");return s&&i[0].distance>s.distance-1?"DC":i[0].object.userData.code}bind(e,t){let i=0,s=0,a=0,r=!1,o=0,l=(u,d)=>{r=!0,i=u,s=d,a=0,this.dragging=!0},c=(u,d)=>{if(!r){this.hover=this.pick(u,d),e.style.cursor=this.hover?"pointer":"grab";return}let f=u-i,p=d-s;a+=Math.abs(f)+Math.abs(p),this.theta-=f*.006,this.phi=Math.max(.25,Math.min(1.35,this.phi-p*.005)),i=u,s=d},h=(u,d)=>{if(r&&(r=!1,this.dragging=!1,a<8)){let f=this.pick(u,d);f&&t(f)}};e.addEventListener("mousedown",u=>l(u.clientX,u.clientY)),window.addEventListener("mousemove",u=>this.active&&c(u.clientX,u.clientY)),window.addEventListener("mouseup",u=>this.active&&h(u.clientX,u.clientY)),e.addEventListener("wheel",u=>{this.dist=Math.max(35,Math.min(170,this.dist+u.deltaY*.06))},{passive:!0}),e.addEventListener("touchstart",u=>{if(u.touches.length===2){o=Math.hypot(u.touches[0].clientX-u.touches[1].clientX,u.touches[0].clientY-u.touches[1].clientY),r=!1;return}let d=u.touches[0];l(d.clientX,d.clientY)},{passive:!0}),e.addEventListener("touchmove",u=>{if(u.touches.length===2){let f=Math.hypot(u.touches[0].clientX-u.touches[1].clientX,u.touches[0].clientY-u.touches[1].clientY);this.dist=Math.max(35,Math.min(170,this.dist*o/f)),o=f;return}let d=u.touches[0];c(d.clientX,d.clientY)},{passive:!0}),e.addEventListener("touchend",u=>{let d=u.changedTouches[0];h(d.clientX,d.clientY)})}render(){this.renderer.render(this.scene,this.camera)}resize(){this.camera.aspect=innerWidth/innerHeight,this.camera.updateProjectionMatrix()}};var nd=class{constructor(){let e=document.getElementById("c");this.save=new Mc,this.renderer=new wa({canvas:e,antialias:this.save.settings.quality>=1,powerPreference:"high-performance"}),this.renderer.outputColorSpace=ui,this.renderer.toneMapping=Ir,this.renderer.toneMappingExposure=.78,this.input=new Sc(e),this.map=new Xc(this.renderer),this.game=new qc(this.renderer,null,this.input,this.save),this.ui=new zc(this),this.game.ui=this.ui,this.map.bind(e,t=>{this.mode==="map"&&(this.map.select(t),this.ui.showDept(t))}),this.applySettings(),this.mode="title",this.openTitle(),addEventListener("resize",()=>this.resize()),this.resize(),document.addEventListener("visibilitychange",()=>{document.hidden&&this.mode==="play"&&this.pause()}),this.last=performance.now(),this.renderer.setAnimationLoop(t=>this.frame(t)),window.__TEL=this,this.__ops=La,window.__los=(t,i)=>Fa(this.game.W,t,i)}applySettings(){let e=this.save.settings;qp(e.quality??1),this.renderer.setPixelRatio(Math.min(devicePixelRatio,e.quality>=1?2:1.25)),this.renderer.shadowMap.enabled=e.quality>=1,this.renderer.shadowMap.type=wl,this.input.sens=e.sens,this.input.invertY=!!e.invertY,r0(e.vol,e.music),this.resize()}resize(){this.renderer.setSize(innerWidth,innerHeight,!1),this.map.resize(),this.game.resize()}openTitle(){this.stopGame(),this.mode="title",this.ui.refreshTitle(),this.ui.show("title"),this.map.active=!1,this.map.selected=null,this.map.refresh(this.save),Jr("menu")}openMap(e=!1){for(let i of this.save.levels)this.map.depts[i.id]&&(this.map.depts[i.id].level=i);this.stopGame(),this.mode="map",this.map.active=!0,this.map.refresh(this.save),this.ui.refreshMap(),this.ui.show("mapui"),document.getElementById("deptCard").classList.remove("on");let t=this.save.levels[this.save.nextLevelIndex()];this.map.select(t.id),this.ui.showDept(t.id),Jr("menu"),e&&this.ui.toast("Tu historia empieza en el Putumayo. Toca \u201CJugar\u201D.",4)}stopGame(){this.game.scene&&this.game.dispose(),this.ui.showHUD(!1),this.input.enabled=!1,this.input.showTouch(!1),this.input.exitPointer()}async playLevel(e){Fs(),this.map.active=!1,this.mode="dialog",Kr();let t=!!this.save.completed[e.id]||this.save.choices[e.id]!==void 0,i=await this.ui.dialogue(e,e.brief,e.choice),s=e.choice.opts[i];t||(this.save.applyKarma(s),this.save.journal.push({dept:e.dept,note:s.note})),this.save.choices[e.id]=i,this.save.persist(),this.ui.toast(s.note,3),this.currentLevel=e,this.currentMods=s.mod?[s.mod]:[],this.currentOp=null,this.startGame()}opLevel(e){let t=this.save.levels.find(s=>s.id===e.dept),i=e.game;return{id:e.dept+"_"+e.id,dept:t.dept,capital:t.capital,chapter:t.chapter,biome:i.biome,time:i.time,weather:i.weather,landmark:i.landmark,skull:i.skull,title:e.name,obj:i.obj,e:i.enemies,e2:i.e2,civ:i.civ,allies:i.allies,boss:i.boss,mines:!!e.defuse,antenas:!!i.antenas,brief:i.intro,outro:[],isOp:!0}}async playOperation(e){Fs(),this.map.active=!1,this.mode="dialog",Kr();let t=this.opLevel(e);await this.ui.dialogue(t,e.game.intro,null,!0),this.currentLevel=t,this.currentMods=[],this.currentOp=e,this.startGame()}startGame(){this.ui.loading(!0),this.ui.show("loading",!0),this.mode="loading",setTimeout(()=>{try{this.game.start(this.currentLevel,this.currentMods,this.currentOp||null)}catch(e){console.error(e),this.ui.loading(!1),this.openMap(),this.ui.toast("Error al cargar el nivel: "+e.message,6);return}document.querySelectorAll(".screen.on").forEach(e=>e.classList.remove("on")),this.ui.loading(!1),this.ui.showHUD(!0),this.ui.hudCache={},this.input.reset(),this.input.enabled=!0,this.input.showTouch(!0),this.mode="play",Jr("combat"),this.input.isTouch||this.ui.toast("Haz clic para controlar la c\xE1mara",2.5)},60)}restartLevel(){this.ui.hide("pause"),this.ui.hide("results"),this.startGame()}pause(){this.mode==="play"&&(this.mode="paused",this.game.paused=!0,this.input.enabled=!1,this.input.exitPointer(),this.input.reset(),this.input.showTouch(!1),this.ui.showPause(this.game))}resume(){this.ui.hide("pause"),this.ui.hide("settings"),this.ui.hide("controls"),this.mode="play",this.game.paused=!1,this.input.reset(),this.input.enabled=!0,this.input.showTouch(!0)}async onLevelComplete(e){let t=e.level,i=this.save;if(this.mode="results",this.ui.showHUD(!1),this.input.enabled=!1,this.input.showTouch(!1),Kr(),this.ui.clearToasts(),e.op){let h=e.op,u=1;!e.stats.civHurt&&!e.stats.execs&&u++,(e.stats.time<420||i.difficulty>=2||h.stealth)&&u++,i.opsDone[h.id]=Math.max(u,i.opsDone[h.id]||0),i.persist(),await new Promise(d=>this.ui.showResults(e,u,null,d)),await new Promise(d=>this.ui.showOpCard(h,d,!0)),this.openMap(),this.map.select(h.dept),this.ui.showDept(h.dept);return}let s=360+t.skull*60,a=1;!e.stats.civHurt&&!e.stats.execs&&a++,(e.stats.time<s||i.difficulty>=2)&&a++;let r=i.completed[t.id],o=t.unlock&&!r?t.unlock:null;if(i.completed[t.id]={stars:Math.max(a,r?.stars||0),time:Math.round(e.stats.time)},i.persist(),await new Promise(h=>this.ui.showResults(e,a,o,h)),this.mode="dialog",await this.ui.dialogue(t,t.outro,null,!1),t.final){this.finishCampaign();return}this.openMap();let l=this.save.levels,c=l[l.findIndex(h=>h.id===t.id)+1];c&&(this.map.select(c.id),this.ui.showDept(c.id))}finishCampaign(){let e=this.save,t=bc(e.role),i=e.role==="soldado"?Np:Lp,s=e.levels.find(c=>c.final),a=e.choices[s.id],r=s.choice.opts[a]?.final,o={hum:e.hum,honor:e.honor,fac:e.fac},l=r&&t[r].test(o)?r:i[i.length-1];r||(l=i.find(c=>t[c].test(o))),e.endings.includes(l)||e.endings.push(l),e.persist(),this.mode="ending",this.stopGame(),Jr("menu"),this.ui.showEnding(l)}frame(e){let t=Math.min(.05,(e-this.last)/1e3);this.last=e,this.mode==="play"?(this.game.update(t),this.game.render()):this.mode==="paused"||this.mode==="results"?this.game.render():this.mode==="loading"||(this.mode==="ending"?this.renderer.clear():(this.map.update(t),this.map.render())),this.ui.renderPreviews(t)}};window.addEventListener("DOMContentLoaded",()=>{try{new nd}catch(n){document.body.innerHTML=`<div style="padding:24px;color:#fff;font-family:sans-serif"><h2>No se pudo iniciar el juego</h2><p>Tu navegador necesita WebGL. Prueba con Chrome actualizado.</p><pre>${n.message}</pre></div>`,console.error(n)}});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

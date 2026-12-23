var Td=0,mh=1,Ad=2;var lr=1,tl=2,Ks=3,Bn=0,ei=1,_i=2,os=0,Qs=1,gh=2,xh=3,_h=4,Cd=5;var ls=100,Rd=101,Pd=102,Id=103,Ld=104,Dd=200,Nd=201,Ud=202,Fd=203,yh=204,vh=205,Od=206,Bd=207,zd=208,kd=209,Hd=210,Gd=211,Vd=212,Wd=213,qd=214,xo=0,_o=1,yo=2,Us=3,vo=4,bo=5,Mo=6,So=7,il=0,Xd=1,Yd=2,an=0,bh=1,Mh=2,Sh=3,Eh=4,wh=5,Th=6,Ah=7;var Ch=300,Sn=301,zn=302,cr=303,hr=304,Eo=1e3,$i=1001,wo=1002,Ft=1003,nl=1004;var Rh=1005;var fi=1006,jd=1007;var cs=1008;var yi=1009,Ph=1010,Ih=1011,ea=1012,sl=1013,Hi=1014,mi=1015,Gi=1016,al=1017,rl=1018,hs=1020,Lh=35902,Dh=35899,Nh=1021,Uh=1022,Vi=1023,Ji=1026,rn=1027,ol=1028,ll=1029,kn=1030,cl=1031;var hl=1033,ur=33776,dr=33777,fr=33778,pr=33779,ul=35840,dl=35841,fl=35842,pl=35843,ml=36196,gl=37492,xl=37496,_l=37488,yl=37489,mr=37490,vl=37491,bl=37808,Ml=37809,Sl=37810,El=37811,wl=37812,Tl=37813,Al=37814,Cl=37815,Rl=37816,Pl=37817,Il=37818,Ll=37819,Dl=37820,Nl=37821,Ul=36492,Fl=36494,Ol=36495,Bl=36283,zl=36284,gr=36285,kl=36286;var wa=2300,To=2301,po=2302,eh=2303,th=2400,ih=2401,nh=2402;var $d=3200;var Hl=0,Zd=1,En="",di="srgb",Ta="srgb-linear",Aa="linear",bt="srgb";var mo=7680;var Jd=519,Kd=512,Qd=513,ef=514,Fh=515,tf=516,nf=517,Oh=518,Bh=519,zh=35044;var kh="300 es",Ci=2e3,Fs=2001;function Op(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}var Bp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Bp.Float16Array=Float16Array);function zp(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Ca(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function sf(){let s=Ca("canvas");return s.style.display="block",s}var Uu={},Os=null;function Ra(...s){let e="THREE."+s.shift();Os?Os("log",e,...s):console.log(e,...s)}function af(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function je(...s){s=af(s);let e="THREE."+s.shift();if(Os)Os("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function Xe(...s){s=af(s);let e="THREE."+s.shift();if(Os)Os("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function Zi(...s){let e=s.join(" ");e in Uu||(Uu[e]=!0,je(...s))}function rf(s,e,t){return new Promise(function(i,n){function a(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}setTimeout(a,t)})}var of={[xo]:xo,[yo]:Mo,[vo]:vo,[Us]:bo,[_o]:_o,[Mo]:yo,[So]:So,[bo]:Us},Ki=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let n=i[e];if(n!==void 0){let a=n.indexOf(t);a!==-1&&n.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let n=i.slice(0);for(let a=0,r=n.length;a<r;a++)n[a].call(this,e);e.target=null}}},ai=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var go=Math.PI/180,Pa=180/Math.PI;function Hn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ai[s&255]+ai[s>>8&255]+ai[s>>16&255]+ai[s>>24&255]+"-"+ai[e&255]+ai[e>>8&255]+"-"+ai[e>>16&15|64]+ai[e>>24&255]+"-"+ai[t&63|128]+ai[t>>8&255]+"-"+ai[t>>16&255]+ai[t>>24&255]+ai[i&255]+ai[i>>8&255]+ai[i>>16&255]+ai[i>>24&255]).toLowerCase()}function ct(s,e,t){return Math.max(e,Math.min(t,s))}function kp(s,e){return(s%e+e)%e}function wc(s,e,t){return(1-t)*s+t*e}function Gl(s){return Math.pow(2,Math.floor(Math.log2(s)))}function Vl(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function lf(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=Vl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function cf(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=Vl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var Xh=class Xh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),n=Math.sin(t),a=this.x-e.x,r=this.y-e.y;return this.x=a*i-r*n+e.x,this.y=a*n+r*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Xh.prototype.isVector2=!0;var de=Xh,xi=class{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,a,r,l){let o=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3],d=a[r+0],p=a[r+1],f=a[r+2],_=a[r+3];if(u!==_||o!==d||c!==p||h!==f){let m=o*d+c*p+h*f+u*_;m<0&&(d=-d,p=-p,f=-f,_=-_,m=-m);let g=1-l;if(m<.9995){let v=Math.acos(m),E=Math.sin(v);g=Math.sin(g*v)/E,l=Math.sin(l*v)/E,o=o*g+d*l,c=c*g+p*l,h=h*g+f*l,u=u*g+_*l}else{o=o*g+d*l,c=c*g+p*l,h=h*g+f*l,u=u*g+_*l;let v=1/Math.sqrt(o*o+c*c+h*h+u*u);o*=v,c*=v,h*=v,u*=v}}e[t]=o,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,n,a,r){let l=i[n],o=i[n+1],c=i[n+2],h=i[n+3],u=a[r],d=a[r+1],p=a[r+2],f=a[r+3];return e[t]=l*f+h*u+o*p-c*d,e[t+1]=o*f+h*d+c*u-l*p,e[t+2]=c*f+h*p+l*d-o*u,e[t+3]=h*f-l*u-o*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,n=e._y,a=e._z,r=e._order,l=Math.cos,o=Math.sin,c=l(i/2),h=l(n/2),u=l(a/2),d=o(i/2),p=o(n/2),f=o(a/2);switch(r){case"XYZ":this._x=d*h*u+c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u-d*p*f;break;case"YXZ":this._x=d*h*u+c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u+d*p*f;break;case"ZXY":this._x=d*h*u-c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u-d*p*f;break;case"ZYX":this._x=d*h*u-c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u+d*p*f;break;case"YZX":this._x=d*h*u+c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u-d*p*f;break;case"XZY":this._x=d*h*u-c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u+d*p*f;break;default:je("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],n=t[4],a=t[8],r=t[1],l=t[5],o=t[9],c=t[2],h=t[6],u=t[10],d=i+l+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-o)*p,this._y=(a-c)*p,this._z=(r-n)*p}else if(i>l&&i>u){let p=2*Math.sqrt(1+i-l-u);this._w=(h-o)/p,this._x=.25*p,this._y=(n+r)/p,this._z=(a+c)/p}else if(l>u){let p=2*Math.sqrt(1+l-i-u);this._w=(a-c)/p,this._x=(n+r)/p,this._y=.25*p,this._z=(o+h)/p}else{let p=2*Math.sqrt(1+u-i-l);this._w=(r-n)/p,this._x=(a+c)/p,this._y=(o+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,n=e._y,a=e._z,r=e._w,l=t._x,o=t._y,c=t._z,h=t._w;return this._x=i*h+r*l+n*c-a*o,this._y=n*h+r*o+a*l-i*c,this._z=a*h+r*c+i*o-n*l,this._w=r*h-i*l-n*o-a*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,n=e._y,a=e._z,r=e._w,l=this.dot(e);l<0&&(i=-i,n=-n,a=-a,r=-r,l=-l);let o=1-t;if(l<.9995){let c=Math.acos(l),h=Math.sin(c);o=Math.sin(o*c)/h,t=Math.sin(t*c)/h,this._x=this._x*o+i*t,this._y=this._y*o+n*t,this._z=this._z*o+a*t,this._w=this._w*o+r*t,this._onChangeCallback()}else this._x=this._x*o+i*t,this._y=this._y*o+n*t,this._z=this._z*o+a*t,this._w=this._w*o+r*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Yh=class Yh{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Fu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Fu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,n=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*n,this.y=a[1]*t+a[4]*i+a[7]*n,this.z=a[2]*t+a[5]*i+a[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,a=e.elements,r=1/(a[3]*t+a[7]*i+a[11]*n+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*n+a[12])*r,this.y=(a[1]*t+a[5]*i+a[9]*n+a[13])*r,this.z=(a[2]*t+a[6]*i+a[10]*n+a[14])*r,this}applyQuaternion(e){let t=this.x,i=this.y,n=this.z,a=e.x,r=e.y,l=e.z,o=e.w,c=2*(r*n-l*i),h=2*(l*t-a*n),u=2*(a*i-r*t);return this.x=t+o*c+r*u-l*h,this.y=i+o*h+l*c-a*u,this.z=n+o*u+a*h-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,n=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*n,this.y=a[1]*t+a[5]*i+a[9]*n,this.z=a[2]*t+a[6]*i+a[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,n=e.y,a=e.z,r=t.x,l=t.y,o=t.z;return this.x=n*o-a*l,this.y=a*r-i*o,this.z=i*l-n*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Tc.copy(this).projectOnVector(e),this.sub(Tc)}reflect(e){return this.sub(Tc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Yh.prototype.isVector3=!0;var U=Yh,Tc=new U,Fu=new xi,jh=class jh{constructor(e,t,i,n,a,r,l,o,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,a,r,l,o,c)}set(e,t,i,n,a,r,l,o,c){let h=this.elements;return h[0]=e,h[1]=n,h[2]=l,h[3]=t,h[4]=a,h[5]=o,h[6]=i,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,a=this.elements,r=i[0],l=i[3],o=i[6],c=i[1],h=i[4],u=i[7],d=i[2],p=i[5],f=i[8],_=n[0],m=n[3],g=n[6],v=n[1],E=n[4],M=n[7],C=n[2],T=n[5],x=n[8];return a[0]=r*_+l*v+o*C,a[3]=r*m+l*E+o*T,a[6]=r*g+l*M+o*x,a[1]=c*_+h*v+u*C,a[4]=c*m+h*E+u*T,a[7]=c*g+h*M+u*x,a[2]=d*_+p*v+f*C,a[5]=d*m+p*E+f*T,a[8]=d*g+p*M+f*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],n=e[2],a=e[3],r=e[4],l=e[5],o=e[6],c=e[7],h=e[8];return t*r*h-t*l*c-i*a*h+i*l*o+n*a*c-n*r*o}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],a=e[3],r=e[4],l=e[5],o=e[6],c=e[7],h=e[8],u=h*r-l*c,d=l*o-h*a,p=c*a-r*o,f=t*u+i*d+n*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/f;return e[0]=u*_,e[1]=(n*c-h*i)*_,e[2]=(l*i-n*r)*_,e[3]=d*_,e[4]=(h*t-n*o)*_,e[5]=(n*a-l*t)*_,e[6]=p*_,e[7]=(i*o-c*t)*_,e[8]=(r*t-i*a)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,a,r,l){let o=Math.cos(a),c=Math.sin(a);return this.set(i*o,i*c,-i*(o*r+c*l)+r+e,-n*c,n*o,-n*(-c*r+o*l)+l+t,0,0,1),this}scale(e,t){return Zi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ac.makeScale(e,t)),this}rotate(e){return Zi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ac.makeRotation(-e)),this}translate(e,t){return Zi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ac.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};jh.prototype.isMatrix3=!0;var tt=jh,Ac=new tt,Ou=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bu=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Hp(){let s={enabled:!0,workingColorSpace:Ta,spaces:{},convert:function(n,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===bt&&(n.r=xn(n.r),n.g=xn(n.g),n.b=xn(n.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(n.applyMatrix3(this.spaces[a].toXYZ),n.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===bt&&(n.r=Ns(n.r),n.g=Ns(n.g),n.b=Ns(n.b))),n},workingToColorSpace:function(n,a){return this.convert(n,this.workingColorSpace,a)},colorSpaceToWorking:function(n,a){return this.convert(n,a,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===En?Aa:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,a=this.workingColorSpace){return n.fromArray(this.spaces[a].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,a,r){return n.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[Ta]:{primaries:e,whitePoint:i,transfer:Aa,toXYZ:Ou,fromXYZ:Bu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:di},outputColorSpaceConfig:{drawingBufferColorSpace:di}},[di]:{primaries:e,whitePoint:i,transfer:bt,toXYZ:Ou,fromXYZ:Bu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:di}}}),s}var pt=Hp();function xn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ns(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var gs,Ao=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{gs===void 0&&(gs=Ca("canvas")),gs.width=e.width,gs.height=e.height;let n=gs.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),i=gs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ca("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let n=i.getImageData(0,0,e.width,e.height),a=n.data;for(let r=0;r<a.length;r++)a[r]=xn(a[r]/255)*255;return i.putImageData(n,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(xn(t[i]/255)*255):t[i]=xn(t[i]);return{data:t,width:e.width,height:e.height}}else return je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Gp=0,Bs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=Hn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let a;if(Array.isArray(n)){a=[];for(let r=0,l=n.length;r<l;r++)n[r].isDataTexture?a.push(Cc(n[r].image)):a.push(Cc(n[r]))}else a=Cc(n);i.url=a}return t||(e.images[this.uuid]=i),i}};function Cc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ao.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(je("Texture: Unable to serialize Texture."),{})}var Vp=0,Rc=new U,pi=class s extends Ki{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,i=$i,n=$i,a=fi,r=cs,l=Vi,o=yi,c=s.DEFAULT_ANISOTROPY,h=En){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vp++}),this.uuid=Hn(),this.name="",this.source=new Bs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=o,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Rc).x}get height(){return this.source.getSize(Rc).y}get depth(){return this.source.getSize(Rc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){je(`Texture.setValues(): property '${t}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ch)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Eo:e.x=e.x-Math.floor(e.x);break;case $i:e.x=e.x<0?0:1;break;case wo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Eo:e.y=e.y-Math.floor(e.y);break;case $i:e.y=e.y<0?0:1;break;case wo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};pi.DEFAULT_IMAGE=null;pi.DEFAULT_MAPPING=Ch;pi.DEFAULT_ANISOTROPY=1;var $h=class $h{constructor(e=0,t=0,i=0,n=1){this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,a=this.w,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*n+r[12]*a,this.y=r[1]*t+r[5]*i+r[9]*n+r[13]*a,this.z=r[2]*t+r[6]*i+r[10]*n+r[14]*a,this.w=r[3]*t+r[7]*i+r[11]*n+r[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ct(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,n,a,o=e.elements,c=o[0],h=o[4],u=o[8],d=o[1],p=o[5],f=o[9],_=o[2],m=o[6],g=o[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(f-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(f+m)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,M=(p+1)/2,C=(g+1)/2,T=(h+d)/4,x=(u+_)/4,w=(f+m)/4;return E>M&&E>C?E<.01?(i=0,n=.707106781,a=.707106781):(i=Math.sqrt(E),n=T/i,a=x/i):M>C?M<.01?(i=.707106781,n=0,a=.707106781):(n=Math.sqrt(M),i=T/n,a=w/n):C<.01?(i=.707106781,n=.707106781,a=0):(a=Math.sqrt(C),i=x/a,n=w/a),this.set(i,n,a,t),this}let v=Math.sqrt((m-f)*(m-f)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-f)/v,this.y=(u-_)/v,this.z=(d-h)/v,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this.w=ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this.w=ct(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};$h.prototype.isVector4=!0;var Et=$h,Co=class extends Ki{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Et(0,0,e,t),this.scissorTest=!1,this.viewport=new Et(0,0,e,t),this.textures=[];let n=i.count;for(let a=0;a<n;a++)this.textures[a]=new pi({width:e,height:t,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:fi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let a=0,r=this.textures.length;a<r;a++){let l=this.textures[a],o=l.images?l.images[0]:l.image;o.width=e,o.height=t,o.depth=i,l.isData3DTexture!==!0&&(l.isArrayTexture=o.depth>1)}let n=this._depthTexture;this.textures.length===0&&n!==null&&n.renderTarget===this&&(n.image.width=e,n.image.height=t,n.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Bs(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Si=class extends Co{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ia=class extends pi{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ro=class extends pi{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var el=class el{constructor(e,t,i,n,a,r,l,o,c,h,u,d,p,f,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,a,r,l,o,c,h,u,d,p,f,_,m)}set(e,t,i,n,a,r,l,o,c,h,u,d,p,f,_,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=n,g[1]=a,g[5]=r,g[9]=l,g[13]=o,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=p,g[7]=f,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new el().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,n=1/xs.setFromMatrixColumn(e,0).length(),a=1/xs.setFromMatrixColumn(e,1).length(),r=1/xs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*r,t[9]=i[9]*r,t[10]=i[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,n=e.y,a=e.z,r=Math.cos(i),l=Math.sin(i),o=Math.cos(n),c=Math.sin(n),h=Math.cos(a),u=Math.sin(a);if(e.order==="XYZ"){let d=r*h,p=r*u,f=l*h,_=l*u;t[0]=o*h,t[4]=-o*u,t[8]=c,t[1]=p+f*c,t[5]=d-_*c,t[9]=-l*o,t[2]=_-d*c,t[6]=f+p*c,t[10]=r*o}else if(e.order==="YXZ"){let d=o*h,p=o*u,f=c*h,_=c*u;t[0]=d+_*l,t[4]=f*l-p,t[8]=r*c,t[1]=r*u,t[5]=r*h,t[9]=-l,t[2]=p*l-f,t[6]=_+d*l,t[10]=r*o}else if(e.order==="ZXY"){let d=o*h,p=o*u,f=c*h,_=c*u;t[0]=d-_*l,t[4]=-r*u,t[8]=f+p*l,t[1]=p+f*l,t[5]=r*h,t[9]=_-d*l,t[2]=-r*c,t[6]=l,t[10]=r*o}else if(e.order==="ZYX"){let d=r*h,p=r*u,f=l*h,_=l*u;t[0]=o*h,t[4]=f*c-p,t[8]=d*c+_,t[1]=o*u,t[5]=_*c+d,t[9]=p*c-f,t[2]=-c,t[6]=l*o,t[10]=r*o}else if(e.order==="YZX"){let d=r*o,p=r*c,f=l*o,_=l*c;t[0]=o*h,t[4]=_-d*u,t[8]=f*u+p,t[1]=u,t[5]=r*h,t[9]=-l*h,t[2]=-c*h,t[6]=p*u+f,t[10]=d-_*u}else if(e.order==="XZY"){let d=r*o,p=r*c,f=l*o,_=l*c;t[0]=o*h,t[4]=-u,t[8]=c*h,t[1]=d*u+_,t[5]=r*h,t[9]=p*u-f,t[2]=f*u-p,t[6]=l*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Wp,e,qp)}lookAt(e,t,i){let n=this.elements;return bi.subVectors(e,t),bi.lengthSq()===0&&(bi.z=1),bi.normalize(),Rn.crossVectors(i,bi),Rn.lengthSq()===0&&(Math.abs(i.z)===1?bi.x+=1e-4:bi.z+=1e-4,bi.normalize(),Rn.crossVectors(i,bi)),Rn.normalize(),Rr.crossVectors(bi,Rn),n[0]=Rn.x,n[4]=Rr.x,n[8]=bi.x,n[1]=Rn.y,n[5]=Rr.y,n[9]=bi.y,n[2]=Rn.z,n[6]=Rr.z,n[10]=bi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,a=this.elements,r=i[0],l=i[4],o=i[8],c=i[12],h=i[1],u=i[5],d=i[9],p=i[13],f=i[2],_=i[6],m=i[10],g=i[14],v=i[3],E=i[7],M=i[11],C=i[15],T=n[0],x=n[4],w=n[8],F=n[12],I=n[1],z=n[5],q=n[9],H=n[13],X=n[2],$=n[6],te=n[10],G=n[14],K=n[3],ee=n[7],re=n[11],_e=n[15];return a[0]=r*T+l*I+o*X+c*K,a[4]=r*x+l*z+o*$+c*ee,a[8]=r*w+l*q+o*te+c*re,a[12]=r*F+l*H+o*G+c*_e,a[1]=h*T+u*I+d*X+p*K,a[5]=h*x+u*z+d*$+p*ee,a[9]=h*w+u*q+d*te+p*re,a[13]=h*F+u*H+d*G+p*_e,a[2]=f*T+_*I+m*X+g*K,a[6]=f*x+_*z+m*$+g*ee,a[10]=f*w+_*q+m*te+g*re,a[14]=f*F+_*H+m*G+g*_e,a[3]=v*T+E*I+M*X+C*K,a[7]=v*x+E*z+M*$+C*ee,a[11]=v*w+E*q+M*te+C*re,a[15]=v*F+E*H+M*G+C*_e,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],n=e[8],a=e[12],r=e[1],l=e[5],o=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14],f=e[3],_=e[7],m=e[11],g=e[15],v=o*p-c*d,E=l*p-c*u,M=l*d-o*u,C=r*p-c*h,T=r*d-o*h,x=r*u-l*h;return t*(_*v-m*E+g*M)-i*(f*v-m*C+g*T)+n*(f*E-_*C+g*x)-a*(f*M-_*T+m*x)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],n=e[8],a=e[1],r=e[5],l=e[9],o=e[2],c=e[6],h=e[10];return t*(r*h-l*c)-i*(a*h-l*o)+n*(a*c-r*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],a=e[3],r=e[4],l=e[5],o=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],f=e[12],_=e[13],m=e[14],g=e[15],v=t*l-i*r,E=t*o-n*r,M=t*c-a*r,C=i*o-n*l,T=i*c-a*l,x=n*c-a*o,w=h*_-u*f,F=h*m-d*f,I=h*g-p*f,z=u*m-d*_,q=u*g-p*_,H=d*g-p*m,X=v*H-E*q+M*z+C*I-T*F+x*w;if(X===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let $=1/X;return e[0]=(l*H-o*q+c*z)*$,e[1]=(n*q-i*H-a*z)*$,e[2]=(_*x-m*T+g*C)*$,e[3]=(d*T-u*x-p*C)*$,e[4]=(o*I-r*H-c*F)*$,e[5]=(t*H-n*I+a*F)*$,e[6]=(m*M-f*x-g*E)*$,e[7]=(h*x-d*M+p*E)*$,e[8]=(r*q-l*I+c*w)*$,e[9]=(i*I-t*q-a*w)*$,e[10]=(f*T-_*M+g*v)*$,e[11]=(u*M-h*T-p*v)*$,e[12]=(l*F-r*z-o*w)*$,e[13]=(t*z-i*F+n*w)*$,e[14]=(_*E-f*C-m*v)*$,e[15]=(h*C-u*E+d*v)*$,this}scale(e){let t=this.elements,i=e.x,n=e.y,a=e.z;return t[0]*=i,t[4]*=n,t[8]*=a,t[1]*=i,t[5]*=n,t[9]*=a,t[2]*=i,t[6]*=n,t[10]*=a,t[3]*=i,t[7]*=n,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),n=Math.sin(t),a=1-i,r=e.x,l=e.y,o=e.z,c=a*r,h=a*l;return this.set(c*r+i,c*l-n*o,c*o+n*l,0,c*l+n*o,h*l+i,h*o-n*r,0,c*o-n*l,h*o+n*r,a*o*o+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,a,r){return this.set(1,i,a,0,e,1,r,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){let n=this.elements,a=t._x,r=t._y,l=t._z,o=t._w,c=a+a,h=r+r,u=l+l,d=a*c,p=a*h,f=a*u,_=r*h,m=r*u,g=l*u,v=o*c,E=o*h,M=o*u,C=i.x,T=i.y,x=i.z;return n[0]=(1-(_+g))*C,n[1]=(p+M)*C,n[2]=(f-E)*C,n[3]=0,n[4]=(p-M)*T,n[5]=(1-(d+g))*T,n[6]=(m+v)*T,n[7]=0,n[8]=(f+E)*x,n[9]=(m-v)*x,n[10]=(1-(d+_))*x,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){let n=this.elements;e.x=n[12],e.y=n[13],e.z=n[14];let a=this.determinantAffine();if(a===0)return i.set(1,1,1),t.identity(),this;let r=xs.set(n[0],n[1],n[2]).length(),l=xs.set(n[4],n[5],n[6]).length(),o=xs.set(n[8],n[9],n[10]).length();a<0&&(r=-r),Di.copy(this);let c=1/r,h=1/l,u=1/o;return Di.elements[0]*=c,Di.elements[1]*=c,Di.elements[2]*=c,Di.elements[4]*=h,Di.elements[5]*=h,Di.elements[6]*=h,Di.elements[8]*=u,Di.elements[9]*=u,Di.elements[10]*=u,t.setFromRotationMatrix(Di),i.x=r,i.y=l,i.z=o,this}makePerspective(e,t,i,n,a,r,l=Ci,o=!1){let c=this.elements,h=2*a/(t-e),u=2*a/(i-n),d=(t+e)/(t-e),p=(i+n)/(i-n),f,_;if(o)f=a/(r-a),_=r*a/(r-a);else if(l===Ci)f=-(r+a)/(r-a),_=-2*r*a/(r-a);else if(l===Fs)f=-r/(r-a),_=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,n,a,r,l=Ci,o=!1){let c=this.elements,h=2/(t-e),u=2/(i-n),d=-(t+e)/(t-e),p=-(i+n)/(i-n),f,_;if(o)f=1/(r-a),_=r/(r-a);else if(l===Ci)f=-2/(r-a),_=-(r+a)/(r-a);else if(l===Fs)f=-1/(r-a),_=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=f,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};el.prototype.isMatrix4=!0;var dt=el,xs=new U,Di=new dt,Wp=new U(0,0,0),qp=new U(1,1,1),Rn=new U,Rr=new U,bi=new U,zu=new dt,ku=new xi,Ei=class s{constructor(e=0,t=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let n=e.elements,a=n[0],r=n[4],l=n[8],o=n[1],c=n[5],h=n[9],u=n[2],d=n[6],p=n[10];switch(t){case"XYZ":this._y=Math.asin(ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ct(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,p),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(ct(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(o,a));break;case"ZYX":this._y=Math.asin(-ct(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(o,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(l,p));break;case"XZY":this._z=Math.asin(-ct(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(l,a)):(this._x=Math.atan2(-h,p),this._y=0);break;default:je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return zu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(zu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ku.setFromEuler(this),this.setFromQuaternion(ku,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ei.DEFAULT_ORDER="XYZ";var zs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Xp=0,Hu=new U,_s=new xi,dn=new dt,Pr=new U,da=new U,Yp=new U,jp=new xi,Gu=new U(1,0,0),Vu=new U(0,1,0),Wu=new U(0,0,1),qu={type:"added"},$p={type:"removed"},ys={type:"childadded",child:null},Pc={type:"childremoved",child:null},Ic=!0,Lc=!0,Ht=class s extends Ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=Hn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new U,t=new Ei,i=new xi,n=new U(1,1,1);function a(){i.setFromEuler(t,!1)}function r(){t.setFromQuaternion(i,void 0,!1)}t._onChange(a),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new dt},normalMatrix:{value:new tt}}),this.matrix=new dt,this.matrixWorld=new dt,this.matrixAutoUpdate=Ic,this.matrixWorldAutoUpdate=Lc,this.matrixWorldNeedsUpdate=!1,this.layers=new zs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return _s.setFromAxisAngle(e,t),this.quaternion.multiply(_s),this}rotateOnWorldAxis(e,t){return _s.setFromAxisAngle(e,t),this.quaternion.premultiply(_s),this}rotateX(e){return this.rotateOnAxis(Gu,e)}rotateY(e){return this.rotateOnAxis(Vu,e)}rotateZ(e){return this.rotateOnAxis(Wu,e)}translateOnAxis(e,t){return Hu.copy(e).applyQuaternion(this.quaternion),this.position.add(Hu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Gu,e)}translateY(e){return this.translateOnAxis(Vu,e)}translateZ(e){return this.translateOnAxis(Wu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(dn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Pr.copy(e):Pr.set(e,t,i);let n=this.parent;this.updateWorldMatrix(!0,!1),da.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?dn.lookAt(da,Pr,this.up):dn.lookAt(Pr,da,this.up),this.quaternion.setFromRotationMatrix(dn),n&&(dn.extractRotation(n.matrixWorld),_s.setFromRotationMatrix(dn),this.quaternion.premultiply(_s.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Xe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(qu),ys.child=e,this.dispatchEvent(ys),ys.child=null):Xe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent($p),Pc.child=e,this.dispatchEvent(Pc),Pc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),dn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),dn.multiply(e.parent.matrixWorld)),e.applyMatrix4(dn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(qu),ys.child=e,this.dispatchEvent(ys),ys.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){let r=this.children[i].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let n=this.children;for(let a=0,r=n.length;a<r;a++)n[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(da,e,Yp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(da,jp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,n=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*i-a[8]*n,a[13]+=i-a[1]*t-a[5]*i-a[9]*n,a[14]+=n-a[2]*t-a[6]*i-a[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let a=this.children;for(let r=0,l=a.length;r<l;r++)a[r].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,n.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(n.count=this.count),this.isInstancedMesh&&(n.type="InstancedMesh",n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(n.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(l=>({...l})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(e),n.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function a(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(e)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=a(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let o=l.shapes;if(Array.isArray(o))for(let c=0,h=o.length;c<h;c++){let u=o[c];a(e.shapes,u)}else a(e.shapes,o)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let o=0,c=this.material.length;o<c;o++)l.push(a(e.materials,this.material[o]));n.material=l}else n.material=a(e.materials,this.material);if(this.children.length>0){n.children=[];for(let l=0;l<this.children.length;l++)n.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let l=0;l<this.animations.length;l++){let o=this.animations[l];n.animations.push(a(e.animations,o))}}if(t){let l=r(e.geometries),o=r(e.materials),c=r(e.textures),h=r(e.images),u=r(e.shapes),d=r(e.skeletons),p=r(e.animations),f=r(e.nodes);l.length>0&&(i.geometries=l),o.length>0&&(i.materials=o),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),f.length>0&&(i.nodes=f)}return i.object=n,i;function r(l){let o=[];for(let c in l){let h=l[c];delete h.metadata,o.push(h)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let n=e.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Zi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ic}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Zi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ic=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Zi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Lc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Zi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Lc=e}};Ht.DEFAULT_UP=new U(0,1,0);var Qt=class extends Ht{constructor(){super(),this.isGroup=!0,this.type="Group"}},Zp={type:"move"},ks=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,a=null,r=null,l=this._targetRay,o=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,i),g=this._getHandJoint(c,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,f=.005;c.inputState.pinching&&d>p+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&a!==null&&(n=a),n!==null&&(l.matrix.fromArray(n.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,n.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(n.linearVelocity)):l.hasLinearVelocity=!1,n.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(n.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Zp)))}return l!==null&&(l.visible=n!==null),o!==null&&(o.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Qt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},hf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ni={h:0,s:0,l:0},$n={h:0,s:0,l:0};function Dc(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Ie=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=di){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,n=pt.workingColorSpace){return this.r=e,this.g=t,this.b=i,pt.colorSpaceToWorking(this,n),this}setHSL(e,t,i,n=pt.workingColorSpace){if(e=kp(e,1),t=ct(t,0,1),i=ct(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,r=2*i-a;this.r=Dc(r,a,e+1/3),this.g=Dc(r,a,e),this.b=Dc(r,a,e-1/3)}return pt.colorSpaceToWorking(this,n),this}setStyle(e,t=di){function i(a){a!==void 0&&parseFloat(a)<1&&je("Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,r=n[1],l=n[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:je("Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=n[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(a,16),t);je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=di){let i=hf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xn(e.r),this.g=xn(e.g),this.b=xn(e.b),this}copyLinearToSRGB(e){return this.r=Ns(e.r),this.g=Ns(e.g),this.b=Ns(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=di){return pt.workingToColorSpace(ri.copy(this),e),Math.round(ct(ri.r*255,0,255))*65536+Math.round(ct(ri.g*255,0,255))*256+Math.round(ct(ri.b*255,0,255))}getHexString(e=di){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pt.workingColorSpace){pt.workingToColorSpace(ri.copy(this),t);let i=ri.r,n=ri.g,a=ri.b,r=Math.max(i,n,a),l=Math.min(i,n,a),o,c,h=(l+r)/2;if(l===r)o=0,c=0;else{let u=r-l;switch(c=h<=.5?u/(r+l):u/(2-r-l),r){case i:o=(n-a)/u+(n<a?6:0);break;case n:o=(a-i)/u+2;break;case a:o=(i-n)/u+4;break}o/=6}return e.h=o,e.s=c,e.l=h,e}getRGB(e,t=pt.workingColorSpace){return pt.workingToColorSpace(ri.copy(this),t),e.r=ri.r,e.g=ri.g,e.b=ri.b,e}getStyle(e=di){pt.workingToColorSpace(ri.copy(this),e);let t=ri.r,i=ri.g,n=ri.b;return e!==di?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(e,t,i){return this.getHSL(Ni),this.setHSL(Ni.h+e,Ni.s+t,Ni.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ni),e.getHSL($n),Ni.s===0&&(Ni.h=$n.h),$n.s===0&&($n.h=Ni.h);let i=wc(Ni.h,$n.h,t),n=wc(Ni.s,$n.s,t),a=wc(Ni.l,$n.l,t);return this.setHSL(i,n,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,n=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*n,this.g=a[1]*t+a[4]*i+a[7]*n,this.b=a[2]*t+a[5]*i+a[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ri=new Ie;Ie.NAMES=hf;var La=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ie(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Da=class s{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ie(e),this.near=t,this.far=i}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},_n=class extends Ht{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ei,this.environmentIntensity=1,this.environmentRotation=new Ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ui=new U,fn=new U,Nc=new U,pn=new U,vs=new U,bs=new U,Xu=new U,Uc=new U,Fc=new U,Oc=new U,Bc=new Et,zc=new Et,kc=new Et,ts=class s{constructor(e=new U,t=new U,i=new U){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),Ui.subVectors(e,t),n.cross(Ui);let a=n.lengthSq();return a>0?n.multiplyScalar(1/Math.sqrt(a)):n.set(0,0,0)}static getBarycoord(e,t,i,n,a){Ui.subVectors(n,t),fn.subVectors(i,t),Nc.subVectors(e,t);let r=Ui.dot(Ui),l=Ui.dot(fn),o=Ui.dot(Nc),c=fn.dot(fn),h=fn.dot(Nc),u=r*c-l*l;if(u===0)return a.set(0,0,0),null;let d=1/u,p=(c*o-l*h)*d,f=(r*h-l*o)*d;return a.set(1-p-f,f,p)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,pn)===null?!1:pn.x>=0&&pn.y>=0&&pn.x+pn.y<=1}static getInterpolation(e,t,i,n,a,r,l,o){return this.getBarycoord(e,t,i,n,pn)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(a,pn.x),o.addScaledVector(r,pn.y),o.addScaledVector(l,pn.z),o)}static getInterpolatedAttribute(e,t,i,n,a,r){return Bc.setScalar(0),zc.setScalar(0),kc.setScalar(0),Bc.fromBufferAttribute(e,t),zc.fromBufferAttribute(e,i),kc.fromBufferAttribute(e,n),r.setScalar(0),r.addScaledVector(Bc,a.x),r.addScaledVector(zc,a.y),r.addScaledVector(kc,a.z),r}static isFrontFacing(e,t,i,n){return Ui.subVectors(i,t),fn.subVectors(e,t),Ui.cross(fn).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ui.subVectors(this.c,this.b),fn.subVectors(this.a,this.b),Ui.cross(fn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,a){return s.getInterpolation(e,this.a,this.b,this.c,t,i,n,a)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,n=this.b,a=this.c,r,l;vs.subVectors(n,i),bs.subVectors(a,i),Uc.subVectors(e,i);let o=vs.dot(Uc),c=bs.dot(Uc);if(o<=0&&c<=0)return t.copy(i);Fc.subVectors(e,n);let h=vs.dot(Fc),u=bs.dot(Fc);if(h>=0&&u<=h)return t.copy(n);let d=o*u-h*c;if(d<=0&&o>=0&&h<=0&&o-h>0)return r=o/(o-h),t.copy(i).addScaledVector(vs,r);Oc.subVectors(e,a);let p=vs.dot(Oc),f=bs.dot(Oc);if(f>=0&&p<=f)return t.copy(a);let _=p*c-o*f;if(_<=0&&c>=0&&f<=0)return l=c/(c-f),t.copy(i).addScaledVector(bs,l);let m=h*f-p*u;if(m<=0&&u-h>=0&&p-f>=0)return Xu.subVectors(a,n),l=(u-h)/(u-h+(p-f)),t.copy(n).addScaledVector(Xu,l);let g=1/(m+_+d);return r=_*g,l=d*g,t.copy(i).addScaledVector(vs,r).addScaledVector(bs,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Qi=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Fi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Fi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Fi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,l=a.count;r<l;r++)e.isMesh===!0?e.getVertexPosition(r,Fi):Fi.fromBufferAttribute(a,r),Fi.applyMatrix4(e.matrixWorld),this.expandByPoint(Fi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ir.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ir.copy(i.boundingBox)),Ir.applyMatrix4(e.matrixWorld),this.union(Ir)}let n=e.children;for(let a=0,r=n.length;a<r;a++)this.expandByObject(n[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Fi),Fi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(fa),Lr.subVectors(this.max,fa),Ms.subVectors(e.a,fa),Ss.subVectors(e.b,fa),Es.subVectors(e.c,fa),!Hc(Jp,Ms,Ss,Es,Lr)))return!1;Pn.subVectors(Ss,Ms),In.subVectors(Es,Ss),Zn.subVectors(Ms,Es);let t=[0,-Pn.z,Pn.y,0,-In.z,In.y,0,-Zn.z,Zn.y,Pn.z,0,-Pn.x,In.z,0,-In.x,Zn.z,0,-Zn.x,-Pn.y,Pn.x,0,-In.y,In.x,0,-Zn.y,Zn.x,0];return Hc(t,Ms,Ss,Es,Lr)?(Dr.crossVectors(Pn,In),t=[Dr.x,Dr.y,Dr.z],Hc(t,Ms,Ss,Es,Lr)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Fi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Fi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(mn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),mn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),mn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),mn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),mn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),mn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),mn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),mn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(mn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},mn=[new U,new U,new U,new U,new U,new U,new U,new U],Fi=new U,Ir=new Qi,Ms=new U,Ss=new U,Es=new U,Pn=new U,In=new U,Zn=new U,fa=new U,Lr=new U,Dr=new U,Jn=new U,Jp=[1,0,0,0,1,0,0,0,1];function Hc(s,e,t,i,n){for(let a=0,r=s.length-3;a<=r;a+=3){Jn.fromArray(s,a);let l=n.x*Math.abs(Jn.x)+n.y*Math.abs(Jn.y)+n.z*Math.abs(Jn.z),o=e.dot(Jn),c=t.dot(Jn),h=i.dot(Jn);if(Math.max(-Math.max(o,c,h),Math.min(o,c,h))>l)return!1}return!0}var Vt=new U,Nr=new de,Kp=0,Nt=class extends Ki{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Kp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=zh,this.updateRanges=[],this.gpuType=mi,this.version=0,this._normalizationScale=e!==void 0?Vl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,a=this.itemSize;n<a;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Nr.fromBufferAttribute(this,t),Nr.applyMatrix3(e),this.setXY(t,Nr.x,Nr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix3(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix4(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyNormalMatrix(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.transformDirection(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):lf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):cf(e,this.array)}};var Hs=class extends Nt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Gs=class extends Nt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var gt=class extends Nt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Qp=new Qi,pa=new U,Gc=new U,en=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Qp.setFromPoints(e).getCenter(i);let n=0;for(let a=0,r=e.length;a<r;a++)n=Math.max(n,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;pa.subVectors(e,this.center);let t=pa.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),n=(i-this.radius)*.5;this.center.addScaledVector(pa,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Gc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(pa.copy(e.center).add(Gc)),this.expandByPoint(pa.copy(e.center).sub(Gc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},em=0,Ai=new dt,Vc=new Ht,ws=new U,Mi=new Qi,ma=new Qi,Yi=new U,Ur=new U,Fr=new U,wt=class s extends Ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=Hn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Op(e)?Gs:Hs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new tt().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ai.makeRotationFromQuaternion(e),this.applyMatrix4(Ai),this}rotateX(e){return Ai.makeRotationX(e),this.applyMatrix4(Ai),this}rotateY(e){return Ai.makeRotationY(e),this.applyMatrix4(Ai),this}rotateZ(e){return Ai.makeRotationZ(e),this.applyMatrix4(Ai),this}translate(e,t,i){return Ai.makeTranslation(e,t,i),this.applyMatrix4(Ai),this}scale(e,t,i){return Ai.makeScale(e,t,i),this.applyMatrix4(Ai),this}lookAt(e){return Vc.lookAt(e),Vc.updateMatrix(),this.applyMatrix4(Vc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ws).negate(),this.translate(ws.x,ws.y,ws.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let n=0,a=e.length;n<a;n++){let r=e[n];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new gt(i,3))}else{let i=Math.min(e.length,t.count);for(let n=0;n<i;n++){let a=e[n];t.setXYZ(n,a.x,a.y,a.z||0)}e.length>t.count&&je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){let a=t[i];Mi.setFromBufferAttribute(a),this.morphTargetsRelative?(Ur.addVectors(this.boundingBox.min,Mi.min),Fr.addVectors(this.boundingBox.max,Mi.max),this.boundingBox.expandByPoint(Ur),this.boundingBox.expandByPoint(Fr)):(this.boundingBox.expandByPoint(Mi.min),this.boundingBox.expandByPoint(Mi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new en);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let i=this.boundingSphere.center;if(Mi.setFromBufferAttribute(e),t)for(let a=0,r=t.length;a<r;a++){let l=t[a];ma.setFromBufferAttribute(l),this.morphTargetsRelative?(Ur.addVectors(Mi.min,ma.min),Fr.addVectors(Mi.max,ma.max),Mi.expandByPoint(Ur),Mi.expandByPoint(Fr)):(Mi.expandByPoint(ma.min),Mi.expandByPoint(ma.max))}Mi.getCenter(i);let n=0;for(let a=0,r=e.count;a<r;a++)Yi.fromBufferAttribute(e,a),n=Math.max(n,i.distanceToSquared(Yi));if(t)for(let a=0,r=t.length;a<r;a++){let l=t[a],o=this.morphTargetsRelative;for(let c=0,h=l.count;c<h;c++)Yi.fromBufferAttribute(l,c),o&&(ws.fromBufferAttribute(e,c),Yi.add(ws)),n=Math.max(n,i.distanceToSquared(Yi))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Xe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Xe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,n=t.normal,a=t.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new Nt(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));let l=[],o=[],c=new Uint8Array(i.count);for(let F=0;F<i.count;F++)l[F]=new U,o[F]=new U;let h=new U,u=new U,d=new U,p=new de,f=new de,_=new de,m=new U,g=new U;function v(F,I,z){c[F]=c[I]=c[z]=1,h.fromBufferAttribute(i,F),u.fromBufferAttribute(i,I),d.fromBufferAttribute(i,z),p.fromBufferAttribute(a,F),f.fromBufferAttribute(a,I),_.fromBufferAttribute(a,z),u.sub(h),d.sub(h),f.sub(p),_.sub(p);let q=1/(f.x*_.y-_.x*f.y);isFinite(q)&&(m.copy(u).multiplyScalar(_.y).addScaledVector(d,-f.y).multiplyScalar(q),g.copy(d).multiplyScalar(f.x).addScaledVector(u,-_.x).multiplyScalar(q),l[F].add(m),l[I].add(m),l[z].add(m),o[F].add(g),o[I].add(g),o[z].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let F=0,I=E.length;F<I;++F){let z=E[F],q=z.start,H=z.count;for(let X=q,$=Math.min(e.count,q+H);X<$;X+=3)v(e.getX(X+0),e.getX(X+1),e.getX(X+2))}let M=new U,C=new U,T=new U,x=new U;function w(F){T.fromBufferAttribute(n,F),x.copy(T);let I=l[F];M.copy(I),M.sub(T.multiplyScalar(T.dot(I))).normalize(),M.lengthSq()===0&&(Math.abs(x.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(x,M).normalize()),C.crossVectors(x,I);let q=C.dot(o[F])<0?-1:1;r.setXYZW(F,M.x,M.y,M.z,q)}for(let F=0,I=i.count;F<I;++F)c[F]&&w(F);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Nt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let n=new U,a=new U,r=new U,l=new U,o=new U,c=new U,h=new U,u=new U;if(e)for(let d=0,p=e.count;d<p;d+=3){let f=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);n.fromBufferAttribute(t,f),a.fromBufferAttribute(t,_),r.fromBufferAttribute(t,m),h.subVectors(r,a),u.subVectors(n,a),h.cross(u),l.fromBufferAttribute(i,f),o.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),l.add(h),o.add(h),c.add(h),i.setXYZ(f,l.x,l.y,l.z),i.setXYZ(_,o.x,o.y,o.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)n.fromBufferAttribute(t,d+0),a.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),h.subVectors(r,a),u.subVectors(n,a),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Yi.fromBufferAttribute(e,t),Yi.normalize(),e.setXYZ(t,Yi.x,Yi.y,Yi.z)}toNonIndexed(){function e(l,o){let c=l.array,h=l.itemSize,u=l.normalized,d=new c.constructor(o.length*h),p=0,f=0;for(let _=0,m=o.length;_<m;_++){l.isInterleavedBufferAttribute?p=o[_]*l.data.stride+l.offset:p=o[_]*h;for(let g=0;g<h;g++)d[f++]=c[p++]}return new Nt(d,h,u)}if(this.index===null)return je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,i=this.index.array,n=this.attributes;for(let l in n){let o=n[l],c=e(o,i);t.setAttribute(l,c)}let a=this.morphAttributes;for(let l in a){let o=[],c=a[l];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=e(d,i);o.push(p)}t.morphAttributes[l]=o}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let l=0,o=r.length;l<o;l++){let c=r[l];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let c in o)o[c]!==void 0&&(e[c]=o[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let o in i){let c=i[o];e.data.attributes[o]=c.toJSON(e.data)}let n={},a=!1;for(let o in this.morphAttributes){let c=this.morphAttributes[o],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(n[o]=h,a=!0)}a&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let n=e.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(t))}let a=e.morphAttributes;for(let c in a){let h=[],u=a[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let c=0,h=r.length;c<h;c++){let u=r[c];this.addGroup(u.start,u.count,u.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let o=e.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Na=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=zh,this.updateRanges=[],this.version=0,this.uuid=Hn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let n=0,a=this.stride;n<a;n++)this.array[e+n]=t.array[i+n];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Yu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),n=new this.constructor(i,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Yu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Yu(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Hn()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var ui=new U,Vs=class s{constructor(e,t,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=n,this._normalizationScale=e!==void 0?Vl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)ui.fromBufferAttribute(this,t),ui.applyMatrix4(e),this.setXYZ(t,ui.x,ui.y,ui.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ui.fromBufferAttribute(this,t),ui.applyNormalMatrix(e),this.setXYZ(t,ui.x,ui.y,ui.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ui.fromBufferAttribute(this,t),ui.transformDirection(e),this.setXYZ(t,ui.x,ui.y,ui.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this}setXYZW(e,t,i,n,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n),a=this._normalize(a)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this.data.array[e+3]=a,this}clone(e){if(e===void 0){Ra("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[n+a])}return new Nt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ra("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[n+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):lf(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):cf(e,this.data.array)}},Wc=new U,tm=new U,im=new tt,Oi=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let n=Wc.subVectors(i,t).cross(tm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let n=e.delta(Wc),a=this.normal.dot(n);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||im.getNormalMatrix(e),n=this.coplanarPoint(Wc).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},nm=0,Bi=class extends Ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:nm++}),this.uuid=Hn(),this.name="",this.type="Material",this.blending=Qs,this.side=Bn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yh,this.blendDst=vh,this.blendEquation=ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ie(0,0,0),this.blendAlpha=0,this.depthFunc=Us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mo,this.stencilZFail=mo,this.stencilZPass=mo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){je(`Material: parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(a){let r=[];for(let l in a){let o=a[l];delete o.metadata,r.push(o)}return r}if(t){let a=n(e.textures),r=n(e.images);a.length>0&&(i.textures=a),r.length>0&&(i.images=r)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ie().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Oi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new de().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new de().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let n=t.length;i=new Array(n);for(let a=0;a!==n;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ws=class extends Bi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ie(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ts,ga=new U,As=new U,Cs=new U,Rs=new de,xa=new de,uf=new dt,Or=new U,_a=new U,Br=new U,ju=new de,qc=new de,$u=new de,Ua=class extends Ht{constructor(e=new Ws){if(super(),this.isSprite=!0,this.type="Sprite",Ts===void 0){Ts=new wt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Na(t,5);Ts.setIndex([0,1,2,0,2,3]),Ts.setAttribute("position",new Vs(i,3,0,!1)),Ts.setAttribute("uv",new Vs(i,2,3,!1))}this.geometry=Ts,this.material=e,this.center=new de(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Xe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),As.setFromMatrixScale(this.matrixWorld),uf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Cs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&As.multiplyScalar(-Cs.z);let i=this.material.rotation,n,a;i!==0&&(a=Math.cos(i),n=Math.sin(i));let r=this.center;zr(Or.set(-.5,-.5,0),Cs,r,As,n,a),zr(_a.set(.5,-.5,0),Cs,r,As,n,a),zr(Br.set(.5,.5,0),Cs,r,As,n,a),ju.set(0,0),qc.set(1,0),$u.set(1,1);let l=e.ray.intersectTriangle(Or,_a,Br,!1,ga);if(l===null&&(zr(_a.set(-.5,.5,0),Cs,r,As,n,a),qc.set(0,1),l=e.ray.intersectTriangle(Or,Br,_a,!1,ga),l===null))return;let o=e.ray.origin.distanceTo(ga);o<e.near||o>e.far||t.push({distance:o,point:ga.clone(),uv:ts.getInterpolation(ga,Or,_a,Br,ju,qc,$u,new de),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function zr(s,e,t,i,n,a){Rs.subVectors(s,t).addScalar(.5).multiply(i),n!==void 0?(xa.x=a*Rs.x-n*Rs.y,xa.y=n*Rs.x+a*Rs.y):xa.copy(Rs),s.copy(e),s.x+=xa.x,s.y+=xa.y,s.applyMatrix4(uf)}var gn=new U,Xc=new U,kr=new U,Hr=new U,is=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,gn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=gn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(gn.copy(this.origin).addScaledVector(this.direction,t),gn.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){Xc.copy(e).add(t).multiplyScalar(.5),kr.copy(t).sub(e).normalize(),Hr.copy(this.origin).sub(Xc);let a=e.distanceTo(t)*.5,r=-this.direction.dot(kr),l=Hr.dot(this.direction),o=-Hr.dot(kr),c=Hr.lengthSq(),h=Math.abs(1-r*r),u,d,p,f;if(h>0)if(u=r*o-l,d=r*l-o,f=a*h,u>=0)if(d>=-f)if(d<=f){let _=1/h;u*=_,d*=_,p=u*(u+r*d+2*l)+d*(r*u+d+2*o)+c}else d=a,u=Math.max(0,-(r*d+l)),p=-u*u+d*(d+2*o)+c;else d=-a,u=Math.max(0,-(r*d+l)),p=-u*u+d*(d+2*o)+c;else d<=-f?(u=Math.max(0,-(-r*a+l)),d=u>0?-a:Math.min(Math.max(-a,-o),a),p=-u*u+d*(d+2*o)+c):d<=f?(u=0,d=Math.min(Math.max(-a,-o),a),p=d*(d+2*o)+c):(u=Math.max(0,-(r*a+l)),d=u>0?a:Math.min(Math.max(-a,-o),a),p=-u*u+d*(d+2*o)+c);else d=r>0?-a:a,u=Math.max(0,-(r*d+l)),p=-u*u+d*(d+2*o)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Xc).addScaledVector(kr,d),p}intersectSphere(e,t){if(e.radius<0)return null;gn.subVectors(e.center,this.origin);let i=gn.dot(this.direction),n=gn.dot(gn)-i*i,a=e.radius*e.radius;if(n>a)return null;let r=Math.sqrt(a-n),l=i-r,o=i+r;return o<0?null:l<0?this.at(o,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,a,r,l,o,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,n=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,n=(e.min.x-d.x)*c),h>=0?(a=(e.min.y-d.y)*h,r=(e.max.y-d.y)*h):(a=(e.max.y-d.y)*h,r=(e.min.y-d.y)*h),i>r||a>n||((a>i||isNaN(i))&&(i=a),(r<n||isNaN(n))&&(n=r),u>=0?(l=(e.min.z-d.z)*u,o=(e.max.z-d.z)*u):(l=(e.max.z-d.z)*u,o=(e.min.z-d.z)*u),i>o||l>n)||((l>i||i!==i)&&(i=l),(o<n||n!==n)&&(n=o),n<0)?null:this.at(i>=0?i:n,t)}intersectsBox(e){return this.intersectBox(e,gn)!==null}intersectTriangle(e,t,i,n,a){let r=this.origin,l=this.direction,o=l.x,c=l.y,h=l.z,u=e.x-r.x,d=e.y-r.y,p=e.z-r.z,f=t.x-r.x,_=t.y-r.y,m=t.z-r.z,g=i.x-r.x,v=i.y-r.y,E=i.z-r.z,M=Math.abs(o),C=Math.abs(c),T=Math.abs(h),x,w,F,I,z,q,H,X,$,te,G,K;if(M>=C&&M>=T?(F=o,q=u,$=f,K=g,o>=0?(x=c,w=h,I=d,z=p,H=_,X=m,te=v,G=E):(x=h,w=c,I=p,z=d,H=m,X=_,te=E,G=v)):C>=T?(F=c,q=d,$=_,K=v,c>=0?(x=h,w=o,I=p,z=u,H=m,X=f,te=E,G=g):(x=o,w=h,I=u,z=p,H=f,X=m,te=g,G=E)):(F=h,q=p,$=m,K=E,h>=0?(x=o,w=c,I=u,z=d,H=f,X=_,te=g,G=v):(x=c,w=o,I=d,z=u,H=_,X=f,te=v,G=g)),F===0)return null;let ee=x/F,re=w/F,_e=1/F,Re=I-ee*q,et=z-re*q,Z=H-ee*$,ge=X-re*$,Le=te-ee*K,Ve=G-re*K,Se=Le*ge-Ve*Z,ze=Re*Ve-et*Le,Mt=Z*et-ge*Re;if(n){if(Se<0||ze<0||Mt<0)return null}else if((Se<0||ze<0||Mt<0)&&(Se>0||ze>0||Mt>0))return null;let Ge=Se+ze+Mt;if(Ge===0)return null;let Ke=_e*(Se*q+ze*$+Mt*K);return(Ge>0?Ke<0:Ke>0)?null:this.at(Ke/Ge,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},oi=class extends Bi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ei,this.combine=il,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Zu=new dt,Kn=new is,Gr=new en,Ju=new U,Vr=new U,Wr=new U,qr=new U,Ku=new U,Qu=new U,ed=new U,Xr=new de,Yr=new de,jr=new de,Yc=new Et,$r=new Et,td=new U,Zr=new U,He=class extends Ht{constructor(e=new wt,t=new oi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=n.length;a<r;a++){let l=n[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=a}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let n=this.geometry,a=n.attributes[e],r=n.morphAttributes[e],l=n.morphTargetsRelative;i.fromBufferAttribute(a,t);let o=this.morphTargetInfluences;if(r&&o){$r.setScalar(0);for(let c=0,h=r.length;c<h;c++){let u=o[c];u!==0&&(Yc.fromBufferAttribute(r[c],t),l?$r.addScaledVector(Yc,u):$r.addScaledVector(Yc.sub(i),u))}i.add($r)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,n=this.material,a=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Gr.copy(i.boundingSphere),Gr.applyMatrix4(a),Kn.copy(e.ray).recast(e.near),!(Gr.containsPoint(Kn.origin)===!1&&(Kn.intersectSphere(Gr,Ju)===null||Kn.origin.distanceToSquared(Ju)>(e.far-e.near)**2))&&(Zu.copy(a).invert(),Kn.copy(e.ray).applyMatrix4(Zu),!(i.boundingBox!==null&&Kn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Kn)))}_computeIntersections(e,t,i){let n,a=this.geometry,r=this.material,l=a.index,o=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,u=a.attributes.normal,d=a.groups,p=a.drawRange;if(l!==null)if(Array.isArray(r))for(let f=0,_=d.length;f<_;f++){let m=d[f],g=r[m.materialIndex],v=Math.max(m.start,p.start),E=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let M=v,C=E;M<C;M+=3){let T=l.getX(M),x=l.getX(M+1),w=l.getX(M+2);n=Jr(this,g,e,i,c,h,u,T,x,w),n&&(n.faceIndex=Math.floor(M/3),n.face.materialIndex=m.materialIndex,t.push(n))}}else{let f=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=f,g=_;m<g;m+=3){let v=l.getX(m),E=l.getX(m+1),M=l.getX(m+2);n=Jr(this,r,e,i,c,h,u,v,E,M),n&&(n.faceIndex=Math.floor(m/3),t.push(n))}}else if(o!==void 0)if(Array.isArray(r))for(let f=0,_=d.length;f<_;f++){let m=d[f],g=r[m.materialIndex],v=Math.max(m.start,p.start),E=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let M=v,C=E;M<C;M+=3){let T=M,x=M+1,w=M+2;n=Jr(this,g,e,i,c,h,u,T,x,w),n&&(n.faceIndex=Math.floor(M/3),n.face.materialIndex=m.materialIndex,t.push(n))}}else{let f=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let m=f,g=_;m<g;m+=3){let v=m,E=m+1,M=m+2;n=Jr(this,r,e,i,c,h,u,v,E,M),n&&(n.faceIndex=Math.floor(m/3),t.push(n))}}}};function sm(s,e,t,i,n,a,r,l){let o;if(e.side===ei?o=i.intersectTriangle(r,a,n,!0,l):o=i.intersectTriangle(n,a,r,e.side===Bn,l),o===null)return null;Zr.copy(l),Zr.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Zr);return c<t.near||c>t.far?null:{distance:c,point:Zr.clone(),object:s}}function Jr(s,e,t,i,n,a,r,l,o,c){s.getVertexAttribute("position",l,Vr),s.getVertexAttribute("position",o,Wr),s.getVertexAttribute("position",c,qr);let h=sm(s,e,t,i,Vr,Wr,qr,td);if(h){let u=new U;ts.getBarycoord(td,Vr,Wr,qr,u),n&&(s.getVertexAttribute("uv",l,Xr),s.getVertexAttribute("uv",o,Yr),s.getVertexAttribute("uv",c,jr),h.uv=new de().addScaledVector(Xr,u.x).addScaledVector(Yr,u.y).addScaledVector(jr,u.z)),a&&(s.getVertexAttribute("uv1",l,Xr),s.getVertexAttribute("uv1",o,Yr),s.getVertexAttribute("uv1",c,jr),h.uv1=new de().addScaledVector(Xr,u.x).addScaledVector(Yr,u.y).addScaledVector(jr,u.z)),r&&(s.getVertexAttribute("normal",l,Ku),s.getVertexAttribute("normal",o,Qu),s.getVertexAttribute("normal",c,ed),h.normal=new U().addScaledVector(Ku,u.x).addScaledVector(Qu,u.y).addScaledVector(ed,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:l,b:o,c,normal:new U,materialIndex:0};ts.getNormal(Vr,Wr,qr,d.normal),h.face=d,h.barycoord=u}return h}var Fa=class extends pi{constructor(e=null,t=1,i=1,n,a,r,l,o,c=Ft,h=Ft,u,d){super(null,r,l,o,c,h,n,a,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var qs=class extends Nt{constructor(e,t,i,n=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ps=new dt,id=new dt,Kr=[],nd=new Qi,am=new dt,ya=new He,va=new en,Oa=class extends He{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new qs(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,am)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Qi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ps),nd.copy(e.boundingBox).applyMatrix4(Ps),this.boundingBox.union(nd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new en),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ps),va.copy(e.boundingSphere).applyMatrix4(Ps),this.boundingSphere.union(va)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,n=this.morphTexture.source.data.data,a=i.length+1,r=e*a+1;for(let l=0;l<i.length;l++)i[l]=n[r+l]}raycast(e,t){let i=this.matrixWorld,n=this.count;if(ya.geometry=this.geometry,ya.material=this.material,ya.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),va.copy(this.boundingSphere),va.applyMatrix4(i),e.ray.intersectsSphere(va)!==!1))for(let a=0;a<n;a++){this.getMatrixAt(a,Ps),id.multiplyMatrices(i,Ps),ya.matrixWorld=id,ya.raycast(e,Kr);for(let r=0,l=Kr.length;r<l;r++){let o=Kr[r];o.instanceId=a,o.object=this,t.push(o)}Kr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new qs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Fa(new Float32Array(n*this.count),n,this.count,ol,mi));let a=this.morphTexture.source.data.data,r=0;for(let c=0;c<i.length;c++)r+=i[c];let l=this.geometry.morphTargetsRelative?1:1-r,o=n*e;return a[o]=l,a.set(i,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Qn=new en,rm=new de(.5,.5),Qr=new U,Dn=class{constructor(e=new Oi,t=new Oi,i=new Oi,n=new Oi,a=new Oi,r=new Oi){this.planes=[e,t,i,n,a,r]}set(e,t,i,n,a,r){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(i),l[3].copy(n),l[4].copy(a),l[5].copy(r),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ci,i=!1){let n=this.planes,a=e.elements,r=a[0],l=a[1],o=a[2],c=a[3],h=a[4],u=a[5],d=a[6],p=a[7],f=a[8],_=a[9],m=a[10],g=a[11],v=a[12],E=a[13],M=a[14],C=a[15];if(n[0].setComponents(c-r,p-h,g-f,C-v).normalize(),n[1].setComponents(c+r,p+h,g+f,C+v).normalize(),n[2].setComponents(c+l,p+u,g+_,C+E).normalize(),n[3].setComponents(c-l,p-u,g-_,C-E).normalize(),i)n[4].setComponents(o,d,m,M).normalize(),n[5].setComponents(c-o,p-d,g-m,C-M).normalize();else if(n[4].setComponents(c-o,p-d,g-m,C-M).normalize(),t===Ci)n[5].setComponents(c+o,p+d,g+m,C+M).normalize();else if(t===Fs)n[5].setComponents(o,d,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Qn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Qn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Qn)}intersectsSprite(e){Qn.center.set(0,0,0);let t=rm.distanceTo(e.center);return Qn.radius=.7071067811865476+t,Qn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Qn)}intersectsSphere(e){let t=this.planes,i=e.center,n=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let n=t[i];if(Qr.x=n.normal.x>0?e.max.x:e.min.x,Qr.y=n.normal.y>0?e.max.y:e.min.y,Qr.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(Qr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},sd=new dt,Po=class s{constructor(){this.coordinateSystem=Ci,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let n=0;n<t.length;n++){let a=t[n];sd.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),i[n]===void 0&&(i[n]=new Dn),i[n].setFromProjectionMatrix(sd,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let n=0;n<e._count;n++)t[n]===void 0&&(t[n]=new Dn),t[n].copy(i[n]);return this._count=e._count,this}clone(){return new s().copy(this)}};var Ri=class extends Bi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ie(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Io=new U,Lo=new U,ad=new dt,ba=new is,eo=new en,jc=new U,rd=new U,ns=class extends Ht{constructor(e=new wt,t=new Ri){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let n=1,a=t.count;n<a;n++)Io.fromBufferAttribute(t,n-1),Lo.fromBufferAttribute(t,n),i[n]=i[n-1],i[n]+=Io.distanceTo(Lo);e.setAttribute("lineDistance",new gt(i,1))}else je("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,n=this.matrixWorld,a=e.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),eo.copy(i.boundingSphere),eo.applyMatrix4(n),eo.radius+=a,e.ray.intersectsSphere(eo)===!1)return;ad.copy(n).invert(),ba.copy(e.ray).applyMatrix4(ad);let l=a/n.getMaxScaleOnAxis(),o=l*l,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let p=Math.max(0,r.start),f=Math.min(h.count,r.start+r.count);for(let _=p,m=f-1;_<m;_+=c){let g=h.getX(_),v=h.getX(_+1),E=to(this,e,ba,o,g,v,_);E&&t.push(E)}if(this.isLineLoop){let _=h.getX(f-1),m=h.getX(p),g=to(this,e,ba,o,_,m,f-1);g&&t.push(g)}}else{let p=Math.max(0,r.start),f=Math.min(d.count,r.start+r.count);for(let _=p,m=f-1;_<m;_+=c){let g=to(this,e,ba,o,_,_+1,_);g&&t.push(g)}if(this.isLineLoop){let _=to(this,e,ba,o,f-1,p,f-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=n.length;a<r;a++){let l=n[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=a}}}}};function to(s,e,t,i,n,a,r){let l=s.geometry.attributes.position;if(Io.fromBufferAttribute(l,n),Lo.fromBufferAttribute(l,a),t.distanceSqToSegment(Io,Lo,jc,rd)>i)return;jc.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(jc);if(!(c<e.near||c>e.far))return{distance:c,point:rd.clone().applyMatrix4(s.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:s}}var od=new U,ld=new U,Nn=class extends ns{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let n=0,a=t.count;n<a;n+=2)od.fromBufferAttribute(t,n),ld.fromBufferAttribute(t,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+od.distanceTo(ld);e.setAttribute("lineDistance",new gt(i,1))}else je("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Xs=class extends Bi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ie(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},cd=new dt,sh=new is,io=new en,no=new U,Ba=class extends Ht{constructor(e=new wt,t=new Xs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,n=this.matrixWorld,a=e.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),io.copy(i.boundingSphere),io.applyMatrix4(n),io.radius+=a,e.ray.intersectsSphere(io)===!1)return;cd.copy(n).invert(),sh.copy(e.ray).applyMatrix4(cd);let l=a/n.getMaxScaleOnAxis(),o=l*l,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,r.start),p=Math.min(c.count,r.start+r.count);for(let f=d,_=p;f<_;f++){let m=c.getX(f);no.fromBufferAttribute(u,m),hd(no,m,o,n,e,t,this)}}else{let d=Math.max(0,r.start),p=Math.min(u.count,r.start+r.count);for(let f=d,_=p;f<_;f++)no.fromBufferAttribute(u,f),hd(no,f,o,n,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=n.length;a<r;a++){let l=n[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=a}}}}};function hd(s,e,t,i,n,a,r){let l=sh.distanceSqToPoint(s);if(l<t){let o=new U;sh.closestPointToPoint(s,o),o.applyMatrix4(i);let c=n.ray.origin.distanceTo(o);if(c<n.near||c>n.far)return;a.push({distance:c,distanceToRay:Math.sqrt(l),point:o,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}var za=class extends pi{constructor(e=[],t=Sn,i,n,a,r,l,o,c,h){super(e,t,i,n,a,r,l,o,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ka=class extends pi{constructor(e,t,i,n,a,r,l,o,c){super(e,t,i,n,a,r,l,o,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var yn=class extends pi{constructor(e,t,i=Hi,n,a,r,l=Ft,o=Ft,c,h=Ji,u=1){if(h!==Ji&&h!==rn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,n,a,r,l,o,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Bs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ha=class extends yn{constructor(e,t=Hi,i=Sn,n,a,r=Ft,l=Ft,o,c=Ji){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,n,a,r,l,o,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ga=class extends pi{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},tn=class s extends wt{constructor(e=1,t=1,i=1,n=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:a,depthSegments:r};let l=this;n=Math.floor(n),a=Math.floor(a),r=Math.floor(r);let o=[],c=[],h=[],u=[],d=0,p=0;f("z","y","x",-1,-1,i,t,e,r,a,0),f("z","y","x",1,-1,i,t,-e,r,a,1),f("x","z","y",1,1,e,i,t,n,r,2),f("x","z","y",1,-1,e,i,-t,n,r,3),f("x","y","z",1,-1,e,t,i,n,a,4),f("x","y","z",-1,-1,e,t,-i,n,a,5),this.setIndex(o),this.setAttribute("position",new gt(c,3)),this.setAttribute("normal",new gt(h,3)),this.setAttribute("uv",new gt(u,2));function f(_,m,g,v,E,M,C,T,x,w,F){let I=M/x,z=C/w,q=M/2,H=C/2,X=T/2,$=x+1,te=w+1,G=0,K=0,ee=new U;for(let re=0;re<te;re++){let _e=re*z-H;for(let Re=0;Re<$;Re++){let et=Re*I-q;ee[_]=et*v,ee[m]=_e*E,ee[g]=X,c.push(ee.x,ee.y,ee.z),ee[_]=0,ee[m]=0,ee[g]=T>0?1:-1,h.push(ee.x,ee.y,ee.z),u.push(Re/x),u.push(1-re/w),G+=1}}for(let re=0;re<w;re++)for(let _e=0;_e<x;_e++){let Re=d+_e+$*re,et=d+_e+$*(re+1),Z=d+(_e+1)+$*(re+1),ge=d+(_e+1)+$*re;o.push(Re,et,ge),o.push(et,Z,ge),K+=6}l.addGroup(p,K,F),p+=K,d+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Va=class s extends wt{constructor(e=1,t=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:n},t=Math.max(3,t);let a=[],r=[],l=[],o=[],c=new U,h=new de;r.push(0,0,0),l.push(0,0,1),o.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=i+u/t*n;c.x=e*Math.cos(p),c.y=e*Math.sin(p),r.push(c.x,c.y,c.z),l.push(0,0,1),h.x=(r[d]/e+1)/2,h.y=(r[d+1]/e+1)/2,o.push(h.x,h.y)}for(let u=1;u<=t;u++)a.push(u,u+1,0);this.setIndex(a),this.setAttribute("position",new gt(r,3)),this.setAttribute("normal",new gt(l,3)),this.setAttribute("uv",new gt(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},zi=class s extends wt{constructor(e=1,t=1,i=1,n=32,a=1,r=!1,l=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:n,heightSegments:a,openEnded:r,thetaStart:l,thetaLength:o};let c=this;n=Math.floor(n),a=Math.floor(a);let h=[],u=[],d=[],p=[],f=0,_=[],m=i/2,g=0;v(),r===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new gt(u,3)),this.setAttribute("normal",new gt(d,3)),this.setAttribute("uv",new gt(p,2));function v(){let M=new U,C=new U,T=0,x=(t-e)/i;for(let w=0;w<=a;w++){let F=[],I=w/a,z=I*(t-e)+e;for(let q=0;q<=n;q++){let H=q/n,X=H*o+l,$=Math.sin(X),te=Math.cos(X);C.x=z*$,C.y=-I*i+m,C.z=z*te,u.push(C.x,C.y,C.z),M.set($,x,te).normalize(),d.push(M.x,M.y,M.z),p.push(H,1-I),F.push(f++)}_.push(F)}for(let w=0;w<n;w++)for(let F=0;F<a;F++){let I=_[F][w],z=_[F+1][w],q=_[F+1][w+1],H=_[F][w+1];(e>0||F!==0)&&(h.push(I,z,H),T+=3),(t>0||F!==a-1)&&(h.push(z,q,H),T+=3)}c.addGroup(g,T,0),g+=T}function E(M){let C=f,T=new de,x=new U,w=0,F=M===!0?e:t,I=M===!0?1:-1;for(let q=1;q<=n;q++)u.push(0,m*I,0),d.push(0,I,0),p.push(.5,.5),f++;let z=f;for(let q=0;q<=n;q++){let X=q/n*o+l,$=Math.cos(X),te=Math.sin(X);x.x=F*te,x.y=m*I,x.z=F*$,u.push(x.x,x.y,x.z),d.push(0,I,0),T.x=$*.5+.5,T.y=te*.5*I+.5,p.push(T.x,T.y),f++}for(let q=0;q<n;q++){let H=C+q,X=z+q;M===!0?h.push(X,X+1,H):h.push(X+1,X,H),w+=3}c.addGroup(g,w,M===!0?1:2),g+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},nn=class s extends zi{constructor(e=1,t=1,i=32,n=1,a=!1,r=0,l=Math.PI*2){super(0,e,t,i,n,a,r,l),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:n,openEnded:a,thetaStart:r,thetaLength:l}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Do=class s extends wt{constructor(e=[],t=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:n};let a=[],r=[];l(n),c(i),h(),this.setAttribute("position",new gt(a,3)),this.setAttribute("normal",new gt(a.slice(),3)),this.setAttribute("uv",new gt(r,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function l(v){let E=new U,M=new U,C=new U;for(let T=0;T<t.length;T+=3)p(t[T+0],E),p(t[T+1],M),p(t[T+2],C),o(E,M,C,v)}function o(v,E,M,C){let T=C+1,x=[];for(let w=0;w<=T;w++){x[w]=[];let F=v.clone().lerp(M,w/T),I=E.clone().lerp(M,w/T),z=T-w;for(let q=0;q<=z;q++)q===0&&w===T?x[w][q]=F:x[w][q]=F.clone().lerp(I,q/z)}for(let w=0;w<T;w++)for(let F=0;F<2*(T-w)-1;F++){let I=Math.floor(F/2);F%2===0?(d(x[w][I+1]),d(x[w+1][I]),d(x[w][I])):(d(x[w][I+1]),d(x[w+1][I+1]),d(x[w+1][I]))}}function c(v){let E=new U;for(let M=0;M<a.length;M+=3)E.x=a[M+0],E.y=a[M+1],E.z=a[M+2],E.normalize().multiplyScalar(v),a[M+0]=E.x,a[M+1]=E.y,a[M+2]=E.z}function h(){let v=new U;for(let E=0;E<a.length;E+=3){v.x=a[E+0],v.y=a[E+1],v.z=a[E+2];let M=m(v)/2/Math.PI+.5,C=g(v)/Math.PI+.5;r.push(M,1-C)}f(),u()}function u(){for(let v=0;v<r.length;v+=6){let E=r[v+0],M=r[v+2],C=r[v+4],T=Math.max(E,M,C),x=Math.min(E,M,C);T>.9&&x<.1&&(E<.2&&(r[v+0]+=1),M<.2&&(r[v+2]+=1),C<.2&&(r[v+4]+=1))}}function d(v){a.push(v.x,v.y,v.z)}function p(v,E){let M=v*3;E.x=e[M+0],E.y=e[M+1],E.z=e[M+2]}function f(){let v=new U,E=new U,M=new U,C=new U,T=new de,x=new de,w=new de;for(let F=0,I=0;F<a.length;F+=9,I+=6){v.set(a[F+0],a[F+1],a[F+2]),E.set(a[F+3],a[F+4],a[F+5]),M.set(a[F+6],a[F+7],a[F+8]),T.set(r[I+0],r[I+1]),x.set(r[I+2],r[I+3]),w.set(r[I+4],r[I+5]),C.copy(v).add(E).add(M).divideScalar(3);let z=m(C);_(T,I+0,v,z),_(x,I+2,E,z),_(w,I+4,M,z)}}function _(v,E,M,C){C<0&&v.x===1&&(r[E]=v.x-1),M.x===0&&M.z===0&&(r[E]=C/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.detail)}};var so=new U,ao=new U,$c=new U,ro=new ts,Wa=class extends wt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let n=Math.pow(10,4),a=Math.cos(go*t),r=e.getIndex(),l=e.getAttribute("position"),o=r?r.count:l.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d=new Map,p=[];for(let f=0;f<o;f+=3){r?(c[0]=r.getX(f),c[1]=r.getX(f+1),c[2]=r.getX(f+2)):(c[0]=f,c[1]=f+1,c[2]=f+2);let{a:_,b:m,c:g}=ro;if(_.fromBufferAttribute(l,c[0]),m.fromBufferAttribute(l,c[1]),g.fromBufferAttribute(l,c[2]),ro.getNormal($c),u[0]=`${Math.round(_.x*n)},${Math.round(_.y*n)},${Math.round(_.z*n)}`,u[1]=`${Math.round(m.x*n)},${Math.round(m.y*n)},${Math.round(m.z*n)}`,u[2]=`${Math.round(g.x*n)},${Math.round(g.y*n)},${Math.round(g.z*n)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let v=0;v<3;v++){let E=(v+1)%3,M=u[v],C=u[E],T=ro[h[v]],x=ro[h[E]],w=`${M}_${C}`,F=`${C}_${M}`,I=d.get(F);I?($c.dot(I.normal)<=a&&(p.push(T.x,T.y,T.z),p.push(x.x,x.y,x.z)),d.set(F,null)):d.has(w)||d.set(w,{index0:c[v],index1:c[E],normal:$c.clone()})}}for(let f of d.values())if(f){let{index0:_,index1:m}=f;so.fromBufferAttribute(l,_),ao.fromBufferAttribute(l,m),p.push(so.x,so.y,so.z),p.push(ao.x,ao.y,ao.z)}this.setAttribute("position",new gt(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},wi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){je("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,n=this.getPoint(0),a=0;t.push(0);for(let r=1;r<=e;r++)i=this.getPoint(r/e),a+=i.distanceTo(n),t.push(a),n=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),n=0,a=i.length,r;t?r=t:r=e*i[a-1];let l=0,o=a-1,c;for(;l<=o;)if(n=Math.floor(l+(o-l)/2),c=i[n]-r,c<0)l=n+1;else if(c>0)o=n-1;else{o=n;break}if(n=o,i[n]===r)return n/(a-1);let h=i[n],d=i[n+1]-h,p=(r-h)/d;return(n+p)/(a-1)}getTangent(e,t){let n=e-1e-4,a=e+1e-4;n<0&&(n=0),a>1&&(a=1);let r=this.getPoint(n),l=this.getPoint(a),o=t||(r.isVector2?new de:new U);return o.copy(l).sub(r).normalize(),o}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new U,n=[],a=[],r=[],l=new U,o=new dt;for(let p=0;p<=e;p++){let f=p/e;n[p]=this.getTangentAt(f,new U)}a[0]=new U,r[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(n[0].x),u=Math.abs(n[0].y),d=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),l.crossVectors(n[0],i).normalize(),a[0].crossVectors(n[0],l),r[0].crossVectors(n[0],a[0]);for(let p=1;p<=e;p++){if(a[p]=a[p-1].clone(),r[p]=r[p-1].clone(),l.crossVectors(n[p-1],n[p]),l.length()>Number.EPSILON){l.normalize();let f=Math.acos(ct(n[p-1].dot(n[p]),-1,1));a[p].applyMatrix4(o.makeRotationAxis(l,f))}r[p].crossVectors(n[p],a[p])}if(t===!0){let p=Math.acos(ct(a[0].dot(a[e]),-1,1));p/=e,n[0].dot(l.crossVectors(a[0],a[e]))>0&&(p=-p);for(let f=1;f<=e;f++)a[f].applyMatrix4(o.makeRotationAxis(n[f],p*f)),r[f].crossVectors(n[f],a[f])}return{tangents:n,normals:a,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ys=class extends wi{constructor(e=0,t=0,i=1,n=1,a=0,r=Math.PI*2,l=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=n,this.aStartAngle=a,this.aEndAngle=r,this.aClockwise=l,this.aRotation=o}getPoint(e,t=new de){let i=t,n=Math.PI*2,a=this.aEndAngle-this.aStartAngle,r=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=n;for(;a>n;)a-=n;a<Number.EPSILON&&(r?a=0:a=n),this.aClockwise===!0&&!r&&(a===n?a=-n:a=a-n);let l=this.aStartAngle+e*a,o=this.aX+this.xRadius*Math.cos(l),c=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=o-this.aX,p=c-this.aY;o=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return i.set(o,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},No=class extends Ys{constructor(e,t,i,n,a,r){super(e,t,i,i,n,a,r),this.isArcCurve=!0,this.type="ArcCurve"}};function Hh(){let s=0,e=0,t=0,i=0;function n(a,r,l,o){s=a,e=l,t=-3*a+3*r-2*l-o,i=2*a-2*r+l+o}return{initCatmullRom:function(a,r,l,o,c){n(r,l,c*(l-a),c*(o-r))},initNonuniformCatmullRom:function(a,r,l,o,c,h,u){let d=(r-a)/c-(l-a)/(c+h)+(l-r)/h,p=(l-r)/h-(o-r)/(h+u)+(o-l)/u;d*=h,p*=h,n(r,l,d,p)},calc:function(a){let r=a*a,l=r*a;return s+e*a+t*r+i*l}}}var ud=new U,dd=new U,Zc=new Hh,Jc=new Hh,Kc=new Hh,Uo=class extends wi{constructor(e=[],t=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=n}getPoint(e,t=new U){let i=t,n=this.points,a=n.length,r=(a-(this.closed?0:1))*e,l=Math.floor(r),o=r-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/a)+1)*a:o===0&&l===a-1&&(l=a-2,o=1);let c,h;this.closed||l>0?c=n[(l-1)%a]:(dd.subVectors(n[0],n[1]).add(n[0]),c=dd);let u=n[l%a],d=n[(l+1)%a];if(this.closed||l+2<a?h=n[(l+2)%a]:(ud.subVectors(n[a-1],n[a-2]).add(n[a-1]),h=ud),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,f=Math.pow(c.distanceToSquared(u),p),_=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p);_<1e-4&&(_=1),f<1e-4&&(f=_),m<1e-4&&(m=_),Zc.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,f,_,m),Jc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,f,_,m),Kc.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,f,_,m)}else this.curveType==="catmullrom"&&(Zc.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Jc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Kc.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(Zc.calc(o),Jc.calc(o),Kc.calc(o)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new U().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function fd(s,e,t,i,n){let a=(i-e)*.5,r=(n-t)*.5,l=s*s,o=s*l;return(2*t-2*i+a+r)*o+(-3*t+3*i-2*a-r)*l+a*s+t}function om(s,e){let t=1-s;return t*t*e}function lm(s,e){return 2*(1-s)*s*e}function cm(s,e){return s*s*e}function Sa(s,e,t,i){return om(s,e)+lm(s,t)+cm(s,i)}function hm(s,e){let t=1-s;return t*t*t*e}function um(s,e){let t=1-s;return 3*t*t*s*e}function dm(s,e){return 3*(1-s)*s*s*e}function fm(s,e){return s*s*s*e}function Ea(s,e,t,i,n){return hm(s,e)+um(s,t)+dm(s,i)+fm(s,n)}var qa=class extends wi{constructor(e=new de,t=new de,i=new de,n=new de){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new de){let i=t,n=this.v0,a=this.v1,r=this.v2,l=this.v3;return i.set(Ea(e,n.x,a.x,r.x,l.x),Ea(e,n.y,a.y,r.y,l.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Fo=class extends wi{constructor(e=new U,t=new U,i=new U,n=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new U){let i=t,n=this.v0,a=this.v1,r=this.v2,l=this.v3;return i.set(Ea(e,n.x,a.x,r.x,l.x),Ea(e,n.y,a.y,r.y,l.y),Ea(e,n.z,a.z,r.z,l.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Xa=class extends wi{constructor(e=new de,t=new de){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new de){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new de){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Oo=class extends wi{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ya=class extends wi{constructor(e=new de,t=new de,i=new de){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new de){let i=t,n=this.v0,a=this.v1,r=this.v2;return i.set(Sa(e,n.x,a.x,r.x),Sa(e,n.y,a.y,r.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Bo=class extends wi{constructor(e=new U,t=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new U){let i=t,n=this.v0,a=this.v1,r=this.v2;return i.set(Sa(e,n.x,a.x,r.x),Sa(e,n.y,a.y,r.y),Sa(e,n.z,a.z,r.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ja=class extends wi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new de){let i=t,n=this.points,a=(n.length-1)*e,r=Math.floor(a),l=a-r,o=n[r===0?r:r-1],c=n[r],h=n[r>n.length-2?n.length-1:r+1],u=n[r>n.length-3?n.length-1:r+2];return i.set(fd(l,o.x,c.x,h.x,u.x),fd(l,o.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new de().fromArray(n))}return this}},ah=Object.freeze({__proto__:null,ArcCurve:No,CatmullRomCurve3:Uo,CubicBezierCurve:qa,CubicBezierCurve3:Fo,EllipseCurve:Ys,LineCurve:Xa,LineCurve3:Oo,QuadraticBezierCurve:Ya,QuadraticBezierCurve3:Bo,SplineCurve:ja}),zo=class extends wi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ah[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),n=this.getCurveLengths(),a=0;for(;a<n.length;){if(n[a]>=i){let r=n[a]-i,l=this.curves[a],o=l.getLength(),c=o===0?0:1-r/o;return l.getPointAt(c,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,n=this.curves.length;i<n;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let n=0,a=this.curves;n<a.length;n++){let r=a[n],l=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,o=r.getPoints(l);for(let c=0;c<o.length;c++){let h=o[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(new ah[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},$a=class extends zo{constructor(e){super(),this.type="Path",this.currentPoint=new de,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Xa(this.currentPoint.clone(),new de(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,n){let a=new Ya(this.currentPoint.clone(),new de(e,t),new de(i,n));return this.curves.push(a),this.currentPoint.set(i,n),this}bezierCurveTo(e,t,i,n,a,r){let l=new qa(this.currentPoint.clone(),new de(e,t),new de(i,n),new de(a,r));return this.curves.push(l),this.currentPoint.set(a,r),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new ja(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,n,a,r){let l=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+l,t+o,i,n,a,r),this}absarc(e,t,i,n,a,r){return this.absellipse(e,t,i,i,n,a,r),this}ellipse(e,t,i,n,a,r,l,o){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,n,a,r,l,o),this}absellipse(e,t,i,n,a,r,l,o){let c=new Ys(e,t,i,n,a,r,l,o);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},js=class extends $a{constructor(e){super(e),this.uuid=Hn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,n=this.holes.length;i<n;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(new $a().fromJSON(n))}return this}};function pm(s,e,t=2){let i=e&&e.length,n=i?e[0]*t:s.length,a=df(s,0,n,t,!0),r=[];if(!a||a.next===a.prev)return r;let l,o,c;if(i&&(a=ym(s,e,a,t)),s.length>80*t){l=s[0],o=s[1];let h=l,u=o;for(let d=t;d<n;d+=t){let p=s[d],f=s[d+1];p<l&&(l=p),f<o&&(o=f),p>h&&(h=p),f>u&&(u=f)}c=Math.max(h-l,u-o),c=c!==0?32767/c:0}return Za(a,r,t,l,o,c,0),r}function df(s,e,t,i,n){let a;if(n===Pm(s,e,t,i)>0)for(let r=e;r<t;r+=i)a=pd(r/i|0,s[r],s[r+1],a);else for(let r=t-i;r>=e;r-=i)a=pd(r/i|0,s[r],s[r+1],a);return a&&$s(a,a.next)&&(Ka(a),a=a.next),a}function ss(s,e){if(!s)return s;e||(e=s);let t=s,i;do if(i=!1,!t.steiner&&($s(t,t.next)||Ut(t.prev,t,t.next)===0)){if(Ka(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Za(s,e,t,i,n,a,r){if(!s)return;!r&&a&&Em(s,i,n,a);let l=s;for(;s.prev!==s.next;){let o=s.prev,c=s.next;if(a?gm(s,i,n,a):mm(s)){e.push(o.i,s.i,c.i),Ka(s),s=c.next,l=c.next;continue}if(s=c,s===l){r?r===1?(s=xm(ss(s),e),Za(s,e,t,i,n,a,2)):r===2&&_m(s,e,t,i,n,a):Za(ss(s),e,t,i,n,a,1);break}}}function mm(s){let e=s.prev,t=s,i=s.next;if(Ut(e,t,i)>=0)return!1;let n=e.x,a=t.x,r=i.x,l=e.y,o=t.y,c=i.y,h=Math.min(n,a,r),u=Math.min(l,o,c),d=Math.max(n,a,r),p=Math.max(l,o,c),f=i.next;for(;f!==e;){if(f.x>=h&&f.x<=d&&f.y>=u&&f.y<=p&&Ma(n,l,a,o,r,c,f.x,f.y)&&Ut(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function gm(s,e,t,i){let n=s.prev,a=s,r=s.next;if(Ut(n,a,r)>=0)return!1;let l=n.x,o=a.x,c=r.x,h=n.y,u=a.y,d=r.y,p=Math.min(l,o,c),f=Math.min(h,u,d),_=Math.max(l,o,c),m=Math.max(h,u,d),g=rh(p,f,e,t,i),v=rh(_,m,e,t,i),E=s.prevZ,M=s.nextZ;for(;E&&E.z>=g&&M&&M.z<=v;){if(E.x>=p&&E.x<=_&&E.y>=f&&E.y<=m&&E!==n&&E!==r&&Ma(l,h,o,u,c,d,E.x,E.y)&&Ut(E.prev,E,E.next)>=0||(E=E.prevZ,M.x>=p&&M.x<=_&&M.y>=f&&M.y<=m&&M!==n&&M!==r&&Ma(l,h,o,u,c,d,M.x,M.y)&&Ut(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;E&&E.z>=g;){if(E.x>=p&&E.x<=_&&E.y>=f&&E.y<=m&&E!==n&&E!==r&&Ma(l,h,o,u,c,d,E.x,E.y)&&Ut(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;M&&M.z<=v;){if(M.x>=p&&M.x<=_&&M.y>=f&&M.y<=m&&M!==n&&M!==r&&Ma(l,h,o,u,c,d,M.x,M.y)&&Ut(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function xm(s,e){let t=s;do{let i=t.prev,n=t.next.next;!$s(i,n)&&pf(i,t,t.next,n)&&Ja(i,n)&&Ja(n,i)&&(e.push(i.i,t.i,n.i),Ka(t),Ka(t.next),t=s=n),t=t.next}while(t!==s);return ss(t)}function _m(s,e,t,i,n,a){let r=s;do{let l=r.next.next;for(;l!==r.prev;){if(r.i!==l.i&&Am(r,l)){let o=mf(r,l);r=ss(r,r.next),o=ss(o,o.next),Za(r,e,t,i,n,a,0),Za(o,e,t,i,n,a,0);return}l=l.next}r=r.next}while(r!==s)}function ym(s,e,t,i){let n=[];for(let a=0,r=e.length;a<r;a++){let l=e[a]*i,o=a<r-1?e[a+1]*i:s.length,c=df(s,l,o,i,!1);c===c.next&&(c.steiner=!0),n.push(Tm(c))}n.sort(vm);for(let a=0;a<n.length;a++)t=bm(n[a],t);return t}function vm(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let i=(s.next.y-s.y)/(s.next.x-s.x),n=(e.next.y-e.y)/(e.next.x-e.x);t=i-n}return t}function bm(s,e){let t=Mm(s,e);if(!t)return e;let i=mf(t,s);return ss(i,i.next),ss(t,t.next)}function Mm(s,e){let t=e,i=s.x,n=s.y,a=-1/0,r;if($s(s,t))return t;do{if($s(s,t.next))return t.next;if(n<=t.y&&n>=t.next.y&&t.next.y!==t.y){let u=t.x+(n-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>a&&(a=u,r=t.x<t.next.x?t:t.next,u===i))return r}t=t.next}while(t!==e);if(!r)return null;let l=r,o=r.x,c=r.y,h=1/0;t=r;do{if(i>=t.x&&t.x>=o&&i!==t.x&&ff(n<c?i:a,n,o,c,n<c?a:i,n,t.x,t.y)){let u=Math.abs(n-t.y)/(i-t.x);Ja(t,s)&&(u<h||u===h&&(t.x>r.x||t.x===r.x&&Sm(r,t)))&&(r=t,h=u)}t=t.next}while(t!==l);return r}function Sm(s,e){return Ut(s.prev,s,e.prev)<0&&Ut(e.next,s,s.next)<0}function Em(s,e,t,i){let n=s;do n.z===0&&(n.z=rh(n.x,n.y,e,t,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==s);n.prevZ.nextZ=null,n.prevZ=null,wm(n)}function wm(s){let e,t=1;do{let i=s,n;s=null;let a=null;for(e=0;i;){e++;let r=i,l=0;for(let c=0;c<t&&(l++,r=r.nextZ,!!r);c++);let o=t;for(;l>0||o>0&&r;)l!==0&&(o===0||!r||i.z<=r.z)?(n=i,i=i.nextZ,l--):(n=r,r=r.nextZ,o--),a?a.nextZ=n:s=n,n.prevZ=a,a=n;i=r}a.nextZ=null,t*=2}while(e>1);return s}function rh(s,e,t,i,n){return s=(s-t)*n|0,e=(e-i)*n|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function Tm(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function ff(s,e,t,i,n,a,r,l){return(n-r)*(e-l)>=(s-r)*(a-l)&&(s-r)*(i-l)>=(t-r)*(e-l)&&(t-r)*(a-l)>=(n-r)*(i-l)}function Ma(s,e,t,i,n,a,r,l){return!(s===r&&e===l)&&ff(s,e,t,i,n,a,r,l)}function Am(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!Cm(s,e)&&(Ja(s,e)&&Ja(e,s)&&Rm(s,e)&&(Ut(s.prev,s,e.prev)||Ut(s,e.prev,e))||$s(s,e)&&Ut(s.prev,s,s.next)>0&&Ut(e.prev,e,e.next)>0)}function Ut(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function $s(s,e){return s.x===e.x&&s.y===e.y}function pf(s,e,t,i){let n=lo(Ut(s,e,t)),a=lo(Ut(s,e,i)),r=lo(Ut(t,i,s)),l=lo(Ut(t,i,e));return!!(n!==a&&r!==l||n===0&&oo(s,t,e)||a===0&&oo(s,i,e)||r===0&&oo(t,s,i)||l===0&&oo(t,e,i))}function oo(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function lo(s){return s>0?1:s<0?-1:0}function Cm(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&pf(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Ja(s,e){return Ut(s.prev,s,s.next)<0?Ut(s,e,s.next)>=0&&Ut(s,s.prev,e)>=0:Ut(s,e,s.prev)<0||Ut(s,s.next,e)<0}function Rm(s,e){let t=s,i=!1,n=(s.x+e.x)/2,a=(s.y+e.y)/2;do t.y>a!=t.next.y>a&&t.next.y!==t.y&&n<(t.next.x-t.x)*(a-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==s);return i}function mf(s,e){let t=oh(s.i,s.x,s.y),i=oh(e.i,e.x,e.y),n=s.next,a=e.prev;return s.next=e,e.prev=s,t.next=n,n.prev=t,i.next=t,t.prev=i,a.next=i,i.prev=a,i}function pd(s,e,t,i){let n=oh(s,e,t);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function Ka(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function oh(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Pm(s,e,t,i){let n=0;for(let a=e,r=t-i;a<t;a+=i)n+=(s[r]-s[a])*(s[a+1]+s[r+1]),r=a;return n}var lh=class{static triangulate(e,t,i=2){return pm(e,t,i)}},es=class s{static area(e){let t=e.length,i=0;for(let n=t-1,a=0;a<t;n=a++)i+=e[n].x*e[a].y-e[a].x*e[n].y;return i*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let i=[],n=[],a=[];md(e),gd(i,e);let r=e.length;t.forEach(md);for(let o=0;o<t.length;o++)n.push(r),r+=t[o].length,gd(i,t[o]);let l=lh.triangulate(i,n);for(let o=0;o<l.length;o+=3)a.push(l.slice(o,o+3));return a}};function md(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function gd(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var Qa=class s extends wt{constructor(e=new js([new de(.5,.5),new de(-.5,.5),new de(-.5,-.5),new de(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,n=[],a=[];for(let l=0,o=e.length;l<o;l++){let c=e[l];r(c)}this.setAttribute("position",new gt(n,3)),this.setAttribute("uv",new gt(a,2)),this.computeVertexNormals();function r(l){let o=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:p-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Im,E,M=!1,C,T,x,w;if(g){E=g.getSpacedPoints(h),M=!0,d=!1;let oe=g.isCatmullRomCurve3?g.closed:!1;C=g.computeFrenetFrames(h,oe),T=new U,x=new U,w=new U}d||(m=0,p=0,f=0,_=0);let F=l.extractPoints(c),I=F.shape,z=F.holes;!es.isClockWise(I)&&(I=I.reverse());for(let oe=0,xe=z.length;oe<xe;oe++){let ue=z[oe];es.isClockWise(ue)&&(z[oe]=ue.reverse())}function H(oe){let ue=10000000000000001e-36,Pe=oe[0];for(let ye=1;ye<=oe.length;ye++){let Ye=ye%oe.length,Ne=oe[Ye],it=Ne.x-Pe.x,ot=Ne.y-Pe.y,xt=it*it+ot*ot,O=Math.max(Math.abs(Ne.x),Math.abs(Ne.y),Math.abs(Pe.x),Math.abs(Pe.y)),Dt=ue*O*O;if(xt<=Dt){oe.splice(Ye,1),ye--;continue}Pe=Ne}}H(I),z.forEach(H);let X=z.length,$=I;for(let oe=0;oe<X;oe++){let xe=z[oe];I=I.concat(xe)}function te(oe,xe,ue){return xe||Xe("ExtrudeGeometry: vec does not exist"),oe.clone().addScaledVector(xe,ue)}let G=I.length;function K(oe,xe,ue){let Pe,ye,Ye,Ne=oe.x-xe.x,it=oe.y-xe.y,ot=ue.x-oe.x,xt=ue.y-oe.y,O=Ne*Ne+it*it,Dt=Ne*xt-it*ot;if(Math.abs(Dt)>Number.EPSILON){let Ze=Math.sqrt(O),P=Math.sqrt(ot*ot+xt*xt),A=xe.x-it/Ze,D=xe.y+Ne/Ze,L=ue.x-xt/P,W=ue.y+ot/P,b=((L-A)*xt-(W-D)*ot)/(Ne*xt-it*ot);Pe=A+Ne*b-oe.x,ye=D+it*b-oe.y;let y=Pe*Pe+ye*ye;if(y<=2)return new de(Pe,ye);Ye=Math.sqrt(y/2)}else{let Ze=!1;Ne>Number.EPSILON?ot>Number.EPSILON&&(Ze=!0):Ne<-Number.EPSILON?ot<-Number.EPSILON&&(Ze=!0):Math.sign(it)===Math.sign(xt)&&(Ze=!0),Ze?(Pe=-it,ye=Ne,Ye=Math.sqrt(O)):(Pe=Ne,ye=it,Ye=Math.sqrt(O/2))}return new de(Pe/Ye,ye/Ye)}let ee=[];for(let oe=0,xe=$.length,ue=xe-1,Pe=oe+1;oe<xe;oe++,ue++,Pe++)ue===xe&&(ue=0),Pe===xe&&(Pe=0),ee[oe]=K($[oe],$[ue],$[Pe]);let re=[],_e,Re=ee.concat();for(let oe=0,xe=X;oe<xe;oe++){let ue=z[oe];_e=[];for(let Pe=0,ye=ue.length,Ye=ye-1,Ne=Pe+1;Pe<ye;Pe++,Ye++,Ne++)Ye===ye&&(Ye=0),Ne===ye&&(Ne=0),_e[Pe]=K(ue[Pe],ue[Ye],ue[Ne]);re.push(_e),Re=Re.concat(_e)}let et;if(m===0)et=es.triangulateShape($,z);else{let oe=[],xe=[];for(let ue=0;ue<m;ue++){let Pe=ue/m,ye=p*Math.cos(Pe*Math.PI/2),Ye=f*Math.sin(Pe*Math.PI/2)+_;for(let Ne=0,it=$.length;Ne<it;Ne++){let ot=te($[Ne],ee[Ne],Ye);ze(ot.x,ot.y,-ye),Pe===0&&oe.push(ot)}for(let Ne=0,it=X;Ne<it;Ne++){let ot=z[Ne];_e=re[Ne];let xt=[];for(let O=0,Dt=ot.length;O<Dt;O++){let Ze=te(ot[O],_e[O],Ye);ze(Ze.x,Ze.y,-ye),Pe===0&&xt.push(Ze)}Pe===0&&xe.push(xt)}}et=es.triangulateShape(oe,xe)}let Z=et.length,ge=f+_;for(let oe=0;oe<G;oe++){let xe=d?te(I[oe],Re[oe],ge):I[oe];M?(x.copy(C.normals[0]).multiplyScalar(xe.x),T.copy(C.binormals[0]).multiplyScalar(xe.y),w.copy(E[0]).add(x).add(T),ze(w.x,w.y,w.z)):ze(xe.x,xe.y,0)}for(let oe=1;oe<=h;oe++)for(let xe=0;xe<G;xe++){let ue=d?te(I[xe],Re[xe],ge):I[xe];M?(x.copy(C.normals[oe]).multiplyScalar(ue.x),T.copy(C.binormals[oe]).multiplyScalar(ue.y),w.copy(E[oe]).add(x).add(T),ze(w.x,w.y,w.z)):ze(ue.x,ue.y,u/h*oe)}for(let oe=m-1;oe>=0;oe--){let xe=oe/m,ue=p*Math.cos(xe*Math.PI/2),Pe=f*Math.sin(xe*Math.PI/2)+_;for(let ye=0,Ye=$.length;ye<Ye;ye++){let Ne=te($[ye],ee[ye],Pe);ze(Ne.x,Ne.y,u+ue)}for(let ye=0,Ye=z.length;ye<Ye;ye++){let Ne=z[ye];_e=re[ye];for(let it=0,ot=Ne.length;it<ot;it++){let xt=te(Ne[it],_e[it],Pe);M?ze(xt.x,xt.y+E[h-1].y,E[h-1].x+ue):ze(xt.x,xt.y,u+ue)}}}Le(),Ve();function Le(){let oe=n.length/3;if(d){let xe=0,ue=G*xe;for(let Pe=0;Pe<Z;Pe++){let ye=et[Pe];Mt(ye[2]+ue,ye[1]+ue,ye[0]+ue)}xe=h+m*2,ue=G*xe;for(let Pe=0;Pe<Z;Pe++){let ye=et[Pe];Mt(ye[0]+ue,ye[1]+ue,ye[2]+ue)}}else{for(let xe=0;xe<Z;xe++){let ue=et[xe];Mt(ue[2],ue[1],ue[0])}for(let xe=0;xe<Z;xe++){let ue=et[xe];Mt(ue[0]+G*h,ue[1]+G*h,ue[2]+G*h)}}i.addGroup(oe,n.length/3-oe,0)}function Ve(){let oe=n.length/3,xe=0;Se($,xe),xe+=$.length;for(let ue=0,Pe=z.length;ue<Pe;ue++){let ye=z[ue];Se(ye,xe),xe+=ye.length}i.addGroup(oe,n.length/3-oe,1)}function Se(oe,xe){let ue=oe.length;for(;--ue>=0;){let Pe=ue,ye=ue-1;ye<0&&(ye=oe.length-1);for(let Ye=0,Ne=h+m*2;Ye<Ne;Ye++){let it=G*Ye,ot=G*(Ye+1),xt=xe+Pe+it,O=xe+ye+it,Dt=xe+ye+ot,Ze=xe+Pe+ot;Ge(xt,O,Dt,Ze)}}}function ze(oe,xe,ue){o.push(oe),o.push(xe),o.push(ue)}function Mt(oe,xe,ue){Ke(oe),Ke(xe),Ke(ue);let Pe=n.length/3,ye=v.generateTopUV(i,n,Pe-3,Pe-2,Pe-1);ut(ye[0]),ut(ye[1]),ut(ye[2])}function Ge(oe,xe,ue,Pe){Ke(oe),Ke(xe),Ke(Pe),Ke(xe),Ke(ue),Ke(Pe);let ye=n.length/3,Ye=v.generateSideWallUV(i,n,ye-6,ye-3,ye-2,ye-1);ut(Ye[0]),ut(Ye[1]),ut(Ye[3]),ut(Ye[1]),ut(Ye[2]),ut(Ye[3])}function Ke(oe){n.push(o[oe*3+0]),n.push(o[oe*3+1]),n.push(o[oe*3+2])}function ut(oe){a.push(oe.x),a.push(oe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Lm(t,i,e)}static fromJSON(e,t){let i=[];for(let a=0,r=e.shapes.length;a<r;a++){let l=t[e.shapes[a]];i.push(l)}let n=e.options.extrudePath;return n!==void 0&&(e.options.extrudePath=new ah[n.type]().fromJSON(n)),new s(i,e.options)}},Im={generateTopUV:function(s,e,t,i,n){let a=e[t*3],r=e[t*3+1],l=e[i*3],o=e[i*3+1],c=e[n*3],h=e[n*3+1];return[new de(a,r),new de(l,o),new de(c,h)]},generateSideWallUV:function(s,e,t,i,n,a){let r=e[t*3],l=e[t*3+1],o=e[t*3+2],c=e[i*3],h=e[i*3+1],u=e[i*3+2],d=e[n*3],p=e[n*3+1],f=e[n*3+2],_=e[a*3],m=e[a*3+1],g=e[a*3+2];return Math.abs(l-h)<Math.abs(r-c)?[new de(r,1-o),new de(c,1-u),new de(d,1-f),new de(_,1-g)]:[new de(l,1-o),new de(h,1-u),new de(p,1-f),new de(m,1-g)]}};function Lm(s,e,t){if(t.shapes=[],Array.isArray(s))for(let i=0,n=s.length;i<n;i++){let a=s[i];t.shapes.push(a.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var er=class s extends Do{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,a,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}};var ki=class s extends wt{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};let a=e/2,r=t/2,l=Math.floor(i),o=Math.floor(n),c=l+1,h=o+1,u=e/l,d=t/o,p=[],f=[],_=[],m=[];for(let g=0;g<h;g++){let v=g*d-r;for(let E=0;E<c;E++){let M=E*u-a;f.push(M,-v,0),_.push(0,0,1),m.push(E/l),m.push(1-g/o)}}for(let g=0;g<o;g++)for(let v=0;v<l;v++){let E=v+c*g,M=v+c*(g+1),C=v+1+c*(g+1),T=v+1+c*g;p.push(E,M,T),p.push(M,C,T)}this.setIndex(p),this.setAttribute("position",new gt(f,3)),this.setAttribute("normal",new gt(_,3)),this.setAttribute("uv",new gt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},as=class s extends wt{constructor(e=.5,t=1,i=32,n=1,a=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:n,thetaStart:a,thetaLength:r},i=Math.max(3,i),n=Math.max(1,n);let l=[],o=[],c=[],h=[],u=e,d=(t-e)/n,p=new U,f=new de;for(let _=0;_<=n;_++){for(let m=0;m<=i;m++){let g=a+m/i*r;p.x=u*Math.cos(g),p.y=u*Math.sin(g),o.push(p.x,p.y,p.z),c.push(0,0,1),f.x=(p.x/t+1)/2,f.y=(p.y/t+1)/2,h.push(f.x,f.y)}u+=d}for(let _=0;_<n;_++){let m=_*(i+1);for(let g=0;g<i;g++){let v=g+m,E=v,M=v+i+1,C=v+i+2,T=v+1;l.push(E,M,T),l.push(M,C,T)}}this.setIndex(l),this.setAttribute("position",new gt(o,3)),this.setAttribute("normal",new gt(c,3)),this.setAttribute("uv",new gt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var vn=class s extends wt{constructor(e=1,t=32,i=16,n=0,a=Math.PI*2,r=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:n,phiLength:a,thetaStart:r,thetaLength:l},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let o=Math.min(r+l,Math.PI),c=0,h=[],u=new U,d=new U,p=[],f=[],_=[],m=[];for(let g=0;g<=i;g++){let v=[],E=g/i,M=r+E*l,C=e*Math.cos(M),T=Math.sqrt(e*e-C*C),x=0;g===0&&r===0?x=.5/t:g===i&&o===Math.PI&&(x=-.5/t);for(let w=0;w<=t;w++){let F=w/t,I=n+F*a;u.x=-T*Math.cos(I),u.y=C,u.z=T*Math.sin(I),f.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(F+x,1-E),v.push(c++)}h.push(v)}for(let g=0;g<i;g++)for(let v=0;v<t;v++){let E=h[g][v+1],M=h[g][v],C=h[g+1][v],T=h[g+1][v+1];(g!==0||r>0)&&p.push(E,M,T),(g!==i-1||o<Math.PI)&&p.push(M,C,T)}this.setIndex(p),this.setAttribute("position",new gt(f,3)),this.setAttribute("normal",new gt(_,3)),this.setAttribute("uv",new gt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function us(s){let e={};for(let t in s){e[t]={};for(let i in s[t]){let n=s[t][i];if(xd(n))n.isRenderTargetTexture?(je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone();else if(Array.isArray(n))if(xd(n[0])){let a=[];for(let r=0,l=n.length;r<l;r++)a[r]=n[r].clone();e[t][i]=a}else e[t][i]=n.slice();else e[t][i]=n}}return e}function li(s){let e={};for(let t=0;t<s.length;t++){let i=us(s[t]);for(let n in i)e[n]=i[n]}return e}function xd(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Dm(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Gh(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:pt.workingColorSpace}var gf={clone:us,merge:li},Nm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Um=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,sn=class extends Bi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Nm,this.fragmentShader=Um,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=us(e.uniforms),this.uniformsGroups=Dm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:"m4",value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let n=e.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=t[n.value]||null;break;case"c":this.uniforms[i].value=new Ie().setHex(n.value);break;case"v2":this.uniforms[i].value=new de().fromArray(n.value);break;case"v3":this.uniforms[i].value=new U().fromArray(n.value);break;case"v4":this.uniforms[i].value=new Et().fromArray(n.value);break;case"m3":this.uniforms[i].value=new tt().fromArray(n.value);break;case"m4":this.uniforms[i].value=new dt().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ko=class extends sn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Jt=class extends Bi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hl,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ei,this.combine=il,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ho=class extends Bi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$d,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Go=class extends Bi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Is(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function co(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Un=class{constructor(e,t,i,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,n=t[i],a=t[i-1];i:{e:{let r;t:{n:if(!(e<n)){for(let l=i+2;;){if(n===void 0){if(e<a)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===l)break;if(a=n,n=t[++i],e<n)break e}r=t.length;break t}if(!(e>=a)){let l=t[1];e<l&&(i=2,a=l);for(let o=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===o)break;if(n=a,a=t[--i-1],e>=a)break e}r=i,i=0;break t}break i}for(;i<r;){let l=i+r>>>1;e<t[l]?r=l:i=l+1}if(n=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,n)}return this.interpolate_(i,a,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,a=e*n;for(let r=0;r!==n;++r)t[r]=i[a+r];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Vo=class extends Un{constructor(e,t,i,n){super(e,t,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:th,endingEnd:th}}intervalChanged_(e,t,i){let n=this.parameterPositions,a=e-2,r=e+1,l=n[a],o=n[r];if(l===void 0)switch(this.getSettings_().endingStart){case ih:a=e,l=2*t-i;break;case nh:a=n.length-2,l=t+n[a]-n[a+1];break;default:a=e,l=i}if(o===void 0)switch(this.getSettings_().endingEnd){case ih:r=e,o=2*i-t;break;case nh:r=1,o=i+n[1]-n[0];break;default:r=e-1,o=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-l),this._weightNext=c/(o-i),this._offsetPrev=a*h,this._offsetNext=r*h}interpolate_(e,t,i,n){let a=this.resultBuffer,r=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,f=(i-t)/(n-t),_=f*f,m=_*f,g=-d*m+2*d*_-d*f,v=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*f+1,E=(-1-p)*m+(1.5+p)*_+.5*f,M=p*m-p*_;for(let C=0;C!==l;++C)a[C]=g*r[h+C]+v*r[c+C]+E*r[o+C]+M*r[u+C];return a}},Wo=class extends Un{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let a=this.resultBuffer,r=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,h=(i-t)/(n-t),u=1-h;for(let d=0;d!==l;++d)a[d]=r[c+d]*u+r[o+d]*h;return a}},qo=class extends Un{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e){return this.copySampleValue_(e-1)}},Xo=class extends Un{interpolate_(e,t,i,n){let a=this.resultBuffer,r=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,h=this.inTangents,u=this.outTangents;if(!h||!u){let f=(i-t)/(n-t),_=1-f;for(let m=0;m!==l;++m)a[m]=r[c+m]*_+r[o+m]*f;return a}let d=l*2,p=e-1;for(let f=0;f!==l;++f){let _=r[c+f],m=r[o+f],g=p*d+f*2,v=u[g],E=u[g+1],M=e*d+f*2,C=h[M],T=h[M+1],x=Om(i,t,v,C,n);a[f]=xf(x,_,E,T,m)}return a}};function xf(s,e,t,i,n){let a=1-s;return a*a*a*e+3*a*a*s*t+3*a*s*s*i+s*s*s*n}function Fm(s,e,t,i,n){let a=1-s;return 3*a*a*(t-e)+6*a*s*(i-t)+3*s*s*(n-i)}function Om(s,e,t,i,n){let a=(s-e)/(n-e);for(let r=0;r<8;r++){let l=xf(a,e,t,i,n)-s;if(Math.abs(l)<1e-10)break;let o=Fm(a,e,t,i,n);if(Math.abs(o)<1e-10)break;a=Math.max(0,Math.min(1,a-l/o))}return a}var Ti=class{constructor(e,t,i,n){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Is(t,this.TimeBufferType),this.values=Is(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Is(e.times,Array),values:Is(e.values,Array)};let n=e.getInterpolation();n!==e.DefaultInterpolation&&(i.interpolation=n),co(e.settings)&&(i.settings={inTangents:Is(e.settings.inTangents,Array),outTangents:Is(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new qo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Wo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Vo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Xo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case wa:t=this.InterpolantFactoryMethodDiscrete;break;case To:t=this.InterpolantFactoryMethodLinear;break;case po:t=this.InterpolantFactoryMethodSmooth;break;case eh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return je("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wa;case this.InterpolantFactoryMethodLinear:return To;case this.InterpolantFactoryMethodSmooth:return po;case this.InterpolantFactoryMethodBezier:return eh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]+=e;co(this.settings)&&(_d(this.settings.inTangents,e),_d(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]*=e;co(this.settings)&&(yd(this.settings.inTangents,e),yd(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,n=i.length,a=0,r=n-1;for(;a!==n&&i[a]<e;)++a;for(;r!==-1&&i[r]>t;)--r;if(++r,a!==0||r!==n){a>=r&&(r=Math.max(r,1),a=r-1);let l=this.getValueSize();this.times=i.slice(a,r),this.values=this.values.slice(a*l,r*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Xe("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,n=this.values,a=i.length;a===0&&(Xe("KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let l=0;l!==a;l++){let o=i[l];if(typeof o=="number"&&isNaN(o)){Xe("KeyframeTrack: Time is not a valid number.",this,l,o),e=!1;break}if(r!==null&&r>o){Xe("KeyframeTrack: Out of order keys.",this,l,o,r),e=!1;break}r=o}if(n!==void 0&&zp(n))for(let l=0,o=n.length;l!==o;++l){let c=n[l];if(isNaN(c)){Xe("KeyframeTrack: Value is not a valid number.",this,l,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===po,a=e.length-1,r=1;for(let l=1;l<a;++l){let o=!1,c=e[l],h=e[l+1];if(c!==h&&(l!==1||c!==e[0]))if(n)o=!0;else{let u=l*i,d=u-i,p=u+i;for(let f=0;f!==i;++f){let _=t[u+f];if(_!==t[d+f]||_!==t[p+f]){o=!0;break}}}if(o){if(l!==r){e[r]=e[l];let u=l*i,d=r*i;for(let p=0;p!==i;++p)t[d+p]=t[u+p]}++r}}if(a>0){e[r]=e[a];for(let l=a*i,o=r*i,c=0;c!==i;++c)t[o+c]=t[l+c];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,n=new i(this.name,e,t);return n.createInterpolant=this.createInterpolant,co(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function _d(s,e){for(let t=0,i=s.length;t!==i;t+=2)s[t]+=e}function yd(s,e){for(let t=0,i=s.length;t!==i;t+=2)s[t]*=e}Ti.prototype.ValueTypeName="";Ti.prototype.TimeBufferType=Float32Array;Ti.prototype.ValueBufferType=Float32Array;Ti.prototype.DefaultInterpolation=To;var Fn=class extends Ti{constructor(e,t,i){super(e,t,i)}};Fn.prototype.ValueTypeName="bool";Fn.prototype.ValueBufferType=Array;Fn.prototype.DefaultInterpolation=wa;Fn.prototype.InterpolantFactoryMethodLinear=void 0;Fn.prototype.InterpolantFactoryMethodSmooth=void 0;var Yo=class extends Ti{constructor(e,t,i,n){super(e,t,i,n)}};Yo.prototype.ValueTypeName="color";var jo=class extends Ti{constructor(e,t,i,n){super(e,t,i,n)}};jo.prototype.ValueTypeName="number";var $o=class extends Un{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let a=this.resultBuffer,r=this.sampleValues,l=this.valueSize,o=(i-t)/(n-t),c=e*l;for(let h=c+l;c!==h;c+=4)xi.slerpFlat(a,0,r,c-l,r,c,o);return a}},tr=class extends Ti{constructor(e,t,i,n){super(e,t,i,n)}InterpolantFactoryMethodLinear(e){return new $o(this.times,this.values,this.getValueSize(),e)}};tr.prototype.ValueTypeName="quaternion";tr.prototype.InterpolantFactoryMethodSmooth=void 0;var On=class extends Ti{constructor(e,t,i){super(e,t,i)}};On.prototype.ValueTypeName="string";On.prototype.ValueBufferType=Array;On.prototype.DefaultInterpolation=wa;On.prototype.InterpolantFactoryMethodLinear=void 0;On.prototype.InterpolantFactoryMethodSmooth=void 0;var Zo=class extends Ti{constructor(e,t,i,n){super(e,t,i,n)}};Zo.prototype.ValueTypeName="vector";var Jo=class{constructor(e,t,i){let n=this,a=!1,r=0,l=0,o,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){l++,a===!1&&n.onStart!==void 0&&n.onStart(h,r,l),a=!0},this.itemEnd=function(h){r++,n.onProgress!==void 0&&n.onProgress(h,r,l),r===l&&(a=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),o?o(h):h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],f=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},_f=new Jo,Ko=class{constructor(e){this.manager=e!==void 0?e:_f,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(n,a){i.load(e,n,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ko.DEFAULT_MATERIAL_NAME="__DEFAULT";var rs=class extends Ht{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ie(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},bn=class extends rs{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ie(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Qc=new dt,vd=new U,bd=new U,Zs=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.mapType=yi,this.map=null,this.mapPass=null,this.matrix=new dt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Dn,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new Et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;vd.setFromMatrixPosition(e.matrixWorld),t.position.copy(vd),bd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(bd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,n){Qc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Qc,e.coordinateSystem,e.reversedDepth);let a=this._frameExtents,r=n?n.z/a.x:1,l=n?n.w/a.y:1,o=n?n.x/a.x:0,c=n?n.y/a.y:0;e.coordinateSystem===Fs||e.reversedDepth?t.set(.5*r,0,0,.5*r+o,0,.5*l,0,.5*l+c,0,0,1,0,0,0,0,1):t.set(.5*r,0,0,.5*r+o,0,.5*l,0,.5*l+c,0,0,.5,.5,0,0,0,1),t.multiply(Qc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ho=new U,uo=new xi,ji=new U,ir=class extends Ht{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new dt,this.projectionMatrix=new dt,this.projectionMatrixInverse=new dt,this.coordinateSystem=Ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ho,uo,ji),ji.x===1&&ji.y===1&&ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ho,uo,ji.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let n=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(ho,uo,ji),ji.x===1&&ji.y===1&&ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ho,uo,ji.set(1,1,1)).invert(),n}clone(){return new this.constructor().copy(this)}},Ln=new U,Md=new de,Sd=new de,kt=class extends ir{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Pa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(go*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Pa*2*Math.atan(Math.tan(go*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ln.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ln.x,Ln.y).multiplyScalar(-e/Ln.z),Ln.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ln.x,Ln.y).multiplyScalar(-e/Ln.z)}getViewSize(e,t){return this.getViewBounds(e,Md,Sd),t.subVectors(Sd,Md)}setViewOffset(e,t,i,n,a,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(go*.5*this.fov)/this.zoom,i=2*t,n=this.aspect*i,a=-.5*n,r=this.view;if(this.view!==null&&this.view.enabled){let o=r.fullWidth,c=r.fullHeight;a+=r.offsetX*n/o,t-=r.offsetY*i/c,n*=r.width/o,i*=r.height/c}let l=this.filmOffset;l!==0&&(a+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+n,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ch=class extends Zs{constructor(){super(new kt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=Pa*2*e.angle*this.focus,n=this.mapSize.width/this.mapSize.height*this.aspect,a=e.distance||t.far;(i!==t.fov||n!==t.aspect||a!==t.far)&&(t.fov=i,t.aspect=n,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},nr=class extends rs{constructor(e,t,i=0,n=Math.PI/3,a=0,r=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.target=new Ht,this.distance=i,this.angle=n,this.penumbra=a,this.decay=r,this.map=null,this.shadow=new ch}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},hh=class extends Zs{constructor(){super(new kt(90,1,.5,500)),this.isPointLightShadow=!0}},sr=class extends rs{constructor(e,t,i=0,n=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new hh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ar=class extends ir{constructor(e=-1,t=1,i=1,n=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,a=i-e,r=i+e,l=n+t,o=n-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,l-=h*this.view.offsetY,o=l-h*this.view.height}this.projectionMatrix.makeOrthographic(a,r,l,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},uh=class extends Zs{constructor(){super(new ar(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Mn=class extends rs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.target=new Ht,this.shadow=new uh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ls=-90,Ds=1,Js=class extends Ht{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new kt(Ls,Ds,e,t);n.layers=this.layers,this.add(n);let a=new kt(Ls,Ds,e,t);a.layers=this.layers,this.add(a);let r=new kt(Ls,Ds,e,t);r.layers=this.layers,this.add(r);let l=new kt(Ls,Ds,e,t);l.layers=this.layers,this.add(l);let o=new kt(Ls,Ds,e,t);o.layers=this.layers,this.add(o);let c=new kt(Ls,Ds,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,n,a,r,l,o]=t;for(let c of t)this.remove(c);if(e===Ci)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===Fs)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,r,l,o,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,2,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,3,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,4,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},Qo=class extends kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Vh="\\[\\]\\.:\\/",Bm=new RegExp("["+Vh+"]","g"),Wh="[^"+Vh+"]",zm="[^"+Vh.replace("\\.","")+"]",km=/((?:WC+[\/:])*)/.source.replace("WC",Wh),Hm=/(WCOD+)?/.source.replace("WCOD",zm),Gm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wh),Vm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wh),Wm=new RegExp("^"+km+Hm+Gm+Vm+"$"),qm=["material","materials","bones","map"],fo=["__proto__","constructor","prototype"],dh=class{constructor(e,t,i){let n=i||It.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,n)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,a=i.length;n!==a;++n)i[n].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},It=class s{constructor(e,t,i){this.path=t,this.parsedPath=i||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,i):new s(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Bm,"")}static parseTrackName(e){let t=Wm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let a=i.nodeName.substring(n+1);qm.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(a){for(let r=0;r<a.length;r++){let l=a[r];if(l.name===t||l.uuid===t)return l;let o=i(l.children);if(o)return o}return null},n=i(e.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let n=0,a=i.length;n!==a;++n)e[t++]=i[n]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let n=0,a=i.length;n!==a;++n)i[n]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,a=i.length;n!==a;++n)i[n]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,a=i.length;n!==a;++n)i[n]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,n=t.propertyName,a=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){je("PropertyBinding: No target node found for track: "+this.path+".");return}if(fo.includes(i)||fo.includes(t.objectIndex)||fo.includes(n)||fo.includes(a)){Xe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Xe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Xe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Xe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Xe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Xe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let r=e[n];if(r===void 0){let c=t.nodeName;Xe("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(a!==void 0){if(n==="morphTargetInfluences"){if(!e.geometry){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}if(r[a]===void 0){Xe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}o=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=a}else r.fromArray!==void 0&&r.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(o=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=n;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};It.Composite=dh;It.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};It.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};It.prototype.GetterByBindingType=[It.prototype._getValue_direct,It.prototype._getValue_array,It.prototype._getValue_arrayElement,It.prototype._getValue_toArray];It.prototype.SetterByBindingTypeAndVersioning=[[It.prototype._setValue_direct,It.prototype._setValue_direct_setNeedsUpdate,It.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[It.prototype._setValue_array,It.prototype._setValue_array_setNeedsUpdate,It.prototype._setValue_array_setMatrixWorldNeedsUpdate],[It.prototype._setValue_arrayElement,It.prototype._setValue_arrayElement_setNeedsUpdate,It.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[It.prototype._setValue_fromArray,It.prototype._setValue_fromArray_setNeedsUpdate,It.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ey=new Float32Array(1);var Ed=new dt,rr=class{constructor(e,t,i=0,n=1/0){this.ray=new is(e,t),this.near=i,this.far=n,this.camera=null,this.layers=new zs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Xe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ed.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ed),this}intersectObject(e,t=!0,i=[]){return fh(e,this,i,t),i.sort(wd),i}intersectObjects(e,t=!0,i=[]){for(let n=0,a=e.length;n<a;n++)fh(e[n],this,i,t);return i.sort(wd),i}};function wd(s,e){return s.distance-e.distance}function fh(s,e,t,i){let n=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(n=!1),n===!0&&i===!0){let a=s.children;for(let r=0,l=a.length;r<l;r++)fh(a[r],e,t,!0)}}var Zh=class Zh{constructor(e,t,i,n){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,n){let a=this.elements;return a[0]=e,a[2]=t,a[1]=i,a[3]=n,this}};Zh.prototype.isMatrix2=!0;var ph=Zh;var or=class extends Nn{constructor(e=10,t=10,i=4473924,n=8947848){i=new Ie(i),n=new Ie(n);let a=t/2,r=e/t,l=e/2,o=[],c=[];for(let d=0,p=0,f=-l;d<=t;d++,f+=r){o.push(-l,0,f,l,0,f),o.push(f,0,-l,f,0,l);let _=d===a?i:n;_.toArray(c,p),p+=3,_.toArray(c,p),p+=3,_.toArray(c,p),p+=3,_.toArray(c,p),p+=3}let h=new wt;h.setAttribute("position",new gt(o,3)),h.setAttribute("color",new gt(c,3));let u=new Ri({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function qh(s,e,t,i){let n=Xm(i);switch(t){case Nh:return s*e;case ol:return s*e/n.components*n.byteLength;case ll:return s*e/n.components*n.byteLength;case kn:return s*e*2/n.components*n.byteLength;case cl:return s*e*2/n.components*n.byteLength;case Uh:return s*e*3/n.components*n.byteLength;case Vi:return s*e*4/n.components*n.byteLength;case hl:return s*e*4/n.components*n.byteLength;case ur:case dr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case fr:case pr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case dl:case pl:return Math.max(s,16)*Math.max(e,8)/4;case ul:case fl:return Math.max(s,8)*Math.max(e,8)/2;case ml:case gl:case _l:case yl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case xl:case mr:case vl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case bl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ml:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Sl:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case El:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case wl:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Tl:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Al:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Cl:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Rl:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Pl:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Il:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Ll:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Dl:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Nl:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Ul:case Fl:case Ol:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Bl:case zl:return Math.ceil(s/4)*Math.ceil(e/4)*8;case gr:case kl:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Xm(s){switch(s){case yi:case Ph:return{byteLength:1,components:1};case ea:case Ih:case Gi:return{byteLength:2,components:1};case al:case rl:return{byteLength:2,components:4};case Hi:case sl:case mi:return{byteLength:4,components:1};case Lh:case Dh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function kf(){let s=null,e=!1,t=null,i=null;function n(a,r){i=s.requestAnimationFrame(n),t(a,r)}return{start:function(){e!==!0&&t!==null&&s!==null&&(i=s.requestAnimationFrame(n),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){s=a}}}function Km(s){let e=new WeakMap;function t(o,c){let h=o.array,u=o.usage,d=h.byteLength,p=s.createBuffer();s.bindBuffer(c,p),s.bufferData(c,h,u),o.onUploadCallback();let f;if(h instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)f=s.HALF_FLOAT;else if(h instanceof Uint16Array)f=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=s.SHORT;else if(h instanceof Uint32Array)f=s.UNSIGNED_INT;else if(h instanceof Int32Array)f=s.INT;else if(h instanceof Int8Array)f=s.BYTE;else if(h instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,c,h){let u=c.array,d=c.updateRanges;if(s.bindBuffer(h,o),d.length===0)s.bufferSubData(h,0,u);else{d.sort(n);let p=0;for(let f=1;f<d.length;f++){let _=d[p],m=d[f];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++p,d[p]=m)}d.length=p+1;for(let f=0,_=d.length;f<_;f++){let m=d[f];s.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(o,c){return o.start-c.start}function a(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(s.deleteBuffer(c.buffer),e.delete(o))}function l(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=e.get(o);if(h===void 0)e.set(o,t(o,c));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,o,c),h.version=o.version}}return{get:a,remove:r,update:l}}var Qm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,e0=`#ifdef USE_ALPHAHASH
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
#endif`,t0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,i0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,n0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,s0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,a0=`#ifdef USE_AOMAP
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
#endif`,r0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,o0=`#ifdef USE_BATCHING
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
#endif`,l0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,c0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,h0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,u0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,d0=`#ifdef USE_IRIDESCENCE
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
#endif`,f0=`#ifdef USE_BUMPMAP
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
#endif`,p0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,m0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,g0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,x0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,y0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,v0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,b0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,M0=`#define PI 3.141592653589793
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
} // validated`,S0=`vec3 transformedNormal = objectNormal;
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
#endif`,E0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,w0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,T0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,A0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,C0="gl_FragColor = linearToOutputTexel( gl_FragColor );",R0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,P0=`#ifdef USE_ENVMAP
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
#endif`,I0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,L0=`#ifdef USE_ENVMAP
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
#endif`,D0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,N0=`#ifdef USE_ENVMAP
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
#endif`,U0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,F0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,O0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,B0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,z0=`#ifdef USE_GRADIENTMAP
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
}`,k0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,H0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,G0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,V0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,W0=`#ifdef USE_ANISOTROPY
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
#endif`,q0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,X0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Y0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,j0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$0=`PhysicalMaterial material;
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
#endif`,Z0=`uniform sampler2D dfgLUT;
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
}`,J0=`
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
#endif`,K0=`#if defined( RE_IndirectDiffuse )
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
#endif`,Q0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,eg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,tg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ig=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ng=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ag=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,og=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,lg=`#if defined( USE_POINTS_UV )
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
#endif`,cg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ug=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dg=`#if defined( USE_MORPHCOLORS )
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
#endif`,fg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pg=`#ifdef USE_MORPHTARGETS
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
#endif`,mg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,xg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_g=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,bg=`#ifdef USE_NORMALMAP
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
#endif`,Mg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Eg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Tg=`#ifdef OPAQUE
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
}`,Cg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Rg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Pg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ig=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Lg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Dg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ng=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ug=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Og=`float getShadowMask() {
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
#endif`,zg=`#ifdef USE_SKINNING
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
#endif`,kg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Hg=`#ifdef USE_SKINNING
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
#endif`,Gg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Vg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Wg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Xg=`#ifdef USE_TRANSMISSION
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
#endif`,Yg=`#ifdef USE_TRANSMISSION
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
#endif`,jg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Kg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Qg=`uniform sampler2D t2D;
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
}`,ex=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tx=`uniform float backgroundBlurriness;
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
}`,ix=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sx=`#include <common>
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
}`,ax=`#if DEPTH_PACKING == 3200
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
}`,rx=`#define DISTANCE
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
}`,ox=`#define DISTANCE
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
}`,lx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hx=`uniform float scale;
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
}`,ux=`uniform vec3 diffuse;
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
}`,dx=`#include <common>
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
}`,fx=`uniform vec3 diffuse;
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
}`,px=`#define LAMBERT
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
}`,mx=`#define LAMBERT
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
}`,gx=`#define MATCAP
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
}`,xx=`#define MATCAP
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
}`,_x=`#define NORMAL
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
}`,yx=`#define NORMAL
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
}`,vx=`#define PHONG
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
}`,bx=`#define PHONG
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
}`,Mx=`#define STANDARD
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
}`,Sx=`#define STANDARD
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
}`,Ex=`#define TOON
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
}`,wx=`#define TOON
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
}`,Tx=`uniform float size;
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
}`,Ax=`uniform vec3 diffuse;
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
}`,Cx=`#include <common>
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
}`,Rx=`uniform vec3 color;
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
}`,Px=`uniform float rotation;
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
}`,Ix=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:Qm,alphahash_pars_fragment:e0,alphamap_fragment:t0,alphamap_pars_fragment:i0,alphatest_fragment:n0,alphatest_pars_fragment:s0,aomap_fragment:a0,aomap_pars_fragment:r0,batching_pars_vertex:o0,batching_vertex:l0,begin_vertex:c0,beginnormal_vertex:h0,bsdfs:u0,iridescence_fragment:d0,bumpmap_pars_fragment:f0,clipping_planes_fragment:p0,clipping_planes_pars_fragment:m0,clipping_planes_pars_vertex:g0,clipping_planes_vertex:x0,color_fragment:_0,color_pars_fragment:y0,color_pars_vertex:v0,color_vertex:b0,common:M0,defaultnormal_vertex:S0,displacementmap_pars_vertex:E0,displacementmap_vertex:w0,emissivemap_fragment:T0,emissivemap_pars_fragment:A0,colorspace_fragment:C0,colorspace_pars_fragment:R0,envmap_fragment:P0,envmap_common_pars_fragment:I0,envmap_pars_fragment:L0,envmap_pars_vertex:D0,envmap_physical_pars_fragment:W0,envmap_vertex:N0,fog_vertex:U0,fog_pars_vertex:F0,fog_fragment:O0,fog_pars_fragment:B0,gradientmap_pars_fragment:z0,lightmap_pars_fragment:k0,lights_lambert_fragment:H0,lights_lambert_pars_fragment:G0,lights_pars_begin:V0,lights_toon_fragment:q0,lights_toon_pars_fragment:X0,lights_phong_fragment:Y0,lights_phong_pars_fragment:j0,lights_physical_fragment:$0,lights_physical_pars_fragment:Z0,lights_fragment_begin:J0,lights_fragment_maps:K0,lights_fragment_end:Q0,lightprobes_pars_fragment:eg,logdepthbuf_fragment:tg,logdepthbuf_pars_fragment:ig,logdepthbuf_pars_vertex:ng,logdepthbuf_vertex:sg,map_fragment:ag,map_pars_fragment:rg,map_particle_fragment:og,map_particle_pars_fragment:lg,metalnessmap_fragment:cg,metalnessmap_pars_fragment:hg,morphinstance_vertex:ug,morphcolor_vertex:dg,morphnormal_vertex:fg,morphtarget_pars_vertex:pg,morphtarget_vertex:mg,normal_fragment_begin:gg,normal_fragment_maps:xg,normal_pars_fragment:_g,normal_pars_vertex:yg,normal_vertex:vg,normalmap_pars_fragment:bg,clearcoat_normal_fragment_begin:Mg,clearcoat_normal_fragment_maps:Sg,clearcoat_pars_fragment:Eg,iridescence_pars_fragment:wg,opaque_fragment:Tg,packing:Ag,premultiplied_alpha_fragment:Cg,project_vertex:Rg,dithering_fragment:Pg,dithering_pars_fragment:Ig,roughnessmap_fragment:Lg,roughnessmap_pars_fragment:Dg,shadowmap_pars_fragment:Ng,shadowmap_pars_vertex:Ug,shadowmap_vertex:Fg,shadowmask_pars_fragment:Og,skinbase_vertex:Bg,skinning_pars_vertex:zg,skinning_vertex:kg,skinnormal_vertex:Hg,specularmap_fragment:Gg,specularmap_pars_fragment:Vg,tonemapping_fragment:Wg,tonemapping_pars_fragment:qg,transmission_fragment:Xg,transmission_pars_fragment:Yg,uv_pars_fragment:jg,uv_pars_vertex:$g,uv_vertex:Zg,worldpos_vertex:Jg,background_vert:Kg,background_frag:Qg,backgroundCube_vert:ex,backgroundCube_frag:tx,cube_vert:ix,cube_frag:nx,depth_vert:sx,depth_frag:ax,distance_vert:rx,distance_frag:ox,equirect_vert:lx,equirect_frag:cx,linedashed_vert:hx,linedashed_frag:ux,meshbasic_vert:dx,meshbasic_frag:fx,meshlambert_vert:px,meshlambert_frag:mx,meshmatcap_vert:gx,meshmatcap_frag:xx,meshnormal_vert:_x,meshnormal_frag:yx,meshphong_vert:vx,meshphong_frag:bx,meshphysical_vert:Mx,meshphysical_frag:Sx,meshtoon_vert:Ex,meshtoon_frag:wx,points_vert:Tx,points_frag:Ax,shadow_vert:Cx,shadow_frag:Rx,sprite_vert:Px,sprite_frag:Ix},yr=class extends Si{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new za(n),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new tn(5,5,5),a=new sn({name:"CubemapFromEquirect",uniforms:us(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ei,blending:os});a.uniforms.tEquirect.value=t;let r=new He(n,a),l=t.minFilter;return t.minFilter===cs&&(t.minFilter=fi),new Js(1,10,this).update(e,r),t.minFilter=l,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,i=!0,n=!0){let a=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,i,n);e.setRenderTarget(a)}},Xl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Js(1,10,null),this._boxMesh=new He(new tn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Sn||e.mapping===zn?(this._cubemapMaterial===null&&(this._cubemapMaterial=vf(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=yf(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let n=this._boxMesh,a=this._cubeCamera;n.material=i,a.renderTarget=e,a.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),a.update(this._renderer,n),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Yl(s,e,t){return new yr(s,{minFilter:cs,generateMipmaps:e,type:Gi,colorSpace:Ta,depthBuffer:t})}function na(s,e,t){return new sn({name:s,uniforms:e,vertexShader:rt.cube_vert,fragmentShader:t,side:ei,blending:os,depthTest:!1,depthWrite:!1})}function yf(s){return na(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function vf(s){return na(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Lx=256,bf=256,Dx=512,Qh=class{constructor(e){this._cubeMapGenerator=new Xl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let n=t*9-1,a=(n<0?Math.max(n+1,0):Math.pow(2,n))/64,r=Math.min(Math.max(Gl(6/a),16),Lx),l=Math.min(2*r,bf),o=2/l,c=2/r,h=Math.max(Math.sqrt(Math.max(a*a-c*c/3-o*o/6,0)),.25*c);i!==null&&i.width!==r&&(i.dispose(),i=null),i===null&&(i=Yl(r,!1,!1),i.texture.minFilter=fi);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Nx());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/l),d.sourceSize.value=l,d.radius.value=r>16?Math.ceil(4*h/o):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===Sn||e.mapping===zn?t[0].width||t[0].image.width:t.width/8,a=Math.min(Math.max(Gl(n),bf),Dx);return this._sourceTarget!==null&&this._sourceTarget.width!==a&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Yl(a,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Nx(){return na("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ae={common:{diffuse:{value:new Ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ie(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new Ie(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},ln={basic:{uniforms:li([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:li([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Ie(0)},envMapIntensity:{value:1}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:li([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Ie(0)},specular:{value:new Ie(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:li([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new Ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:li([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new Ie(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:li([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:li([Ae.points,Ae.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:li([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:li([Ae.common,Ae.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:li([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:li([Ae.sprite,Ae.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distance:{uniforms:li([Ae.common,Ae.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distance_vert,fragmentShader:rt.distance_frag},shadow:{uniforms:li([Ae.lights,Ae.fog,{color:{value:new Ie(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};ln.physical={uniforms:li([ln.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new tt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new Ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new Ie(0)},specularColor:{value:new Ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};var Wl={r:0,b:0,g:0},Ux=new dt,Hf=new tt;Hf.set(-1,0,0,0,1,0,0,0,1);function Fx(s,e,t,i,n,a){let r=new Ie(0),l=n===!0?0:1,o,c,h=null,u=0,d=null,p=new WeakMap,f=null;function _(C){let T=C.isScene===!0?C.background:null;if(T&&T.isTexture){let x=T.mapping;(x===Sn||x===zn||x===cr||x===hr)&&C.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=m(C):T=e.get(T)}return T}function m(C){let T=C.background,x=p.get(C);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},p.set(C,x));let w=C.backgroundBlurriness;if(x.texture!==T||x.version!==T.pmremVersion||x.blurriness!==w){let F=T.image;if(!(F&&(T.isCubeTexture===!0?F.length===6&&F.includes(void 0)===!1:F.height>0)))return null;f===null&&(f=new Qh(s)),x.renderTarget=f.fromTexture(T,w,x.renderTarget),x.texture!==T&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),T.addEventListener("dispose",x.onTextureDispose),x.texture=T),x.version=T.pmremVersion,x.blurriness=w}return x.renderTarget.texture}function g(C){let T=!1,x=_(C);x===null?E(r,l):x&&x.isColor&&(E(x,1),T=!0);let w=s.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(s.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(C,T){let x=_(T);x&&x.isCubeTexture?(c===void 0&&(c=new He(new tn(1,1,1),new sn({name:"BackgroundCubeMaterial",uniforms:us(ln.backgroundCube.uniforms),vertexShader:ln.backgroundCube.vertexShader,fragmentShader:ln.backgroundCube.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,F,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ux.makeRotationFromEuler(T.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Hf),c.material.toneMapped=pt.getTransfer(x.colorSpace)!==bt,(h!==x||u!==x.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,d=s.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(o===void 0&&(o=new He(new ki(2,2),new sn({name:"BackgroundMaterial",uniforms:us(ln.background.uniforms),vertexShader:ln.background.vertexShader,fragmentShader:ln.background.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(o)),o.material.uniforms.t2D.value=x,o.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,o.material.toneMapped=pt.getTransfer(x.colorSpace)!==bt,x.matrixAutoUpdate===!0&&x.updateMatrix(),o.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||d!==s.toneMapping)&&(o.material.needsUpdate=!0,h=x,u=x.version,d=s.toneMapping),o.layers.enableAll(),C.unshift(o,o.geometry,o.material,0,0,null))}function E(C,T){C.getRGB(Wl,Gh(s)),t.buffers.color.setClear(Wl.r,Wl.g,Wl.b,T,a)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),p=new WeakMap,f!==null&&(f.dispose(),f=null)}return{getClearColor:function(){return r},setClearColor:function(C,T=1){r.set(C),l=T,E(r,l)},getClearAlpha:function(){return l},setClearAlpha:function(C){l=C,E(r,l)},render:g,addToRenderList:v,dispose:M}}function Ox(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=d(null),a=n,r=!1;function l(z,q,H,X,$){let te=!1,G=u(z,X,H,q);a!==G&&(a=G,c(a.object)),te=p(z,X,H,$),te&&f(z,X,H,$),$!==null&&e.update($,s.ELEMENT_ARRAY_BUFFER),(te||r)&&(r=!1,M(z,q,H,X),$!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function o(){return s.createVertexArray()}function c(z){return s.bindVertexArray(z)}function h(z){return s.deleteVertexArray(z)}function u(z,q,H,X){let $=X.wireframe===!0,te=i[q.id];te===void 0&&(te={},i[q.id]=te);let G=z.isInstancedMesh===!0?z.id:0,K=te[G];K===void 0&&(K={},te[G]=K);let ee=K[H.id];ee===void 0&&(ee={},K[H.id]=ee);let re=ee[$];return re===void 0&&(re=d(o()),ee[$]=re),re}function d(z){let q=[],H=[],X=[];for(let $=0;$<t;$++)q[$]=0,H[$]=0,X[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:q,enabledAttributes:H,attributeDivisors:X,object:z,attributes:{},index:null}}function p(z,q,H,X){let $=a.attributes,te=q.attributes,G=0,K=H.getAttributes();for(let ee in K)if(K[ee].location>=0){let _e=$[ee],Re=te[ee];if(Re===void 0&&(ee==="instanceMatrix"&&z.instanceMatrix&&(Re=z.instanceMatrix),ee==="instanceColor"&&z.instanceColor&&(Re=z.instanceColor)),_e===void 0||_e.attribute!==Re||Re&&_e.data!==Re.data)return!0;G++}return a.attributesNum!==G||a.index!==X}function f(z,q,H,X){let $={},te=q.attributes,G=0,K=H.getAttributes();for(let ee in K)if(K[ee].location>=0){let _e=te[ee];_e===void 0&&(ee==="instanceMatrix"&&z.instanceMatrix&&(_e=z.instanceMatrix),ee==="instanceColor"&&z.instanceColor&&(_e=z.instanceColor));let Re={};Re.attribute=_e,_e&&_e.data&&(Re.data=_e.data),$[ee]=Re,G++}a.attributes=$,a.attributesNum=G,a.index=X}function _(){let z=a.newAttributes;for(let q=0,H=z.length;q<H;q++)z[q]=0}function m(z){g(z,0)}function g(z,q){let H=a.newAttributes,X=a.enabledAttributes,$=a.attributeDivisors;H[z]=1,X[z]===0&&(s.enableVertexAttribArray(z),X[z]=1),$[z]!==q&&(s.vertexAttribDivisor(z,q),$[z]=q)}function v(){let z=a.newAttributes,q=a.enabledAttributes;for(let H=0,X=q.length;H<X;H++)q[H]!==z[H]&&(s.disableVertexAttribArray(H),q[H]=0)}function E(z,q,H,X,$,te,G){G===!0?s.vertexAttribIPointer(z,q,H,$,te):s.vertexAttribPointer(z,q,H,X,$,te)}function M(z,q,H,X){_();let $=X.attributes,te=H.getAttributes(),G=q.defaultAttributeValues;for(let K in te){let ee=te[K];if(ee.location>=0){let re=$[K];if(re===void 0&&(K==="instanceMatrix"&&z.instanceMatrix&&(re=z.instanceMatrix),K==="instanceColor"&&z.instanceColor&&(re=z.instanceColor)),re!==void 0){let _e=re.normalized,Re=re.itemSize,et=e.get(re);if(et===void 0)continue;let Z=et.buffer,ge=et.type,Le=et.bytesPerElement,Ve=ge===s.INT||ge===s.UNSIGNED_INT||re.gpuType===sl;if(re.isInterleavedBufferAttribute){let Se=re.data,ze=Se.isInterleavedBuffer===!0?Se.stride:Se.itemSize,Mt=re.offset;if(Se.isInstancedInterleavedBuffer||Se.isInstancedBufferAttribute){for(let Ge=0;Ge<ee.locationSize;Ge++)g(ee.location+Ge,Se.meshPerAttribute);z.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let Ge=0;Ge<ee.locationSize;Ge++)m(ee.location+Ge);s.bindBuffer(s.ARRAY_BUFFER,Z);for(let Ge=0;Ge<ee.locationSize;Ge++)E(ee.location+Ge,Re/ee.locationSize,ge,_e,ze*Le,(Mt+Re/ee.locationSize*Ge)*Le,Ve)}else{if(re.isInstancedBufferAttribute){for(let Se=0;Se<ee.locationSize;Se++)g(ee.location+Se,re.meshPerAttribute);z.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let Se=0;Se<ee.locationSize;Se++)m(ee.location+Se);s.bindBuffer(s.ARRAY_BUFFER,Z);for(let Se=0;Se<ee.locationSize;Se++)E(ee.location+Se,Re/ee.locationSize,ge,_e,Re*Le,Re/ee.locationSize*Se*Le,Ve)}}else if(G!==void 0){let _e=G[K];if(_e!==void 0)switch(_e.length){case 2:s.vertexAttrib2fv(ee.location,_e);break;case 3:s.vertexAttrib3fv(ee.location,_e);break;case 4:s.vertexAttrib4fv(ee.location,_e);break;default:s.vertexAttrib1fv(ee.location,_e)}}}}v()}function C(){F();for(let z in i){let q=i[z];for(let H in q){let X=q[H];for(let $ in X){let te=X[$];for(let G in te)h(te[G].object),delete te[G];delete X[$]}}delete i[z]}}function T(z){if(i[z.id]===void 0)return;let q=i[z.id];for(let H in q){let X=q[H];for(let $ in X){let te=X[$];for(let G in te)h(te[G].object),delete te[G];delete X[$]}}delete i[z.id]}function x(z){for(let q in i){let H=i[q];for(let X in H){let $=H[X];if($[z.id]===void 0)continue;let te=$[z.id];for(let G in te)h(te[G].object),delete te[G];delete $[z.id]}}}function w(z){for(let q in i){let H=i[q],X=z.isInstancedMesh===!0?z.id:0,$=H[X];if($!==void 0){for(let te in $){let G=$[te];for(let K in G)h(G[K].object),delete G[K];delete $[te]}delete H[X],Object.keys(H).length===0&&delete i[q]}}}function F(){I(),r=!0,a!==n&&(a=n,c(a.object))}function I(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:l,reset:F,resetDefaultState:I,dispose:C,releaseStatesOfGeometry:T,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function Bx(s,e,t){let i;function n(o){i=o}function a(o,c){s.drawArrays(i,o,c),t.update(c,i,1)}function r(o,c,h){h!==0&&(s.drawArraysInstanced(i,o,c,h),t.update(c,i,h))}function l(o,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,o,0,c,0,h);let d=0;for(let p=0;p<h;p++)d+=c[p];t.update(d,i,1)}this.setMode=n,this.render=a,this.renderInstances=r,this.renderMultiDraw=l}function zx(s,e,t,i){let n;function a(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");n=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(x){return!(x!==Vi&&i.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(x){let w=x===Gi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==yi&&x!==mi&&!w&&i.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function o(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=o(c);h!==c&&(je("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),f=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),E=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),C=s.getParameter(s.MAX_SAMPLES),T=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:o,textureFormatReadable:r,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:f,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:E,maxFragmentUniforms:M,maxSamples:C,samples:T}}function kx(s){let e=this,t=null,i=0,n=!1,a=!1,r=new Oi,l=new tt,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||i!==0||n;return n=d,i=u.length,p},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,p){let f=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,g=s.get(u);if(!n||f===null||f.length===0||a&&!m)a?h(null):c();else{let v=a?0:i,E=v*4,M=g.clippingState||null;o.value=M,M=h(f,d,E,p);for(let C=0;C!==E;++C)M[C]=t[C];g.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){o.value!==t&&(o.value=t,o.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,p,f){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=o.value,f!==!0||m===null){let g=p+_*4,v=d.matrixWorldInverse;l.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let E=0,M=p;E!==_;++E,M+=4)r.copy(u[E]).applyMatrix4(v,l),r.normal.toArray(m,M),m[M+3]=r.constant}o.value=m,o.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}var Mf=256,Hx=3,Gx=20,Gf=256,Vf=16,Vx=3,Wx=new U,qx=new Ie,jl=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Xl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,n=100,a={}){let{size:r=256,position:l=Wx}=a,o=this._renderer;this._setSize(r);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=o.autoClear,d=o.autoClearColor,p=o.autoClearDepth,f=o.autoClearStencil,_=e.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,_===null&&(e.background=o.getClearColor(qx));let m=new Js(i,n,h);return m.position.copy(l),m.update(o,e),o.autoClear=u,o.autoClearColor=d,o.autoClearDepth=p,o.autoClearStencil=f,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Mf,Gl(e))}_fromTexture(e,t){e.mapping===Sn||e.mapping===zn?this._setSize(e.image.length===0?Mf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Yl(e,!1,!1),i=Math.log2(e)-Hx;for(let n=0;n<=i;n++)t.texture.mipmaps.push({width:e>>n,height:e>>n});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Yl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Xx(),this._integrationMaterial=Yx());let t=this._cubeSize,i=e.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/Vf);for(let r=0;r<=i;r++){let l=s.lodToRoughness(r,i);if(r>i-Vx)a.roughness.value=l,this._cubeMapGenerator.render(e,r,this._integrationMaterial);else{let o=l>0?Math.log2(t)+.5*Math.log2(6/(Gf*Math.pow(l,4)))+.5:0;n.roughness.value=l,n.lodBias.value=o,this._cubeMapGenerator.render(e,r,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=jx());let i=this._blurMaterial,n=i.uniforms,a=this._sourceTarget;n.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,n.envMap.value=a.texture,this._cubeMapGenerator.render(e,0,i),n.envMap.value=e.texture,this._cubeMapGenerator.render(a,0,i)}};function Xx(){return na("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Gf}u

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
	`)}function Yx(){return na("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Vf}},`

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
	`)}function jx(){return na("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Gx}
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
	`)}function $x(s){let e=new WeakMap,t=new WeakMap,i=null;function n(d,p=!1){return d==null?null:p?r(d):a(d)}function a(d){if(d&&d.isTexture){let p=d.mapping;if(p===cr||p===hr)if(e.has(d)){let f=e.get(d).texture;return l(f,d.mapping)}else{let f=d.image;if(f&&f.height>0){let _=new yr(f.height);return _.fromEquirectangularTexture(s,d),e.set(d,_),d.addEventListener("dispose",c),l(_.texture,d.mapping)}else return null}}return d}function r(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,f=p===cr||p===hr,_=p===Sn||p===zn;if(f||_){let m=t.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new jl(s)),m=f?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let v=d.image;return f&&v&&v.height>0||_&&v&&o(v)?(i===null&&(i=new jl(s)),m=f?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function l(d,p){return p===cr?d.mapping=Sn:p===hr&&(d.mapping=zn),d}function o(d){let p=0,f=6;for(let _=0;_<f;_++)d[_]!==void 0&&p++;return p===f}function c(d){let p=d.target;p.removeEventListener("dispose",c);let f=e.get(p);f!==void 0&&(e.delete(p),f.dispose())}function h(d){let p=d.target;p.removeEventListener("dispose",h);let f=t.get(p);f!==void 0&&(t.delete(p),f.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:u}}function Zx(s){let e={};function t(i){if(e[i]!==void 0)return e[i];let n=s.getExtension(i);return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let n=t(i);return n===null&&Zi("WebGLRenderer: "+i+" extension not supported."),n}}}function Jx(s,e,t,i){let n={},a=new WeakMap,r=new FinalizationRegistry(f=>delete n[f]);function l(f){o(f.target)}function o(f){f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",l),delete n[f.id],r.unregister(f);let _=a.get(f);_&&(e.remove(_),a.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function c(f,_){return n[_.id]!==void 0||(_.addEventListener("dispose",l),n[_.id]=new WeakRef(_),r.register(_,_.id,_),t.memory.geometries++),_}function h(f){let _=f.attributes;for(let m in _)e.update(_[m],s.ARRAY_BUFFER)}function u(f){let _=f.index,m=f.attributes.position,g=0;if(m===void 0)return;let v=_!==null?_.count:m.count-1,E=m.count>=65535?Gs:Hs,M=new E(Math.ceil(v/3)*6,1),C=M.array;if(_!==null){let x=_.array;g=_.version;for(let w=0,F=0;w<v;w+=3){let I=x[w+0],z=x[w+1],q=x[w+2];C[F++]=I,C[F++]=z,C[F++]=z,C[F++]=q,C[F++]=q,C[F++]=I}}else{g=m.version;for(let x=0,w=0;x<v;x+=3){let F=x+0,I=x+1,z=x+2;C[w++]=F,C[w++]=I,C[w++]=I,C[w++]=z,C[w++]=z,C[w++]=F}}M.version=g;let T=a.get(f);T&&e.remove(T),a.set(f,M)}function d(f){let _=a.get(f);if(_){let m=f.index;m!==null&&_.version<m.version&&u(f)}else u(f);return a.get(f)}function p(){for(let f in n){let _=n[f].deref();_!==void 0&&o(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:p}}function Kx(s,e,t){let i;function n(u){i=u}let a,r;function l(u){a=u.type,r=u.bytesPerElement}function o(u,d){s.drawElements(i,d,a,u*r),t.update(d,i,1)}function c(u,d,p){p!==0&&(s.drawElementsInstanced(i,d,a,u*r,p),t.update(d,i,p))}function h(u,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,a,u,0,p);let _=0;for(let m=0;m<p;m++)_+=d[m];t.update(_,i,1)}this.setMode=n,this.setIndex=l,this.render=o,this.renderInstances=c,this.renderMultiDraw=h}function Qx(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,l){switch(t.calls++,r){case s.TRIANGLES:t.triangles+=l*(a/3);break;case s.LINES:t.lines+=l*(a/2);break;case s.LINE_STRIP:t.lines+=l*(a-1);break;case s.LINE_LOOP:t.lines+=l*a;break;case s.POINTS:t.points+=l*a;break;default:Xe("WebGLInfo: Unknown draw mode:",r);break}}function n(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:n,update:i}}function e1(s,e,t){let i=new WeakMap,n=new Et;function a(r,l,o){let c=r.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(l);if(d===void 0||d.count!==u){let F=function(){x.dispose(),i.delete(l),l.removeEventListener("dispose",F)};d!==void 0&&d.texture.dispose();let p=l.morphAttributes.position!==void 0,f=l.morphAttributes.normal!==void 0,_=l.morphAttributes.color!==void 0,m=l.morphAttributes.position||[],g=l.morphAttributes.normal||[],v=l.morphAttributes.color||[],E=0;p===!0&&(E=1),f===!0&&(E=2),_===!0&&(E=3);let M=l.attributes.position.count*E,C=1;M>e.maxTextureSize&&(C=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let T=new Float32Array(M*C*4*u),x=new Ia(T,M,C,u);x.type=mi,x.needsUpdate=!0;let w=E*4;for(let I=0;I<u;I++){let z=m[I],q=g[I],H=v[I],X=M*C*4*I;for(let $=0;$<z.count;$++){let te=$*w;p===!0&&(n.fromBufferAttribute(z,$),T[X+te+0]=n.x,T[X+te+1]=n.y,T[X+te+2]=n.z,T[X+te+3]=0),f===!0&&(n.fromBufferAttribute(q,$),T[X+te+4]=n.x,T[X+te+5]=n.y,T[X+te+6]=n.z,T[X+te+7]=0),_===!0&&(n.fromBufferAttribute(H,$),T[X+te+8]=n.x,T[X+te+9]=n.y,T[X+te+10]=n.z,T[X+te+11]=H.itemSize===4?n.w:1)}}d={count:u,texture:x,size:new de(M,C)},i.set(l,d),l.addEventListener("dispose",F)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)o.getUniforms().setValue(s,"morphTexture",r.morphTexture,t);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];let f=l.morphTargetsRelative?1:1-p;o.getUniforms().setValue(s,"morphTargetBaseInfluence",f),o.getUniforms().setValue(s,"morphTargetInfluences",c)}o.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),o.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:a}}function t1(s,e,t,i,n){let a=new WeakMap;function r(c){let h=n.render.frame,u=c.geometry,d=e.get(c,u);if(a.get(d)!==h&&(e.update(d),a.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),a.get(c)!==h&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),a.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;a.get(p)!==h&&(p.update(),a.set(p,h))}return d}function l(){a=new WeakMap}function o(c){let h=c.target;h.removeEventListener("dispose",o),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:r,dispose:l}}var i1={[bh]:"LINEAR_TONE_MAPPING",[Mh]:"REINHARD_TONE_MAPPING",[Sh]:"CINEON_TONE_MAPPING",[Eh]:"ACES_FILMIC_TONE_MAPPING",[Th]:"AGX_TONE_MAPPING",[Ah]:"NEUTRAL_TONE_MAPPING",[wh]:"CUSTOM_TONE_MAPPING"};function n1(s,e,t,i,n,a){let r=new Si(e,t,{type:s,depthBuffer:n,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,o=null,c=null,h=new wt;h.setAttribute("position",new gt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new gt([0,2,0,0,2,0],2));let u=new ko({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new He(h,u),p=new ar(-1,1,1,-1,0,1),f=null,_=null,m=!1,g,v=null,E=[],M=!1,C=performance.now();this.setSize=function(T,x){r.setSize(T,x),l!==null&&l.setSize(T,x),o!==null&&o.setSize(T,x);for(let w=0;w<E.length;w++){let F=E[w];F.setSize&&F.setSize(T,x)}},this.setEffects=function(T){E=T,M=E.length>0&&E[0].isRenderPass===!0;let x=r.width,w=r.height;E.length>0&&l===null&&(l=new Si(x,w,{type:Gi,depthBuffer:!1,stencilBuffer:!1}),o=new Si(x,w,{type:Gi,depthBuffer:!1,stencilBuffer:!1}));let F=n===!0&&E.some(I=>I.needsDepthTexture===!0);F!==(r.depthTexture!==null)&&(F===!0&&c===null&&(c=new yn(x,w),a===!0&&(c.format=rn,c.type=hs)),r.dispose(),r.depthTexture=F?c:null,r.resolveDepthBuffer=F,r.storeMultisampledDepthBuffer=F);for(let I=0;I<E.length;I++){let z=E[I];z.setSize&&z.setSize(x,w),F&&z.needsDepthTexture===!0&&z.setDepthTexture&&z.setDepthTexture(c)}},this.begin=function(T,x){if(m||T.toneMapping===an&&E.length===0)return!1;if(v=x,x!==null){let w=x.width,F=x.height;(r.width!==w||r.height!==F)&&this.setSize(w,F)}return M===!1&&T.setRenderTarget(r),g=T.toneMapping,T.toneMapping=an,!0},this.hasRenderPass=function(){return M},this.end=function(T){T.toneMapping=g,m=!0;let x=performance.now(),w=(x-C)/1e3;C=x;let F=r,I=l;for(let z=0;z<E.length;z++){let q=E[z];q.enabled!==!1&&(q.render(T,I,F,w),q.needsSwap!==!1&&(F=I,I=I===l?o:l))}if(f!==T.outputColorSpace||_!==T.toneMapping){f=T.outputColorSpace,_=T.toneMapping,u.defines={},pt.getTransfer(f)===bt&&(u.defines.SRGB_TRANSFER="");let z=i1[_];z&&(u.defines[z]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=F.texture,T.setRenderTarget(v),T.render(d,p),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){r.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Wf=new pi,qf=new yn(1,1),Xf=new Ha(1),Yf=new Ia,jf=new Ro,$f=new za,Sf=[],Ef=[],wf=new Float32Array(16),Tf=new Float32Array(9),Af=new Float32Array(4);function sa(s,e,t){let i=s[0];if(i<=0||i>0)return s;let n=e*t,a=Sf[n];if(a===void 0&&(a=new Float32Array(n),Sf[n]=a),e!==0){i.toArray(a,0);for(let r=1,l=0;r!==e;++r)l+=t,s[r].toArray(a,l)}return a}function Xt(s,e){if(s.length!==e.length)return!1;for(let t=0,i=s.length;t<i;t++)if(s[t]!==e[t])return!1;return!0}function Yt(s,e){for(let t=0,i=e.length;t<i;t++)s[t]=e[t]}function $l(s,e){let t=Ef[e];t===void 0&&(t=new Int32Array(e),Ef[e]=t);for(let i=0;i!==e;++i)t[i]=s.allocateTextureUnit();return t}function s1(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function a1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;s.uniform2fv(this.addr,e),Yt(t,e)}}function r1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Xt(t,e))return;s.uniform3fv(this.addr,e),Yt(t,e)}}function o1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;s.uniform4fv(this.addr,e),Yt(t,e)}}function l1(s,e){let t=this.cache,i=e.elements;if(i===void 0){if(Xt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Yt(t,e)}else{if(Xt(t,i))return;Af.set(i),s.uniformMatrix2fv(this.addr,!1,Af),Yt(t,i)}}function c1(s,e){let t=this.cache,i=e.elements;if(i===void 0){if(Xt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Yt(t,e)}else{if(Xt(t,i))return;Tf.set(i),s.uniformMatrix3fv(this.addr,!1,Tf),Yt(t,i)}}function h1(s,e){let t=this.cache,i=e.elements;if(i===void 0){if(Xt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Yt(t,e)}else{if(Xt(t,i))return;wf.set(i),s.uniformMatrix4fv(this.addr,!1,wf),Yt(t,i)}}function u1(s,e){let t=this.cache;e=Number(e),t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function d1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;s.uniform2iv(this.addr,e),Yt(t,e)}}function f1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;s.uniform3iv(this.addr,e),Yt(t,e)}}function p1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;s.uniform4iv(this.addr,e),Yt(t,e)}}function m1(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function g1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;s.uniform2uiv(this.addr,e),Yt(t,e)}}function x1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;s.uniform3uiv(this.addr,e),Yt(t,e)}}function _1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;s.uniform4uiv(this.addr,e),Yt(t,e)}}function Zl(s){return s.version===0&&(s.compareFunction=Bh,s.needsUpdate=!0),s}function y1(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let a;this.type===s.SAMPLER_2D_SHADOW?a=Zl(qf):a=Wf,t.setTexture2D(e||a,n)}function v1(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||jf,n)}function b1(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Zl(Xf):a=$f,t.setTextureCube(e||a,n)}function M1(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||Yf,n)}function S1(s){switch(s){case 5126:return s1;case 35664:return a1;case 35665:return r1;case 35666:return o1;case 35674:return l1;case 35675:return c1;case 35676:return h1;case 5124:case 35670:return u1;case 35667:case 35671:return d1;case 35668:case 35672:return f1;case 35669:case 35673:return p1;case 5125:return m1;case 36294:return g1;case 36295:return x1;case 36296:return _1;case 35678:case 36198:case 36298:case 36306:case 35682:return y1;case 35679:case 36299:case 36307:return v1;case 35680:case 36300:case 36308:case 36293:return b1;case 36289:case 36303:case 36311:case 36292:return M1}}function E1(s,e){s.uniform1fv(this.addr,e)}function w1(s,e){let t=sa(e,this.size,2);s.uniform2fv(this.addr,t)}function T1(s,e){let t=sa(e,this.size,3);s.uniform3fv(this.addr,t)}function A1(s,e){let t=sa(e,this.size,4);s.uniform4fv(this.addr,t)}function C1(s,e){let t=sa(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function R1(s,e){let t=sa(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function P1(s,e){let t=sa(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function I1(s,e){s.uniform1iv(this.addr,e)}function L1(s,e){s.uniform2iv(this.addr,e)}function D1(s,e){s.uniform3iv(this.addr,e)}function N1(s,e){s.uniform4iv(this.addr,e)}function U1(s,e){s.uniform1uiv(this.addr,e)}function F1(s,e){s.uniform2uiv(this.addr,e)}function O1(s,e){s.uniform3uiv(this.addr,e)}function B1(s,e){s.uniform4uiv(this.addr,e)}function z1(s,e,t){let i=this.cache,n=e.length,a=$l(t,n);Xt(i,a)||(s.uniform1iv(this.addr,a),Yt(i,a));let r;this.type===s.SAMPLER_2D_SHADOW?r=Zl(qf):r=Wf;for(let l=0;l!==n;++l)t.setTexture2D(e[l]||r,a[l])}function k1(s,e,t){let i=this.cache,n=e.length,a=$l(t,n);Xt(i,a)||(s.uniform1iv(this.addr,a),Yt(i,a));for(let r=0;r!==n;++r)t.setTexture3D(e[r]||jf,a[r])}function H1(s,e,t){let i=this.cache,n=e.length,a=$l(t,n);Xt(i,a)||(s.uniform1iv(this.addr,a),Yt(i,a));let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Zl(Xf):r=$f;for(let l=0;l!==n;++l)t.setTextureCube(e[l]||r,a[l])}function G1(s,e,t){let i=this.cache,n=e.length,a=$l(t,n);Xt(i,a)||(s.uniform1iv(this.addr,a),Yt(i,a));for(let r=0;r!==n;++r)t.setTexture2DArray(e[r]||Yf,a[r])}function V1(s){switch(s){case 5126:return E1;case 35664:return w1;case 35665:return T1;case 35666:return A1;case 35674:return C1;case 35675:return R1;case 35676:return P1;case 5124:case 35670:return I1;case 35667:case 35671:return L1;case 35668:case 35672:return D1;case 35669:case 35673:return N1;case 5125:return U1;case 36294:return F1;case 36295:return O1;case 36296:return B1;case 35678:case 36198:case 36298:case 36306:case 35682:return z1;case 35679:case 36299:case 36307:return k1;case 35680:case 36300:case 36308:case 36293:return H1;case 36289:case 36303:case 36311:case 36292:return G1}}var eu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=S1(t.type)}},tu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=V1(t.type)}},iu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let n=this.seq;for(let a=0,r=n.length;a!==r;++a){let l=n[a];l.setValue(e,t[l.id],i)}}},Jh=/(\w+)(\])?(\[|\.)?/g;function Cf(s,e){s.seq.push(e),s.map[e.id]=e}function W1(s,e,t){let i=s.name,n=i.length;for(Jh.lastIndex=0;;){let a=Jh.exec(i),r=Jh.lastIndex,l=a[1],o=a[2]==="]",c=a[3];if(o&&(l=l|0),c===void 0||c==="["&&r+2===n){Cf(t,c===void 0?new eu(l,s,e):new tu(l,s,e));break}else{let u=t.map[l];u===void 0&&(u=new iu(l),Cf(t,u)),t=u}}}var ta=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let l=e.getActiveUniform(t,r),o=e.getUniformLocation(t,l.name);W1(l,o,this)}let n=[],a=[];for(let r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?n.push(r):a.push(r);n.length>0&&(this.seq=n.concat(a))}setValue(e,t,i,n){let a=this.map[t];a!==void 0&&a.setValue(e,i,n)}setOptional(e,t,i){let n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let a=0,r=t.length;a!==r;++a){let l=t[a],o=i[l.id];o.needsUpdate!==!1&&l.setValue(e,o.value,n)}}static seqWithValue(e,t){let i=[];for(let n=0,a=e.length;n!==a;++n){let r=e[n];r.id in t&&i.push(r)}return i}};function Rf(s,e,t){let i=s.createShader(e);return s.shaderSource(i,t),s.compileShader(i),i}var q1=37297,X1=0;function Y1(s,e){let t=s.split(`
`),i=[],n=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let r=n;r<a;r++){let l=r+1;i.push(`${l===e?">":" "} ${l}: ${t[r]}`)}return i.join(`
`)}var Pf=new tt;function j1(s){pt._getMatrix(Pf,pt.workingColorSpace,s);let e=`mat3( ${Pf.elements.map(t=>t.toFixed(4))} )`;switch(pt.getTransfer(s)){case Aa:return[e,"LinearTransferOETF"];case bt:return[e,"sRGBTransferOETF"];default:return je("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function If(s,e,t){let i=s.getShaderParameter(e,s.COMPILE_STATUS),a=(s.getShaderInfoLog(e)||"").trim();if(i&&a==="")return"";let r=/ERROR: 0:(\d+)/.exec(a);if(r){let l=parseInt(r[1]);return t.toUpperCase()+`

`+a+`

`+Y1(s.getShaderSource(e),l)}else return a}function $1(s,e){let t=j1(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Z1={[bh]:"Linear",[Mh]:"Reinhard",[Sh]:"Cineon",[Eh]:"ACESFilmic",[Th]:"AgX",[Ah]:"Neutral",[wh]:"Custom"};function J1(s,e){let t=Z1[e];return t===void 0?(je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ql=new U;function K1(){pt.getLuminanceCoefficients(ql);let s=ql.x.toFixed(4),e=ql.y.toFixed(4),t=ql.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Q1(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_r).join(`
`)}function e_(s){let e=[];for(let t in s){let i=s[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function t_(s,e){let t={},i=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let a=s.getActiveAttrib(e,n),r=a.name,l=1;a.type===s.FLOAT_MAT2&&(l=2),a.type===s.FLOAT_MAT3&&(l=3),a.type===s.FLOAT_MAT4&&(l=4),t[r]={type:a.type,location:s.getAttribLocation(e,r),locationSize:l}}return t}function _r(s){return s!==""}function Lf(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Df(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var i_=/^[ \t]*#include +<([\w\d./]+)>/gm;function nu(s){return s.replace(i_,n_)}function n_(s,e){let t=rt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return nu(t)}var s_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nf(s){return s.replace(s_,a_)}function a_(s,e,t,i){let n="";for(let a=parseInt(e);a<parseInt(t);a++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return n}function Uf(s){let e=`precision ${s.precision} float;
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
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var r_={[lr]:"SHADOWMAP_TYPE_PCF",[Ks]:"SHADOWMAP_TYPE_VSM"};function o_(s){return r_[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var l_={[zn]:"ENVMAP_MODE_REFRACTION"};function c_(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":l_[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var h_={[il]:"ENVMAP_BLENDING_MULTIPLY",[Xd]:"ENVMAP_BLENDING_MIX",[Yd]:"ENVMAP_BLENDING_ADD"};function u_(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":h_[s.combine]||"ENVMAP_BLENDING_NONE"}function d_(s,e,t,i){let n=s.getContext(),a=t.defines,r=t.vertexShader,l=t.fragmentShader,o=o_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=c_(t),u=u_(t),d=Q1(t),p=e_(a),f=n.createProgram(),_,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(_r).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(_r).join(`
`),m.length>0&&(m+=`
`)):(_=[Uf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_r).join(`
`),m=[Uf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==an?"#define TONE_MAPPING":"",t.toneMapping!==an?rt.tonemapping_pars_fragment:"",t.toneMapping!==an?J1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,$1("linearToOutputTexel",t.outputColorSpace),K1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(_r).join(`
`)),r=nu(r),r=Lf(r,t),r=Df(r,t),l=nu(l),l=Lf(l,t),l=Df(l,t),r=Nf(r),l=Nf(l),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===kh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===kh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+_+r,E=g+m+l,M=Rf(n,n.VERTEX_SHADER,v),C=Rf(n,n.FRAGMENT_SHADER,E);n.attachShader(f,M),n.attachShader(f,C),t.index0AttributeName!==void 0?n.bindAttribLocation(f,0,t.index0AttributeName):t.hasPositionAttribute===!0&&n.bindAttribLocation(f,0,"position"),n.linkProgram(f);function T(I){if(s.debug.checkShaderErrors){let z=n.getProgramInfoLog(f)||"",q=n.getShaderInfoLog(M)||"",H=n.getShaderInfoLog(C)||"",X=z.trim(),$=q.trim(),te=H.trim(),G=!0,K=!0;if(n.getProgramParameter(f,n.LINK_STATUS)===!1)if(G=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,f,M,C);else{let ee=If(n,M,"vertex"),re=If(n,C,"fragment");Xe("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(f,n.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+X+`
`+ee+`
`+re)}else X!==""?je("WebGLProgram: Program Info Log:",X):($===""||te==="")&&(K=!1);K&&(I.diagnostics={runnable:G,programLog:X,vertexShader:{log:$,prefix:_},fragmentShader:{log:te,prefix:m}})}n.deleteShader(M),n.deleteShader(C),x=new ta(n,f),w=t_(n,f)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let F=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=n.getProgramParameter(f,q1)),F},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(f),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=X1++,this.cacheKey=e,this.usedTimes=1,this.program=f,this.vertexShader=M,this.fragmentShader=C,this}var f_=0,su=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let n=this._getShaderCacheForMaterial(e);return n.has(t)===!1&&(n.add(t),t.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new au(e),t.set(e,i)),i}},au=class{constructor(e){this.id=f_++,this.code=e,this.usedTimes=0}};function p_(s){return s===kn||s===mr||s===gr}function m_(s,e,t,i,n,a){let r=new zs,l=new su,o=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return o.add(x),x===0?"uv":`uv${x}`}function f(x,w,F,I,z,q){let H=I.fog,X=z.geometry,$=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?I.environment:null,te=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,G=e.get(x.envMap||$,te),K=d[x.type],ee=i.precision;x.precision!==null&&(ee=i.getMaxPrecision(x.precision),ee!==x.precision&&je("WebGLProgram.getParameters:",x.precision,"not supported, using",ee,"instead."));let re=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,_e=re!==void 0?re.length:0,Re=0;X.morphAttributes.position!==void 0&&(Re=1),X.morphAttributes.normal!==void 0&&(Re=2),X.morphAttributes.color!==void 0&&(Re=3);let et,Z,ge,Le;if(K){let Te=ln[K];et=Te.vertexShader,Z=Te.fragmentShader}else{et=x.vertexShader,Z=x.fragmentShader;let Te=l.getVertexShaderStage(x),at=l.getFragmentShaderStage(x);l.update(x,Te,at),ge=Te.id,Le=at.id}let Ve=s.getRenderTarget(),Se=s.state.buffers.depth.getReversed(),ze=z.isInstancedMesh===!0,Mt=z.isBatchedMesh===!0,Ge=!!x.map,Ke=!!x.matcap,ut=!!G,oe=ut&&G.isPMREMTexture===!0,xe=!!x.aoMap,ue=!!x.lightMap,Pe=!!x.bumpMap&&x.wireframe===!1,ye=!!x.normalMap,Ye=!!x.displacementMap,Ne=!!x.emissiveMap,it=!!x.metalnessMap,ot=!!x.roughnessMap,xt=x.anisotropy>0,O=x.clearcoat>0,Dt=x.diffuseRoughness>0,Ze=x.dispersion>0,P=x.retroreflectivity>0,A=x.iridescence>0,D=x.sheen>0,L=x.transmission>0,W=xt&&!!x.anisotropyMap,b=O&&!!x.clearcoatMap,y=O&&!!x.clearcoatNormalMap,k=O&&!!x.clearcoatRoughnessMap,le=Dt&&!!x.diffuseRoughnessMap,se=A&&!!x.iridescenceMap,fe=A&&!!x.iridescenceThicknessMap,pe=D&&!!x.sheenColorMap,ne=D&&!!x.sheenRoughnessMap,ae=!!x.specularMap,ve=!!x.specularColorMap,De=!!x.specularIntensityMap,N=L&&!!x.transmissionMap,ie=L&&!!x.thicknessMap,ce=!!x.gradientMap,me=!!x.alphaMap,Ee=x.alphaTest>0,we=!!x.alphaHash,Je=!!x.extensions,he=an;x.toneMapped&&(Ve===null||Ve.isXRRenderTarget===!0)&&(he=s.toneMapping);let st=oe?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,ke={shaderID:K,shaderType:x.type,shaderName:x.name,vertexShader:et,fragmentShader:Z,defines:x.defines,customVertexShaderID:ge,customFragmentShaderID:Le,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:ee,batching:Mt,batchingColor:Mt&&z._colorsTexture!==null,instancing:ze,instancingColor:ze&&z.instanceColor!==null,instancingMorph:ze&&z.morphTexture!==null,outputColorSpace:Ve===null?s.outputColorSpace:Ve.isXRRenderTarget===!0?Ve.texture.colorSpace:pt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ge,matcap:Ke,envMap:ut,envMapMode:ut&&G.mapping,envMapPMREM:oe,envMapMaxLod:oe?st.length-1:null,envMapSize:oe?st[0].width:null,aoMap:xe,lightMap:ue,bumpMap:Pe,normalMap:ye,displacementMap:Ye,emissiveMap:Ne,normalMapObjectSpace:ye&&x.normalMapType===Zd,normalMapTangentSpace:ye&&x.normalMapType===Hl,packedNormalMap:ye&&x.normalMapType===Hl&&p_(x.normalMap.format),metalnessMap:it,roughnessMap:ot,anisotropy:xt,anisotropyMap:W,clearcoat:O,clearcoatMap:b,clearcoatNormalMap:y,clearcoatRoughnessMap:k,diffuseRoughness:Dt,diffuseRoughnessMap:le,dispersion:Ze,retroreflection:P,iridescence:A,iridescenceMap:se,iridescenceThicknessMap:fe,sheen:D,sheenColorMap:pe,sheenRoughnessMap:ne,specularMap:ae,specularColorMap:ve,specularIntensityMap:De,transmission:L,transmissionMap:N,thicknessMap:ie,gradientMap:ce,opaque:x.transparent===!1&&x.blending===Qs&&x.alphaToCoverage===!1,alphaMap:me,alphaTest:Ee,alphaHash:we,combine:x.combine,mapUv:Ge&&p(x.map.channel),aoMapUv:xe&&p(x.aoMap.channel),lightMapUv:ue&&p(x.lightMap.channel),bumpMapUv:Pe&&p(x.bumpMap.channel),normalMapUv:ye&&p(x.normalMap.channel),displacementMapUv:Ye&&p(x.displacementMap.channel),emissiveMapUv:Ne&&p(x.emissiveMap.channel),metalnessMapUv:it&&p(x.metalnessMap.channel),roughnessMapUv:ot&&p(x.roughnessMap.channel),anisotropyMapUv:W&&p(x.anisotropyMap.channel),clearcoatMapUv:b&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:y&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:le&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:se&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:ne&&p(x.sheenRoughnessMap.channel),specularMapUv:ae&&p(x.specularMap.channel),specularColorMapUv:ve&&p(x.specularColorMap.channel),specularIntensityMapUv:De&&p(x.specularIntensityMap.channel),transmissionMapUv:N&&p(x.transmissionMap.channel),thicknessMapUv:ie&&p(x.thicknessMap.channel),alphaMapUv:me&&p(x.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(ye||xt),vertexNormals:!!X.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!X.attributes.uv&&(Ge||me),fog:!!H,useFog:x.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||X.attributes.normal===void 0&&ye===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Se,skinning:z.isSkinnedMesh===!0,hasPositionAttribute:X.attributes.position!==void 0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:_e,morphTextureStride:Re,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:q.filter(Te=>Te.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&F.length>0,shadowMapType:s.shadowMap.type,toneMapping:he,decodeVideoTexture:Ge&&x.map.isVideoTexture===!0&&pt.getTransfer(x.map.colorSpace)===bt,decodeVideoTextureEmissive:Ne&&x.emissiveMap.isVideoTexture===!0&&pt.getTransfer(x.emissiveMap.colorSpace)===bt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===_i,flipSided:x.side===ei,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Je&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Je&&x.extensions.multiDraw===!0||Mt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ke.vertexUv1s=o.has(1),ke.vertexUv2s=o.has(2),ke.vertexUv3s=o.has(3),o.clear(),ke}function _(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let F in x.defines)w.push(F),w.push(x.defines[F]);return x.isRawShaderMaterial===!1&&(m(w,x),g(w,x)),w.push(x.customProgramCacheKey),w.join()}function m(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function g(x,w){r.disableAll(),w.instancing&&r.enable(0),w.instancingColor&&r.enable(1),w.instancingMorph&&r.enable(2),w.matcap&&r.enable(3),w.envMap&&r.enable(4),w.normalMapObjectSpace&&r.enable(5),w.normalMapTangentSpace&&r.enable(6),w.clearcoat&&r.enable(7),w.iridescence&&r.enable(8),w.alphaTest&&r.enable(9),w.vertexColors&&r.enable(10),w.vertexAlphas&&r.enable(11),w.vertexUv1s&&r.enable(12),w.vertexUv2s&&r.enable(13),w.vertexUv3s&&r.enable(14),w.vertexTangents&&r.enable(15),w.anisotropy&&r.enable(16),w.alphaHash&&r.enable(17),w.batching&&r.enable(18),w.dispersion&&r.enable(19),w.retroreflection&&r.enable(24),w.diffuseRoughness&&r.enable(25),w.batchingColor&&r.enable(20),w.gradientMap&&r.enable(21),w.packedNormalMap&&r.enable(22),w.vertexNormals&&r.enable(23),x.push(r.mask),r.disableAll(),w.fog&&r.enable(0),w.useFog&&r.enable(1),w.flatShading&&r.enable(2),w.logarithmicDepthBuffer&&r.enable(3),w.reversedDepthBuffer&&r.enable(4),w.skinning&&r.enable(5),w.morphTargets&&r.enable(6),w.morphNormals&&r.enable(7),w.morphColors&&r.enable(8),w.premultipliedAlpha&&r.enable(9),w.shadowMapEnabled&&r.enable(10),w.doubleSided&&r.enable(11),w.flipSided&&r.enable(12),w.useDepthPacking&&r.enable(13),w.dithering&&r.enable(14),w.transmission&&r.enable(15),w.sheen&&r.enable(16),w.opaque&&r.enable(17),w.pointsUvs&&r.enable(18),w.decodeVideoTexture&&r.enable(19),w.decodeVideoTextureEmissive&&r.enable(20),w.alphaToCoverage&&r.enable(21),w.numLightProbeGrids>0&&r.enable(22),w.hasPositionAttribute&&r.enable(23),x.push(r.mask)}function v(x){let w=d[x.type],F;if(w){let I=ln[w];F=gf.clone(I.uniforms)}else F=x.uniforms;return F}function E(x,w){let F=h.get(w);return F!==void 0?++F.usedTimes:(F=new d_(s,w,x,n),c.push(F),h.set(w,F)),F}function M(x){if(--x.usedTimes===0){let w=c.indexOf(x);c[w]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function C(x){l.remove(x)}function T(){l.dispose()}return{getParameters:f,getProgramCacheKey:_,getUniforms:v,acquireProgram:E,releaseProgram:M,releaseShaderCache:C,programs:c,dispose:T}}function g_(){let s=new WeakMap;function e(r){return s.has(r)}function t(r){let l=s.get(r);return l===void 0&&(l={},s.set(r,l)),l}function i(r){s.delete(r)}function n(r,l,o){s.get(r)[l]=o}function a(){s=new WeakMap}return{has:e,get:t,remove:i,update:n,dispose:a}}function x_(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function Ff(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Of(){let s=[],e=0,t=[],i=[],n=[];function a(){e=0,t.length=0,i.length=0,n.length=0}function r(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function l(d,p,f,_,m,g){let v=s[e];return v===void 0?(v={id:d.id,object:d,geometry:p,material:f,materialVariant:r(d),groupOrder:_,renderOrder:d.renderOrder,z:m,group:g},s[e]=v):(v.id=d.id,v.object=d,v.geometry=p,v.material=f,v.materialVariant=r(d),v.groupOrder=_,v.renderOrder=d.renderOrder,v.z=m,v.group=g),e++,v}function o(d,p,f,_,m,g,v){v.reversedDepth===!0&&(m=-m);let E=l(d,p,f,_,m,g);f.transmission>0?i.push(E):f.transparent===!0?n.push(E):t.push(E)}function c(d,p,f,_,m,g){let v=l(d,p,f,_,m,g);f.transmission>0?i.unshift(v):f.transparent===!0?n.unshift(v):t.unshift(v)}function h(d,p){t.length>1&&t.sort(d||x_),i.length>1&&i.sort(p||Ff),n.length>1&&n.sort(p||Ff)}function u(){for(let d=e,p=s.length;d<p;d++){let f=s[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:n,init:a,push:o,unshift:c,finish:u,sort:h}}function __(){let s=new WeakMap;function e(i,n){let a=s.get(i),r;return a===void 0?(r=new Of,s.set(i,[r])):n>=a.length?(r=new Of,a.push(r)):r=a[n],r}function t(){s=new WeakMap}return{get:e,dispose:t}}function y_(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new Ie};break;case"SpotLight":t={position:new U,direction:new U,color:new Ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Ie,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Ie,groundColor:new Ie};break;case"RectAreaLight":t={color:new Ie,position:new U,halfWidth:new U,halfHeight:new U};break}return s[e.id]=t,t}}}function v_(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var b_=0;function M_(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function S_(s){let e=new y_,t=v_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},n=new U,a=new dt,r=new dt;function l(c){let h=0,u=0,d=0,p=0,f=0,_=0,m=0,g=0,v=0,E=0,M=0,C=0,T=0,x=0,w=0,F=0;c.sort(M_);for(let z=0,q=c.length;z<q;z++){let H=c[z],X=H.color,$=H.intensity,te=H.distance,G=null;if(H.shadow&&H.shadow.map&&(H.shadow.map.texture.format===kn?G=H.shadow.map.texture:G=H.shadow.map.depthTexture||H.shadow.map.texture),H.isAmbientLight)h+=X.r*$,u+=X.g*$,d+=X.b*$;else if(H.isSunLight){let K=e.get(H);if(K.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){let ee=H.shadow,re=t.get(H);re.shadowIntensity=ee.intensity,re.shadowBias=ee.bias,re.shadowNormalBias=ee.normalBias,re.shadowRadius=ee.radius,re.shadowMapSize.copy(ee.mapSize).multiply(ee.getFrameExtents()),i.sunShadow[f]=re,i.sunShadowMap[f]=G;let _e=ee.getViewportCount();for(let Re=0;Re<_e;Re++)i.sunShadowMatrix[_+Re]=ee.getMatrix(Re),i.sunShadowCascade[_+Re]=ee._cascadeData[Re];_+=_e,f++}i.sun[p]=K,p++}else if(H.isDirectionalLight){let K=e.get(H);if(K.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){let ee=H.shadow,re=t.get(H);re.shadowIntensity=ee.intensity,re.shadowBias=ee.bias,re.shadowNormalBias=ee.normalBias,re.shadowRadius=ee.radius,re.shadowMapSize=ee.mapSize,i.directionalShadow[m]=re,i.directionalShadowMap[m]=G,i.directionalShadowMatrix[m]=H.shadow.matrix,C++}i.directional[m]=K,m++}else if(H.isSpotLight){let K=e.get(H);K.position.setFromMatrixPosition(H.matrixWorld),K.color.copy(X).multiplyScalar($),K.distance=te,K.coneCos=Math.cos(H.angle),K.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),K.decay=H.decay,i.spot[v]=K;let ee=H.shadow;if(H.map&&(i.spotLightMap[w]=H.map,w++,ee.updateMatrices(H),H.castShadow&&F++),i.spotLightMatrix[v]=ee.matrix,H.castShadow){let re=t.get(H);re.shadowIntensity=ee.intensity,re.shadowBias=ee.bias,re.shadowNormalBias=ee.normalBias,re.shadowRadius=ee.radius,re.shadowMapSize=ee.mapSize,i.spotShadow[v]=re,i.spotShadowMap[v]=G,x++}v++}else if(H.isRectAreaLight){let K=e.get(H);K.color.copy(X).multiplyScalar($),K.halfWidth.set(H.width*.5,0,0),K.halfHeight.set(0,H.height*.5,0),i.rectArea[E]=K,E++}else if(H.isPointLight){let K=e.get(H);if(K.color.copy(H.color).multiplyScalar(H.intensity),K.distance=H.distance,K.decay=H.decay,H.castShadow){let ee=H.shadow,re=t.get(H);re.shadowIntensity=ee.intensity,re.shadowBias=ee.bias,re.shadowNormalBias=ee.normalBias,re.shadowRadius=ee.radius,re.shadowMapSize=ee.mapSize,re.shadowCameraNear=ee.camera.near,re.shadowCameraFar=ee.camera.far,i.pointShadow[g]=re,i.pointShadowMap[g]=G,i.pointShadowMatrix[g]=H.shadow.matrix,T++}i.point[g]=K,g++}else if(H.isHemisphereLight){let K=e.get(H);K.skyColor.copy(H.color).multiplyScalar($),K.groundColor.copy(H.groundColor).multiplyScalar($),i.hemi[M]=K,M++}}E>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ae.LTC_FLOAT_1,i.rectAreaLTC2=Ae.LTC_FLOAT_2):(i.rectAreaLTC1=Ae.LTC_HALF_1,i.rectAreaLTC2=Ae.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let I=i.hash;(I.sunLength!==p||I.directionalLength!==m||I.pointLength!==g||I.spotLength!==v||I.rectAreaLength!==E||I.hemiLength!==M||I.numSunShadows!==f||I.numDirectionalShadows!==C||I.numPointShadows!==T||I.numSpotShadows!==x||I.numSpotMaps!==w)&&(i.sun.length=p,i.directional.length=m,i.spot.length=v,i.rectArea.length=E,i.point.length=g,i.hemi.length=M,i.sunShadow.length=f,i.sunShadowMap.length=f,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=C,i.directionalShadowMap.length=C,i.directionalShadowMatrix.length=C,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+w-F,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=F,I.sunLength=p,I.directionalLength=m,I.pointLength=g,I.spotLength=v,I.rectAreaLength=E,I.hemiLength=M,I.numSunShadows=f,I.numDirectionalShadows=C,I.numPointShadows=T,I.numSpotShadows=x,I.numSpotMaps=w,i.version=b_++)}function o(c,h){let u=0,d=0,p=0,f=0,_=0,m=0,g=h.matrixWorldInverse;for(let v=0,E=c.length;v<E;v++){let M=c[v];if(M.isSunLight){let C=i.sun[u];C.direction.setFromMatrixPosition(M.matrixWorld),C.direction.transformDirection(g),u++}else if(M.isDirectionalLight){let C=i.directional[d];C.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),C.direction.sub(n),C.direction.transformDirection(g),d++}else if(M.isSpotLight){let C=i.spot[f];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(g),C.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),C.direction.sub(n),C.direction.transformDirection(g),f++}else if(M.isRectAreaLight){let C=i.rectArea[_];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(g),r.identity(),a.copy(M.matrixWorld),a.premultiply(g),r.extractRotation(a),C.halfWidth.set(M.width*.5,0,0),C.halfHeight.set(0,M.height*.5,0),C.halfWidth.applyMatrix4(r),C.halfHeight.applyMatrix4(r),_++}else if(M.isPointLight){let C=i.point[p];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(g),p++}else if(M.isHemisphereLight){let C=i.hemi[m];C.direction.setFromMatrixPosition(M.matrixWorld),C.direction.transformDirection(g),m++}}}return{setup:l,setupView:o,state:i}}function Bf(s){let e=new S_(s),t=[],i=[],n=[];function a(u){h.camera=u,t.length=0,i.length=0,n.length=0}function r(u){u.isLightProbeGrid?n.push(u):t.push(u)}function l(u){i.push(u)}function o(){e.setup(t),n.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:h,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:l}}function E_(s){let e=new WeakMap;function t(n,a=0){let r=e.get(n),l;return r===void 0?(l=new Bf(s),e.set(n,[l])):a>=r.length?(l=new Bf(s),r.push(l)):l=r[a],l}function i(){e=new WeakMap}return{get:t,dispose:i}}var w_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,T_=`uniform sampler2D shadow_pass;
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
}`,A_=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],C_=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],zf=new dt,xr=new U,Kh=new U;function R_(s,e,t){let i=new Dn,n=new de,a=new de,r=new Et,l=new Ho,o=new Go,c={},h=t.maxTextureSize,u={[Bn]:ei,[ei]:Bn,[_i]:_i},d=new sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:w_,fragmentShader:T_}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let f=new wt;f.setAttribute("position",new Nt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new He(f,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=lr;let g=this.type;this.render=function(T,x,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===tl&&(je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=lr);let F=s.getRenderTarget(),I=s.getActiveCubeFace(),z=s.getActiveMipmapLevel(),q=s.state;q.setBlending(os),q.buffers.depth.getReversed()===!0?q.buffers.color.setClear(0,0,0,0):q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);let H=g!==this.type;H&&x.traverse(function(X){X.material&&(Array.isArray(X.material)?X.material.forEach($=>$.needsUpdate=!0):X.material.needsUpdate=!0)});for(let X=0,$=T.length;X<$;X++){let te=T[X],G=te.shadow;if(G===void 0){je("WebGLShadowMap:",te,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;n.copy(G.mapSize);let K=G.getFrameExtents();n.multiply(K),a.copy(G.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(a.x=Math.floor(h/K.x),n.x=a.x*K.x,G.mapSize.x=a.x),n.y>h&&(a.y=Math.floor(h/K.y),n.y=a.y*K.y,G.mapSize.y=a.y));let ee=s.state.buffers.depth.getReversed();if(G.camera._reversedDepth=ee,G.map===null||H===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Ks){if(te.isPointLight){je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Si(n.x,n.y,{format:kn,type:Gi,minFilter:fi,magFilter:fi,generateMipmaps:!1}),G.map.texture.name=te.name+".shadowMap",G.map.depthTexture=new yn(n.x,n.y,mi),G.map.depthTexture.name=te.name+".shadowMapDepth",G.map.depthTexture.format=Ji,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Ft,G.map.depthTexture.magFilter=Ft}else te.isPointLight?(G.map=new yr(n.x),G.map.depthTexture=new Ha(n.x,Hi)):(G.map=new Si(n.x,n.y),G.map.depthTexture=new yn(n.x,n.y,Hi)),G.map.depthTexture.name=te.name+".shadowMap",G.map.depthTexture.format=Ji,this.type===lr?(G.map.depthTexture.compareFunction=ee?Oh:Fh,G.map.depthTexture.minFilter=fi,G.map.depthTexture.magFilter=fi):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Ft,G.map.depthTexture.magFilter=Ft);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==n.x||G.map.height!==n.y)&&G.map.setSize(n.x,n.y);let re=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();te.isPointLight!==!0&&G.updateMatrices(te,w);let _e=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:w.layers;for(let Re=0;Re<re;Re++){let et=G.getCamera(Re);if(te.isPointLight){let Z=G.camera,ge=G.matrix,Le=te.distance||Z.far;Le!==Z.far&&(Z.far=Le,Z.updateProjectionMatrix()),xr.setFromMatrixPosition(te.matrixWorld),Z.position.copy(xr),Kh.copy(Z.position),Kh.add(A_[Re]),Z.up.copy(C_[Re]),Z.lookAt(Kh),Z.updateMatrixWorld(),ge.makeTranslation(-xr.x,-xr.y,-xr.z),zf.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),G._frustum.setFromProjectionMatrix(zf,Z.coordinateSystem,Z.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)s.setRenderTarget(G.map,Re),s.clear();else{Re===0&&(s.setRenderTarget(G.map),s.clear());let Z=G.getViewport(Re);r.set(a.x*Z.x,a.y*Z.y,a.x*Z.z,a.y*Z.w),q.viewport(r)}i=G.getFrustum(Re),M(x,w,et,te,_e,this.type)}G.isPointLightShadow!==!0&&this.type===Ks&&v(G,w),G.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(F,I,z)};function v(T,x){let w=e.update(_);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null?T.mapPass=new Si(n.x,n.y,{format:kn,type:Gi}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(x,null,w,d,_,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(x,null,w,p,_,null)}function E(T,x,w,F){let I=null,z=w.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(z!==void 0)I=z;else if(I=w.isPointLight===!0?o:l,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let q=I.uuid,H=x.uuid,X=c[q];X===void 0&&(X={},c[q]=X);let $=X[H];$===void 0&&($=I.clone(),X[H]=$,x.addEventListener("dispose",C)),I=$}if(I.visible=x.visible,I.wireframe=x.wireframe,F===Ks?I.side=x.shadowSide!==null?x.shadowSide:x.side:I.side=x.shadowSide!==null?x.shadowSide:u[x.side],I.alphaMap=x.alphaMap,I.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,I.map=x.map,I.clipShadows=x.clipShadows,I.clippingPlanes=x.clippingPlanes,I.clipIntersection=x.clipIntersection,I.displacementMap=x.displacementMap,I.displacementScale=x.displacementScale,I.displacementBias=x.displacementBias,I.wireframeLinewidth=x.wireframeLinewidth,I.linewidth=x.linewidth,w.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let q=s.properties.get(I);q.light=w}return I}function M(T,x,w,F,I,z){if(T.visible===!1)return;if(T.layers.test(I)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&z===Ks)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,T.matrixWorld);let X=e.update(T),$=T.material;if(Array.isArray($)){let te=X.groups;for(let G=0,K=te.length;G<K;G++){let ee=te[G],re=$[ee.materialIndex];if(re&&re.visible){let _e=E(T,re,F,z);T.onBeforeShadow(s,T,x,w,X,_e,ee),s.renderBufferDirect(w,null,X,_e,T,ee),T.onAfterShadow(s,T,x,w,X,_e,ee)}}}else if($.visible){let te=E(T,$,F,z);T.onBeforeShadow(s,T,x,w,X,te,null),s.renderBufferDirect(w,null,X,te,T,null),T.onAfterShadow(s,T,x,w,X,te,null)}}let H=T.children;for(let X=0,$=H.length;X<$;X++)M(H[X],x,w,F,I,z)}function C(T){T.target.removeEventListener("dispose",C);for(let w in c){let F=c[w],I=T.target.uuid;I in F&&(F[I].dispose(),delete F[I])}}}function P_(s,e){function t(){let N=!1,ie=new Et,ce=null,me=new Et(0,0,0,0);return{setMask:function(Ee){ce!==Ee&&!N&&(s.colorMask(Ee,Ee,Ee,Ee),ce=Ee)},setLocked:function(Ee){N=Ee},setClear:function(Ee,we,Je,he,st){st===!0&&(Ee*=he,we*=he,Je*=he),ie.set(Ee,we,Je,he),me.equals(ie)===!1&&(s.clearColor(Ee,we,Je,he),me.copy(ie))},reset:function(){N=!1,ce=null,me.set(-1,0,0,0)}}}function i(){let N=!1,ie=!1,ce=null,me=null,Ee=null;return{setReversed:function(we){if(ie!==we){let Je=e.get("EXT_clip_control");we?Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.ZERO_TO_ONE_EXT):Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.NEGATIVE_ONE_TO_ONE_EXT),ie=we;let he=Ee;Ee=null,this.setClear(he)}},getReversed:function(){return ie},setTest:function(we){we?Se(s.DEPTH_TEST):ze(s.DEPTH_TEST)},setMask:function(we){ce!==we&&!N&&(s.depthMask(we),ce=we)},setFunc:function(we){if(ie&&(we=of[we]),me!==we){switch(we){case xo:s.depthFunc(s.NEVER);break;case _o:s.depthFunc(s.ALWAYS);break;case yo:s.depthFunc(s.LESS);break;case Us:s.depthFunc(s.LEQUAL);break;case vo:s.depthFunc(s.EQUAL);break;case bo:s.depthFunc(s.GEQUAL);break;case Mo:s.depthFunc(s.GREATER);break;case So:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}me=we}},setLocked:function(we){N=we},setClear:function(we){Ee!==we&&(Ee=we,ie&&(we=1-we),s.clearDepth(we))},reset:function(){N=!1,ce=null,me=null,Ee=null,ie=!1}}}function n(){let N=!1,ie=null,ce=null,me=null,Ee=null,we=null,Je=null,he=null,st=null;return{setTest:function(ke){N||(ke?Se(s.STENCIL_TEST):ze(s.STENCIL_TEST))},setMask:function(ke){ie!==ke&&!N&&(s.stencilMask(ke),ie=ke)},setFunc:function(ke,Te,at){(ce!==ke||me!==Te||Ee!==at)&&(s.stencilFunc(ke,Te,at),ce=ke,me=Te,Ee=at)},setOp:function(ke,Te,at){(we!==ke||Je!==Te||he!==at)&&(s.stencilOp(ke,Te,at),we=ke,Je=Te,he=at)},setLocked:function(ke){N=ke},setClear:function(ke){st!==ke&&(s.clearStencil(ke),st=ke)},reset:function(){N=!1,ie=null,ce=null,me=null,Ee=null,we=null,Je=null,he=null,st=null}}}let a=new t,r=new i,l=new n,o={},c=new WeakMap,h={},u={},d={},p=new WeakMap,f=[],_=null,m=!1,g=null,v=null,E=null,M=null,C=null,T=null,x=null,w=new Ie(0,0,0),F=0,I=!1,z=null,q=null,H=null,X=null,$=null,te=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,K=0,ee=s.getParameter(s.VERSION);ee.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(ee)[1]),G=K>=1):ee.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),G=K>=2);let re=null,_e={},Re=s.getParameter(s.SCISSOR_BOX),et=s.getParameter(s.VIEWPORT),Z=new Et().fromArray(Re),ge=new Et().fromArray(et);function Le(N,ie,ce,me){let Ee=new Uint8Array(4),we=s.createTexture();s.bindTexture(N,we),s.texParameteri(N,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(N,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Je=0;Je<ce;Je++)N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY?s.texImage3D(ie,0,s.RGBA,1,1,me,0,s.RGBA,s.UNSIGNED_BYTE,Ee):s.texImage2D(ie+Je,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ee);return we}let Ve={};Ve[s.TEXTURE_2D]=Le(s.TEXTURE_2D,s.TEXTURE_2D,1),Ve[s.TEXTURE_CUBE_MAP]=Le(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ve[s.TEXTURE_2D_ARRAY]=Le(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Ve[s.TEXTURE_3D]=Le(s.TEXTURE_3D,s.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),l.setClear(0),Se(s.DEPTH_TEST),r.setFunc(Us),ye(!1),Ye(mh),Se(s.CULL_FACE),ue(os);function Se(N){h[N]!==!0&&(s.enable(N),h[N]=!0)}function ze(N){h[N]!==!1&&(s.disable(N),h[N]=!1)}function Mt(N,ie){return N===s.FRAMEBUFFER?d[s.DRAW_FRAMEBUFFER]===ie&&d[s.READ_FRAMEBUFFER]===ie?!1:(s.bindFramebuffer(s.FRAMEBUFFER,ie),d[s.DRAW_FRAMEBUFFER]=ie,d[s.READ_FRAMEBUFFER]=ie,!0):d[N]===ie?!1:(s.bindFramebuffer(N,ie),d[N]=ie,!0)}function Ge(N){return N===s.FRAMEBUFFER&&(N=s.DRAW_FRAMEBUFFER),d[N]||null}function Ke(N,ie){let ce=f,me=!1;if(N){ce=p.get(ie),ce===void 0&&(ce=[],p.set(ie,ce));let Ee=N.textures;if(ce.length!==Ee.length||ce[0]!==s.COLOR_ATTACHMENT0){for(let we=0,Je=Ee.length;we<Je;we++)ce[we]=s.COLOR_ATTACHMENT0+we;ce.length=Ee.length,me=!0}}else ce[0]!==s.BACK&&(ce[0]=s.BACK,me=!0);me&&s.drawBuffers(ce)}function ut(N){return _!==N?(s.useProgram(N),_=N,!0):!1}let oe={[ls]:s.FUNC_ADD,[Rd]:s.FUNC_SUBTRACT,[Pd]:s.FUNC_REVERSE_SUBTRACT};oe[Id]=s.MIN,oe[Ld]=s.MAX;let xe={[Dd]:s.ZERO,[Nd]:s.ONE,[Ud]:s.SRC_COLOR,[yh]:s.SRC_ALPHA,[Hd]:s.SRC_ALPHA_SATURATE,[zd]:s.DST_COLOR,[Od]:s.DST_ALPHA,[Fd]:s.ONE_MINUS_SRC_COLOR,[vh]:s.ONE_MINUS_SRC_ALPHA,[kd]:s.ONE_MINUS_DST_COLOR,[Bd]:s.ONE_MINUS_DST_ALPHA,[Gd]:s.CONSTANT_COLOR,[Vd]:s.ONE_MINUS_CONSTANT_COLOR,[Wd]:s.CONSTANT_ALPHA,[qd]:s.ONE_MINUS_CONSTANT_ALPHA};function ue(N,ie,ce,me,Ee,we,Je,he,st,ke){if(N===os){m===!0&&(ze(s.BLEND),m=!1);return}if(m===!1&&(Se(s.BLEND),m=!0),N!==Cd){if(N!==g||ke!==I){if((v!==ls||C!==ls)&&(s.blendEquation(s.FUNC_ADD),v=ls,C=ls),ke)switch(N){case Qs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case gh:s.blendFunc(s.ONE,s.ONE);break;case xh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case _h:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Xe("WebGLState: Invalid blending: ",N);break}else switch(N){case Qs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case gh:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case xh:Xe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case _h:Xe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xe("WebGLState: Invalid blending: ",N);break}E=null,M=null,T=null,x=null,w.set(0,0,0),F=0,g=N,I=ke}return}Ee=Ee||ie,we=we||ce,Je=Je||me,(ie!==v||Ee!==C)&&(s.blendEquationSeparate(oe[ie],oe[Ee]),v=ie,C=Ee),(ce!==E||me!==M||we!==T||Je!==x)&&(s.blendFuncSeparate(xe[ce],xe[me],xe[we],xe[Je]),E=ce,M=me,T=we,x=Je),(he.equals(w)===!1||st!==F)&&(s.blendColor(he.r,he.g,he.b,st),w.copy(he),F=st),g=N,I=!1}function Pe(N,ie){N.side===_i?ze(s.CULL_FACE):Se(s.CULL_FACE);let ce=N.side===ei;ie&&(ce=!ce),ye(ce),N.blending===Qs&&N.transparent===!1?ue(os):ue(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),r.setFunc(N.depthFunc),r.setTest(N.depthTest),r.setMask(N.depthWrite),a.setMask(N.colorWrite);let me=N.stencilWrite;l.setTest(me),me&&(l.setMask(N.stencilWriteMask),l.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),l.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),it(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Se(s.SAMPLE_ALPHA_TO_COVERAGE):ze(s.SAMPLE_ALPHA_TO_COVERAGE)}function ye(N){z!==N&&(N?s.frontFace(s.CW):s.frontFace(s.CCW),z=N)}function Ye(N){N!==Td?(Se(s.CULL_FACE),N!==q&&(N===mh?s.cullFace(s.BACK):N===Ad?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ze(s.CULL_FACE),q=N}function Ne(N){N!==H&&(G&&s.lineWidth(N),H=N)}function it(N,ie,ce){N?(Se(s.POLYGON_OFFSET_FILL),(X!==ie||$!==ce)&&(X=ie,$=ce,r.getReversed()&&(ie=-ie,ce=-ce),s.polygonOffset(ie,ce))):ze(s.POLYGON_OFFSET_FILL)}function ot(N){N?Se(s.SCISSOR_TEST):ze(s.SCISSOR_TEST)}function xt(N){N===void 0&&(N=s.TEXTURE0+te-1),re!==N&&(s.activeTexture(N),re=N)}function O(N,ie,ce){ce===void 0&&(re===null?ce=s.TEXTURE0+te-1:ce=re);let me=_e[ce];me===void 0&&(me={type:void 0,texture:void 0},_e[ce]=me),(me.type!==N||me.texture!==ie)&&(re!==ce&&(s.activeTexture(ce),re=ce),s.bindTexture(N,ie||Ve[N]),me.type=N,me.texture=ie)}function Dt(){let N=_e[re];N!==void 0&&N.type!==void 0&&(s.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Ze(){try{s.compressedTexImage2D(...arguments)}catch(N){Xe("WebGLState:",N)}}function P(){try{s.compressedTexImage3D(...arguments)}catch(N){Xe("WebGLState:",N)}}function A(){try{s.texSubImage2D(...arguments)}catch(N){Xe("WebGLState:",N)}}function D(){try{s.texSubImage3D(...arguments)}catch(N){Xe("WebGLState:",N)}}function L(){try{s.compressedTexSubImage2D(...arguments)}catch(N){Xe("WebGLState:",N)}}function W(){try{s.compressedTexSubImage3D(...arguments)}catch(N){Xe("WebGLState:",N)}}function b(){try{s.texStorage2D(...arguments)}catch(N){Xe("WebGLState:",N)}}function y(){try{s.texStorage3D(...arguments)}catch(N){Xe("WebGLState:",N)}}function k(){try{s.texImage2D(...arguments)}catch(N){Xe("WebGLState:",N)}}function le(){try{s.texImage3D(...arguments)}catch(N){Xe("WebGLState:",N)}}function se(N){return u[N]!==void 0?u[N]:s.getParameter(N)}function fe(N,ie){u[N]!==ie&&(s.pixelStorei(N,ie),u[N]=ie)}function pe(N){Z.equals(N)===!1&&(s.scissor(N.x,N.y,N.z,N.w),Z.copy(N))}function ne(N){ge.equals(N)===!1&&(s.viewport(N.x,N.y,N.z,N.w),ge.copy(N))}function ae(N,ie){let ce=c.get(ie);ce===void 0&&(ce=new WeakMap,c.set(ie,ce));let me=ce.get(N);me===void 0&&(me=s.getUniformBlockIndex(ie,N.name),s.uniformBlockBinding(ie,me,me),ce.set(N,me))}function ve(N,ie,ce){let Ee=c.get(ie).get(N);o[Ee]!==ce&&(s.bindBufferBase(s.UNIFORM_BUFFER,Ee,ce),o[Ee]=ce)}function De(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),r.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},re=null,_e={},d={},o={},p=new WeakMap,f=[],_=null,m=!1,g=null,v=null,E=null,M=null,C=null,T=null,x=null,w=new Ie(0,0,0),F=0,I=!1,z=null,q=null,H=null,X=null,$=null,Z.set(0,0,s.canvas.width,s.canvas.height),ge.set(0,0,s.canvas.width,s.canvas.height),a.reset(),r.reset(),l.reset()}return{buffers:{color:a,depth:r,stencil:l},enable:Se,disable:ze,bindFramebuffer:Mt,getBoundFramebuffer:Ge,drawBuffers:Ke,useProgram:ut,setBlending:ue,setMaterial:Pe,setFlipSided:ye,setCullFace:Ye,setLineWidth:Ne,setPolygonOffset:it,setScissorTest:ot,activeTexture:xt,bindTexture:O,unbindTexture:Dt,compressedTexImage2D:Ze,compressedTexImage3D:P,texImage2D:k,texImage3D:le,pixelStorei:fe,getParameter:se,updateUBOMapping:ae,uniformBlockBinding:ve,texStorage2D:b,texStorage3D:y,texSubImage2D:A,texSubImage3D:D,compressedTexSubImage2D:L,compressedTexSubImage3D:W,scissor:pe,viewport:ne,reset:De}}function I_(s,e,t,i,n,a,r){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new de,h=new WeakMap,u=new Set,d,p=new WeakMap,f=new Set,_=new FinalizationRegistry(b=>f.delete(b)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(b,y){return m?new OffscreenCanvas(b,y):Ca("canvas")}function v(b,y,k){let le=1,se=W(b);if((se.width>k||se.height>k)&&(le=k/Math.max(se.width,se.height)),le<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let fe=Math.floor(le*se.width),pe=Math.floor(le*se.height);d===void 0&&(d=g(fe,pe));let ne=y?g(fe,pe):d;return ne.width=fe,ne.height=pe,ne.getContext("2d").drawImage(b,0,0,fe,pe),je("WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+fe+"x"+pe+")."),ne}else return"data"in b&&je("WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),b;return b}function E(b){return b.type===mi&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:b.generateMipmaps}function M(b){s.generateMipmap(b)}function C(b){return b.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?s.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function T(b,y,k,le,se,fe=!1){if(b!==null){if(s[b]!==void 0)return s[b];je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let pe;le&&(pe=e.get("EXT_texture_norm16"),pe||je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ne=y;if(y===s.RED&&(k===s.FLOAT&&(ne=s.R32F),k===s.HALF_FLOAT&&(ne=s.R16F),k===s.UNSIGNED_BYTE&&(ne=s.R8),k===s.UNSIGNED_SHORT&&pe&&(ne=pe.R16_EXT),k===s.SHORT&&pe&&(ne=pe.R16_SNORM_EXT)),y===s.RED_INTEGER&&(k===s.UNSIGNED_BYTE&&(ne=s.R8UI),k===s.UNSIGNED_SHORT&&(ne=s.R16UI),k===s.UNSIGNED_INT&&(ne=s.R32UI),k===s.BYTE&&(ne=s.R8I),k===s.SHORT&&(ne=s.R16I),k===s.INT&&(ne=s.R32I)),y===s.RG&&(k===s.FLOAT&&(ne=s.RG32F),k===s.HALF_FLOAT&&(ne=s.RG16F),k===s.UNSIGNED_BYTE&&(ne=s.RG8),k===s.UNSIGNED_SHORT&&pe&&(ne=pe.RG16_EXT),k===s.SHORT&&pe&&(ne=pe.RG16_SNORM_EXT)),y===s.RG_INTEGER&&(k===s.UNSIGNED_BYTE&&(ne=s.RG8UI),k===s.UNSIGNED_SHORT&&(ne=s.RG16UI),k===s.UNSIGNED_INT&&(ne=s.RG32UI),k===s.BYTE&&(ne=s.RG8I),k===s.SHORT&&(ne=s.RG16I),k===s.INT&&(ne=s.RG32I)),y===s.RGB_INTEGER&&(k===s.UNSIGNED_BYTE&&(ne=s.RGB8UI),k===s.UNSIGNED_SHORT&&(ne=s.RGB16UI),k===s.UNSIGNED_INT&&(ne=s.RGB32UI),k===s.BYTE&&(ne=s.RGB8I),k===s.SHORT&&(ne=s.RGB16I),k===s.INT&&(ne=s.RGB32I)),y===s.RGBA_INTEGER&&(k===s.UNSIGNED_BYTE&&(ne=s.RGBA8UI),k===s.UNSIGNED_SHORT&&(ne=s.RGBA16UI),k===s.UNSIGNED_INT&&(ne=s.RGBA32UI),k===s.BYTE&&(ne=s.RGBA8I),k===s.SHORT&&(ne=s.RGBA16I),k===s.INT&&(ne=s.RGBA32I)),y===s.RGB&&(k===s.UNSIGNED_SHORT&&pe&&(ne=pe.RGB16_EXT),k===s.SHORT&&pe&&(ne=pe.RGB16_SNORM_EXT),k===s.UNSIGNED_INT_5_9_9_9_REV&&(ne=s.RGB9_E5),k===s.UNSIGNED_INT_10F_11F_11F_REV&&(ne=s.R11F_G11F_B10F)),y===s.RGBA){let ae=fe?Aa:pt.getTransfer(se);k===s.FLOAT&&(ne=s.RGBA32F),k===s.HALF_FLOAT&&(ne=s.RGBA16F),k===s.UNSIGNED_BYTE&&(ne=ae===bt?s.SRGB8_ALPHA8:s.RGBA8),k===s.UNSIGNED_SHORT&&pe&&(ne=pe.RGBA16_EXT),k===s.SHORT&&pe&&(ne=pe.RGBA16_SNORM_EXT),k===s.UNSIGNED_SHORT_4_4_4_4&&(ne=s.RGBA4),k===s.UNSIGNED_SHORT_5_5_5_1&&(ne=s.RGB5_A1)}return(ne===s.R16F||ne===s.R32F||ne===s.RG16F||ne===s.RG32F||ne===s.RGBA16F||ne===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function x(b,y){let k;return b?y===null||y===Hi||y===hs?k=s.DEPTH24_STENCIL8:y===mi?k=s.DEPTH32F_STENCIL8:y===ea&&(k=s.DEPTH24_STENCIL8,je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Hi||y===hs?k=s.DEPTH_COMPONENT24:y===mi?k=s.DEPTH_COMPONENT32F:y===ea&&(k=s.DEPTH_COMPONENT16),k}function w(b,y){return E(b)===!0||b.isFramebufferTexture&&b.minFilter!==Ft&&b.minFilter!==fi?Math.log2(Math.max(y.width,y.height))+1:b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?y.mipmaps.length:1}function F(b){let y=new WeakRef(b);i.get(b).__ref=y,f.add(y),_.register(b,y,y)}function I(b){let y=i.get(b).__ref;y!==void 0&&(f.delete(y),_.unregister(y))}function z(b){H(b.target)}function q(b){X(b.target)}function H(b){b.removeEventListener("dispose",z),I(b),te(b),b.isVideoTexture&&h.delete(b),b.isHTMLTexture&&u.delete(b)}function X(b){b.removeEventListener("dispose",q),I(b),K(b)}function $(){for(let b of f){let y=b.deref();y!==void 0&&(y.isRenderTarget===!0?X(y):H(y))}f.clear(),u.clear()}function te(b){let y=i.get(b);if(y.__webglInit===void 0)return;let k=b.source,le=p.get(k);if(le){let se=le[y.__cacheKey];se.usedTimes--,se.usedTimes===0&&G(b),Object.keys(le).length===0&&p.delete(k)}i.remove(b)}function G(b){let y=i.get(b);s.deleteTexture(y.__webglTexture);let k=b.source,le=p.get(k);delete le[y.__cacheKey],r.memory.textures--}function K(b){let y=i.get(b);y.__depthDisposeCallback&&y.__depthDisposeCallback();let k=b.depthTexture;if(k&&k.renderTarget===b&&H(k),b.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(y.__webglFramebuffer[se]))for(let fe=0;fe<y.__webglFramebuffer[se].length;fe++)s.deleteFramebuffer(y.__webglFramebuffer[se][fe]);else s.deleteFramebuffer(y.__webglFramebuffer[se]);y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer[se])}else{if(Array.isArray(y.__webglFramebuffer))for(let se=0;se<y.__webglFramebuffer.length;se++)s.deleteFramebuffer(y.__webglFramebuffer[se]);else s.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&s.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let se=0;se<y.__webglColorRenderbuffer.length;se++)y.__webglColorRenderbuffer[se]&&s.deleteRenderbuffer(y.__webglColorRenderbuffer[se]);y.__webglDepthRenderbuffer&&s.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let le=b.textures;for(let se=0,fe=le.length;se<fe;se++){let pe=i.get(le[se]);pe.__webglTexture&&(s.deleteTexture(pe.__webglTexture),r.memory.textures--),i.remove(le[se])}i.remove(b)}let ee=0;function re(){ee=0}function _e(){return ee}function Re(b){ee=b}function et(){let b=ee;return b>=n.maxTextures&&je("WebGLTextures: Trying to use "+(b+1)+" texture units while this GPU supports only "+n.maxTextures),ee+=1,b}function Z(b){let y=[];return y.push(b.wrapS),y.push(b.wrapT),y.push(b.wrapR||0),y.push(b.magFilter),y.push(b.minFilter),y.push(b.anisotropy),y.push(b.internalFormat),y.push(b.format),y.push(b.type),y.push(b.generateMipmaps),y.push(b.mipmapsAutoUpdate),y.push(b.premultiplyAlpha),y.push(b.flipY),y.push(b.unpackAlignment),y.push(b.colorSpace),y.join()}function ge(b,y){let k=i.get(b);if(b.isVideoTexture&&D(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&k.__version!==b.version){let le=b.image;if(le===null)je("WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)je("WebGLRenderer: Texture marked for update but image is incomplete");else{ue(k,b,y);return}}else b.isExternalTexture&&(k.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,k.__webglTexture,s.TEXTURE0+y)}function Le(b,y){let k=i.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&k.__version!==b.version){ue(k,b,y);return}else b.isExternalTexture&&(k.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,k.__webglTexture,s.TEXTURE0+y)}function Ve(b,y){let k=i.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&k.__version!==b.version){ue(k,b,y);return}t.bindTexture(s.TEXTURE_3D,k.__webglTexture,s.TEXTURE0+y)}function Se(b,y){let k=i.get(b);if(b.version>0&&k.__version!==b.version){Pe(k,b,y);return}t.bindTexture(s.TEXTURE_CUBE_MAP,k.__webglTexture,s.TEXTURE0+y)}let ze={[Eo]:s.REPEAT,[$i]:s.CLAMP_TO_EDGE,[wo]:s.MIRRORED_REPEAT},Mt={[Ft]:s.NEAREST,[nl]:s.NEAREST_MIPMAP_NEAREST,[Rh]:s.NEAREST_MIPMAP_LINEAR,[fi]:s.LINEAR,[jd]:s.LINEAR_MIPMAP_NEAREST,[cs]:s.LINEAR_MIPMAP_LINEAR},Ge={[Kd]:s.NEVER,[Bh]:s.ALWAYS,[Qd]:s.LESS,[Fh]:s.LEQUAL,[ef]:s.EQUAL,[Oh]:s.GEQUAL,[tf]:s.GREATER,[nf]:s.NOTEQUAL};function Ke(b,y){let k=y.magFilter,le=y.minFilter;if(y.type===mi&&y.format!==Ji&&y.format!==rn&&e.has("OES_texture_float_linear")===!1&&((k!==Ft||le!==Ft&&le!==nl)&&Zi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),k=Ft,le=le!==Ft&&le!==fi&&y.mipmaps.length>0?nl:Ft),s.texParameteri(b,s.TEXTURE_WRAP_S,ze[y.wrapS]),s.texParameteri(b,s.TEXTURE_WRAP_T,ze[y.wrapT]),(b===s.TEXTURE_3D||b===s.TEXTURE_2D_ARRAY)&&s.texParameteri(b,s.TEXTURE_WRAP_R,ze[y.wrapR]),s.texParameteri(b,s.TEXTURE_MAG_FILTER,Mt[k]),s.texParameteri(b,s.TEXTURE_MIN_FILTER,Mt[le]),y.compareFunction&&(s.texParameteri(b,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(b,s.TEXTURE_COMPARE_FUNC,Ge[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Ft||y.minFilter!==Rh&&y.minFilter!==cs||y.type===mi&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let se=e.get("EXT_texture_filter_anisotropic");s.texParameterf(b,se.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,n.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function ut(b,y){let k=!1;b.__webglInit===void 0&&(b.__webglInit=!0,y.addEventListener("dispose",z),F(y));let le=y.source,se=p.get(le);se===void 0&&(se={},p.set(le,se));let fe=Z(y);if(fe!==b.__cacheKey){se[fe]===void 0&&(se[fe]={texture:s.createTexture(),usedTimes:0},r.memory.textures++,k=!0),se[fe].usedTimes++;let pe=se[b.__cacheKey];pe!==void 0&&(se[b.__cacheKey].usedTimes--,pe.usedTimes===0&&G(y)),b.__cacheKey=fe,b.__webglTexture=se[fe].texture}return k}function oe(b,y,k){return Math.floor(Math.floor(b/k)/y)}function xe(b,y,k,le){let fe=b.updateRanges;if(fe.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,y.width,y.height,k,le,y.data);else{fe.sort((De,N)=>De.start-N.start);let pe=0;for(let De=1;De<fe.length;De++){let N=fe[pe],ie=fe[De],ce=N.start+N.count,me=oe(ie.start,y.width,4),Ee=oe(N.start,y.width,4);ie.start<=ce+1&&me===Ee&&oe(ie.start+ie.count-1,y.width,4)===me?N.count=Math.max(N.count,ie.start+ie.count-N.start):(++pe,fe[pe]=ie)}fe.length=pe+1;let ne=t.getParameter(s.UNPACK_ROW_LENGTH),ae=t.getParameter(s.UNPACK_SKIP_PIXELS),ve=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,y.width);for(let De=0,N=fe.length;De<N;De++){let ie=fe[De],ce=Math.floor(ie.start/4),me=Math.ceil(ie.count/4),Ee=ce%y.width,we=Math.floor(ce/y.width),Je=me,he=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,Ee),t.pixelStorei(s.UNPACK_SKIP_ROWS,we),t.texSubImage2D(s.TEXTURE_2D,0,Ee,we,Je,he,k,le,y.data)}b.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,ne),t.pixelStorei(s.UNPACK_SKIP_PIXELS,ae),t.pixelStorei(s.UNPACK_SKIP_ROWS,ve)}}function ue(b,y,k){let le=s.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(le=s.TEXTURE_2D_ARRAY),y.isData3DTexture&&(le=s.TEXTURE_3D);let se=ut(b,y),fe=y.source;t.bindTexture(le,b.__webglTexture,s.TEXTURE0+k);let pe=i.get(fe);if(fe.version!==pe.__version||se===!0){if(t.activeTexture(s.TEXTURE0+k),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let he=pt.getPrimaries(pt.workingColorSpace),st=y.colorSpace===En?null:pt.getPrimaries(y.colorSpace),ke=y.colorSpace===En||he===st?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke)}t.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment);let ae=v(y.image,!1,n.maxTextureSize);ae=L(y,ae);let ve=a.convert(y.format,y.colorSpace),De=a.convert(y.type),N=T(y.internalFormat,ve,De,y.normalized,y.colorSpace,y.isVideoTexture);Ke(le,y);let ie,ce=y.mipmaps,me=y.isVideoTexture!==!0,Ee=pe.__version===void 0||se===!0,we=fe.dataReady,Je=w(y,ae);if(y.isDepthTexture)N=x(y.format===rn,y.type),Ee&&(me?t.texStorage2D(s.TEXTURE_2D,1,N,ae.width,ae.height):t.texImage2D(s.TEXTURE_2D,0,N,ae.width,ae.height,0,ve,De,null));else if(y.isDataTexture)if(ce.length>0){me&&Ee&&t.texStorage2D(s.TEXTURE_2D,Je,N,ce[0].width,ce[0].height);for(let he=0,st=ce.length;he<st;he++)ie=ce[he],me?we&&t.texSubImage2D(s.TEXTURE_2D,he,0,0,ie.width,ie.height,ve,De,ie.data):t.texImage2D(s.TEXTURE_2D,he,N,ie.width,ie.height,0,ve,De,ie.data);y.generateMipmaps=!1}else me?(Ee&&t.texStorage2D(s.TEXTURE_2D,Je,N,ae.width,ae.height),we&&xe(y,ae,ve,De)):t.texImage2D(s.TEXTURE_2D,0,N,ae.width,ae.height,0,ve,De,ae.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){me&&Ee&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Je,N,ce[0].width,ce[0].height,ae.depth);for(let he=0,st=ce.length;he<st;he++)if(ie=ce[he],y.format!==Vi)if(ve!==null)if(me){if(we)if(y.layerUpdates.size>0){let ke=qh(ie.width,ie.height,y.format,y.type);for(let Te of y.layerUpdates){let at=ie.data.subarray(Te*ke/ie.data.BYTES_PER_ELEMENT,(Te+1)*ke/ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,he,0,0,Te,ie.width,ie.height,1,ve,at)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,he,0,0,0,ie.width,ie.height,ae.depth,ve,ie.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,he,N,ie.width,ie.height,ae.depth,0,ie.data,0,0);else je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else me?we&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,he,0,0,0,ie.width,ie.height,ae.depth,ve,De,ie.data):t.texImage3D(s.TEXTURE_2D_ARRAY,he,N,ie.width,ie.height,ae.depth,0,ve,De,ie.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{me&&Ee&&t.texStorage2D(s.TEXTURE_2D,Je,N,ce[0].width,ce[0].height);for(let he=0,st=ce.length;he<st;he++)ie=ce[he],y.format!==Vi?ve!==null?me?we&&t.compressedTexSubImage2D(s.TEXTURE_2D,he,0,0,ie.width,ie.height,ve,ie.data):t.compressedTexImage2D(s.TEXTURE_2D,he,N,ie.width,ie.height,0,ie.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):me?we&&t.texSubImage2D(s.TEXTURE_2D,he,0,0,ie.width,ie.height,ve,De,ie.data):t.texImage2D(s.TEXTURE_2D,he,N,ie.width,ie.height,0,ve,De,ie.data)}else if(y.isDataArrayTexture)if(me){if(Ee&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Je,N,ae.width,ae.height,ae.depth),we)if(y.layerUpdates.size>0){let he=qh(ae.width,ae.height,y.format,y.type);for(let st of y.layerUpdates){let ke=ae.data.subarray(st*he/ae.data.BYTES_PER_ELEMENT,(st+1)*he/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,st,ae.width,ae.height,1,ve,De,ke)}y.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,ve,De,ae.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,N,ae.width,ae.height,ae.depth,0,ve,De,ae.data);else if(y.isData3DTexture)me?(Ee&&t.texStorage3D(s.TEXTURE_3D,Je,N,ae.width,ae.height,ae.depth),we&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,ve,De,ae.data)):t.texImage3D(s.TEXTURE_3D,0,N,ae.width,ae.height,ae.depth,0,ve,De,ae.data);else if(y.isFramebufferTexture){if(Ee)if(me)t.texStorage2D(s.TEXTURE_2D,Je,N,ae.width,ae.height);else{let he=ae.width,st=ae.height;for(let ke=0;ke<Je;ke++)t.texImage2D(s.TEXTURE_2D,ke,N,he,st,0,ve,De,null),he>>=1,st>>=1}}else if(y.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let he=s.canvas;if(he.getAttribute("content")!=="drawable"&&he.setAttribute("content","drawable"),ae.hasAttribute("drawable")||ae.setAttribute("drawable",""),ae.parentNode!==he){he.appendChild(ae),u.add(y),he.onpaint=at=>{let Gt=at.changedElements;for(let Ii of u)Gt.includes(Ii.image)&&(Ii.needsUpdate=!0)},he.requestPaint();return}let st;try{st=he.getElementImageDefaultSize(ae)}catch(at){if(at.name!=="InvalidStateError")throw at;he.requestPaint();return}let ke=Math.ceil(st.width),Te=Math.ceil(st.height);if(ke===0||Te===0)return;(Ee||b.__width!==ke||b.__height!==Te)&&(t.texImage2D(s.TEXTURE_2D,0,s.RGBA8,ke,Te,0,s.RGBA,s.UNSIGNED_BYTE,null),b.__width=ke,b.__height=Te),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,ae,{width:ke,height:Te}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ce.length>0){if(me&&Ee){let he=W(ce[0]);t.texStorage2D(s.TEXTURE_2D,Je,N,he.width,he.height)}for(let he=0,st=ce.length;he<st;he++)ie=ce[he],me?we&&t.texSubImage2D(s.TEXTURE_2D,he,0,0,ve,De,ie):t.texImage2D(s.TEXTURE_2D,he,N,ve,De,ie);y.generateMipmaps=!1}else if(me){if(Ee){let he=W(ae);t.texStorage2D(s.TEXTURE_2D,Je,N,he.width,he.height)}we&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ve,De,ae)}else t.texImage2D(s.TEXTURE_2D,0,N,ve,De,ae);E(y)&&y.mipmapsAutoUpdate===!0&&M(le),pe.__version=fe.version,y.onUpdate&&y.onUpdate(y)}b.__version=y.version}function Pe(b,y,k){if(y.image.length!==6)return;let le=ut(b,y),se=y.source;t.bindTexture(s.TEXTURE_CUBE_MAP,b.__webglTexture,s.TEXTURE0+k);let fe=i.get(se);if(se.version!==fe.__version||le===!0){t.activeTexture(s.TEXTURE0+k);let pe=pt.getPrimaries(pt.workingColorSpace),ne=y.colorSpace===En?null:pt.getPrimaries(y.colorSpace),ae=y.colorSpace===En||pe===ne?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let ve=y.isCompressedTexture||y.image[0].isCompressedTexture,De=y.image[0]&&y.image[0].isDataTexture,N=[];for(let Te=0;Te<6;Te++)!ve&&!De?N[Te]=v(y.image[Te],!0,n.maxCubemapSize):N[Te]=De?y.image[Te].image:y.image[Te],N[Te]=L(y,N[Te]);let ie=N[0],ce=a.convert(y.format,y.colorSpace),me=a.convert(y.type),Ee=T(y.internalFormat,ce,me,y.normalized,y.colorSpace),we=y.isVideoTexture!==!0,Je=fe.__version===void 0||le===!0,he=se.dataReady,st=w(y,ie);Ke(s.TEXTURE_CUBE_MAP,y);let ke;if(y.isDepthTexture){if(Ee=x(y.format===rn,y.type),Je)if(we)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,Ee,ie.width,ie.height);else for(let Te=0;Te<6;Te++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Ee,ie.width,ie.height,0,ce,me,null)}else if(ve){we&&Je&&t.texStorage2D(s.TEXTURE_CUBE_MAP,st,Ee,ie.width,ie.height);for(let Te=0;Te<6;Te++){ke=N[Te].mipmaps;for(let at=0;at<ke.length;at++){let Gt=ke[at];y.format!==Vi?ce!==null?we?he&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,at,0,0,Gt.width,Gt.height,ce,Gt.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,at,Ee,Gt.width,Gt.height,0,Gt.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):we?he&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,at,0,0,Gt.width,Gt.height,ce,me,Gt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,at,Ee,Gt.width,Gt.height,0,ce,me,Gt.data)}}}else{if(ke=y.mipmaps,we&&Je){ke.length>0&&st++;let Te=W(N[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,st,Ee,Te.width,Te.height)}for(let Te=0;Te<6;Te++)if(De){we?he&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,N[Te].width,N[Te].height,ce,me,N[Te].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Ee,N[Te].width,N[Te].height,0,ce,me,N[Te].data);for(let at=0;at<ke.length;at++){let Ii=ke[at].image[Te].image;we?he&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,at+1,0,0,Ii.width,Ii.height,ce,me,Ii.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,at+1,Ee,Ii.width,Ii.height,0,ce,me,Ii.data)}}else{we?he&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,ce,me,N[Te]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Ee,ce,me,N[Te]);for(let at=0;at<ke.length;at++){let Gt=ke[at];we?he&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,at+1,0,0,ce,me,Gt.image[Te]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,at+1,Ee,ce,me,Gt.image[Te])}}}E(y)&&y.mipmapsAutoUpdate===!0&&M(s.TEXTURE_CUBE_MAP),fe.__version=se.version,y.onUpdate&&y.onUpdate(y)}b.__version=y.version}function ye(b,y,k,le,se,fe){let pe=a.convert(k.format,k.colorSpace),ne=a.convert(k.type),ae=T(k.internalFormat,pe,ne,k.normalized,k.colorSpace),ve=i.get(y),De=i.get(k);if(De.__renderTarget=y,!ve.__hasExternalTextures){let N=Math.max(1,y.width>>fe),ie=Math.max(1,y.height>>fe);se===s.TEXTURE_3D||se===s.TEXTURE_2D_ARRAY?t.texImage3D(se,fe,ae,N,ie,y.depth,0,pe,ne,null):t.texImage2D(se,fe,ae,N,ie,0,pe,ne,null)}t.bindFramebuffer(s.FRAMEBUFFER,b),A(y)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,le,se,De.__webglTexture,0,P(y)):(se===s.TEXTURE_2D||se>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,le,se,De.__webglTexture,fe),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ye(b,y,k){if(s.bindRenderbuffer(s.RENDERBUFFER,b),y.depthBuffer){let le=y.depthTexture,se=le&&le.isDepthTexture?le.type:null,fe=x(y.stencilBuffer,se),pe=y.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;A(y)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,P(y),fe,y.width,y.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,P(y),fe,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,fe,y.width,y.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,pe,s.RENDERBUFFER,b)}else{let le=y.textures;for(let se=0;se<le.length;se++){let fe=le[se],pe=a.convert(fe.format,fe.colorSpace),ne=a.convert(fe.type),ae=T(fe.internalFormat,pe,ne,fe.normalized,fe.colorSpace);A(y)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,P(y),ae,y.width,y.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,P(y),ae,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,ae,y.width,y.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ne(b,y,k){let le=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,b),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let se=i.get(y.depthTexture);se.__renderTarget=y;let fe=le?y.depthTexture.image[0]:y.depthTexture.image;(!se.__webglTexture||fe.width!==y.width||fe.height!==y.height)&&(fe.width=y.width,fe.height=y.height,y.depthTexture.needsUpdate=!0),le?Se(y.depthTexture,0):ge(y.depthTexture,0);let pe=se.__webglTexture,ne=P(y),ae=le?s.TEXTURE_CUBE_MAP_POSITIVE_X+k:s.TEXTURE_2D,ve=y.depthTexture.format===rn?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(y.depthTexture.format===Ji)A(y)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ve,ae,pe,0,ne):s.framebufferTexture2D(s.FRAMEBUFFER,ve,ae,pe,0);else if(y.depthTexture.format===rn)A(y)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ve,ae,pe,0,ne):s.framebufferTexture2D(s.FRAMEBUFFER,ve,ae,pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function it(b){let y=i.get(b),k=b.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==b.depthTexture){let le=b.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),le){let se=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,le.removeEventListener("dispose",se)};le.addEventListener("dispose",se),y.__depthDisposeCallback=se}y.__boundDepthTexture=le}if(b.depthTexture&&!y.__autoAllocateDepthBuffer)if(k)for(let le=0;le<6;le++)Ne(y.__webglFramebuffer[le],b,le);else b.texture.mipmaps.length>0?Ne(y.__webglFramebuffer[0],b,0):Ne(y.__webglFramebuffer,b,0);else if(k){y.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[le]),y.__webglDepthbuffer[le]===void 0)y.__webglDepthbuffer[le]=s.createRenderbuffer(),Ye(y.__webglDepthbuffer[le],b,!1);else{let se=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,fe=y.__webglDepthbuffer[le];s.bindRenderbuffer(s.RENDERBUFFER,fe),s.framebufferRenderbuffer(s.FRAMEBUFFER,se,s.RENDERBUFFER,fe)}}else if(b.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=s.createRenderbuffer(),Ye(y.__webglDepthbuffer,b,!1);else{let se=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,fe=y.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,fe),s.framebufferRenderbuffer(s.FRAMEBUFFER,se,s.RENDERBUFFER,fe)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function ot(b,y,k){let le=i.get(b);y!==void 0&&ye(le.__webglFramebuffer,b,b.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),k!==void 0&&it(b)}function xt(b){let y=b.texture,k=i.get(b),le=i.get(y);b.addEventListener("dispose",q),F(b);let se=b.textures,fe=b.isWebGLCubeRenderTarget===!0,pe=se.length>1;if(pe||(le.__webglTexture===void 0&&(le.__webglTexture=s.createTexture()),le.__version=y.version,r.memory.textures++),fe){k.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(y.mipmaps.length>0){k.__webglFramebuffer[ne]=[];for(let ae=0;ae<y.mipmaps.length;ae++)k.__webglFramebuffer[ne][ae]=s.createFramebuffer()}else k.__webglFramebuffer[ne]=s.createFramebuffer()}else{if(y.mipmaps.length>0){k.__webglFramebuffer=[];for(let ne=0;ne<y.mipmaps.length;ne++)k.__webglFramebuffer[ne]=s.createFramebuffer()}else k.__webglFramebuffer=s.createFramebuffer();if(pe)for(let ne=0,ae=se.length;ne<ae;ne++){let ve=i.get(se[ne]);ve.__webglTexture===void 0&&(ve.__webglTexture=s.createTexture(),r.memory.textures++)}if(b.samples>0&&A(b)===!1){k.__webglMultisampledFramebuffer=s.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let ne=0;ne<se.length;ne++){let ae=se[ne];k.__webglColorRenderbuffer[ne]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,k.__webglColorRenderbuffer[ne]);let ve=a.convert(ae.format,ae.colorSpace),De=a.convert(ae.type),N=T(ae.internalFormat,ve,De,ae.normalized,ae.colorSpace,b.isXRRenderTarget===!0),ie=P(b);s.renderbufferStorageMultisample(s.RENDERBUFFER,ie,N,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ne,s.RENDERBUFFER,k.__webglColorRenderbuffer[ne])}s.bindRenderbuffer(s.RENDERBUFFER,null),b.depthBuffer&&(k.__webglDepthRenderbuffer=s.createRenderbuffer(),Ye(k.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(fe){t.bindTexture(s.TEXTURE_CUBE_MAP,le.__webglTexture),Ke(s.TEXTURE_CUBE_MAP,y);for(let ne=0;ne<6;ne++)if(y.mipmaps.length>0)for(let ae=0;ae<y.mipmaps.length;ae++)ye(k.__webglFramebuffer[ne][ae],b,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ae);else ye(k.__webglFramebuffer[ne],b,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);E(y)?M(s.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(pe){for(let ne=0,ae=se.length;ne<ae;ne++){let ve=se[ne],De=i.get(ve),N=s.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(N=b.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(N,De.__webglTexture),Ke(N,ve),ye(k.__webglFramebuffer,b,ve,s.COLOR_ATTACHMENT0+ne,N,0),E(ve)&&M(N)}t.unbindTexture()}else{let ne=s.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(ne=b.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ne,le.__webglTexture),Ke(ne,y),y.mipmaps.length>0)for(let ae=0;ae<y.mipmaps.length;ae++)ye(k.__webglFramebuffer[ae],b,y,s.COLOR_ATTACHMENT0,ne,ae);else ye(k.__webglFramebuffer,b,y,s.COLOR_ATTACHMENT0,ne,0);E(y)?M(ne):y.mipmaps.length>0&&s.texParameteri(ne,s.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}b.depthBuffer&&it(b)}function O(b){let y=b.textures;for(let k=0,le=y.length;k<le;k++){let se=y[k];if(E(se)&&se.mipmapsAutoUpdate===!0){let fe=C(b),pe=i.get(se).__webglTexture;t.bindTexture(fe,pe),M(fe),t.unbindTexture()}}}let Dt=[];function Ze(b){if(b.samples>0){if(A(b)===!1){let y=b.textures,k=b.width,le=b.height,se=s.COLOR_BUFFER_BIT,fe=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,pe=i.get(b),ne=y.length>1;if(ne)for(let ve=0;ve<y.length;ve++)t.bindFramebuffer(s.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ve,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,pe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ve,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer),b.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let ve=0;ve<y.length;ve++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(se|=s.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(se|=s.STENCIL_BUFFER_BIT)),ne){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,pe.__webglColorRenderbuffer[ve]);let De=i.get(y[ve]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,De,0)}s.blitFramebuffer(0,0,k,le,0,0,k,le,se,s.NEAREST),o===!0&&(Dt.length=0,Dt.push(s.COLOR_ATTACHMENT0+ve),b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&Dt.push(fe),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Dt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ne)for(let ve=0;ve<y.length;ve++){t.bindFramebuffer(s.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ve,s.RENDERBUFFER,pe.__webglColorRenderbuffer[ve]);let De=i.get(y[ve]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,pe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ve,s.TEXTURE_2D,De,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&o){let y=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[y])}}}function P(b){return Math.min(n.maxSamples,b.samples)}function A(b){let y=i.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function D(b){let y=r.render.frame;h.get(b)!==y&&(h.set(b,y),b.update())}function L(b,y){let k=b.colorSpace,le=b.format,se=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||k!==Ta&&k!==En&&(pt.getTransfer(k)===bt?(le!==Vi||se!==yi)&&je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xe("WebGLTextures: Unsupported texture color space:",k)),y}function W(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(c.width=b.naturalWidth||b.width,c.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(c.width=b.displayWidth,c.height=b.displayHeight):(c.width=b.width,c.height=b.height),c}this.allocateTextureUnit=et,this.resetTextureUnits=re,this.getTextureUnits=_e,this.setTextureUnits=Re,this.setTexture2D=ge,this.setTexture2DArray=Le,this.setTexture3D=Ve,this.setTextureCube=Se,this.rebindTextures=ot,this.setupRenderTarget=xt,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=Ze,this.setupDepthRenderbuffer=it,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=A,this.dispose=$}function L_(s,e){function t(i,n=En){let a,r=pt.getTransfer(n);if(i===yi)return s.UNSIGNED_BYTE;if(i===al)return s.UNSIGNED_SHORT_4_4_4_4;if(i===rl)return s.UNSIGNED_SHORT_5_5_5_1;if(i===Lh)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Dh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ph)return s.BYTE;if(i===Ih)return s.SHORT;if(i===ea)return s.UNSIGNED_SHORT;if(i===sl)return s.INT;if(i===Hi)return s.UNSIGNED_INT;if(i===mi)return s.FLOAT;if(i===Gi)return s.HALF_FLOAT;if(i===Nh)return s.ALPHA;if(i===Uh)return s.RGB;if(i===Vi)return s.RGBA;if(i===Ji)return s.DEPTH_COMPONENT;if(i===rn)return s.DEPTH_STENCIL;if(i===ol)return s.RED;if(i===ll)return s.RED_INTEGER;if(i===kn)return s.RG;if(i===cl)return s.RG_INTEGER;if(i===hl)return s.RGBA_INTEGER;if(i===ur||i===dr||i===fr||i===pr)if(r===bt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===ur)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===dr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===fr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===pr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===ur)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===dr)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===fr)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===pr)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ul||i===dl||i===fl||i===pl)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===ul)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===dl)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===fl)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===pl)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ml||i===gl||i===xl||i===_l||i===yl||i===mr||i===vl)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===ml||i===gl)return r===bt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===xl)return r===bt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===_l)return a.COMPRESSED_R11_EAC;if(i===yl)return a.COMPRESSED_SIGNED_R11_EAC;if(i===mr)return a.COMPRESSED_RG11_EAC;if(i===vl)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===bl||i===Ml||i===Sl||i===El||i===wl||i===Tl||i===Al||i===Cl||i===Rl||i===Pl||i===Il||i===Ll||i===Dl||i===Nl)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===bl)return r===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ml)return r===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Sl)return r===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===El)return r===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===wl)return r===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Tl)return r===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Al)return r===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Cl)return r===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Rl)return r===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Pl)return r===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Il)return r===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ll)return r===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Dl)return r===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Nl)return r===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ul||i===Fl||i===Ol)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===Ul)return r===bt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Fl)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ol)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Bl||i===zl||i===gr||i===kl)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===Bl)return a.COMPRESSED_RED_RGTC1_EXT;if(i===zl)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===gr)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===kl)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===hs?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:t}}var D_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,N_=`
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

}`,ru=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Ga(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new sn({vertexShader:D_,fragmentShader:N_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new He(new ki(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ou=class extends Ki{constructor(e,t){super();let i=this,n=null,a=1,r=null,l="local-floor",o=1,c=null,h=null,u=null,d=null,p=null,f=null,_=typeof XRWebGLBinding<"u",m=new ru,g={},v=t.getContextAttributes(),E=null,M=null,C=[],T=[],x=new de,w=null,F=null,I=new kt;I.viewport=new Et;let z=new kt;z.viewport=new Et;let q=[I,z],H=new Qo,X=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ge=C[Z];return ge===void 0&&(ge=new ks,C[Z]=ge),ge.getTargetRaySpace()},this.getControllerGrip=function(Z){let ge=C[Z];return ge===void 0&&(ge=new ks,C[Z]=ge),ge.getGripSpace()},this.getHand=function(Z){let ge=C[Z];return ge===void 0&&(ge=new ks,C[Z]=ge),ge.getHandSpace()};function te(Z){let ge=T.indexOf(Z.inputSource);if(ge===-1)return;let Le=C[ge];Le!==void 0&&(Le.update(Z.inputSource,Z.frame,c||r),Le.dispatchEvent({type:Z.type,data:Z.inputSource}))}function G(){n.removeEventListener("select",te),n.removeEventListener("selectstart",te),n.removeEventListener("selectend",te),n.removeEventListener("squeeze",te),n.removeEventListener("squeezestart",te),n.removeEventListener("squeezeend",te),n.removeEventListener("end",G),n.removeEventListener("inputsourceschange",K);for(let Z=0;Z<C.length;Z++){let ge=T[Z];ge!==null&&(T[Z]=null,C[Z].disconnect(ge))}X=null,$=null,m.reset();for(let Z in g)delete g[Z];if(e.setRenderTarget(E),p=null,d=null,u=null,n=null,M=null,et.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(x.width,x.height,!1),F!==null){let Z=F.camera;Z.fov=F.fov,Z.zoom=F.zoom,Z.updateProjectionMatrix(),F=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){a=Z,i.isPresenting===!0&&je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){l=Z,i.isPresenting===!0&&je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(n,t)),u},this.getFrame=function(){return f},this.getSession=function(){return n},this.setSession=async function(Z){if(n=Z,n!==null){if(E=e.getRenderTarget(),n.addEventListener("select",te),n.addEventListener("selectstart",te),n.addEventListener("selectend",te),n.addEventListener("squeeze",te),n.addEventListener("squeezestart",te),n.addEventListener("squeezeend",te),n.addEventListener("end",G),n.addEventListener("inputsourceschange",K),v.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Le=null,Ve=null,Se=null;v.depth&&(Se=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Le=v.stencil?rn:Ji,Ve=v.stencil?hs:Hi);let ze={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:a};u=this.getBinding(),d=u.createProjectionLayer(ze),n.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new Si(d.textureWidth,d.textureHeight,{format:Vi,type:yi,depthTexture:new yn(d.textureWidth,d.textureHeight,Ve,void 0,void 0,void 0,void 0,void 0,void 0,Le),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Le={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(n,t,Le),n.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new Si(p.framebufferWidth,p.framebufferHeight,{format:Vi,type:yi,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(o),c=null,r=await n.requestReferenceSpace(l),et.setContext(n),et.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function K(Z){for(let ge=0;ge<Z.removed.length;ge++){let Le=Z.removed[ge],Ve=T.indexOf(Le);Ve>=0&&(T[Ve]=null,C[Ve].disconnect(Le))}for(let ge=0;ge<Z.added.length;ge++){let Le=Z.added[ge],Ve=T.indexOf(Le);if(Ve===-1){for(let ze=0;ze<C.length;ze++)if(ze>=T.length){T.push(Le),Ve=ze;break}else if(T[ze]===null){T[ze]=Le,Ve=ze;break}if(Ve===-1)break}let Se=C[Ve];Se&&Se.connect(Le)}}function ee(Z,ge){ge===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ge.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(n===null)return;let ge=Z.near,Le=Z.far;m.texture!==null&&(m.depthNear>0&&(ge=m.depthNear),m.depthFar>0&&(Le=m.depthFar)),H.near=z.near=I.near=ge,H.far=z.far=I.far=Le,(X!==H.near||$!==H.far)&&(n.updateRenderState({depthNear:H.near,depthFar:H.far}),X=H.near,$=H.far),H.layers.mask=Z.layers.mask|6,I.layers.mask=H.layers.mask&-5,z.layers.mask=H.layers.mask&-3;let Ve=Z.parent,Se=H.cameras;ee(H,Ve);for(let ze=0;ze<Se.length;ze++)ee(Se[ze],Ve);H.projectionMatrix.copy(I.projectionMatrix),H.projectionMatrixInverse.copy(I.projectionMatrixInverse),F===null&&Z.isPerspectiveCamera&&(F={camera:Z,fov:Z.fov,zoom:Z.zoom}),re(Z,H,Ve)};function re(Z,ge,Le){Le===null?Z.matrix.copy(ge.matrixWorld):(Z.matrix.copy(Le.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ge.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ge.projectionMatrix),Z.projectionMatrixInverse.copy(ge.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Pa*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(d===null&&p===null))return o},this.setFoveation=function(Z){o=Z,d!==null&&(d.fixedFoveation=Z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(H)},this.getCameraTexture=function(Z){return g[Z]};let _e=null;function Re(Z,ge){if(h=ge.getViewerPose(c||r),f=ge,h!==null){let Le=h.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let Ve=!1;Le.length!==H.cameras.length&&(H.cameras.length=0,Ve=!0);for(let Ge=0;Ge<Le.length;Ge++){let Ke=Le[Ge],ut=null;if(p!==null)ut=p.getViewport(Ke);else{let xe=u.getViewSubImage(d,Ke);ut=xe.viewport,Ge===0&&(e.setRenderTargetTextures(M,xe.colorTexture,xe.depthStencilTexture),e.setRenderTarget(M))}let oe=q[Ge];oe===void 0&&(oe=new kt,oe.layers.enable(Ge),oe.viewport=new Et,q[Ge]=oe),oe.matrix.fromArray(Ke.transform.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.projectionMatrix.fromArray(Ke.projectionMatrix),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert(),oe.viewport.set(ut.x,ut.y,ut.width,ut.height),Ge===0&&(H.matrix.copy(oe.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),Ve===!0&&H.cameras.push(oe)}let Se=n.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&_){u=i.getBinding();let Ge=u.getDepthInformation(Le[0]);Ge&&Ge.isValid&&Ge.texture&&m.init(Ge,n.renderState)}if(Se&&Se.includes("camera-access")&&_){e.state.unbindTexture(),u=i.getBinding();for(let Ge=0;Ge<Le.length;Ge++){let Ke=Le[Ge].camera;if(Ke){let ut=g[Ke];ut||(ut=new Ga,g[Ke]=ut);let oe=u.getCameraImage(Ke);ut.sourceTexture=oe}}}}for(let Le=0;Le<C.length;Le++){let Ve=T[Le],Se=C[Le];Ve!==null&&Se!==void 0&&Se.update(Ve,ge,c||r)}_e&&_e(Z,ge),ge.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ge}),f=null}let et=new kf;et.setAnimationLoop(Re),this.setAnimationLoop=function(Z){_e=Z},this.dispose=function(){}}},U_=new dt,Zf=new tt;Zf.set(-1,0,0,0,1,0,0,0,1);function F_(s,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,Gh(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function n(m,g,v,E,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?a(m,g):g.isMeshLambertMaterial?(a(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(a(m,g),u(m,g)):g.isMeshPhongMaterial?(a(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(a(m,g),d(m,g),g.isMeshPhysicalMaterial&&p(m,g,M)):g.isMeshMatcapMaterial?(a(m,g),f(m,g)):g.isMeshDepthMaterial?a(m,g):g.isMeshDistanceMaterial?(a(m,g),_(m,g)):g.isMeshNormalMaterial?a(m,g):g.isLineBasicMaterial?(r(m,g),g.isLineDashedMaterial&&l(m,g)):g.isPointsMaterial?o(m,g,v,E):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function a(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===ei&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===ei&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=e.get(g),E=v.envMap,M=v.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(U_.makeRotationFromEuler(M)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Zf),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function r(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function l(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function o(m,g,v,E){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=E*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function p(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===ei&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function f(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let v=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function O_(s,e,t,i){let n={},a={};function r(v,E){let M=E.program;i.uniformBlockBinding(v,M,n[v.id])}function l(v,E){let M=n[v.id];M===void 0&&(f(v),M=o(v),n[v.id]=M,v.addEventListener("dispose",m));let C=E.program;i.updateUBOMapping(v,C);let T=e.render.frame;a[v.id]!==T&&(c(v),a[v.id]=T)}function o(v){let E=s.createBuffer(),M=v.__size,C=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,E),s.bufferData(s.UNIFORM_BUFFER,M,C),s.bindBuffer(s.UNIFORM_BUFFER,null),E}function c(v){let E=n[v.id],M=v.uniforms,C=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,E);for(let T=0,x=M.length;T<x;T++){let w=M[T];if(Array.isArray(w))for(let F=0,I=w.length;F<I;F++)h(w[F],T,F,C);else h(w,T,0,C)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(v,E,M,C){if(d(v,E,M,C)===!0){let T=v.__offset,x=v.value;if(Array.isArray(x)){let w=0;for(let F=0;F<x.length;F++){let I=x[F],z=_(I,!0);u(I,v.__data,w),w+=z.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,T,v.__data)}}function u(v,E,M){typeof v=="number"||typeof v=="boolean"?E[M]=v:v.isMatrix3?(E[M]=v.elements[0],E[M+1]=v.elements[1],E[M+2]=v.elements[2],E[M+3]=0,E[M+4]=v.elements[3],E[M+5]=v.elements[4],E[M+6]=v.elements[5],E[M+7]=0,E[M+8]=v.elements[6],E[M+9]=v.elements[7],E[M+10]=v.elements[8],E[M+11]=0):ArrayBuffer.isView(v)?E.set(v.subarray(0,E.length-M),M):v.toArray(E,M)}function d(v,E,M,C){let T=v.value,x=E+"_"+M;if(Array.isArray(T)){C[x]===void 0&&(C[x]=[]);let w=C[x],F=!1;for(let I=0;I<T.length;I++)p(T[I],w,I)===!0&&(F=!0);return F}return p(T,C,x)}function p(v,E,M){if(E[M]===void 0)return typeof v=="number"||typeof v=="boolean"?E[M]=v:ArrayBuffer.isView(v)?E[M]=v.slice():E[M]=v.clone(),!0;{let C=E[M];if(typeof v=="number"||typeof v=="boolean"){if(C!==v)return E[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(C.equals(v)===!1)return C.copy(v),!0}}return!1}function f(v){let E=v.uniforms,M=0,C=16;for(let x=0,w=E.length;x<w;x++){let F=Array.isArray(E[x])?E[x]:[E[x]];for(let I=0,z=F.length;I<z;I++){let q=F[I],H=Array.isArray(q.value)?q.value:[q.value],X=Array.isArray(E[x])||Array.isArray(q.value),$=M;for(let G=0,K=H.length;G<K;G++){let ee=H[G],re=_(ee,X),_e=M%C,Re=_e%re.boundary,et=_e+Re;M+=Re,et!==0&&C-et<re.storage&&(M+=C-et),G===0&&($=M),M+=re.storage}let te=q.type==="int"?Int32Array:q.type==="uint"?Uint32Array:Float32Array;q.__data=new te((M-$)/Float32Array.BYTES_PER_ELEMENT),q.__offset=$}}let T=M%C;return T>0&&(M+=C-T),v.__size=M,v.__cache={},this}function _(v,E){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):je("WebGLRenderer: Unsupported uniform value type.",v),E===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(v){let E=v.target;E.removeEventListener("dispose",m),s.deleteBuffer(n[E.id]),delete n[E.id],delete a[E.id]}function g(){for(let v in n)s.deleteBuffer(n[v]);n={},a={}}return{bind:r,update:l,dispose:g}}var B_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),on=null;function z_(){return on===null&&(on=new Fa(B_,16,16,kn,Gi),on.name="DFG_LUT",on.minFilter=fi,on.magFilter=fi,on.wrapS=$i,on.wrapT=$i,on.generateMipmaps=!1,on.needsUpdate=!0),on}var ia=class{constructor(e={}){let{canvas:t=sf(),context:i=null,depth:n=!0,stencil:a=!1,alpha:r=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:p=yi}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=r;let _=p,m=new Set([hl,cl,ll]),g=new Set([yi,Hi,ea,hs,al,rl]),v=new Uint32Array(4),E=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,T=null,x=[],w=[],F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=an,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,z=!1,q=null,H=null,X=null,$=null;this._outputColorSpace=di;let te=0,G=0,K=null,ee=-1,re=null,_e=new Et,Re=new Et,et=null,Z=new Ie(0),ge=0,Le=t.width,Ve=t.height,Se=1,ze=null,Mt=null,Ge=new Et(0,0,Le,Ve),Ke=new Et(0,0,Le,Ve),ut=!1,oe=new Dn,xe=new Po,ue=!1,Pe=!1,ye=new dt,Ye=new U,Ne=new Et,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ot=!1;function xt(){return K===null?Se:1}let O=i;function Dt(S,B){return t.getContext(S,B)}let Ze,P,A,D,L,W,b,y,k,le,se,fe,pe,ne,ae,ve,De,N,ie,ce,me,Ee,we;try{let S={alpha:!0,depth:n,stencil:a,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",st,!1),t.addEventListener("webglcontextrestored",ke,!1),t.addEventListener("webglcontextcreationerror",Te,!1),O===null){let B="webgl2";if(O=Dt(B,S),O===null)throw Dt(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Je()}catch(S){throw t.removeEventListener("webglcontextlost",st,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),Xe("WebGLRenderer: "+S.message),S}function Je(){Ze=new Zx(O),Ze.init(),me=new L_(O,Ze),P=new zx(O,Ze,e,me),A=new P_(O,Ze),P.reversedDepthBuffer&&d&&A.buffers.depth.setReversed(!0),H=O.createFramebuffer(),X=O.createFramebuffer(),$=O.createFramebuffer(),D=new Qx(O),L=new g_,W=new I_(O,Ze,A,L,P,me,D),b=new $x(I),y=new Km(O),Ee=new Ox(O,y),k=new Jx(O,y,D,Ee),le=new t1(O,k,y,Ee,D),N=new e1(O,P,W),ae=new kx(L),se=new m_(I,b,Ze,P,Ee,ae),fe=new F_(I,L),pe=new __,ne=new E_(Ze),De=new Fx(I,b,A,le,f,o),ve=new R_(I,le,P),we=new O_(O,D,P,A),ie=new Bx(O,Ze,D),ce=new Kx(O,Ze,D),D.programs=se.programs,I.capabilities=P,I.extensions=Ze,I.properties=L,I.renderLists=pe,I.shadowMap=ve,I.state=A,I.info=D}_!==yi&&(F=new n1(_,t.width,t.height,l,n,a));let he=new ou(I,O);this.xr=he,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let S=Ze.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Ze.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(S){S===void 0||S===Se||(Se=S,this.setSize(Le,Ve,!1))},this.getSize=function(S){return S.set(Le,Ve)},this.setSize=function(S,B,Q=!0){if(he.isPresenting){je("WebGLRenderer: Can't change size while VR device is presenting.");return}Le=S,Ve=B,t.width=Math.floor(S*Se),t.height=Math.floor(B*Se),Q===!0&&(t.style.width=S+"px",t.style.height=B+"px"),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,S,B)},this.getDrawingBufferSize=function(S){return S.set(Le*Se,Ve*Se).floor()},this.setDrawingBufferSize=function(S,B,Q){Le=S,Ve=B,Se=Q,t.width=Math.floor(S*Q),t.height=Math.floor(B*Q),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,S,B)},this.setEffects=function(S){if(_===yi){Xe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let B=0;B<S.length;B++)if(S[B].isOutputPass===!0){je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(_e)},this.getViewport=function(S){return S.copy(Ge)},this.setViewport=function(S,B,Q,Y){S.isVector4?Ge.set(S.x,S.y,S.z,S.w):Ge.set(S,B,Q,Y),A.viewport(_e.copy(Ge).multiplyScalar(xt()).round())},this.getScissor=function(S){return S.copy(Ke)},this.setScissor=function(S,B,Q,Y){S.isVector4?Ke.set(S.x,S.y,S.z,S.w):Ke.set(S,B,Q,Y),A.scissor(Re.copy(Ke).multiplyScalar(xt()).round())},this.getScissorTest=function(){return ut},this.setScissorTest=function(S){A.setScissorTest(ut=S)},this.setOpaqueSort=function(S){ze=S},this.setTransparentSort=function(S){Mt=S},this.getClearColor=function(S){return S.copy(De.getClearColor())},this.setClearColor=function(){De.setClearColor(...arguments)},this.getClearAlpha=function(){return De.getClearAlpha()},this.setClearAlpha=function(){De.setClearAlpha(...arguments)},this.clear=function(S=!0,B=!0,Q=!0){let Y=0;if(S){let j=!1;if(K!==null){let be=K.texture.format;j=m.has(be)}if(j){let be=K.texture.type,Ue=g.has(be),Me=De.getClearColor(),Ce=De.getClearAlpha(),We=Me.r,Qe=Me.g,ft=Me.b;Ue?(v[0]=We,v[1]=Qe,v[2]=ft,v[3]=Ce,O.clearBufferuiv(O.COLOR,0,v)):(E[0]=We,E[1]=Qe,E[2]=ft,E[3]=Ce,O.clearBufferiv(O.COLOR,0,E))}else Y|=O.COLOR_BUFFER_BIT}B&&(Y|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(Y|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&O.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),q=S},this.dispose=function(){t.removeEventListener("webglcontextlost",st,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),F!==null&&F.dispose(),De.dispose(),pe.dispose(),ne.dispose(),W.dispose(),L.dispose(),b.dispose(),le.dispose(),k.dispose(),Ee.dispose(),we.dispose(),se.dispose(),he.dispose(),he.removeEventListener("sessionstart",wu),he.removeEventListener("sessionend",Tu),Xn.stop()};function st(S){S.preventDefault(),Ra("WebGLRenderer: Context Lost."),z=!0}function ke(){Ra("WebGLRenderer: Context Restored."),z=!1;let S=D.autoReset,B=ve.enabled,Q=ve.autoUpdate,Y=ve.needsUpdate,j=ve.type;Je(),D.autoReset=S,ve.enabled=B,ve.autoUpdate=Q,ve.needsUpdate=Y,ve.type=j}function Te(S){Xe("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function at(S){let B=S.target;B.removeEventListener("dispose",at),Gt(B)}function Gt(S){Ii(S),L.remove(S)}function Ii(S){let B=L.get(S).programs;B!==void 0&&(B.forEach(function(Q){se.releaseProgram(Q)}),(S.isShaderMaterial||S.isNodeMaterial)&&se.releaseShaderCache(S))}this.renderBufferDirect=function(S,B,Q,Y,j,be){B===null&&(B=it);let Ue=j.isMesh&&j.matrixWorld.determinantAffine()<0,Me=Np(S,B,Q,Y,j);A.setMaterial(Y,Ue);let Ce=Q.index,We=1;if(Y.wireframe===!0){if(Ce=k.getWireframeAttribute(Q),Ce===void 0)return;We=2}let Qe=Q.drawRange,ft=Q.attributes.position,Be=Qe.start*We,lt=(Qe.start+Qe.count)*We;be!==null&&(Be=Math.max(Be,be.start*We),lt=Math.min(lt,(be.start+be.count)*We)),Ce!==null?(Be=Math.max(Be,0),lt=Math.min(lt,Ce.count)):ft!=null&&(Be=Math.max(Be,0),lt=Math.min(lt,ft.count));let Bt=lt-Be;if(Bt<0||Bt===1/0)return;Ee.setup(j,Y,Me,Q,Ce);let At,St=ie;if(Ce!==null&&(At=y.get(Ce),St=ce,St.setIndex(At)),j.isMesh)Y.wireframe===!0?(A.setLineWidth(Y.wireframeLinewidth*xt()),St.setMode(O.LINES)):St.setMode(O.TRIANGLES);else if(j.isLine){let ni=Y.linewidth;ni===void 0&&(ni=1),A.setLineWidth(ni*xt()),j.isLineSegments?St.setMode(O.LINES):j.isLineLoop?St.setMode(O.LINE_LOOP):St.setMode(O.LINE_STRIP)}else j.isPoints?St.setMode(O.POINTS):j.isSprite&&St.setMode(O.TRIANGLES);if(j.isBatchedMesh)if(Ze.get("WEBGL_multi_draw"))St.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let ni=j._multiDrawStarts,Fe=j._multiDrawCounts,hi=j._multiDrawCount,yt=Ce?y.get(Ce).bytesPerElement:1,Yn=L.get(Y).currentProgram.getUniforms();for(let si=0;si<hi;si++)Yn.setValue(O,"_gl_DrawID",si),St.render(ni[si]/yt,Fe[si])}else if(j.isInstancedMesh)St.renderInstances(Be,Bt,j.count);else if(Q.isInstancedBufferGeometry){let ni=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Fe=Math.min(Q.instanceCount,ni);St.renderInstances(Be,Bt,Fe)}else St.render(Be,Bt)};function Eu(S,B,Q,Y){q!==null&&S.isNodeMaterial&&q.setObject(Y,S),ue===!0&&ae.setState(S,Q,!1),S.transparent===!0&&S.side===_i&&S.forceSinglePass===!1?(S.side=ei,S.needsUpdate=!0,ua(S,B,Y),S.side=Bn,S.needsUpdate=!0,ua(S,B,Y),S.side=_i):ua(S,B,Y)}this.compile=function(S,B,Q=null){Q===null&&(Q=S),q!==null&&q.renderStart(S,B,Q),T=ne.get(Q),T.init(B),w.push(T),Q.traverseVisible(function(j){j.isLight&&j.layers.test(B.layers)&&(T.pushLight(j),j.castShadow&&T.pushShadow(j))}),S!==Q&&S.traverseVisible(function(j){j.isLight&&j.layers.test(B.layers)&&(T.pushLight(j),j.castShadow&&T.pushShadow(j))}),T.setupLights(),q!==null&&q.updateLights(T.state.lightsArray),Pe=this.localClippingEnabled,ue=ae.init(this.clippingPlanes,Pe),ue===!0&&ae.setGlobalState(this.clippingPlanes,B),q!==null&&ve.render(T.state.shadowsArray,Q,B);let Y=new Set;return S.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let be=j.material;if(be)if(Array.isArray(be))for(let Ue=0;Ue<be.length;Ue++){let Me=be[Ue];Eu(Me,Q,B,j),Y.add(Me)}else Eu(be,Q,B,j),Y.add(be)}),T=w.pop(),q!==null&&q.renderEnd(),Y},this.compileAsync=function(S,B,Q=null){let Y=this.compile(S,B,Q);return new Promise(j=>{function be(){if(Y.forEach(function(Ue){let Ce=L.get(Ue).currentProgram;(Ce===void 0||Ce.isReady())&&Y.delete(Ue)}),Y.size===0){j(S);return}setTimeout(be,10)}Ze.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let Sc=null;function Lp(S){Sc&&Sc(S)}function wu(){Xn.stop()}function Tu(){Xn.start()}let Xn=new kf;Xn.setAnimationLoop(Lp),typeof self<"u"&&Xn.setContext(self),this.setAnimationLoop=function(S){Sc=S,he.setAnimationLoop(S),S===null?Xn.stop():Xn.start()},he.addEventListener("sessionstart",wu),he.addEventListener("sessionend",Tu),this.render=function(S,B){if(B!==void 0&&B.isCamera!==!0){Xe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;q!==null&&q.renderStart(S,B);let Q=he.enabled===!0&&he.isPresenting===!0,Y=F!==null&&(K===null||Q)&&F.begin(I,K);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(he.cameraAutoUpdate===!0&&he.updateCamera(B),B=he.getCamera()),S.isScene===!0&&S.onBeforeRender(I,S,B,K),T=ne.get(S,w.length),T.init(B),T.state.textureUnits=W.getTextureUnits(),w.push(T),ye.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?xe.setFromArrayCamera(B):oe.setFromProjectionMatrix(ye,Ci,B.reversedDepth),Pe=this.localClippingEnabled,ue=ae.init(this.clippingPlanes,Pe),C=pe.get(S,x.length),C.init(),x.push(C),this.info.render.frame++,he.enabled===!0&&he.isPresenting===!0){let Ue=I.xr.getDepthSensingMesh();Ue!==null&&Ec(Ue,B,-1/0,I.sortObjects)}Ec(S,B,0,I.sortObjects),C.finish(),q!==null&&q.updateLights(T.state.lightsArray),I.sortObjects===!0&&C.sort(ze,Mt),ot=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,ot&&De.addToRenderList(C,S),this.info.autoReset===!0&&this.info.reset(),ue===!0&&ae.beginShadows();let j=T.state.shadowsArray;if(ve.render(j,S,B),ue===!0&&ae.endShadows(),(Y&&F.hasRenderPass())===!1){let Ue=C.opaque,Me=C.transmissive;if(T.setupLights(),B.isArrayCamera){let Ce=B.cameras;if(Me.length>0)for(let We=0,Qe=Ce.length;We<Qe;We++){let ft=Ce[We];Cu(Ue,Me,S,ft)}ot&&De.render(S);for(let We=0,Qe=Ce.length;We<Qe;We++){let ft=Ce[We];Au(C,S,ft,ft.viewport)}}else Me.length>0&&Cu(Ue,Me,S,B),ot&&De.render(S),Au(C,S,B)}K!==null&&G===0&&(W.updateMultisampleRenderTarget(K),W.updateRenderTargetMipmap(K)),Y&&F.end(I),S.isScene===!0&&S.onAfterRender(I,S,B),Ee.resetDefaultState(),ee=-1,re=null,w.pop(),w.length>0?(T=w[w.length-1],W.setTextureUnits(T.state.textureUnits),ue===!0&&ae.setGlobalState(I.clippingPlanes,T.state.camera)):T=null,x.pop(),x.length>0?C=x[x.length-1]:C=null,q!==null&&q.renderEnd()};function Ec(S,B,Q,Y){if(S.visible===!1)return;if(S.layers.test(B.layers)){if(S.isGroup)Q=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(B);else if(S.isLight)T.pushLight(S),S.castShadow&&T.pushShadow(S);else if(S.isSprite){let Ue=B.isArrayCamera?xe:oe;if(!S.frustumCulled||S.intersectsFrustum(Ue)){Y&&Ne.setFromMatrixPosition(S.matrixWorld).applyMatrix4(ye);let Me=le.update(S),Ce=S.material;Ce.visible&&C.push(S,Me,Ce,Q,Ne.z,null,B)}}else if(S.isMesh||S.isLine||S.isPoints){let Ue=B.isArrayCamera?xe:oe;if(!S.frustumCulled||S.intersectsFrustum(Ue)){let Me=le.update(S),Ce=S.material;if(Y&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ne.copy(S.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),Ne.copy(Me.boundingSphere.center)),Ne.applyMatrix4(S.matrixWorld).applyMatrix4(ye)),Array.isArray(Ce)){let We=Me.groups;for(let Qe=0,ft=We.length;Qe<ft;Qe++){let Be=We[Qe],lt=Ce[Be.materialIndex];lt&&lt.visible&&C.push(S,Me,lt,Q,Ne.z,Be,B)}}else Ce.visible&&C.push(S,Me,Ce,Q,Ne.z,null,B)}}}let be=S.children;for(let Ue=0,Me=be.length;Ue<Me;Ue++)Ec(be[Ue],B,Q,Y)}function Au(S,B,Q,Y){let{opaque:j,transmissive:be,transparent:Ue}=S;T.setupLightsView(Q),ue===!0&&ae.setGlobalState(I.clippingPlanes,Q),Y&&A.viewport(_e.copy(Y)),j.length>0&&Ar(j,B,Q),be.length>0&&Ar(be,B,Q),Ue.length>0&&Ar(Ue,B,Q),A.buffers.depth.setTest(!0),A.buffers.depth.setMask(!0),A.buffers.color.setMask(!0),A.setPolygonOffset(!1)}function Cu(S,B,Q,Y){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[Y.id]===void 0){let Be=Ze.has("EXT_color_buffer_half_float")||Ze.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[Y.id]=new Si(1,1,{generateMipmaps:!0,type:Be?Gi:yi,minFilter:cs,samples:Math.max(4,P.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pt.workingColorSpace})}let be=T.state.transmissionRenderTarget[Y.id],Ue=Y.viewport||_e;be.setSize(Ue.z*I.transmissionResolutionScale,Ue.w*I.transmissionResolutionScale);let Me=I.getRenderTarget(),Ce=I.getActiveCubeFace(),We=I.getActiveMipmapLevel();I.setRenderTarget(be),I.getClearColor(Z),ge=I.getClearAlpha(),ge<1&&I.setClearColor(16777215,.5),I.clear(),ot&&De.render(Q);let Qe=I.toneMapping;I.toneMapping=an;let ft=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),T.setupLightsView(Y),ue===!0&&ae.setGlobalState(I.clippingPlanes,Y),Ar(S,Q,Y),W.updateMultisampleRenderTarget(be),W.updateRenderTargetMipmap(be),Ze.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let lt=0,Bt=B.length;lt<Bt;lt++){let At=B[lt],{object:St,geometry:ni,material:Fe,group:hi}=At;if(Fe.side===_i&&St.layers.test(Y.layers)){let yt=Fe.side;Fe.side=ei,Fe.needsUpdate=!0,Ru(St,Q,Y,ni,Fe,hi),Fe.side=yt,Fe.needsUpdate=!0,Be=!0}}Be===!0&&(W.updateMultisampleRenderTarget(be),W.updateRenderTargetMipmap(be))}I.setRenderTarget(Me,Ce,We),I.setClearColor(Z,ge),ft!==void 0&&(Y.viewport=ft),I.toneMapping=Qe}function Ar(S,B,Q){let Y=B.isScene===!0?B.overrideMaterial:null;for(let j=0,be=S.length;j<be;j++){let Ue=S[j],{object:Me,geometry:Ce,group:We}=Ue,Qe=Ue.material;Qe.allowOverride===!0&&Y!==null&&(Qe=Y),Me.layers.test(Q.layers)&&Ru(Me,B,Q,Ce,Qe,We)}}function Ru(S,B,Q,Y,j,be){q!==null&&j.isNodeMaterial&&q.setObject(S,j),S.onBeforeRender(I,B,Q,Y,j,be),S.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),j.onBeforeRender(I,B,Q,Y,S,be),j.transparent===!0&&j.side===_i&&j.forceSinglePass===!1?(j.side=ei,j.needsUpdate=!0,I.renderBufferDirect(Q,B,Y,j,S,be),j.side=Bn,j.needsUpdate=!0,I.renderBufferDirect(Q,B,Y,j,S,be),j.side=_i):I.renderBufferDirect(Q,B,Y,j,S,be),S.onAfterRender(I,B,Q,Y,j,be)}function Pu(S){let B=0;for(let Q of S)Q.texture!==null&&B++;return B}function ua(S,B,Q){B.isScene!==!0&&(B=it);let Y=L.get(S),j=T.state.lights,be=T.state.shadowsArray,Ue=j.state.version,Me=se.getParameters(S,j.state,be,B,Q,T.state.lightProbeGridArray),Ce=se.getProgramCacheKey(Me),We=Y.programs;Y.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?B.environment:null,Y.fog=B.fog;let Qe=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;Y.envMap=b.get(S.envMap||Y.environment,Qe),Y.envMapRotation=Y.environment!==null&&S.envMap===null?B.environmentRotation:S.envMapRotation,We===void 0&&(S.addEventListener("dispose",at),We=new Map,Y.programs=We,Y.programVariants=new Map);let ft=We.get(Ce);if(ft!==void 0){if(Y.currentProgram===ft&&Y.lightsStateVersion===Ue)return Lu(S,Me),ft}else Me.uniforms=se.getUniforms(S),q!==null&&S.isNodeMaterial&&q.build(S,Q,Me),S.onBeforeCompile(Me,I),ft=se.acquireProgram(Me,Ce),We.set(Ce,ft),Y.uniforms=Me.uniforms;let Be=Y.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Be.clippingPlanes=ae.uniform),Lu(S,Me),Y.needsLights=Fp(S),Y.lightsStateVersion=Ue,Y.needsLights&&(Be.ambientLightColor.value=j.state.ambient,Be.sunLights.value=j.state.sun,Be.sunLightShadows.value=j.state.sunShadow,Be.directionalLights.value=j.state.directional,Be.directionalLightShadows.value=j.state.directionalShadow,Be.spotLights.value=j.state.spot,Be.spotLightShadows.value=j.state.spotShadow,Be.rectAreaLights.value=j.state.rectArea,Be.ltc_1.value=j.state.rectAreaLTC1,Be.ltc_2.value=j.state.rectAreaLTC2,Be.pointLights.value=j.state.point,Be.pointLightShadows.value=j.state.pointShadow,Be.hemisphereLights.value=j.state.hemi,Be.sunShadowMatrix.value=j.state.sunShadowMatrix,Be.sunShadowCascade.value=j.state.sunShadowCascade,Be.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Be.spotLightMatrix.value=j.state.spotLightMatrix,Be.spotLightMap.value=j.state.spotLightMap,Be.pointShadowMatrix.value=j.state.pointShadowMatrix),Y.numLightProbeGrids=Pu(T.state.lightProbeGridArray),Y.currentProgram=ft,Y.uniformsList=null,ft}function Dp(S,B,Q,Y,j){let be=L.get(S),Ue=be.currentProgram.id+","+Y+","+j,Me=be.programVariants.get(Ue);return Me===void 0?(Me=ua(S,B,Q),be.programVariants.set(Ue,Me)):(be.currentProgram=Me,be.uniformsList=null,be.outputColorSpace=Y,be.toneMapping=j),Me}function Iu(S){if(S.uniformsList===null){let B=S.currentProgram.getUniforms();S.uniformsList=ta.seqWithValue(B.seq,S.uniforms)}return S.uniformsList}function Lu(S,B){let Q=L.get(S);Q.outputColorSpace=B.outputColorSpace,Q.batching=B.batching,Q.batchingColor=B.batchingColor,Q.instancing=B.instancing,Q.instancingColor=B.instancingColor,Q.instancingMorph=B.instancingMorph,Q.skinning=B.skinning,Q.morphTargets=B.morphTargets,Q.morphNormals=B.morphNormals,Q.morphColors=B.morphColors,Q.morphTargetsCount=B.morphTargetsCount,Q.numClippingPlanes=B.numClippingPlanes,Q.numIntersection=B.numClipIntersection,Q.vertexAlphas=B.vertexAlphas,Q.vertexTangents=B.vertexTangents,Q.toneMapping=B.toneMapping}function Np(S,B,Q,Y,j){B.isScene!==!0&&(B=it),W.resetTextureUnits();let be=B.fog,Ue=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?B.environment:null,Me=K===null?I.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:pt.workingColorSpace,Ce=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,We=b.get(Y.envMap||Ue,Ce),Qe=Y.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,ft=!!Q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Be=!!Q.morphAttributes.position,lt=!!Q.morphAttributes.normal,Bt=!!Q.morphAttributes.color,At=an;Y.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(At=I.toneMapping);let St=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,ni=St!==void 0?St.length:0,Fe=L.get(Y),hi=T.state.lights;if(ue===!0&&(Pe===!0||S!==re)){let Pt=S===re&&Y.id===ee;ae.setState(Y,S,Pt)}let yt=!1,Yn=!1;Y.version===Fe.__version?Fe.needsLights&&Fe.lightsStateVersion!==hi.state.version||j.isBatchedMesh&&Fe.batching===!1||!j.isBatchedMesh&&Fe.batching===!0||j.isBatchedMesh&&Fe.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&Fe.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&Fe.instancing===!1||!j.isInstancedMesh&&Fe.instancing===!0||j.isSkinnedMesh&&Fe.skinning===!1||!j.isSkinnedMesh&&Fe.skinning===!0||j.isInstancedMesh&&Fe.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Fe.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Fe.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Fe.instancingMorph===!1&&j.morphTexture!==null||Fe.envMap!==We||Y.fog===!0&&Fe.fog!==be||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==ae.numPlanes||Fe.numIntersection!==ae.numIntersection)||Fe.vertexAlphas!==Qe||Fe.vertexTangents!==ft||Fe.morphTargets!==Be||Fe.morphNormals!==lt||Fe.morphColors!==Bt||Fe.morphTargetsCount!==ni||Fe.numLightProbeGrids!==Pu(T.state.lightProbeGridArray)?yt=!0:(Fe.outputColorSpace!==Me||Fe.toneMapping!==At)&&(Yn=!0):(yt=!0,Fe.__version=Y.version);let si=Fe.currentProgram;(yt===!0||Yn===!0)&&(si=Yn===!0?Dp(Y,B,j,Me,At):ua(Y,B,j),q&&Y.isNodeMaterial&&q.onUpdateProgram(Y,si,Fe));let Cr=!1,Cn=!1,jn=!1,_t=si.getUniforms(),Zt=Fe.uniforms;if(A.useProgram(si.program)&&(Cr=!0,Cn=!0,jn=!0),Y.id!==ee&&(ee=Y.id,Cn=!0),Cr||re!==S){A.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),_t.setValue(O,"projectionMatrix",S.projectionMatrix),_t.setValue(O,"viewMatrix",S.matrixWorldInverse);let qt=_t.map.cameraPosition;qt!==void 0&&qt.setValue(O,Ye.setFromMatrixPosition(S.matrixWorld)),P.logarithmicDepthBuffer&&_t.setValue(O,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&_t.setValue(O,"isOrthographic",S.isOrthographicCamera===!0),re!==S&&(re=S,Cn=!0,jn=!0)}if(Fe.needsLights&&(hi.state.sunShadowMap.length>0&&_t.setValue(O,"sunShadowMap",hi.state.sunShadowMap,W),hi.state.directionalShadowMap.length>0&&_t.setValue(O,"directionalShadowMap",hi.state.directionalShadowMap,W),hi.state.spotShadowMap.length>0&&_t.setValue(O,"spotShadowMap",hi.state.spotShadowMap,W),hi.state.pointShadowMap.length>0&&_t.setValue(O,"pointShadowMap",hi.state.pointShadowMap,W)),j.isSkinnedMesh){_t.setOptional(O,j,"bindMatrix"),_t.setOptional(O,j,"bindMatrixInverse");let Pt=j.skeleton;Pt&&(Pt.boneTexture===null&&Pt.computeBoneTexture(),_t.setValue(O,"boneTexture",Pt.boneTexture,W))}j.isBatchedMesh&&(_t.setOptional(O,j,"batchingTexture"),_t.setValue(O,"batchingTexture",j._matricesTexture,W),_t.setOptional(O,j,"batchingIdTexture"),_t.setValue(O,"batchingIdTexture",j._indirectTexture,W),_t.setOptional(O,j,"batchingColorTexture"),j._colorsTexture!==null&&_t.setValue(O,"batchingColorTexture",j._colorsTexture,W));let Li=Q.morphAttributes;if((Li.position!==void 0||Li.normal!==void 0||Li.color!==void 0)&&N.update(j,Q,si),(Cn||Fe.receiveShadow!==j.receiveShadow)&&(Fe.receiveShadow=j.receiveShadow,_t.setValue(O,"receiveShadow",j.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&B.environment!==null&&(Zt.envMapIntensity.value=B.environmentIntensity),Zt.dfgLUT!==void 0&&(Zt.dfgLUT.value=z_()),Cn){if(_t.setValue(O,"toneMappingExposure",I.toneMappingExposure),Fe.needsLights&&Up(Zt,jn),be&&Y.fog===!0&&fe.refreshFogUniforms(Zt,be),fe.refreshMaterialUniforms(Zt,Y,Se,Ve,T.state.transmissionRenderTarget[S.id]),Fe.needsLights&&Fe.numLightProbeGrids>0){let Pt=M,qt=0;for(let Xi of T.state.lightProbeGridArray)Xi.texture!==null&&(Pt.textures[qt]=Xi.texture,Pt.min[qt]=Xi.boundingBox.min,Pt.max[qt]=Xi.boundingBox.max,Pt.resolution[qt]=Xi.resolution,Pt.intensity[qt]=Xi.intensity,qt++);for(let Xi in Pt)Pt[Xi].length=qt;Zt.probesSH.value=Pt.textures,Zt.probesMin.value=Pt.min,Zt.probesMax.value=Pt.max,Zt.probesResolution.value=Pt.resolution,Zt.probesIntensity.value=Pt.intensity}ta.upload(O,Iu(Fe),Zt,W)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(ta.upload(O,Iu(Fe),Zt,W),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&_t.setValue(O,"center",j.center),_t.setValue(O,"modelViewMatrix",j.modelViewMatrix),_t.setValue(O,"normalMatrix",j.normalMatrix),_t.setValue(O,"modelMatrix",j.matrixWorld),Y.uniformsGroups!==void 0){let Pt=Y.uniformsGroups;for(let qt=0,Xi=Pt.length;qt<Xi;qt++){let Nu=Pt[qt];we.update(Nu,si),we.bind(Nu,si)}}return si}function Up(S,B){S.ambientLightColor.needsUpdate=B,S.sunLights.needsUpdate=B,S.sunLightShadows.needsUpdate=B,S.directionalLights.needsUpdate=B,S.directionalLightShadows.needsUpdate=B,S.pointLights.needsUpdate=B,S.pointLightShadows.needsUpdate=B,S.spotLights.needsUpdate=B,S.spotLightShadows.needsUpdate=B,S.rectAreaLights.needsUpdate=B,S.hemisphereLights.needsUpdate=B}function Fp(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return te},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(S,B,Q){let Y=L.get(S);Y.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),L.get(S.texture).__webglTexture=B,L.get(S.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:Q,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,B){let Q=L.get(S);Q.__webglFramebuffer=B,Q.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(S,B=0,Q=0){K=S,te=B,G=Q;let Y=null,j=!1,be=!1;if(S){let Me=L.get(S);if(Me.__useDefaultFramebuffer!==void 0){A.bindFramebuffer(O.FRAMEBUFFER,Me.__webglFramebuffer),_e.copy(S.viewport),Re.copy(S.scissor),et=S.scissorTest,A.viewport(_e),A.scissor(Re),A.setScissorTest(et),ee=-1;return}else if(Me.__webglFramebuffer===void 0)W.setupRenderTarget(S);else if(Me.__hasExternalTextures)W.rebindTextures(S,L.get(S.texture).__webglTexture,L.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Qe=S.depthTexture;if(Me.__boundDepthTexture!==Qe){if(Qe!==null&&L.has(Qe)&&(S.width!==Qe.image.width||S.height!==Qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");W.setupDepthRenderbuffer(S)}}let Ce=S.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(be=!0);let We=L.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(We[B])?Y=We[B][Q]:Y=We[B],j=!0):S.samples>0&&W.useMultisampledRTT(S)===!1?Y=L.get(S).__webglMultisampledFramebuffer:Array.isArray(We)?Y=We[Q]:Y=We,_e.copy(S.viewport),Re.copy(S.scissor),et=S.scissorTest}else _e.copy(Ge).multiplyScalar(Se).round(),Re.copy(Ke).multiplyScalar(Se).round(),et=ut;if(Q!==0&&(Y=H),A.bindFramebuffer(O.FRAMEBUFFER,Y)&&A.drawBuffers(S,Y),A.viewport(_e),A.scissor(Re),A.setScissorTest(et),j){let Me=L.get(S.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+B,Me.__webglTexture,Q)}else if(be){let Me=B;for(let Ce=0;Ce<S.textures.length;Ce++){let We=L.get(S.textures[Ce]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Ce,We.__webglTexture,Q,Me)}}else if(S!==null&&Q!==0){let Me=L.get(S.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Me.__webglTexture,Q)}ee=-1};function Du(S){let B=L.get(S);return(B.__readFormat!==S.format||B.__readType!==S.type)&&(B.__readFormat=S.format,B.__readType=S.type,B.__formatReadable=P.textureFormatReadable(S.format),B.__typeReadable=P.textureTypeReadable(S.type)),B}this.readRenderTargetPixels=function(S,B,Q,Y,j,be,Ue,Me=0){if(!(S&&S.isWebGLRenderTarget)){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=L.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ue!==void 0&&(Ce=Ce[Ue]),Array.isArray(Ce)&&(Ce=Ce[0]),Ce){let We=A.getBoundFramebuffer(O.READ_FRAMEBUFFER);A.bindFramebuffer(O.READ_FRAMEBUFFER,Ce);try{let Qe=S.textures[Me],ft=Qe.format,Be=Qe.type;S.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Me);let lt=Du(Qe);if(lt.__formatReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(lt.__typeReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=S.width-Y&&Q>=0&&Q<=S.height-j&&O.readPixels(B,Q,Y,j,me.convert(ft),me.convert(Be),be)}finally{A.bindFramebuffer(O.READ_FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(S,B,Q,Y,j,be,Ue,Me=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=L.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ue!==void 0&&(Ce=Ce[Ue]),Array.isArray(Ce)&&(Ce=Ce[0]),Ce)if(B>=0&&B<=S.width-Y&&Q>=0&&Q<=S.height-j){let We=A.getBoundFramebuffer(O.READ_FRAMEBUFFER);A.bindFramebuffer(O.READ_FRAMEBUFFER,Ce);let Qe=S.textures[Me],ft=Qe.format,Be=Qe.type;S.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Me);let lt=Du(Qe);if(lt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(lt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Bt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Bt),O.bufferData(O.PIXEL_PACK_BUFFER,be.byteLength,O.STREAM_READ),O.readPixels(B,Q,Y,j,me.convert(ft),me.convert(Be),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),A.bindFramebuffer(O.READ_FRAMEBUFFER,We);let At=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await rf(O,At,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Bt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,be),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Bt),O.deleteSync(At),be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,B=null,Q=0){let Y=Math.pow(2,-Q),j=Math.floor(S.image.width*Y),be=Math.floor(S.image.height*Y),Ue=B!==null?B.x:0,Me=B!==null?B.y:0;W.setTexture2D(S,0),A.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,Q,0,0,Ue,Me,j,be),A.unbindTexture()},this.copyTextureToTexture=function(S,B,Q=null,Y=null,j=0,be=0){let Ue,Me,Ce,We,Qe,ft,Be,lt,Bt,At=S.isCompressedTexture?S.mipmaps[be]:S.image;if(Q!==null)Ue=Q.max.x-Q.min.x,Me=Q.max.y-Q.min.y,Ce=Q.isBox3?Q.max.z-Q.min.z:1,We=Q.min.x,Qe=Q.min.y,ft=Q.isBox3?Q.min.z:0;else{let _t=Math.pow(2,-j);Ue=Math.floor(S.width*_t),Me=Math.floor(S.height*_t),S.isDataArrayTexture?Ce=At.depth:S.isData3DTexture?Ce=Math.floor(At.depth*_t):Ce=1,We=0,Qe=0,ft=0}Y!==null?(Be=Y.x,lt=Y.y,Bt=Y.z):(Be=0,lt=0,Bt=0);let St=me.convert(B.format),ni=me.convert(B.type),Fe;B.isData3DTexture?(W.setTexture3D(B,0),Fe=O.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(W.setTexture2DArray(B,0),Fe=O.TEXTURE_2D_ARRAY):(W.setTexture2D(B,0),Fe=O.TEXTURE_2D),A.activeTexture(O.TEXTURE0),A.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,B.flipY),A.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),A.pixelStorei(O.UNPACK_ALIGNMENT,B.unpackAlignment);let hi=A.getParameter(O.UNPACK_ROW_LENGTH),yt=A.getParameter(O.UNPACK_IMAGE_HEIGHT),Yn=A.getParameter(O.UNPACK_SKIP_PIXELS),si=A.getParameter(O.UNPACK_SKIP_ROWS),Cr=A.getParameter(O.UNPACK_SKIP_IMAGES);A.pixelStorei(O.UNPACK_ROW_LENGTH,At.width),A.pixelStorei(O.UNPACK_IMAGE_HEIGHT,At.height),A.pixelStorei(O.UNPACK_SKIP_PIXELS,We),A.pixelStorei(O.UNPACK_SKIP_ROWS,Qe),A.pixelStorei(O.UNPACK_SKIP_IMAGES,ft);let Cn=S.isDataArrayTexture||S.isData3DTexture,jn=B.isDataArrayTexture||B.isData3DTexture;if(S.isDepthTexture){let _t=L.get(S),Zt=L.get(B),Li=L.get(_t.__renderTarget),Pt=L.get(Zt.__renderTarget);A.bindFramebuffer(O.READ_FRAMEBUFFER,Li.__webglFramebuffer),A.bindFramebuffer(O.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let qt=0;qt<Ce;qt++)Cn&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,L.get(S).__webglTexture,j,ft+qt),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,L.get(B).__webglTexture,be,Bt+qt)),O.blitFramebuffer(We,Qe,We+Ue,Qe+Me,Be,lt,Be+Ue,lt+Me,O.DEPTH_BUFFER_BIT,O.NEAREST);A.bindFramebuffer(O.READ_FRAMEBUFFER,null),A.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(j!==0||S.isRenderTargetTexture||L.has(S)){let _t=L.get(S),Zt=L.get(B);A.bindFramebuffer(O.READ_FRAMEBUFFER,X),A.bindFramebuffer(O.DRAW_FRAMEBUFFER,$);for(let Li=0;Li<Ce;Li++)Cn?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,_t.__webglTexture,j,ft+Li):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,_t.__webglTexture,j),jn?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Zt.__webglTexture,be,Bt+Li):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Zt.__webglTexture,be),j!==0?O.blitFramebuffer(We,Qe,We+Ue,Qe+Me,Be,lt,Be+Ue,lt+Me,O.COLOR_BUFFER_BIT,O.NEAREST):jn?O.copyTexSubImage3D(Fe,be,Be,lt,Bt+Li,We,Qe,Ue,Me):O.copyTexSubImage2D(Fe,be,Be,lt,We,Qe,Ue,Me);A.bindFramebuffer(O.READ_FRAMEBUFFER,null),A.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else jn?S.isDataTexture||S.isData3DTexture?O.texSubImage3D(Fe,be,Be,lt,Bt,Ue,Me,Ce,St,ni,At.data):B.isCompressedArrayTexture?O.compressedTexSubImage3D(Fe,be,Be,lt,Bt,At.width,At.height,Ce,St,At.data):O.texSubImage3D(Fe,be,Be,lt,Bt,Ue,Me,Ce,St,ni,At):S.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,be,Be,lt,Ue,Me,St,ni,At.data):S.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,be,Be,lt,At.width,At.height,St,At.data):O.texSubImage2D(O.TEXTURE_2D,be,Be,lt,Ue,Me,St,ni,At);A.pixelStorei(O.UNPACK_ROW_LENGTH,hi),A.pixelStorei(O.UNPACK_IMAGE_HEIGHT,yt),A.pixelStorei(O.UNPACK_SKIP_PIXELS,Yn),A.pixelStorei(O.UNPACK_SKIP_ROWS,si),A.pixelStorei(O.UNPACK_SKIP_IMAGES,Cr),be===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&O.generateMipmap(Fe),A.unbindTexture()},this.initRenderTarget=function(S){L.get(S).__webglFramebuffer===void 0&&W.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?W.setTextureCube(S,0):S.isData3DTexture?W.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?W.setTexture2DArray(S,0):W.setTexture2D(S,0),A.unbindTexture()},this.resetState=function(){te=0,G=0,K=null,A.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=pt._getUnpackColorSpace()}};var Tn={FrenteAmazonico:{name:"Frente Amaz\xF3nico",color:4156202,css:"#4f8a34",desc:"Guerrilla ideol\xF3gica de la selva. Disciplina f\xE9rrea y un c\xF3digo propio."},FuerzaNacional:{name:"Fuerza Nacional",color:3100538,css:"#3d6fb0",desc:"Ej\xE9rcito del Estado. Entre ellos hay oficiales honestos y otros que no lo son."},Halcones:{name:"Los Halcones",color:7039851,css:"#9a9a9a",desc:"Paramilitares de uniforme gris. Siembran terror para quedarse con la tierra."},CartelDelNorte:{name:"Cartel del Norte",color:9052706,css:"#c43b3b",desc:"Narcotr\xE1fico, miner\xEDa ilegal y contrabando. Todo tiene precio."},Civiles:{name:"Civiles y ONG",color:13214247,css:"#e0b52c",desc:"Campesinos, comunidades ind\xEDgenas y afro, maestros y m\xE9dicos. Los que siempre ponen los muertos."}},lu={FrenteAmazonico:60,FuerzaNacional:20,Halcones:0,CartelDelNorte:30,Civiles:40},Vn=[{id:"protagonista",name:"T\xFA \u2014 \u201CCeniza\u201D",age:24,origin:"Caquet\xE1",faction:"FrenteAmazonico",role:"Protagonista",desc:"Hijo de campesinos del Caquet\xE1. La noche que quemaron la finca familiar perdi\xF3 a sus padres y a su hermana Luc\xEDa desapareci\xF3. Despierta con fiebre en un campamento del Frente Amaz\xF3nico sin recordar c\xF3mo lleg\xF3. Lo llaman \u201CCeniza\u201D porque lo encontraron entre los escombros.",look:{skin:9263675,top:4151850,pants:2964002,hat:"panoleta",hatColor:8003359,hair:1709072,beard:!1,extra:"mochila"}},{id:"lucia",name:"Luc\xEDa R\xEDos",age:16,origin:"Caquet\xE1",faction:"Civiles",role:"Hermana desaparecida",desc:"La hermana menor del protagonista. Vio qui\xE9n orden\xF3 quemar la finca. Por eso se la llevaron. Su rastro cruza todo el pa\xEDs.",look:{skin:9263675,top:14272928,pants:3885675,hat:"none",hair:1709072,longHair:!0,female:!0}},{id:"comandante_arana",name:"Comandante Ara\xF1a",age:45,origin:"Meta",faction:"FrenteAmazonico",role:"Mentor / antagonista potencial",desc:"Veinte a\xF1os de guerra en la selva. Pragm\xE1tico, despiadado y con un c\xF3digo de honor propio. Te salv\xF3 la vida, y espera que se la pagues.",look:{skin:8014640,top:3428394,pants:2832418,hat:"boina",hatColor:1907997,hair:2763306,beard:!0,extra:"canana"}},{id:"marcos",name:"Marcos \u201CEl Flaco\u201D",age:19,origin:"Putumayo",faction:"FrenteAmazonico",role:"Compa\xF1ero",desc:"Tu mejor amigo en el campamento. Impulsivo, chistoso y leal hasta los huesos. Sue\xF1a con ser futbolista cuando acabe la guerra.",look:{skin:10118724,top:4876851,pants:2964002,hat:"gorra",hatColor:2837026,hair:1314828,slim:!0}},{id:"la_doctora",name:"Dra. In\xE9s Caicedo",age:32,origin:"Bogot\xE1",faction:"Civiles",role:"Aliada (ONG)",desc:"M\xE9dica de una ONG que atiende a todos los heridos sin preguntar el bando. Valiente e idealista. Si alguien puede llevar la verdad a la mesa de paz, es ella.",look:{skin:13212534,top:15921906,pants:4872826,hat:"none",hair:3810582,longHair:!0,female:!0,extra:"cruz"}},{id:"capitana_restrepo",name:"Capitana Sof\xEDa Restrepo",age:34,origin:"Antioquia",faction:"FuerzaNacional",role:"Aliada potencial",desc:"Oficial de la Fuerza Nacional que investiga la corrupci\xF3n dentro de su propia instituci\xF3n. Desconf\xEDa de ti, pero necesita lo que t\xFA sabes.",look:{skin:11895902,top:4086330,pants:3426351,hat:"casco",hatColor:3096362,hair:2759184,female:!0,camo:!0}},{id:"coronel_vargas",name:"Coronel Vargas",age:50,origin:"Boyac\xE1",faction:"FuerzaNacional",role:"Antagonista",desc:"Oficial de inteligencia que no distingue entre guerrilleros y civiles. Cobra en secreto al Senador V\xE9lez por mirar hacia otro lado.",look:{skin:12751472,top:4086330,pants:3426351,hat:"quepis",hatColor:3096362,hair:9079434,beard:!1,camo:!0,mustache:!0}},{id:"buitre_salcedo",name:"Comandante \u201CBuitre\u201D Salcedo",age:47,origin:"C\xF3rdoba",faction:"Halcones",role:"Antagonista",desc:"Jefe militar de Los Halcones. Fr\xEDo, met\xF3dico, siempre con gafas oscuras. Fue \xE9l quien quem\xF3 tu finca.",look:{skin:11565653,top:5921370,pants:3815994,hat:"gorra",hatColor:2763306,hair:1118481,beard:!0,glasses:!0}},{id:"el_patron",name:"Don Aurelio \u201CEl Patr\xF3n\u201D",age:55,origin:"Antioquia",faction:"CartelDelNorte",role:"Antagonista / aliado potencial",desc:"Jefe del Cartel del Norte. Carism\xE1tico, generoso con los suyos y brutal con todos los dem\xE1s. Te ofrecer\xE1 riqueza a cambio de lealtad.",look:{skin:13606778,top:15788248,pants:14209215,hat:"aguadeno",hatColor:15260864,hair:5592405,mustache:!0,extra:"cadena",heavy:!0}},{id:"senador_velez",name:"Senador Esteban V\xE9lez",age:61,origin:"Bogot\xE1",faction:"Halcones",role:"Villano final",desc:"Pol\xEDtico respetado en Bogot\xE1. Detr\xE1s de su discurso de paz financia a Los Halcones y lava el dinero de El Patr\xF3n. Quiere sabotear el acuerdo para quedarse con las tierras de los desplazados.",look:{skin:14266508,top:1909811,pants:1909811,hat:"none",hair:11579568,extra:"corbata",heavy:!0}},{id:"taita_uriel",name:"Taita Uriel",age:70,origin:"Amazonas",faction:"Civiles",role:"Gu\xEDa",desc:"Sabedor ind\xEDgena del Amazonas. Conoce cada r\xEDo y cada trocha. Te recuerda que la selva no tiene bando.",look:{skin:8016434,top:14205066,pants:9071162,hat:"corona",hatColor:13647904,hair:1052688,longHair:!0}},{id:"profe_yolanda",name:"Profe Yolanda",age:41,origin:"Choc\xF3",faction:"Civiles",role:"Aliada",desc:"Maestra de una escuela palaf\xEDtica en el Atrato. Protege a sus estudiantes del reclutamiento como una leona.",look:{skin:4860956,top:15777856,pants:2767466,hat:"turbante",hatColor:13656112,hair:657930,female:!0}}],Rt={machete:{name:"Machete",type:"Melee",slot:1,damage:60,rpm:90,mag:0,reserve:0,reload:0,range:2.6,spread:0,auto:!1,pellets:1,desc:"Herramienta y arma de la selva. Silencioso y letal de cerca.",color:10133670},beretta92:{name:"Beretta 92",type:"Pistol",slot:2,damage:25,rpm:300,mag:15,reserve:60,reload:1.5,range:60,spread:.018,auto:!1,pellets:1,recoil:.018,desc:"Pistola semiautom\xE1tica. Arma secundaria est\xE1ndar.",color:2763306},ak47:{name:"AK-47",type:"AssaultRifle",slot:3,damage:35,rpm:600,mag:30,reserve:120,reload:2.5,range:140,spread:.028,auto:!0,pellets:1,recoil:.022,desc:"Fusil de asalto sovi\xE9tico. Confiable en cualquier condici\xF3n.",color:5913122},remington870:{name:"Remington 870",type:"Shotgun",slot:4,damage:16,rpm:70,mag:7,reserve:28,reload:3.2,range:30,spread:.09,auto:!1,pellets:8,recoil:.06,desc:"Escopeta de bombeo. Devastadora a corta distancia.",color:4861984},galil:{name:"Galil ACE",type:"AssaultRifle",slot:5,damage:38,rpm:680,mag:35,reserve:140,reload:2.3,range:160,spread:.022,auto:!0,pellets:1,recoil:.018,desc:"Fusil est\xE1ndar de las Fuerzas Militares. Preciso y moderno.",color:2829099},mini_uzi:{name:"Mini Uzi",type:"SMG",slot:6,damage:22,rpm:950,mag:32,reserve:128,reload:1.8,range:50,spread:.045,auto:!0,pellets:1,recoil:.014,desc:"Subfusil compacto. Favorito de sicarios y escoltas.",color:2039583},dragunov:{name:"SVD Dragunov",type:"SniperRifle",slot:7,damage:95,rpm:45,mag:10,reserve:40,reload:3,range:320,spread:.002,auto:!1,pellets:1,recoil:.08,scope:!0,desc:"Rifle de francotirador. Preciso a larga distancia. Mant\xE9n apuntado para usar la mira.",color:5913122},m4a1:{name:"M4A1",type:"AssaultRifle",slot:8,damage:33,rpm:720,mag:30,reserve:150,reload:2.1,range:150,spread:.017,auto:!0,pellets:1,recoil:.014,desc:"Carabina ligera y precisa, usada por fuerzas especiales.",color:2763304},m60:{name:"M60",type:"MachineGun",slot:9,damage:40,rpm:550,mag:100,reserve:200,reload:5,range:150,spread:.04,auto:!0,pellets:1,recoil:.02,desc:"Ametralladora pesada. Fuego de supresi\xF3n incansable, pero lenta de recargar.",color:2763304},rpg7:{name:"RPG-7",type:"Launcher",slot:10,damage:300,rpm:12,mag:1,reserve:4,reload:4,range:200,spread:.01,auto:!1,pellets:1,recoil:.1,projectile:!0,splash:8,desc:"Lanzacohetes. Destruye veh\xEDculos, helic\xF3pteros y posiciones fortificadas.",color:4872762}},Jf=["machete","beretta92","ak47"],Jl={frag:{name:"Granada de fragmentaci\xF3n",damage:150,radius:9,fuse:2.6,key:"G"},molotov:{name:"C\xF3ctel molotov",damage:20,radius:5,fuse:0,dps:22,duration:7,key:"G"}},Mr=[{id:0,name:"Explorador",desc:"Disfruta la historia sin frustraci\xF3n.",enemyDmg:.45,playerDmg:1.5,enemyAcc:.35,aimAssist:.8,decisionTime:2,res:1.5,count:.75},{id:1,name:"Guerrillero",desc:"Experiencia balanceada. Combate desafiante con narrativa rica.",enemyDmg:1,playerDmg:1,enemyAcc:.6,aimAssist:.4,decisionTime:1,res:1,count:1},{id:2,name:"Veterano",desc:"Para jugadores experimentados. Cada bala cuenta.",enemyDmg:1.5,playerDmg:.85,enemyAcc:.75,aimAssist:.1,decisionTime:.7,res:.65,count:1.25},{id:3,name:"Realista",desc:"Un par de disparos te matan. Sin HUD de ayuda. Sin piedad.",enemyDmg:2.5,playerDmg:.6,enemyAcc:.85,aimAssist:0,decisionTime:.5,res:.35,count:1.4,noHud:!0}],Kl={selva:{name:"Selva amaz\xF3nica",ground:[3099166,4087334,4864546],sky:10470568,fog:8232068,fogDensity:.016,hills:6,trees:520,treeKinds:["ceiba","palma","arbusto"],water:"rio",grass:4090410},pacifico:{name:"Selva del Pac\xEDfico",ground:[2771492,3495210,3813408],sky:9084576,fog:7308676,fogDensity:.02,hills:5,trees:460,treeKinds:["ceiba","palma","arbusto"],water:"rio",grass:3498020,stilts:!0},andes:{name:"Monta\xF1a andina",ground:[4876852,6126140,6969920],sky:11060444,fog:10466500,fogDensity:.011,hills:22,trees:260,treeKinds:["pino","arbusto","cafeto"],water:"quebrada",grass:5929524},cafetero:{name:"Eje cafetero",ground:[5208624,6261304,6967352],sky:11128294,fog:11125972,fogDensity:.012,hills:18,trees:300,treeKinds:["palma_cera","cafeto","platano"],water:"quebrada",grass:5933620},paramo:{name:"P\xE1ramo",ground:[6975560,8026704,5921352],sky:12109004,fog:11581628,fogDensity:.022,hills:16,trees:380,treeKinds:["frailejon","arbusto"],water:"laguna",grass:7371336},llanos:{name:"Llanos orientales",ground:[9083450,10135624,8022586],sky:10932464,fog:13031648,fogDensity:.007,hills:1.5,trees:160,treeKinds:["moriche","arbusto"],water:"rio",grass:10135620},caribe:{name:"Costa Caribe",ground:[10132048,11575392,14207120],sky:9227248,fog:12640496,fogDensity:.006,hills:3,trees:200,treeKinds:["coco","arbusto","platano"],water:"mar",grass:9083456},desierto:{name:"Desierto",ground:[13146714,14200944,11565632],sky:11064560,fog:14733488,fogDensity:.007,hills:4,trees:140,treeKinds:["cactus","trupillo"],water:"none",grass:11571280},ciudad:{name:"Ciudad",ground:[5921368,6974054,4868680],sky:9082536,fog:8029332,fogDensity:.012,hills:2,trees:60,treeKinds:["arbol_urbano"],water:"none",grass:4876852,urban:!0},isla:{name:"Isla caribe\xF1a",ground:[10133584,12628080,15260848],sky:8177908,fog:12576502,fogDensity:.005,hills:3,trees:180,treeKinds:["coco","arbusto"],water:"mar",grass:9084992}},wn={eliminar:s=>"Neutraliza a todos los hostiles",rescatar:s=>s.n===1?"Libera a Luc\xEDa (USAR) y ll\xE9vala a la extracci\xF3n":`Libera a ${s.n} rehenes (USAR) y ll\xE9valos a la extracci\xF3n`,sabotaje:s=>`Sabotea ${s.n} objetivos (mant\xE9n USAR)`,recuperar:s=>`Recupera ${s.n} documentos de inteligencia`,defender:s=>`Defiende la posici\xF3n durante ${s.t} s`,extraccion:s=>"Llega al punto de extracci\xF3n",jefe:s=>`Derrota a ${s.boss}`},cu=[{id:1,name:"La Selva No Perdona",region:"Amazon\xEDa"},{id:2,name:"R\xEDos de Sangre",region:"Pac\xEDfico y Macizo"},{id:3,name:"Luces y Sombras",region:"Antioquia y Eje Cafetero"},{id:4,name:"Fuego en la Llanura y el Mar",region:"Orinoqu\xEDa, Caribe e Insular"},{id:5,name:"Cenizas",region:"Andes nororientales y la Capital"}],jt="Comandante Ara\xF1a",Ct="Marcos",qe="Narrador",ci="Dra. In\xE9s",zt="Capitana Restrepo",Gn="Don Aurelio",ra="Taita Uriel",vr="Profe Yolanda",br="Coronel Vargas",k_="Buitre Salcedo",H_="Senador V\xE9lez",G_="Luc\xEDa",ti="Ceniza",Wt=[{id:"PUT",dept:"Putumayo",capital:"Mocoa",chapter:1,biome:"selva",time:"amanecer",weather:"lluvia",landmark:"campamento",skull:1,title:"Despertar en la Selva",obj:{type:"eliminar"},e:["Halcones",5,["fusilero","fusilero","escopetero"]],civ:0,allies:1,tutorial:!0,brief:[[jt,"Al fin despertaste, hermano. Tres d\xEDas con fiebre... pensamos que la selva te iba a tragar."],[jt,"Aqu\xED no hay hospital ni mam\xE1 que te cuide. Aqu\xED sobrevives o te pudres. As\xED de simple."],[Ct,"\xA1Comandante! \xA1Paracos en la orilla! \xA1Vienen hacia el campamento!"]],choice:{who:jt,text:"Te necesito operativo. \xBFEst\xE1s listo?",opts:[{t:"Estoy listo, Comandante. Cuente conmigo.",honor:5,fac:{FrenteAmazonico:5},mod:"municion",note:"Mostr\xE9 lealtad al Comandante Ara\xF1a."},{t:"\xBFQu\xE9 pas\xF3 mientras estuve inconsciente?",note:"Ped\xED informaci\xF3n antes de comprometerme.",mod:"botiquin"},{t:"No s\xE9 si esto es lo que quiero...",honor:-5,hum:5,fac:{FrenteAmazonico:-3},note:"Expres\xE9 dudas sobre mi lugar en la guerrilla."}]},outro:[[Ct,"\xA1Eso, Ceniza! Pens\xE9 que te hab\xEDas olvidado de disparar."],[jt,"No est\xE1 mal para un muerto. Ma\xF1ana salimos r\xEDo abajo, hacia el Caquet\xE1. Dicen que all\xE1 alguien pregunta por ti."]]},{id:"CAQ",dept:"Caquet\xE1",capital:"Florencia",chapter:1,biome:"selva",time:"atardecer",weather:"claro",landmark:"finca_quemada",skull:1,title:"Las Cenizas de Casa",obj:{type:"recuperar",n:3},e:["Halcones",8,["fusilero","fusilero","escopetero"]],civ:2,allies:1,unlock:"remington870",brief:[[qe,"La finca de tu familia. O lo que queda de ella. Las vigas negras todav\xEDa huelen a humo."],[ti,"(interno) Aqu\xED jugaba con Luc\xEDa... aqu\xED nos escond\xEDamos de los aguaceros."],[Ct,"Hay Halcones vigilando las ruinas. \xBFPor qu\xE9 cuidar\xEDan una casa quemada?"]],choice:{who:Ct,text:"Un campesino dice que vio todo esa noche. Est\xE1 muerto del miedo.",opts:[{t:"H\xE1blale con calma. Nadie le va a hacer da\xF1o.",hum:6,fac:{Civiles:6},mod:"menos",note:"Proteg\xED al testigo. Me cont\xF3 por d\xF3nde patrullan."},{t:"Que hable ya o que se atenga.",honor:2,hum:-6,fac:{Civiles:-6},mod:"municion",note:"Amenac\xE9 a un campesino asustado."}]},outro:[[qe,"Entre los papeles quemados aparece una foto: Luc\xEDa, viva, subida a un cami\xF3n de Los Halcones. Al reverso, una firma: \u201CB. Salcedo\u201D."],[ti,"Est\xE1 viva. Luc\xEDa est\xE1 viva."]]},{id:"GUV",dept:"Guaviare",capital:"San Jos\xE9 del Guaviare",chapter:1,biome:"selva",time:"dia",weather:"niebla",landmark:"trocha",skull:2,title:"Emboscada en la Trocha",obj:{type:"eliminar"},e:["FuerzaNacional",9,["fusilero","fusilero","ametrallador"]],civ:0,allies:2,brief:[[jt,"Un convoy de la Fuerza Nacional sube por la trocha. Traen pertrechos y un oficial de inteligencia."],[jt,"Los emboscamos en la curva del ca\xF1o. Nadie dispara antes de mi orden."],[Ct,"Hermano... yo nunca he disparado contra soldados. \xBFT\xFA s\xED?"]],choice:{who:jt,text:"Cuando caigan, \xBFqu\xE9 hacemos con los heridos?",opts:[{t:"Los heridos se respetan. Se les deja agua y se les deja ir.",hum:8,honor:3,fac:{FuerzaNacional:6,FrenteAmazonico:-4},note:"Ped\xED respetar a los soldados heridos."},{t:"Usted da las \xF3rdenes, Comandante.",honor:4,fac:{FrenteAmazonico:5},mod:"aliado",note:"Obedec\xED sin cuestionar."},{t:"Ni uno debe quedar para contarlo.",hum:-10,fac:{FrenteAmazonico:6,FuerzaNacional:-12},mod:"granadas",note:"Ped\xED no dejar testigos."}]},outro:[[qe,"Entre los documentos del convoy hay una lista: nombres de campesinos se\xF1alados como \u201Ccolaboradores\u201D. La firma un tal Coronel Vargas."],[jt,"Vargas... ese perro sigue vivo. Guarda esa lista, Ceniza."]]},{id:"AMA",dept:"Amazonas",capital:"Leticia",chapter:1,biome:"selva",time:"dia",weather:"lluvia",landmark:"rio_amazonas",skull:2,title:"El R\xEDo de los Tres Pa\xEDses",obj:{type:"rescatar",n:3},e:["CartelDelNorte",9,["fusilero","sicario","escopetero"]],civ:2,allies:0,brief:[[ra,"Los del Norte se llevaron a tres de nuestros j\xF3venes para cargar su mercanc\xEDa por el r\xEDo."],[ra,"La selva no tiene bando, muchacho. Pero t\xFA s\xED. Escoge bien."],[ti,"Los traer\xE9 de vuelta, Taita."]],choice:{who:ra,text:"Te ofrezco medicina de la selva para el camino. \xBFLa aceptas?",opts:[{t:"La acepto con respeto, Taita.",hum:4,fac:{Civiles:6},mod:"botiquin",note:"Acept\xE9 la medicina del Taita Uriel."},{t:"No necesito rezos, necesito balas.",honor:2,fac:{Civiles:-4},mod:"municion",note:"Rechac\xE9 la ayuda del Taita."}]},outro:[[ra,"Los muchachos est\xE1n en casa. La selva te lo va a recordar."],[ra,"Uno de ellos vio a una muchacha de Caquet\xE1 en una lancha gris. Iba hacia el norte... hacia el Vaup\xE9s."]]},{id:"VAU",dept:"Vaup\xE9s",capital:"Mit\xFA",chapter:1,biome:"selva",time:"atardecer",weather:"niebla",landmark:"aldea",skull:2,title:"La Aldea Silenciosa",obj:{type:"rescatar",n:4},e:["Halcones",10,["fusilero","fusilero","escopetero","francotirador"]],civ:3,allies:1,brief:[[qe,"La aldea no ha respondido por radio en tres d\xEDas. Ni un perro ladra."],[qe,"Un anciano sale de entre las malocas con las manos arriba: \u201C\xA1No dispare! Somos gente de paz.\u201D"],[qe,"\u201CVinieron los hombres de gris. Se llevaron a los j\xF3venes. Dijeron que volver\xEDan a quemar todo si habl\xE1bamos con la guerrilla.\u201D"]],choice:{who:qe,text:"El anciano tiembla. Sabe d\xF3nde est\xE1n los Halcones.",opts:[{t:"No le vamos a hacer da\xF1o, abuelo. Ay\xFAdenos a ayudarlos.",hum:8,fac:{Civiles:8},mod:"menos",note:"Calm\xE9 al anciano. Me mostr\xF3 la ruta sin vigilancia."},{t:"Necesito saber d\xF3nde est\xE1n. Ahora.",hum:-2,mod:"alerta",note:"Presion\xE9 al anciano. Los Halcones oyeron el esc\xE1ndalo."},{t:"\xBFY c\xF3mo s\xE9 que ustedes no son informantes?",hum:-8,honor:2,fac:{Civiles:-10},note:"Trat\xE9 a la aldea como enemiga."}]},outro:[[qe,"Los rehenes vuelven a sus malocas. Uno de los Halcones capturados habla antes de huir:"],[qe,"\u201CLa muchacha de Caquet\xE1... Salcedo la mand\xF3 al Guain\xEDa, a las dragas de oro. All\xE1 trabajan para El Patr\xF3n.\u201D"]]},{id:"GUA",dept:"Guain\xEDa",capital:"In\xEDrida",chapter:1,biome:"selva",time:"noche",weather:"claro",landmark:"cerros_mavecure",skull:2,title:"Los Cerros de Mavecure",obj:{type:"sabotaje",n:3},e:["CartelDelNorte",11,["fusilero","sicario","ametrallador"]],civ:0,allies:1,brief:[[jt,"Las dragas de oro del Cartel envenenan el r\xEDo con mercurio. Quiero esas tres m\xE1quinas hundidas."],[Ct,"Dicen que esos cerros tienen esp\xEDritus. Yo no les tengo miedo... casi."],[jt,"Pon las cargas y sal de ah\xED. Sin hero\xEDsmos."]],choice:{who:Ct,text:"Hay mineros obligados a trabajar en las dragas. \xBFLos sacamos primero?",opts:[{t:"Primero la gente. Despu\xE9s las m\xE1quinas.",hum:8,honor:2,fac:{Civiles:6,CartelDelNorte:-6},mod:"alerta",note:"Saqu\xE9 a los mineros antes de sabotear."},{t:"No hay tiempo. Que corran cuando suene.",hum:-4,honor:3,mod:"menos",note:"Prioric\xE9 la misi\xF3n sobre los mineros."}]},outro:[[qe,"Las dragas arden bajo los cerros. En la cabina de una aparece un registro: \u201CCarga especial \u2014 Luc\xEDa R. \u2014 trasladada a Nari\xF1o\u201D."],[jt,"Se acab\xF3 la selva para ti, Ceniza. Te vas al sur, con la ONG. Y no me preguntes por qu\xE9."]]},{id:"NAR",dept:"Nari\xF1o",capital:"Pasto",chapter:2,biome:"andes",time:"dia",weather:"niebla",landmark:"volcan",skull:2,title:"La Frontera del Volc\xE1n",obj:{type:"extraccion"},e:["CartelDelNorte",10,["fusilero","sicario","francotirador"]],e2:["Halcones",5,["fusilero"]],civ:2,allies:0,brief:[[ci,"Soy In\xE9s Caicedo, m\xE9dica. Ara\xF1a dice que eres de fiar. Yo no estoy tan segura."],[ci,"El Cartel y Los Halcones se pelean esta frontera. Mi brigada qued\xF3 atrapada al otro lado del volc\xE1n."],[ci,"Llega a la camioneta de la ONG. Si los dos bandos se matan entre ellos, mejor para nosotros."]],choice:{who:ci,text:"\xBFPor qu\xE9 un guerrillero ayuda a una ONG?",opts:[{t:"Porque busco a mi hermana. Y porque usted cura a todos.",hum:6,fac:{Civiles:8},mod:"botiquin",note:"Le cont\xE9 a In\xE9s la verdad sobre Luc\xEDa."},{t:"Porque me lo ordenaron.",honor:4,fac:{FrenteAmazonico:3},mod:"municion",note:"Fui fr\xEDo con la Dra. In\xE9s."}]},outro:[[ci,"Llegamos. Gracias... Ceniza. Vi un nombre en los registros de mis pacientes: Luc\xEDa R\xEDos. Pas\xF3 por mi cl\xEDnica en Popay\xE1n hace un mes."]]},{id:"CAU",dept:"Cauca",capital:"Popay\xE1n",chapter:2,biome:"andes",time:"atardecer",weather:"claro",landmark:"ciudad_blanca",skull:3,title:"La Ciudad Blanca",obj:{type:"defender",t:120},e:["Halcones",14,["fusilero","escopetero","ametrallador"]],civ:3,allies:2,unlock:"galil",brief:[[ci,"Los Halcones vienen por la cl\xEDnica. Saben que guardamos las historias cl\xEDnicas de las v\xEDctimas."],[ci,"Ah\xED est\xE1n las pruebas de lo que hicieron. Si las queman, nadie nos creer\xE1 nunca."],[qe,"A lo lejos, camionetas grises suben por la calle empedrada."]],choice:{who:ci,text:"Mis enfermeros quieren ayudar a pelear. \xBFLes das armas?",opts:[{t:"S\xED. Que defiendan lo suyo.",honor:3,hum:-2,mod:"aliado",note:"Arm\xE9 a los enfermeros de la cl\xEDnica."},{t:"No. Ustedes curan, nosotros peleamos.",hum:6,fac:{Civiles:6},mod:"botiquin",note:"Proteg\xED a los enfermeros de la pelea."}]},outro:[[ci,"Las historias siguen a salvo. Y encontr\xE9 la de Luc\xEDa: la trataron por una herida leve y la llevaron a Cali. Un tal Don Aurelio pag\xF3 la cuenta."],[ti,"El Patr\xF3n. \xBFQu\xE9 quiere El Patr\xF3n con mi hermana?"]]},{id:"VAC",dept:"Valle del Cauca",capital:"Cali",chapter:2,biome:"ciudad",time:"noche",weather:"claro",landmark:"bodegas",skull:3,title:"Salsa y Plomo",obj:{type:"recuperar",n:3},e:["CartelDelNorte",13,["sicario","sicario","fusilero","escopetero"]],civ:4,allies:0,unlock:"mini_uzi",brief:[[qe,"Cali de noche: salsa en cada esquina y bodegas del Cartel junto al r\xEDo."],[ci,"Los contadores de El Patr\xF3n guardan memorias USB en tres bodegas. Ah\xED est\xE1 el rastro del dinero."],[ci,"Hay rumba cerca. Cuidado con los civiles."]],choice:{who:qe,text:"Un sicario joven te reconoce y baja el arma: \u201CYo no quiero morir por esto, parce.\u201D",opts:[{t:"Vete. Y no vuelvas a esta vida.",hum:8,fac:{CartelDelNorte:-2},mod:"menos",note:"Dej\xE9 ir a un sicario arrepentido."},{t:"Dime d\xF3nde est\xE1n las USB y vivir\xE1s.",honor:3,mod:"municion",note:"Us\xE9 a un sicario como informante."},{t:"Trabajas para El Patr\xF3n. Eso basta.",hum:-10,fac:{CartelDelNorte:-6},note:"Ejecut\xE9 a un sicario que se rend\xEDa."}]},outro:[[qe,"Las memorias muestran transferencias entre El Patr\xF3n, Los Halcones y una cuenta en Bogot\xE1: \u201CE. V\xE9lez\u201D."],[ci,"V\xE9lez... el senador que da discursos de paz en la televisi\xF3n. Dios m\xEDo."]]},{id:"CHO",dept:"Choc\xF3",capital:"Quibd\xF3",chapter:2,biome:"pacifico",time:"dia",weather:"tormenta",landmark:"escuela_palafito",skull:3,title:"La Escuela sobre el R\xEDo",obj:{type:"defender",t:150},e:["CartelDelNorte",15,["fusilero","sicario","escopetero"]],civ:4,allies:1,brief:[[vr,"Soy la profe Yolanda. Ayer vinieron en lancha a llevarse a mis muchachos para \u201Ctrabajar\u201D."],[vr,"Hoy vuelven. Y mis muchachos no se van. Primero me llevan a m\xED."],[ti,"Nadie se lleva a sus estudiantes, profe."]],choice:{who:vr,text:"\xBFMe ayuda a esconder a los ni\xF1os en la iglesia o se quedan en el sal\xF3n?",opts:[{t:"A la iglesia. Que no vean nada de esto.",hum:8,fac:{Civiles:8},note:"Escond\xED a los ni\xF1os lejos del combate."},{t:"Que se queden. As\xED s\xE9 d\xF3nde est\xE1n.",honor:2,hum:-3,mod:"aliado",note:"Mantuve a los ni\xF1os cerca del combate."}]},outro:[[vr,"Ninguno se fue. Ninguno. Que Dios se lo pague, mijo."],[vr,"Los lancheros hablaban de un francotirador de Los Halcones en la Tatacoa, \u201CEl B\xFAho\u201D. Dicen que \xE9l custodi\xF3 a una muchacha de Caquet\xE1."]]},{id:"HUI",dept:"Huila",capital:"Neiva",chapter:2,biome:"desierto",time:"atardecer",weather:"claro",landmark:"tatacoa",skull:3,title:"El Desierto de la Tatacoa",obj:{type:"jefe",boss:"\u201CEl B\xFAho\u201D"},e:["Halcones",10,["francotirador","fusilero","fusilero"]],civ:0,allies:0,unlock:"dragunov",boss:{name:"El B\xFAho",type:"francotirador",hp:450},brief:[[qe,"Laberintos de arcilla roja y gris. En alg\xFAn lugar, una mira te observa."],[Ct,"(radio) Ceniza, me mandaron a cubrirte. Si ves un destello en las rocas... ag\xE1chate."],[qe,"Toma el rifle de un francotirador ca\xEDdo. Vas a necesitarlo."]],choice:{who:Ct,text:"\xBFLo quieres vivo o muerto?",opts:[{t:"Vivo. Sabe d\xF3nde est\xE1 Luc\xEDa.",hum:4,honor:4,note:"Quise capturar al B\xFAho con vida."},{t:"Muerto. Que pague.",hum:-6,honor:2,mod:"municion",note:"Fui a matar al B\xFAho."}]},outro:[[qe,"El B\xFAho, herido, escupe arena: \u201CLa muchacha est\xE1 en el Tolima... con la gente de Salcedo. Pero ya no importa: el Senador va a firmar la paz encima de sus tumbas.\u201D"]]},{id:"TOL",dept:"Tolima",capital:"Ibagu\xE9",chapter:3,biome:"cafetero",time:"dia",weather:"claro",landmark:"antenas",skull:3,title:"La Capital Musical",obj:{type:"sabotaje",n:3},e:["Halcones",13,["fusilero","ametrallador","francotirador"]],civ:2,allies:1,brief:[[Ct,"\xA1Ceniza! Ara\xF1a me mand\xF3 contigo. Dice que no conf\xEDa en que vuelvas solo."],[Ct,"Los Halcones tienen tres antenas en esas monta\xF1as. As\xED coordinan sus patrullas."],[Ct,"Sin antenas, quedan sordos. Y los sordos se pierden."]],choice:{who:Ct,text:"Ara\xF1a dice que est\xE1s cambiando, que la doctora te abland\xF3. \xBFEs cierto?",opts:[{t:"Estoy abriendo los ojos, Flaco. Esta guerra se come a los pobres.",hum:6,fac:{FrenteAmazonico:-4,Civiles:4},note:"Le confes\xE9 mis dudas a Marcos."},{t:"Sigo siendo del Frente. Hasta el final.",honor:5,fac:{FrenteAmazonico:6},mod:"aliado",note:"Reafirm\xE9 mi lealtad al Frente."}]},outro:[[qe,"Las antenas caen. En la radio muerta queda una \xFAltima transmisi\xF3n: \u201CPaquete R\xEDos trasladado a Medell\xEDn. Lo recibe El Patr\xF3n.\u201D"]]},{id:"QUI",dept:"Quind\xEDo",capital:"Armenia",chapter:3,biome:"cafetero",time:"amanecer",weather:"niebla",landmark:"cocora",skull:3,title:"Las Palmas de Cocora",obj:{type:"extraccion"},e:["FuerzaNacional",12,["fusilero","fusilero","francotirador"]],civ:0,allies:0,brief:[[qe,"Palmas de cera m\xE1s altas que edificios entre la niebla. Hermoso... y lleno de soldados."],[br,"(radio interceptada) Todas las unidades: el guerrillero \u201CCeniza\u201D cruza el valle. Lo quiero en una bolsa."],[ti,"Vargas me est\xE1 cazando. Tengo que cruzar el valle hasta el puente."]],choice:{who:qe,text:"Un soldado joven se separ\xF3 de su patrulla y est\xE1 perdido en la niebla.",opts:[{t:"Esquivarlo. \xC9l no es el enemigo.",hum:6,fac:{FuerzaNacional:6},mod:"menos",note:"Evit\xE9 a un soldado perdido."},{t:"Quitarle el radio para escuchar a Vargas.",honor:3,fac:{FuerzaNacional:-3},mod:"alerta",note:"Rob\xE9 el radio de un soldado."}]},outro:[[zt,"(por el radio robado) Aqu\xED Capitana Restrepo. S\xE9 qui\xE9n eres. Y s\xE9 que Vargas trabaja para alguien. Cuando quieras hablar, b\xFAscame en el Meta."]]},{id:"RIS",dept:"Risaralda",capital:"Pereira",chapter:3,biome:"ciudad",time:"noche",weather:"lluvia",landmark:"viaducto",skull:3,title:"El Viaducto",obj:{type:"eliminar"},e:["CartelDelNorte",14,["sicario","fusilero","escopetero","ametrallador"]],civ:3,allies:1,brief:[[Ct,"Una c\xE9lula del Cartel cobra \u201Cvacunas\u201D a todo el barrio bajo el viaducto."],[Ct,"Si los sacamos, El Patr\xF3n va a saber que vamos por \xE9l. Y nos va a llamar."],[ti,"Que llame."]],choice:{who:Ct,text:"Los comerciantes ofrecen pagarte por limpiar el barrio.",opts:[{t:"No cobramos por proteger a la gente.",hum:5,honor:4,fac:{Civiles:8},note:"Rechac\xE9 el pago de los comerciantes."},{t:"Acepto. La guerra no se paga sola.",honor:-6,fac:{Civiles:-4,CartelDelNorte:2},mod:"municion",note:"Cobr\xE9 a los comerciantes."}]},outro:[[qe,"Suena un celular en el bolsillo de un sicario ca\xEDdo. Una voz tranquila: \u201CMuchacho, soy Aurelio. Ven a Medell\xEDn. Tu hermana te manda saludos.\u201D"]]},{id:"CAL",dept:"Caldas",capital:"Manizales",chapter:3,biome:"paramo",time:"dia",weather:"niebla",landmark:"nevado",skull:3,title:"Entre Nevados",obj:{type:"recuperar",n:4},e:["FuerzaNacional",12,["fusilero","ametrallador","francotirador"]],civ:0,allies:1,brief:[[jt,"(radio) Un avi\xF3n nuestro cay\xF3 en el p\xE1ramo del nevado. Lleva cuatro cajas: munici\xF3n y medicinas."],[jt,"Recup\xE9ralas antes que el ej\xE9rcito. Y Ceniza... no vayas a Medell\xEDn. Es una trampa."],[ti,"(interno) Si es una trampa, ella est\xE1 ah\xED."]],choice:{who:jt,text:"\xBFMe vas a obedecer?",opts:[{t:"Ir\xE9 a Medell\xEDn, Comandante. Es mi hermana.",hum:4,fac:{FrenteAmazonico:-6},note:"Desobedec\xED a Ara\xF1a por Luc\xEDa."},{t:"Har\xE9 lo que el Frente necesite.",honor:6,fac:{FrenteAmazonico:6},mod:"municion",note:"Promet\xED obediencia a Ara\xF1a."}]},outro:[[qe,"El fr\xEDo cala hasta los huesos. Entre las medicinas del avi\xF3n hay vacunas con el sello de la ONG de la Dra. In\xE9s. Robadas."]]},{id:"ANT",dept:"Antioquia",capital:"Medell\xEDn",chapter:3,biome:"ciudad",time:"noche",weather:"claro",landmark:"metrocable",skull:4,title:"Luces y Sombras",obj:{type:"jefe",boss:"los escoltas de El Patr\xF3n"},e:["CartelDelNorte",16,["sicario","sicario","fusilero","escopetero","ametrallador"]],civ:4,allies:0,boss:{name:"Jefe de escoltas \u201CTornillo\u201D",type:"escopetero",hp:520},brief:[[Gn,"Bienvenido a Medell\xEDn, muchacho. Si\xE9ntate. \xBFAguardientico?"],[Gn,"Tu hermana est\xE1 bien. Yo la saqu\xE9 de las manos de Salcedo. Ese hombre es un animal."],[Gn,"Te la devuelvo. Solo te pido una cosa: trabaja para m\xED. Con tu cabeza y mi plata, este pa\xEDs es nuestro."]],choice:{who:Gn,text:"\xBFQu\xE9 me dices, muchacho?",opts:[{t:"Acepto, Don Aurelio. Por ahora.",honor:-8,fac:{CartelDelNorte:20,FrenteAmazonico:-8},mod:"menos",note:"Acept\xE9 trabajar para El Patr\xF3n."},{t:"Mi hermana no es mercanc\xEDa. No hay trato.",honor:6,hum:4,fac:{CartelDelNorte:-15},note:"Rechac\xE9 a El Patr\xF3n en su propia casa."},{t:"D\xE9jeme pensarlo... (buscar una salida)",honor:-2,mod:"alerta",note:"Intent\xE9 enga\xF1ar a El Patr\xF3n."}]},outro:[[Gn,"Eres terco como tu pap\xE1. Tu hermana ya no est\xE1 aqu\xED: Salcedo la recuper\xF3 anoche. Se la llev\xF3 a C\xF3rdoba."],[Gn,"Si cambias de idea, ya sabes d\xF3nde encontrarme."]]},{id:"COR",dept:"C\xF3rdoba",capital:"Monter\xEDa",chapter:3,biome:"llanos",time:"atardecer",weather:"claro",landmark:"hacienda",skull:4,title:"El R\xEDo Sin\xFA",obj:{type:"rescatar",n:4},e:["Halcones",15,["fusilero","escopetero","ametrallador","francotirador"]],civ:2,allies:1,brief:[[qe,"La hacienda de Salcedo a orillas del Sin\xFA. Ganado, palmas... y una casa donde encierran campesinos."],[Ct,"No veo a Luc\xEDa, hermano. Pero hay cuatro personas amarradas en el corral."],[ti,"Las sacamos a todas."]],choice:{who:Ct,text:"Podr\xEDamos quemar la hacienda para distraerlos.",opts:[{t:"No. Hay animales y peones que no tienen la culpa.",hum:6,fac:{Civiles:4},note:"Me negu\xE9 a quemar la hacienda."},{t:"Que arda. Es de Salcedo.",hum:-6,honor:2,fac:{Halcones:-6},mod:"menos",note:"Quem\xE9 la hacienda de Salcedo."}]},outro:[[qe,"Uno de los rescatados era capataz de Salcedo: \u201CLa muchacha se la llevaron a los Llanos. Al Meta. All\xE1 Salcedo se re\xFAne con un coronel del ej\xE9rcito.\u201D"]]},{id:"MET",dept:"Meta",capital:"Villavicencio",chapter:4,biome:"llanos",time:"dia",weather:"claro",landmark:"cano_cristales",skull:4,title:"Ca\xF1o Cristales",obj:{type:"eliminar"},e:["Halcones",15,["fusilero","fusilero","ametrallador","francotirador"]],civ:0,allies:2,unlock:"m4a1",brief:[[zt,"As\xED que t\xFA eres Ceniza. M\xE1s flaco de lo que pensaba."],[zt,"Vargas y Salcedo se re\xFAnen junto al Ca\xF1o Cristales. Si los atrapamos juntos, tengo c\xF3mo probar la corrupci\xF3n."],[zt,"No me caes bien. Pero hoy peleamos del mismo lado."]],choice:{who:zt,text:"Mis superiores dicen que te arreste despu\xE9s. \xBFConf\xEDas en m\xED?",opts:[{t:"Conf\xEDo en usted, Capitana. Hag\xE1moslo bien.",honor:4,fac:{FuerzaNacional:12},mod:"aliado",note:"Me ali\xE9 con la Capitana Restrepo."},{t:"Conf\xEDo en mi fusil. Usted cubra el flanco.",fac:{FuerzaNacional:3},mod:"municion",note:"Cooper\xE9 con Restrepo, con distancia."}]},outro:[[zt,"Vargas escap\xF3. Pero encontramos esto: un contrato. Tierras de desplazados en Casanare y Arauca, a nombre de una empresa del Senador V\xE9lez."],[zt,"Esto es m\xE1s grande de lo que pensaba."]]},{id:"CAS",dept:"Casanare",capital:"Yopal",chapter:4,biome:"llanos",time:"atardecer",weather:"claro",landmark:"pozos",skull:4,title:"Oro Negro",obj:{type:"sabotaje",n:3},e:["CartelDelNorte",15,["fusilero","sicario","ametrallador"]],civ:2,allies:1,brief:[[zt,"El Cartel roba combustible de los oleoductos para procesar droga. Tres v\xE1lvulas ilegales."],[zt,"Ci\xE9rralas sin hacer volar todo el Llano, por favor."],[Ct,"Uy, qu\xE9 olor a gasolina... nadie prenda un cigarrillo."]],choice:{who:zt,text:"Los trabajadores de las v\xE1lvulas son campesinos endeudados con el Cartel.",opts:[{t:"Avis\xE9mosles para que se vayan antes.",hum:6,fac:{Civiles:6},mod:"alerta",note:"Avis\xE9 a los trabajadores endeudados."},{t:"Si est\xE1n ah\xED, es su problema.",hum:-5,mod:"menos",note:"Ignor\xE9 a los trabajadores."}]},outro:[[qe,"Las v\xE1lvulas cerradas. En la oficina del Cartel, un mapa marca un punto en Arauca, en la frontera: \u201CEntrega R\xEDos\u201D."]]},{id:"ARA",dept:"Arauca",capital:"Arauca",chapter:4,biome:"llanos",time:"dia",weather:"claro",landmark:"rio_frontera",skull:4,title:"La Frontera Caliente",obj:{type:"eliminar"},e:["CartelDelNorte",10,["sicario","fusilero","ametrallador"]],e2:["Halcones",10,["fusilero","escopetero","ametrallador"]],civ:2,allies:1,unlock:"m60",brief:[[qe,"En la frontera, el Cartel y Los Halcones se disputan un cargamento. Y a una prisionera."],[Ct,"Se est\xE1n matando entre ellos, hermano. Dejemos que se cansen."],[ti,"Y cuando se cansen, entramos."]],choice:{who:Ct,text:"\xBFApoyamos a un bando para inclinar la pelea?",opts:[{t:"Que se destruyan solos.",honor:3,note:"Dej\xE9 que Cartel y Halcones se desangraran."},{t:"Ayudemos al Cartel. El Patr\xF3n me debe una.",honor:-4,fac:{CartelDelNorte:10,Halcones:-10},mod:"menos",note:"Ayud\xE9 al Cartel en la frontera."}]},outro:[[qe,"Entre los cajones hay una ametralladora M60. Y una celda vac\xEDa con unas iniciales rayadas en la pared: \u201CL.R. \u2014 mar\u201D."],[ti,"El mar... se la llevan a la costa."]]},{id:"VID",dept:"Vichada",capital:"Puerto Carre\xF1o",chapter:4,biome:"llanos",time:"dia",weather:"claro",landmark:"tuparro",skull:4,title:"El Tuparro",obj:{type:"recuperar",n:4},e:["Halcones",14,["fusilero","francotirador","ametrallador"]],civ:0,allies:1,brief:[[zt,"Una avioneta de V\xE9lez se estrell\xF3 en el Tuparro. Lleva documentos que lo hunden."],[zt,"Los Halcones ya est\xE1n all\xE1. Recupera las cuatro cajas."],[ra,"(por radio, desde lejos) Cuida las rocas sagradas, muchacho."]],choice:{who:zt,text:"Si los documentos son reales, \xBFa qui\xE9n se los damos?",opts:[{t:"A la Dra. In\xE9s. Que lleguen a la mesa de paz.",hum:6,fac:{Civiles:8},note:"Decid\xED que las pruebas ir\xEDan a la mesa de paz."},{t:"A usted, Capitana. Que el Estado limpie su casa.",honor:4,fac:{FuerzaNacional:10},note:"Confi\xE9 las pruebas al Estado."},{t:"Me las quedo. Valen mucho.",honor:-6,fac:{CartelDelNorte:6},mod:"municion",note:"Me qued\xE9 con las pruebas para negociar."}]},outro:[[qe,"Los papeles son claros: V\xE9lez financia a Los Halcones para sabotear la paz y quedarse con millones de hect\xE1reas."]]},{id:"SUC",dept:"Sucre",capital:"Sincelejo",chapter:4,biome:"caribe",time:"dia",weather:"claro",landmark:"sabana",skull:4,title:"Sabanas de Sucre",obj:{type:"rescatar",n:4},e:["Halcones",15,["fusilero","escopetero","ametrallador"]],civ:3,allies:1,brief:[[qe,"Sabanas calientes, sombreros vueltiaos y el olor del mar cerca."],[ci,"Los Halcones tienen a cuatro l\xEDderes sociales encerrados en una finca. Los van a \u201Cdesaparecer\u201D esta noche."],[ti,"No esta noche."]],choice:{who:ci,text:"Uno de los l\xEDderes es el que denunci\xF3 a tu Frente por reclutamiento.",opts:[{t:"No importa. Lo saco igual.",hum:8,honor:4,fac:{Civiles:8,FrenteAmazonico:-4},note:"Rescat\xE9 tambi\xE9n al l\xEDder que denunci\xF3 al Frente."},{t:"Que lo saque otro.",hum:-8,fac:{FrenteAmazonico:4,Civiles:-8},mod:"menos",note:"Me negu\xE9 a rescatar al denunciante."}]},outro:[[qe,"Los l\xEDderes llegan a salvo. Uno de ellos te da la mano: \u201CSu hermana pas\xF3 por aqu\xED. La embarcaron en Cartagena.\u201D"]]},{id:"BOL",dept:"Bol\xEDvar",capital:"Cartagena",chapter:4,biome:"caribe",time:"atardecer",weather:"claro",landmark:"murallas",skull:4,title:"La Ciudad Amurallada",obj:{type:"recuperar",n:3},e:["CartelDelNorte",16,["sicario","fusilero","escopetero","ametrallador"]],civ:4,allies:0,unlock:"rpg7",brief:[[qe,"Murallas de piedra, balcones de colores y un puerto lleno de contenedores del Cartel."],[ci,"Los manifiestos de carga prueban el lavado de dinero. Est\xE1n en tres oficinas del puerto."],[Gn,"(llamada) Muchacho... en Cartagena no te puedo proteger. Aqu\xED mandan los de V\xE9lez."]],choice:{who:Gn,text:"Te ofrezco un lanzacohetes a cambio de que no toques mi contenedor.",opts:[{t:"Trato hecho, Don Aurelio.",honor:-5,fac:{CartelDelNorte:10},mod:"municion",note:"Hice un trato con El Patr\xF3n en Cartagena."},{t:"Sus contenedores se hunden con todo lo dem\xE1s.",honor:4,fac:{CartelDelNorte:-10,Civiles:4},note:"Rechac\xE9 el trato de El Patr\xF3n."}]},outro:[[qe,"Los manifiestos muestran un yate: \u201CEsperanza\u201D, rumbo a San Andr\xE9s. Pasajera: Luc\xEDa R\xEDos."]]},{id:"ATL",dept:"Atl\xE1ntico",capital:"Barranquilla",chapter:4,biome:"ciudad",time:"dia",weather:"claro",landmark:"carnaval",skull:4,title:"Carnaval de P\xF3lvora",obj:{type:"eliminar"},e:["Halcones",14,["sicario","fusilero","escopetero"]],civ:8,allies:1,brief:[[qe,"Barranquilla en Carnaval: marimondas, cumbia y miles de personas en la calle."],[zt,"Hay un comando de Halcones disfrazado entre la gente. Quieren matar a un fiscal que investiga a V\xE9lez."],[zt,"Mucho cuidado: hay civiles por todas partes. Cada bala cuenta."]],choice:{who:zt,text:"\xBFEvacuamos la calle o seguimos ocultos?",opts:[{t:"Evacuar. Las vidas primero.",hum:8,fac:{Civiles:6},mod:"alerta",note:"Orden\xE9 evacuar el Carnaval."},{t:"Ocultos. Si nos ven, el fiscal muere.",honor:3,mod:"menos",note:"Pele\xE9 oculto entre la multitud."}]},outro:[[zt,"El fiscal est\xE1 vivo. Y nos dio una pista: V\xE9lez tiene una \u201Ccasa de descanso\u201D en la Sierra Nevada, donde guarda a los testigos."]]},{id:"MAG",dept:"Magdalena",capital:"Santa Marta",chapter:4,biome:"selva",time:"amanecer",weather:"niebla",landmark:"sierra_nevada",skull:4,title:"La Sierra Nevada",obj:{type:"rescatar",n:3},e:["Halcones",15,["fusilero","francotirador","ametrallador","escopetero"]],civ:2,allies:0,brief:[[qe,"Terrazas de piedra antiguas, r\xEDos fr\xEDos y bosque de niebla. La Sierra es el coraz\xF3n del mundo, dicen sus pueblos."],[qe,"Un mamo te detiene en el camino: \u201CAqu\xED no se derrama sangre sin pagar el precio.\u201D"],[ti,"Vengo por tres testigos, abuelo. Solo eso."]],choice:{who:qe,text:"El mamo te pide dejar las armas pesadas fuera de la tierra sagrada.",opts:[{t:"Respeto su tierra. Entro solo con lo necesario.",hum:6,fac:{Civiles:8},mod:"menos",note:"Respet\xE9 la tierra sagrada de la Sierra."},{t:"Lo siento, abuelo. No puedo.",honor:2,fac:{Civiles:-6},mod:"municion",note:"Entr\xE9 armado a la tierra sagrada."}]},outro:[[qe,"Uno de los testigos rescatados era el piloto del yate \u201CEsperanza\u201D: \u201CLa muchacha no fue a San Andr\xE9s. Fue un se\xF1uelo. Pero en la isla est\xE1 el libro contable de V\xE9lez.\u201D"]]},{id:"CES",dept:"Cesar",capital:"Valledupar",chapter:4,biome:"caribe",time:"atardecer",weather:"claro",landmark:"acordeones",skull:4,title:"Tierra de Acordeones",obj:{type:"sabotaje",n:3},e:["Halcones",16,["fusilero","ametrallador","escopetero","francotirador"]],civ:3,allies:1,brief:[[Ct,"\xA1Ceniza! Hay festival vallenato en el pueblo. Hasta la guerra se detiene por un acorde\xF3n."],[Ct,"Pero los Halcones no. Tienen tres camiones con armas para el golpe en Bogot\xE1."],[ti,"Entonces esos camiones no llegan a Bogot\xE1."]],choice:{who:Ct,text:"Hermano... cuando esto acabe, \xBFme vas a ayudar a ser futbolista?",opts:[{t:"Te voy a ver jugar en el Camp\xEDn, Flaco. Te lo juro.",hum:6,mod:"aliado",note:"Le promet\xED a Marcos verlo jugar."},{t:"Conc\xE9ntrate. No hay \u201Cdespu\xE9s\u201D en la guerra.",honor:4,mod:"municion",note:"Le cort\xE9 el sue\xF1o a Marcos."}]},outro:[[qe,"Los camiones arden. Marcos toca un acorde\xF3n abandonado, desafinado, y por un momento todos se r\xEDen."]]},{id:"LAG",dept:"La Guajira",capital:"Riohacha",chapter:4,biome:"desierto",time:"dia",weather:"claro",landmark:"molinos",skull:5,title:"El Viento del Desierto",obj:{type:"extraccion"},e:["CartelDelNorte",17,["sicario","fusilero","ametrallador","francotirador"]],civ:2,allies:0,brief:[[qe,"Dunas, molinos de viento y el mar m\xE1s azul que has visto. Tierra wayuu."],[qe,"Los contrabandistas del Cartel controlan las trochas al Cabo de la Vela. Ah\xED te espera una lancha a San Andr\xE9s."],[qe,"Una mujer wayuu teje a la sombra de una enramada: \u201CEl viento ve todo, alijuna. Cu\xEDdate de \xE9l.\u201D"]],choice:{who:qe,text:"La mujer ofrece guiarte por un camino escondido si compartes tu agua.",opts:[{t:"Le doy mi agua. Gracias, se\xF1ora.",hum:6,fac:{Civiles:6},mod:"menos",note:"Compart\xED mi agua con una tejedora wayuu."},{t:"Necesito mi agua. Ir\xE9 por la trocha.",honor:2,mod:"municion",note:"Segu\xED solo por el desierto."}]},outro:[[qe,"La lancha arranca hacia el norte. Atr\xE1s, el Cabo de la Vela se ti\xF1e de naranja."]]},{id:"SAP",dept:"San Andr\xE9s y Providencia",capital:"San Andr\xE9s",chapter:4,biome:"isla",time:"dia",weather:"claro",landmark:"mar_siete_colores",skull:4,title:"El Mar de Siete Colores",obj:{type:"jefe",boss:"el contador \u201CGringo\u201D Lemaitre"},e:["CartelDelNorte",14,["sicario","sicario","fusilero","escopetero"]],civ:4,allies:0,boss:{name:"Contador \u201CGringo\u201D Lemaitre",type:"ametrallador",hp:600},brief:[[qe,"Agua de siete azules, m\xFAsica kriol y un yate de lujo atracado en el muelle."],[qe,"El contador de V\xE9lez y El Patr\xF3n guarda el libro contable en su villa. \xC9l sabe a d\xF3nde llevaron a Luc\xEDa."],[ti,"Despu\xE9s de esto, se acaba el escondite, Senador."]],choice:{who:qe,text:"El contador ofrece una fortuna en d\xF3lares por tu silencio.",opts:[{t:"Gu\xE1rdese su plata.",honor:6,hum:2,fac:{CartelDelNorte:-8},note:"Rechac\xE9 el soborno del contador."},{t:"Acepto la plata... y el libro tambi\xE9n.",honor:-10,fac:{CartelDelNorte:12},mod:"municion",note:"Acept\xE9 el soborno del contador."}]},outro:[[qe,"El libro tiene todo: nombres, fechas, cuentas. Y una nota: \u201CTestigo L. R\xEDos \u2014 base Guatavita. Eliminar tras la firma.\u201D"],[ti,"Guatavita... Cundinamarca. Voy por ti, Luc\xEDa."]]},{id:"NSA",dept:"Norte de Santander",capital:"C\xFAcuta",chapter:5,biome:"ciudad",time:"atardecer",weather:"claro",landmark:"puente_frontera",skull:5,title:"El Puente de la Frontera",obj:{type:"eliminar"},e:["Halcones",18,["fusilero","escopetero","ametrallador","francotirador","sicario"]],civ:4,allies:2,brief:[[jt,"Ceniza. Volv\xED por ti. Los Halcones se reagrupan en C\xFAcuta antes de subir a Bogot\xE1."],[jt,"S\xE9 que hablas con la Capitana. S\xE9 que la doctora te cambi\xF3. No importa: hoy peleamos juntos."],[jt,"Despu\xE9s de esto... tendremos que hablar."]],choice:{who:jt,text:"\xBFSigues siendo de los nuestros, Ceniza?",opts:[{t:"Siempre fui del Frente, Comandante.",honor:6,fac:{FrenteAmazonico:10},mod:"aliado",note:"Le dije a Ara\xF1a que segu\xEDa con el Frente."},{t:"Soy de mi gente, Comandante. No de un bando.",hum:6,fac:{FrenteAmazonico:-6,Civiles:6},note:"Le dije a Ara\xF1a que ya no ten\xEDa bando."}]},outro:[[jt,"Peleaste bien. Ma\xF1ana, Santander. El ca\xF1\xF3n es el \xFAnico camino que Vargas no vigila."]]},{id:"SAN",dept:"Santander",capital:"Bucaramanga",chapter:5,biome:"andes",time:"dia",weather:"claro",landmark:"chicamocha",skull:5,title:"El Ca\xF1\xF3n del Chicamocha",obj:{type:"extraccion"},e:["FuerzaNacional",17,["fusilero","francotirador","ametrallador"]],e2:["Halcones",6,["fusilero"]],civ:0,allies:1,brief:[[qe,"El ca\xF1\xF3n: kil\xF3metros de roca dorada cayendo hacia el r\xEDo. Un error y no hay regreso."],[br,"(radio) Ceniza... s\xE9 que tienes el libro. Entr\xE9gamelo y te dejo vivir."],[zt,"(radio) No le creas. Vargas ya no tiene nada que perder."]],choice:{who:br,text:"\xBFQu\xE9 me respondes, guerrillero?",opts:[{t:"Venga a buscarlo, Coronel.",honor:6,fac:{FuerzaNacional:-4},mod:"alerta",note:"Desafi\xE9 a Vargas por radio."},{t:"(silencio de radio y avanzar escondido)",honor:1,mod:"menos",note:"Ignor\xE9 a Vargas y avanc\xE9 en silencio."}]},outro:[[zt,"Lo lograste. Vargas se repleg\xF3 a Boyac\xE1, al puente hist\xF3rico. Quiere cerrarte el paso a Bogot\xE1."]]},{id:"BOY",dept:"Boyac\xE1",capital:"Tunja",chapter:5,biome:"paramo",time:"amanecer",weather:"niebla",landmark:"puente_boyaca",skull:5,title:"El Puente de Boyac\xE1",obj:{type:"jefe",boss:"el Coronel Vargas"},e:["FuerzaNacional",16,["fusilero","ametrallador","francotirador","escopetero"]],civ:0,allies:1,boss:{name:"Coronel Vargas",type:"fusilero",hp:650,char:"coronel_vargas"},brief:[[qe,"Niebla sobre el p\xE1ramo y un peque\xF1o puente de piedra donde una vez se gan\xF3 la independencia."],[br,"Aqu\xED empez\xF3 este pa\xEDs, guerrillero. Y aqu\xED se acaba tu historia."],[zt,"Ceniza, mis soldados no saben que Vargas es corrupto. No los mates si puedes evitarlo."]],choice:{who:zt,text:"Si capturamos a Vargas vivo, puede declarar contra V\xE9lez.",opts:[{t:"Lo quiero vivo. Que hable en un juicio.",hum:6,honor:6,fac:{FuerzaNacional:10},note:"Decid\xED entregar a Vargas a la justicia."},{t:"Vargas firm\xF3 la lista de mi pueblo. Se acaba hoy.",hum:-6,fac:{FrenteAmazonico:6,FuerzaNacional:-6},mod:"municion",note:"Fui a matar a Vargas."}]},outro:[[br,"(herido) V\xE9lez... me va a matar de todas formas... La muchacha... est\xE1 en Guatavita... con Salcedo. Corran."]]},{id:"CUN",dept:"Cundinamarca",capital:"Bogot\xE1 (sede)",chapter:5,biome:"paramo",time:"noche",weather:"lluvia",landmark:"guatavita",skull:5,title:"La Laguna Sagrada",obj:{type:"rescatar",n:1},e:["Halcones",18,["fusilero","escopetero","ametrallador","francotirador"]],civ:0,allies:1,rescueLucia:!0,boss:{name:"Buitre Salcedo",type:"escopetero",hp:700,char:"buitre_salcedo"},brief:[[qe,"La laguna de Guatavita, redonda como un espejo negro bajo la lluvia. En la orilla, una base de Los Halcones."],[k_,"(meg\xE1fono) \xA1Ceniza! Tu hermana est\xE1 aqu\xED. Ven por ella... si te atreves."],[Ct,"Hermano, es una trampa. Lo s\xE9. Pero voy contigo."]],choice:{who:Ct,text:"Si las cosas salen mal... \xBFa qui\xE9n salvo primero, a Luc\xEDa o a ti?",opts:[{t:"A Luc\xEDa. Siempre a Luc\xEDa.",hum:6,honor:4,mod:"aliado",note:"Le ped\xED a Marcos salvar primero a Luc\xEDa."},{t:"Nadie se queda atr\xE1s. Ni t\xFA, Flaco.",honor:6,mod:"botiquin",note:"Promet\xED que nadie se quedaba atr\xE1s."}]},outro:[[G_,"\xBF...Hermano? \xA1Hermano! Sab\xEDa que vendr\xEDas. Yo los vi, esa noche. Vi al Senador en la finca, dando la orden."],[ti,"Ya pas\xF3, Luc\xEDa. Ya pas\xF3. Ahora vamos a Bogot\xE1. Todo el pa\xEDs lo va a saber."]]},{id:"DC",dept:"Bogot\xE1 D.C.",capital:"Bogot\xE1",chapter:5,biome:"ciudad",time:"atardecer",weather:"lluvia",landmark:"monserrate",skull:5,final:!0,title:"La Capital Gris",obj:{type:"jefe",boss:"la guardia del Senador V\xE9lez"},e:["Halcones",20,["fusilero","escopetero","ametrallador","francotirador","sicario"]],civ:5,allies:2,heli:!0,boss:{name:"Senador V\xE9lez (guardia blindada)",type:"ametrallador",hp:900,char:"senador_velez"},brief:[[qe,"Bogot\xE1. Lluvia fr\xEDa, cerros envueltos en niebla y la mesa de paz instalada en el centro."],[ci,"Tenemos el libro, los documentos y a Luc\xEDa. Si llegamos a la mesa, V\xE9lez cae."],[H_,"(televisi\xF3n) \u201CColombia merece paz. Y yo, Esteban V\xE9lez, la voy a firmar.\u201D"],[zt,"Su guardia privada y un helic\xF3ptero de Los Halcones cubren el edificio. Es ahora o nunca."]],choice:{who:qe,text:"Antes de entrar, todos te miran: Ara\xF1a, In\xE9s, Restrepo, Luc\xEDa. Y tu tel\xE9fono suena: es El Patr\xF3n.",opts:[{t:"Llevar las pruebas a la mesa de paz, a la vista de todo el pa\xEDs.",hum:15,honor:10,fac:{Civiles:15},final:"la_paz_imperfecta",note:"Eleg\xED llevar la verdad a la mesa de paz."},{t:"Entregar todo a la Capitana Restrepo y a la justicia del Estado.",honor:12,fac:{FuerzaNacional:25},final:"el_hombre_del_estado",note:"Eleg\xED entregar todo al Estado."},{t:"Hacer justicia a la manera del Frente: V\xE9lez no sale vivo.",hum:-12,fac:{FrenteAmazonico:25},final:"la_selva_lo_reclamo",note:"Eleg\xED la justicia del Frente."},{t:"Contestar a El Patr\xF3n: con el libro, el pa\xEDs es nuestro.",honor:-15,fac:{CartelDelNorte:30},final:"el_senor_del_norte",note:"Eleg\xED el poder de El Patr\xF3n."}]},outro:[[qe,"El helic\xF3ptero cae envuelto en humo sobre los cerros. V\xE9lez, rodeado, ya no tiene a d\xF3nde huir."]]}],ds={la_paz_imperfecta:{name:"La Paz Imperfecta",tone:"Esperanzador pero agridulce",color:"#e0b52c",test:s=>s.hum>=60&&s.honor>=50,text:["Las pruebas se leen en voz alta frente a las c\xE1maras. El Senador V\xE9lez sale esposado del recinto mientras la lluvia lava las escalinatas.","El acuerdo se firma meses despu\xE9s. No es perfecto: hay quienes no lo cumplen y la tierra tarda en volver a sus due\xF1os. Pero hay pueblos donde por primera vez en d\xE9cadas los ni\xF1os duermen sin o\xEDr disparos.","Luc\xEDa declara ante la Comisi\xF3n de la Verdad. La Dra. In\xE9s abre una cl\xEDnica en el Caquet\xE1. La profe Yolanda te manda una foto: todos sus muchachos, graduados.","T\xFA siembras cacao en la tierra de tus padres. Cuando te preguntan tu nombre, ya no dices \u201CCeniza\u201D."]},el_hombre_del_estado:{name:"El Hombre del Estado",tone:"Autoritario, fr\xEDo",color:"#3d6fb0",test:s=>s.fac.FuerzaNacional>=60&&s.honor>=45,text:["Entregas todo a la Capitana Restrepo. V\xE9lez cae, pero el juicio es a puerta cerrada y la verdad completa nunca llega al p\xFAblico.","Te ofrecen un indulto a cambio de servir como informante. Aceptas. Con los a\xF1os, Restrepo asciende a general y t\xFA te vuelves su sombra.","Hay orden en las carreteras. Tambi\xE9n hay silencio. Luc\xEDa vive protegida bajo otro nombre, lejos de ti.","A veces, en las noches fr\xEDas de Bogot\xE1, te preguntas si cambiaste de bando... o solo de uniforme."]},la_selva_lo_reclamo:{name:"La Selva lo Reclam\xF3",tone:"Tr\xE1gico, inevitable",color:"#4f8a34",test:s=>s.fac.FrenteAmazonico>=65&&s.hum<60,text:["V\xE9lez muere en las escalinatas del Capitolio. El pa\xEDs entero lo ve. La mesa de paz se rompe esa misma noche.","El Comandante Ara\xF1a cae meses despu\xE9s en un bombardeo. Los muchachos te miran a ti. Ahora el comandante eres t\xFA.","Luc\xEDa no te habla. In\xE9s tampoco. Marcos guarda un bal\xF3n desinflado en su equipo, por si acaso.","La selva te recibe como a uno de los suyos. Y como a todos los suyos, alg\xFAn d\xEDa te va a tragar."]},el_senor_del_norte:{name:"El Se\xF1or del Norte",tone:"Oscuro, corrupto",color:"#c43b3b",test:s=>s.fac.CartelDelNorte>=55&&s.honor<45,text:["Con el libro contable en tus manos, V\xE9lez se arrodilla. Y El Patr\xF3n sonr\xEDe: ahora el Senador trabaja para ustedes.","Las rutas del Pac\xEDfico, las dragas del Guain\xEDa, los puertos de Cartagena. Todo es tuyo cuando Don Aurelio muere \u201Cde un infarto\u201D.","Tienes fincas, helic\xF3pteros y guardaespaldas. Luc\xEDa se fue al extranjero y no contesta tus llamadas.","En el espejo de tu mansi\xF3n en Medell\xEDn ya no ves a un muchacho del Caquet\xE1. Ves a El Patr\xF3n."]},la_ceniza:{name:"La Ceniza",tone:"Nihilista, devastador",color:"#888888",test:()=>!0,text:["Nadie conf\xEDa en ti. El Frente te llama traidor, el Estado te busca, El Patr\xF3n te puso precio.","Las pruebas desaparecen en un \u201Cincendio\u201D en un archivo. V\xE9lez da otro discurso sobre la paz.","Te encuentran en una trocha del Caquet\xE1, cerca de la finca donde todo empez\xF3. Solo. Sin bando. Sin causa.","Luc\xEDa sobrevive. Ella s\xED cuenta la historia. Y en su historia, t\xFA no eres un villano: eres una v\xEDctima m\xE1s de una guerra que se come a sus hijos."]}},Kf=["la_paz_imperfecta","el_hombre_del_estado","la_selva_lo_reclamo","el_senor_del_norte","la_ceniza"],hu={fusilero:{name:"Fusilero",hp:100,weapon:"ak47",speed:3.2,range:55,burst:4,cd:1.1},escopetero:{name:"Escopetero",hp:130,weapon:"remington870",speed:3.8,range:16,burst:1,cd:1.2},ametrallador:{name:"Ametrallador",hp:170,weapon:"m60",speed:2.4,range:60,burst:6,cd:1.9},francotirador:{name:"Francotirador",hp:80,weapon:"dragunov",speed:2.6,range:140,burst:1,cd:3.2},sicario:{name:"Sicario",hp:85,weapon:"mini_uzi",speed:4.2,range:28,burst:6,cd:.9}},Qf={FrenteAmazonico:"ak47",FuerzaNacional:"galil",Halcones:"ak47",CartelDelNorte:"ak47"},cn={Ejercito:{name:"Ej\xE9rcito",css:"#6b8a4a",look:{top:4872762,pants:4082226,hat:"casco",hatColor:3819056,camo:!0,vest:3818024},weapon:"galil"},Policia:{name:"Polic\xEDa",css:"#3f7a4a",look:{top:4020797,pants:3096367,hat:"gorra",hatColor:2767402,vest:13162554},weapon:"galil"},Guerrilla:{name:"Guerrilla",css:"#8a7a3a",look:{top:4872754,pants:3818536,hat:"boina",hatColor:1907997,extra:"canana"},weapon:"ak47"},Paramilitares:{name:"Paramilitares",css:"#7a7a7a",look:{top:3815988,pants:2763302,hat:"gorra",hatColor:1118481,camo:!0},weapon:"ak47"},Rescate:{name:"Brigada de rescate",css:"#e07020",look:{top:14708768,pants:2767450,hat:"casco",hatColor:15790320},weapon:"beretta92"},Humanitaria:{name:"Misi\xF3n \u201Chumanitaria\u201D",css:"#f0f0f0",look:{top:15921906,pants:3820138,hat:"gorra",hatColor:15921906,extra:"cruz"},weapon:"beretta92"}},Kt="Narrador",oa=[{id:"delicias",dept:"PUT",name:"Toma de la base de Las Delicias",date:"30 de agosto de 1996",place:"Base militar Las Delicias, La Tagua, Puerto Legu\xEDzamo (Putumayo)",kind:"Ataque guerrillero",playable:!0,summary:"Hacia las 7 de la noche, mientras la tropa estaba en formaci\xF3n, el Bloque Sur de las FARC atac\xF3 la base militar de Las Delicias. Muchos soldados llevaban apenas meses de servicio. Fue el primero de una serie de grandes ataques de esa guerrilla en los a\xF1os noventa y el inicio del largo pulso por el \u201Ccanje\u201D de uniformados secuestrados.",toll:"El Consejo de Estado registra 27 soldados muertos, 17 heridos y 60 secuestrados (otras fuentes hablan de hasta 31 muertos). La justicia conden\xF3 a la Naci\xF3n por fallas de planeaci\xF3n y seguridad.",memory:"Los soldados secuestrados fueron liberados tiempo despu\xE9s en un acuerdo humanitario. Los sobrevivientes y sus familias siguen reclamando reparaci\xF3n.",sources:["https://www.colombia.com/actualidad/nacionales/sdi/11898/estado-debe-pagar-millonaria-indemnizacion-por-toma-de-base-militar-en-1996","https://www.bluradio.com/nacion/estado-debe-pagar-mas-de-800-millones-a-un-soldado-y-su-familia-por-toma-de-las-delicias-rg10"],game:{side:"Ejercito",biome:"selva",time:"noche",weather:"lluvia",landmark:"base_militar",obj:{type:"rescatar",n:5,who:"Soldado herido",hostageFaction:"Ejercito",text:"Rescata a 5 soldados heridos (USAR) y ll\xE9valos a la lancha"},allies:4,enemies:["Guerrilla",26,["fusilero","fusilero","ametrallador","escopetero"]],civ:0,loadout:["machete","beretta92","galil"],skull:3,intro:[[Kt,"Putumayo, 30 de agosto de 1996. Cae la noche y la base est\xE1 siendo rodeada."],[Kt,"Recreaci\xF3n: eres parte de la patrulla de refuerzo. Rescata a los soldados heridos y ll\xE9valos a la lancha de evacuaci\xF3n."]]}},{id:"billar",dept:"CAQ",name:"Batalla de El Billar",date:"1 al 3 de marzo de 1998",place:"Quebrada El Billar, Cartagena del Chair\xE1 (Caquet\xE1)",kind:"Ataque guerrillero",playable:!0,summary:"El Batall\xF3n de Contraguerrillas n.\xB0 52 de la Brigada M\xF3vil n.\xB0 3 fue atacado por varias estructuras de las FARC cerca de la quebrada El Billar. Es recordada como una de las mayores derrotas militares del Ej\xE9rcito. Los an\xE1lisis posteriores se\xF1alaron falta de apoyo a\xE9reo, de inteligencia y de material de guerra.",toll:"Seg\xFAn el Ej\xE9rcito, 64 soldados murieron, 19 resultaron heridos y 43 fueron secuestrados (otras fuentes judiciales citan 61 muertos). Algunos secuestrados permanecieron m\xE1s de una d\xE9cada en cautiverio.",memory:"Ante la JEP, excomandantes de las FARC reconocieron su responsabilidad por los secuestros de El Billar.",sources:["https://www.cgfm.mil.co/fr/node/14954","https://www.elespectador.com/judicial/el-billar-caqueta-grave-error-operacional-article-514605/"],game:{side:"Ejercito",biome:"selva",time:"dia",weather:"niebla",landmark:"trocha",obj:{type:"extraccion",text:"Rompe el cerco y llega con tu escuadra a la extracci\xF3n"},allies:7,enemies:["Guerrilla",32,["fusilero","fusilero","ametrallador","francotirador","escopetero"]],civ:0,loadout:["machete","beretta92","galil","m60"],skull:4,intro:[[Kt,"Caquet\xE1, marzo de 1998. El batall\xF3n est\xE1 rodeado en la selva, sin apoyo a\xE9reo."],[Kt,"Recreaci\xF3n: abre paso con tu escuadra hasta el punto de extracci\xF3n."]]}},{id:"jaque",dept:"GUV",name:"Operaci\xF3n Jaque",date:"2 de julio de 2008",place:"Selva del Guaviare, cerca del r\xEDo Apaporis",kind:"Operaci\xF3n de la Fuerza P\xFAblica",playable:!0,stealth:!0,summary:"Tras infiltrar las comunicaciones de las FARC, el Ej\xE9rcito mont\xF3 una falsa misi\xF3n humanitaria: dos helic\xF3pteros pintados como de una ONG llegaron a recoger a los secuestrados como si fuera un traslado ordenado por la propia guerrilla. Un hombre y una mujer se hicieron pasar por m\xE9dico y enfermera. El rescate dur\xF3 22 minutos y se hizo sin disparar.",toll:"Fueron liberadas 15 personas: \xCDngrid Betancourt, tres contratistas estadounidenses y once militares y polic\xEDas. No hubo muertos.",memory:"Algunos rescatados llevaban m\xE1s de diez a\xF1os secuestrados. La operaci\xF3n se cita como ejemplo de que la inteligencia puede salvar m\xE1s vidas que la fuerza.",sources:["https://www.elpais.com.co/colombia/operacion-jaque-18-anos-de-la-historica-liberacion-de-15-secuestrados-0223.html","https://www.noticiasrcn.com/colombia/operacion-jaque-recuento-del-2-de-julio-de-2008-449119"],game:{side:"Humanitaria",biome:"selva",time:"dia",weather:"claro",landmark:"none",obj:{type:"rescatar",n:5,who:"Secuestrado",text:"Gu\xEDa a 5 secuestrados (USAR) al helic\xF3ptero sin disparar"},allies:0,enemies:["Guerrilla",16,["fusilero","fusilero","ametrallador"]],civ:0,loadout:["beretta92"],skull:3,heliExtract:!0,intro:[[Kt,"Guaviare, 2 de julio de 2008. Llegas en un helic\xF3ptero pintado de blanco, con chaleco de \u201Cmisi\xF3n humanitaria\u201D."],[Kt,"Recreaci\xF3n de sigilo: nadie debe descubrir el enga\xF1o. Si disparas, la operaci\xF3n fracasa. Gu\xEDa a los secuestrados hasta el helic\xF3ptero."]]}},{id:"mitu",dept:"VAU",name:"Toma de Mit\xFA y Operaci\xF3n Vuelo de \xC1ngel",date:"1 al 4 de noviembre de 1998",place:"Mit\xFA, capital del Vaup\xE9s",kind:"Ataque guerrillero y retoma",playable:!0,summary:"Antes del amanecer, cerca de 1.500 guerrilleros de las FARC atacaron Mit\xFA con fusiles y cilindros bomba. Unos 120 polic\xEDas resistieron en su estaci\xF3n hasta quedarse sin munici\xF3n. El Ej\xE9rcito retom\xF3 la ciudad d\xEDas despu\xE9s en la llamada Operaci\xF3n Vuelo de \xC1ngel.",toll:"Murieron 16 polic\xEDas, 14 militares y 11 civiles seg\xFAn Blu Radio (otras cifras llegan a 43 muertos). Decenas de polic\xEDas fueron secuestrados, entre ellos su comandante, que pas\xF3 cerca de 12 a\xF1os en cautiverio.",memory:"La justicia conden\xF3 al Estado por no proteger a la poblaci\xF3n. Las v\xEDctimas de Mit\xFA a\xFAn piden verdad y reparaci\xF3n.",sources:["https://www.bluradio.com/nacion/se-cumplen-28-anos-de-la-toma-de-las-farc-a-mitu-que-se-extendio-por-tres-dias-y-dejo-41-muertos-rg10","https://www.semana.com/nacion/articulo/toma-de-mitu-20-anos-despues/589108/"],game:{side:"Policia",biome:"selva",time:"amanecer",weather:"niebla",landmark:"pueblo",obj:{type:"defender",t:150,text:"Resiste en la estaci\xF3n de Polic\xEDa (zona azul)"},allies:6,enemies:["Guerrilla",34,["fusilero","fusilero","ametrallador","escopetero","francotirador"]],civ:8,loadout:["machete","beretta92","galil","remington870"],skull:4,intro:[[Kt,"Mit\xFA, 1 de noviembre de 1998, 4:30 a. m. Las primeras explosiones despiertan al pueblo."],[Kt,"Recreaci\xF3n: resiste con los polic\xEDas en la estaci\xF3n hasta que llegue el Ej\xE9rcito. Protege a los civiles."]]}},{id:"patascoy",dept:"NAR",name:"Ataque al cerro de Patascoy",date:"21 de diciembre de 1997",place:"Base de comunicaciones del Ej\xE9rcito, cerro Patascoy (l\xEDmites de Nari\xF1o y Putumayo)",kind:"Ataque guerrillero",playable:!0,summary:"De madrugada, en un cerro fr\xEDo y nublado, cerca de 300 guerrilleros de las FARC atacaron a los soldados que custodiaban la estaci\xF3n de comunicaciones del Ej\xE9rcito. Casi todos eran j\xF3venes que prestaban servicio militar.",toll:"Murieron 10 militares y 18 fueron secuestrados. Uno de ellos, Libio Jos\xE9 Mart\xEDnez, pas\xF3 14 a\xF1os secuestrado y muri\xF3 en cautiverio en 2011.",memory:"El secuestro del cabo Pablo Emilio Moncayo inspir\xF3 las largas caminatas de su padre, el \u201Cprofesor Moncayo\u201D, por la liberaci\xF3n de los secuestrados.",sources:["https://www.elespectador.com/colombia/mas-regiones/libio-jose-martinez-espero-14-anos-su-libertad-article-136226/","https://diariodelsur.com.co/noticias/patascoy-la-memoria-escrita-de-1-286-dias-de-secuestro-en-la-selva"],game:{side:"Ejercito",biome:"paramo",time:"noche",weather:"niebla",landmark:"base_militar",antenas:!0,obj:{type:"defender",t:120,text:"Defiende la estaci\xF3n de comunicaciones (zona azul)"},allies:4,enemies:["Guerrilla",26,["fusilero","fusilero","ametrallador","escopetero"]],civ:0,loadout:["machete","beretta92","galil"],skull:4,intro:[[Kt,"Cerro Patascoy, 21 de diciembre de 1997, 2 de la madrugada. Fr\xEDo, niebla y un estallido."],[Kt,"Recreaci\xF3n: defiende la estaci\xF3n de comunicaciones hasta el amanecer."]]}},{id:"libertad1",dept:"CUN",name:"Operaci\xF3n Libertad I",date:"Junio a diciembre de 2003",place:"La Palma, Yacop\xED, Caparrap\xED y otros municipios de Cundinamarca",kind:"Operaci\xF3n de la Fuerza P\xFAblica",playable:!0,defuse:!0,summary:"Ofensiva de m\xE1s de 8.000 militares para recuperar municipios de Cundinamarca disputados entre las FARC y las AUC, y frenar el cerco que la guerrilla montaba alrededor de Bogot\xE1. Los soldados avanzaron entre campos minados.",toll:"En sus primeras semanas el Ej\xE9rcito desactiv\xF3 cerca de 160 minas antipersonal, algunas de las cuales ya hab\xEDan dejado v\xEDctimas. En seis meses quedaron fuera de combate cinco jefes de frentes guerrilleros.",memory:"Las minas antipersonal siguen siendo una de las heridas m\xE1s duraderas del conflicto para campesinos y soldados.",sources:["https://www.semana.com/noticias/articulo/libertad-uno-batalla-contra-farc/59347-3","https://www.eluniverso.com/2004/04/26/0001/14/C91F86B86703445EBCD0BA9DD3DF4B9B.html"],game:{side:"Ejercito",biome:"andes",time:"dia",weather:"claro",landmark:"none",obj:{type:"sabotaje",n:4,label:"Desactivar mina (mant\xE9n)",text:"Desactiva 4 minas antipersonal (mant\xE9n USAR)"},allies:8,enemies:["Guerrilla",20,["fusilero","francotirador","ametrallador"]],e2:["Paramilitares",10,["fusilero","escopetero"]],civ:4,loadout:["machete","beretta92","galil","dragunov"],skull:4,intro:[[Kt,"Cundinamarca, 2003. El campo est\xE1 sembrado de minas y dos grupos armados se disputan las veredas."],[Kt,"Recreaci\xF3n: desactiva las minas para abrir el paso a los campesinos y a tu batall\xF3n."]]}},{id:"sodoma",dept:"MET",name:"Operaci\xF3n Sodoma",date:"22 y 23 de septiembre de 2010",place:"Vereda La Escalera, serran\xEDa de La Macarena (Meta)",kind:"Operaci\xF3n de la Fuerza P\xFAblica",playable:!0,airstrike:!0,summary:"Tras meses de inteligencia de la Polic\xEDa, la Fuerza P\xFAblica bombarde\xF3 durante unas dos horas el campamento del jefe militar de las FARC y luego desembarc\xF3 tropas en medio de varios combates. Fue el mayor despliegue de su tipo hasta entonces.",toll:"Participaron unos 400 integrantes de fuerzas especiales y 56 aeronaves. Muri\xF3 el jefe militar de las FARC junto con otros guerrilleros, y dos uniformados perdieron la vida.",memory:"Para los habitantes de La Macarena, el fin de la presencia guerrillera no trajo por s\xED solo el desarrollo prometido.",sources:["https://www.noticiasrcn.com/nacional/operacion-sodoma-10-anos-despues-del-operativo-que-puso-fin-la-leyenda-del-mono-jojoy","https://www.lafm.com.co/judicial/el-dia-en-que-el-mono-jojoy-cayo-por-sus-zapatos"],game:{side:"Ejercito",biome:"selva",time:"amanecer",weather:"claro",landmark:"none",obj:{type:"eliminar",text:"Asegura el campamento tras el bombardeo"},allies:9,enemies:["Guerrilla",28,["fusilero","fusilero","ametrallador","escopetero","francotirador"]],civ:0,loadout:["machete","beretta92","m4a1","m60"],skull:4,intro:[[Kt,"La Macarena, septiembre de 2010. Primero vienen los aviones. Despu\xE9s, t\xFA."],[Kt,"Recreaci\xF3n: tras el bombardeo, asegura el campamento con tu escuadra de fuerzas especiales."]]}},{id:"odiseo",dept:"CAU",name:"Operaci\xF3n Odiseo",date:"4 de noviembre de 2011",place:"Vereda El Chirriadero, Su\xE1rez (Cauca)",kind:"Operaci\xF3n de la Fuerza P\xFAblica",playable:!0,helis:!0,summary:"Tras meses de persecuci\xF3n por Tolima, Huila, Valle y Cauca, Ej\xE9rcito, Fuerza A\xE9rea y Polic\xEDa cercaron al m\xE1ximo jefe de las FARC en las monta\xF1as de Su\xE1rez. Las tropas descendieron de helic\xF3pteros en menos de un minuto y combatieron durante horas.",toll:"Participaron entre 800 y 1.000 uniformados con decenas de helic\xF3pteros. Murieron el m\xE1ximo comandante de las FARC y otros dos guerrilleros. Un soldado result\xF3 herido.",memory:"Un a\xF1o despu\xE9s comenzaron en La Habana los di\xE1logos de paz que llevaron al acuerdo de 2016.",sources:["https://www.vanguardia.com/colombia/2011/11/06/vea-las-imagenes-de-la-primera-fase-de-la-operacion-odiseo/","https://www.ecoi.net/de/dokument/1056747.html"],game:{side:"Ejercito",biome:"andes",time:"dia",weather:"niebla",landmark:"none",obj:{type:"jefe",boss:"el comandante de la columna",text:"Encuentra y neutraliza al comandante de la columna"},boss:{name:"Comandante de la columna (personaje ficticio)",type:"fusilero",hp:500},allies:9,enemies:["Guerrilla",24,["fusilero","fusilero","ametrallador","francotirador"]],civ:0,loadout:["machete","beretta92","m4a1","dragunov"],skull:4,intro:[[Kt,"Su\xE1rez, Cauca, noviembre de 2011. Los helic\xF3pteros te dejan en una ladera cubierta de niebla."],[Kt,"Recreaci\xF3n: persigue a la columna guerrillera y captura o neutraliza a su comandante."]]}},{id:"bojaya",dept:"CHO",name:"Masacre de Bojay\xE1",date:"2 de mayo de 2002",place:"Bellavista, Bojay\xE1 (Choc\xF3), a orillas del r\xEDo Atrato",kind:"Crimen contra la poblaci\xF3n civil",playable:!0,humanitarian:!0,summary:"Durante combates entre las FARC y paramilitares de las AUC dentro del pueblo, cientos de habitantes se refugiaron en la iglesia de San Pablo Ap\xF3stol. Un cilindro bomba lanzado por las FARC cay\xF3 dentro de la iglesia.",toll:"Murieron al menos 79 personas, entre ellas 48 menores de edad, seg\xFAn el registro oficial citado por RCN; otras fuentes hablan de hasta 119 v\xEDctimas. Miles de personas fueron desplazadas.",memory:"El 2 de mayo es el D\xEDa Conmemorativo de las V\xEDctimas de Bojay\xE1. La comunidad dice que est\xE1 dispuesta a perdonar, pero no a olvidar.",sources:["https://www.noticiasrcn.com/colombia/asi-va-reparacion-a-victimas-de-la-masacre-de-bojaya-689457","https://www.unidadvictimas.gov.co/wp-content/uploads/2021/04/paperbojayaimpresion.pdf"],game:{side:"Rescate",biome:"pacifico",time:"dia",weather:"lluvia",landmark:"pueblo",obj:{type:"rescatar",n:6,who:"Habitante",evac:!0,text:"Gu\xEDa a 6 habitantes (USAR) lejos del fuego cruzado"},allies:3,allyFaction:"Ejercito",enemies:["Guerrilla",12,["fusilero","fusilero","ametrallador"]],e2:["Paramilitares",12,["fusilero","escopetero","ametrallador"]],civ:6,loadout:["beretta92"],skull:3,intro:[[Kt,"Bojay\xE1, 2002. Dos grupos armados combaten en medio de las casas. La gente no tiene a d\xF3nde huir."],[Kt,"Misi\xF3n humanitaria inspirada en los hechos: gu\xEDa a los habitantes lejos del fuego cruzado, hasta las lanchas."]]}},{id:"marquetalia",dept:"TOL",name:"Operaci\xF3n Marquetalia",date:"Mayo de 1964",place:"Marquetalia, Planadas (Tolima)",kind:"Operaci\xF3n de la Fuerza P\xFAblica",playable:!1,summary:"El Gobierno lanz\xF3 una gran ofensiva militar para recuperar la regi\xF3n de Marquetalia, donde se hab\xEDa asentado un n\xFAcleo de autodefensa campesina armada. El Ej\xE9rcito la present\xF3 como una acci\xF3n c\xEDvico-militar; los campesinos la denunciaron como una agresi\xF3n. Sus combatientes escaparon.",toll:"Las fuentes coinciden en que hab\xEDa 48 hombres armados entre una poblaci\xF3n de cerca de mil habitantes. El n\xFAmero de soldados es objeto de debate.",memory:"Los sobrevivientes fundaron las FARC ese mismo a\xF1o. Marquetalia sigue siendo un punto central en el debate sobre el origen del conflicto.",sources:["https://www.semana.com/especiales/articulo/mayo-27-1964brel-huevo-serpiente/65764-3/","https://www.semana.com/nacion/galeria/fotos-ineditas-de-las-farc-53-anos-en-marquetalia/526706"]},{id:"palacio",dept:"DC",name:"Toma y retoma del Palacio de Justicia",date:"6 y 7 de noviembre de 1985",place:"Plaza de Bol\xEDvar, Bogot\xE1",kind:"Ataque guerrillero y retoma militar",playable:!1,summary:"Un comando del M-19 tom\xF3 por la fuerza el Palacio de Justicia con m\xE1s de cien personas adentro. El Ej\xE9rcito respondi\xF3 con una retoma militar que dur\xF3 unas 28 horas. El edificio ardi\xF3.",toll:"Murieron decenas de personas, entre ellas magistrados de la Corte Suprema, empleados, visitantes, soldados y guerrilleros; a\xFAn no hay certeza sobre la cifra final. Varias personas que salieron con vida desaparecieron.",memory:"En 2014 la Corte Interamericana declar\xF3 al Estado responsable por los desaparecidos y las torturas tras la retoma.",sources:["https://www.comisiondelaverdad.co/sites/default/files/2022-08/Caso%20Palacio%20de%20Justicia-pdf-676kb.pdf","https://www.elheraldo.co/nacional/dos-dias-que-estremecieron-colombia-226785"]},{id:"orion",dept:"ANT",name:"Operaci\xF3n Ori\xF3n",date:"16 y 17 de octubre de 2002",place:"Comuna 13 (San Javier), Medell\xEDn",kind:"Operaci\xF3n con graves cr\xEDmenes investigados",playable:!1,summary:"M\xE1s de 2.000 uniformados del Ej\xE9rcito y la Polic\xEDa entraron a la Comuna 13 con el prop\xF3sito declarado de expulsar a las milicias urbanas de las FARC y el ELN. Despu\xE9s vinieron capturas arbitrarias y desapariciones, y la JEP investiga la alianza con paramilitares.",toll:"La JEP registra 459 v\xEDctimas de desaparici\xF3n en la Comuna 13 entre 1978 y 2016, cerca de 200 de ellas en 2002. En La Escombrera se buscan restos.",memory:"Las madres de la Comuna 13 siguen buscando a sus hijos. La JEP ha imputado a militares y polic\xEDas por estos hechos.",sources:["https://cambiocolombia.com/conflicto-armado-en-colombia/articulo/2022/11/asi-sera-la-busqueda-de-desaparecidos-en-la-escombrera-de-la-comuna-13-de","https://www.publimetro.co/medellin/2026/10/30/operacion-orion-vuelve-a-sacudir-a-medellin-jep-imputa-a-12-militares-y-policias-por-graves-crimenes-en-la-comuna-13/"]},{id:"berlin",dept:"SAN",name:"Operaci\xF3n Berl\xEDn",date:"Noviembre de 2000 a enero de 2001",place:"P\xE1ramo de Berl\xEDn y Surat\xE1 (Santander)",kind:"Operaci\xF3n con graves cr\xEDmenes investigados",playable:!1,summary:"La Quinta Brigada del Ej\xE9rcito enfrent\xF3 a la columna m\xF3vil Arturo Ruiz de las FARC, que hab\xEDa salido de la zona de distensi\xF3n hacia los Santanderes. Gran parte de esa columna eran ni\xF1os reclutados.",toll:"Se habla de cerca de 70 menores muertos, aunque la cifra exacta nunca se ha establecido. La Unidad de B\xFAsqueda ha exhumado cuerpos de menores en el cementerio de Bucaramanga.",memory:"Es una herida doble: el reclutamiento de menores por las FARC y los abusos denunciados contra la tropa. No es una misi\xF3n jugable.",sources:["https://www.vanguardia.com/area-metropolitana/bucaramanga/2024/08/16/unidad-de-busqueda-intervendra-en-el-cementerio-municipal-de-bucaramanga-para-identificar-desaparecidos-de-la-operacion-berlin/","https://www.noticiascaracol.com/los-informantes/operacion-berlin-desvelando-la-barbarie-que-acabo-con-la-vida-de-cerca-de-70-menores-pr30"]},{id:"miraflores",dept:"GUV",name:"Toma de Miraflores",date:"3 y 4 de agosto de 1998",place:"Miraflores (Guaviare)",kind:"Ataque guerrillero",playable:!1,summary:"Unos mil guerrilleros del Bloque Oriental de las FARC atacaron la base antinarc\xF3ticos de Miraflores, defendida por menos de 200 soldados y polic\xEDas, usando cilindros bomba. Con la toma, las FARC consolidaron su control sobre el municipio.",toll:"1998 fue el a\xF1o con m\xE1s tomas guerrilleras registradas: 58, de las cuales 44 fueron de las FARC.",memory:"Meses despu\xE9s, la misma guerrilla atac\xF3 Mit\xFA.",sources:["https://datospaz.unidadvictimas.gov.co/wp-content/uploads/2026/08/ESPECIAL-MIRAFLORES.pdf","https://www.semana.com/nacion/articulo/toma-de-mitu-20-anos-despues/589108/"]},{id:"camaleon",dept:"GUV",name:"Operaci\xF3n Camale\xF3n",date:"13 de junio de 2010",place:"Selva del Guaviare",kind:"Operaci\xF3n de la Fuerza P\xFAblica",playable:!1,summary:"A unos 28 kil\xF3metros del lugar de la Operaci\xF3n Jaque, la Fuerza P\xFAblica rescat\xF3 a cuatro uniformados secuestrados por las FARC, entre ellos el oficial que comandaba la Polic\xEDa en Mit\xFA durante la toma de 1998.",toll:"Fueron rescatados un general de la Polic\xEDa, dos coroneles y un sargento del Ej\xE9rcito. Algunos llevaban casi 12 a\xF1os secuestrados.",memory:"A\xFAn quedaban entonces 19 uniformados en poder de las FARC.",sources:["https://www.elespectador.com/?p=2959954","https://www.libertaddigital.com/mundo/una-operacion-historica-1276402621/"]}];for(let s of Object.keys(wn)){let e=wn[s];wn[s]=t=>t.text||e(t)}var ep="tierra_en_llamas_v1",uu=s=>Math.max(0,Math.min(100,s)),Ql=class{constructor(){this.reset(),this.settings={sens:1,vol:.8,music:.5,quality:/Android|iPhone|iPad|Mobi/i.test(navigator.userAgent)?0:1,invertY:!1},this.load()}reset(e=!0){let t=this.settings;Object.assign(this,{started:!1,name:"Ceniza",look:{...Vn[0].look},difficulty:1,honor:50,hum:50,fac:{...lu},completed:{},journal:[],choices:{},endings:[],opsDone:{}}),e&&t&&(this.settings=t)}load(){try{let e=localStorage.getItem(ep);if(!e)return;let t=JSON.parse(e);Object.assign(this,t),this.settings={...this.settings,...t.settings||{}},this.fac={...lu,...t.fac||{}},this.opsDone=t.opsDone||{}}catch{}}persist(){try{let{started:e,name:t,look:i,difficulty:n,honor:a,hum:r,fac:l,completed:o,journal:c,choices:h,endings:u,settings:d,opsDone:p}=this;localStorage.setItem(ep,JSON.stringify({started:e,name:t,look:i,difficulty:n,honor:a,hum:r,fac:l,completed:o,journal:c,choices:h,endings:u,settings:d,opsDone:p}))}catch{}}applyKarma(e={}){if(e.honor&&(this.honor=uu(this.honor+e.honor)),e.hum&&(this.hum=uu(this.hum+e.hum)),e.fac)for(let[t,i]of Object.entries(e.fac))this.fac[t]=uu((this.fac[t]??0)+i)}unlockedWeapons(){let e=[...Jf];for(let t of Wt)t.unlock&&this.completed[t.id]&&!e.includes(t.unlock)&&e.push(t.unlock);return e.sort((t,i)=>Rt[t].slot-Rt[i].slot)}levelIndexAvailable(e){return e===0||!!this.completed[Wt[e-1].id]}nextLevelIndex(){let e=Wt.findIndex(t=>!this.completed[t.id]);return e<0?Wt.length-1:e}get progress(){return Object.keys(this.completed).length}};var ec=class{constructor(e){this.canvas=e,this.keys=new Set,this.pressed=new Set,this.move={x:0,y:0},this.lookDX=0,this.lookDY=0,this.fire=!1,this.aim=!1,this.interact=!1,this.sprint=!1,this.aimToggle=!1,this.enabled=!1,this.sens=1,this.invertY=!1,this.isTouch="ontouchstart"in window||navigator.maxTouchPoints>0,this.usingTouch=!1,this._bindKeyboard(),this._bindMouse(),this.touchUI=document.getElementById("touch"),this._bindTouch()}consume(e){return this.pressed.has(e)?(this.pressed.delete(e),!0):!1}takeLook(){let e=[this.lookDX,this.lookDY];return this.lookDX=this.lookDY=0,e}reset(){this.keys.clear(),this.pressed.clear(),this.fire=this.aim=this.interact=this.sprint=!1,this.aimToggle=!1,this.move.x=this.move.y=0,this.lookDX=this.lookDY=0}_bindKeyboard(){let e={KeyR:"reload",Space:"jump",KeyC:"crouch",ControlLeft:"crouch",KeyG:"grenade",KeyQ:"next",KeyH:"medkit",Escape:"pause",KeyP:"pause",KeyM:"map",Tab:"map",KeyV:"shoulder",KeyF:"melee",KeyB:"firemode"};window.addEventListener("keydown",t=>{t.target&&(t.target.tagName==="INPUT"||t.target.tagName==="TEXTAREA")||(this.usingTouch=!1,this.keys.has(t.code)||(e[t.code]&&this.pressed.add(e[t.code]),/^Digit[0-9]$/.test(t.code)&&this.pressed.add("slot"+(t.code==="Digit0"?10:+t.code.slice(5))),t.code==="Enter"&&this.pressed.add("enter")),this.keys.add(t.code),t.code==="KeyE"&&(this.interact=!0),["Tab","Space","ArrowUp","ArrowDown"].includes(t.code)&&this.enabled&&t.preventDefault(),this._kbMove())}),window.addEventListener("keyup",t=>{this.keys.delete(t.code),t.code==="KeyE"&&(this.interact=!1),this._kbMove()}),window.addEventListener("blur",()=>{this.keys.clear(),this.fire=!1,this.interact=!1,this._kbMove()})}_kbMove(){if(this.usingTouch)return;let e=this.keys;this.move.x=(e.has("KeyD")||e.has("ArrowRight")?1:0)-(e.has("KeyA")||e.has("ArrowLeft")?1:0),this.move.y=(e.has("KeyW")||e.has("ArrowUp")?1:0)-(e.has("KeyS")||e.has("ArrowDown")?1:0),this.sprint=e.has("ShiftLeft")||e.has("ShiftRight")}_bindMouse(){let e=this.canvas;e.addEventListener("mousedown",t=>{if(this.enabled){if(this.usingTouch=!1,document.pointerLockElement!==e){try{let i=e.requestPointerLock();i&&i.catch&&i.catch(()=>{})}catch{}return}t.button===0&&(this.fire=!0),t.button===2&&(this.aim=!0)}}),window.addEventListener("mouseup",t=>{t.button===0&&(this.fire=!1),t.button===2&&(this.aim=!1)}),e.addEventListener("contextmenu",t=>t.preventDefault()),window.addEventListener("mousemove",t=>{!this.enabled||document.pointerLockElement!==e||(this.lookDX+=t.movementX*.0022*this.sens,this.lookDY+=t.movementY*.0022*this.sens*(this.invertY?-1:1))}),e.addEventListener("wheel",t=>{this.enabled&&this.pressed.add(t.deltaY>0?"next":"prev")},{passive:!0}),document.addEventListener("pointerlockchange",()=>{document.pointerLockElement!==e&&this.enabled&&!this.usingTouch&&!this.isTouch&&this.pressed.add("lockLost")})}exitPointer(){document.pointerLockElement&&document.exitPointerLock()}_bindTouch(){let e=this.touchUI;if(!e)return;let t=e.querySelector("#joy"),i=e.querySelector("#joyKnob"),n=e.querySelector("#lookZone"),a=null,r=0,l=0,o=null,c=0,h=0,u=55,d=(_,m)=>{let g=_-r,v=m-l,E=Math.hypot(g,v);E>u&&(g=g/E*u,v=v/E*u),i.style.transform=`translate(${g}px, ${v}px)`,this.move.x=g/u,this.move.y=-v/u,this.sprint=E>u*1.25};t.addEventListener("touchstart",_=>{_.preventDefault(),this.usingTouch=!0;let m=_.changedTouches[0];a=m.identifier;let g=t.getBoundingClientRect();r=g.left+g.width/2,l=g.top+g.height/2,d(m.clientX,m.clientY)},{passive:!1});let p=_=>{o=_.identifier,c=_.clientX,h=_.clientY};n.addEventListener("touchstart",_=>{_.preventDefault(),this.usingTouch=!0,p(_.changedTouches[0])},{passive:!1}),window.addEventListener("touchmove",_=>{for(let m of _.changedTouches)if(m.identifier===a)d(m.clientX,m.clientY);else if(m.identifier===o||this._btnLook.has(m.identifier)){let g=this._btnLook.get(m.identifier)||{x:c,y:h},v=m.clientX-g.x,E=m.clientY-g.y,M=.0052*this.sens*(this.aim||this.aimToggle?.55:1);this.lookDX+=v*M,this.lookDY+=E*M*(this.invertY?-1:1),m.identifier===o?(c=m.clientX,h=m.clientY):this._btnLook.set(m.identifier,{x:m.clientX,y:m.clientY})}this.enabled&&_.cancelable&&_.preventDefault()},{passive:!1});let f=_=>{for(let m of _.changedTouches)m.identifier===a&&(a=null,i.style.transform="",this.move.x=this.move.y=0,this.sprint=!1),m.identifier===o&&(o=null),this._btnLook.delete(m.identifier)};window.addEventListener("touchend",f),window.addEventListener("touchcancel",f),this._btnLook=new Map,e.querySelectorAll("[data-btn]").forEach(_=>{let m=_.dataset.btn;_.addEventListener("touchstart",v=>{v.preventDefault(),v.stopPropagation(),this.usingTouch=!0,_.classList.add("on");let E=v.changedTouches[0];m==="fire"?(this.fire=!0,this._btnLook.set(E.identifier,{x:E.clientX,y:E.clientY})):m==="aim"?this.aimToggle=!this.aimToggle:m==="interact"?this.interact=!0:this.pressed.add(m)},{passive:!1});let g=v=>{_.classList.remove("on"),m==="fire"&&(this.fire=!1),m==="interact"&&(this.interact=!1);for(let E of v.changedTouches)this._btnLook.delete(E.identifier)};_.addEventListener("touchend",g),_.addEventListener("touchcancel",g)})}showTouch(e){this.touchUI&&(this.touchUI.style.display=e&&this.isTouch?"block":"none"),document.body.classList.toggle("touch",this.isTouch)}};function ip(s,e=!1){let t=s[0].index!==null,i=new Set(Object.keys(s[0].attributes)),n=new Set(Object.keys(s[0].morphAttributes)),a={},r={},l=s[0].morphTargetsRelative,o=new wt;o.morphTargetsRelative=l;let c=0;for(let h=0;h<s.length;++h){let u=s[h],d=0,p=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;a[f]===void 0&&(a[f]=[]),a[f].push(u.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(l!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[f].length!==s[0].morphAttributes[f].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+f+'" morph attribute.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.morphAttributes[f]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;o.addGroup(c,f,h),c+=f}}if(t){let h=0,u=[];for(let d=0;d<s.length;++d){let p=s[d].index;for(let f=0;f<p.count;++f)u.push(p.getX(f)+h);h+=s[d].attributes.position.count}o.setIndex(u)}for(let h in a){let u=tp(a[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;o.setAttribute(h,u)}for(let h in r){let u=r[h][0].length;if(u!==0){o.morphAttributes=o.morphAttributes||{},o.morphAttributes[h]=[];for(let d=0;d<u;++d){let p=[];for(let _=0;_<r[h].length;++_)p.push(r[h][_][d]);let f=tp(p);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;o.morphAttributes[h].push(f)}}}return o}function tp(s){let e,t,i,n=-1,a=0;for(let c=0;c<s.length;++c){let h=s[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?mi:h.gpuType;if(n===-1&&(n=u),n!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=h.count*t}let r=new e(a),l=new Nt(r,t,i),o=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let u=o/t;for(let d=0,p=h.count;d<p;d++)for(let f=0;f<t;f++){let _=h.getComponent(d,f);l.setComponent(d+u,f,_)}}else r.set(h.array,o);o+=h.count*t}return n!==void 0&&(l.gpuType=n),l}var V_=new Float64Array(1),K2=new Int32Array(V_.buffer);var Tt=new Jt({vertexColors:!0}),lp=new Jt({vertexColors:!0,side:_i}),fs=new Ie,np=new dt,sp=new xi,ap=new Ei,rp=new U,op=new U;function R(s,e,t=0,i=0,n=0,a=0,r=0,l=0,o=1,c=1,h=1){let u=s.index?s.toNonIndexed():s.clone();ap.set(a,r,l),sp.setFromEuler(ap),op.set(t,i,n),rp.set(o,c,h),np.compose(op,sp,rp),u.applyMatrix4(np),fs.set(e);let d=u.attributes.position.count,p=new Float32Array(d*3);for(let f=0;f<d;f++)p[f*3]=fs.r,p[f*3+1]=fs.g,p[f*3+2]=fs.b;return u.setAttribute("color",new Nt(p,3)),u.attributes.uv&&u.deleteAttribute("uv"),u}function Oe(s){let e=ip(s,!1);return e.computeBoundingSphere(),e}var V=(s,e,t)=>new tn(s,e,t),$e=(s,e,t,i=8)=>new zi(s,e,t,i),$t=(s,e,t=8)=>new nn(s,e,t),Ot=(s,e=1)=>new er(s,e);function Wn(s,e){return fs.set(s),fs.multiplyScalar(e),fs.getHex()}function W_(s){let e=[];switch(s){case"machete":e.push(R(V(.04,.1,.14),2759184,0,0,.02)),e.push(R(V(.012,.08,.55),12107460,0,.01,-.33)),e.push(R(V(.012,.05,.12),12107460,0,.025,-.62,.3,0,0));break;case"beretta92":e.push(R(V(.04,.06,.2),1842204,0,.05,-.06)),e.push(R(V(.035,.12,.05),2763306,0,-.02,.02,.25,0,0)),e.push(R($e(.012,.012,.06),3816768,0,.06,-.18,Math.PI/2,0,0));break;case"remington870":e.push(R(V(.06,.08,.5),1842204,0,.04,-.2)),e.push(R($e(.022,.022,.55),3816768,0,.07,-.55,Math.PI/2,0,0)),e.push(R($e(.03,.03,.25),6963234,0,.02,-.5,Math.PI/2,0,0)),e.push(R(V(.05,.12,.32),6963234,0,-.02,.18,-.15,0,0));break;case"dragunov":e.push(R(V(.05,.08,.6),6963234,0,.03,-.2)),e.push(R($e(.014,.014,.6),3816768,0,.06,-.75,Math.PI/2,0,0)),e.push(R(V(.04,.16,.06),1842204,0,-.06,-.08,.2,0,0)),e.push(R($e(.025,.025,.24),1842204,0,.14,-.15,Math.PI/2,0,0)),e.push(R(V(.04,.14,.3),6963234,0,-.01,.2));break;case"m60":e.push(R(V(.09,.12,.6),1842204,0,.04,-.2)),e.push(R($e(.022,.022,.55),3816768,0,.06,-.75,Math.PI/2,0,0)),e.push(R(V(.12,.1,.12),4868650,.08,-.04,-.1)),e.push(R(V(.06,.12,.3),1842204,0,0,.22)),e.push(R($e(.01,.01,.3),3816768,.05,-.12,-.6,.6,0,0));break;case"rpg7":e.push(R($e(.04,.04,1),4872762,0,.06,-.2,Math.PI/2,0,0)),e.push(R($t(.07,.25),5925434,0,.06,-.85,-Math.PI/2,0,0)),e.push(R($e(.05,.08,.15),1842204,0,.06,.35,Math.PI/2,0,0)),e.push(R(V(.03,.12,.04),1842204,0,-.04,-.1));break;case"mini_uzi":e.push(R(V(.05,.1,.28),1842204,0,.04,-.08)),e.push(R(V(.035,.2,.04),2763306,0,-.08,-.04)),e.push(R($e(.012,.012,.08),3816768,0,.06,-.26,Math.PI/2,0,0));break;case"galil":case"m4a1":{let a=s==="galil"?2829099:2763304;e.push(R(V(.06,.1,.5),a,0,.04,-.15)),e.push(R($e(.015,.015,.35),3816768,0,.06,-.55,Math.PI/2,0,0)),e.push(R(V(.04,.16,.06),1842204,0,-.07,-.18,.15,0,0)),e.push(R(V(.045,.12,.05),1842204,0,-.04,.02,.3,0,0)),e.push(R(V(.05,.1,.24),1842204,0,.01,.22)),e.push(R(V(.02,.05,.12),1842204,0,.12,-.12));break}default:e.push(R(V(.06,.09,.42),3026478,0,.04,-.12)),e.push(R(V(.065,.06,.25),6963234,0,.02,-.4)),e.push(R($e(.015,.015,.3),3816768,0,.07,-.6,Math.PI/2,0,0)),e.push(R(V(.04,.2,.06),3811866,0,-.1,-.16,.35,0,0)),e.push(R(V(.04,.11,.05),6963234,0,-.05,.03,.3,0,0)),e.push(R(V(.05,.1,.28),6963234,0,0,.22,-.08,0,0))}return Oe(e)}var du={};function fu(s){du[s]||(du[s]=W_(s));let e=new He(du[s],Tt);return e.userData.weaponId=s,e}var pu={machete:-.6,beretta92:-.2,remington870:-.82,dragunov:-1.05,m60:-1.02,rpg7:-.95,mini_uzi:-.3,galil:-.72,m4a1:-.72,ak47:-.75};function la(s={}){let e=s.skin??10118724,t=s.top??4876851,i=s.pants??2964002,n=s.hair??1446416,a=s.hatColor??3355443,r=s.heavy?1.18:s.slim?.88:1,l=1709586,o=new Qt,c=[];switch(c.push(R(V(.46*r,.58,.26*r),t,0,.29,0)),s.camo&&(c.push(R(V(.2,.14,.02),Wn(t,.75),-.1,.4,.135)),c.push(R(V(.16,.12,.02),Wn(t,1.25),.12,.18,.135))),c.push(R(V(.48*r,.1,.28*r),Wn(i,.8),0,.02,0)),c.push(R(V(.12,.08,.12),e,0,.62,0)),c.push(R(V(.24,.27,.25),e,0,.8,0)),c.push(R(V(.05,.03,.02),1118481,-.06,.83,-.126)),c.push(R(V(.05,.03,.02),1118481,.06,.83,-.126)),c.push(R(V(.04,.06,.04),Wn(e,.9),0,.77,-.135)),s.glasses&&c.push(R(V(.2,.05,.02),328965,0,.83,-.135)),s.mustache&&c.push(R(V(.12,.03,.02),n,0,.73,-.13)),s.beard&&c.push(R(V(.25,.1,.06),n,0,.7,-.11)),c.push(R(V(.26,.08,.27),n,0,.95,.005)),c.push(R(V(.26,.2,.05),n,0,.84,.12)),s.longHair&&c.push(R(V(.27,.36,.08),n,0,.72,.14)),s.hat){case"boina":c.push(R($e(.15,.16,.06,10),a,.02,1,0,0,0,-.15));break;case"gorra":c.push(R(V(.27,.08,.27),a,0,.99,0)),c.push(R(V(.22,.02,.12),a,0,.96,-.18));break;case"casco":c.push(R(Ot(.17,1),a,0,.97,0,0,0,0,1,.75,1.05));break;case"quepis":c.push(R($e(.14,.13,.1,10),a,0,1.01,0)),c.push(R(V(.2,.02,.1),1118481,0,.97,-.15));break;case"panoleta":c.push(R(V(.27,.07,.27),a,0,.98,0)),c.push(R(V(.06,.16,.04),a,.05,.88,.15,.3));break;case"aguadeno":case"vueltiao":c.push(R($e(.3,.3,.02,14),a,0,.98,0)),c.push(R($e(.13,.15,.14,10),a,0,1.05,0)),c.push(R($e(.155,.155,.03,10),1710618,0,1,0));break;case"corona":c.push(R($e(.16,.14,.08,10),a,0,1,0));for(let v=0;v<6;v++)c.push(R(V(.03,.18,.01),v%2?14729248:2130128,Math.sin(v)*.12,1.1,Math.cos(v)*.12-.02,0,v,0));break;case"turbante":c.push(R(Ot(.16,1),a,0,1,.02,0,0,0,1.05,.8,1.05));break}s.extra==="canana"&&c.push(R(V(.06,.7,.29*r),6969898,0,.32,0,0,0,.7)),s.extra==="mochila"&&c.push(R(V(.34,.4,.16),4864546,0,.32,.2)),s.extra==="cruz"&&(c.push(R(V(.1,.03,.01),13378082,.12,.45,-.135)),c.push(R(V(.03,.1,.01),13378082,.12,.45,-.135))),s.extra==="corbata"&&(c.push(R(V(.18,.5,.01),15790320,0,.32,-.133)),c.push(R(V(.05,.4,.01),7999504,0,.36,-.14))),s.extra==="cadena"&&c.push(R(V(.18,.02,.01),14200880,0,.5,-.135)),s.vest&&c.push(R(V(.48*r,.4,.3*r),s.vest,0,.32,0));let h=new He(Oe(c),Tt);h.position.y=.95,o.add(h);let u=v=>{let E=Oe([R(V(.13,.32,.13),t,0,-.16,0),R(V(.12,.28,.12),s.sleeves===!1?e:Wn(t,.92),0,-.44,0),R(V(.1,.1,.1),e,0,-.62,0)]),M=new He(E,Tt);return M.position.set(v*(.3*r),.52,0),h.add(M),M},d=u(-1),p=u(1),f=v=>{let E=Oe([R(V(.17,.46,.18),i,0,-.23,0),R(V(.15,.4,.16),Wn(i,.92),0,-.66,0),R(V(.16,.1,.26),l,0,-.9,-.04)]),M=new He(E,Tt);return M.position.set(v*.12*r,.95,0),o.add(M),M},_=f(-1),m=f(1);s.female&&s.longHair;let g=new Qt;return g.position.set(.1,.46,-.32),h.add(g),o.userData={torso:h,armL:d,armR:p,legL:_,legR:m,mount:g,weapon:null,anim:0},o.rotation.order="YXZ",o}function ps(s,e){let t=s.userData;t.weapon&&(t.weapon.parent&&t.weapon.parent.remove(t.weapon),t.weapon=null),e?(t.weapon=fu(e),t.weaponId=e,e==="machete"?(t.weapon.position.set(0,-.64,-.04),t.armR.add(t.weapon)):(t.weapon.position.set(0,0,0),t.mount.add(t.weapon))):t.weaponId=null}function Sr(s,e,t,i,n=0){let a=s.userData;a.anim+=e*(t*2.2+.001);let r=Math.sin(a.anim),l=Math.min(1,t/4)*.7,{torso:o,armL:c,armR:h,legL:u,legR:d,mount:p}=a,f=i==="crouch"||i==="kneel"||i==="cower";u.rotation.x=r*l,d.rotation.x=-r*l,o.position.y=f?.62:.95+Math.abs(Math.cos(a.anim))*.03*l,u.position.y=d.position.y=f?.62:.95,f&&(u.rotation.x=-1.3,d.rotation.x=i==="kneel"?.2:-1.1),o.rotation.x=f?.15:0;let _=!!a.weapon&&a.weaponId!=="machete";if(i==="surrender"){c.rotation.set(Math.PI,0,-.25),h.rotation.set(Math.PI,0,.25),a.weapon&&(a.weapon.visible=!1);return}if(i==="kneel"||i==="cower"){c.rotation.set(.4,0,.3),h.rotation.set(.4,0,-.3),i==="cower"&&(c.rotation.set(2.6,0,.4),h.rotation.set(2.6,0,-.4));return}if(a.weapon&&(a.weapon.visible=!0),_){let m=Math.PI/2+n;h.rotation.set(m-.12,0,-.18),c.rotation.set(m-.05,0,.62),p.rotation.x=n}else c.rotation.set(-r*l*.8,0,.05),h.rotation.set(r*l*.8-(a.swing||0),0,-.05),p.rotation.x=0}function cp(s,e=Math.random){let t=[];switch(s){case"ceiba":{t.push(R($e(.45,.8,12,7),6969928,0,6,0));for(let l=0;l<4;l++)t.push(R(V(.25,1.4,1.6),6969928,0,.7,0,0,l*Math.PI/2,0));t.push(R(Ot(4.5,0),3037730,0,13,0,0,0,0,1.3,.45,1.3)),t.push(R(Ot(3.2,0),4160044,2,14,1,0,0,0,1.2,.5,1.2)),t.push(R(Ot(3,0),4160044,-2,13.6,-1.5,0,0,0,1.2,.5,1.2));break}case"palma":case"coco":case"moriche":{let l=s==="moriche"?11:s==="coco"?8:7,o=s==="coco"?.18:.05;for(let u=0;u<5;u++)t.push(R($e(.18,.24,l/5+.1,6),8022608,o*u*l/5,l/10+u*l/5,0,0,0,-o));let c=o*l,h=l;for(let u=0;u<8;u++){let d=u/8*Math.PI*2;t.push(R(V(.5,.04,2.6),u%2?4160044:5937720,c+Math.sin(d)*1.2,h-.3,Math.cos(d)*1.2,.45,d,0))}s==="coco"&&t.push(R(Ot(.35,0),6965792,c,h-.4,.2)),s==="moriche"&&t.push(R(Ot(1.2,0),4160044,c,h+.2,0,0,0,0,1,.6,1));break}case"palma_cera":{t.push(R($e(.2,.28,24,6),14209216,0,12,0));for(let l=0;l<7;l++){let o=l/7*Math.PI*2;t.push(R(V(.4,.04,2.4),4160044,Math.sin(o)*1.1,23.8,Math.cos(o)*1.1,.5,o,0))}break}case"pino":t.push(R($e(.2,.3,3,6),5914672,0,1.5,0)),t.push(R($t(2.2,4,7),3037730,0,4.5,0)),t.push(R($t(1.6,3.4,7),4160044,0,6.6,0)),t.push(R($t(1,2.4,7),4160044,0,8.3,0));break;case"cafeto":t.push(R(Ot(1,0),3041834,0,1,0,0,0,0,1,1.1,1));for(let l=0;l<5;l++)t.push(R(Ot(.09,0),12591136,Math.sin(l*2)*.8,.8+l%3*.3,Math.cos(l*2)*.8));break;case"platano":t.push(R($e(.18,.25,2.5,6),8030784,0,1.25,0));for(let l=0;l<6;l++){let o=l/6*Math.PI*2;t.push(R(V(.6,.03,2),5937720,Math.sin(o)*.9,2.6,Math.cos(o)*.9,.6,o,0))}break;case"frailejon":t.push(R($e(.22,.26,1.4,6),5917242,0,.7,0)),t.push(R(Ot(.6,0),10528888,0,1.6,0,0,0,0,1,.7,1)),t.push(R($t(.1,.7,4),14729264,.3,2.1,0));break;case"cactus":t.push(R($e(.25,.3,3.5,7),4880954,0,1.75,0)),t.push(R($e(.15,.15,1.2,6),4880954,.45,2,0)),t.push(R($e(.15,.15,.6,6),4880954,.3,1.5,0,0,0,1.2)),t.push(R($e(.14,.14,1,6),4880954,-.4,2.4,0)),t.push(R($e(.14,.14,.5,6),4880954,-.25,1.95,0,0,0,-1.2));break;case"trupillo":t.push(R($e(.12,.2,2,5),6967360,0,1,0,0,0,.2)),t.push(R(Ot(1.6,0),8030784,.4,2.4,0,0,0,0,1.3,.5,1.3));break;case"arbol_urbano":t.push(R($e(.15,.22,2.5,6),5914672,0,1.25,0)),t.push(R(Ot(1.6,0),4160044,0,3.4,0));break;default:t.push(R(Ot(1,0),4160044,0,.6,0,0,0,0,1.3,.8,1.3)),t.push(R(Ot(.7,0),5937720,.5,.9,.3));break}return Oe(t)}var hp={ceiba:.9,palma:.3,coco:.3,moriche:.3,palma_cera:.35,pino:.4,cafeto:0,platano:.3,frailejon:.3,cactus:.35,trupillo:.25,arbol_urbano:.3,arbusto:0},up={ceiba:16,palma:8,coco:9,moriche:12,palma_cera:25,pino:9,cafeto:2,platano:3,frailejon:2,cactus:3.5,trupillo:3,arbol_urbano:4.5,arbusto:1.5};function dp(s=1){return Oe([R(Ot(s,0),6973024,0,s*.5,0,.3,.5,0,1.2,.8,1)])}function An(s,e,t,i,n,a={}){let r=[];r.push(R(V(s,t,e),i,0,t/2,0));let l=a.lit?16767120:2765888,o=Math.max(1,Math.round(t/3));for(let c=0;c<o;c++){let h=1.6+c*3;if(h>t-.6)break;for(let u=-s/2+1.2;u<s/2-.6;u+=2.2)r.push(R(V(.9,1.1,.06),l,u,h,e/2+.02)),r.push(R(V(.9,1.1,.06),l,u,h,-e/2-.02))}if(r.push(R(V(1.1,2.1,.08),4860440,0,1.05,e/2+.03)),a.flat)r.push(R(V(s+.3,.3,e+.3),Wn(i,.8),0,t+.15,0));else{let c=new zi(.01,Math.max(s,e)*.75,1.6,4,1);r.push(R(c,n,0,t+.8,0,0,Math.PI/4,0,s/Math.max(s,e)*1.05,1,e/Math.max(s,e)*1.05))}return a.balcony&&r.push(R(V(s*.6,.15,1),6961696,0,3.2,e/2+.5)),Oe(r)}function fp(s=3,e=3,t=10521184,i=12099680){return Oe([R($e(s,s,e,10),t,0,e/2,0),R($t(s*1.35,e*1.3,10),i,0,e+e*.6,0),R(V(1,1.8,.2),2759184,0,.9,s)])}function mu(s=3820074){return Oe([R($e(.01,2.2,2.2,4),s,0,1.1,0,0,Math.PI/4,0,1.4,1,1),R(V(.1,2.3,.1),5914672,0,1.15,0)])}function tc(s=6,e=5,t=9067066,i=9079434){let n=[];for(let a of[-1,1])for(let r of[-1,1])n.push(R(V(.25,3,.25),4861984,a*(s/2-.3),1.5,r*(e/2-.3)));return n.push(R(V(s,.25,e),6965802,0,3,0)),n.push(R(V(s,2.4,e),t,0,4.3,0)),n.push(R(V(s+.8,.12,e+.8),i,0,5.7,0,0,0,.12)),n.push(R(V(1,1.8,.1),2759184,0,4,e/2+.02)),Oe(n)}function pp(){return Oe([R(V(1.2,1.2,1.2),8018480,0,.6,0),R(V(1.2,1.2,1.2),6965800,1.3,.6,.1,0,.2,0),R(V(1.1,1.1,1.1),8018480,.6,1.75,0,0,.5,0)])}function ic(){let s=[];for(let e=0;e<5;e++)for(let t=0;t<2;t++)s.push(R(V(.7,.35,.45),10127962,-1.5+e*.72+t*.3,.18+t*.36,0));return Oe(s)}function mp(s=3824186){return Oe([R($e(.35,.35,1,10),s,0,.5,0),R($e(.36,.36,.06,10),2236962,0,.75,0),R($e(.36,.36,.06,10),2236962,0,.25,0)])}function nc(s=3820074){let e=[];e.push(R(V(2,.9,4.2),s,0,1,0)),e.push(R(V(1.9,.7,1.8),Wn(s,.9),0,1.8,.4)),e.push(R(V(1.8,.55,.06),8954032,0,1.85,-.52));for(let t of[-1,1])for(let i of[-1.3,1.4])e.push(R($e(.45,.45,.35,10),1118481,t*1,.45,i,0,0,Math.PI/2));return e.push(R(V(.3,.2,.05),16777164,-.6,1.2,-2.12)),e.push(R(V(.3,.2,.05),16777164,.6,1.2,-2.12)),Oe(e)}function gu(s=6957610){let e=[];e.push(R(V(2.4,1.9,2.2),s,0,1.6,-2.8)),e.push(R(V(2.2,.6,.06),8954032,0,2.1,-3.92)),e.push(R(V(2.5,2.2,5.2),5921354,0,1.9,1));for(let t of[-1,1])for(let i of[-2.8,0,2.6])e.push(R($e(.55,.55,.4,10),1118481,t*1.15,.55,i,0,0,Math.PI/2));return Oe(e)}function gp(s=8018490){return Oe([R(V(1.6,.6,7),s,0,.3,0),R($t(.8,1.6,4),s,0,.3,-4.2,-Math.PI/2,Math.PI/4,0,1,1,.4),R(V(.4,.5,.5),2236962,0,.7,3.2)])}function sc(){let s=new Qt,e=new He(Oe([R(Ot(1.6,1),3815994,0,0,0,0,0,0,1,.9,1.6),R(V(.5,.5,6),3815994,0,.3,4.5),R(V(.1,1.4,.8),3815994,0,1,7.4),R(Ot(1,1),2241348,0,.3,-1.6,0,0,0,1,.8,.9),R(V(.1,.1,3),1118481,-1,-1.5,0),R(V(.1,.1,3),1118481,1,-1.5,0),R(V(.1,.6,.1),1118481,-1,-1.2,0),R(V(.1,.6,.1),1118481,1,-1.2,0),R(V(.4,.12,.7),1118481,-1.6,-.4,-.5),R(V(.4,.12,.7),1118481,1.6,-.4,-.5)]),Tt),t=new He(Oe([R(V(11,.06,.35),1381653,0,0,0),R(V(.35,.06,11),1381653,0,0,0),R($e(.15,.15,.5),1381653,0,-.2,0)]),Tt);t.position.y=1.55;let i=new He(Oe([R(V(.05,2,.2),1381653,0,0,0)]),Tt);return i.position.set(.3,1,7.4),s.add(e,t,i),s.userData={rotor:t,tail:i},s}function ac(s,e){let t=document.createElement("canvas");t.width=t.height=96;let i=t.getContext("2d"),n=r=>"#"+r.toString(16).padStart(6,"0");if(i.fillStyle="#1b1b1b",i.fillRect(0,0,96,96),!s)return i.fillStyle="#c8a050",i.font="bold 44px sans-serif",i.textAlign="center",i.fillText((e||"?")[0],48,64),t.toDataURL();i.fillStyle=n(s.top??4876851),i.fillRect(14,70,68,30),i.fillStyle=n(s.skin??10118724),i.fillRect(40,58,16,14),i.fillRect(26,18,44,46),i.fillStyle=n(s.hair??1118481),i.fillRect(26,14,44,10),s.longHair&&(i.fillRect(20,20,8,50),i.fillRect(68,20,8,50)),i.fillStyle="#111",i.fillRect(34,36,8,5),i.fillRect(54,36,8,5),s.glasses&&i.fillRect(30,34,36,8),s.beard&&(i.fillStyle=n(s.hair??1118481),i.fillRect(26,52,44,12)),s.mustache&&(i.fillStyle=n(s.hair??1118481),i.fillRect(38,50,20,4));let a=n(s.hatColor??3355443);if((s.hat==="boina"||s.hat==="panoleta"||s.hat==="gorra"||s.hat==="quepis"||s.hat==="casco")&&(i.fillStyle=a,i.fillRect(22,8,52,14),s.hat==="gorra"&&i.fillRect(22,20,30,5)),(s.hat==="aguadeno"||s.hat==="vueltiao")&&(i.fillStyle=a,i.fillRect(8,16,80,6),i.fillRect(28,2,40,16),i.fillStyle="#111",i.fillRect(28,12,40,4)),s.hat==="corona"){i.fillStyle=a,i.fillRect(24,10,48,8);for(let r=0;r<6;r++)i.fillStyle=r%2?"#e0c020":"#2080d0",i.fillRect(26+r*8,0,4,12)}return s.hat==="turbante"&&(i.fillStyle=a,i.beginPath(),i.ellipse(48,14,28,14,0,0,Math.PI*2),i.fill()),s.extra==="corbata"&&(i.fillStyle="#eee",i.fillRect(40,72,16,24),i.fillStyle="#7a1010",i.fillRect(45,72,6,24)),t.toDataURL()}var vt=null,Pi=null,Wi=null,hn=null,oc=null,lc=[],rc=null,cc={vol:.8,music:.5};function ms(){if(vt){vt.state==="suspended"&&vt.resume();return}try{vt=new(window.AudioContext||window.webkitAudioContext),Pi=vt.createGain(),Pi.gain.value=cc.vol,Pi.connect(vt.destination),Wi=vt.createGain(),Wi.connect(Pi),hn=vt.createGain(),hn.gain.value=cc.music*.5,hn.connect(Pi),oc=vt.createBuffer(1,vt.sampleRate*2,vt.sampleRate);let s=oc.getChannelData(0);for(let e=0;e<s.length;e++)s[e]=Math.random()*2-1}catch{vt=null}}function _p(s,e){cc.vol=s,cc.music=e,Pi&&(Pi.gain.value=s),hn&&(hn.gain.value=e*.5)}function gi(s,e,t,i,n,a=.001,r=Wi,l=0){if(!vt)return;let o=vt.currentTime+l,c=vt.createBufferSource();c.buffer=oc,c.playbackRate.value=.8+Math.random()*.4;let h=vt.createBiquadFilter();h.type=e,h.frequency.value=t,h.Q.value=i;let u=vt.createGain();return u.gain.setValueAtTime(1e-4,o),u.gain.exponentialRampToValueAtTime(n,o+a),u.gain.exponentialRampToValueAtTime(1e-4,o+s),c.connect(h),h.connect(u),u.connect(r),c.start(o,Math.random()),c.stop(o+s+.05),{f:h,g:u,t:o}}function ii(s,e,t="sine",i=.2,n=null,a=Wi,r=0){if(!vt)return;let l=vt.currentTime+r,o=vt.createOscillator();o.type=t,o.frequency.setValueAtTime(s,l),n&&o.frequency.exponentialRampToValueAtTime(n,l+e);let c=vt.createGain();c.gain.setValueAtTime(1e-4,l),c.gain.exponentialRampToValueAtTime(i,l+.005),c.gain.exponentialRampToValueAtTime(1e-4,l+e),o.connect(c),c.connect(a),o.start(l),o.stop(l+e+.05)}var xp={beretta92:[.16,2200,.5],ak47:[.22,1500,.7],galil:[.2,1700,.65],m4a1:[.18,1900,.6],mini_uzi:[.12,2400,.45],remington870:[.35,900,.9],dragunov:[.45,1100,.9],m60:[.24,1200,.75],rpg7:[.6,500,.9]};function hc(s,e=0){if(!vt)return;let t=xp[s]||xp.ak47,i=Math.max(.05,1-e/160),n=Math.max(500,t[1]*(1-e/220));gi(t[0],"lowpass",n,.8,t[2]*i),ii(140-Math.random()*30,t[0]*.8,"triangle",.35*i,50),s==="remington870"&&gi(.12,"bandpass",1800,2,.15*i,.001,Wi,.35)}function yp(){gi(.18,"bandpass",2500,1.5,.25,.04)}function xu(s=!1){ii(s?1400:900,.07,"square",.08)}function vp(){gi(.2,"lowpass",600,1,.4),ii(90,.2,"sine",.3,50)}function bp(){gi(.05,"highpass",3e3,1,.25),gi(.05,"highpass",2500,1,.25,.001,Wi,.35),gi(.07,"bandpass",1500,2,.3,.001,Wi,.7)}function Mp(){ii(2e3,.03,"square",.06)}function Sp(s=0){if(!vt)return;let e=Math.max(.08,1-s/200);gi(1.6,"lowpass",700,.7,1*e,.005),ii(70,1,"sine",.8*e,25),gi(.4,"highpass",2e3,.5,.3*e)}function _u(){ii(660,.08,"triangle",.15),ii(990,.12,"triangle",.15,null,Wi,.07)}function uc(){ii(520,.05,"triangle",.08)}function qn(){[523,659,784,1046].forEach((s,e)=>ii(s,.25,"triangle",.15,null,Wi,e*.09))}function Ep(s){s?[660,880].forEach((e,t)=>ii(e,.2,"sine",.12,null,Wi,t*.1)):[330,247].forEach((e,t)=>ii(e,.25,"sawtooth",.06,null,Wi,t*.12))}function wp(){vt&&gi(3,"lowpass",250,.6,.7,.3)}function Tp(s){gi(.06,s?"bandpass":"lowpass",s?900:350,1,.06)}function yu(){ii(1200,.06,"square",.05)}function Ap(s){if(vu(),!vt)return;let e=s.biome,t=s.weather==="lluvia"||s.weather==="tormenta",i=(a,r,l)=>{let o=vt.createBufferSource();o.buffer=oc,o.loop=!0;let c=vt.createBiquadFilter();c.type=r,c.frequency.value=a;let h=vt.createGain();h.gain.value=l,o.connect(c),c.connect(h),h.connect(Pi),o.start(),lc.push(o)};t&&i(2500,"bandpass",.12),(e==="desierto"||e==="paramo"||e==="llanos")&&i(400,"lowpass",.08),(e==="caribe"||e==="isla")&&i(500,"lowpass",.07),e==="ciudad"&&i(180,"lowpass",.1),(e==="selva"||e==="pacifico"||e==="cafetero")&&i(4200,"highpass",.02);let n=setInterval(()=>{if(!(!vt||Math.random()<.4))if(e==="selva"||e==="pacifico"||e==="cafetero"||e==="llanos"){let a=1400+Math.random()*1800,r=2+Math.floor(Math.random()*4);for(let l=0;l<r;l++)ii(a*(1+(Math.random()-.5)*.2),.09,"sine",.03,a*1.3,Pi,l*.13);Math.random()<.12&&e==="selva"&&gi(1.4,"bandpass",380,4,.08,.3,Pi)}else e==="ciudad"&&Math.random()<.3?ii(600,.4,"square",.015,900,Pi):(e==="caribe"||e==="isla")&&gi(2.5,"lowpass",700,.5,.1,1,Pi)},2200);lc.push({stop:()=>clearInterval(n)})}function vu(){lc.forEach(s=>{try{s.stop()}catch{}}),lc=[]}function Er(s="menu"){if(wr(),!vt)return;let e=s==="combat"?112:96,t=60/e,i=0,n=s==="menu"?[55,55,82.4,73.4,55,55,65.4,61.7]:[49,49,58.3,55,49,49,65.4,61.7];rc=setInterval(()=>{if(!vt)return;let a=i++%16;a%4===0&&ii(60,.18,"sine",.5,40,hn),a%2===1&&gi(.06,"highpass",5e3,1,.18,.002,hn),a%4===2&&gi(.12,"bandpass",900,1.5,.15,.002,hn),a%2===0&&ii(n[a/2%8],t*.9,"triangle",.22,null,hn),s==="menu"&&a%8===4&&ii([330,392,440,494][Math.floor(Math.random()*4)],t*1.5,"sine",.05,null,hn)},t*500)}function wr(){rc&&clearInterval(rc),rc=null}var J=s=>document.getElementById(s),ht=s=>String(s).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),q_={"Comandante Ara\xF1a":"comandante_arana",Marcos:"marcos","Dra. In\xE9s":"la_doctora","Capitana Restrepo":"capitana_restrepo","Don Aurelio":"el_patron","Taita Uriel":"taita_uriel","Profe Yolanda":"profe_yolanda","Coronel Vargas":"coronel_vargas","Buitre Salcedo":"buitre_salcedo","Senador V\xE9lez":"senador_velez",Luc\u00EDa:"lucia"},Cp={1:"#4f8a34",2:"#2f8a8a",3:"#c06a2a",4:"#d0a020",5:"#a83a3a"},X_={dia:"D\xEDa",amanecer:"Amanecer",atardecer:"Atardecer",noche:"Noche"},Y_={claro:"despejado",lluvia:"lluvia",niebla:"niebla",tormenta:"tormenta"},dc=["Ag\xE1chate (C) para que te detecten m\xE1s tarde.","Los enemigos con \u2691 se rindieron: perdonarlos sube tu Humanidad.","El machete elimina en silencio a quien no te ha visto.","Usa la mira (clic derecho) para disparar con precisi\xF3n.","Las granadas sacan a los enemigos de su cobertura.","Herir civiles baja tu Humanidad y la confianza de los Civiles.","Tus decisiones deciden cu\xE1l de los 5 finales vives.","El diamante dorado se\xF1ala tu siguiente objetivo."],fc=class{constructor(e){this.canvas=e,this.r=new ia({canvas:e,antialias:!0,alpha:!0}),this.r.setPixelRatio(Math.min(2,devicePixelRatio)),this.scene=new _n,this.cam=new kt(35,1,.1,50),this.scene.add(new bn(16777215,4210736,1.6));let t=new Mn(16777215,2);t.position.set(2,4,3),this.scene.add(t);let i=new He(new Va(1.2,32),new Jt({color:2763300}));i.rotation.x=-Math.PI/2,this.scene.add(i),this.obj=null,this.spin=0,this.kind="human"}set(e,t="human"){this.obj&&this.scene.remove(this.obj),this.obj=e,this.kind=t,e&&this.scene.add(e),t==="human"?(this.cam.position.set(0,1.25,4.2),this.cam.lookAt(0,.95,0)):(this.cam.position.set(0,1.25,2.4),this.cam.lookAt(0,1,0))}render(e){let t=this.canvas.clientWidth,i=this.canvas.clientHeight;!t||!i||(this.canvas.width!==Math.floor(t*this.r.getPixelRatio())&&(this.r.setSize(t,i,!1),this.cam.aspect=t/i,this.cam.updateProjectionMatrix()),this.spin+=e*.7,this.obj&&(this.obj.rotation.y=this.spin,this.kind==="human"&&Sr(this.obj,e,0,"aim",0)),this.r.render(this.scene,this.cam))}},pc=class{constructor(e){this.app=e,this.save=e.save,this.hudCache={},this.toastT=0,this.buildTitle(),this.buildCreator(),this.buildMapUI(),this.buildSettings(),this.buildPause(),this.buildCodex(),J("btnControls").onclick=()=>this.show("controls",!0),J("ctClose").onclick=()=>this.hide("controls"),J("pControls").onclick=()=>this.show("controls",!0);let t=J("embers");for(let i=0;i<40;i++){let n=document.createElement("i");n.style.left=Math.random()*100+"%",n.style.animationDuration=5+Math.random()*8+"s",n.style.animationDelay=-Math.random()*10+"s";let a=2+Math.random()*4;n.style.width=n.style.height=a+"px",t.appendChild(n)}document.addEventListener("click",i=>{i.target.tagName==="BUTTON"&&uc()})}askConfirm(e){return new Promise(t=>{J("confirmTxt").textContent=e,J("confirmBox").classList.add("on"),J("confirmYes").onclick=()=>{J("confirmBox").classList.remove("on"),t(!0)},J("confirmNo").onclick=()=>{J("confirmBox").classList.remove("on"),t(!1)}})}show(e,t=!1){t||document.querySelectorAll(".screen.on").forEach(i=>{i.id!==e&&i.classList.remove("on")}),J(e).classList.add("on")}hide(e){J(e).classList.remove("on")}buildTitle(){J("btnContinue").onclick=()=>{ms(),this.app.openMap()},J("btnNew").onclick=async()=>{ms(),!(this.save.started&&!await this.askConfirm("\xBFEmpezar de nuevo? Se borrar\xE1 el progreso de la campa\xF1a actual."))&&this.openCreator()},J("btnCodex").onclick=()=>{ms(),this.openCodex()},J("btnSettings").onclick=()=>this.openSettings()}refreshTitle(){J("btnContinue").style.display=this.save.started?"":"none",J("btnNew").className=this.save.started?"":"primary"}buildCreator(){let e=[13212534,11895902,10118724,9263675,6963240,4860956],t=[[4151850,2964002],[5921354,3815984],[3100538,2765638],[8006170,3811874],[14272928,3885675],[2236962,1710618]],i=[["panoleta","Pa\xF1oleta"],["boina","Boina"],["gorra","Gorra"],["vueltiao","Vueltiao"],["none","Nada"]],n=this.creatorLook={...Vn[0].look},a=(l,o,c,h)=>{l.innerHTML="",o.forEach((u,d)=>{let p=document.createElement("button");p.className="swatch";let f=Array.isArray(u)?u[0]:u;p.style.background="#"+f.toString(16).padStart(6,"0"),p.setAttribute("aria-label","color "+(d+1)),p.onclick=()=>{c(u),l.querySelectorAll("button").forEach(_=>_.classList.remove("sel")),p.classList.add("sel"),this.updateCreator()},d===h&&p.classList.add("sel"),l.appendChild(p)})};a(J("cSkin"),e,l=>n.skin=l,3),a(J("cTop"),t,l=>{n.top=l[0],n.pants=l[1]},0);let r=J("cHat");i.forEach(([l,o],c)=>{let h=document.createElement("button");h.textContent=o,c===0&&h.classList.add("sel"),h.onclick=()=>{n.hat=l,n.hatColor=l==="vueltiao"?15260864:l==="boina"?1907997:l==="gorra"?2837026:8003359,r.querySelectorAll("button").forEach(u=>u.classList.remove("sel")),h.classList.add("sel"),this.updateCreator()},r.appendChild(h)}),this.diffButtons(J("cDiff"),()=>this.creatorDiff,l=>this.creatorDiff=l),J("cBack").onclick=()=>{this.creatorOpen=!1,this.show("title")},J("cGo").onclick=()=>{let l=J("cName").value.trim()||"Ceniza";this.save.reset(),this.save.started=!0,this.save.name=l,this.save.look={...n},this.save.difficulty=this.creatorDiff,this.save.persist(),this.creatorOpen=!1,this.app.openMap(!0)}}diffButtons(e,t,i){e.innerHTML="",Mr.forEach((n,a)=>{let r=document.createElement("button");r.innerHTML=`<b>${n.name}</b><small>${n.desc}</small>`,r.onclick=()=>{i(a),[...e.children].forEach((l,o)=>l.classList.toggle("sel",o===a))},e.appendChild(r)}),[...e.children].forEach((n,a)=>n.classList.toggle("sel",a===t()))}openCreator(){this.creatorDiff=1,this.diffButtons(J("cDiff"),()=>this.creatorDiff,e=>this.creatorDiff=e),this.show("creator"),this.creatorOpen=!0,this.cPrev||(this.cPrev=new fc(J("creatorView"))),this.updateCreator()}updateCreator(){let e=la(this.creatorLook);ps(e,"ak47"),this.cPrev?.set(e)}buildMapUI(){J("mBack").onclick=()=>this.app.openTitle(),J("dcClose").onclick=()=>{J("deptCard").classList.remove("on"),this.app.map.selected=null},J("dcPlay").onclick=()=>{let e=Wt.find(t=>t.id===this.app.map.selected);e&&this.app.playLevel(e)},J("mFactions").onclick=()=>{this.openCodex("facciones")},J("chapList").innerHTML=cu.map(e=>`<div><span style="background:${Cp[e.id]}"></span><b>Cap. ${e.id}</b> ${e.name}</div>`).join("")+'<div class="dim" style="margin-top:6px">Toca un departamento. Arrastra para girar.</div>'}refreshMap(){let e=this.save;J("kHonor").textContent=Math.round(e.honor),J("mHonor").style.width=e.honor+"%",J("kHum").textContent=Math.round(e.hum),J("mHum").style.width=e.hum+"%"}showDept(e){let t=Wt.find(h=>h.id===e);if(!t)return;let i=Wt.indexOf(t),n=this.save,a=n.levelIndexAvailable(i),r=n.completed[t.id],l=cu[t.chapter-1];J("dcChap").innerHTML=`<span style="color:${Cp[t.chapter]}">Cap\xEDtulo ${t.chapter} \xB7 ${l.name}</span> \xB7 Misi\xF3n ${i+1}/33`,J("dcTitle").textContent=`${t.dept}: ${t.title}`,J("dcMeta").textContent=`${t.capital} \xB7 ${Kl[t.biome].name} \xB7 ${X_[t.time]}, ${Y_[t.weather]} \xB7 Dificultad ${"\u2620".repeat(t.skull)}`,J("dcObj").innerHTML=`<b>Objetivo:</b> ${ht(wn[t.obj.type]({n:t.obj.n,t:t.obj.t,boss:t.obj.boss}))}`;let o=[t.e,t.e2].filter(Boolean).map(h=>`<span style="color:${Tn[h[0]].css}">${Tn[h[0]].name}</span>`).join(" y ");J("dcInfo").innerHTML=`Enemigos: ${o}${t.unlock?` \xB7 Desbloquea: <b>${Rt[t.unlock].name}</b>`:""}${a?"":'<br><b style="color:#e04a3a">Bloqueado:</b> completa la misi\xF3n anterior.'}`,J("dcStars").textContent=r?"\u2605".repeat(r.stars)+"\u2606".repeat(3-r.stars):"",J("dcPlay").disabled=!a,J("dcPlay").textContent=r?"Repetir":"Jugar historia";let c=oa.filter(h=>h.dept===e);J("dcOps").innerHTML=c.length?'<div style="font-size:12px;color:var(--gold);letter-spacing:.06em">OPERACIONES HIST\xD3RICAS</div>'+c.map((h,u)=>`<div class="op"><span>${ht(h.name)} <span class="dim">\xB7 ${ht(h.date.replace(/.* de (\d{4})$/,"$1"))}</span>${n.opsDone[h.id]?` <span style="color:var(--gold)">${"\u2605".repeat(n.opsDone[h.id])}</span>`:""}</span><button data-op="${u}">${h.playable?"\u25B6 Operaci\xF3n":"\u{1F4D6} Memoria"}</button></div>`).join(""):"",J("dcOps").querySelectorAll("button").forEach(h=>h.onclick=()=>{let u=c[+h.dataset.op];this.showOpCard(u,null)}),J("deptCard").classList.add("on")}showOpCard(e,t,i=!1){let n=e.game?cn[e.game.side]:null,a=e.game?[e.game.enemies,e.game.e2].filter(Boolean).map(r=>cn[r[0]].name).join(" y "):"";J("opBody").innerHTML=`<div class="dim" style="font-size:12px;letter-spacing:.1em;text-transform:uppercase">${i?"Memoria \xB7 ":""}${ht(e.kind)}</div>
      <h2>${ht(e.name)}</h2><div class="meta">${ht(e.date)} \xB7 ${ht(e.place)}</div>
      <p>${ht(e.summary)}</p><p class="toll">${ht(e.toll)}</p><p class="dim">${ht(e.memory)}</p>
      ${e.playable&&!i?`<p style="font-size:13px"><b>En el juego:</b> juegas del lado de <span style="color:${n.css}">${ht(n.name)}</span>${a?` contra ${ht(a)}`:""}. ${ht(wn[e.game.obj.type]({...e.game.obj,boss:e.game.obj.boss}))}.</p>`:""}
      <p class="dim" style="font-size:12px">${e.playable?"Recreaci\xF3n jugable simplificada e inspirada en hechos reales. Ning\xFAn personaje del juego representa a una persona real.":"Ficha de memoria: por respeto a las v\xEDctimas este hecho no tiene misi\xF3n de combate."}</p>
      <div class="src"><span class="dim" style="font-size:12px">Fuentes:</span>${e.sources.map(r=>`<a href="${ht(r)}" target="_blank" rel="noopener">${ht(r.replace(/^https?:\/\/(www\.)?/,"").split("/")[0])}</a>`).join("")}</div>
      <div class="row" style="justify-content:flex-end;margin-top:12px"><button id="opClose">${i?"Volver al mapa":"Cerrar"}</button>${e.playable&&!i?'<button class="primary" id="opPlay">Jugar operaci\xF3n</button>':""}</div>`,this.show("opCard",!0),J("opClose").onclick=()=>{this.hide("opCard"),t&&t()},J("opPlay")&&(J("opPlay").onclick=()=>{this.hide("opCard"),this.hide("codex"),this.codexOpen=!1,this.app.playOperation(e)})}async dialogue(e,t,i=null,n=!0){this.show("dialog"),J("dlgDept").textContent=n?`${e.dept} \xB7 ${e.capital}`:"",J("dlgTitle").textContent=n?e.title:"";for(let[a,r]of t)await this.say(a,r);return i?await this.ask(i,e):null}portrait(e){let t=q_[e];return t?ac(Vn.find(i=>i.id===t).look,e):e==="Ceniza"?ac(this.save.look,e):ac(null,e==="Narrador"?"\u2026":e)}say(e,t){return new Promise(i=>{let n=e==="Ceniza"?this.save.name:e;J("dlgWho").textContent=n,J("dlgImg").src=this.portrait(e),J("dlgOpts").innerHTML="",J("dlgTimer").style.width="0";let a=t.replace(/Ceniza/g,this.save.name),r=J("dlgTxt");r.textContent="";let l=0,o=!1,c=J("dlgNext");c.style.display="";let h=setInterval(()=>{l+=2,r.textContent=a.slice(0,l),l>=a.length&&(clearInterval(h),o=!0)},18),u=()=>{if(!o){clearInterval(h),r.textContent=a,o=!0;return}p(),i()},d=f=>{(f.code==="Enter"||f.code==="Space")&&(f.preventDefault(),u())},p=()=>{c.onclick=null,J("dialog").onclick=null,window.removeEventListener("keydown",d)};c.onclick=f=>{f.stopPropagation(),u()},J("dialog").onclick=()=>u(),window.addEventListener("keydown",d)})}ask(e,t){return new Promise(i=>{J("dlgWho").textContent=e.who,J("dlgImg").src=this.portrait(e.who),J("dlgTxt").textContent=e.text.replace(/Ceniza/g,this.save.name),J("dlgNext").style.display="none",J("dialog").onclick=null;let n=J("dlgOpts");n.innerHTML="";let a=30*Mr[this.save.difficulty].decisionTime,r=a,l=!1,o=u=>{l||(l=!0,clearInterval(h),n.innerHTML="",i(u))};e.opts.forEach((u,d)=>{let p=[];if(u.hum&&p.push(`Humanidad ${u.hum>0?"\u2191":"\u2193"}`),u.honor&&p.push(`Honor ${u.honor>0?"\u2191":"\u2193"}`),u.fac)for(let[m,g]of Object.entries(u.fac))p.push(`${Tn[m].name} ${g>0?"\u2191":"\u2193"}`);let f={aliado:"+1 aliado",menos:"menos enemigos",municion:"+munici\xF3n",botiquin:"+botiquines",alerta:"enemigos alerta",granadas:"+granadas"}[u.mod];f&&p.push(f);let _=document.createElement("button");_.innerHTML=`${d+1}. ${ht(u.t)}${p.length?`<small>${p.join(" \xB7 ")}</small>`:""}`,_.onclick=m=>{m.stopPropagation(),o(d)},n.appendChild(_)});let c=u=>{let d=+u.key;d>=1&&d<=e.opts.length&&(window.removeEventListener("keydown",c),o(d-1))};window.addEventListener("keydown",c);let h=setInterval(()=>{r-=.1,J("dlgTimer").style.width=Math.max(0,r/a*100)+"%",r<=0&&(window.removeEventListener("keydown",c),o(Math.min(1,e.opts.length-1)))},100)})}showHUD(e){J("hud").classList.toggle("on",e)}clearToasts(){J("toast").style.opacity=0,J("ktoast").style.opacity=0,J("prompt").style.display="none",this._pr=null,J("objList").style.display="none"}toast(e,t=3){let i=J("toast");i.textContent=e,i.style.opacity=1,clearTimeout(this._tt),this._tt=setTimeout(()=>i.style.opacity=0,t*1e3)}karmaToast(e,t,i){if(!e)return;let n=J("ktoast");n.innerHTML=`<b style="color:${i?"#5fbf4a":"#e04a3a"}">${ht(e)}</b><br><span class="dim">${ht(t)}</span>`,n.style.opacity=1,clearTimeout(this._kt),this._kt=setTimeout(()=>n.style.opacity=0,3e3)}hitmarker(e,t){let i=J("hit");i.className=e||t?"head":"",i.style.opacity=1,clearTimeout(this._ht),this._ht=setTimeout(()=>i.style.opacity=0,t?300:120)}damage(e,t){let i=J("dmg");i.style.boxShadow=`inset 0 0 140px ${40+e*60}px rgba(200,0,0,${.35+e*.35})`,clearTimeout(this._dt),this._dt=setTimeout(()=>i.style.boxShadow="inset 0 0 120px 40px rgba(200,0,0,0)",220);let n=J("dmgdir");n.style.transform=`rotate(${-t}rad)`,n.style.opacity=1,clearTimeout(this._dd),this._dd=setTimeout(()=>n.style.opacity=0,600)}scope(e){this._scope!==e&&(this._scope=e,J("scope").style.display=e?"block":"none",J("cross").style.display=e?"none":"block")}prompt(e,t){let i=J("prompt");if(!e){this._pr&&(i.style.display="none",this._pr=null);return}this._pr!==e&&(this._pr=e,i.style.display="block",J("promptTxt").textContent=(this.app.input.usingTouch?"\u270B ":"[E] ")+e),J("promptBar").style.width=t*100+"%",J("promptBar").parentElement.style.display=t>0?"block":"none"}objective(e,t){this.hudCache.obj!==e&&(this.hudCache.obj=e,J("objtxt").textContent=e),this.hudCache.prog!==t&&(this.hudCache.prog=t,J("objprog").textContent=t)}toggleObjectives(e){let t=J("objList");if(t.style.display==="block"){t.style.display="none";return}let i=e.level,n=this.save;t.innerHTML=`<h3>${ht(i.dept)}: ${ht(i.title)}</h3><p>${ht(J("objtxt").textContent)} <b>${ht(J("objprog").textContent)}</b></p><p class="dim">Enemigos restantes: ${e.remainingEnemies()} \xB7 Bajas: ${e.stats.kills} \xB7 Perdonados: ${e.stats.spared}</p><p>Honor ${Math.round(n.honor)} \xB7 Humanidad ${Math.round(n.hum)}</p><p class="dim" style="font-size:12px">Pulsa Tab / \u{1F4CB} para cerrar.</p>`,t.style.display="block"}updateHUD(e){let t=e.player,i=t.weapons[t.cur],n=Rt[i],a=this.hudCache,r=e.diff.noHud,l=Math.ceil(t.hp);a.hp!==l&&(a.hp=l,J("hpnum").textContent=r?"":l,J("hpbar").firstElementChild.style.width=l+"%");let o=Math.round(t.stamina);a.st!==o&&(a.st=o,J("stbar").firstElementChild.style.width=o+"%"),a.med!==t.medkits&&(a.med=t.medkits,J("nmed").textContent=t.medkits),a.gren!==t.grenades&&(a.gren=t.grenades,J("ngren").textContent=t.grenades);let c=t.crouch?"Agachado":t.sprinting?"Corriendo":"";a.stance!==c&&(a.stance=c,J("stance").textContent=c),a.w!==i&&(a.w=i,J("wname").textContent=`${t.cur+1}. ${n.name}`);let h=t.ammo[i],u=n.mag?`${h.mag}<small> / ${h.res}</small>`:"\u2014";a.am!==u&&(a.am=u,J("wammo").innerHTML=u);let d=t.reloadT>0?"Recargando\u2026":n.mag&&h.mag===0?h.res?"Recarga (R)":"Sin munici\xF3n":"";a.rl!==d&&(a.rl=d,J("reloadTxt").textContent=d);let p=J("bossbar"),f=e.boss&&e.boss.alive&&(e.boss.state==="combat"||e.boss.pos.distanceTo(t.pos)<45)?e.boss:e.heli&&e.heli.alive&&e.heli.active?e.heli:null;f?(p.style.display="block",J("bossname").textContent=f===e.heli?"Helic\xF3ptero de Los Halcones":f.name,J("bossfill").style.width=Math.max(0,f.hp/f.maxHp*100)+"%"):p.style.display="none";let _=J("mini");_.style.display=r?"none":"block",r||this.drawMini(e,_);let m=J("marker"),g=e.nextObjectivePos();if(g&&!r){let v=new U(g.x,g.y+2,g.z).project(e.camera),E=(v.x*.5+.5)*innerWidth,M=(-v.y*.5+.5)*innerHeight;v.z>1&&(E=innerWidth-E,M=innerHeight-30),E=Math.max(30,Math.min(innerWidth-30,E)),M=Math.max(60,Math.min(innerHeight-40,M)),m.style.display="block",m.style.left=E+"px",m.style.top=M+"px",m.lastElementChild.textContent=Math.round(g.distanceTo(t.pos))+" m"}else m.style.display="none"}drawMini(e,t){let i=t.getContext("2d"),n=t.width,a=t.height,r=e.player,l=1.1,o=n/2,c=a/2;i.clearRect(0,0,n,a),i.save(),i.beginPath(),i.arc(o,c,n/2-1,0,Math.PI*2),i.clip(),i.fillStyle="rgba(20,30,20,.55)",i.fillRect(0,0,n,a);let h=Math.cos(r.yaw),u=Math.sin(r.yaw),d=g=>{let v=g.x-r.pos.x,E=g.z-r.pos.z;return[o+(v*h-E*u)*l,c+(v*u+E*h)*l]},p=(g,v,E=3)=>{let[M,C]=d(g);i.fillStyle=v,i.beginPath(),i.arc(M,C,E,0,Math.PI*2),i.fill()},f=(g,v,E=4)=>{let[M,C]=d(g);i.fillStyle=v,i.fillRect(M-E,C-E,E*2,E*2)};if(e.W.extractMarker.ring.visible&&p(e.W.extract,"#40ff80",5),e.W.sites.defend){let[g,v]=d(e.W.sites.defend);i.strokeStyle="#4a8ad0",i.lineWidth=2,i.beginPath(),i.arc(g,v,16*l,0,Math.PI*2),i.stroke()}e.W.sites.intel?.forEach(g=>!g.done&&f(g.pos,"#f0d040")),e.W.sites.targets?.forEach(g=>!g.done&&f(g.pos,g.armed?"#ff3a3a":"#ff9a30"));for(let g of e.agents)g.alive&&(g.kind==="enemy"?g.surrendered?p(g.pos,"#ffffff",2.5):(g.state==="combat"||g.pos.distanceTo(r.pos)<28||g.boss)&&p(g.pos,g.team==="E2"?"#ff9a3a":"#ff3a3a",g.boss?5:3):g.kind==="ally"?p(g.pos,"#4a9aff",3):g.kind==="hostage"?p(g.pos,"#f0d040",4):p(g.pos,"#d8d0b0",2));e.heli?.alive&&e.heli.active&&p(e.heli.pos,"#ff3a3a",6),i.restore(),i.fillStyle="#fff",i.beginPath(),i.moveTo(o,c-7),i.lineTo(o-5,c+5),i.lineTo(o+5,c+5),i.closePath(),i.fill(),i.fillStyle="#e0b52c",i.font="bold 11px sans-serif",i.textAlign="center";let[_,m]=d({x:r.pos.x,z:r.pos.z-56/l});i.fillText("N",Math.max(8,Math.min(n-8,_)),Math.max(12,Math.min(a-4,m)))}buildPause(){J("pResume").onclick=()=>this.app.resume(),J("pRestart").onclick=()=>this.app.restartLevel(),J("pSettings").onclick=()=>this.openSettings(),J("pQuit").onclick=()=>{this.hide("pause"),this.app.openMap()}}pause(){this.app.pause()}showPause(e){J("pauseInfo").textContent=`${e.level.dept}: ${e.level.title}`,this.show("pause",!0)}buildSettings(){let e=this.save.settings;J("sSens").oninput=t=>{e.sens=+t.target.value,J("sSensV").textContent=e.sens.toFixed(1),this.app.applySettings()},J("sVol").oninput=t=>{e.vol=+t.target.value,this.app.applySettings()},J("sMusic").oninput=t=>{e.music=+t.target.value,this.app.applySettings()},J("sQual").querySelectorAll("button").forEach(t=>t.onclick=()=>{e.quality=+t.dataset.q,this.syncSettings(),this.app.applySettings()}),J("sInv").querySelectorAll("button").forEach(t=>t.onclick=()=>{e.invertY=t.dataset.i==="1",this.syncSettings(),this.app.applySettings()}),J("sClose").onclick=()=>{this.save.persist(),this.hide("settings")},J("sReset").onclick=async()=>{await this.askConfirm("\xBFBorrar todo el progreso? No se puede deshacer.")&&(this.save.reset(),this.save.persist(),this.hide("settings"),this.app.openTitle())}}syncSettings(){let e=this.save.settings;J("sSens").value=e.sens,J("sSensV").textContent=(+e.sens).toFixed(1),J("sVol").value=e.vol,J("sMusic").value=e.music,J("sQual").querySelectorAll("button").forEach(t=>t.classList.toggle("sel",+t.dataset.q===e.quality)),J("sInv").querySelectorAll("button").forEach(t=>t.classList.toggle("sel",t.dataset.i==="1"==!!e.invertY)),this.diffButtons(J("sDiff"),()=>this.save.difficulty,t=>{this.save.difficulty=t})}openSettings(){this.syncSettings(),this.show("settings",!0)}buildCodex(){J("cxClose").onclick=()=>{this.hide("codex"),this.codexOpen=!1};let e=[["personajes","Personajes"],["armas","Armas"],["facciones","Facciones"],["operaciones","Operaciones hist\xF3ricas"],["diario","Diario"]];J("cxTabs").innerHTML="",e.forEach(([t,i])=>{let n=document.createElement("button");n.textContent=i,n.dataset.t=t,n.onclick=()=>this.codexTab(t),J("cxTabs").appendChild(n)})}openCodex(e="personajes"){this.show("codex",!0),this.codexOpen=!0,this.xPrev||(this.xPrev=new fc(J("codexView"))),this.codexTab(e)}codexTab(e){[...J("cxTabs").children].forEach(n=>n.classList.toggle("sel",n.dataset.t===e));let t=J("cxBody"),i=this.save;if(J("codexView").style.display=e==="personajes"||e==="armas"?"block":"none",e==="personajes"){t.innerHTML='<div class="clist" id="cxList"></div><div id="cxDesc" style="margin-top:10px;font-size:14px;line-height:1.5"></div>';let n=(a,r)=>{[...J("cxList").children].forEach(h=>h.classList.remove("sel")),r.classList.add("sel");let l=a.id==="protagonista"?i.look:a.look,o=la(l),c={protagonista:"ak47",comandante_arana:"ak47",marcos:"ak47",capitana_restrepo:"galil",coronel_vargas:"m4a1",buitre_salcedo:"remington870",el_patron:"beretta92"}[a.id];c&&ps(o,c),this.xPrev.set(o),J("cxDesc").innerHTML=`<b style="font-size:17px">${ht(a.id==="protagonista"?`${i.name} \u2014 \u201C${i.name}\u201D`:a.name)}</b><br><span class="dim">${a.role} \xB7 ${a.age} a\xF1os \xB7 ${a.origin} \xB7 <span style="color:${Tn[a.faction].css}">${Tn[a.faction].name}</span></span><p>${ht(a.desc)}</p>`};Vn.forEach((a,r)=>{let l=document.createElement("button");l.textContent=a.id==="protagonista"?`${i.name} (t\xFA)`:a.name,l.onclick=()=>n(a,l),J("cxList").appendChild(l),r===0&&n(a,l)})}else if(e==="armas"){let n=i.unlockedWeapons();t.innerHTML='<div class="clist" id="cxList"></div><div id="cxDesc" style="margin-top:10px;font-size:14px"></div>';let a=(l,o,c)=>`<div class="statbar"><span>${l}</span><div class="bar" style="margin:0"><i style="width:${Math.min(100,o/c*100)}%;background:var(--fire)"></i></div></div>`,r=(l,o)=>{[...J("cxList").children].forEach(p=>p.classList.remove("sel")),o.classList.add("sel");let c=Rt[l],h=fu(l),u=new Qt;h.rotation.y=Math.PI/2,h.position.set(.2,1,0),h.scale.setScalar(1.4),u.add(h),this.xPrev.set(u,"weapon");let d=Wt.find(p=>p.unlock===l);J("cxDesc").innerHTML=`<b style="font-size:17px">${c.name}</b> <span class="dim">(${c.type})</span><p>${ht(c.desc)}</p>${a("Da\xF1o",c.damage*(c.pellets||1),300)}${a("Cadencia",c.rpm,950)}${a("Alcance",c.range,320)}${a("Precisi\xF3n",c.spread?.1-c.spread:.1,.1)}${a("Cargador",c.mag,100)}<p class="dim">${n.includes(l)?"Disponible":`Se desbloquea en ${d?d.dept:"\u2014"}`}</p>`};Object.keys(Rt).forEach((l,o)=>{let c=document.createElement("button");c.textContent=(n.includes(l)?"":"\u{1F512} ")+Rt[l].name,c.onclick=()=>r(l,c),J("cxList").appendChild(c),o===2&&r(l,c)})}else e==="facciones"?(this.xPrev.set(null),t.innerHTML=Object.entries(Tn).map(([n,a])=>`<div style="margin:8px 0"><b style="color:${a.css}">${a.name}</b> <span class="dim">\u2014 ${Math.round(i.fac[n]??0)}/100</span><div class="bar"><i style="width:${i.fac[n]??0}%;background:${a.css}"></i></div><div class="dim" style="font-size:12px;margin-top:3px">${a.desc}</div></div>`).join("")+`<div style="margin-top:14px"><b>Honor</b> ${Math.round(i.honor)} \xB7 <b>Humanidad</b> ${Math.round(i.hum)}</div><p class="dim" style="font-size:12px">Honor: lealtad, palabra y disciplina. Humanidad: compasi\xF3n con civiles y enemigos. Las facciones recuerdan lo que haces.</p><div style="margin-top:10px"><b>Finales descubiertos:</b> ${i.endings.length?i.endings.map(n=>ds[n].name).join(", "):"ninguno todav\xEDa"} (${i.endings.length}/5)</div>`):e==="operaciones"?(this.xPrev.set(null),t.innerHTML='<p class="dim" style="font-size:13px">Hechos reales del conflicto armado. Las marcadas con \u25B6 tienen una misi\xF3n inspirada en ellos.</p><div class="clist" style="max-height:none">'+oa.map((n,a)=>`<button data-k="${a}">${n.playable?"\u25B6":"\u{1F4D6}"} <b>${ht(n.name)}</b> <span class="dim">\xB7 ${ht(n.date)} \xB7 ${ht(Wt.find(r=>r.id===n.dept).dept)}</span></button>`).join("")+"</div>",t.querySelectorAll("[data-k]").forEach(n=>n.onclick=()=>this.showOpCard(oa[+n.dataset.k],null))):(this.xPrev.set(null),t.innerHTML=`<h3 style="font-size:16px">Diario de ${ht(i.name)}</h3>`+(i.journal.length?`<ul class="journal">${i.journal.map(n=>`<li><b>${ht(n.dept)}:</b> ${ht(n.note)}</li>`).join("")}</ul>`:'<p class="dim">A\xFAn no hay entradas. Tus decisiones quedar\xE1n aqu\xED.</p>'))}levelComplete(e){this.app.onLevelComplete(e)}levelFailed(e,t){this.clearToasts(),this.showHUD(!1),this.app.input.showTouch(!1),J("resPanel").innerHTML=`<h2 style="color:#e04a3a">Misi\xF3n fallida</h2><p>${ht(t)}</p><p class="dim">${ht(dc[Math.floor(Math.random()*dc.length)])}</p><div class="row" style="justify-content:flex-end;margin-top:14px"><button id="rMap">Volver al mapa</button><button class="primary" id="rRetry">Reintentar</button></div>`,this.show("results",!0),J("rRetry").onclick=()=>{this.hide("results"),this.app.restartLevel()},J("rMap").onclick=()=>{this.hide("results"),this.app.openMap()}}showResults(e,t,i,n){let a=e.stats,r=Math.floor(a.time/60),l=Math.floor(a.time%60),o=a.shots?Math.round(a.hits/a.shots*100):0;J("resPanel").innerHTML=`<div class="dim" style="letter-spacing:.15em;text-transform:uppercase;font-size:12px">${ht(e.level.dept)} \xB7 misi\xF3n cumplida</div><h2>${ht(e.level.title)}</h2>
      <div class="bigstars">${"\u2605".repeat(t)}${"\u2606".repeat(3-t)}</div>
      <div class="stats"><div><b>${r}:${String(l).padStart(2,"0")}</b><small>Tiempo</small></div><div><b>${a.kills}</b><small>Bajas (${a.heads} a la cabeza)</small></div><div><b>${o}%</b><small>Precisi\xF3n</small></div><div><b>${a.spared}</b><small>Enemigos perdonados</small></div><div><b style="color:${a.civHurt?"#e04a3a":"#5fbf4a"}">${a.civHurt}</b><small>Civiles heridos</small></div><div><b>${Math.round(this.save.honor)} / ${Math.round(this.save.hum)}</b><small>Honor / Humanidad</small></div></div>
      ${i?`<p style="color:var(--gold)">\u{1F513} Nueva arma desbloqueada: <b>${Rt[i].name}</b></p>`:""}
      <p class="dim" style="font-size:12px">\u2605 misi\xF3n cumplida \xB7 \u2605 sin civiles heridos ni ejecuciones \xB7 \u2605 r\xE1pido o en dificultad Veterano+</p>
      <div class="row" style="justify-content:flex-end"><button class="primary" id="rNext">Continuar \u25B8</button></div>`,this.show("results",!0),J("rNext").onclick=()=>{this.hide("results"),n()}}async showEnding(e){let t=ds[e],i=J("ending");this.show("ending"),i.innerHTML=`<div class="dim" style="letter-spacing:.3em;text-transform:uppercase;font-size:12px">Final ${Object.keys(ds).indexOf(e)+1} de 5 \xB7 ${ht(t.tone)}</div><h1 style="color:${t.color}">${ht(t.name)}</h1>`+t.text.map(a=>`<p>${ht(a.replace(/Ceniza/g,this.save.name))}</p>`).join("")+'<div id="endBtns" style="margin-top:20px;opacity:0;transition:opacity 1s" class="row"><button id="eCodex">Ver diario</button><button class="primary" id="eMenu">Volver al men\xFA</button></div><p class="dim" style="font-size:12px;margin-top:18px">Tierra en Llamas \xB7 Gracias por jugar. Hay 5 finales: tus decisiones cambian la historia.</p>';let n=i.querySelectorAll("p");for(let a=0;a<n.length-1;a++)await new Promise(r=>setTimeout(r,a?2600:600)),n[a].classList.add("on");n[n.length-1].classList.add("on"),J("endBtns").style.opacity=1,J("eMenu").onclick=()=>this.app.openTitle(),J("eCodex").onclick=()=>this.openCodex("diario")}loading(e){e?(J("loadTip").textContent=dc[Math.floor(Math.random()*dc.length)],J("loading").classList.add("on")):J("loading").classList.remove("on")}renderPreviews(e){this.creatorOpen&&this.cPrev&&this.cPrev.render(e),this.codexOpen&&this.xPrev&&this.xPrev.render(e)}};var Lt=100,vi=101,mc=Lt*2/(vi-1);function j_(s){let e=s>>>0;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function $_(s){let e=2166136261;for(let t of s)e^=t.charCodeAt(0),e=Math.imul(e,16777619);return e>>>0}function Z_(s){let e=new Float32Array(65536);for(let a=0;a<e.length;a++)e[a]=s();let t=(a,r)=>e[(r&255)<<8|a&255],i=a=>a*a*(3-2*a),n=(a,r)=>{let l=Math.floor(a),o=Math.floor(r),c=i(a-l),h=i(r-o),u=t(l,o),d=t(l+1,o),p=t(l,o+1),f=t(l+1,o+1);return(u+(d-u)*c)*(1-h)+(p+(f-p)*c)*h};return(a,r)=>(n(a,r)*.55+n(a*2.03,r*2.03)*.28+n(a*4.1,r*4.1)*.17)*2-1}var Rp={dia:{sun:16773853,sunI:2,hemiTop:14412031,hemiBot:4872762,hemiI:1.25,tint:null,elev:.9},amanecer:{sun:16760976,sunI:1.5,hemiTop:15780016,hemiBot:4866096,hemiI:1,tint:15775888,elev:.25},atardecer:{sun:16751200,sunI:1.5,hemiTop:15773840,hemiBot:4206632,hemiI:.95,tint:15243888,elev:.22},noche:{sun:8425664,sunI:.45,hemiTop:3361399,hemiBot:1053720,hemiI:.55,tint:791588,elev:.6}};function Pp(s,e,t=1){let i=j_($_(e.id)+7),n=Z_(i),a=Kl[e.biome],r=e.landmark,l=!!a.urban,o={level:e,biome:a,obstacles:[],covers:[],water:-999,waterKind:a.water,sites:{},outposts:[],updaters:[],hazards:[],lights:{}},c=new Qt;s.add(c),o.group=c;let h=[],u=(P,A,D)=>h.push({x:P,z:A,r:D});o.spawn=new U(0,0,e.biome==="isla"?76:84),u(0,o.spawn.z,12);let d=P=>30+Math.sin(P/27)*12,p={x:-10,z:-30,r:r==="guatavita"?26:20},f=(P,A,D=0)=>(a.water==="rio"||a.water==="quebrada")&&Math.abs(A-d(P))<16+D||a.water==="laguna"&&Math.hypot(P-p.x,A-p.z)<p.r+14+D||a.water==="mar"&&e.biome!=="isla"&&P>42-D||e.biome==="isla"&&Math.hypot(P*.95,A*.9)>72-D||r==="chicamocha"&&P>32-D,_=4+Math.floor(i()*2);for(let P=0;P<_;P++){let A,D,L=!1,W=0;for(;!L&&W++<60;)A=(i()*2-1)*70,D=-82+P/(_-1)*92+(i()-.5)*10,L=o.outposts.every(b=>Math.hypot(b.x-A,b.z-D)>30)&&Math.hypot(A-o.spawn.x,D-o.spawn.z)>45&&!f(A,D);o.outposts.push({x:A,z:D,r:11}),u(A,D,13)}o.extract=new U((i()-.5)*60,0,e.biome==="isla"?-78:-88),u(o.extract.x,o.extract.z,9),o.defend=new U(0,0,r==="pueblo"?6:-10),e.obj.type==="defender"&&(u(o.defend.x,o.defend.z,16),o.spawn.set(0,0,o.defend.z+20));let m=a.hills,g=(P,A)=>{let D=n(P/55+3,A/55+7)*m+n(P/14,A/14)*Math.min(1.2,m*.08)+2;l&&(D=n(P/80,A/80)*1.2+2);let L=Math.max(Math.abs(P),Math.abs(A));L>88&&a.water!=="mar"&&(D+=(L-88)*(m>8?2.2:.8));for(let W of h){let b=Math.hypot(P-W.x,A-W.z);if(b<W.r+10){let y=Math.min(1,Math.max(0,(b-W.r)/10)),k=2+n(W.x/55+3,W.z/55+7)*m*.5;D=k+(D-k)*y}}if(a.water!=="none"&&D<1.6&&(D=Math.max(.6,1.6-(1.6-D)*.12)),a.water==="rio"||a.water==="quebrada"){let W=a.water==="rio"?r==="rio_amazonas"?16:9:3.5,b=Math.abs(A-d(P));if(b<W+6){let y=Math.max(0,(b-W)/6),k=a.water==="rio"?-1.05:-.6;D=k+(Math.min(D,2.4)-k)*(y*y*(3-2*y))}}if(a.water==="laguna"){let W=Math.hypot(P-p.x,A-p.z);if(W<p.r+8){let b=Math.max(0,(W-p.r)/8);D=-3+(Math.min(D,3)+3)*(b*b)}}if(a.water==="mar")if(e.biome==="isla"){let W=Math.hypot(P*.95,A*.9);W>84&&(D=Math.min(D,2-(W-84)*.3))}else P>55&&(D=Math.min(D,2-(P-55)*.18));return r==="chicamocha"&&P>45&&(D-=Math.min(45,(P-45)*2.2)),r==="tatacoa"&&(D+=Math.max(0,n(P/9,A/9)-.35)*7),D},v=e.obj.type==="defender"?{x:0,z:-10}:{x:0,z:70};r==="base_militar"&&u(v.x,v.z,22),r==="pueblo"&&u(0,-18,36),({finca_quemada:[[-12,0,8]],aldea:[[-20,-15,22]],ciudad_blanca:[[-10,-10,30]],escuela_palafito:[[0,-26,8]],hacienda:[[-20,-30,10]],acordeones:[[20,0,9]],campamento:[[0,80,14]]}[r]||[]).forEach(([P,A,D])=>u(P,A,D));let E=new Float32Array(vi*vi);for(let P=0;P<vi;P++)for(let A=0;A<vi;A++)E[P*vi+A]=g(-Lt+A*mc,-Lt+P*mc);o.heightAt=(P,A)=>{let D=(P+Lt)/mc,L=(A+Lt)/mc,W=Math.max(0,Math.min(vi-2,Math.floor(D))),b=Math.max(0,Math.min(vi-2,Math.floor(L))),y=Math.min(1,Math.max(0,D-W)),k=Math.min(1,Math.max(0,L-b)),le=E[b*vi+W],se=E[b*vi+W+1],fe=E[(b+1)*vi+W],pe=E[(b+1)*vi+W+1];return y+k<=1?le+(se-le)*y+(fe-le)*k:pe+(fe-pe)*(1-y)+(se-pe)*(1-k)},a.water!=="none"&&(o.water=0),o.isDeep=(P,A)=>o.heightAt(P,A)<o.water-1.25||r==="chicamocha"&&o.heightAt(P,A)<-6;let M=new ki(Lt*2,Lt*2,vi-1,vi-1);M.rotateX(-Math.PI/2);let C=M.attributes.position,T=new Float32Array(C.count*3),x=new Ie(a.ground[0]),w=new Ie(a.ground[1]),F=new Ie(a.ground[2]),I=new Ie(e.biome==="pacifico"||e.biome==="selva"?6969914:14207120),z=new Ie,q=new Ie(r==="tatacoa"?11557424:r==="chicamocha"?11569744:9075306);for(let P=0;P<C.count;P++){let A=C.getX(P),D=C.getZ(P),L=o.heightAt(A,D);C.setY(P,L);let W=n(A/9+11,D/9+5)*.5+.5;z.copy(x).lerp(w,W);let b=Math.abs(o.heightAt(A+1.5,D)-L)+Math.abs(o.heightAt(A,D+1.5)-L);b>1.4&&z.lerp(r==="tatacoa"||r==="chicamocha"?q:F,Math.min(1,(b-1.4)*.6)),o.water>-100&&L<o.water+.8&&z.lerp(I,Math.min(1,(o.water+.8-L)*.8)),(e.biome==="paramo"||r==="nevado")&&L>14&&z.lerp(new Ie(15659766),Math.min(1,(L-14)/6)),T[P*3]=z.r,T[P*3+1]=z.g,T[P*3+2]=z.b}M.setAttribute("color",new Nt(T,3)),M.computeVertexNormals();let H=new He(M,new Jt({vertexColors:!0}));H.receiveShadow=!0,c.add(H),o.terrain=H;let X=new He(new as(Lt*1.38,900,24,1),new Jt({color:a.water==="mar"?2779786:x.getHex()}));X.rotation.x=-Math.PI/2,X.position.y=a.water==="mar"?-.2:1.5,c.add(X);let $=new He(new ki(Lt*2.8,Lt*2.8),X.material);if($.rotation.x=-Math.PI/2,$.position.y=a.water==="mar"?-.25:-6,c.add($),o.water>-100){let P=3108730,A=.78;(e.biome==="selva"||e.biome==="pacifico")&&(P=5921328),a.water==="mar"&&(P=e.biome==="isla"?2274760:2788008),r==="cano_cristales"&&(P=12593210),r==="guatavita"&&(P=1060922,A=.9);let D=new Jt({color:P,transparent:!0,opacity:A}),L=new He(new ki(Lt*2.8,Lt*2.8,1,1),D);if(L.rotation.x=-Math.PI/2,L.position.y=o.water-.15,c.add(L),o.waterMesh=L,e.biome==="isla")for(let[W,b]of[[78,6283472],[92,2274760],[115,1735344]]){let y=new He(new as(W-12,W,48),new oi({color:b,transparent:!0,opacity:.45}));y.rotation.x=-Math.PI/2,y.position.y=o.water-.1,c.add(y)}}let te=[],G=(P,A,D,L=0,W=1,b=0)=>{let y=o.heightAt(A,D)+b,k=P.clone(),le=new dt().compose(new U(A,y,D),new xi().setFromEuler(new Ei(0,L,0)),new U(W,W,W));return k.applyMatrix4(le),te.push(k),y},K=(P,A,D,L,W,b=!0)=>{let y=o.heightAt(P,A);if(o.obstacles.push({t:"b",x:P,z:A,hw:D,hd:L,h:W,y0:y}),b&&W>.9)for(let[k,le]of[[D+.7,0],[-D-.7,0],[0,L+.7],[0,-L-.7]])o.covers.push({x:P+k,z:A+le,ox:P,oz:A})},ee=(P,A,D,L,W=!1)=>{let b=o.heightAt(P,A);if(o.obstacles.push({t:"c",x:P,z:A,r:D,h:L,y0:b}),W)for(let y=0;y<4;y++)o.covers.push({x:P+Math.cos(y*1.57)*(D+.7),z:A+Math.sin(y*1.57)*(D+.7),ox:P,oz:A})},re=(P,A,D=1)=>o.obstacles.some(L=>L.t==="c"?Math.hypot(L.x-P,L.z-A)<L.r+D:Math.abs(L.x-P)<L.hw+D&&Math.abs(L.z-A)<L.hd+D),_e=(P,A,D=0)=>h.some(L=>Math.hypot(L.x-P,L.z-A)<L.r+D);o.blocked=re,o.freeSpot=(P,A,D,L=1)=>{for(let W=0;W<40;W++){let b=P+(i()*2-1)*D,y=A+(i()*2-1)*D;if(Math.abs(b)<Lt-6&&Math.abs(y)<Lt-6&&!re(b,y,L)&&!o.isDeep(b,y))return new U(b,o.heightAt(b,y),y)}return new U(P,o.heightAt(P,A),A)};let Re=l?r==="murallas"||r==="carnaval"?[15253568,4235456,14708816,15786176,8437872]:r==="metrocable"?[10506288,11558976,12619888,10111536]:[9079432,10131088,8026752,11577496,6975608]:[],et=[];if(l){let P=r==="monserrate"?1.8:r==="metrocable"?.5:1;for(let L=-84;L<=84;L+=28)for(let W=-84;W<=84;W+=28){if(Math.hypot(L-o.spawn.x,W-o.spawn.z)<20||o.outposts.some(y=>Math.hypot(y.x-L,y.z-W)<16)||Math.hypot(L-o.extract.x,W-o.extract.z)<14||i()<.12)continue;let b=1+Math.floor(i()*3);for(let y=0;y<b;y++){let k=7+i()*8,le=7+i()*8,se=(4+i()*(r==="monserrate"?26:14))*P,fe=L+(i()-.5)*(20-k),pe=W+(i()-.5)*(20-le);if(re(fe,pe,Math.max(k,le)/2+1))continue;let ne=Re[Math.floor(i()*Re.length)];G(An(k,le,se,ne,8010282,{flat:se>7||i()<.5,lit:e.time==="noche",balcony:r==="murallas"&&i()<.6}),fe,pe,0),K(fe,pe,k/2,le/2,se)}}let A=[];for(let L=-98;L<=98;L+=28)A.push(R(V(200,.05,6),3026480,0,0,L+14)),A.push(R(V(6,.05,200),3026480,L+14,0,0));let D=new He(Oe(A),Tt);D.position.y=2.06,c.add(D),et.push(D);for(let L=0;L<18;L++){let W=o.freeSpot((i()-.5)*170,(i()-.5)*170,2,3);if(_e(W.x,W.z,-6))continue;let b=i()<.5?0:Math.PI/2;G(nc([11542560,2117792,14737632,2105376,14729248][L%5]),W.x,W.z,b),b?K(W.x,W.z,2.1,1.1,2.2):K(W.x,W.z,1.1,2.1,2.2)}if(e.time==="noche"||e.time==="atardecer")for(let L=0;L<26;L++){let W=-84+L%7*28+4,b=-84+Math.floor(L/7)*28*1.6+4;G(Oe([R($e(.08,.1,5),3355443,0,2.5,0),R(Ot(.3,0),16769184,0,5.1,0)]),W,b)}}let Z=P=>P(),ge=(P,A,D,L=1,W=null)=>{let b=P.clone();b.applyMatrix4(new dt().makeScale(L,L,L)),b.translate(A,W??0,D),te.push(b)};switch(r){case"campamento":Z(()=>{for(let P=0;P<6;P++){let A=P/6*Math.PI*2,D=Math.cos(A)*9,L=80+Math.sin(A)*7;G(mu(),D,L,A),K(D,L,1.6,1.6,2)}G(Oe([R($e(.6,.8,.3),3355443,0,.15,0),R($t(.4,.9),16742944,0,.6,0)]),0,78)});break;case"finca_quemada":Z(()=>{u(-12,0,6);let D=[];for(let[L,W]of[[-4,-3],[4,-3],[-4,3],[4,3]])D.push(R(V(.4,3.5,.4),1709586,L,1.75,W));D.push(R(V(8.4,.4,.4),1709586,0,3.4,-3)),D.push(R(V(.4,.4,6.4),1709586,-4,3.4,0)),D.push(R(V(8,.2,6),2761760,0,.1,0)),D.push(R(V(3,1.2,.3),3814448,2,.6,3)),G(Oe(D),-12,0),K(-10,3,1.5,.3,1.2)});break;case"aldea":Z(()=>{for(let P=0;P<7;P++){let A=P/7*Math.PI*2,D=-20+Math.cos(A)*16,L=-15+Math.sin(A)*16;G(fp(3.2,3,10521184,12626032),D,L,-A-Math.PI/2),ee(D,L,3.2,5,!0)}});break;case"rio_amazonas":case"rio_frontera":Z(()=>{for(let P=0;P<6;P++){let A=-70+P*28,D=d(A),L=gp(P%2?8018490:3824250),W=new He(L,Tt);W.position.set(A,-.1,D+(i()-.5)*6),W.rotation.y=Math.PI/2+i()*.4,c.add(W)}if(r==="rio_frontera"){let P=[R(V(5,.6,34),9079424,0,3,0)];for(let A of[-12,0,12])P.push(R(V(1,4,1),8026736,0,1,A));P.push(R(V(.2,1,34),12632240,-2.4,3.8,0),R(V(.2,1,34),12632240,2.4,3.8,0)),ge(Oe(P),20,d(20),1,0)}});break;case"cerros_mavecure":case"tuparro":Z(()=>{let P=r==="tuparro"?6:3;for(let A=0;A<P;A++){let D=(A-(P-1)/2)*(r==="tuparro"?30:55)+(i()-.5)*10,L=r==="tuparro"?-40+i()*40:-150-i()*20,W=r==="tuparro"?6+i()*5:40+A*15;ge(Oe([R(Ot(1,2),3814964,0,0,0,0,0,0,1,1.4,1)]),D,L,W,o.heightAt(Math.max(-95,Math.min(95,D)),Math.max(-95,Math.min(95,L)))-1),r==="tuparro"&&ee(D,L,W*.95,W*1.3,!0)}});break;case"volcan":case"nevado":case"sierra_nevada":Z(()=>{let P=r!=="volcan";if(ge(Oe([R($t(1,1,12),5918792,0,.5,0),R($t(.42,.42,12),P?15791352:4867136,0,.79,0)]),-60,-260,180),r==="volcan"){let A=new He(Ot(1,1),new Jt({color:9079434,transparent:!0,opacity:.5}));A.position.set(-60,190,-260),A.scale.set(30,18,30),c.add(A),o.updaters.push((D,L)=>{A.scale.y=18+Math.sin(L*.3)*3})}if(r==="sierra_nevada")for(let A=0;A<5;A++){let D=-30+A*6,L=-40-A*5;G(Oe([R($e(5-A*.5,5.2-A*.5,.8,14),8026730,0,.4,0)]),D,L)}});break;case"ciudad_blanca":Z(()=>{for(let P=0;P<10;P++){let A=-40+P%5*20,D=-30+Math.floor(P/5)*26;re(A,D,6)||(G(An(10,8,6,16052970,10504752,{balcony:!0}),A,D),K(A,D,5,4,6))}G(Oe([R(V(8,10,12),16052970,0,5,0),R(V(4,18,4),16052970,0,9,-6),R($t(2.8,4,4),10504752,0,20,-6,0,Math.PI/4)]),-10,-10),K(-10,-10,4,6,10),K(-10,-16,2,2,18)});break;case"bodegas":Z(()=>{for(let P=0;P<5;P++){let A=-60+P*30,D=-50+P%2*30;re(A,D,8)||(G(An(16,12,7,8026736,6974058,{flat:!0,lit:!0}),A,D),K(A,D,8,6,7))}});break;case"escuela_palafito":Z(()=>{for(let P=0;P<8;P++){let A=-50+P*14,D=d(-50+P*14)+(P%2?12:-12);G(tc(7,6,[3836608,14721072,4235360,12599360][P%4]),A,D),K(A,D,3.5,3,6)}G(tc(10,8,15790320,6974058),0,-26),K(0,-26,5,4,6)});break;case"tatacoa":break;case"antenas":Z(()=>{});break;case"cocora":break;case"viaducto":case"puente_frontera":Z(()=>{let P=[R(V(200,1.2,10),10132120,0,18,0)];for(let A of[-40,40]){P.push(R(V(2,44,2),13684944,A,22,-5.5),R(V(2,44,2),13684944,A,22,5.5));for(let D=0;D<8;D++)P.push(R(V(.12,26,.12),14737632,A+(D-3.5)*5,30,0,0,0,(D-3.5)*.18))}ge(Oe(P),0,-40,1,0);for(let A of[-40,40])K(A,-40,1.5,6.5,40)});break;case"metrocable":Z(()=>{for(let D=0;D<70;D++){let L=-95+i()*190,W=-150-i()*40;ge(An(4+i()*3,4,3+i()*3,[10506288,11558976,12619888,3832512,14729280][D%5],6961706,{flat:!0,lit:!0}),L,W,1,10+(W+150)*-.9+i()*4)}let P=new He(Oe([R(V(.08,.08,260),1118481,0,0,0)]),Tt);P.position.set(30,30,-60),P.rotation.x=-.18,c.add(P);let A=[];for(let D=0;D<6;D++){let L=new He(Oe([R(V(2,2,2),14737632,0,-1.4,0),R(V(2.05,.8,1.6),2241348,0,-1.1,0),R(V(.1,1.2,.1),1118481,0,-.2,0)]),Tt);c.add(L),A.push(L)}o.updaters.push((D,L)=>A.forEach((W,b)=>{let y=(L*.02+b/6)%1*2-1;W.position.set(30,30+Math.sin(.18)*y*130,-60-Math.cos(.18)*y*130)}))});break;case"hacienda":Z(()=>{G(An(16,10,5,15788248,10504752,{balcony:!0}),-20,-30),K(-20,-30,8,5,5);let P=[];for(let A=0;A<20;A++)P.push(R(V(.15,1.3,.15),5914672,A*2,.65,0));P.push(R(V(40,.1,.1),5914672,19,1.1,0),R(V(40,.1,.1),5914672,19,.6,0)),G(Oe(P),5,-50)});break;case"cano_cristales":break;case"pozos":Z(()=>{for(let P=0;P<4;P++){let A=-60+P*38,D=-60+P%2*30;if(re(A,D,4))continue;let L=new He(Oe([R(V(1,4,1),4210752,0,2,0),R(V(3,.6,2),4210752,0,.3,1.5)]),Tt),W=o.heightAt(A,D);L.position.set(A,W,D),c.add(L);let b=new He(Oe([R(V(.5,.5,6),13672480,0,0,0),R(V(1.2,1.4,.6),13672480,0,-.5,-3)]),Tt);b.position.set(A,W+4.2,D),c.add(b),o.updaters.push((y,k)=>{b.rotation.x=Math.sin(k*1.2+P)*.3}),K(A,D,1.5,2,4)}});break;case"murallas":Z(()=>{let P=[];P.push(R(V(200,7,5),11049080,0,3.5,0));for(let A=-4;A<=4;A++)P.push(R(V(6,9,6),10127978,A*22,4.5,0));ge(Oe(P),0,-96,1,o.heightAt(0,-95)),o.obstacles.push({t:"b",x:0,z:-96,hw:100,hd:2.5,h:7,y0:o.heightAt(0,-95)})});break;case"carnaval":Z(()=>{let P=[],A=[14688288,14729248,2138176,2113760,14688448,16744480];for(let L=-84;L<=84;L+=28)for(let W=0;W<40;W++)P.push(R($t(.35,.6,3),A[W%6],-90+W*4.6,0,L+14,Math.PI,0,0));let D=new He(Oe(P),lp);D.position.y=9,c.add(D)});break;case"acordeones":Z(()=>{G(Oe([R(V(14,1.2,8),6965802,0,.6,0),R(V(14,6,.3),2763306,0,4,-3.8),R(V(.3,7,.3),3355443,-6.8,3.5,3.8),R(V(.3,7,.3),3355443,6.8,3.5,3.8),R(V(14,.4,8),14729248,0,7,0)]),20,0),K(20,0,7,4,1.2)});break;case"molinos":Z(()=>{for(let P=0;P<7;P++){let A=-150+P*50,D=-150+P%2*20,L=new He(Oe([R($e(.8,1.4,40,8),15790320,0,20,0),R(V(2,2,4),15790320,0,40,0)]),Tt);L.position.set(A,0,D),c.add(L);let W=new He(Oe([0,1,2].map(b=>R(V(1.2,18,.2),16316664,Math.sin(b*2.094)*9,Math.cos(b*2.094)*9,0,0,0,-b*2.094))),Tt);W.position.set(A,40,D-2.2),c.add(W),o.updaters.push(b=>{W.rotation.z+=b*.9})}});break;case"mar_siete_colores":Z(()=>{let P=new He(Oe([R(V(5,2,16),16316664,0,1,0),R(V(4,1.6,7),15790320,0,2.8,1),R(V(4.1,.6,7.1),2241348,0,2.9,1),R($t(2.5,4,4),16316664,0,1,-9.5,-Math.PI/2,Math.PI/4,0,1,1,.6)]),Tt);P.position.set(78,-.3,-20),P.rotation.y=.4,c.add(P),o.updaters.push((A,D)=>{P.position.y=-.3+Math.sin(D)*.15})});break;case"chicamocha":break;case"puente_boyaca":Z(()=>{let P=[R(V(4,.6,12),9077880,0,1.6,0)];for(let A=-2;A<=2;A++)P.push(R(V(.3,.8,.3),9077880,1.9,2.3,A*2.5),R(V(.3,.8,.3),9077880,-1.9,2.3,A*2.5));G(Oe(P),0,d(0)),G(Oe([R(V(3,4,3),14209216,0,2,0),R($e(.5,.6,8),14209216,0,8,0),R(Ot(.9,0),12623920,0,12.6,0)]),14,d(14)-14),K(14,d(14)-14,1.5,1.5,12)});break;case"guatavita":break;case"monserrate":Z(()=>{ge(Oe([R($t(1,1,10),3824186,0,.5,0)]),10,-240,150),ge(Oe([R(V(6,4,10),16053492,0,2,0),R(V(3,8,3),16053492,0,4,-4)]),10,-240,1,150)});break;case"trocha":Z(()=>{let P=[];for(let D=-90;D<90;D+=4){let L=Math.sin(D/30)*25;P.push(R(V(5,.05,4.2),6967344,L,0,D))}let A=new He(Oe(P),Tt);c.add(A),A.geometry.attributes.position&&(()=>{let D=A.geometry.attributes.position;for(let L=0;L<D.count;L++)D.setY(L,o.heightAt(D.getX(L),D.getZ(L))+.06);D.needsUpdate=!0})(),G(gu(3820074),25*Math.sin(-20/30),-20,0),K(25*Math.sin(-20/30),-20,1.3,4,3),G(nc(3820074),25*Math.sin(-35/30),-35,0),K(25*Math.sin(-35/30),-35,1.1,2.1,2.2)});break;case"sabana":break;case"base_militar":Z(()=>{let P=v.x,A=v.z,D=17;for(let L=0;L<Math.PI*2;L+=.32){if(Math.abs(Math.sin(L))>.92)continue;let W=P+Math.cos(L)*D,b=A+Math.sin(L)*D;G(ic(),W,b,-L+Math.PI/2),ee(W,b,1.2,1.1,!0)}for(let[L,W]of[[-D+2,-D+4],[D-2,D-4]]){let b=[R(V(.3,6,.3),5914672,-1.2,3,-1.2),R(V(.3,6,.3),5914672,1.2,3,-1.2),R(V(.3,6,.3),5914672,-1.2,3,1.2),R(V(.3,6,.3),5914672,1.2,3,1.2),R(V(3,.3,3),6967344,0,6,0),R(V(3,1.2,.2),9079386,0,6.8,1.4),R(V(3,1.2,.2),9079386,0,6.8,-1.4),R($t(2.4,1.2,4),4868666,0,8,0,0,Math.PI/4,0)];G(Oe(b),P+L,A+W),K(P+L,A+W,1.4,1.4,6)}for(let L of[-7,7])G(An(9,5,3,6974034,4872762,{flat:!0}),P+L,A+4),K(P+L,A+4,4.5,2.5,3);if(G(Oe([R(V(.15,8,.15),11184810,0,4,0),R(V(1.2,.8,.02),15781920,.6,7.4,0),R(V(1.2,.4,.02),2117824,.6,6.8,0),R(V(1.2,.4,.02),13639712,.6,6.4,0)]),P,A-6),e.antenas)for(let L of[-5,5])G(Oe([R(V(1,16,1),11579568,0,8,0),R(V(.2,3,.2),13639712,0,17.5,0),R($e(1.2,1.2,.2,10),13684944,.8,12,0,0,0,Math.PI/2)]),P+L,A-12),K(P+L,A-12,.7,.7,16)});break;case"pueblo":Z(()=>{let P=e.biome==="pacifico",A=[3836608,14721072,4235360,12599360,15786176,9067200];for(let D=0;D<16;D++){let L=D/16*Math.PI*2+i()*.2,W=14+D%3*7,b=Math.cos(L)*W,y=-18+Math.sin(L)*W;re(b,y,4)||e.obj.type==="defender"&&Math.hypot(b-o.defend.x,y-o.defend.z)<13||(P?(G(tc(6,5,A[D%6]),b,y,-L),K(b,y,3,3,6)):(G(An(6,5,3.2,A[D%6],9058858,{}),b,y,0),K(b,y,3,2.5,3.2)))}if(G(Oe([R(V(7,6,11),15921384,0,3,0),R(V(3,13,3),15921384,0,6.5,-6),R($t(2.2,3,4),8010282,0,14.5,-6,0,Math.PI/4),R(V(.2,1.4,.2),2236962,0,16.6,-6),R(V(.9,.2,.2),2236962,0,16.6,-6),R(V(1.6,2.6,.1),5913120,0,1.3,5.52)]),0,-18),K(0,-18,3.5,5.5,6),K(0,-24,1.5,1.5,13),e.obj.type==="defender"){G(An(9,7,4,4020797,2763306,{flat:!0}),0,-2),K(0,-2,4.5,3.5,4);for(let D of[-6,6])G(ic(),D,4,0),K(D,4,1.8,.4,1.1)}});break}let Le={FuerzaNacional:3820090,Halcones:4868682,CartelDelNorte:6969920,FrenteAmazonico:3820074}[e.e[0]]||4868666;for(let P of o.outposts){let A=3+Math.floor(i()*3);for(let D=0;D<A;D++){let L=i()*Math.PI*2,W=4+i()*6,b=P.x+Math.cos(L)*W,y=P.z+Math.sin(L)*W;if(re(b,y,1.8))continue;let k=i();k<.35?(G(ic(),b,y,L+Math.PI/2),K(b,y,1.8,1.8,1.1)):k<.6?(G(pp(),b,y,L),K(b+.6,y,1.4,1,2.2)):k<.8&&!l?(G(mu(Le),b,y,L),K(b,y,1.5,1.5,2.1)):(G(mp([3824186,9054762,2771594][D%3]),b,y),ee(b,y,.4,1))}if(!l&&i()<.6){let D=P.x+8,L=P.z-4;re(D,L,3)||(G(nc(Le),D,L,i()*3),K(D,L,1.8,1.8,2.2))}}let Ve=a.treeKinds,Se=Math.round(a.trees*(t>=1?1:.6)),ze={};for(let P=0;P<Se;P++){let A=Ve[Math.floor(i()*Ve.length)];r==="cocora"&&i()<.5&&(A="palma_cera");let D=(i()*2-1)*(Lt+18),L=(i()*2-1)*(Lt+18),W=Math.abs(D)<Lt-2&&Math.abs(L)<Lt-2;if(W&&(_e(D,L,2)||re(D,L,1.5)))continue;let b=o.heightAt(Math.max(-Lt,Math.min(Lt,D)),Math.max(-Lt,Math.min(Lt,L)));if(o.water>-100&&b<o.water+.3||l&&W&&Math.abs((D+98)%28-14)>4&&Math.abs((L+98)%28-14)>4)continue;let y=.7+i()*.6;(ze[A]||(ze[A]=[])).push({x:D,z:L,y:b,s:y,ry:i()*Math.PI*2});let k=hp[A]*y;W&&k>0&&ee(D,L,k,up[A]*y,k>.5)}let Mt=[];for(let P=0;P<(e.biome==="desierto"||e.biome==="paramo"||e.biome==="andes"?60:25);P++){let A=(i()*2-1)*(Lt-5),D=(i()*2-1)*(Lt-5);if(_e(A,D,3)||re(A,D,2)||o.isDeep(A,D))continue;let L=.8+i()*1.8;Mt.push({x:A,z:D,y:o.heightAt(A,D)-.2,s:L,ry:i()*6}),ee(A,D,L*1,L*1.4,L>1.4)}ze.__rock=Mt;let Ge=new Ht;for(let[P,A]of Object.entries(ze)){if(!A.length)continue;let D=P==="__rock"?dp(1):cp(P),L=new Oa(D,Tt,A.length);A.forEach((W,b)=>{Ge.position.set(W.x,W.y,W.z),Ge.rotation.set(0,W.ry,0),Ge.scale.setScalar(W.s),Ge.updateMatrix(),L.setMatrixAt(b,Ge.matrix)}),L.castShadow=t>=1,L.receiveShadow=!1,c.add(L)}if(!l&&e.biome!=="isla"&&e.biome!=="caribe"){let P=[],A=e.biome==="paramo"?5922896:e.biome==="desierto"?11569754:e.biome==="llanos"?6978122:3033642,D=e.biome==="llanos"?10:22;for(let L=0;L<D;L++){let W=L/D*Math.PI*2+i()*.2,b=260+i()*60,y=(e.biome==="llanos"?20:60)+i()*(m*5+30),k=70+i()*50;e.biome==="desierto"||e.biome==="llanos"?P.push(R(Ot(1,1),A,Math.cos(W)*b,-5,Math.sin(W)*b,0,i()*3,0,k,y*.7,k*.8)):(P.push(R($t(k,y,9),A,Math.cos(W)*b,y/2-5,Math.sin(W)*b,0,i()*3,0)),P.push(R($t(k*.6,y*.75,8),new Ie(A).multiplyScalar(.85).getHex(),Math.cos(W+.12)*(b+30),y*.37-5,Math.sin(W+.12)*(b+30))))}c.add(new He(Oe(P),Tt))}if(te.length){let P=new He(Oe(te),Tt);P.castShadow=t>=1,P.receiveShadow=!0,c.add(P)}let Ke=e.obj;o.sites.type=Ke.type;let ut=[...o.outposts].sort((P,A)=>P.z-A.z),oe=P=>ut[P%ut.length];if(Ke.type==="recuperar"){o.sites.intel=[];for(let P=0;P<Ke.n;P++){let A=oe(P),D=o.freeSpot(A.x,A.z,6,1),L=new He(Oe([R(V(.9,.8,.6),5914672,0,.4,0),R(V(.5,.05,.35),15781952,0,.83,0)]),Tt);L.position.copy(D),c.add(L),o.sites.intel.push({pos:D,mesh:L,done:!1})}}if(Ke.type==="sabotaje"){o.sites.targets=[];for(let P=0;P<Ke.n;P++){let A=oe(P),D=o.freeSpot(A.x,A.z,5,3),L;e.landmark==="antenas"?L=Oe([R(V(1.4,18,1.4),11579568,0,9,0),R(V(.2,4,.2),13639712,0,19.5,0),R(V(2,2,2),3815994,1.8,1,0)]):e.landmark==="cerros_mavecure"?L=Oe([R(V(4,1.2,7),6974042,0,.6,0),R(V(3,3,3),9071152,0,2.4,1),R($e(.3,.3,4),3355443,0,3,-2,.8,0,0)]):e.landmark==="pozos"?L=Oe([R($e(.5,.5,6),5921370,0,.6,0,0,0,Math.PI/2),R($e(.6,.6,1.4,10),13639712,0,1.4,0),R($e(.9,.9,.1,10),13639712,0,2.2,0)]):e.mines?L=Oe([R($e(.35,.42,.16,10),4872762,0,.06,0),R(V(.12,.08,.12),2236962,0,.17,0),R(V(.06,1.1,.06),6967344,.9,.55,.6),R(V(.6,.45,.03),13639712,.9,1,.62),R(V(.5,.06,.04),15790320,.9,1,.64)]):L=gu(5921354);let W=new He(L,Tt);W.position.copy(D),W.rotation.y=i()*Math.PI,c.add(W),e.mines||K(D.x,D.z,1.6,1.6,2.5),o.sites.targets.push({pos:D,mesh:W,done:!1,armed:!1,timer:0})}}if(Ke.type==="rescatar"){o.sites.hostages=[];for(let P=0;P<Ke.n;P++){let A=oe(P),D=o.freeSpot(A.x,A.z,4,1);o.sites.hostages.push(D)}}Ke.type==="defender"&&(o.sites.defend=o.defend.clone().setY(o.heightAt(o.defend.x,o.defend.z))),o.extract.y=o.heightAt(o.extract.x,o.extract.z),o.spawn.y=o.heightAt(o.spawn.x,o.spawn.z);let xe=(P,A,D)=>{let L=new He(new as(D-.4,D,32),new oi({color:A,transparent:!0,opacity:.7,side:_i,depthWrite:!1}));L.rotation.x=-Math.PI/2,L.position.set(P.x,P.y+.25,P.z),c.add(L);let W=new He(new zi(D*.15,D*.15,60,8,1,!0),new oi({color:A,transparent:!0,opacity:.18,depthWrite:!1}));return W.position.set(P.x,P.y+30,P.z),c.add(W),{ring:L,beam:W}};o.extractMarker=xe(o.extract,4259712,5),o.extractMarker.ring.visible=o.extractMarker.beam.visible=!1,o.sites.defend&&(o.defendMarker=xe(o.sites.defend,4235519,14));let ue=Rp[e.time]||Rp.dia,Pe=new Ie(a.sky),ye=new Ie(a.fog);ue.tint&&(Pe.lerp(new Ie(ue.tint),e.time==="noche"?.88:.45),ye.lerp(new Ie(ue.tint),e.time==="noche"?.85:.4)),(e.weather==="lluvia"||e.weather==="tormenta")&&(Pe.lerp(new Ie(6975608),.45),ye.lerp(new Ie(6975608),.45));let Ye=a.fogDensity;e.weather==="niebla"&&(Ye*=2),e.weather==="lluvia"&&(Ye*=1.3),e.weather==="tormenta"&&(Ye*=1.6),e.time==="noche"&&(Ye*=1.3),s.background=Pe,s.fog=new La(ye,Ye),o.fogDensity=Ye;let Ne=new vn(700,16,10),it=new Float32Array(Ne.attributes.position.count*3),ot=Pe.clone().multiplyScalar(e.time==="noche"?.6:.85),xt=ye.clone();for(let P=0;P<Ne.attributes.position.count;P++){let A=Math.max(0,Ne.attributes.position.getY(P)/700),D=xt.clone().lerp(ot,Math.pow(A,.6));it[P*3]=D.r,it[P*3+1]=D.g,it[P*3+2]=D.b}Ne.setAttribute("color",new Nt(it,3));let O=new He(Ne,new oi({vertexColors:!0,side:ei,fog:!1,depthWrite:!1}));if(c.add(O),o.sky=O,e.time==="noche"){let P=new Float32Array(900);for(let L=0;L<300;L++){let W=i()*Math.PI*2,b=i()*1.2+.2;P[L*3]=Math.cos(W)*Math.cos(b)*650,P[L*3+1]=Math.sin(b)*650,P[L*3+2]=Math.sin(W)*Math.cos(b)*650}let A=new wt;A.setAttribute("position",new Nt(P,3));let D=new Ba(A,new Xs({color:16777215,size:2,sizeAttenuation:!1,fog:!1}));c.add(D),o.stars=D}let Dt=new bn(ue.hemiTop,ue.hemiBot,ue.hemiI);c.add(Dt);let Ze=new Mn(ue.sun,e.weather==="claro"?ue.sunI:ue.sunI*.6);if(Ze.position.set(60,140*ue.elev+20,40),c.add(Ze),c.add(Ze.target),t>=1){Ze.castShadow=!0,Ze.shadow.mapSize.set(2048,2048);let P=Ze.shadow.camera;P.left=P.bottom=-45,P.right=P.top=45,P.near=1,P.far=400,Ze.shadow.bias=-8e-4}if(o.lights={hemi:Dt,sun:Ze,baseSun:Ze.intensity,baseHemi:Dt.intensity},o.sunOffset=Ze.position.clone(),e.weather==="lluvia"||e.weather==="tormenta"){let P=t>=1?2200:1200,A=new Float32Array(P*6);for(let W=0;W<P;W++){let b=(i()-.5)*60,y=i()*30,k=(i()-.5)*60;A.set([b,y,k,b+.05,y-.9,k],W*6)}let D=new wt;D.setAttribute("position",new Nt(A,3));let L=new Nn(D,new Ri({color:11189196,transparent:!0,opacity:.45}));L.frustumCulled=!1,c.add(L),o.rain=L}return o}function gc(s,e,t,i){let n=i,a=null;for(let o of s.obstacles){let c,h;if(o.t==="c"){let m=e.x-o.x,g=e.z-o.z,v=t.x*t.x+t.z*t.z;if(v<1e-8)continue;let E=2*(m*t.x+g*t.z),M=m*m+g*g-o.r*o.r,C=E*E-4*v*M;if(C<0)continue;let T=Math.sqrt(C);c=(-E-T)/(2*v),h=(-E+T)/(2*v)}else{let m=-1/0,g=1/0;for(let[v,E,M,C]of[[e.x,t.x,o.x-o.hw,o.x+o.hw],[e.z,t.z,o.z-o.hd,o.z+o.hd]]){if(Math.abs(E)<1e-8){if(v<M||v>C){m=1/0;break}continue}let T=(M-v)/E,x=(C-v)/E;T>x&&([T,x]=[x,T]),m=Math.max(m,T),g=Math.min(g,x)}if(m>g)continue;c=m,h=g}if(h<0||c>n)continue;let u=Math.max(0,c),d=o.y0-.5,p=o.y0+o.h,f=e.y+t.y*u,_=e.y+t.y*Math.min(h,n);if(f>=d&&f<=p)u<n&&(n=u,a=o);else if(f>p&&_<p||f<d&&_>d){let m=f>p?p:d,g=t.y!==0?(m-e.y)/t.y:u;g>=0&&g<n&&(n=g,a=o)}}let r=1.2,l=!0;for(let o=.5;o<n;o+=r){let c=e.x+t.x*o,h=e.y+t.y*o,u=e.z+t.z*o;if(Math.abs(c)>140||Math.abs(u)>140)break;let d=s.heightAt(c,u);if(h<d){let p=o-r,f=o;for(let _=0;_<6;_++){let m=(p+f)/2;e.y+t.y*m<s.heightAt(e.x+t.x*m,e.z+t.z*m)?f=m:p=m}f<n&&(n=f,a="terrain");break}}return{dist:n,hit:a}}function ca(s,e,t){let i=t.x-e.x,n=t.y-e.y,a=t.z-e.z,r=Math.hypot(i,n,a);if(r<.01)return!0;let l={x:i/r,y:n/r,z:a/r};return gc(s,e,l,r-.3).hit===null}function xc(s,e,t){for(let n of s.obstacles)if(!(e.y>n.y0+n.h-.3))if(n.t==="c"){let a=e.x-n.x,r=e.z-n.z,l=Math.hypot(a,r),o=n.r+t;l<o&&l>1e-4&&(e.x=n.x+a/l*o,e.z=n.z+r/l*o)}else{let a=Math.max(n.x-n.hw,Math.min(e.x,n.x+n.hw)),r=Math.max(n.z-n.hd,Math.min(e.z,n.z+n.hd)),l=e.x-a,o=e.z-r,c=Math.hypot(l,o);if(c<t)if(c>1e-4)e.x=a+l/c*t,e.z=r+o/c*t;else{let h=n.hw-Math.abs(e.x-n.x),u=n.hd-Math.abs(e.z-n.z);h<u?e.x=n.x+Math.sign(e.x-n.x||1)*(n.hw+t):e.z=n.z+Math.sign(e.z-n.z||1)*(n.hd+t)}}let i=Lt-3;e.x=Math.max(-i,Math.min(i,e.x)),e.z=Math.max(-i,Math.min(i,e.z))}var mt=(s=0,e=0,t=0)=>new U(s,e,t),qi=mt(),yc=mt(),J_=mt(),Tr=(s,e=mt())=>e.set(-Math.sin(s),0,-Math.cos(s)),nt=(s,e)=>s+Math.random()*(e-s),ha=(s,e,t)=>Math.max(e,Math.min(t,s)),vc=(s,e)=>{let t=s-e;for(;t>Math.PI;)t-=Math.PI*2;for(;t<-Math.PI;)t+=Math.PI*2;return t},_c=s=>Vn.find(e=>e.id===s)?.look;function Mu(s,e){let t=document.createElement("canvas");t.width=64,t.height=64;let i=t.getContext("2d");i.font="bold 52px sans-serif",i.textAlign="center",i.lineWidth=6,i.strokeStyle="#000",i.strokeText(s,32,50),i.fillStyle=e,i.fillText(s,32,50);let n=new Ua(new Ws({map:new ka(t),depthTest:!1,transparent:!0}));return n.scale.set(.7,.7,.7),n.renderOrder=10,n}var un=class{constructor(e,t){this.g=e,this.kind=t.kind,this.faction=t.faction,this.team=t.team,this.type=t.type||"fusilero";let i=hu[this.type]||hu.fusilero;this.T=i,this.boss=!!t.boss,this.name=t.name||i.name,this.maxHp=t.hp||i.hp,this.hp=this.maxHp,this.alive=!0,this.pos=t.pos.clone(),this.home=t.pos.clone(),this.yaw=nt(0,Math.PI*2),this.state=t.state||(this.kind==="enemy"?"patrol":this.kind==="ally"?"follow":this.kind==="hostage"?"captive":"wander"),this.goal=null,this.target=null,this.lastSeen=null,this.lastSeenT=-99,this.suspicion=0,this.fireCd=nt(.5,1.5),this.burst=0,this.decideT=0,this.perceiveT=nt(0,.25),this.stuckT=0,this.lastPos=this.pos.clone(),this.weapon=t.weapon||(this.kind==="enemy"||this.kind==="ally"||this.kind==="neutral"?this.type==="fusilero"&&(Qf[this.faction]||cn[this.faction]?.weapon)||i.weapon:null),this.speedNow=0,this.crouch=!1,this.downT=0,this.surrendered=!1,this.spared=!1,this.triedSurrender=!1,this.fleeT=0,this.deadT=0,this.grenadeT=nt(12,25),this.aimPitch=0,this.moveSpeed=(i.speed||3)*(this.kind==="civil"?.6:1);let n=t.look;if(!n){let a=Tn[this.faction]?.color??6710886,r=[9263675,6963240,11895902,10118724,4860956,13212534][Math.floor(Math.random()*6)];if(cn[this.faction]){let l=cn[this.faction].look;n={...l,skin:r,hair:1118481,beard:this.faction==="Guerrilla"&&Math.random()<.4,longHair:this.faction==="Guerrilla"&&Math.random()<.25,vest:this.type==="ametrallador"?2763298:this.faction==="Policia"&&Math.random()<.5?void 0:l.vest,hat:this.faction==="Guerrilla"&&Math.random()<.5?"panoleta":l.hat,hatColor:this.faction==="Guerrilla"&&Math.random()<.5?8003359:l.hatColor,heavy:this.boss||this.type==="ametrallador"}}else if(this.kind==="civil"||this.kind==="hostage"){let l=[{top:13680800,pants:3816016,hat:"vueltiao",hatColor:15260864},{top:15790320,pants:5921370,hat:"aguadeno",hatColor:15260864},{top:3828400,pants:2763328,hat:"none"},{top:12599360,pants:3816016,hat:"none",longHair:!0},{top:14733376,pants:3820138,hat:"turbante",hatColor:13656112,longHair:!0},{top:14205066,pants:9071162,hat:"corona",hatColor:13647904,longHair:!0},{top:2767450,pants:2763306,hat:"gorra",hatColor:1710618,vest:2112106},{top:15921906,pants:4872826,hat:"none",extra:"cruz"},{top:4235376,pants:3816016,hat:"gorra",hatColor:13639712}];n={skin:r,hair:1118481,sleeves:!1,...l[Math.floor(Math.random()*l.length)]}}else{let l={FuerzaNacional:"casco",Halcones:"gorra",CartelDelNorte:Math.random()<.5?"gorra":"none",FrenteAmazonico:Math.random()<.5?"boina":"panoleta"},o=this.faction==="CartelDelNorte"?[14737632,2763306,8002074,3824288][Math.floor(Math.random()*4)]:a;n={skin:[9263675,6963240,11895902,10118724][Math.floor(Math.random()*4)],top:o,pants:this.faction==="CartelDelNorte"?2767450:new Ie(a).multiplyScalar(.7).getHex(),hat:l[this.faction]||"none",hatColor:new Ie(a).multiplyScalar(.6).getHex(),hair:1118481,beard:Math.random()<.3,camo:this.faction==="FuerzaNacional",vest:this.type==="ametrallador"?2763298:this.boss?1710618:void 0,heavy:this.boss||this.type==="ametrallador"}}}this.model=la(n),this.boss&&this.model.scale.setScalar(1.12),this.weapon&&ps(this.model,this.weapon),this.model.position.copy(this.pos),this.model.traverse(a=>{a.isMesh&&(a.castShadow=e.quality>=1)}),e.scene.add(this.model),this.icon=null}get eye(){return J_.set(this.pos.x,this.pos.y+(this.crouch||this.state==="captive"?1:1.55),this.pos.z)}setIcon(e){this.iconT!==e&&(this.iconT=e,this.icon&&(this.model.remove(this.icon),this.icon=null),e&&(this.icon=this.g.icons[e].clone(),this.icon.position.y=2.3,this.model.add(this.icon)))}hostileTo(e){return!e.alive||e.surrendered||this.team==="C"||e.team==="C"||this.team==="N"||e.team==="N"||e.isPlayer&&this.g.disguised?!1:this.team!==e.team}hurt(e,t,i=!1){if(!this.alive)return;let n=this.g;if(this.kind==="ally"){this.hp-=e,this.hp<=0&&(this.hp=0,this.downT=10,this.state="down",n.msg(`${this.name} est\xE1 herido. Se recupera en unos segundos.`));return}if(this.hp-=e,t&&t.team&&this.kind==="enemy"&&this.alertTo(t.pos,t),this.kind==="neutral"){t&&t.isPlayer&&this.team==="N"&&(this.team="E3",n.karma({hum:-4,honor:-3},"Atacar a un uniformado que no te atacaba")),t&&t.isPlayer&&(this.target=t,this.lastSeen=t.pos.clone(),this.lastSeenT=n.time,this.state="combat"),this.hp<=0&&this.die(t);return}if(this.kind==="civil"||this.kind==="hostage"){t&&t.isPlayer?(this.die(t),n.karma({hum:-8,fac:{Civiles:-10}},"Herir a un civil inocente"),n.stats.civHurt++):this.hp<=0&&this.die(t),!this.alive&&this.kind==="hostage"?(n.msg(`${this.name} ha muerto.`,3),n.checkObjectives()):(this.state="flee",this.fleeFrom=t?t.pos.clone():this.pos.clone(),this.fleeT=6);return}if(this.surrendered){t&&t.isPlayer&&(n.karma({hum:-7,honor:-3},"Ejecutar a alguien que se rindi\xF3"),n.stats.execs++),this.die(t,i);return}if(this.hp<=0){this.die(t,i);return}!this.boss&&!this.triedSurrender&&this.hp<this.maxHp*.3&&this.kind==="enemy"&&(this.triedSurrender=!0,Math.random()<.22&&this.surrender())}surrender(){this.surrendered=!0,this.state="surrender",this.target=null,this.setIcon("flag"),this.model.userData.weapon&&(this.model.userData.weapon.visible=!1),this.g.msg("Un enemigo se rinde. Ac\xE9rcate y pulsa USAR (E) para perdonarlo."),this.g.onNeutralized(this)}spare(){this.spared=!0,this.state="fleeing",this.fleeT=20,this.g.karma({hum:4,honor:1},"Perdonar a un enemigo rendido"),this.g.stats.spared++,this.setIcon(null)}die(e,t){if(!this.alive)return;this.alive=!1,this.state="dead",this.deadT=0,this.setIcon(null);let i=this.g;this.kind==="enemy"&&(e&&e.isPlayer&&(i.stats.kills++,t&&i.stats.heads++),this.surrendered||i.onNeutralized(this),Math.random()<.4*i.diff.res+(this.boss?1:0)&&i.spawnPickup(this.pos.clone(),Math.random()<.7?"ammo":Math.random()<.6?"med":"gren"),this.boss&&(i.bossDead=!0,i.msg(`${this.name} ha ca\xEDdo.`),i.checkObjectives()))}alertTo(e,t){!this.alive||this.surrendered||this.kind!=="enemy"||(this.lastSeen=e.clone(),this.lastSeenT=this.g.time,t&&this.hostileTo(t)&&(this.target=t),(this.state==="patrol"||this.state==="search"||this.state==="investigate")&&(this.state="combat"),this.suspicion=1)}update(e){let t=this.g,i=t.W;if(!this.alive){this.laser&&(this.laser.visible=!1),this.deadT+=e;let o=Math.min(1,this.deadT*3);this.model.rotation.x=-o*Math.PI/2*.98,this.model.position.y=this.pos.y+o*.15,this.deadT>25&&(this.model.visible=!1);return}let n=null,a=0,r="idle",l=null;switch(this.perceiveT-=e,this.perceiveT<=0&&(this.kind==="enemy"||this.kind==="ally"||this.kind==="neutral")&&this.state!=="surrender"&&this.state!=="fleeing"&&this.state!=="down"&&(this.perceiveT=.25,this.perceive()),this.state){case"patrol":{!this.goal||this.pos.distanceTo(this.goal)<1.5?(this.waitT=(this.waitT??nt(1,4))-e,this.waitT<=0&&(this.goal=i.freeSpot(this.home.x,this.home.z,12),this.waitT=nt(2,6))):(n=this.goal,a=this.moveSpeed*.45);break}case"investigate":case"search":{this.lastSeen&&this.pos.distanceTo(this.lastSeen)>2?(n=this.lastSeen,a=this.moveSpeed*.8):(this.searchT=(this.searchT??6)-e,this.searchT<=0?(this.state="patrol",this.searchT=6,this.home.copy(this.pos),this.setIcon(null)):this.yaw+=e*1.2);break}case"combat":{let o=this.target,c=o&&o.alive&&this.canSeeT>0;this.decideT-=e;let h=o?this.pos.distanceTo(o.pos):99;if(o&&(c||t.time-this.lastSeenT<1.5)){if(l=Math.atan2(-(o.pos.x-this.pos.x),-(o.pos.z-this.pos.z)),this.decideT<=0){this.decideT=nt(.8,2);let u=this.T.range;h>u*.85?(this.goal=o.pos.clone(),this.mode="approach"):Math.random()<.55&&this.type!=="francotirador"?(this.goal=this.findCover(o)||this.strafePoint(o),this.mode="cover"):this.type==="escopetero"||this.type==="sicario"?(this.goal=o.pos.clone(),this.mode="rush"):(this.goal=Math.random()<.5?this.strafePoint(o):null,this.mode="hold")}if(this.goal&&this.pos.distanceTo(this.goal)>1?(n=this.goal,a=this.moveSpeed*(this.mode==="approach"||this.mode==="rush"?.95:.75)):this.crouch=this.mode==="cover"||this.type==="francotirador",this.type==="francotirador"&&c){if(!this.laser){let d=new wt;d.setAttribute("position",new Nt(new Float32Array(6),3)),this.laser=new ns(d,new Ri({color:16719904,transparent:!0,opacity:.6})),this.laser.frustumCulled=!1,t.scene.add(this.laser)}let u=this.fireCd<1.3;if(this.laser.visible=u,u){let d=this.muzzlePos(),p=this.laser.geometry.attributes.position;p.setXYZ(0,d.x,d.y,d.z),p.setXYZ(1,o.pos.x,o.pos.y+1.3,o.pos.z),p.needsUpdate=!0}}else this.laser&&(this.laser.visible=!1);if(this.fireCd-=e,c&&this.fireCd<=0&&h<this.T.range*1.25){this.burst<=0&&(this.burst=this.T.burst+(this.boss?3:0)),this.shootAt(o,h),this.burst--;let u=Rt[this.weapon]||Rt.ak47;this.fireCd=this.burst>0?60/u.rpm*1.15:this.T.cd*nt(.8,1.4)*(this.boss?.7:1)}this.grenadeT-=e,!c&&this.kind==="enemy"&&this.grenadeT<=0&&h<28&&h>8&&(this.type==="fusilero"||this.boss)&&(this.grenadeT=nt(18,30),t.throwGrenade(this,o.pos.clone()))}else this.state=this.kind==="ally"?this.mode0||"follow":"search",this.searchT=8,this.target=null,this.crouch=!1,this.laser&&(this.laser.visible=!1),this.kind==="enemy"&&this.setIcon("q");break}case"advance":{if(!this.goal||this.pos.distanceTo(this.goal)<3||(this.advT=(this.advT||0)-e)<=0){this.advT=5;let o=null,c=1e9;for(let h of t.agents)if(h.kind==="enemy"&&h.alive&&!h.surrendered){let u=h.pos.distanceTo(this.pos);u<c&&(c=u,o=h)}this.goal=o?i.freeSpot(o.pos.x,o.pos.z,8):i.freeSpot(t.player.pos.x,t.player.pos.z,6)}n=this.goal,a=this.moveSpeed*.7;break}case"hold":{this.goal||(this.goal=i.freeSpot(this.home.x,this.home.z,9)),this.pos.distanceTo(this.goal)>1.2?(n=this.goal,a=this.moveSpeed*.8):this.crouch=!0;break}case"follow":{let o=t.player,c=this.pos.distanceTo(o.pos);c>7?(n=qi.copy(o.pos).addScaledVector(Tr(o.yaw+(this.slot||0),yc),-3.5).clone(),a=c>14?this.moveSpeed*1.15:this.moveSpeed*.8):c<2.5&&(n=qi.copy(this.pos).add(yc.copy(this.pos).sub(o.pos).setY(0).normalize().multiplyScalar(2)).clone(),a=1.5),c>45&&this.pos.copy(i.freeSpot(o.pos.x,o.pos.z,4));break}case"down":{this.downT-=e,r="kneel",this.downT<=0&&(this.hp=this.maxHp*.6,this.state=this.mode0||"follow");break}case"surrender":{r="surrender";break}case"fleeing":case"flee":{this.fleeT-=e;let o=this.fleeFrom||t.player.pos,c=qi.copy(this.pos).sub(o).setY(0);c.lengthSq()<.01&&c.set(1,0,0),c.normalize(),n=this.pos.clone().addScaledVector(c,6),a=this.moveSpeed*1.2,this.fleeT<=0&&(this.state==="fleeing"?(this.alive=!1,this.model.visible=!1):this.state="cower");break}case"cower":{r="cower",this.cowerT=(this.cowerT??8)-e,this.cowerT<=0&&(this.cowerT=8,this.state="wander");break}case"wander":{!this.goal||this.pos.distanceTo(this.goal)<1.2?(this.waitT=(this.waitT??2)-e,this.waitT<=0&&(this.goal=i.freeSpot(this.home.x,this.home.z,10),this.waitT=nt(3,8))):(n=this.goal,a=1.3);break}case"captive":{r="kneel";break}case"escort":{let o=t.player,c=this.pos.distanceTo(o.pos);c>3&&(n=o.pos,a=c>8?5.5:3.5),c>40&&this.pos.copy(i.freeSpot(o.pos.x,o.pos.z,3)),this.pos.distanceTo(i.extract)<5.5&&(this.state="saved",this.model.visible=!1,this.alive=!1,t.onHostageSaved(this));break}}if(n){let o=n.x-this.pos.x,c=n.z-this.pos.z,h=Math.hypot(o,c);if(h>.3){let u=a*(this.crouch?.5:1)*(i.water>-100&&this.pos.y<i.water-.3?.6:1),d=this.pos.x+o/h*u*e,p=this.pos.z+c/h*u*e;i.isDeep(d,p)?this.goal=null:(this.pos.x=d,this.pos.z=p),l===null&&(l=Math.atan2(-o,-c)),this.speedNow=u,a>.1&&r==="idle"&&(r=a>4?"run":"walk")}this.stuckT+=e,this.stuckT>1.2&&(this.pos.distanceTo(this.lastPos)<.4&&(this.goal=i.freeSpot(this.pos.x,this.pos.z,8),this.decideT=0),this.stuckT=0,this.lastPos.copy(this.pos))}else this.speedNow=0;this.state!=="captive"&&this.state!=="surrender"&&xc(i,this.pos,.38),this.pos.y=i.heightAt(this.pos.x,this.pos.z),l!==null&&(this.yaw+=vc(l,this.yaw)*Math.min(1,e*8)),this.crouch&&r==="idle"&&(r="crouch"),r==="idle"&&this.state==="combat"&&!n&&(r=this.crouch?"crouch":"aim"),this.model.position.copy(this.pos),this.model.rotation.y=this.yaw,Sr(this.model,e,this.speedNow,r,this.aimPitch)}perceive(){let e=this.g,t=e.W,i=[e.player,...e.agents.filter(h=>h!==this&&(h.kind==="enemy"||h.kind==="ally"||h.kind==="neutral"))],n=null,a=1e9,r=e.level.time==="noche"?.6:1,l=e.level.weather==="niebla"?.65:e.level.weather==="tormenta"?.75:1,o=(this.kind==="ally"?45:this.type==="francotirador"?110:60)*r*l,c=this.eye.clone();this.canSeeT=0;for(let h of i){if(!this.hostileTo(h))continue;let u=this.pos.distanceTo(h.pos),d=o*(h.isPlayer&&e.player.crouch?.6:1)*(h.isPlayer&&e.player.inBush?.7:1);if(this.state==="combat"&&(d*=1.4),u>d||Math.abs(vc(Math.atan2(-(h.pos.x-this.pos.x),-(h.pos.z-this.pos.z)),this.yaw))>1.1&&u>10&&this.state!=="combat"&&this.kind!=="ally")continue;let f=mt(h.pos.x,h.pos.y+(h.crouch?.9:1.4),h.pos.z);ca(t,c,f)&&u<a&&(a=u,n=h)}if(n){if(this.kind==="enemy"&&this.state!=="combat"){let h=n.isPlayer?(1.4-a/(o*1.1))*(e.player.crouch?.6:1.2)*(e.player.firing?3:1):2;if(this.suspicion+=Math.max(.15,h)*.25*2.2,this.setIcon("q"),this.suspicion<1){this.lastSeen=n.pos.clone(),this.state="investigate",this.searchT=6;return}e.agents.forEach(u=>{u!==this&&u.kind==="enemy"&&u.team===this.team&&u.pos.distanceTo(this.pos)<30&&u.alertTo(n.pos,n)})}this.target=n,this.lastSeen=n.pos.clone(),this.lastSeenT=e.time,this.canSeeT=1,this.state!=="combat"&&(this.state="combat",this.decideT=0,this.fireCd=Math.max(this.fireCd,nt(.6,1.3))),this.kind==="enemy"&&this.setIcon("ex")}else this.suspicion=Math.max(0,this.suspicion-.05),this.kind==="enemy"&&this.state==="patrol"&&this.setIcon(null)}findCover(e){let t=this.g.W,i=null,n=-1e9;for(let a of t.covers){let r=Math.hypot(a.x-this.pos.x,a.z-this.pos.z);if(r>16||r<1)continue;let l=a.ox-a.x,o=a.oz-a.z,c=e.pos.x-a.x,h=e.pos.z-a.z,u=(l*c+o*h)/(Math.hypot(l,o)*Math.hypot(c,h)+1e-6),d=Math.hypot(c,h);if(d<6||d>this.T.range)continue;let p=u*3-r*.15+Math.random()*.5;p>n&&(n=p,i=a)}return i&&n>1?mt(i.x,0,i.z):null}strafePoint(e){let t=qi.copy(e.pos).sub(this.pos).setY(0).normalize(),i=mt(-t.z,0,t.x).multiplyScalar(nt(-6,6));return this.g.W.freeSpot(this.pos.x+i.x,this.pos.z+i.z,1.5)}shootAt(e,t){let i=this.g,n=Rt[this.weapon]||Rt.ak47,a=this.kind!=="ally",r=a?i.diff.enemyAcc:.55;this.boss&&(r=Math.min(.95,r+.15));let l=r*.8*ha(1.15-t/(this.T.range*1.5),.15,1);e.isPlayer&&(i.player.crouch&&(l*=.75),i.player.moving&&(l*=i.player.sprinting?.6:.82),i.player.inWater&&(l*=.9)),this.speedNow>.5&&(l*=.7),this.type==="francotirador"&&(l=Math.min(.85,l*1.25));let o=n.pellets||1,c=this.muzzlePos(),h=!1;for(let p=0;p<Math.min(o,3);p++){let f=Math.random()<l,_=mt(e.pos.x,e.pos.y+(e.crouch?.8:1.2),e.pos.z);f||_.add(mt(nt(-1.5,1.5),nt(-.5,1.5),nt(-1.5,1.5))),i.tracer(c,_,a?16756832:10551184),f&&(h=!0)}let u=this.type==="francotirador";if(h){let p=n.damage*(o>1?2.2:1)*(a?i.diff.enemyDmg*.24:.9);u&&(p*=.75),e.isPlayer?i.damagePlayer(p,this.pos):e.hurt(p,this)}let d=this.pos.distanceTo(i.player.pos);hc(this.weapon,d),i.flash(c),u&&e.isPlayer&&t>25&&i.msg("\xA1Francotirador! Busca cobertura.",1.2)}muzzlePos(){let e=this.model.userData,t=mt(0,0,pu[this.weapon]||-.7);return e.weapon?(this.model.updateMatrixWorld(!0),e.weapon.localToWorld(t)):t.copy(this.pos).setY(this.pos.y+1.4),t}},bc=class{constructor(e,t,i,n){this.renderer=e,this.ui=t,this.input=i,this.save=n,this.camera=new kt(65,innerWidth/innerHeight,.1,1200),this.camera.rotation.order="YXZ",this.icons={q:Mu("?","#ffd23a"),ex:Mu("!","#ff3a3a"),flag:Mu("\u2691","#ffffff")},this.running=!1,this.paused=!1}get quality(){return this.save.settings.quality??1}start(e,t=[],i=null){this.dispose(),this.level=e,this.mods=t,this.op=i,this.disguised=!!i?.stealth,this.diff=Mr[this.save.difficulty??1];let n=this.scene=new _n;this.W=Pp(n,e,this.quality),this.time=0,this.agents=[],this.projectiles=[],this.effects=[],this.pickups=[],this.fires=[],this.stats={kills:0,heads:0,shots:0,hits:0,civHurt:0,execs:0,spared:0,time:0,karma:[]},this.bossDead=!e.boss,this.heliDead=!e.heli,this.neutralized=0,this.saved=0,this.collected=0,this.sabotaged=0,this.objDone=!1,this.needExtract=!1,this.ended=!1,this.defT=e.obj.t||0;let a=this.diff.res,r=this.player={isPlayer:!0,team:"P",alive:!0,pos:this.W.spawn.clone(),vy:0,onGround:!0,yaw:0,pitch:-.05,hp:100,maxHp:100,stamina:100,crouch:!1,aiming:!1,moving:!1,sprinting:!1,lastHurt:-99,fireCd:0,reloadT:0,recoil:0,swingT:0,interactT:0,shoulder:1,firing:!1,weapons:i?[...i.game.loadout]:this.save.unlockedWeapons(),cur:2,ammo:{},grenades:i?.stealth?0:Math.round(3*a),medkits:Math.max(1,Math.round(2*a))};r.cur=i?r.weapons.length-1:Math.min(2,r.weapons.length-1);for(let f of r.weapons){let _=Rt[f];r.ammo[f]={mag:_.mag,res:Math.round(_.reserve*a)}}if(t.includes("municion"))for(let f of r.weapons)r.ammo[f].res=Math.round(r.ammo[f].res*1.6);t.includes("botiquin")&&(r.medkits+=2),t.includes("granadas")&&(r.grenades+=2);let l=i?cn[i.game.side].look:null;r.model=la(l?{...this.save.look,...l,extra:l.extra}:this.save.look),r.model.traverse(f=>{f.isMesh&&(f.castShadow=this.quality>=1)}),n.add(r.model),ps(r.model,r.weapons[r.cur]);let o=e,c=this.diff.count*(t.includes("menos")?.75:1),h=(f,_)=>{if(!f)return;let[m,g,v]=f,E=Math.max(2,Math.round(g*c));for(let M=0;M<E;M++){let C=this.W.outposts[M%this.W.outposts.length],T=this.W.freeSpot(C.x,C.z,10),x=new un(this,{kind:"enemy",faction:m,team:_,type:v[M%v.length],pos:T});t.includes("alerta")&&(x.state="search",x.lastSeen=this.W.spawn.clone().add(mt(nt(-20,20),0,nt(-30,-10)))),this.agents.push(x)}};if(o.obj.type==="defender"){this.reserve=[];let[f,_,m]=o.e,g=Math.round(_*c),v=Math.ceil(g*.35);h([f,v,m],"E1");for(let E=v;E<g;E++)this.reserve.push({fac:f,type:m[E%m.length]});this.waveT=8}else h(o.e,"E1");if(h(o.e2,"E2"),o.boss){let f=[...this.W.outposts].sort((m,g)=>m.z-g.z)[0],_=new un(this,{kind:"enemy",faction:o.e[0],team:"E1",type:o.boss.type,pos:this.W.freeSpot(f.x,f.z,4),boss:!0,hp:o.boss.hp*(.7+this.diff.id*.15),name:o.boss.name,look:o.boss.char?_c(o.boss.char):void 0});this.agents.push(_),this.boss=_}this.enemyTotal=this.agents.filter(f=>f.kind==="enemy").length+(this.reserve?.length||0);let u=(o.allies||0)+(t.includes("aliado")?1:0),d=["MET","BOY","SAN","ATL","QUI","VID"].includes(o.id);if(i){let f=i.game.allyFaction||i.game.side,_={Ejercito:"Soldado",Policia:"Polic\xEDa",Rescate:"Rescatista"}[f]||"Aliado",m=o.obj.type==="defender";for(let g=0;g<u;g++){let v=m?this.W.sites.defend:r.pos,E=new un(this,{kind:"ally",faction:f,team:"P",type:g%4===3?"ametrallador":"fusilero",pos:this.W.freeSpot(v.x+(g%2?6:-6)+nt(-3,3),v.z+(m?0:7)+nt(-3,3),4),hp:180,name:`${_} ${g+1}`,weapon:g%4===3?"m60":cn[f].weapon});E.mode0=m?"hold":g%2===0?"advance":"follow",E.state=E.mode0,E.home=v.clone(),E.slot=g%2?.8:-.8,this.agents.push(E)}}for(let f=0;f<(i?0:u);f++){let _=f===0&&!d&&o.chapter!==2,m=f===0&&d,g=new un(this,{kind:"ally",faction:d?"FuerzaNacional":"FrenteAmazonico",team:"P",type:"fusilero",pos:this.W.freeSpot(r.pos.x+(f?3:-3),r.pos.z+2,2),hp:220,name:_?"Marcos":m?"Capitana Restrepo":"Aliado",look:_?_c("marcos"):m?_c("capitana_restrepo"):void 0,weapon:d?"galil":"ak47"});g.slot=f%2?.8:-.8,this.agents.push(g)}let p=i?o.civ||0:(o.civ||0)+3;for(let f=0;f<p;f++){let _=this.W.outposts[(f+1)%this.W.outposts.length],m=f%2?this.W.spawn.clone().add(mt(nt(-25,25),0,-20)):mt(_.x+nt(-15,15),0,_.z+18);this.agents.push(new un(this,{kind:"civil",faction:"Civiles",team:"C",type:"fusilero",pos:this.W.freeSpot(m.x,m.z,6),hp:40}))}if(!i&&o.biome==="ciudad")for(let f=0;f<4;f++){let _=this.W.freeSpot(nt(-60,60),nt(-60,40),10),m=new un(this,{kind:"neutral",faction:"Policia",team:"N",type:"fusilero",pos:_,hp:100,name:"Polic\xEDa",state:"patrol"});this.agents.push(m)}this.W.sites.hostages&&this.W.sites.hostages.forEach((f,_)=>{let m=o.obj.hostageFaction||(i?.stealth&&_%2?"Policia":null),g=o.rescueLucia?_c("lucia"):m?{...cn[m].look,skin:10118724,hair:1118481,hat:"none",vest:void 0}:void 0,v=new un(this,{kind:"hostage",faction:"Civiles",team:"C",pos:f,hp:60,state:"captive",name:o.rescueLucia?"Luc\xEDa":o.obj.who||"Reh\xE9n",look:g});this.agents.push(v)}),o.heli&&(this.heli={model:sc(),hp:900,maxHp:900,alive:!0,t:0,fireCd:3,active:!1,pos:mt(0,40,-120)},n.add(this.heli.model),this.heli.model.position.copy(this.heli.pos));for(let f of this.W.outposts)Math.random()<.8&&this.spawnPickup(this.W.freeSpot(f.x,f.z,8),"ammo"),Math.random()<.4&&this.spawnPickup(this.W.freeSpot(f.x,f.z,8),"med");if(this.spawnPickup(this.W.freeSpot(r.pos.x+4,r.pos.z-4,2),"ammo"),this.tracerPool=[],this.flashMesh=new He(new vn(.18,6,4),new oi({color:16765056,transparent:!0,opacity:.9})),this.flashMesh.visible=!1,n.add(this.flashMesh),this.muzzleLight=new sr(16756832,0,12),n.add(this.muzzleLight),o.time==="noche"&&(this.flashlight=new nr(16773328,40,45,.45,.5,1.2),n.add(this.flashlight),n.add(this.flashlight.target)),this.partGeo=new tn(.12,.12,.12),this.airstrikes=[],i?.airstrike&&this.W.outposts.forEach((f,_)=>{for(let m=0;m<3;m++)this.airstrikes.push({t:2.5+_*1.3+m*.4,pos:mt(f.x+nt(-9,9),0,f.z+nt(-9,9))})}),this.ambientHelis=[],i?.helis)for(let f=0;f<2;f++){let _=sc();_.position.set(-10+f*20,30,120),_.rotation.y=0,n.add(_),this.ambientHelis.push(_)}if(i?.game.heliExtract){let f=sc();f.position.copy(this.W.extract).add(mt(7,1.6,0)),f.rotation.y=1.2,n.add(f),this.parkedHeli=f,this.W.extractMarker.ring.visible=this.W.extractMarker.beam.visible=!0}n.add(this.camera),this.camDist=3,this.shake=0,this.lightningT=nt(6,14),this.running=!0,this.paused=!1,this.updateObjectiveText(),this.msg(wn[o.obj.type](o.obj),5),o.tutorial&&setTimeout(()=>this.msg(this.input.isTouch?"Joystick izquierdo: moverte \xB7 Arrastra a la derecha: mirar \xB7 Bot\xF3n \u{1F525}: disparar":"WASD: moverte \xB7 Rat\xF3n: apuntar \xB7 Clic: disparar \xB7 Clic derecho: mira \xB7 R: recargar \xB7 E: usar \xB7 G: granada",7),1200),Ap(o)}dispose(){this.scene&&(this.scene.traverse(e=>{e.geometry&&!e.geometry.userData?.shared&&e.geometry.dispose?.()}),this.scene=null,this.running=!1,vu())}msg(e,t=3){this.ui.toast(e,t)}karma(e,t){this.save.applyKarma(e),this.stats.karma.push({ch:e,reason:t});let i=[];e.hum&&i.push(`Humanidad ${e.hum>0?"+":""}${e.hum}`),e.honor&&i.push(`Honor ${e.honor>0?"+":""}${e.honor}`),this.ui.karmaToast(i.join(" \xB7 "),t,(e.hum||0)+(e.honor||0)>=0),Ep((e.hum||0)+(e.honor||0)>=0)}update(e){if(!this.running||this.paused)return;this.time+=e,this.stats.time+=e;let t=this.input,i=this.player,n=this.W;if(t.consume("pause")||t.consume("lockLost")){this.ui.pause();return}this.updatePlayer(e);for(let a of this.agents)a.update(e);this.heli&&this.updateHeli(e),this.updateProjectiles(e),this.updateEffects(e),this.updatePickups(e),this.updateObjectives(e);for(let a of n.updaters)a(e,this.time);for(let a of this.airstrikes)!a.done&&this.time>=a.t&&(a.done=!0,a.pos.y=n.heightAt(a.pos.x,a.pos.z)+.5,this.explode(a.pos,10,260,null),this.airMsg||(this.airMsg=!0,this.msg("\xA1Bombardeo sobre el campamento! Avanza cuando termine.",3)));if(this.ambientHelis.forEach((a,r)=>{a.position.z-=e*22,a.position.y=26+Math.sin(this.time+r)*2,a.rotation.y=Math.PI,a.userData.rotor.rotation.y+=e*30,a.position.z<-300&&(a.visible=!1)}),this.parkedHeli&&(this.parkedHeli.userData.rotor.rotation.y+=e*12),n.rain){n.rain.position.set(this.camera.position.x,this.camera.position.y-12,this.camera.position.z);let a=n.rain.geometry.attributes.position;for(let r=0;r<a.count;r+=2){let l=a.getY(r)-e*26;l<0&&(l+=30),a.setY(r,l),a.setY(r+1,l-.9)}a.needsUpdate=!0}this.level.weather==="tormenta"&&(this.lightningT-=e,this.lightningT<=0&&(this.lightningT=nt(7,16),this.lightning=.25,setTimeout(()=>wp(),600))),this.lightning>0&&(this.lightning-=e,n.lights.hemi.intensity=n.lights.baseHemi*(this.lightning>0?3:1)),n.lights.sun.position.copy(i.pos).add(n.sunOffset),n.lights.sun.target.position.copy(i.pos),n.sky&&n.sky.position.copy(this.camera.position),n.stars&&n.stars.position.copy(this.camera.position),this.flashlight&&(this.flashlight.position.copy(i.pos).add(mt(0,1.5,0)).addScaledVector(Tr(i.yaw,yc),.5),Tr(i.yaw,qi),qi.y=Math.sin(i.pitch),this.flashlight.target.position.copy(this.camera.position).addScaledVector(qi,10)),this.ui.updateHUD(this)}updatePlayer(e){let t=this.input,i=this.player,n=this.W,[a,r]=t.takeLook(),o=i.aiming&&Rt[i.weapons[i.cur]].scope?.3:i.aiming?.6:1;i.yaw-=a*o,i.pitch=ha(i.pitch-r*o,-1.2,1);let c=this.diff.aimAssist*(t.usingTouch?1:.35);if(c>0&&(i.aiming||t.fire)){let w=this.assistTarget(.12+c*.1);if(w){let F=w.eye,I=Math.atan2(-(F.x-this.camera.position.x),-(F.z-this.camera.position.z)),z=Math.atan2(F.y-.2-this.camera.position.y,Math.hypot(F.x-this.camera.position.x,F.z-this.camera.position.z));i.yaw+=vc(I,i.yaw)*Math.min(1,e*4*c),i.pitch+=(z-i.pitch)*Math.min(1,e*3*c)}}t.consume("crouch")&&(i.crouch=!i.crouch),t.consume("shoulder")&&(i.shoulder*=-1),i.aiming=(t.aim||t.aimToggle)&&i.swingT<=0;let h=i.weapons[i.cur],u=Rt[h];for(let w=1;w<=10;w++)t.consume("slot"+w)&&w<=i.weapons.length&&this.switchWeapon(w-1);if(t.consume("next")&&this.switchWeapon((i.cur+1)%i.weapons.length),t.consume("prev")&&this.switchWeapon((i.cur-1+i.weapons.length)%i.weapons.length),t.consume("melee")&&h!=="machete"&&i.weapons.includes("machete")){let w=i.cur;this.switchWeapon(i.weapons.indexOf("machete")),this.fireWeapon(),i.backTo=w}if(t.consume("reload")&&this.reload(),t.consume("medkit")&&this.useMedkit(),t.consume("grenade"))if(i.grenades>0){i.grenades--;let w=this.camDir();this.throwGrenade(i,null,w)}else this.msg("Sin granadas");t.consume("map")&&this.ui.toggleObjectives(this);let d=t.move.x,p=t.move.y,f=Math.hypot(d,p);i.moving=f>.1,i.sprinting=t.sprint&&i.moving&&p>.2&&!i.aiming&&i.stamina>5&&!i.crouch,i.sprinting?i.stamina=Math.max(0,i.stamina-e*18):i.stamina=Math.min(100,i.stamina+e*14),i.inWater=n.water>-100&&i.pos.y<n.water-.25;let _=i.sprinting?7.2:i.crouch?2.4:i.aiming?3.2:4.6;i.inWater&&(_*=.6);let m=Tr(i.yaw,qi),g=yc.set(-m.z,0,m.x),v=i.pos.x,E=i.pos.z,M=n.heightAt(v,E);if(i.moving){let w=_*Math.min(1,f);i.pos.x+=(m.x*p+g.x*d)/Math.max(1,f)*w*e,i.pos.z+=(m.z*p+g.z*d)/Math.max(1,f)*w*e}xc(n,i.pos,.42);let C=n.heightAt(i.pos.x,i.pos.z);(n.isDeep(i.pos.x,i.pos.z)||C-M>.8*Math.max(1,_*e*4)&&C>i.pos.y+.6)&&(i.pos.x=v,i.pos.z=E),t.consume("jump")&&i.onGround&&(i.vy=6.5,i.onGround=!1,i.crouch=!1),i.vy-=20*e,i.pos.y+=i.vy*e;let T=n.heightAt(i.pos.x,i.pos.z);i.pos.y<=T?(i.pos.y=T,i.vy=0,i.onGround=!0):i.pos.y-T>.25&&(i.onGround=!1),i.onGround&&i.pos.y<T+.3&&(i.pos.y=T),i.moving&&i.onGround&&(i.stepT=(i.stepT||0)-e*_,i.stepT<=0&&(i.stepT=1.7,Tp(i.inWater))),!this.diff.noHud&&this.time-i.lastHurt>5&&i.hp<70&&(i.hp=Math.min(70,i.hp+e*6)),i.fireCd-=e,i.swingT-=e,i.recoil=Math.max(0,i.recoil-e*2.5),i.reloadT>0&&(i.reloadT-=e,i.reloadT<=0&&this.finishReload()),i.firing=!1,t.fire?((u.auto||!i.fireLatch)&&this.fireWeapon(),i.fireLatch=!0):i.fireLatch=!1,i.backTo!==void 0&&i.swingT<=0&&(this.switchWeapon(i.backTo),i.backTo=void 0),this.updateInteract(e),i.model.position.copy(i.pos),i.model.rotation.y=i.yaw;let x=i.swingT>0?"walk":i.crouch?"crouch":i.aiming||this.time-i.lastShot<.6?i.moving?"walk":"aim":i.moving?i.sprinting?"run":"walk":"idle";i.model.userData.swing=i.swingT>0?Math.sin((.35-i.swingT)/.35*Math.PI)*2.2:0,Sr(i.model,e,i.moving?_:0,x,i.pitch*.8),i.inBush=!1,this.updateCamera(e)}updateCamera(e){let t=this.player,i=this.W,n=this.camera,a=t.aiming&&Rt[t.weapons[t.cur]].scope,r=a?.01:t.aiming?1.9:3.6;this.camDist+=(r-this.camDist)*Math.min(1,e*12);let l=t.crouch?1.15:1.6,o=mt(t.pos.x,t.pos.y+l,t.pos.z),c=t.pitch+t.recoil*.4,h=mt(-Math.sin(t.yaw)*Math.cos(c),Math.sin(c),-Math.cos(t.yaw)*Math.cos(c)),u=mt(Math.cos(t.yaw),0,-Math.sin(t.yaw)),d=a?0:(t.aiming?.72:.85)*t.shoulder,p=o.clone().addScaledVector(u,d).add(mt(0,a?0:t.aiming?.22:.38,0)),f=p.clone().addScaledVector(h,-this.camDist),_=f.clone().sub(p),m=_.length();if(m>.05){let v=gc(i,p,_.clone().divideScalar(m),m);v.hit&&(f=p.clone().addScaledVector(_,Math.max(.05,(v.dist-.25)/m)))}f.y=Math.max(f.y,i.heightAt(f.x,f.z)+.3),this.shake>0&&(this.shake-=e,f.add(mt(nt(-1,1),nt(-1,1),nt(-1,1)).multiplyScalar(this.shake*.4))),n.position.copy(f),n.rotation.set(c,t.yaw,0);let g=a?18:t.aiming?50:65;Math.abs(n.fov-g)>.1&&(n.fov+=(g-n.fov)*Math.min(1,e*14),n.updateProjectionMatrix()),t.model.visible=!a&&this.camDist>.6,this.ui.scope(a)}camDir(){let e=this.player,t=e.pitch+e.recoil*.4;return mt(-Math.sin(e.yaw)*Math.cos(t),Math.sin(t),-Math.cos(e.yaw)*Math.cos(t))}assistTarget(e){let t=this.camera.position,i=this.camDir(),n=null,a=e;for(let r of this.agents){if(!r.alive||r.kind!=="enemy"||r.surrendered)continue;let l=r.eye,o=qi.copy(l).sub(t),c=o.length();if(c>70)continue;o.divideScalar(c);let h=Math.acos(ha(o.dot(i),-1,1));h<a&&ca(this.W,t,l)&&(a=h,n=r)}return n}switchWeapon(e){let t=this.player;e===t.cur||e<0||e>=t.weapons.length||(t.cur=e,t.reloadT=0,t.fireCd=.35,ps(t.model,t.weapons[e]),uc())}reload(){let e=this.player,t=e.weapons[e.cur],i=Rt[t],n=e.ammo[t];!i.mag||e.reloadT>0||n.mag>=i.mag||n.res<=0||(e.reloadT=i.reload,bp())}finishReload(){let e=this.player,t=e.weapons[e.cur],i=Rt[t],n=e.ammo[t],a=Math.min(i.mag-n.mag,n.res);n.mag+=a,n.res-=a}useMedkit(){let e=this.player;if(e.medkits<=0){this.msg("Sin botiquines");return}e.hp>=e.maxHp||(e.medkits--,e.hp=Math.min(e.maxHp,e.hp+55),_u(),this.msg("Botiqu\xEDn usado (+55)"))}fireWeapon(){let e=this.player,t=e.weapons[e.cur],i=Rt[t];if(e.fireCd>0||e.reloadT>0)return;if(this.disguised){this.disguised=!1,this.fail("Disparaste y el enga\xF1o se descubri\xF3. La Operaci\xF3n Jaque real termin\xF3 sin un solo disparo.");return}if(i.type==="Melee"){this.melee();return}let n=e.ammo[t];if(n.mag<=0){Mp(),e.fireCd=.3,n.res>0?this.reload():this.msg("Sin munici\xF3n. Cambia de arma (Q).",1.5);return}n.mag--,e.fireCd=60/i.rpm,e.lastShot=this.time,e.firing=!0,this.stats.shots++;let a=this.camera.position.clone(),r=this.camDir(),l=this.playerMuzzle();hc(t,0),this.flash(l,!0);let o=t==="beretta92"?30:60;for(let u of this.agents)u.kind==="enemy"&&u.alive&&u.pos.distanceTo(e.pos)<o&&u.alertTo(e.pos,e);for(let u of this.agents)u.kind==="civil"&&u.alive&&u.state!=="flee"&&u.pos.distanceTo(e.pos)<35&&(u.state="flee",u.fleeFrom=e.pos.clone(),u.fleeT=6);if(i.projectile){this.spawnRocket(l,r.clone(),e),e.recoil+=i.recoil;return}let c=i.spread*(e.aiming?.4:1)*(e.crouch?.75:1)*(e.moving?1.6:1)*(1+e.recoil*6)*(i.scope&&e.aiming?.2:1),h=!1;for(let u=0;u<(i.pellets||1);u++){let d=r.clone();d.x+=nt(-1,1)*c,d.y+=nt(-1,1)*c,d.z+=nt(-1,1)*c,d.normalize();let p=a.clone().addScaledVector(d,Math.max(0,this.camDist-.2)),f=this.traceShot(p,d,i.range*1.6),_=p.clone().addScaledVector(d,f.dist);if(this.tracer(l,_,16769184),f.agent){let m=f.dist>i.range?.5:1,g=i.damage*this.diff.playerDmg*m*(f.head?2.3:1);f.agent.state==="patrol"&&f.agent.kind==="enemy"&&i.type==="SniperRifle"&&(g*=1.5),f.agent.hurt(g,e,f.head),h=!0,this.particles(_,f.agent.kind==="enemy"||f.agent.kind==="ally"?7999504:9050650,5),this.stats.hits++,this.ui.hitmarker(f.head,!f.agent.alive),(f.agent.alive||f.head)&&xu(f.head)}else f.heli?(this.stats.heliHits=(this.stats.heliHits||0)+1,this.heli.hp-=i.damage*this.diff.playerDmg*.6,this.particles(_,16765056,4),this.ui.hitmarker(!1,!1),this.heli.hp<=0&&this.killHeli()):f.hit&&this.particles(_,f.hit==="terrain"?6969920:10132122,4)}e.recoil+=i.recoil*(e.aiming?.6:1)*(e.crouch?.7:1),e.pitch+=i.recoil*.35*(e.aiming?.6:1),e.yaw+=nt(-1,1)*i.recoil*.12,n.mag===0&&n.res>0&&setTimeout(()=>this.running&&this.reload(),150)}traceShot(e,t,i){let n=gc(this.W,e,t,i),a=n.dist,r=null,l=!1,o=!1;for(let c of this.agents){if(!c.alive||c.kind==="ally"||c.state==="saved")continue;let h=c.crouch||c.state==="captive"||c.state==="cower"||c.state==="down",u=c.pos.y+.05,d=c.pos.y+(h?1.2:1.8)*(c.boss?1.12:1),p=e.x-c.pos.x,f=e.z-c.pos.z,_=t.x*t.x+t.z*t.z;if(_<1e-6)continue;let m=-(p*t.x+f*t.z)/_;if(m<0||m>a)continue;let g=p+t.x*m,v=f+t.z*m,E=g*g+v*v,M=c.boss?.45:.38;if(E>M*M)continue;let C=e.y+t.y*m;C<u||C>d||(a=m,r=c,l=C>d-.3)}if(this.heli&&this.heli.alive){let c=this.heli.pos,h=qi.copy(e).sub(c),u=h.dot(t),d=h.lengthSq()-9,p=u*u-d;if(p>0){let f=-u-Math.sqrt(p);f>0&&f<a&&(a=f,r=null,o=!0)}}return{dist:a,agent:r,head:l,heli:o,hit:r||o?null:n.hit}}melee(){let e=this.player;e.fireCd=.55,e.swingT=.35,yp();let t=Tr(e.yaw,mt());for(let i of this.agents){if(!i.alive||i.kind==="ally"||i.state==="saved")continue;let n=qi.copy(i.pos).sub(e.pos);if(n.length()>2.6||(n.y=0,n.normalize(),n.dot(t)<.55))continue;let r=i.kind==="enemy"&&i.state!=="combat"&&!i.surrendered;i.hurt(Rt.machete.damage*this.diff.playerDmg*(r?6:1),e,!1),this.particles(i.eye.clone(),7999504,6),xu(r),this.ui.hitmarker(r,!i.alive),r&&!i.alive&&this.msg("Eliminaci\xF3n silenciosa",1.2);break}}playerMuzzle(){let e=this.player,t=e.model.userData,i=e.weapons[e.cur];return!t.weapon||!e.model.visible?this.camera.position.clone().addScaledVector(this.camDir(),.8).add(mt(0,-.15,0)):(e.model.updateMatrixWorld(!0),t.weapon.localToWorld(mt(0,.05,pu[i]||-.7)))}throwGrenade(e,t,i){let n=e.isPlayer?this.camera.position.clone().addScaledVector(this.camDir(),1.2):mt(e.pos.x,e.pos.y+1.6,e.pos.z),a;if(i)a=i.clone().multiplyScalar(17).add(mt(0,4.5,0));else{let l=t.clone().sub(n),o=Math.hypot(l.x,l.z),c=ha(o/13,.6,2.2);a=mt(l.x/c,(l.y+.5*20*c*c)/c,l.z/c)}let r=new He(Oe([R(new vn(.11,6,4),2767394,0,0,0)]),Tt);r.position.copy(n),this.scene.add(r),this.projectiles.push({kind:"grenade",mesh:r,pos:n,vel:a,fuse:Jl.frag.fuse,owner:e}),!e.isPlayer&&e.kind==="enemy"&&this.msg("\xA1Granada!",1.2)}spawnRocket(e,t,i){let n=new He(Oe([R(new zi(.06,.06,.6,6),4872762,0,0,0,Math.PI/2,0,0),R(new nn(.09,.25,6),5925434,0,0,-.4,-Math.PI/2,0,0)]),Tt);n.position.copy(e),n.lookAt(e.clone().add(t)),n.rotateY(Math.PI),this.scene.add(n),this.projectiles.push({kind:"rocket",mesh:n,pos:e.clone(),vel:t.clone().multiplyScalar(60),owner:i,life:4})}updateProjectiles(e){let t=this.W;for(let i of this.projectiles)if(!i.dead){if(i.kind==="grenade"){i.vel.y-=20*e;let n=i.pos.clone().addScaledVector(i.vel,e),a=t.heightAt(n.x,n.z);n.y<a+.1&&(n.y=a+.1,i.vel.y=Math.abs(i.vel.y)*.35,i.vel.x*=.55,i.vel.z*=.55);let r=n.clone();xc(t,n,.15),r.x!==n.x&&(i.vel.x*=-.4),r.z!==n.z&&(i.vel.z*=-.4),i.pos.copy(n),i.mesh.position.copy(n),i.fuse-=e,i.fuse<=0&&(this.explode(i.pos,Jl.frag.radius,Jl.frag.damage,i.owner),i.dead=!0)}else if(i.kind==="rocket"){let n=i.vel.length()*e,a=i.vel.clone().normalize(),r=this.traceShot(i.pos,a,n);if(i.life-=e,r.dist<n||i.life<=0){let l=i.pos.clone().addScaledVector(a,Math.min(r.dist,n));r.heli&&(this.heli.hp-=520,this.heli.hp<=0&&this.killHeli()),this.explode(l,Rt.rpg7.splash,Rt.rpg7.damage,i.owner),i.dead=!0}else i.pos.addScaledVector(a,n),i.mesh.position.copy(i.pos),Math.random()<.7&&this.particles(i.pos.clone(),10132122,1,.3)}i.dead&&this.scene.remove(i.mesh)}this.projectiles=this.projectiles.filter(i=>!i.dead)}explode(e,t,i,n){let a=this.player,r=e.distanceTo(a.pos);Sp(r),this.shake=Math.max(this.shake,ha(1-r/40,0,.8));let l=new He(new vn(1,10,8),new oi({color:16752688,transparent:!0,opacity:.95}));l.position.copy(e),this.scene.add(l),this.effects.push({mesh:l,t:0,life:.5,kind:"fireball",r:t*.6}),this.particles(e,3815994,14,1.6),this.particles(e,16744480,8,1.2),this.muzzleLight.position.copy(e),this.muzzleLight.intensity=60,this.muzzleLight.distance=40;for(let o of this.agents){if(!o.alive)continue;let c=o.pos.distanceTo(e);if(c>t)continue;let h=1-c/t;o.hurt(i*h*(n?.isPlayer?this.diff.playerDmg:.8),n||null,!1)}if(r<t&&!(n&&n.team==="P"&&!n.isPlayer)&&this.damagePlayer(i*(1-r/t)*(n?.isPlayer?.5:this.diff.enemyDmg*.6),e),n?.isPlayer)for(let o of this.agents)o.kind==="enemy"&&o.alive&&o.pos.distanceTo(e)<50&&o.alertTo(a.pos,a);if(this.W.sites.targets)for(let o of this.W.sites.targets)!o.done&&o.pos.distanceTo(e)<3&&n?.isPlayer&&o.armed&&this.destroyTarget(o)}updateHeli(e){let t=this.heli,i=this.player;if(!t.alive){t.fallV=(t.fallV||0)+12*e,t.pos.y-=t.fallV*e,t.model.rotation.y+=e*3,t.model.position.copy(t.pos),t.pos.y<this.W.heightAt(t.pos.x,t.pos.z)&&!t.crashed&&(t.crashed=!0,this.explode(t.pos.clone(),10,120,null),t.model.visible=!1);return}if(!t.active)if(this.time>25||this.boss&&this.boss.hp<this.boss.maxHp*.6)t.active=!0,this.msg("\xA1Helic\xF3ptero de Los Halcones! Usa el RPG-7 o fuego sostenido.",4);else return;t.t+=e*.25;let n=mt(i.pos.x+Math.cos(t.t)*38,i.pos.y+24+Math.sin(t.t*2)*4,i.pos.z+Math.sin(t.t)*38);if(t.pos.lerp(n,Math.min(1,e*.8)),t.model.position.copy(t.pos),t.model.lookAt(i.pos.x,t.pos.y,i.pos.z),t.model.rotateY(Math.PI),t.model.rotation.z=Math.sin(t.t)*.12,t.model.userData.rotor.rotation.y+=e*30,t.model.userData.tail.rotation.x+=e*40,t.fireCd-=e,t.fireCd<=0&&(t.fireCd=nt(2.5,4),ca(this.W,t.pos,mt(i.pos.x,i.pos.y+1.4,i.pos.z))))for(let r=0;r<6;r++)setTimeout(()=>{if(!this.running||!t.alive)return;let l=Math.random()<.28*this.diff.enemyAcc/.6*(i.moving?.7:1),o=mt(i.pos.x+(l?0:nt(-3,3)),i.pos.y+1.2,i.pos.z+(l?0:nt(-3,3)));this.tracer(t.pos.clone().add(mt(0,-1,0)),o,16756832),hc("m60",t.pos.distanceTo(i.pos)),l&&this.damagePlayer(9*this.diff.enemyDmg,t.pos)},r*90);(!this.heliSoundT||this.time>this.heliSoundT)&&(this.heliSoundT=this.time+.12)}killHeli(){let e=this.heli;e.alive&&(e.alive=!1,this.heliDead=!0,this.msg("\xA1Helic\xF3ptero derribado!",3),this.explode(e.pos.clone(),6,0,this.player),this.checkObjectives())}damagePlayer(e,t){let i=this.player;if(!i.alive||this.ended)return;i.hp-=e,i.lastHurt=this.time,vp();let n=0;t&&(n=vc(Math.atan2(-(t.x-i.pos.x),-(t.z-i.pos.z)),i.yaw)),this.ui.damage(ha(e/30,.2,1),n),i.hp<=0&&(i.hp=0,i.alive=!1,this.fail("Has ca\xEDdo en combate."))}flash(e,t=!1){this.flashMesh.position.copy(e),this.flashMesh.visible=!0,this.flashT=.05,(t||Math.random()<.3)&&(this.muzzleLight.position.copy(e),this.muzzleLight.intensity=t?8:4,this.muzzleLight.distance=12)}tracer(e,t,i){let n=this.tracerPool.find(h=>!h.active);if(!n){let h=new wt;h.setAttribute("position",new Nt(new Float32Array(6),3));let u=new ns(h,new Ri({color:i,transparent:!0,opacity:.85}));u.frustumCulled=!1,this.scene.add(u),n={line:u},this.tracerPool.push(n)}n.active=!0,n.life=.07,n.line.visible=!0,n.line.material.color.set(i);let a=n.line.geometry.attributes.position,r=t.clone().sub(e),l=r.length(),o=e.clone().addScaledVector(r,Math.random()*.3),c=e.clone().addScaledVector(r,Math.min(1,.35+Math.random()*.65));a.setXYZ(0,o.x,o.y,o.z),a.setXYZ(1,l>0?c.x:t.x,c.y,c.z),a.needsUpdate=!0}particles(e,t,i,n=.6){for(let a=0;a<i&&!(this.effects.length>220);a++){let r=new He(this.partGeo,new oi({color:t,transparent:!0}));r.position.copy(e),this.scene.add(r),this.effects.push({mesh:r,t:0,life:nt(.35,.9)*(n>1?2:1),kind:"part",v:mt(nt(-1,1),nt(.2,1.6),nt(-1,1)).multiplyScalar(n*4),s:n>1?4:1})}}updateEffects(e){this.flashT>0&&(this.flashT-=e,this.flashT<=0&&(this.flashMesh.visible=!1)),this.muzzleLight.intensity*=Math.max(0,1-e*18);for(let t of this.tracerPool)t.active&&(t.life-=e,t.life<=0&&(t.active=!1,t.line.visible=!1));for(let t of this.effects){t.t+=e;let i=t.t/t.life;t.kind==="part"?(t.v.y-=6*e*(t.s>1?.1:1),t.mesh.position.addScaledVector(t.v,e),t.mesh.material.opacity=1-i,t.mesh.scale.setScalar(1+i*t.s)):t.kind==="fireball"?(t.mesh.scale.setScalar(.5+i*t.r),t.mesh.material.opacity=1-i):t.kind==="fire"&&(t.mesh.scale.y=1+Math.sin(this.time*20+t.t)*.25,t.life<900),i>=1&&t.kind!=="fire"&&(this.scene.remove(t.mesh),t.mesh.material.dispose(),t.dead=!0)}this.effects=this.effects.filter(t=>!t.dead)}spawnPickup(e,t){let i=t==="ammo"?12623904:t==="med"?15790320:3824170,n=[R(V(.6,.35,.4),i,0,.2,0)];t==="med"&&n.push(R(V(.3,.08,.02),13639712,0,.22,.21),R(V(.08,.3,.02),13639712,0,.22,.21)),t==="ammo"&&n.push(R(V(.62,.06,.42),4868650,0,.3,0));let a=new He(Oe(n),Tt);a.position.copy(e),a.position.y=this.W.heightAt(e.x,e.z),this.scene.add(a),this.pickups.push({kind:t,mesh:a,pos:a.position})}updatePickups(e){let t=this.player;for(let i of this.pickups)if(!i.taken&&(i.mesh.rotation.y+=e*1.5,i.pos.distanceTo(t.pos)<1.6)){if(i.taken=!0,this.scene.remove(i.mesh),_u(),i.kind==="ammo"){for(let n of t.weapons){let a=Rt[n];a.reserve&&(t.ammo[n].res=Math.min(a.reserve*2,t.ammo[n].res+Math.ceil(a.mag*(n==="rpg7"?1:1.2))))}this.msg("+ Munici\xF3n",1.2)}i.kind==="med"&&(t.medkits++,this.msg("+ Botiqu\xEDn",1.2)),i.kind==="gren"&&(t.grenades++,this.msg("+ Granada",1.2))}this.pickups=this.pickups.filter(i=>!i.taken)}updateInteract(e){let t=this.player,i=this.input,n=this.W.sites,a=null,r=null,l=0;for(let o of this.agents)if(!(!o.alive||o.pos.distanceTo(t.pos)>2.6)){if(o.state==="captive"){a=this.level.obj.evac?`Guiar a ${o.name} a un lugar seguro`:`Liberar a ${o.name}`,r=()=>{o.state="escort",this.W.extractMarker.ring.visible=this.W.extractMarker.beam.visible=!0,this.msg(`${o.name} te sigue. Ll\xE9valo a la extracci\xF3n (verde).`),qn(),this.updateObjectiveText()};break}if(o.state==="surrender"&&!o.spared){a="Perdonar y dejar ir",r=()=>o.spare();break}}if(!r&&n.intel){for(let o of n.intel)if(!o.done&&o.pos.distanceTo(t.pos)<2.4){a="Recoger documentos",r=()=>{o.done=!0,this.scene.remove(o.mesh),this.collected++,qn(),this.msg(`Documentos ${this.collected}/${this.level.obj.n}`),this.checkObjectives()};break}}if(!r&&n.targets){for(let o of n.targets)if(!o.done&&!o.armed&&o.pos.distanceTo(t.pos)<3.6){a=this.level.obj.label||"Colocar carga explosiva (mant\xE9n)",l=this.op?.defuse?3:1.8,r=()=>{if(this.op?.defuse){o.done=!0,o.mesh.scale.setScalar(.4),this.sabotaged++,qn(),this.msg(`Mina desactivada ${this.sabotaged}/${this.level.obj.n}`),this.checkObjectives();return}o.armed=!0,o.timer=4,this.msg("\xA1Carga colocada! Al\xE9jate.",2),yu()};break}}if(r?l>0?i.interact?(t.interactT+=e,t.interactT>=l&&(t.interactT=0,r(),i.interact=!1)):t.interactT=0:i.interact&&(r(),i.interact=!1):t.interactT=0,this.ui.prompt(a,l?t.interactT/l:0),n.targets)for(let o of n.targets)o.armed&&!o.done&&(o.timer-=e,Math.floor(o.timer*2)!==Math.floor((o.timer+e)*2)&&yu(),o.timer<=0&&this.destroyTarget(o))}destroyTarget(e){if(e.done)return;e.done=!0,this.explode(e.pos.clone().add(mt(0,1,0)),7,160,this.player),e.mesh.traverse(i=>{i.isMesh&&(i.material=new Jt({color:1709586}))}),e.mesh.scale.y=.6;let t=new He(new nn(1.2,3,7),new oi({color:16740384,transparent:!0,opacity:.8}));t.position.copy(e.pos).add(mt(0,1.8,0)),this.scene.add(t),this.effects.push({mesh:t,t:0,life:1e9,kind:"fire"}),this.sabotaged++,qn(),this.msg(`Objetivo saboteado ${this.sabotaged}/${this.level.obj.n}`),this.checkObjectives()}onNeutralized(e){e.kind!=="enemy"||e._counted||(e._counted=!0,this.neutralized++,this.checkObjectives())}onHostageSaved(e){this.saved++,qn(),this.msg(`${e.name} a salvo (${this.saved}/${this.level.obj.n})`),this.checkObjectives()}remainingEnemies(){return this.agents.filter(e=>e.kind==="enemy"&&e.alive&&!e.surrendered).length+(this.reserve?.length||0)}checkObjectives(){if(this.ended||this.objDone)return;let e=this.level.obj,t=!1;switch(e.type){case"eliminar":t=this.remainingEnemies()===0;break;case"jefe":t=this.bossDead&&this.heliDead;break;case"recuperar":this.collected>=e.n&&!this.needExtract&&(this.needExtract=!0,this.showExtract("Inteligencia asegurada. Ve a la extracci\xF3n."));break;case"sabotaje":this.sabotaged>=e.n&&!this.needExtract&&(this.needExtract=!0,this.showExtract("Objetivos destruidos. Ve a la extracci\xF3n."));break;case"rescatar":{let i=this.agents.filter(n=>n.kind==="hostage"&&!n.alive&&n.state==="dead").length;if(i&&(this.level.rescueLucia||this.saved+i>=e.n&&this.saved===0)){this.fail(this.level.rescueLucia?"Luc\xEDa no sobrevivi\xF3.":"Ning\xFAn reh\xE9n sobrevivi\xF3.");return}t=this.saved>0&&this.saved+i>=e.n;break}case"defender":t=this.defT<=0;break;case"extraccion":break}this.updateObjectiveText(),t&&this.complete()}showExtract(e){this.W.extractMarker.ring.visible=this.W.extractMarker.beam.visible=!0,this.msg(e,4),qn(),this.updateObjectiveText()}updateObjectives(e){let t=this.level.obj,i=this.player;if(t.type==="extraccion"&&(this.W.extractMarker.ring.visible=this.W.extractMarker.beam.visible=!0,i.pos.distanceTo(this.W.extract)<5.5&&this.complete()),this.needExtract&&i.pos.distanceTo(this.W.extract)<5.5&&this.complete(),t.type==="defender"&&!this.objDone){if(i.pos.distanceTo(this.W.sites.defend)<16?this.defT-=e:Math.floor(this.time)%4===0&&Math.floor(this.time-e)%4!==0&&this.msg("\xA1Vuelve a la zona de defensa (azul)!",1.5),this.waveT-=e,this.waveT<=0&&this.reserve.length){this.waveT=10;let a=Math.min(4,this.reserve.length),r=nt(0,Math.PI*2);for(let l=0;l<a;l++){let o=this.reserve.shift(),c=this.W.freeSpot(Math.cos(r)*75,Math.sin(r)*75-10,10),h=new un(this,{kind:"enemy",faction:o.fac,team:"E1",type:o.type,pos:c});h.state="search",h.lastSeen=this.W.sites.defend.clone(),this.agents.push(h)}this.msg("\xA1Llegan refuerzos enemigos!",2)}this.defT<=0&&this.checkObjectives()}this.updateObjectiveText(!0)}updateObjectiveText(e=!1){let t=this.level.obj,i=wn[t.type](t),n="";switch(t.type){case"eliminar":n=`${this.enemyTotal-this.remainingEnemies()}/${this.enemyTotal}`;break;case"recuperar":n=`${this.collected}/${t.n}`;break;case"sabotaje":n=`${this.sabotaged}/${t.n}`;break;case"rescatar":n=`${this.saved}/${t.n}`;break;case"defender":n=`${Math.max(0,Math.ceil(this.defT))} s`;break;case"jefe":n=this.bossDead?this.heliDead?"\u2714":"Derriba el helic\xF3ptero":"";break}this.needExtract&&(i="Llega al punto de extracci\xF3n (verde)",n=""),this.ui.objective(i,n)}nextObjectivePos(){let e=this.player,t=this.W.sites,i=this.level.obj;if(this.needExtract||i.type==="extraccion")return this.W.extract;let n=a=>a.reduce((r,l)=>!r||l.distanceTo(e.pos)<r.distanceTo(e.pos)?l:r,null);return i.type==="recuperar"?n(t.intel.filter(a=>!a.done).map(a=>a.pos)):i.type==="sabotaje"?n(t.targets.filter(a=>!a.done&&!a.armed).map(a=>a.pos)):i.type==="rescatar"?this.agents.some(a=>a.state==="escort")?this.W.extract:n(this.agents.filter(a=>a.state==="captive").map(a=>a.pos)):i.type==="defender"?t.defend:i.type==="jefe"&&this.boss&&this.boss.alive?this.boss.lastSeenT>-99||this.boss.pos.distanceTo(e.pos)<60?this.boss.pos:null:i.type==="jefe"&&this.heli&&this.heli.alive&&this.heli.active?this.heli.pos:i.type==="eliminar"&&this.remainingEnemies()<=3?n(this.agents.filter(a=>a.kind==="enemy"&&a.alive&&!a.surrendered).map(a=>a.pos)):null}complete(){this.ended||(this.objDone=!0,this.ended=!0,qn(),this.input.exitPointer(),setTimeout(()=>{this.running=!1,this.ui.levelComplete(this)},1200))}fail(e){this.ended||(this.ended=!0,this.input.exitPointer(),setTimeout(()=>{this.running=!1,this.ui.levelFailed(this,e)},1500))}render(){this.scene&&this.renderer.render(this.scene,this.camera)}resize(){this.camera.aspect=innerWidth/innerHeight,this.camera.updateProjectionMatrix()}};var Ip={NAR:[[[-78.641,1.259],[-78.829,1.434],[-78.861,1.558],[-78.9,1.545],[-79.022,1.638],[-78.846,1.822],[-78.759,1.831],[-78.571,1.782],[-78.545,1.915],[-78.591,1.897],[-78.608,2.028],[-78.666,1.983],[-78.703,2.19],[-78.574,2.433],[-78.559,2.382],[-78.525,2.496],[-78.346,2.648],[-78.255,2.542],[-78.27,2.635],[-78.247,2.664],[-78.208,2.537],[-78.132,2.493],[-78.085,2.516],[-78.096,2.651],[-77.984,2.587],[-77.933,2.477],[-77.949,2.382],[-77.84,2.177],[-77.703,2.143],[-77.446,2.221],[-77.313,2.171],[-77.326,2.062],[-77.199,1.961],[-77.283,1.856],[-77.325,1.689],[-77.099,1.668],[-76.941,1.728],[-76.845,1.607],[-76.854,1.558],[-76.924,1.503],[-76.912,1.313],[-76.97,1.295],[-76.991,1.226],[-77.089,1.186],[-77.087,1.073],[-77.032,1.041],[-77.038,.996],[-77.119,.835],[-77.239,.697],[-77.109,.585],[-77.125,.54],[-77.086,.391],[-77.104,.354],[-77.185,.335],[-77.424,.408],[-77.468,.651],[-77.543,.656],[-77.646,.716],[-77.703,.843],[-77.848,.809],[-77.903,.832],[-77.918,.874],[-78.078,.901],[-78.349,1.056],[-78.485,1.193],[-78.57,1.196],[-78.602,1.264]],[[-78.131,2.627],[-78.096,2.54],[-78.134,2.504],[-78.207,2.575],[-78.217,2.67],[-78.166,2.686]]],PUT:[[[-76.178,.4],[-76.312,.459],[-76.416,.402],[-76.408,.255],[-76.565,.216],[-76.725,.278],[-76.734,.233],[-76.882,.24],[-77.104,.354],[-77.085,.397],[-77.112,.594],[-77.239,.697],[-77.119,.835],[-77.029,1.023],[-77.087,1.073],[-77.089,1.186],[-76.977,1.238],[-76.97,1.295],[-76.746,1.33],[-76.654,1.438],[-76.588,1.407],[-76.52,1.302],[-76.546,1.118],[-76.492,1.025],[-76.351,.977],[-76.21,.972],[-76.062,1.043],[-75.95,1.035],[-75.828,.879],[-75.6,.847],[-75.459,.749],[-75.274,.736],[-75.187,.496],[-75.096,.507],[-75.072,.473],[-74.996,.47],[-74.962,.271],[-74.743,.2],[-74.683,.151],[-74.664,-.054],[-74.559,-.117],[-74.47,-.126],[-74.43,-.083],[-74.399,-.132],[-74.328,-.123],[-74.252,-.221],[-74.193,-.22],[-74.169,-.258],[-74.117,-.246],[-73.99,-.35],[-73.864,-.393],[-74.415,-.564],[-74.642,-.34],[-74.687,-.353],[-74.791,-.313],[-74.755,-.278],[-74.825,-.17],[-74.873,-.222],[-74.933,-.209],[-75.142,-.043],[-75.222,-.032],[-75.283,-.107],[-75.465,-.04],[-75.627,.079],[-75.79,.084],[-75.952,.204],[-76.053,.364],[-76.12,.352],[-76.136,.397]]],CHO:[[[-77.469,8.538],[-77.434,8.628],[-77.367,8.678],[-77.275,8.496],[-77.144,8.421],[-77.053,8.276],[-76.985,8.256],[-76.96,8.065],[-77.022,7.898],[-77.12,7.842],[-77.126,7.781],[-76.877,7.565],[-76.692,7.354],[-76.543,7.267],[-76.508,7.186],[-76.505,7.074],[-76.546,6.991],[-76.683,7.026],[-76.817,7.008],[-76.811,6.863],[-76.973,6.81],[-76.949,6.732],[-76.97,6.705],[-76.932,6.672],[-76.906,6.694],[-76.901,6.65],[-76.866,6.64],[-76.893,6.582],[-76.788,6.483],[-76.798,6.301],[-76.674,6.162],[-76.35,6.192],[-76.258,6.174],[-76.217,6.035],[-76.111,5.976],[-76.136,5.837],[-76.088,5.728],[-76.098,5.643],[-76.042,5.577],[-76.093,5.455],[-76.166,5.409],[-76.183,5.352],[-76.098,5.175],[-76.076,5.036],[-76.17,4.889],[-76.299,4.764],[-76.317,4.679],[-76.427,4.582],[-76.456,4.421],[-76.547,4.392],[-76.496,4.32],[-76.497,4.238],[-76.443,4.188],[-76.575,4.056],[-76.654,4.063],[-76.743,3.995],[-76.893,4.042],[-76.957,4.123],[-77.066,4.104],[-77.155,4.183],[-77.221,4.168],[-77.254,4.242],[-77.236,4.265],[-77.337,4.269],[-77.387,4.347],[-77.313,4.471],[-77.333,4.471],[-77.319,4.684],[-77.299,4.656],[-77.292,4.682],[-77.326,4.753],[-77.258,4.704],[-77.349,4.854],[-77.373,5.149],[-77.346,5.245],[-77.381,5.375],[-77.409,5.386],[-77.381,5.403],[-77.462,5.501],[-77.559,5.503],[-77.491,5.595],[-77.405,5.628],[-77.333,5.615],[-77.246,5.734],[-77.353,6.026],[-77.367,5.999],[-77.484,6.189],[-77.483,6.294],[-77.415,6.239],[-77.381,6.301],[-77.399,6.388],[-77.36,6.39],[-77.381,6.445],[-77.345,6.566],[-77.415,6.636],[-77.411,6.694],[-77.463,6.721],[-77.538,6.664],[-77.532,6.712],[-77.593,6.828],[-77.671,6.88],[-77.696,6.849],[-77.665,7.016],[-77.696,7.075],[-77.696,7.047],[-77.896,7.235],[-77.82,7.477],[-77.755,7.486],[-77.731,7.53],[-77.764,7.706],[-77.74,7.719],[-77.68,7.671],[-77.613,7.537],[-77.58,7.528],[-77.34,7.707],[-77.38,7.774],[-77.3,7.902],[-77.163,7.939],[-77.317,8.251],[-77.374,8.289],[-77.422,8.456],[-77.489,8.474]],[[-77.435,4.153],[-77.36,4.221],[-77.285,4.211],[-77.299,4.179],[-77.35,4.195]],[[-77.353,4.265],[-77.272,4.258],[-77.303,4.218],[-77.333,4.245],[-77.55,4.205],[-77.5,4.261],[-77.436,4.258],[-77.463,4.286],[-77.428,4.286],[-77.452,4.292],[-77.415,4.321],[-77.428,4.341]]],GUA:[[[-67.065,1.173],[-67.098,1.253],[-67.074,1.541],[-67.117,1.71],[-67.382,2.123],[-67.44,2.14],[-67.593,2.055],[-67.821,1.784],[-67.929,1.741],[-68.032,1.778],[-68.111,1.942],[-68.177,1.973],[-68.192,2.015],[-68.28,1.829],[-68.163,1.721],[-69.352,1.72],[-69.542,1.773],[-69.841,1.708],[-70.05,1.781],[-70.164,1.885],[-70.103,2.122],[-69.994,2.213],[-70.037,2.277],[-70.285,2.258],[-70.304,2.226],[-70.407,2.263],[-70.493,2.245],[-70.503,2.276],[-70.622,2.328],[-70.747,2.529],[-70.909,2.611],[-70.5,2.785],[-70.359,2.861],[-70.281,2.942],[-70.292,3.03],[-70.263,3.063],[-70.309,3.084],[-70.203,3.196],[-70.164,3.186],[-70.16,3.228],[-70.129,3.204],[-70.142,3.276],[-70.116,3.29],[-70.151,3.348],[-70.12,3.417],[-70.069,3.425],[-70.055,3.485],[-70.083,3.525],[-69.963,3.505],[-69.894,3.566],[-69.867,3.531],[-69.849,3.559],[-69.722,3.569],[-69.658,3.532],[-69.649,3.595],[-69.611,3.619],[-69.612,3.686],[-69.474,3.716],[-69.431,3.686],[-69.302,3.7],[-69.28,3.729],[-69.184,3.652],[-69.14,3.675],[-69.106,3.656],[-69.09,3.609],[-69.041,3.655],[-68.962,3.641],[-68.938,3.707],[-68.804,3.69],[-68.81,3.728],[-68.744,3.736],[-68.74,3.773],[-68.689,3.798],[-68.546,3.796],[-68.438,3.873],[-68.445,3.913],[-68.373,3.924],[-68.356,4.02],[-68.268,4.003],[-68.252,3.943],[-68.188,3.973],[-68.183,3.922],[-68.093,4.005],[-68.049,3.956],[-68.013,3.998],[-67.999,3.936],[-67.951,3.957],[-67.877,3.923],[-67.797,3.954],[-67.717,4.04],[-67.632,3.762],[-67.5,3.718],[-67.404,3.504],[-67.305,3.426],[-67.396,3.267],[-67.839,2.886],[-67.856,2.79],[-67.751,2.842],[-67.69,2.806],[-67.627,2.813],[-67.576,2.691],[-67.5,2.675],[-67.325,2.475],[-67.19,2.394],[-67.174,2.336],[-67.217,2.266],[-67.178,2.154],[-67.115,2.103],[-67.133,1.991],[-67.067,1.894],[-66.934,1.502],[-66.933,1.425],[-66.884,1.35],[-66.901,1.289],[-66.875,1.223]]],VAU:[[[-69.841,1.708],[-69.852,1.059],[-69.75,1.091],[-69.716,1.059],[-69.478,1.061],[-69.418,1.029],[-69.339,1.064],[-69.233,.988],[-69.21,.908],[-69.152,.868],[-69.192,.729],[-69.141,.668],[-69.162,.631],[-69.297,.618],[-69.302,.657],[-69.363,.641],[-69.478,.733],[-69.594,.689],[-69.619,.651],[-69.695,.669],[-69.805,.607],[-70.054,.588],[-70.068,-.16],[-69.934,-.314],[-69.62,-.525],[-69.584,-.645],[-69.628,-.733],[-69.533,-.934],[-69.443,-1.008],[-69.448,-1.092],[-69.399,-1.183],[-69.421,-1.239],[-69.465,-1.18],[-69.564,-1.137],[-69.651,-1.16],[-69.649,-1.055],[-69.716,-.995],[-69.774,-1.044],[-69.865,-1.026],[-69.931,-1.055],[-69.947,-1.029],[-69.903,-.916],[-70.1,-.942],[-70.124,-.974],[-70.072,-1.044],[-70.138,-1.071],[-70.196,-1.023],[-70.186,-.956],[-70.242,-.988],[-70.28,-.934],[-70.213,-.852],[-70.273,-.752],[-70.235,-.72],[-70.244,-.564],[-70.305,-.534],[-70.216,-.423],[-70.28,-.405],[-70.33,-.434],[-70.334,-.472],[-70.448,-.466],[-70.501,-.36],[-70.567,-.36],[-70.741,-.279],[-70.787,-.322],[-70.847,-.321],[-70.984,.001],[-71.14,.038],[-71.174,.116],[-71.268,.098],[-71.421,.192],[-71.539,.178],[-71.689,.258],[-71.787,.373],[-71.847,.356],[-71.843,.417],[-71.936,.487],[-71.933,.555],[-71.995,.576],[-72.036,.664],[-71.757,.971],[-71.673,.982],[-71.61,1.043],[-71.553,1.161],[-71.505,1.115],[-71.552,1.262],[-71.405,1.599],[-71.391,1.732],[-71.264,1.673],[-70.905,1.919],[-70.655,1.904],[-70.444,1.988],[-70.202,2.031],[-70.105,2.101],[-70.157,1.869],[-70,1.755]]],AMA:[[[-69.421,-1.239],[-69.965,-4.236],[-70.031,-4.132],[-70.188,-4.029],[-70.217,-3.925],[-70.311,-3.829],[-70.378,-3.819],[-70.491,-3.878],[-70.734,-3.782],[-70.051,-2.715],[-70.095,-2.633],[-70.15,-2.669],[-70.184,-2.62],[-70.236,-2.625],[-70.274,-2.546],[-70.365,-2.558],[-70.358,-2.487],[-70.445,-2.499],[-70.579,-2.405],[-70.599,-2.447],[-70.648,-2.451],[-70.707,-2.328],[-70.788,-2.307],[-70.905,-2.211],[-71.021,-2.197],[-71.03,-2.264],[-71.12,-2.252],[-71.209,-2.339],[-71.315,-2.334],[-71.421,-2.376],[-71.412,-2.327],[-71.456,-2.255],[-71.498,-2.315],[-71.538,-2.223],[-71.679,-2.17],[-71.731,-2.19],[-71.746,-2.132],[-71.836,-2.18],[-71.949,-2.324],[-72.062,-2.32],[-72.176,-2.41],[-72.251,-2.396],[-72.284,-2.433],[-72.378,-2.451],[-72.644,-2.334],[-72.712,-2.422],[-72.734,-2.368],[-72.762,-2.402],[-72.805,-2.378],[-72.935,-2.425],[-72.988,-2.338],[-73.056,-2.3],[-73.084,-2.345],[-73.159,-2.293],[-73.198,-2.214],[-73.111,-2.073],[-73.169,-1.959],[-73.193,-1.789],[-73.257,-1.742],[-73.268,-1.772],[-73.351,-1.791],[-73.511,-1.699],[-73.529,-1.635],[-73.485,-1.572],[-73.497,-1.478],[-73.574,-1.417],[-73.563,-1.372],[-73.637,-1.255],[-73.755,-1.183],[-73.803,-1.224],[-73.857,-1.211],[-73.92,-1.114],[-73.981,-1.107],[-73.983,-1.066],[-74.037,-1.08],[-74.077,-.991],[-74.12,-1.021],[-74.267,-.972],[-74.344,-.859],[-74.289,-.836],[-74.303,-.785],[-74.385,-.722],[-74.365,-.676],[-74.415,-.564],[-73.864,-.393],[-73.714,-.387],[-73.554,-.521],[-73.389,-.531],[-73.332,-.507],[-73.165,-.608],[-73.081,-.594],[-72.997,-.527],[-72.885,-.602],[-72.75,-.559],[-72.55,-.683],[-72.422,-.557],[-72.325,-.629],[-72.28,-.621],[-72.242,-.587],[-72.232,-.467],[-72.129,-.326],[-72.037,-.26],[-71.774,-.225],[-71.689,-.086],[-71.39,.067],[-71.322,.133],[-71.252,.096],[-71.174,.116],[-71.14,.038],[-70.972,-.013],[-70.847,-.321],[-70.787,-.322],[-70.741,-.279],[-70.567,-.36],[-70.501,-.36],[-70.448,-.466],[-70.334,-.472],[-70.33,-.434],[-70.28,-.405],[-70.216,-.423],[-70.305,-.534],[-70.244,-.564],[-70.235,-.72],[-70.273,-.752],[-70.213,-.852],[-70.28,-.934],[-70.242,-.988],[-70.186,-.956],[-70.196,-1.023],[-70.138,-1.071],[-70.072,-1.044],[-70.124,-.974],[-70.1,-.942],[-69.903,-.916],[-69.947,-1.029],[-69.931,-1.055],[-69.865,-1.026],[-69.774,-1.044],[-69.716,-.995],[-69.649,-1.055],[-69.651,-1.16],[-69.564,-1.137],[-69.465,-1.18]]],LAG:[[[-71.328,11.85],[-71.991,11.649],[-72.267,11.155],[-72.499,11.121],[-72.576,10.957],[-72.683,10.856],[-72.754,10.675],[-72.915,10.428],[-73.14,10.404],[-73.181,10.457],[-73.075,10.63],[-73.25,10.734],[-73.285,10.852],[-73.606,10.846],[-73.65,11.01],[-73.638,11.139],[-73.582,11.191],[-73.566,11.277],[-73.292,11.294],[-72.741,11.708],[-72.433,11.796],[-72.263,11.886],[-72.139,12.105],[-72.171,12.234],[-71.97,12.255],[-72.015,12.194],[-71.967,12.153],[-71.938,12.166],[-71.868,12.208],[-71.871,12.256],[-71.961,12.283],[-71.829,12.376],[-71.809,12.372],[-71.843,12.338],[-71.803,12.324],[-71.733,12.41],[-71.694,12.365],[-71.631,12.427],[-71.679,12.417],[-71.659,12.44],[-71.694,12.427],[-71.686,12.455],[-71.735,12.414],[-71.697,12.464],[-71.511,12.443],[-71.227,12.305],[-71.107,12.075],[-71.138,12.016],[-71.299,11.92]]],CES:[[[-72.915,10.428],[-72.936,10.175],[-72.988,9.999],[-72.986,9.812],[-73.108,9.578],[-73.178,9.523],[-73.324,9.256],[-73.391,9.195],[-73.364,9.165],[-73.437,9.116],[-73.427,8.782],[-73.562,8.609],[-73.492,8.462],[-73.527,8.381],[-73.456,8.324],[-73.406,8.374],[-73.42,8.455],[-73.357,8.439],[-73.409,8.128],[-73.376,8.03],[-73.289,7.986],[-73.291,7.946],[-73.351,7.896],[-73.396,7.747],[-73.484,7.682],[-73.598,7.737],[-73.752,7.741],[-73.744,7.831],[-73.67,7.929],[-73.771,8.077],[-73.796,8.213],[-73.755,8.329],[-73.762,8.459],[-73.83,8.644],[-73.808,8.817],[-73.87,8.888],[-73.8,9.056],[-73.879,9.184],[-73.959,9.203],[-73.956,9.295],[-74.001,9.399],[-74.137,9.498],[-74.027,9.591],[-73.876,9.569],[-73.784,9.597],[-73.842,9.79],[-74.066,10.054],[-74.051,10.17],[-73.906,10.368],[-73.77,10.391],[-73.571,10.512],[-73.614,10.65],[-73.564,10.744],[-73.646,10.771],[-73.606,10.846],[-73.285,10.852],[-73.25,10.734],[-73.075,10.63],[-73.181,10.457],[-73.14,10.404]]],NSA:[[[-73.01,9.295],[-72.955,9.104],[-72.827,9.142],[-72.791,9.114],[-72.675,8.652],[-72.387,8.339],[-72.396,8.257],[-72.334,8.065],[-72.407,8.044],[-72.491,7.938],[-72.452,7.833],[-72.479,7.484],[-72.415,7.414],[-72.206,7.382],[-72.164,7.329],[-72.164,7.221],[-72.098,7.087],[-71.994,7.013],[-72.182,7.04],[-72.242,6.979],[-72.288,7.006],[-72.383,6.878],[-72.505,6.915],[-72.547,6.885],[-72.561,6.999],[-72.67,6.973],[-72.689,7.005],[-72.745,6.989],[-72.879,7.06],[-72.83,7.162],[-72.881,7.256],[-72.842,7.358],[-72.903,7.476],[-72.984,7.547],[-72.991,7.613],[-73.216,7.63],[-73.261,7.545],[-73.36,7.55],[-73.497,7.601],[-73.64,7.745],[-73.505,7.679],[-73.453,7.696],[-73.366,7.792],[-73.351,7.896],[-73.287,7.96],[-73.319,8.012],[-73.376,8.03],[-73.409,8.128],[-73.357,8.439],[-73.42,8.455],[-73.406,8.374],[-73.462,8.328],[-73.529,8.385],[-73.492,8.462],[-73.562,8.588],[-73.547,8.645],[-73.427,8.782],[-73.437,9.116],[-73.408,9.155],[-73.212,9.173]]],ARA:[[[-71.964,7.006],[-71.848,6.984],[-71.774,7.029],[-71.62,7.052],[-71.468,7.012],[-71.293,7.026],[-71.276,6.984],[-71.184,6.963],[-71.136,6.992],[-71.011,6.991],[-70.896,7.069],[-70.703,7.1],[-70.579,7.086],[-70.511,7.01],[-70.319,6.938],[-70.129,6.973],[-69.432,6.122],[-69.532,6.062],[-69.785,6.062],[-69.856,6.026],[-70.165,6.268],[-70.348,6.279],[-70.505,6.225],[-70.727,6.209],[-71.207,6.274],[-71.462,6.199],[-71.722,6.2],[-72.156,6.074],[-72.26,6.138],[-72.351,6.298],[-72.273,6.432],[-72.236,6.426],[-72.136,6.504],[-72.102,6.729]]],BOY:[[[-71.994,7.013],[-71.965,7.001],[-72.102,6.729],[-72.136,6.504],[-72.282,6.422],[-72.416,6.204],[-72.341,6.079],[-72.393,5.901],[-72.447,5.854],[-72.311,5.774],[-72.238,5.683],[-72.319,5.506],[-72.421,5.558],[-72.69,5.278],[-72.808,5.384],[-72.858,5.346],[-72.938,5.24],[-72.953,5.16],[-72.906,5.083],[-72.974,4.979],[-73.031,4.985],[-73.069,4.811],[-73.053,4.735],[-73.113,4.664],[-73.218,4.678],[-73.228,4.724],[-73.296,4.73],[-73.368,4.798],[-73.403,4.871],[-73.523,4.888],[-73.545,4.919],[-73.476,5.066],[-73.522,5.237],[-73.585,5.305],[-73.59,5.386],[-73.654,5.462],[-73.792,5.508],[-73.813,5.562],[-74,5.374],[-74.089,5.42],[-74.098,5.456],[-74.25,5.491],[-74.314,5.614],[-74.288,5.682],[-74.339,5.826],[-74.441,5.767],[-74.534,5.791],[-74.646,5.753],[-74.662,5.772],[-74.591,5.918],[-74.605,5.978],[-74.574,6.002],[-74.605,6.136],[-74.567,6.241],[-74.519,6.282],[-74.42,6.074],[-74.357,6.039],[-74.29,6.071],[-74.27,6.05],[-74.239,5.982],[-74.257,5.848],[-74.175,5.901],[-73.973,5.733],[-73.894,5.747],[-73.879,5.711],[-73.737,5.761],[-73.649,5.715],[-73.589,5.989],[-73.499,6.107],[-73.382,6.001],[-73.401,5.922],[-73.472,5.848],[-73.403,5.756],[-73.351,5.863],[-73.286,5.856],[-73.219,5.982],[-73.017,5.941],[-72.894,6.123],[-72.817,6.153],[-72.755,6.23],[-72.733,6.457],[-72.792,6.567],[-72.709,6.529],[-72.662,6.435],[-72.551,6.49],[-72.477,6.76],[-72.505,6.915],[-72.383,6.878],[-72.288,7.006],[-72.242,6.979],[-72.182,7.04]]],VID:[[[-67.456,6.193],[-67.491,6.114],[-67.429,6.038],[-67.422,5.978],[-67.625,5.785],[-67.649,5.656],[-67.617,5.542],[-67.652,5.478],[-67.81,5.379],[-67.844,5.297],[-67.815,5.21],[-67.827,5.12],[-67.793,5.063],[-67.875,4.533],[-67.793,4.429],[-67.799,4.235],[-67.714,4.056],[-67.797,3.954],[-67.838,3.924],[-67.951,3.957],[-67.999,3.936],[-68.013,3.998],[-68.049,3.956],[-68.093,4.005],[-68.169,3.92],[-68.188,3.973],[-68.252,3.943],[-68.268,4.003],[-68.356,4.02],[-68.373,3.924],[-68.445,3.913],[-68.438,3.873],[-68.546,3.796],[-68.689,3.798],[-68.74,3.773],[-68.744,3.736],[-68.81,3.728],[-68.804,3.69],[-68.938,3.707],[-68.962,3.641],[-69.041,3.655],[-69.09,3.609],[-69.106,3.656],[-69.14,3.675],[-69.184,3.652],[-69.28,3.729],[-69.302,3.7],[-69.431,3.686],[-69.474,3.716],[-69.603,3.692],[-69.658,3.532],[-69.722,3.569],[-69.849,3.559],[-69.867,3.531],[-69.894,3.566],[-69.963,3.505],[-70.083,3.525],[-70.055,3.485],[-70.069,3.425],[-70.12,3.417],[-70.151,3.348],[-70.116,3.29],[-70.142,3.276],[-70.129,3.204],[-70.16,3.228],[-70.164,3.186],[-70.203,3.196],[-70.309,3.084],[-70.263,3.063],[-70.292,3.03],[-70.275,2.96],[-70.383,2.847],[-70.5,2.785],[-70.695,2.869],[-70.686,2.823],[-70.735,2.783],[-70.748,2.814],[-70.811,2.792],[-70.962,2.866],[-70.98,2.813],[-70.987,2.855],[-71.064,2.869],[-71.06,4.919],[-70.96,5.118],[-70.696,5.314],[-70.679,5.389],[-70.449,5.533],[-70.123,5.621],[-69.987,5.779],[-69.899,5.971],[-69.817,6.055],[-69.532,6.062],[-69.331,6.156],[-69.246,6.081],[-69.061,6.218],[-68.635,6.136],[-68.449,6.195],[-68.304,6.177],[-68.147,6.224],[-68.019,6.212],[-67.924,6.235],[-67.827,6.313],[-67.574,6.266]]],CAU:[[[-77.902,2.696],[-77.785,2.594],[-77.888,2.594],[-77.868,2.64],[-77.914,2.659]],[[-77.806,2.662],[-77.759,2.603],[-77.847,2.648],[-77.883,2.725],[-77.847,2.724]],[[-78.074,2.647],[-77.95,2.675],[-77.888,2.635],[-77.904,2.58],[-77.76,2.592],[-77.812,2.764],[-77.734,2.786],[-77.786,2.795],[-77.765,2.816],[-77.689,2.792],[-77.735,2.822],[-77.708,2.848],[-77.668,2.867],[-77.642,2.846],[-77.658,2.877],[-77.709,2.861],[-77.716,2.898],[-77.696,2.929],[-77.64,2.9],[-77.627,2.991],[-77.722,2.982],[-77.54,3.197],[-77.48,3.227],[-77.542,3.246],[-77.465,3.302],[-77.372,3.17],[-77.319,3.175],[-77.261,3.124],[-77.11,3.192],[-76.87,3.093],[-76.779,3.184],[-76.673,3.108],[-76.553,3.11],[-76.448,3.204],[-76.463,3.285],[-76.437,3.318],[-76.076,3.213],[-76.113,3.095],[-76.045,3.036],[-76.024,2.912],[-75.781,2.67],[-75.823,2.53],[-75.795,2.475],[-75.878,2.427],[-75.966,2.491],[-76.05,2.421],[-76.234,2.352],[-76.379,2.42],[-76.393,2.367],[-76.357,2.272],[-76.417,2.131],[-76.551,2.122],[-76.601,1.959],[-76.577,1.88],[-76.382,1.659],[-76.145,1.576],[-76.282,1.34],[-76.297,1.196],[-76.255,1.138],[-76.16,1.133],[-76.061,1.044],[-76.078,1.021],[-76.21,.972],[-76.351,.977],[-76.512,1.039],[-76.546,1.118],[-76.52,1.302],[-76.588,1.407],[-76.654,1.438],[-76.773,1.314],[-76.912,1.313],[-76.924,1.503],[-76.844,1.599],[-76.924,1.72],[-77.099,1.668],[-77.325,1.689],[-77.283,1.856],[-77.199,1.961],[-77.326,2.062],[-77.313,2.171],[-77.446,2.221],[-77.703,2.143],[-77.84,2.177],[-77.949,2.382],[-77.953,2.556]],[[-78.187,2.99],[-78.164,3.002],[-78.167,2.96],[-78.22,2.934]]],VAC:[[[-77.465,3.302],[-77.469,3.345],[-77.381,3.388],[-77.319,3.32],[-77.367,3.402],[-77.353,3.43],[-77.333,3.412],[-77.333,3.512],[-77.264,3.471],[-77.299,3.512],[-77.275,3.533],[-77.322,3.548],[-77.278,3.546],[-77.285,3.581],[-77.21,3.581],[-77.189,3.663],[-77.118,3.678],[-77.171,3.677],[-77.126,3.717],[-77.185,3.704],[-77.201,3.743],[-77.126,3.734],[-77.175,3.758],[-77.126,3.779],[-77.15,3.814],[-77.12,3.799],[-77.114,3.853],[-77.032,3.916],[-77.126,3.93],[-77.123,3.886],[-77.181,3.853],[-77.292,3.861],[-77.272,3.885],[-77.312,3.908],[-77.3,3.969],[-77.21,3.977],[-77.244,3.977],[-77.189,4.067],[-77.264,4.108],[-77.264,4.067],[-77.319,4.053],[-77.362,3.928],[-77.431,4.013],[-77.408,4.046],[-77.435,4.153],[-77.35,4.195],[-77.299,4.179],[-77.254,4.242],[-77.221,4.168],[-77.155,4.183],[-77.066,4.104],[-76.957,4.123],[-76.893,4.042],[-76.761,3.996],[-76.654,4.063],[-76.575,4.056],[-76.44,4.201],[-76.497,4.238],[-76.496,4.32],[-76.546,4.395],[-76.456,4.421],[-76.427,4.582],[-76.317,4.679],[-76.299,4.764],[-76.17,4.889],[-76.076,5.036],[-75.981,4.873],[-75.922,4.872],[-75.919,4.77],[-75.852,4.777],[-75.854,4.732],[-75.714,4.713],[-75.716,4.659],[-75.825,4.664],[-75.862,4.613],[-75.89,4.424],[-75.809,4.397],[-75.788,4.351],[-75.838,4.122],[-75.745,4.042],[-75.796,4.008],[-75.989,3.647],[-76.076,3.213],[-76.437,3.318],[-76.463,3.285],[-76.448,3.204],[-76.553,3.11],[-76.673,3.108],[-76.779,3.184],[-76.87,3.093],[-77.11,3.192],[-77.261,3.124],[-77.319,3.175],[-77.372,3.17]]],ANT:[[[-76.985,8.256],[-76.962,8.267],[-76.963,8.204],[-76.918,8.189],[-76.943,8.129],[-76.832,8.137],[-76.847,8.096],[-76.825,8.103],[-76.86,8.083],[-76.839,8.055],[-76.866,8.062],[-76.832,8.027],[-76.908,8.044],[-76.934,7.965],[-76.854,7.913],[-76.757,7.924],[-76.731,8.051],[-76.759,8.115],[-76.775,8.417],[-76.839,8.5],[-76.947,8.545],[-76.894,8.62],[-76.66,8.687],[-76.647,8.747],[-76.56,8.775],[-76.445,8.87],[-76.346,8.675],[-76.229,8.578],[-76.214,8.453],[-76.419,8.099],[-76.419,7.979],[-76.505,7.741],[-76.498,7.6],[-76.408,7.38],[-75.857,7.367],[-75.769,7.499],[-75.59,7.57],[-75.459,7.808],[-75.229,8.046],[-74.943,8.073],[-74.835,8.189],[-74.552,7.929],[-74.522,7.772],[-74.481,7.724],[-74.574,7.606],[-74.563,7.424],[-74.508,7.363],[-74.469,7.361],[-74.364,7.489],[-74.347,7.433],[-74.396,7.343],[-74.405,7.2],[-74.344,7.01],[-74.253,6.996],[-73.93,7.301],[-73.927,7.126],[-73.888,7.02],[-74.016,6.928],[-74.109,6.79],[-74.293,6.654],[-74.386,6.626],[-74.406,6.475],[-74.379,6.423],[-74.58,6.216],[-74.605,6.136],[-74.574,6.002],[-74.605,5.978],[-74.591,5.918],[-74.662,5.772],[-74.715,5.773],[-74.744,5.7],[-74.777,5.69],[-74.867,5.744],[-75.091,5.66],[-75.092,5.596],[-75.134,5.535],[-75.216,5.503],[-75.276,5.434],[-75.291,5.474],[-75.318,5.464],[-75.385,5.674],[-75.426,5.694],[-75.487,5.67],[-75.601,5.735],[-75.586,5.519],[-75.725,5.559],[-75.858,5.489],[-75.925,5.494],[-76.098,5.643],[-76.088,5.728],[-76.136,5.837],[-76.111,5.976],[-76.217,6.035],[-76.258,6.174],[-76.714,6.178],[-76.798,6.301],[-76.788,6.483],[-76.893,6.582],[-76.866,6.64],[-76.901,6.65],[-76.906,6.694],[-76.932,6.672],[-76.97,6.705],[-76.949,6.732],[-76.973,6.81],[-76.811,6.863],[-76.817,7.008],[-76.683,7.026],[-76.546,6.991],[-76.505,7.074],[-76.508,7.186],[-76.543,7.267],[-76.692,7.354],[-76.877,7.565],[-77.126,7.781],[-77.12,7.842],[-77.022,7.898],[-76.96,8.065]]],COR:[[[-76.445,8.87],[-76.427,8.911],[-76.324,8.941],[-76.264,8.996],[-76.168,9.247],[-76.117,9.266],[-76.096,9.333],[-75.977,9.383],[-75.944,9.441],[-75.811,9.444],[-75.798,9.418],[-75.853,9.412],[-75.812,9.392],[-75.698,9.417],[-75.699,9.354],[-75.465,9.238],[-75.43,9.153],[-75.213,9.042],[-75.209,8.924],[-75.357,8.842],[-75.305,8.491],[-75.184,8.402],[-74.943,8.486],[-74.809,8.351],[-74.801,8.25],[-74.943,8.073],[-75.229,8.046],[-75.459,7.808],[-75.59,7.57],[-75.769,7.499],[-75.857,7.367],[-76.408,7.38],[-76.498,7.6],[-76.505,7.741],[-76.419,7.979],[-76.419,8.099],[-76.214,8.453],[-76.229,8.578],[-76.346,8.675]]],SUC:[[[-75.698,9.417],[-75.621,9.453],[-75.576,9.621],[-75.618,9.689],[-75.705,9.701],[-75.64,9.783],[-75.582,10.092],[-75.486,10.143],[-75.537,10.047],[-75.476,10.04],[-75.478,9.915],[-75.327,9.881],[-75.374,9.64],[-75.298,9.678],[-75.183,9.643],[-75.068,9.54],[-75.008,9.531],[-75.02,9.468],[-74.942,9.469],[-74.904,9.437],[-74.941,9.347],[-74.9,9.177],[-74.825,9.076],[-74.659,8.966],[-74.542,8.815],[-74.603,8.727],[-74.551,8.463],[-74.636,8.332],[-74.805,8.28],[-74.809,8.351],[-74.943,8.486],[-75.184,8.402],[-75.295,8.481],[-75.357,8.842],[-75.209,8.924],[-75.213,9.042],[-75.43,9.153],[-75.465,9.238],[-75.699,9.354]]],BOL:[[[-75.582,10.092],[-75.531,10.241],[-75.704,10.134],[-75.592,10.303],[-75.584,10.282],[-75.516,10.319],[-75.524,10.392],[-75.551,10.419],[-75.578,10.398],[-75.503,10.488],[-75.522,10.433],[-75.493,10.435],[-75.525,10.567],[-75.404,10.68],[-75.258,10.737],[-75.263,10.674],[-75.227,10.628],[-75.254,10.497],[-75.175,10.479],[-75.133,10.403],[-75.077,10.414],[-74.983,10.343],[-74.917,10.267],[-74.943,10.137],[-74.808,10.034],[-74.812,9.985],[-74.879,9.915],[-74.874,9.849],[-74.815,9.769],[-74.828,9.686],[-74.781,9.631],[-74.8,9.449],[-74.636,9.382],[-74.533,9.243],[-74.431,9.267],[-74.413,9.227],[-74.312,9.214],[-74.295,9.166],[-74.238,9.154],[-74.153,9.049],[-74.091,9.029],[-74.043,9.055],[-73.984,8.989],[-73.872,8.973],[-73.882,8.914],[-73.808,8.817],[-73.83,8.644],[-73.755,8.389],[-73.786,8.161],[-73.855,8.105],[-73.872,8.045],[-73.817,7.801],[-73.83,7.61],[-73.913,7.495],[-73.899,7.421],[-73.93,7.301],[-74.253,6.996],[-74.344,7.01],[-74.398,7.169],[-74.396,7.343],[-74.347,7.433],[-74.364,7.489],[-74.489,7.358],[-74.582,7.467],[-74.574,7.606],[-74.481,7.724],[-74.522,7.772],[-74.552,7.929],[-74.835,8.189],[-74.805,8.28],[-74.657,8.317],[-74.604,8.405],[-74.568,8.413],[-74.562,8.57],[-74.603,8.727],[-74.542,8.815],[-74.659,8.966],[-74.825,9.076],[-74.9,9.177],[-74.941,9.347],[-74.904,9.437],[-74.942,9.469],[-75.02,9.468],[-75.008,9.531],[-75.068,9.54],[-75.183,9.643],[-75.298,9.678],[-75.374,9.64],[-75.327,9.881],[-75.478,9.915],[-75.476,10.04],[-75.537,10.047],[-75.486,10.143]],[[-75.23,10.763],[-75.27,10.759],[-75.267,10.795],[-75.229,10.811]],[[-75.587,10.368],[-75.535,10.351],[-75.591,10.319]]],ATL:[[[-75.256,10.709],[-75.256,10.707],[-75.25,10.707],[-75.222,10.735],[-75.23,10.758],[-75.23,10.763],[-75.222,10.779],[-75.225,10.804],[-75.229,10.811],[-75.216,10.827],[-75.171,10.839],[-75.108,10.88],[-75.07,10.89],[-75.05,10.901],[-75.036,10.917],[-75.037,10.933],[-75.024,10.974],[-75,10.986],[-74.982,10.987],[-74.963,10.995],[-74.95,11.009],[-74.926,11.029],[-74.924,11.046],[-74.896,11.046],[-74.862,11.049],[-74.845,11.062],[-74.847,11.088],[-74.838,11.073],[-74.797,11.036],[-74.774,11.01],[-74.766,10.995],[-74.759,10.954],[-74.75,10.941],[-74.729,10.919],[-74.725,10.9],[-74.738,10.864],[-74.742,10.841],[-74.741,10.828],[-74.723,10.775],[-74.722,10.755],[-74.729,10.669],[-74.726,10.605],[-74.729,10.584],[-74.748,10.55],[-74.807,10.51],[-74.825,10.474],[-74.83,10.428],[-74.836,10.406],[-74.864,10.37],[-74.917,10.267],[-74.983,10.343],[-75.008,10.364],[-75.031,10.37],[-75.077,10.414],[-75.133,10.403],[-75.162,10.448],[-75.177,10.457],[-75.169,10.469],[-75.171,10.476],[-75.188,10.482],[-75.205,10.485],[-75.244,10.488],[-75.254,10.497],[-75.254,10.501],[-75.264,10.518],[-75.266,10.531],[-75.255,10.569],[-75.253,10.583],[-75.23,10.6],[-75.228,10.607],[-75.227,10.628],[-75.234,10.647],[-75.263,10.674],[-75.264,10.694]]],MAG:[[[-74.847,11.088],[-74.844,11.11],[-74.523,10.996],[-74.298,10.991],[-74.492,10.979],[-74.517,10.927],[-74.482,10.851],[-74.525,10.883],[-74.597,10.868],[-74.598,10.782],[-74.564,10.831],[-74.544,10.762],[-74.5,10.765],[-74.51,10.845],[-74.477,10.828],[-74.457,10.748],[-74.402,10.748],[-74.362,10.776],[-74.218,11.079],[-74.234,11.241],[-74.153,11.344],[-74.139,11.324],[-74.112,11.358],[-74.084,11.331],[-74.005,11.355],[-73.826,11.277],[-73.566,11.277],[-73.582,11.191],[-73.638,11.139],[-73.651,11],[-73.606,10.846],[-73.646,10.771],[-73.564,10.744],[-73.614,10.65],[-73.571,10.512],[-73.77,10.391],[-73.92,10.357],[-74.051,10.17],[-74.069,10.079],[-74.008,9.958],[-73.842,9.79],[-73.784,9.597],[-73.876,9.569],[-74.027,9.591],[-74.137,9.498],[-74.001,9.399],[-73.956,9.295],[-73.959,9.203],[-73.879,9.184],[-73.8,9.056],[-73.87,8.888],[-73.872,8.973],[-73.984,8.989],[-74.043,9.055],[-74.091,9.029],[-74.153,9.049],[-74.238,9.154],[-74.295,9.166],[-74.312,9.214],[-74.413,9.227],[-74.431,9.267],[-74.533,9.243],[-74.636,9.382],[-74.8,9.449],[-74.781,9.631],[-74.828,9.686],[-74.815,9.769],[-74.874,9.849],[-74.879,9.915],[-74.804,10.025],[-74.948,10.166],[-74.807,10.51],[-74.726,10.605],[-74.729,10.919]]],SAP:[[[-81.711,12.523],[-81.72,12.543],[-81.717,12.563],[-81.706,12.58],[-81.691,12.591],[-81.686,12.58],[-81.705,12.504],[-81.717,12.502],[-81.724,12.512]],[[-81.383,13.319],[-81.386,13.341],[-81.379,13.363],[-81.365,13.374],[-81.351,13.366],[-81.346,13.349],[-81.352,13.334],[-81.365,13.324]]],CAQ:[[[-75.156,2.524],[-75.003,2.638],[-75.053,2.768],[-74.923,2.942],[-74.713,2.897],[-74.596,2.721],[-74.659,2.383],[-74.646,2.318],[-74.544,2.182],[-74.616,2.043],[-74.607,1.962],[-74.551,1.871],[-73.918,1.635],[-73.675,1.625],[-73.443,1.302],[-73.426,1.209],[-73.135,.942],[-73.063,.925],[-73.011,.948],[-72.893,1.047],[-72.871,1.158],[-72.826,1.195],[-72.761,1.153],[-72.739,1.197],[-72.671,1.191],[-72.428,1.042],[-72.403,.947],[-72.362,.933],[-72.347,.877],[-72.312,.884],[-72.312,.814],[-72.238,.737],[-72.152,.728],[-72.02,.655],[-71.995,.576],[-71.933,.555],[-71.936,.487],[-71.843,.417],[-71.847,.356],[-71.787,.373],[-71.689,.258],[-71.539,.178],[-71.421,.192],[-71.322,.133],[-71.39,.067],[-71.689,-.086],[-71.774,-.225],[-72.012,-.248],[-72.129,-.326],[-72.232,-.467],[-72.242,-.587],[-72.28,-.621],[-72.325,-.629],[-72.422,-.557],[-72.564,-.685],[-72.75,-.559],[-72.885,-.602],[-72.997,-.527],[-73.081,-.594],[-73.165,-.608],[-73.332,-.507],[-73.389,-.531],[-73.554,-.521],[-73.696,-.394],[-73.787,-.407],[-73.942,-.37],[-74.117,-.246],[-74.24,-.228],[-74.328,-.123],[-74.399,-.132],[-74.43,-.083],[-74.47,-.126],[-74.593,-.102],[-74.61,-.064],[-74.664,-.054],[-74.683,.151],[-74.743,.2],[-74.962,.271],[-74.996,.47],[-75.072,.473],[-75.096,.507],[-75.187,.496],[-75.263,.729],[-75.459,.749],[-75.6,.847],[-75.828,.879],[-75.933,1.031],[-76.061,1.044],[-76.16,1.133],[-76.255,1.138],[-76.295,1.185],[-76.282,1.34],[-76.165,1.563],[-75.981,1.564],[-75.841,1.681],[-75.551,2.033],[-75.421,2.247],[-75.306,2.345],[-75.231,2.531]]],HUI:[[[-74.898,2.951],[-74.977,2.892],[-75.053,2.768],[-75.003,2.638],[-75.122,2.534],[-75.231,2.531],[-75.306,2.345],[-75.421,2.247],[-75.551,2.033],[-75.96,1.573],[-76.145,1.576],[-76.347,1.639],[-76.577,1.88],[-76.601,1.959],[-76.562,2.024],[-76.567,2.1],[-76.537,2.129],[-76.419,2.126],[-76.357,2.272],[-76.393,2.367],[-76.379,2.42],[-76.234,2.352],[-76.05,2.421],[-75.966,2.491],[-75.878,2.427],[-75.795,2.475],[-75.823,2.53],[-75.781,2.67],[-75.806,2.72],[-76.031,2.93],[-75.974,2.948],[-75.812,2.892],[-75.628,3.09],[-75.478,3.361],[-75.355,3.409],[-75.258,3.374],[-75.213,3.41],[-75.178,3.389],[-75.143,3.432],[-75.036,3.434],[-75.068,3.301],[-74.909,3.29],[-74.777,3.441],[-74.728,3.609],[-74.564,3.772],[-74.494,3.704],[-74.498,3.675],[-74.616,3.485],[-74.652,3.26],[-74.825,3.107]]],GUV:[[[-73.083,.924],[-73.176,.968],[-73.426,1.209],[-73.443,1.302],[-73.665,1.584],[-73.66,2.253],[-73.598,2.386],[-73.455,2.347],[-73.445,2.386],[-73.427,2.331],[-73.25,2.344],[-73.215,2.388],[-73.145,2.362],[-73.124,2.394],[-73.021,2.411],[-72.93,2.468],[-72.938,2.514],[-72.82,2.597],[-72.737,2.56],[-72.67,2.614],[-72.642,2.563],[-72.61,2.621],[-72.577,2.58],[-72.573,2.629],[-72.536,2.642],[-72.554,2.675],[-72.507,2.665],[-72.367,2.738],[-72.31,2.717],[-72.284,2.752],[-72.252,2.698],[-72.248,2.755],[-72.193,2.773],[-72.181,2.854],[-72.121,2.867],[-71.98,2.799],[-71.792,2.861],[-71.759,2.817],[-71.743,2.882],[-71.683,2.84],[-71.65,2.863],[-71.623,2.816],[-71.443,2.876],[-71.382,2.846],[-71.357,2.875],[-71.33,2.858],[-71.293,2.905],[-71.225,2.855],[-71.169,2.884],[-71.041,2.873],[-70.987,2.855],[-70.98,2.813],[-70.97,2.865],[-70.924,2.828],[-70.904,2.858],[-70.89,2.816],[-70.849,2.829],[-70.811,2.792],[-70.748,2.814],[-70.735,2.783],[-70.686,2.823],[-70.695,2.869],[-70.65,2.832],[-70.593,2.842],[-70.5,2.785],[-70.909,2.602],[-70.747,2.529],[-70.622,2.328],[-70.503,2.276],[-70.493,2.245],[-70.407,2.263],[-70.304,2.226],[-70.285,2.258],[-70.051,2.287],[-69.995,2.22],[-70.202,2.031],[-70.444,1.988],[-70.673,1.901],[-70.905,1.919],[-71.264,1.673],[-71.391,1.732],[-71.405,1.599],[-71.552,1.262],[-71.505,1.115],[-71.553,1.161],[-71.61,1.043],[-71.673,.982],[-71.757,.971],[-72.036,.664],[-72.152,.728],[-72.238,.737],[-72.312,.814],[-72.312,.884],[-72.347,.877],[-72.362,.933],[-72.403,.947],[-72.428,1.042],[-72.703,1.204],[-72.761,1.153],[-72.818,1.198],[-72.858,1.174],[-72.893,1.047],[-73.033,.932]]],CAL:[[[-74.662,5.772],[-74.632,5.703],[-74.66,5.574],[-74.641,5.563],[-74.678,5.549],[-74.66,5.458],[-74.749,5.291],[-74.833,5.314],[-75.013,5.294],[-75.063,5.269],[-75.125,5.164],[-75.294,5.132],[-75.348,5.06],[-75.317,5.027],[-75.354,4.939],[-75.331,4.879],[-75.378,4.8],[-75.492,4.919],[-75.611,4.934],[-75.638,4.974],[-75.706,4.949],[-75.748,5.045],[-75.819,4.92],[-75.896,4.973],[-75.927,5.043],[-75.888,5.124],[-75.838,5.111],[-75.804,5.208],[-75.817,5.272],[-75.692,5.257],[-75.644,5.304],[-75.719,5.396],[-75.856,5.374],[-75.858,5.489],[-75.725,5.559],[-75.586,5.519],[-75.613,5.735],[-75.487,5.67],[-75.426,5.694],[-75.385,5.674],[-75.318,5.464],[-75.291,5.474],[-75.276,5.434],[-75.216,5.503],[-75.134,5.535],[-75.092,5.596],[-75.091,5.66],[-74.867,5.744],[-74.777,5.69],[-74.744,5.7],[-74.715,5.773]]],CAS:[[[-72.322,6.351],[-72.351,6.288],[-72.323,6.226],[-72.246,6.127],[-72.131,6.069],[-71.946,6.15],[-71.722,6.2],[-71.462,6.199],[-71.207,6.274],[-70.96,6.222],[-70.672,6.209],[-70.348,6.279],[-70.118,6.25],[-69.856,6.026],[-70.091,5.645],[-70.185,5.587],[-70.449,5.533],[-70.662,5.405],[-70.696,5.314],[-70.96,5.118],[-71.049,4.93],[-71.215,4.816],[-71.809,4.578],[-72.012,4.399],[-72.07,4.394],[-72.15,4.451],[-72.323,4.41],[-72.367,4.344],[-72.433,4.355],[-72.505,4.321],[-72.56,4.355],[-72.595,4.306],[-72.718,4.298],[-73.041,4.694],[-73.066,4.83],[-73.031,4.985],[-72.974,4.979],[-72.906,5.083],[-72.953,5.16],[-72.938,5.24],[-72.858,5.346],[-72.808,5.384],[-72.69,5.278],[-72.421,5.558],[-72.319,5.506],[-72.238,5.683],[-72.448,5.874],[-72.393,5.901],[-72.341,6.079],[-72.416,6.204]]],MET:[[[-74.898,2.951],[-74.825,3.107],[-74.652,3.26],[-74.616,3.485],[-74.494,3.704],[-74.428,3.68],[-74.224,4.01],[-74.123,4.005],[-73.919,4.154],[-73.752,4.202],[-73.811,4.421],[-73.71,4.518],[-73.622,4.484],[-73.528,4.3],[-73.366,4.322],[-73.221,4.283],[-73.144,4.226],[-73.053,4.735],[-72.927,4.525],[-72.726,4.301],[-72.595,4.306],[-72.56,4.355],[-72.505,4.321],[-72.433,4.355],[-72.367,4.344],[-72.323,4.41],[-72.15,4.451],[-72.05,4.388],[-71.974,4.422],[-71.809,4.578],[-71.215,4.816],[-71.06,4.919],[-71.064,2.869],[-71.169,2.884],[-71.225,2.855],[-71.303,2.905],[-71.33,2.858],[-71.357,2.875],[-71.382,2.846],[-71.443,2.876],[-71.623,2.816],[-71.65,2.863],[-71.683,2.84],[-71.743,2.882],[-71.759,2.817],[-71.792,2.861],[-71.98,2.799],[-72.121,2.867],[-72.192,2.848],[-72.193,2.773],[-72.248,2.755],[-72.252,2.698],[-72.284,2.752],[-72.31,2.717],[-72.367,2.738],[-72.507,2.665],[-72.554,2.675],[-72.536,2.642],[-72.573,2.629],[-72.577,2.58],[-72.61,2.621],[-72.642,2.563],[-72.67,2.614],[-72.737,2.56],[-72.82,2.597],[-72.938,2.514],[-72.93,2.468],[-73.021,2.411],[-73.124,2.394],[-73.145,2.362],[-73.215,2.388],[-73.25,2.344],[-73.427,2.331],[-73.445,2.386],[-73.455,2.347],[-73.607,2.383],[-73.66,2.253],[-73.675,1.625],[-73.918,1.635],[-74.551,1.871],[-74.607,1.962],[-74.616,2.043],[-74.544,2.182],[-74.646,2.318],[-74.659,2.383],[-74.596,2.721],[-74.713,2.897]]],DC:[[[-74.154,4.007],[-74.208,4.02],[-74.224,4.01],[-74.243,3.969],[-74.256,3.948],[-74.31,3.887],[-74.309,3.865],[-74.317,3.843],[-74.337,3.81],[-74.402,3.731],[-74.415,3.702],[-74.422,3.693],[-74.428,3.68],[-74.436,3.675],[-74.465,3.678],[-74.494,3.704],[-74.421,3.805],[-74.396,3.851],[-74.37,3.909],[-74.361,3.945],[-74.363,3.967],[-74.37,3.987],[-74.372,4.034],[-74.342,4.113],[-74.328,4.126],[-74.297,4.106],[-74.273,4.099],[-74.267,4.101],[-74.263,4.109],[-74.25,4.153],[-74.251,4.196],[-74.231,4.22],[-74.214,4.256],[-74.203,4.34],[-74.192,4.377],[-74.192,4.394],[-74.196,4.401],[-74.216,4.399],[-74.179,4.501],[-74.177,4.541],[-74.189,4.582],[-74.195,4.592],[-74.212,4.606],[-74.225,4.629],[-74.198,4.65],[-74.172,4.662],[-74.166,4.668],[-74.161,4.676],[-74.162,4.68],[-74.164,4.683],[-74.174,4.683],[-74.175,4.699],[-74.157,4.711],[-74.151,4.726],[-74.134,4.731],[-74.111,4.784],[-74.104,4.792],[-74.09,4.799],[-74.085,4.807],[-74.082,4.813],[-74.081,4.825],[-74.085,4.833],[-74.081,4.836],[-74.067,4.829],[-74.039,4.827],[-74.011,4.815],[-74.017,4.791],[-74.019,4.772],[-74.016,4.691],[-74.014,4.682],[-74.016,4.671],[-74.026,4.664],[-74.03,4.658],[-74.031,4.651],[-74.029,4.643],[-74.014,4.631],[-73.995,4.632],[-74.014,4.567],[-74.029,4.559],[-74.035,4.553],[-74.088,4.467],[-74.106,4.453],[-74.113,4.444],[-74.116,4.43],[-74.116,4.405],[-74.103,4.372],[-74.108,4.342],[-74.149,4.277],[-74.153,4.249],[-74.139,4.209],[-74.115,4.181],[-74.104,4.163],[-74.094,4.142],[-74.095,4.132],[-74.104,4.118],[-74.129,4.097],[-74.133,4.088],[-74.136,4.056]]],SAN:[[[-73.625,7.735],[-73.497,7.601],[-73.36,7.55],[-73.261,7.545],[-73.216,7.63],[-72.991,7.613],[-72.984,7.547],[-72.903,7.476],[-72.842,7.358],[-72.881,7.256],[-72.83,7.162],[-72.879,7.06],[-72.745,6.989],[-72.689,7.005],[-72.67,6.973],[-72.561,6.999],[-72.547,6.885],[-72.505,6.915],[-72.478,6.844],[-72.481,6.722],[-72.542,6.503],[-72.617,6.438],[-72.662,6.435],[-72.709,6.529],[-72.792,6.567],[-72.733,6.457],[-72.748,6.241],[-72.817,6.153],[-72.894,6.123],[-73.017,5.941],[-73.219,5.982],[-73.286,5.856],[-73.351,5.863],[-73.415,5.755],[-73.472,5.848],[-73.401,5.922],[-73.382,6.001],[-73.499,6.107],[-73.614,5.922],[-73.638,5.723],[-73.737,5.761],[-73.879,5.711],[-73.894,5.747],[-74.008,5.752],[-74.175,5.901],[-74.257,5.848],[-74.239,5.982],[-74.27,6.05],[-74.29,6.071],[-74.357,6.039],[-74.42,6.074],[-74.519,6.282],[-74.379,6.423],[-74.406,6.475],[-74.386,6.626],[-74.293,6.654],[-74.109,6.79],[-74.016,6.928],[-73.888,7.02],[-73.937,7.254],[-73.899,7.421],[-73.913,7.495],[-73.835,7.595],[-73.823,7.672],[-73.817,7.801],[-73.874,8.026],[-73.855,8.105],[-73.786,8.161],[-73.729,7.987],[-73.67,7.929],[-73.744,7.831],[-73.752,7.741]]],TOL:[[[-74.564,3.772],[-74.728,3.609],[-74.777,3.441],[-74.909,3.29],[-75.068,3.301],[-75.036,3.434],[-75.143,3.432],[-75.178,3.389],[-75.213,3.41],[-75.258,3.374],[-75.355,3.409],[-75.492,3.347],[-75.628,3.09],[-75.812,2.892],[-75.974,2.948],[-76.031,2.93],[-76.045,3.036],[-76.113,3.106],[-76.044,3.314],[-76.065,3.358],[-75.989,3.647],[-75.796,4.008],[-75.745,4.042],[-75.762,4.079],[-75.601,4.296],[-75.582,4.427],[-75.513,4.559],[-75.422,4.637],[-75.331,4.879],[-75.354,4.939],[-75.317,5.027],[-75.339,5.086],[-75.28,5.139],[-75.125,5.164],[-75.063,5.269],[-74.941,5.309],[-74.749,5.291],[-74.729,4.985],[-74.763,4.964],[-74.767,4.787],[-74.828,4.722],[-74.791,4.652],[-74.818,4.608],[-74.806,4.505],[-74.891,4.28],[-74.784,4.284],[-74.655,4.209],[-74.581,4.273],[-74.524,4.243],[-74.48,4.133],[-74.525,4.052],[-74.511,3.937]]],QUI:[[[-75.39,4.717],[-75.39,4.709],[-75.417,4.661],[-75.422,4.637],[-75.428,4.627],[-75.435,4.62],[-75.483,4.594],[-75.505,4.57],[-75.513,4.559],[-75.53,4.512],[-75.559,4.476],[-75.582,4.427],[-75.59,4.359],[-75.601,4.296],[-75.637,4.243],[-75.659,4.226],[-75.666,4.208],[-75.687,4.181],[-75.711,4.137],[-75.762,4.079],[-75.781,4.086],[-75.8,4.099],[-75.83,4.109],[-75.838,4.122],[-75.838,4.154],[-75.83,4.174],[-75.828,4.21],[-75.819,4.232],[-75.806,4.251],[-75.79,4.288],[-75.788,4.351],[-75.809,4.397],[-75.854,4.415],[-75.873,4.416],[-75.89,4.424],[-75.884,4.444],[-75.867,4.458],[-75.875,4.477],[-75.877,4.553],[-75.868,4.586],[-75.86,4.6],[-75.862,4.613],[-75.825,4.664],[-75.756,4.654],[-75.746,4.658],[-75.716,4.659],[-75.708,4.668],[-75.714,4.713],[-75.703,4.72],[-75.695,4.72],[-75.668,4.705],[-75.659,4.703],[-75.57,4.704],[-75.533,4.699],[-75.497,4.673],[-75.485,4.671],[-75.471,4.678],[-75.441,4.685]]],CUN:[[[-74.494,3.704],[-74.564,3.772],[-74.511,3.937],[-74.525,4.052],[-74.48,4.133],[-74.524,4.243],[-74.581,4.273],[-74.655,4.209],[-74.784,4.284],[-74.891,4.28],[-74.806,4.505],[-74.818,4.608],[-74.791,4.652],[-74.828,4.722],[-74.767,4.787],[-74.763,4.964],[-74.729,4.985],[-74.751,5.302],[-74.66,5.458],[-74.68,5.54],[-74.641,5.563],[-74.646,5.753],[-74.534,5.791],[-74.441,5.767],[-74.348,5.826],[-74.288,5.682],[-74.314,5.614],[-74.244,5.484],[-74.098,5.456],[-74.089,5.42],[-74,5.374],[-73.798,5.564],[-73.792,5.508],[-73.654,5.462],[-73.59,5.386],[-73.585,5.305],[-73.522,5.237],[-73.476,5.066],[-73.545,4.932],[-73.523,4.888],[-73.412,4.878],[-73.296,4.73],[-73.228,4.724],[-73.218,4.678],[-73.113,4.664],[-73.053,4.735],[-73.138,4.23],[-73.366,4.322],[-73.528,4.3],[-73.622,4.484],[-73.697,4.521],[-73.811,4.421],[-73.752,4.202],[-73.919,4.154],[-74.154,4.007],[-74.094,4.142],[-74.153,4.249],[-74.108,4.342],[-74.116,4.43],[-73.995,4.632],[-74.031,4.651],[-74.011,4.815],[-74.085,4.833],[-74.175,4.699],[-74.166,4.668],[-74.225,4.629],[-74.179,4.501],[-74.263,4.109],[-74.342,4.113],[-74.37,3.909]]],RIS:[[[-75.858,5.489],[-75.856,5.374],[-75.719,5.396],[-75.644,5.304],[-75.692,5.257],[-75.817,5.272],[-75.804,5.208],[-75.838,5.111],[-75.888,5.124],[-75.927,5.043],[-75.896,4.973],[-75.819,4.92],[-75.748,5.045],[-75.706,4.949],[-75.638,4.974],[-75.611,4.934],[-75.492,4.919],[-75.378,4.8],[-75.39,4.717],[-75.441,4.685],[-75.854,4.732],[-75.852,4.777],[-75.924,4.775],[-75.922,4.872],[-75.981,4.873],[-76.076,5.036],[-76.098,5.175],[-76.18,5.309],[-76.166,5.409],[-76.093,5.455],[-76.042,5.577],[-75.96,5.507]]]};var K_={1:5212724,2:3115658,3:12610090,4:13672480,5:11024954},Q_=(s,e)=>[(s+73.4)*5.2,-(e-4.3)*5.2],Mc=class{constructor(e){this.renderer=e;let t=this.scene=new _n;t.background=new Ie(922648),t.fog=new Da(922648,120,260),this.camera=new kt(45,innerWidth/innerHeight,.1,1e3),t.add(new bn(14543103,2105368,1.3));let i=new Mn(16773336,2.2);i.position.set(-30,80,40),t.add(i);let n=new He(new ki(600,600),new Jt({color:1058874}));n.rotation.x=-Math.PI/2,n.position.y=-.6,t.add(n);let a=new or(400,80,1718858,1323070);a.position.y=-.55,t.add(a),this.depts={},this.pickables=[];for(let[r,l]of Object.entries(Ip)){let o=Wt.find(f=>f.id===r),c=new Qt;c.userData.code=r;let h=0,u=0,d=0;for(let f of l){if(r==="SAP"){let T=f.reduce((x,w)=>[x[0]+w[0]/f.length,x[1]+w[1]/f.length],[0,0]);f=f.map(x=>[-79.4+(x[0]-T[0])*7+(T[1]>13?1.2:0),11.4+(x[1]-T[1])*7+(T[1]>13?1.8:0)])}let _=f.map(([T,x])=>Q_(T,x)),m=new js(_.map(([T,x])=>new de(T,-x))),g=r==="DC"?1.6:.8,v=new Qa(m,{depth:g,bevelEnabled:!1});v.rotateX(-Math.PI/2);let E=new Jt({color:3355443}),M=new He(v,E);M.userData.code=r,c.add(M),this.pickables.push(M);let C=new Nn(new Wa(v,30),new Ri({color:723723}));c.add(C);for(let[T,x]of _)h+=T,u+=x,d++}h/=d,u/=d,r==="CUN"&&(h-=2,u+=2),r==="BOL"&&(u+=3);let p=new He(new nn(.7,2.2,8),new oi({color:16742944}));p.rotation.x=Math.PI,p.position.set(h,3,u),p.visible=!1,c.add(p),t.add(c),this.depts[r]={grp:c,meshes:c.children.filter(f=>f.isMesh&&f!==p),pin:p,center:new U(h,0,u),level:o}}this.target=new U(0,0,0),this.theta=0,this.phi=.95,this.dist=105,this.selected=null,this.hover=null,this.t=0,this.ray=new rr,this.mouse=new de,this.active=!1}refresh(e){Wt.forEach((t,i)=>{let n=this.depts[t.id];if(!n)return;let a=e.levelIndexAvailable(i),r=!!e.completed[t.id],l=new Ie(K_[t.chapter]);a?r||l.lerp(new Ie(16777215),.12):l.lerp(new Ie(2236962),.78),n.meshes.forEach(o=>{o.material.color.copy(l),o.material.emissive=new Ie(r?662024:0)}),n.state=r?"done":a?"avail":"locked",n.pin.visible=a&&!r,n.grp.position.y=r?.6:0})}select(e){this.selected=e;let t=this.depts[e];t&&this.target.copy(t.center)}update(e){this.t+=e;for(let n of Object.values(this.depts)){n.pin.visible&&(n.pin.position.y=3+Math.sin(this.t*3)*.5,n.pin.rotation.y+=e*2);let r=this.selected&&n.level&&n.level.id===this.selected?2.2:this.hover===n.level?.id?1:0;n.grp.position.y+=((n.state==="done"?.6:0)+r-n.grp.position.y)*Math.min(1,e*8)}!this.dragging&&!this.selected&&(this.theta+=e*.03);let t=this.camera,i=this.phi;t.position.set(this.target.x+Math.sin(this.theta)*Math.sin(i)*this.dist,this.target.y+Math.cos(i)*this.dist,this.target.z+Math.cos(this.theta)*Math.sin(i)*this.dist),t.lookAt(this.target)}pick(e,t){this.mouse.set(e/innerWidth*2-1,-(t/innerHeight)*2+1),this.ray.setFromCamera(this.mouse,this.camera);let i=this.ray.intersectObjects(this.pickables,!1);if(!i.length)return null;let n=i.find(a=>a.object.userData.code==="DC");return n&&i[0].distance>n.distance-1?"DC":i[0].object.userData.code}bind(e,t){let i=0,n=0,a=0,r=!1,l=0,o=(u,d)=>{r=!0,i=u,n=d,a=0,this.dragging=!0},c=(u,d)=>{if(!r){this.hover=this.pick(u,d),e.style.cursor=this.hover?"pointer":"grab";return}let p=u-i,f=d-n;a+=Math.abs(p)+Math.abs(f),this.theta-=p*.006,this.phi=Math.max(.25,Math.min(1.35,this.phi-f*.005)),i=u,n=d},h=(u,d)=>{if(r&&(r=!1,this.dragging=!1,a<8)){let p=this.pick(u,d);p&&t(p)}};e.addEventListener("mousedown",u=>o(u.clientX,u.clientY)),window.addEventListener("mousemove",u=>this.active&&c(u.clientX,u.clientY)),window.addEventListener("mouseup",u=>this.active&&h(u.clientX,u.clientY)),e.addEventListener("wheel",u=>{this.dist=Math.max(35,Math.min(170,this.dist+u.deltaY*.06))},{passive:!0}),e.addEventListener("touchstart",u=>{if(u.touches.length===2){l=Math.hypot(u.touches[0].clientX-u.touches[1].clientX,u.touches[0].clientY-u.touches[1].clientY),r=!1;return}let d=u.touches[0];o(d.clientX,d.clientY)},{passive:!0}),e.addEventListener("touchmove",u=>{if(u.touches.length===2){let p=Math.hypot(u.touches[0].clientX-u.touches[1].clientX,u.touches[0].clientY-u.touches[1].clientY);this.dist=Math.max(35,Math.min(170,this.dist*l/p)),l=p;return}let d=u.touches[0];c(d.clientX,d.clientY)},{passive:!0}),e.addEventListener("touchend",u=>{let d=u.changedTouches[0];h(d.clientX,d.clientY)})}render(){this.renderer.render(this.scene,this.camera)}resize(){this.camera.aspect=innerWidth/innerHeight,this.camera.updateProjectionMatrix()}};var Su=class{constructor(){let e=document.getElementById("c");this.save=new Ql,this.renderer=new ia({canvas:e,antialias:this.save.settings.quality>=1,powerPreference:"high-performance"}),this.renderer.outputColorSpace=di,this.input=new ec(e),this.map=new Mc(this.renderer),this.game=new bc(this.renderer,null,this.input,this.save),this.ui=new pc(this),this.game.ui=this.ui,this.map.bind(e,t=>{this.mode==="map"&&(this.map.select(t),this.ui.showDept(t))}),this.applySettings(),this.mode="title",this.openTitle(),addEventListener("resize",()=>this.resize()),this.resize(),document.addEventListener("visibilitychange",()=>{document.hidden&&this.mode==="play"&&this.pause()}),this.last=performance.now(),this.renderer.setAnimationLoop(t=>this.frame(t)),window.__TEL=this,this.__ops=oa,window.__los=(t,i)=>ca(this.game.W,t,i)}applySettings(){let e=this.save.settings;this.renderer.setPixelRatio(Math.min(devicePixelRatio,e.quality>=1?2:1.25)),this.renderer.shadowMap.enabled=e.quality>=1,this.renderer.shadowMap.type=tl,this.input.sens=e.sens,this.input.invertY=!!e.invertY,_p(e.vol,e.music),this.resize()}resize(){this.renderer.setSize(innerWidth,innerHeight,!1),this.map.resize(),this.game.resize()}openTitle(){this.stopGame(),this.mode="title",this.ui.refreshTitle(),this.ui.show("title"),this.map.active=!1,this.map.selected=null,this.map.refresh(this.save),Er("menu")}openMap(e=!1){this.stopGame(),this.mode="map",this.map.active=!0,this.map.refresh(this.save),this.ui.refreshMap(),this.ui.show("mapui"),document.getElementById("deptCard").classList.remove("on");let t=Wt[this.save.nextLevelIndex()];this.map.select(t.id),this.ui.showDept(t.id),Er("menu"),e&&this.ui.toast("Tu historia empieza en el Putumayo. Toca \u201CJugar\u201D.",4)}stopGame(){this.game.scene&&this.game.dispose(),this.ui.showHUD(!1),this.input.enabled=!1,this.input.showTouch(!1),this.input.exitPointer()}async playLevel(e){ms(),this.map.active=!1,this.mode="dialog",wr();let t=!!this.save.completed[e.id]||this.save.choices[e.id]!==void 0,i=await this.ui.dialogue(e,e.brief,e.choice),n=e.choice.opts[i];t||(this.save.applyKarma(n),this.save.journal.push({dept:e.dept,note:n.note})),this.save.choices[e.id]=i,this.save.persist(),this.ui.toast(n.note,3),this.currentLevel=e,this.currentMods=n.mod?[n.mod]:[],this.currentOp=null,this.startGame()}opLevel(e){let t=Wt.find(n=>n.id===e.dept),i=e.game;return{id:e.dept+"_"+e.id,dept:t.dept,capital:t.capital,chapter:t.chapter,biome:i.biome,time:i.time,weather:i.weather,landmark:i.landmark,skull:i.skull,title:e.name,obj:i.obj,e:i.enemies,e2:i.e2,civ:i.civ,allies:i.allies,boss:i.boss,mines:!!e.defuse,antenas:!!i.antenas,brief:i.intro,outro:[],isOp:!0}}async playOperation(e){ms(),this.map.active=!1,this.mode="dialog",wr();let t=this.opLevel(e);await this.ui.dialogue(t,e.game.intro,null,!0),this.currentLevel=t,this.currentMods=[],this.currentOp=e,this.startGame()}startGame(){this.ui.loading(!0),this.ui.show("loading",!0),this.mode="loading",setTimeout(()=>{try{this.game.start(this.currentLevel,this.currentMods,this.currentOp||null)}catch(e){console.error(e),this.ui.loading(!1),this.openMap(),this.ui.toast("Error al cargar el nivel: "+e.message,6);return}document.querySelectorAll(".screen.on").forEach(e=>e.classList.remove("on")),this.ui.loading(!1),this.ui.showHUD(!0),this.ui.hudCache={},this.input.reset(),this.input.enabled=!0,this.input.showTouch(!0),this.mode="play",Er("combat"),this.input.isTouch||this.ui.toast("Haz clic para controlar la c\xE1mara",2.5)},60)}restartLevel(){this.ui.hide("pause"),this.ui.hide("results"),this.startGame()}pause(){this.mode==="play"&&(this.mode="paused",this.game.paused=!0,this.input.enabled=!1,this.input.exitPointer(),this.input.reset(),this.input.showTouch(!1),this.ui.showPause(this.game))}resume(){this.ui.hide("pause"),this.ui.hide("settings"),this.ui.hide("controls"),this.mode="play",this.game.paused=!1,this.input.reset(),this.input.enabled=!0,this.input.showTouch(!0)}async onLevelComplete(e){let t=e.level,i=this.save;if(this.mode="results",this.ui.showHUD(!1),this.input.enabled=!1,this.input.showTouch(!1),wr(),this.ui.clearToasts(),e.op){let c=e.op,h=1;!e.stats.civHurt&&!e.stats.execs&&h++,(e.stats.time<420||i.difficulty>=2||c.stealth)&&h++,i.opsDone[c.id]=Math.max(h,i.opsDone[c.id]||0),i.persist(),await new Promise(u=>this.ui.showResults(e,h,null,u)),await new Promise(u=>this.ui.showOpCard(c,u,!0)),this.openMap(),this.map.select(c.dept),this.ui.showDept(c.dept);return}let n=360+t.skull*60,a=1;!e.stats.civHurt&&!e.stats.execs&&a++,(e.stats.time<n||i.difficulty>=2)&&a++;let r=i.completed[t.id],l=t.unlock&&!r?t.unlock:null;if(i.completed[t.id]={stars:Math.max(a,r?.stars||0),time:Math.round(e.stats.time)},i.persist(),await new Promise(c=>this.ui.showResults(e,a,l,c)),this.mode="dialog",await this.ui.dialogue(t,t.outro,null,!1),t.final){this.finishCampaign();return}this.openMap();let o=Wt[Wt.indexOf(t)+1];o&&(this.map.select(o.id),this.ui.showDept(o.id))}finishCampaign(){let e=this.save,t=Wt.find(l=>l.final),i=e.choices[t.id],n=t.choice.opts[i]?.final,a={hum:e.hum,honor:e.honor,fac:e.fac},r=n&&ds[n].test(a)?n:"la_ceniza";n||(r=Kf.find(l=>ds[l].test(a))),e.endings.includes(r)||e.endings.push(r),e.persist(),this.mode="ending",this.stopGame(),Er("menu"),this.ui.showEnding(r)}frame(e){let t=Math.min(.05,(e-this.last)/1e3);this.last=e,this.mode==="play"?(this.game.update(t),this.game.render()):this.mode==="paused"||this.mode==="results"?this.game.render():this.mode==="loading"||(this.mode==="ending"?this.renderer.clear():(this.map.update(t),this.map.render())),this.ui.renderPreviews(t)}};window.addEventListener("DOMContentLoaded",()=>{try{new Su}catch(s){document.body.innerHTML=`<div style="padding:24px;color:#fff;font-family:sans-serif"><h2>No se pudo iniciar el juego</h2><p>Tu navegador necesita WebGL. Prueba con Chrome actualizado.</p><pre>${s.message}</pre></div>`,console.error(s)}});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

var Md=0,ch=1,bd=2;var sr=1,Jo=2,Ys=3,Di=0,Kt=1,_n=2,ns=0,$s=1,hh=2,uh=3,dh=4,Sd=5;var is=100,Ed=101,Td=102,wd=103,Ad=104,Cd=200,Rd=201,Pd=202,Id=203,fh=204,ph=205,Ld=206,Dd=207,Nd=208,Ud=209,Fd=210,Od=211,Bd=212,zd=213,kd=214,fo=0,po=1,mo=2,Ps=3,go=4,xo=5,_o=6,vo=7,Ko=0,Hd=1,Vd=2,si=0,mh=1,gh=2,xh=3,_h=4,vh=5,yh=6,Mh=7;var bh=300,yi=301,Ni=302,ar=303,rr=304,yo=1e3,Zn=1001,Mo=1002,Ut=1003,Qo=1004;var Sh=1005;var fn=1006,Gd=1007;var ss=1008;var vn=1009,Eh=1010,Th=1011,Zs=1012,el=1013,Hn=1014,mn=1015,Vn=1016,tl=1017,nl=1018,as=1020,wh=35902,Ah=35899,Ch=1021,Rh=1022,Gn=1023,Jn=1026,ai=1027,il=1028,sl=1029,Ui=1030,al=1031;var rl=1033,or=33776,lr=33777,cr=33778,hr=33779,ol=35840,ll=35841,cl=35842,hl=35843,ul=36196,dl=37492,fl=37496,pl=37488,ml=37489,ur=37490,gl=37491,xl=37808,_l=37809,vl=37810,yl=37811,Ml=37812,bl=37813,Sl=37814,El=37815,Tl=37816,wl=37817,Al=37818,Cl=37819,Rl=37820,Pl=37821,Il=36492,Ll=36494,Dl=36495,Nl=36283,Ul=36284,dr=36285,Fl=36286;var Ma=2300,bo=2301,co=2302,$c=2303,Zc=2400,jc=2401,Jc=2402;var Wd=3200;var Ol=0,Xd=1,Mi="",dn="srgb",ba="srgb-linear",Sa="linear",bt="srgb";var ho=7680;var qd=519,Yd=512,$d=513,Zd=514,Ph=515,jd=516,Jd=517,Ih=518,Lh=519,Dh=35044;var Nh="300 es",Cn=2e3,Is=2001;function Np(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}var Up={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Up.Float16Array=Float16Array);function Fp(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Ea(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Kd(){let s=Ea("canvas");return s.style.display="block",s}var Pu={},Ls=null;function Ta(...s){let e="THREE."+s.shift();Ls?Ls("log",e,...s):console.log(e,...s)}function Qd(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Ze(...s){s=Qd(s);let e="THREE."+s.shift();if(Ls)Ls("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function $e(...s){s=Qd(s);let e="THREE."+s.shift();if(Ls)Ls("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function jn(...s){let e=s.join(" ");e in Pu||(Pu[e]=!0,Ze(...s))}function ef(s,e,t){return new Promise(function(n,i){function a(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:n()}}setTimeout(a,t)})}var tf={[fo]:fo,[mo]:_o,[go]:go,[Ps]:xo,[po]:po,[_o]:mo,[vo]:vo,[xo]:Ps},Kn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let a=i.indexOf(t);a!==-1&&i.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let a=0,r=i.length;a<r;a++)i[a].call(this,e);e.target=null}}},an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var uo=Math.PI/180,wa=180/Math.PI;function Fi(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(an[s&255]+an[s>>8&255]+an[s>>16&255]+an[s>>24&255]+"-"+an[e&255]+an[e>>8&255]+"-"+an[e>>16&15|64]+an[e>>24&255]+"-"+an[t&63|128]+an[t>>8&255]+"-"+an[t>>16&255]+an[t>>24&255]+an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]).toLowerCase()}function ct(s,e,t){return Math.max(e,Math.min(t,s))}function Op(s,e){return(s%e+e)%e}function vc(s,e,t){return(1-t)*s+t*e}function Bl(s){return Math.pow(2,Math.floor(Math.log2(s)))}function zl(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function nf(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=zl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function sf(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=zl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var kh=class kh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),a=this.x-e.x,r=this.y-e.y;return this.x=a*n-r*i+e.x,this.y=a*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};kh.prototype.isVector2=!0;var de=kh,xn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,a,r,l){let o=n[i+0],c=n[i+1],u=n[i+2],h=n[i+3],d=a[r+0],f=a[r+1],p=a[r+2],_=a[r+3];if(h!==_||o!==d||c!==f||u!==p){let m=o*d+c*f+u*p+h*_;m<0&&(d=-d,f=-f,p=-p,_=-_,m=-m);let g=1-l;if(m<.9995){let y=Math.acos(m),T=Math.sin(y);g=Math.sin(g*y)/T,l=Math.sin(l*y)/T,o=o*g+d*l,c=c*g+f*l,u=u*g+p*l,h=h*g+_*l}else{o=o*g+d*l,c=c*g+f*l,u=u*g+p*l,h=h*g+_*l;let y=1/Math.sqrt(o*o+c*c+u*u+h*h);o*=y,c*=y,u*=y,h*=y}}e[t]=o,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,a,r){let l=n[i],o=n[i+1],c=n[i+2],u=n[i+3],h=a[r],d=a[r+1],f=a[r+2],p=a[r+3];return e[t]=l*p+u*h+o*f-c*d,e[t+1]=o*p+u*d+c*h-l*f,e[t+2]=c*p+u*f+l*d-o*h,e[t+3]=u*p-l*h-o*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,a=e._z,r=e._order,l=Math.cos,o=Math.sin,c=l(n/2),u=l(i/2),h=l(a/2),d=o(n/2),f=o(i/2),p=o(a/2);switch(r){case"XYZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"YXZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"ZXY":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"ZYX":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"YZX":this._x=d*u*h+c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h-d*f*p;break;case"XZY":this._x=d*u*h-c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h+d*f*p;break;default:Ze("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],a=t[8],r=t[1],l=t[5],o=t[9],c=t[2],u=t[6],h=t[10],d=n+l+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-o)*f,this._y=(a-c)*f,this._z=(r-i)*f}else if(n>l&&n>h){let f=2*Math.sqrt(1+n-l-h);this._w=(u-o)/f,this._x=.25*f,this._y=(i+r)/f,this._z=(a+c)/f}else if(l>h){let f=2*Math.sqrt(1+l-n-h);this._w=(a-c)/f,this._x=(i+r)/f,this._y=.25*f,this._z=(o+u)/f}else{let f=2*Math.sqrt(1+h-n-l);this._w=(r-i)/f,this._x=(a+c)/f,this._y=(o+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,a=e._z,r=e._w,l=t._x,o=t._y,c=t._z,u=t._w;return this._x=n*u+r*l+i*c-a*o,this._y=i*u+r*o+a*l-n*c,this._z=a*u+r*c+n*o-i*l,this._w=r*u-n*l-i*o-a*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,a=e._z,r=e._w,l=this.dot(e);l<0&&(n=-n,i=-i,a=-a,r=-r,l=-l);let o=1-t;if(l<.9995){let c=Math.acos(l),u=Math.sin(c);o=Math.sin(o*c)/u,t=Math.sin(t*c)/u,this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+a*t,this._w=this._w*o+r*t,this._onChangeCallback()}else this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+a*t,this._w=this._w*o+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Hh=class Hh{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Iu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Iu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*i,this.y=a[1]*t+a[4]*n+a[7]*i,this.z=a[2]*t+a[5]*n+a[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,a=e.elements,r=1/(a[3]*t+a[7]*n+a[11]*i+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*i+a[12])*r,this.y=(a[1]*t+a[5]*n+a[9]*i+a[13])*r,this.z=(a[2]*t+a[6]*n+a[10]*i+a[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,a=e.x,r=e.y,l=e.z,o=e.w,c=2*(r*i-l*n),u=2*(l*t-a*i),h=2*(a*n-r*t);return this.x=t+o*c+r*h-l*u,this.y=n+o*u+l*c-a*h,this.z=i+o*h+a*u-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i,this.y=a[1]*t+a[5]*n+a[9]*i,this.z=a[2]*t+a[6]*n+a[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,a=e.z,r=t.x,l=t.y,o=t.z;return this.x=i*o-a*l,this.y=a*r-n*o,this.z=n*l-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return yc.copy(this).projectOnVector(e),this.sub(yc)}reflect(e){return this.sub(yc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Hh.prototype.isVector3=!0;var N=Hh,yc=new N,Iu=new xn,Vh=class Vh{constructor(e,t,n,i,a,r,l,o,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,a,r,l,o,c)}set(e,t,n,i,a,r,l,o,c){let u=this.elements;return u[0]=e,u[1]=i,u[2]=l,u[3]=t,u[4]=a,u[5]=o,u[6]=n,u[7]=r,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,a=this.elements,r=n[0],l=n[3],o=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],p=n[8],_=i[0],m=i[3],g=i[6],y=i[1],T=i[4],M=i[7],A=i[2],w=i[5],x=i[8];return a[0]=r*_+l*y+o*A,a[3]=r*m+l*T+o*w,a[6]=r*g+l*M+o*x,a[1]=c*_+u*y+h*A,a[4]=c*m+u*T+h*w,a[7]=c*g+u*M+h*x,a[2]=d*_+f*y+p*A,a[5]=d*m+f*T+p*w,a[8]=d*g+f*M+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],a=e[3],r=e[4],l=e[5],o=e[6],c=e[7],u=e[8];return t*r*u-t*l*c-n*a*u+n*l*o+i*a*c-i*r*o}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],a=e[3],r=e[4],l=e[5],o=e[6],c=e[7],u=e[8],h=u*r-l*c,d=l*o-u*a,f=c*a-r*o,p=t*h+n*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return e[0]=h*_,e[1]=(i*c-u*n)*_,e[2]=(l*n-i*r)*_,e[3]=d*_,e[4]=(u*t-i*o)*_,e[5]=(i*a-l*t)*_,e[6]=f*_,e[7]=(n*o-c*t)*_,e[8]=(r*t-n*a)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,a,r,l){let o=Math.cos(a),c=Math.sin(a);return this.set(n*o,n*c,-n*(o*r+c*l)+r+e,-i*c,i*o,-i*(-c*r+o*l)+l+t,0,0,1),this}scale(e,t){return jn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Mc.makeScale(e,t)),this}rotate(e){return jn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Mc.makeRotation(-e)),this}translate(e,t){return jn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Mc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Vh.prototype.isMatrix3=!0;var et=Vh,Mc=new et,Lu=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Du=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Bp(){let s={enabled:!0,workingColorSpace:ba,spaces:{},convert:function(i,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===bt&&(i.r=pi(i.r),i.g=pi(i.g),i.b=pi(i.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[a].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===bt&&(i.r=Rs(i.r),i.g=Rs(i.g),i.b=Rs(i.b))),i},workingToColorSpace:function(i,a){return this.convert(i,this.workingColorSpace,a)},colorSpaceToWorking:function(i,a){return this.convert(i,a,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Mi?Sa:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,a=this.workingColorSpace){return i.fromArray(this.spaces[a].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,a,r){return i.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[ba]:{primaries:e,whitePoint:n,transfer:Sa,toXYZ:Lu,fromXYZ:Du,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:dn},outputColorSpaceConfig:{drawingBufferColorSpace:dn}},[dn]:{primaries:e,whitePoint:n,transfer:bt,toXYZ:Lu,fromXYZ:Du,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:dn}}}),s}var dt=Bp();function pi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Rs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var us,So=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{us===void 0&&(us=Ea("canvas")),us.width=e.width,us.height=e.height;let i=us.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=us}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ea("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),a=i.data;for(let r=0;r<a.length;r++)a[r]=pi(a[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(pi(t[n]/255)*255):t[n]=pi(t[n]);return{data:t,width:e.width,height:e.height}}else return Ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},zp=0,Ds=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=Fi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let a;if(Array.isArray(i)){a=[];for(let r=0,l=i.length;r<l;r++)i[r].isDataTexture?a.push(bc(i[r].image)):a.push(bc(i[r]))}else a=bc(i);n.url=a}return t||(e.images[this.uuid]=n),n}};function bc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?So.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ze("Texture: Unable to serialize Texture."),{})}var kp=0,Sc=new N,pn=class s extends Kn{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Zn,i=Zn,a=fn,r=ss,l=Gn,o=vn,c=s.DEFAULT_ANISOTROPY,u=Mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=Fi(),this.name="",this.source=new Ds(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=o,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Sc).x}get height(){return this.source.getSize(Sc).y}get depth(){return this.source.getSize(Sc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ze(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==bh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case yo:e.x=e.x-Math.floor(e.x);break;case Zn:e.x=e.x<0?0:1;break;case Mo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case yo:e.y=e.y-Math.floor(e.y);break;case Zn:e.y=e.y<0?0:1;break;case Mo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=bh;pn.DEFAULT_ANISOTROPY=1;var Gh=class Gh{constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,a=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*a,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*a,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*a,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ct(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,i,a,o=e.elements,c=o[0],u=o[4],h=o[8],d=o[1],f=o[5],p=o[9],_=o[2],m=o[6],g=o[10];if(Math.abs(u-d)<.01&&Math.abs(h-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,M=(f+1)/2,A=(g+1)/2,w=(u+d)/4,x=(h+_)/4,S=(p+m)/4;return T>M&&T>A?T<.01?(n=0,i=.707106781,a=.707106781):(n=Math.sqrt(T),i=w/n,a=x/n):M>A?M<.01?(n=.707106781,i=0,a=.707106781):(i=Math.sqrt(M),n=w/i,a=S/i):A<.01?(n=.707106781,i=.707106781,a=0):(a=Math.sqrt(A),n=x/a,i=S/a),this.set(n,i,a,t),this}let y=Math.sqrt((m-p)*(m-p)+(h-_)*(h-_)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(h-_)/y,this.z=(d-u)/y,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this.w=ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this.w=ct(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Gh.prototype.isVector4=!0;var Et=Gh,Eo=class extends Kn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Et(0,0,e,t),this.scissorTest=!1,this.viewport=new Et(0,0,e,t),this.textures=[];let i=n.count;for(let a=0;a<i;a++)this.textures[a]=new pn({width:e,height:t,depth:n.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:fn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let a=0,r=this.textures.length;a<r;a++){let l=this.textures[a],o=l.images?l.images[0]:l.image;o.width=e,o.height=t,o.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=o.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=e,i.image.height=t,i.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Ds(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sn=class extends Eo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Aa=class extends pn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var To=class extends pn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var jo=class jo{constructor(e,t,n,i,a,r,l,o,c,u,h,d,f,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,a,r,l,o,c,u,h,d,f,p,_,m)}set(e,t,n,i,a,r,l,o,c,u,h,d,f,p,_,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=a,g[5]=r,g[9]=l,g[13]=o,g[2]=c,g[6]=u,g[10]=h,g[14]=d,g[3]=f,g[7]=p,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new jo().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/ds.setFromMatrixColumn(e,0).length(),a=1/ds.setFromMatrixColumn(e,1).length(),r=1/ds.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,a=e.z,r=Math.cos(n),l=Math.sin(n),o=Math.cos(i),c=Math.sin(i),u=Math.cos(a),h=Math.sin(a);if(e.order==="XYZ"){let d=r*u,f=r*h,p=l*u,_=l*h;t[0]=o*u,t[4]=-o*h,t[8]=c,t[1]=f+p*c,t[5]=d-_*c,t[9]=-l*o,t[2]=_-d*c,t[6]=p+f*c,t[10]=r*o}else if(e.order==="YXZ"){let d=o*u,f=o*h,p=c*u,_=c*h;t[0]=d+_*l,t[4]=p*l-f,t[8]=r*c,t[1]=r*h,t[5]=r*u,t[9]=-l,t[2]=f*l-p,t[6]=_+d*l,t[10]=r*o}else if(e.order==="ZXY"){let d=o*u,f=o*h,p=c*u,_=c*h;t[0]=d-_*l,t[4]=-r*h,t[8]=p+f*l,t[1]=f+p*l,t[5]=r*u,t[9]=_-d*l,t[2]=-r*c,t[6]=l,t[10]=r*o}else if(e.order==="ZYX"){let d=r*u,f=r*h,p=l*u,_=l*h;t[0]=o*u,t[4]=p*c-f,t[8]=d*c+_,t[1]=o*h,t[5]=_*c+d,t[9]=f*c-p,t[2]=-c,t[6]=l*o,t[10]=r*o}else if(e.order==="YZX"){let d=r*o,f=r*c,p=l*o,_=l*c;t[0]=o*u,t[4]=_-d*h,t[8]=p*h+f,t[1]=h,t[5]=r*u,t[9]=-l*u,t[2]=-c*u,t[6]=f*h+p,t[10]=d-_*h}else if(e.order==="XZY"){let d=r*o,f=r*c,p=l*o,_=l*c;t[0]=o*u,t[4]=-h,t[8]=c*u,t[1]=d*h+_,t[5]=r*u,t[9]=f*h-p,t[2]=p*h-f,t[6]=l*u,t[10]=_*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Hp,e,Vp)}lookAt(e,t,n){let i=this.elements;return Mn.subVectors(e,t),Mn.lengthSq()===0&&(Mn.z=1),Mn.normalize(),Ei.crossVectors(n,Mn),Ei.lengthSq()===0&&(Math.abs(n.z)===1?Mn.x+=1e-4:Mn.z+=1e-4,Mn.normalize(),Ei.crossVectors(n,Mn)),Ei.normalize(),Tr.crossVectors(Mn,Ei),i[0]=Ei.x,i[4]=Tr.x,i[8]=Mn.x,i[1]=Ei.y,i[5]=Tr.y,i[9]=Mn.y,i[2]=Ei.z,i[6]=Tr.z,i[10]=Mn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,a=this.elements,r=n[0],l=n[4],o=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],p=n[2],_=n[6],m=n[10],g=n[14],y=n[3],T=n[7],M=n[11],A=n[15],w=i[0],x=i[4],S=i[8],U=i[12],R=i[1],z=i[5],W=i[9],B=i[13],X=i[2],Z=i[6],j=i[10],H=i[14],re=i[3],J=i[7],le=i[11],_e=i[15];return a[0]=r*w+l*R+o*X+c*re,a[4]=r*x+l*z+o*Z+c*J,a[8]=r*S+l*W+o*j+c*le,a[12]=r*U+l*B+o*H+c*_e,a[1]=u*w+h*R+d*X+f*re,a[5]=u*x+h*z+d*Z+f*J,a[9]=u*S+h*W+d*j+f*le,a[13]=u*U+h*B+d*H+f*_e,a[2]=p*w+_*R+m*X+g*re,a[6]=p*x+_*z+m*Z+g*J,a[10]=p*S+_*W+m*j+g*le,a[14]=p*U+_*B+m*H+g*_e,a[3]=y*w+T*R+M*X+A*re,a[7]=y*x+T*z+M*Z+A*J,a[11]=y*S+T*W+M*j+A*le,a[15]=y*U+T*B+M*H+A*_e,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],a=e[12],r=e[1],l=e[5],o=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],p=e[3],_=e[7],m=e[11],g=e[15],y=o*f-c*d,T=l*f-c*h,M=l*d-o*h,A=r*f-c*u,w=r*d-o*u,x=r*h-l*u;return t*(_*y-m*T+g*M)-n*(p*y-m*A+g*w)+i*(p*T-_*A+g*x)-a*(p*M-_*w+m*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],a=e[1],r=e[5],l=e[9],o=e[2],c=e[6],u=e[10];return t*(r*u-l*c)-n*(a*u-l*o)+i*(a*c-r*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],a=e[3],r=e[4],l=e[5],o=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],p=e[12],_=e[13],m=e[14],g=e[15],y=t*l-n*r,T=t*o-i*r,M=t*c-a*r,A=n*o-i*l,w=n*c-a*l,x=i*c-a*o,S=u*_-h*p,U=u*m-d*p,R=u*g-f*p,z=h*m-d*_,W=h*g-f*_,B=d*g-f*m,X=y*B-T*W+M*z+A*R-w*U+x*S;if(X===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Z=1/X;return e[0]=(l*B-o*W+c*z)*Z,e[1]=(i*W-n*B-a*z)*Z,e[2]=(_*x-m*w+g*A)*Z,e[3]=(d*w-h*x-f*A)*Z,e[4]=(o*R-r*B-c*U)*Z,e[5]=(t*B-i*R+a*U)*Z,e[6]=(m*M-p*x-g*T)*Z,e[7]=(u*x-d*M+f*T)*Z,e[8]=(r*W-l*R+c*S)*Z,e[9]=(n*R-t*W-a*S)*Z,e[10]=(p*w-_*M+g*y)*Z,e[11]=(h*M-u*w-f*y)*Z,e[12]=(l*U-r*z-o*S)*Z,e[13]=(t*z-n*U+i*S)*Z,e[14]=(_*T-p*A-m*y)*Z,e[15]=(u*A-h*T+d*y)*Z,this}scale(e){let t=this.elements,n=e.x,i=e.y,a=e.z;return t[0]*=n,t[4]*=i,t[8]*=a,t[1]*=n,t[5]*=i,t[9]*=a,t[2]*=n,t[6]*=i,t[10]*=a,t[3]*=n,t[7]*=i,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),a=1-n,r=e.x,l=e.y,o=e.z,c=a*r,u=a*l;return this.set(c*r+n,c*l-i*o,c*o+i*l,0,c*l+i*o,u*l+n,u*o-i*r,0,c*o-i*l,u*o+i*r,a*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,a,r){return this.set(1,n,a,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,a=t._x,r=t._y,l=t._z,o=t._w,c=a+a,u=r+r,h=l+l,d=a*c,f=a*u,p=a*h,_=r*u,m=r*h,g=l*h,y=o*c,T=o*u,M=o*h,A=n.x,w=n.y,x=n.z;return i[0]=(1-(_+g))*A,i[1]=(f+M)*A,i[2]=(p-T)*A,i[3]=0,i[4]=(f-M)*w,i[5]=(1-(d+g))*w,i[6]=(m+y)*w,i[7]=0,i[8]=(p+T)*x,i[9]=(m-y)*x,i[10]=(1-(d+_))*x,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let a=this.determinantAffine();if(a===0)return n.set(1,1,1),t.identity(),this;let r=ds.set(i[0],i[1],i[2]).length(),l=ds.set(i[4],i[5],i[6]).length(),o=ds.set(i[8],i[9],i[10]).length();a<0&&(r=-r),Dn.copy(this);let c=1/r,u=1/l,h=1/o;return Dn.elements[0]*=c,Dn.elements[1]*=c,Dn.elements[2]*=c,Dn.elements[4]*=u,Dn.elements[5]*=u,Dn.elements[6]*=u,Dn.elements[8]*=h,Dn.elements[9]*=h,Dn.elements[10]*=h,t.setFromRotationMatrix(Dn),n.x=r,n.y=l,n.z=o,this}makePerspective(e,t,n,i,a,r,l=Cn,o=!1){let c=this.elements,u=2*a/(t-e),h=2*a/(n-i),d=(t+e)/(t-e),f=(n+i)/(n-i),p,_;if(o)p=a/(r-a),_=r*a/(r-a);else if(l===Cn)p=-(r+a)/(r-a),_=-2*r*a/(r-a);else if(l===Is)p=-r/(r-a),_=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,a,r,l=Cn,o=!1){let c=this.elements,u=2/(t-e),h=2/(n-i),d=-(t+e)/(t-e),f=-(n+i)/(n-i),p,_;if(o)p=1/(r-a),_=r/(r-a);else if(l===Cn)p=-2/(r-a),_=-(r+a)/(r-a);else if(l===Is)p=-1/(r-a),_=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};jo.prototype.isMatrix4=!0;var ht=jo,ds=new N,Dn=new ht,Hp=new N(0,0,0),Vp=new N(1,1,1),Ei=new N,Tr=new N,Mn=new N,Nu=new ht,Uu=new xn,En=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,a=i[0],r=i[4],l=i[8],o=i[1],c=i[5],u=i[9],h=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ct(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(l,f),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-h,a),this._z=0);break;case"ZXY":this._x=Math.asin(ct(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(o,a));break;case"ZYX":this._y=Math.asin(-ct(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(o,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,a)):(this._x=0,this._y=Math.atan2(l,f));break;case"XZY":this._z=Math.asin(-ct(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(l,a)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Nu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Nu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Uu.setFromEuler(this),this.setFromQuaternion(Uu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};En.DEFAULT_ORDER="XYZ";var Ns=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Gp=0,Fu=new N,fs=new xn,ci=new ht,wr=new N,la=new N,Wp=new N,Xp=new xn,Ou=new N(1,0,0),Bu=new N(0,1,0),zu=new N(0,0,1),ku={type:"added"},qp={type:"removed"},ps={type:"childadded",child:null},Ec={type:"childremoved",child:null},Tc=!0,wc=!0,kt=class s extends Kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=Fi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new N,t=new En,n=new xn,i=new N(1,1,1);function a(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ht},normalMatrix:{value:new et}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=Tc,this.matrixWorldAutoUpdate=wc,this.matrixWorldNeedsUpdate=!1,this.layers=new Ns,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return fs.setFromAxisAngle(e,t),this.quaternion.multiply(fs),this}rotateOnWorldAxis(e,t){return fs.setFromAxisAngle(e,t),this.quaternion.premultiply(fs),this}rotateX(e){return this.rotateOnAxis(Ou,e)}rotateY(e){return this.rotateOnAxis(Bu,e)}rotateZ(e){return this.rotateOnAxis(zu,e)}translateOnAxis(e,t){return Fu.copy(e).applyQuaternion(this.quaternion),this.position.add(Fu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ou,e)}translateY(e){return this.translateOnAxis(Bu,e)}translateZ(e){return this.translateOnAxis(zu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ci.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?wr.copy(e):wr.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),la.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ci.lookAt(la,wr,this.up):ci.lookAt(wr,la,this.up),this.quaternion.setFromRotationMatrix(ci),i&&(ci.extractRotation(i.matrixWorld),fs.setFromRotationMatrix(ci),this.quaternion.premultiply(fs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?($e("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ku),ps.child=e,this.dispatchEvent(ps),ps.child=null):$e("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(qp),Ec.child=e,this.dispatchEvent(Ec),Ec.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ci.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ci.multiply(e.parent.matrixWorld)),e.applyMatrix4(ci),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ku),ps.child=e,this.dispatchEvent(ps),ps.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let a=0,r=i.length;a<r;a++)i[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(la,e,Wp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(la,Xp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*n-a[8]*i,a[13]+=n-a[1]*t-a[5]*n-a[9]*i,a[14]+=i-a[2]*t-a[6]*n-a[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let a=this.children;for(let r=0,l=a.length;r<l;r++)a[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(l=>({...l})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function a(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(e)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=a(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let o=l.shapes;if(Array.isArray(o))for(let c=0,u=o.length;c<u;c++){let h=o[c];a(e.shapes,h)}else a(e.shapes,o)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let o=0,c=this.material.length;o<c;o++)l.push(a(e.materials,this.material[o]));i.material=l}else i.material=a(e.materials,this.material);if(this.children.length>0){i.children=[];for(let l=0;l<this.children.length;l++)i.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let l=0;l<this.animations.length;l++){let o=this.animations[l];i.animations.push(a(e.animations,o))}}if(t){let l=r(e.geometries),o=r(e.materials),c=r(e.textures),u=r(e.images),h=r(e.shapes),d=r(e.skeletons),f=r(e.animations),p=r(e.nodes);l.length>0&&(n.geometries=l),o.length>0&&(n.materials=o),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function r(l){let o=[];for(let c in l){let u=l[c];delete u.metadata,o.push(u)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return jn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Tc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){jn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Tc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return jn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),wc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){jn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),wc=e}};kt.DEFAULT_UP=new N(0,1,0);var Jt=class extends kt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Yp={type:"move"},Us=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Jt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Jt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Jt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,a=null,r=null,l=this._targetRay,o=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),g=this._getHandJoint(c,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&a!==null&&(i=a),i!==null&&(l.matrix.fromArray(i.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,i.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(i.linearVelocity)):l.hasLinearVelocity=!1,i.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(i.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Yp)))}return l!==null&&(l.visible=i!==null),o!==null&&(o.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Jt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},af={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Nn={h:0,s:0,l:0},Wi={h:0,s:0,l:0};function Ac(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Le=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=dn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,dt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=dt.workingColorSpace){if(e=Op(e,1),t=ct(t,0,1),n=ct(n,0,1),t===0)this.r=this.g=this.b=n;else{let a=n<=.5?n*(1+t):n+t-n*t,r=2*n-a;this.r=Ac(r,a,e+1/3),this.g=Ac(r,a,e),this.b=Ac(r,a,e-1/3)}return dt.colorSpaceToWorking(this,i),this}setStyle(e,t=dn){function n(a){a!==void 0&&parseFloat(a)<1&&Ze("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,r=i[1],l=i[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Ze("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=i[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(a,16),t);Ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=dn){let n=af[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=pi(e.r),this.g=pi(e.g),this.b=pi(e.b),this}copyLinearToSRGB(e){return this.r=Rs(e.r),this.g=Rs(e.g),this.b=Rs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=dn){return dt.workingToColorSpace(rn.copy(this),e),Math.round(ct(rn.r*255,0,255))*65536+Math.round(ct(rn.g*255,0,255))*256+Math.round(ct(rn.b*255,0,255))}getHexString(e=dn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.workingToColorSpace(rn.copy(this),t);let n=rn.r,i=rn.g,a=rn.b,r=Math.max(n,i,a),l=Math.min(n,i,a),o,c,u=(l+r)/2;if(l===r)o=0,c=0;else{let h=r-l;switch(c=u<=.5?h/(r+l):h/(2-r-l),r){case n:o=(i-a)/h+(i<a?6:0);break;case i:o=(a-n)/h+2;break;case a:o=(n-i)/h+4;break}o/=6}return e.h=o,e.s=c,e.l=u,e}getRGB(e,t=dt.workingColorSpace){return dt.workingToColorSpace(rn.copy(this),t),e.r=rn.r,e.g=rn.g,e.b=rn.b,e}getStyle(e=dn){dt.workingToColorSpace(rn.copy(this),e);let t=rn.r,n=rn.g,i=rn.b;return e!==dn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Nn),this.setHSL(Nn.h+e,Nn.s+t,Nn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Nn),e.getHSL(Wi),Nn.s===0&&(Nn.h=Wi.h),Wi.s===0&&(Wi.h=Nn.h);let n=vc(Nn.h,Wi.h,t),i=vc(Nn.s,Wi.s,t),a=vc(Nn.l,Wi.l,t);return this.setHSL(n,i,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*i,this.g=a[1]*t+a[4]*n+a[7]*i,this.b=a[2]*t+a[5]*n+a[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},rn=new Le;Le.NAMES=af;var Ca=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Le(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Ra=class s{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Le(e),this.near=t,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},mi=class extends kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new En,this.environmentIntensity=1,this.environmentRotation=new En,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Un=new N,hi=new N,Cc=new N,ui=new N,ms=new N,gs=new N,Hu=new N,Rc=new N,Pc=new N,Ic=new N,Lc=new Et,Dc=new Et,Nc=new Et,ji=class s{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Un.subVectors(e,t),i.cross(Un);let a=i.lengthSq();return a>0?i.multiplyScalar(1/Math.sqrt(a)):i.set(0,0,0)}static getBarycoord(e,t,n,i,a){Un.subVectors(i,t),hi.subVectors(n,t),Cc.subVectors(e,t);let r=Un.dot(Un),l=Un.dot(hi),o=Un.dot(Cc),c=hi.dot(hi),u=hi.dot(Cc),h=r*c-l*l;if(h===0)return a.set(0,0,0),null;let d=1/h,f=(c*o-l*u)*d,p=(r*u-l*o)*d;return a.set(1-f-p,p,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,ui)===null?!1:ui.x>=0&&ui.y>=0&&ui.x+ui.y<=1}static getInterpolation(e,t,n,i,a,r,l,o){return this.getBarycoord(e,t,n,i,ui)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(a,ui.x),o.addScaledVector(r,ui.y),o.addScaledVector(l,ui.z),o)}static getInterpolatedAttribute(e,t,n,i,a,r){return Lc.setScalar(0),Dc.setScalar(0),Nc.setScalar(0),Lc.fromBufferAttribute(e,t),Dc.fromBufferAttribute(e,n),Nc.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(Lc,a.x),r.addScaledVector(Dc,a.y),r.addScaledVector(Nc,a.z),r}static isFrontFacing(e,t,n,i){return Un.subVectors(n,t),hi.subVectors(e,t),Un.cross(hi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Un.subVectors(this.c,this.b),hi.subVectors(this.a,this.b),Un.cross(hi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,a){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,a)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,a=this.c,r,l;ms.subVectors(i,n),gs.subVectors(a,n),Rc.subVectors(e,n);let o=ms.dot(Rc),c=gs.dot(Rc);if(o<=0&&c<=0)return t.copy(n);Pc.subVectors(e,i);let u=ms.dot(Pc),h=gs.dot(Pc);if(u>=0&&h<=u)return t.copy(i);let d=o*h-u*c;if(d<=0&&o>=0&&u<=0&&o-u>0)return r=o/(o-u),t.copy(n).addScaledVector(ms,r);Ic.subVectors(e,a);let f=ms.dot(Ic),p=gs.dot(Ic);if(p>=0&&f<=p)return t.copy(a);let _=f*c-o*p;if(_<=0&&c>=0&&p<=0)return l=c/(c-p),t.copy(n).addScaledVector(gs,l);let m=u*p-f*h;if(m<=0&&h-u>=0&&f-p>=0)return Hu.subVectors(a,i),l=(h-u)/(h-u+(f-p)),t.copy(i).addScaledVector(Hu,l);let g=1/(m+_+d);return r=_*g,l=d*g,t.copy(n).addScaledVector(ms,r).addScaledVector(gs,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Qn=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Fn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Fn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Fn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,l=a.count;r<l;r++)e.isMesh===!0?e.getVertexPosition(r,Fn):Fn.fromBufferAttribute(a,r),Fn.applyMatrix4(e.matrixWorld),this.expandByPoint(Fn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ar.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ar.copy(n.boundingBox)),Ar.applyMatrix4(e.matrixWorld),this.union(Ar)}let i=e.children;for(let a=0,r=i.length;a<r;a++)this.expandByObject(i[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Fn),Fn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ca),Cr.subVectors(this.max,ca),xs.subVectors(e.a,ca),_s.subVectors(e.b,ca),vs.subVectors(e.c,ca),!Uc($p,xs,_s,vs,Cr)))return!1;Ti.subVectors(_s,xs),wi.subVectors(vs,_s),Xi.subVectors(xs,vs);let t=[0,-Ti.z,Ti.y,0,-wi.z,wi.y,0,-Xi.z,Xi.y,Ti.z,0,-Ti.x,wi.z,0,-wi.x,Xi.z,0,-Xi.x,-Ti.y,Ti.x,0,-wi.y,wi.x,0,-Xi.y,Xi.x,0];return Uc(t,xs,_s,vs,Cr)?(Rr.crossVectors(Ti,wi),t=[Rr.x,Rr.y,Rr.z],Uc(t,xs,_s,vs,Cr)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Fn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Fn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(di),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},di=[new N,new N,new N,new N,new N,new N,new N,new N],Fn=new N,Ar=new Qn,xs=new N,_s=new N,vs=new N,Ti=new N,wi=new N,Xi=new N,ca=new N,Cr=new N,Rr=new N,qi=new N,$p=[1,0,0,0,1,0,0,0,1];function Uc(s,e,t,n,i){for(let a=0,r=s.length-3;a<=r;a+=3){qi.fromArray(s,a);let l=i.x*Math.abs(qi.x)+i.y*Math.abs(qi.y)+i.z*Math.abs(qi.z),o=e.dot(qi),c=t.dot(qi),u=n.dot(qi);if(Math.max(-Math.max(o,c,u),Math.min(o,c,u))>l)return!1}return!0}var Gt=new N,Pr=new de,Zp=0,Dt=class extends Kn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Dh,this.updateRanges=[],this.gpuType=mn,this.version=0,this._normalizationScale=e!==void 0?zl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,a=this.itemSize;i<a;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Pr.fromBufferAttribute(this,t),Pr.applyMatrix3(e),this.setXY(t,Pr.x,Pr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix3(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):nf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):sf(e,this.array)}};var Fs=class extends Dt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Os=class extends Dt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var mt=class extends Dt{constructor(e,t,n){super(new Float32Array(e),t,n)}},jp=new Qn,ha=new N,Fc=new N,ei=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):jp.setFromPoints(e).getCenter(n);let i=0;for(let a=0,r=e.length;a<r;a++)i=Math.max(i,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ha.subVectors(e,this.center);let t=ha.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(ha,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Fc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ha.copy(e.center).add(Fc)),this.expandByPoint(ha.copy(e.center).sub(Fc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Jp=0,An=new ht,Oc=new kt,ys=new N,bn=new Qn,ua=new Qn,Yn=new N,Ir=new N,Lr=new N,Tt=class s extends Kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=Fi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Np(e)?Os:Fs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let a=new et().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return An.makeRotationFromQuaternion(e),this.applyMatrix4(An),this}rotateX(e){return An.makeRotationX(e),this.applyMatrix4(An),this}rotateY(e){return An.makeRotationY(e),this.applyMatrix4(An),this}rotateZ(e){return An.makeRotationZ(e),this.applyMatrix4(An),this}translate(e,t,n){return An.makeTranslation(e,t,n),this.applyMatrix4(An),this}scale(e,t,n){return An.makeScale(e,t,n),this.applyMatrix4(An),this}lookAt(e){return Oc.lookAt(e),Oc.updateMatrix(),this.applyMatrix4(Oc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ys).negate(),this.translate(ys.x,ys.y,ys.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,a=e.length;i<a;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new mt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let a=e[i];t.setXYZ(i,a.x,a.y,a.z||0)}e.length>t.count&&Ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let a=t[n];bn.setFromBufferAttribute(a),this.morphTargetsRelative?(Ir.addVectors(this.boundingBox.min,bn.min),Lr.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(Ir),this.boundingBox.expandByPoint(Lr)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$e('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ei);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let n=this.boundingSphere.center;if(bn.setFromBufferAttribute(e),t)for(let a=0,r=t.length;a<r;a++){let l=t[a];ua.setFromBufferAttribute(l),this.morphTargetsRelative?(Ir.addVectors(bn.min,ua.min),Lr.addVectors(bn.max,ua.max),bn.expandByPoint(Ir),bn.expandByPoint(Lr)):(bn.expandByPoint(ua.min),bn.expandByPoint(ua.max))}bn.getCenter(n);let i=0;for(let a=0,r=e.count;a<r;a++)Yn.fromBufferAttribute(e,a),i=Math.max(i,n.distanceToSquared(Yn));if(t)for(let a=0,r=t.length;a<r;a++){let l=t[a],o=this.morphTargetsRelative;for(let c=0,u=l.count;c<u;c++)Yn.fromBufferAttribute(l,c),o&&(ys.fromBufferAttribute(e,c),Yn.add(ys)),i=Math.max(i,n.distanceToSquared(Yn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&$e('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){$e("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,a=t.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==n.count)&&(r=new Dt(new Float32Array(4*n.count),4),this.setAttribute("tangent",r));let l=[],o=[],c=new Uint8Array(n.count);for(let U=0;U<n.count;U++)l[U]=new N,o[U]=new N;let u=new N,h=new N,d=new N,f=new de,p=new de,_=new de,m=new N,g=new N;function y(U,R,z){c[U]=c[R]=c[z]=1,u.fromBufferAttribute(n,U),h.fromBufferAttribute(n,R),d.fromBufferAttribute(n,z),f.fromBufferAttribute(a,U),p.fromBufferAttribute(a,R),_.fromBufferAttribute(a,z),h.sub(u),d.sub(u),p.sub(f),_.sub(f);let W=1/(p.x*_.y-_.x*p.y);isFinite(W)&&(m.copy(h).multiplyScalar(_.y).addScaledVector(d,-p.y).multiplyScalar(W),g.copy(d).multiplyScalar(p.x).addScaledVector(h,-_.x).multiplyScalar(W),l[U].add(m),l[R].add(m),l[z].add(m),o[U].add(g),o[R].add(g),o[z].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let U=0,R=T.length;U<R;++U){let z=T[U],W=z.start,B=z.count;for(let X=W,Z=Math.min(e.count,W+B);X<Z;X+=3)y(e.getX(X+0),e.getX(X+1),e.getX(X+2))}let M=new N,A=new N,w=new N,x=new N;function S(U){w.fromBufferAttribute(i,U),x.copy(w);let R=l[U];M.copy(R),M.sub(w.multiplyScalar(w.dot(R))).normalize(),M.lengthSq()===0&&(Math.abs(x.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(x,M).normalize()),A.crossVectors(x,R);let W=A.dot(o[U])<0?-1:1;r.setXYZW(U,M.x,M.y,M.z,W)}for(let U=0,R=n.count;U<R;++U)c[U]&&S(U);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Dt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new N,a=new N,r=new N,l=new N,o=new N,c=new N,u=new N,h=new N;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,_),r.fromBufferAttribute(t,m),u.subVectors(r,a),h.subVectors(i,a),u.cross(h),l.fromBufferAttribute(n,p),o.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),l.add(u),o.add(u),c.add(u),n.setXYZ(p,l.x,l.y,l.z),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),a.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),u.subVectors(r,a),h.subVectors(i,a),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Yn.fromBufferAttribute(e,t),Yn.normalize(),e.setXYZ(t,Yn.x,Yn.y,Yn.z)}toNonIndexed(){function e(l,o){let c=l.array,u=l.itemSize,h=l.normalized,d=new c.constructor(o.length*u),f=0,p=0;for(let _=0,m=o.length;_<m;_++){l.isInterleavedBufferAttribute?f=o[_]*l.data.stride+l.offset:f=o[_]*u;for(let g=0;g<u;g++)d[p++]=c[f++]}return new Dt(d,u,h)}if(this.index===null)return Ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let l in i){let o=i[l],c=e(o,n);t.setAttribute(l,c)}let a=this.morphAttributes;for(let l in a){let o=[],c=a[l];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=e(d,n);o.push(f)}t.morphAttributes[l]=o}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let l=0,o=r.length;l<o;l++){let c=r[l];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let c in o)o[c]!==void 0&&(e[c]=o[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let o in n){let c=n[o];e.data.attributes[o]=c.toJSON(e.data)}let i={},a=!1;for(let o in this.morphAttributes){let c=this.morphAttributes[o],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(i[o]=u,a=!0)}a&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(t))}let a=e.morphAttributes;for(let c in a){let u=[],h=a[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let c=0,u=r.length;c<u;c++){let h=r[c];this.addGroup(h.start,h.count,h.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let o=e.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pa=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Dh,this.updateRanges=[],this.version=0,this.uuid=Fi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,a=this.stride;i<a;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Vu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Vu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Vu(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Fi()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var un=new N,Bs=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?zl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyMatrix4(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyNormalMatrix(e),this.setXYZ(t,un.x,un.y,un.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.transformDirection(e),this.setXYZ(t,un.x,un.y,un.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),a=this._normalize(a)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=a,this}clone(e){if(e===void 0){Ta("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[i+a])}return new Dt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ta("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[i+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):nf(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):sf(e,this.data.array)}},Bc=new N,Kp=new N,Qp=new et,On=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Bc.subVectors(n,t).cross(Kp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(Bc),a=this.normal.dot(i);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/a;return n===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Qp.getNormalMatrix(e),i=this.coplanarPoint(Bc).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},em=0,Bn=class extends Kn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=Fi(),this.name="",this.type="Material",this.blending=$s,this.side=Di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fh,this.blendDst=ph,this.blendEquation=is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Le(0,0,0),this.blendAlpha=0,this.depthFunc=Ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ho,this.stencilZFail=ho,this.stencilZPass=ho,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ze(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(a){let r=[];for(let l in a){let o=a[l];delete o.metadata,r.push(o)}return r}if(t){let a=i(e.textures),r=i(e.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Le().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new On().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new de().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new de().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let a=0;a!==i;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},zs=class extends Bn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ms,da=new N,bs=new N,Ss=new N,Es=new de,fa=new de,rf=new ht,Dr=new N,pa=new N,Nr=new N,Gu=new de,zc=new de,Wu=new de,Ia=class extends kt{constructor(e=new zs){if(super(),this.isSprite=!0,this.type="Sprite",Ms===void 0){Ms=new Tt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Pa(t,5);Ms.setIndex([0,1,2,0,2,3]),Ms.setAttribute("position",new Bs(n,3,0,!1)),Ms.setAttribute("uv",new Bs(n,2,3,!1))}this.geometry=Ms,this.material=e,this.center=new de(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&$e('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),bs.setFromMatrixScale(this.matrixWorld),rf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ss.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&bs.multiplyScalar(-Ss.z);let n=this.material.rotation,i,a;n!==0&&(a=Math.cos(n),i=Math.sin(n));let r=this.center;Ur(Dr.set(-.5,-.5,0),Ss,r,bs,i,a),Ur(pa.set(.5,-.5,0),Ss,r,bs,i,a),Ur(Nr.set(.5,.5,0),Ss,r,bs,i,a),Gu.set(0,0),zc.set(1,0),Wu.set(1,1);let l=e.ray.intersectTriangle(Dr,pa,Nr,!1,da);if(l===null&&(Ur(pa.set(-.5,.5,0),Ss,r,bs,i,a),zc.set(0,1),l=e.ray.intersectTriangle(Dr,Nr,pa,!1,da),l===null))return;let o=e.ray.origin.distanceTo(da);o<e.near||o>e.far||t.push({distance:o,point:da.clone(),uv:ji.getInterpolation(da,Dr,pa,Nr,Gu,zc,Wu,new de),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Ur(s,e,t,n,i,a){Es.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(fa.x=a*Es.x-i*Es.y,fa.y=i*Es.x+a*Es.y):fa.copy(Es),s.copy(e),s.x+=fa.x,s.y+=fa.y,s.applyMatrix4(rf)}var fi=new N,kc=new N,Fr=new N,Or=new N,Ji=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=fi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(fi.copy(this.origin).addScaledVector(this.direction,t),fi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){kc.copy(e).add(t).multiplyScalar(.5),Fr.copy(t).sub(e).normalize(),Or.copy(this.origin).sub(kc);let a=e.distanceTo(t)*.5,r=-this.direction.dot(Fr),l=Or.dot(this.direction),o=-Or.dot(Fr),c=Or.lengthSq(),u=Math.abs(1-r*r),h,d,f,p;if(u>0)if(h=r*o-l,d=r*l-o,p=a*u,h>=0)if(d>=-p)if(d<=p){let _=1/u;h*=_,d*=_,f=h*(h+r*d+2*l)+d*(r*h+d+2*o)+c}else d=a,h=Math.max(0,-(r*d+l)),f=-h*h+d*(d+2*o)+c;else d=-a,h=Math.max(0,-(r*d+l)),f=-h*h+d*(d+2*o)+c;else d<=-p?(h=Math.max(0,-(-r*a+l)),d=h>0?-a:Math.min(Math.max(-a,-o),a),f=-h*h+d*(d+2*o)+c):d<=p?(h=0,d=Math.min(Math.max(-a,-o),a),f=d*(d+2*o)+c):(h=Math.max(0,-(r*a+l)),d=h>0?a:Math.min(Math.max(-a,-o),a),f=-h*h+d*(d+2*o)+c);else d=r>0?-a:a,h=Math.max(0,-(r*d+l)),f=-h*h+d*(d+2*o)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(kc).addScaledVector(Fr,d),f}intersectSphere(e,t){if(e.radius<0)return null;fi.subVectors(e.center,this.origin);let n=fi.dot(this.direction),i=fi.dot(fi)-n*n,a=e.radius*e.radius;if(i>a)return null;let r=Math.sqrt(a-i),l=n-r,o=n+r;return o<0?null:l<0?this.at(o,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,a,r,l,o,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),u>=0?(a=(e.min.y-d.y)*u,r=(e.max.y-d.y)*u):(a=(e.max.y-d.y)*u,r=(e.min.y-d.y)*u),n>r||a>i||((a>n||isNaN(n))&&(n=a),(r<i||isNaN(i))&&(i=r),h>=0?(l=(e.min.z-d.z)*h,o=(e.max.z-d.z)*h):(l=(e.max.z-d.z)*h,o=(e.min.z-d.z)*h),n>o||l>i)||((l>n||n!==n)&&(n=l),(o<i||i!==i)&&(i=o),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,fi)!==null}intersectTriangle(e,t,n,i,a){let r=this.origin,l=this.direction,o=l.x,c=l.y,u=l.z,h=e.x-r.x,d=e.y-r.y,f=e.z-r.z,p=t.x-r.x,_=t.y-r.y,m=t.z-r.z,g=n.x-r.x,y=n.y-r.y,T=n.z-r.z,M=Math.abs(o),A=Math.abs(c),w=Math.abs(u),x,S,U,R,z,W,B,X,Z,j,H,re;if(M>=A&&M>=w?(U=o,W=h,Z=p,re=g,o>=0?(x=c,S=u,R=d,z=f,B=_,X=m,j=y,H=T):(x=u,S=c,R=f,z=d,B=m,X=_,j=T,H=y)):A>=w?(U=c,W=d,Z=_,re=y,c>=0?(x=u,S=o,R=f,z=h,B=m,X=p,j=T,H=g):(x=o,S=u,R=h,z=f,B=p,X=m,j=g,H=T)):(U=u,W=f,Z=m,re=T,u>=0?(x=o,S=c,R=h,z=d,B=p,X=_,j=g,H=y):(x=c,S=o,R=d,z=h,B=_,X=p,j=y,H=g)),U===0)return null;let J=x/U,le=S/U,_e=1/U,Pe=R-J*W,De=z-le*W,ee=B-J*Z,Ee=X-le*Z,Ne=j-J*re,Xe=H-le*re,ve=Ne*Ee-Xe*ee,Ge=Pe*Xe-De*Ne,_t=ee*De-Ee*Pe;if(i){if(ve<0||Ge<0||_t<0)return null}else if((ve<0||Ge<0||_t<0)&&(ve>0||Ge>0||_t>0))return null;let ze=ve+Ge+_t;if(ze===0)return null;let tt=_e*(ve*W+Ge*Z+_t*re);return(ze>0?tt<0:tt>0)?null:this.at(tt/ze,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},on=class extends Bn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=Ko,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Xu=new ht,Yi=new Ji,Br=new ei,qu=new N,zr=new N,kr=new N,Hr=new N,Yu=new N,$u=new N,Zu=new N,Vr=new de,Gr=new de,Wr=new de,Hc=new Et,Xr=new Et,ju=new N,qr=new N,Ve=class extends kt{constructor(e=new Tt,t=new on){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){let l=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=a}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,a=i.attributes[e],r=i.morphAttributes[e],l=i.morphTargetsRelative;n.fromBufferAttribute(a,t);let o=this.morphTargetInfluences;if(r&&o){Xr.setScalar(0);for(let c=0,u=r.length;c<u;c++){let h=o[c];h!==0&&(Hc.fromBufferAttribute(r[c],t),l?Xr.addScaledVector(Hc,h):Xr.addScaledVector(Hc.sub(n),h))}n.add(Xr)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,a=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Br.copy(n.boundingSphere),Br.applyMatrix4(a),Yi.copy(e.ray).recast(e.near),!(Br.containsPoint(Yi.origin)===!1&&(Yi.intersectSphere(Br,qu)===null||Yi.origin.distanceToSquared(qu)>(e.far-e.near)**2))&&(Xu.copy(a).invert(),Yi.copy(e.ray).applyMatrix4(Xu),!(n.boundingBox!==null&&Yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Yi)))}_computeIntersections(e,t,n){let i,a=this.geometry,r=this.material,l=a.index,o=a.attributes.position,c=a.attributes.uv,u=a.attributes.uv1,h=a.attributes.normal,d=a.groups,f=a.drawRange;if(l!==null)if(Array.isArray(r))for(let p=0,_=d.length;p<_;p++){let m=d[p],g=r[m.materialIndex],y=Math.max(m.start,f.start),T=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let M=y,A=T;M<A;M+=3){let w=l.getX(M),x=l.getX(M+1),S=l.getX(M+2);i=Yr(this,g,e,n,c,u,h,w,x,S),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let p=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=p,g=_;m<g;m+=3){let y=l.getX(m),T=l.getX(m+1),M=l.getX(m+2);i=Yr(this,r,e,n,c,u,h,y,T,M),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(o!==void 0)if(Array.isArray(r))for(let p=0,_=d.length;p<_;p++){let m=d[p],g=r[m.materialIndex],y=Math.max(m.start,f.start),T=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let M=y,A=T;M<A;M+=3){let w=M,x=M+1,S=M+2;i=Yr(this,g,e,n,c,u,h,w,x,S),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let p=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=p,g=_;m<g;m+=3){let y=m,T=m+1,M=m+2;i=Yr(this,r,e,n,c,u,h,y,T,M),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function tm(s,e,t,n,i,a,r,l){let o;if(e.side===Kt?o=n.intersectTriangle(r,a,i,!0,l):o=n.intersectTriangle(i,a,r,e.side===Di,l),o===null)return null;qr.copy(l),qr.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(qr);return c<t.near||c>t.far?null:{distance:c,point:qr.clone(),object:s}}function Yr(s,e,t,n,i,a,r,l,o,c){s.getVertexAttribute("position",l,zr),s.getVertexAttribute("position",o,kr),s.getVertexAttribute("position",c,Hr);let u=tm(s,e,t,n,zr,kr,Hr,ju);if(u){let h=new N;ji.getBarycoord(ju,zr,kr,Hr,h),i&&(s.getVertexAttribute("uv",l,Vr),s.getVertexAttribute("uv",o,Gr),s.getVertexAttribute("uv",c,Wr),u.uv=new de().addScaledVector(Vr,h.x).addScaledVector(Gr,h.y).addScaledVector(Wr,h.z)),a&&(s.getVertexAttribute("uv1",l,Vr),s.getVertexAttribute("uv1",o,Gr),s.getVertexAttribute("uv1",c,Wr),u.uv1=new de().addScaledVector(Vr,h.x).addScaledVector(Gr,h.y).addScaledVector(Wr,h.z)),r&&(s.getVertexAttribute("normal",l,Yu),s.getVertexAttribute("normal",o,$u),s.getVertexAttribute("normal",c,Zu),u.normal=new N().addScaledVector(Yu,h.x).addScaledVector($u,h.y).addScaledVector(Zu,h.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:l,b:o,c,normal:new N,materialIndex:0};ji.getNormal(zr,kr,Hr,d.normal),u.face=d,u.barycoord=h}return u}var La=class extends pn{constructor(e=null,t=1,n=1,i,a,r,l,o,c=Ut,u=Ut,h,d){super(null,r,l,o,c,u,i,a,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ks=class extends Dt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ts=new ht,Ju=new ht,$r=[],Ku=new Qn,nm=new ht,ma=new Ve,ga=new ei,Da=class extends Ve{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ks(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,nm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Qn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ts),Ku.copy(e.boundingBox).applyMatrix4(Ts),this.boundingBox.union(Ku)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ei),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ts),ga.copy(e.boundingSphere).applyMatrix4(Ts),this.boundingSphere.union(ga)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,a=n.length+1,r=e*a+1;for(let l=0;l<n.length;l++)n[l]=i[r+l]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(ma.geometry=this.geometry,ma.material=this.material,ma.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ga.copy(this.boundingSphere),ga.applyMatrix4(n),e.ray.intersectsSphere(ga)!==!1))for(let a=0;a<i;a++){this.getMatrixAt(a,Ts),Ju.multiplyMatrices(n,Ts),ma.matrixWorld=Ju,ma.raycast(e,$r);for(let r=0,l=$r.length;r<l;r++){let o=$r[r];o.instanceId=a,o.object=this,t.push(o)}$r.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ks(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new La(new Float32Array(i*this.count),i,this.count,il,mn));let a=this.morphTexture.source.data.data,r=0;for(let c=0;c<n.length;c++)r+=n[c];let l=this.geometry.morphTargetsRelative?1:1-r,o=i*e;return a[o]=l,a.set(n,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},$i=new ei,im=new de(.5,.5),Zr=new N,Ci=class{constructor(e=new On,t=new On,n=new On,i=new On,a=new On,r=new On){this.planes=[e,t,n,i,a,r]}set(e,t,n,i,a,r){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(i),l[4].copy(a),l[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Cn,n=!1){let i=this.planes,a=e.elements,r=a[0],l=a[1],o=a[2],c=a[3],u=a[4],h=a[5],d=a[6],f=a[7],p=a[8],_=a[9],m=a[10],g=a[11],y=a[12],T=a[13],M=a[14],A=a[15];if(i[0].setComponents(c-r,f-u,g-p,A-y).normalize(),i[1].setComponents(c+r,f+u,g+p,A+y).normalize(),i[2].setComponents(c+l,f+h,g+_,A+T).normalize(),i[3].setComponents(c-l,f-h,g-_,A-T).normalize(),n)i[4].setComponents(o,d,m,M).normalize(),i[5].setComponents(c-o,f-d,g-m,A-M).normalize();else if(i[4].setComponents(c-o,f-d,g-m,A-M).normalize(),t===Cn)i[5].setComponents(c+o,f+d,g+m,A+M).normalize();else if(t===Is)i[5].setComponents(o,d,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),$i.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),$i.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere($i)}intersectsSprite(e){$i.center.set(0,0,0);let t=im.distanceTo(e.center);return $i.radius=.7071067811865476+t,$i.applyMatrix4(e.matrixWorld),this.intersectsSphere($i)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Zr.x=i.normal.x>0?e.max.x:e.min.x,Zr.y=i.normal.y>0?e.max.y:e.min.y,Zr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Zr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Qu=new ht,wo=class s{constructor(){this.coordinateSystem=Cn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let a=t[i];Qu.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),n[i]===void 0&&(n[i]=new Ci),n[i].setFromProjectionMatrix(Qu,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new Ci),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}};var Rn=class extends Bn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Le(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ao=new N,Co=new N,ed=new ht,xa=new Ji,jr=new ei,Vc=new N,td=new N,Ki=class extends kt{constructor(e=new Tt,t=new Rn){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,a=t.count;i<a;i++)Ao.fromBufferAttribute(t,i-1),Co.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Ao.distanceTo(Co);e.setAttribute("lineDistance",new mt(n,1))}else Ze("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,a=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),jr.copy(n.boundingSphere),jr.applyMatrix4(i),jr.radius+=a,e.ray.intersectsSphere(jr)===!1)return;ed.copy(i).invert(),xa.copy(e.ray).applyMatrix4(ed);let l=a/i.getMaxScaleOnAxis(),o=l*l,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let f=Math.max(0,r.start),p=Math.min(u.count,r.start+r.count);for(let _=f,m=p-1;_<m;_+=c){let g=u.getX(_),y=u.getX(_+1),T=Jr(this,e,xa,o,g,y,_);T&&t.push(T)}if(this.isLineLoop){let _=u.getX(p-1),m=u.getX(f),g=Jr(this,e,xa,o,_,m,p-1);g&&t.push(g)}}else{let f=Math.max(0,r.start),p=Math.min(d.count,r.start+r.count);for(let _=f,m=p-1;_<m;_+=c){let g=Jr(this,e,xa,o,_,_+1,_);g&&t.push(g)}if(this.isLineLoop){let _=Jr(this,e,xa,o,p-1,f,p-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){let l=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=a}}}}};function Jr(s,e,t,n,i,a,r){let l=s.geometry.attributes.position;if(Ao.fromBufferAttribute(l,i),Co.fromBufferAttribute(l,a),t.distanceSqToSegment(Ao,Co,Vc,td)>n)return;Vc.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Vc);if(!(c<e.near||c>e.far))return{distance:c,point:td.clone().applyMatrix4(s.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:s}}var nd=new N,id=new N,Ri=class extends Ki{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,a=t.count;i<a;i+=2)nd.fromBufferAttribute(t,i),id.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+nd.distanceTo(id);e.setAttribute("lineDistance",new mt(n,1))}else Ze("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Hs=class extends Bn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},sd=new ht,Kc=new Ji,Kr=new ei,Qr=new N,Na=class extends kt{constructor(e=new Tt,t=new Hs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,a=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Kr.copy(n.boundingSphere),Kr.applyMatrix4(i),Kr.radius+=a,e.ray.intersectsSphere(Kr)===!1)return;sd.copy(i).invert(),Kc.copy(e.ray).applyMatrix4(sd);let l=a/i.getMaxScaleOnAxis(),o=l*l,c=n.index,h=n.attributes.position;if(c!==null){let d=Math.max(0,r.start),f=Math.min(c.count,r.start+r.count);for(let p=d,_=f;p<_;p++){let m=c.getX(p);Qr.fromBufferAttribute(h,m),ad(Qr,m,o,i,e,t,this)}}else{let d=Math.max(0,r.start),f=Math.min(h.count,r.start+r.count);for(let p=d,_=f;p<_;p++)Qr.fromBufferAttribute(h,p),ad(Qr,p,o,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){let l=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=a}}}}};function ad(s,e,t,n,i,a,r){let l=Kc.distanceSqToPoint(s);if(l<t){let o=new N;Kc.closestPointToPoint(s,o),o.applyMatrix4(n);let c=i.ray.origin.distanceTo(o);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(l),point:o,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}var Ua=class extends pn{constructor(e=[],t=yi,n,i,a,r,l,o,c,u){super(e,t,n,i,a,r,l,o,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Fa=class extends pn{constructor(e,t,n,i,a,r,l,o,c){super(e,t,n,i,a,r,l,o,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var gi=class extends pn{constructor(e,t,n=Hn,i,a,r,l=Ut,o=Ut,c,u=Jn,h=1){if(u!==Jn&&u!==ai)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,i,a,r,l,o,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ds(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Oa=class extends gi{constructor(e,t=Hn,n=yi,i,a,r=Ut,l=Ut,o,c=Jn){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,i,a,r,l,o,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ba=class extends pn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ti=class s extends Tt{constructor(e=1,t=1,n=1,i=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:a,depthSegments:r};let l=this;i=Math.floor(i),a=Math.floor(a),r=Math.floor(r);let o=[],c=[],u=[],h=[],d=0,f=0;p("z","y","x",-1,-1,n,t,e,r,a,0),p("z","y","x",1,-1,n,t,-e,r,a,1),p("x","z","y",1,1,e,n,t,i,r,2),p("x","z","y",1,-1,e,n,-t,i,r,3),p("x","y","z",1,-1,e,t,n,i,a,4),p("x","y","z",-1,-1,e,t,-n,i,a,5),this.setIndex(o),this.setAttribute("position",new mt(c,3)),this.setAttribute("normal",new mt(u,3)),this.setAttribute("uv",new mt(h,2));function p(_,m,g,y,T,M,A,w,x,S,U){let R=M/x,z=A/S,W=M/2,B=A/2,X=w/2,Z=x+1,j=S+1,H=0,re=0,J=new N;for(let le=0;le<j;le++){let _e=le*z-B;for(let Pe=0;Pe<Z;Pe++){let De=Pe*R-W;J[_]=De*y,J[m]=_e*T,J[g]=X,c.push(J.x,J.y,J.z),J[_]=0,J[m]=0,J[g]=w>0?1:-1,u.push(J.x,J.y,J.z),h.push(Pe/x),h.push(1-le/S),H+=1}}for(let le=0;le<S;le++)for(let _e=0;_e<x;_e++){let Pe=d+_e+Z*le,De=d+_e+Z*(le+1),ee=d+(_e+1)+Z*(le+1),Ee=d+(_e+1)+Z*le;o.push(Pe,De,Ee),o.push(De,ee,Ee),re+=6}l.addGroup(f,re,U),f+=re,d+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var za=class s extends Tt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let a=[],r=[],l=[],o=[],c=new N,u=new de;r.push(0,0,0),l.push(0,0,1),o.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let f=n+h/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),r.push(c.x,c.y,c.z),l.push(0,0,1),u.x=(r[d]/e+1)/2,u.y=(r[d+1]/e+1)/2,o.push(u.x,u.y)}for(let h=1;h<=t;h++)a.push(h,h+1,0);this.setIndex(a),this.setAttribute("position",new mt(r,3)),this.setAttribute("normal",new mt(l,3)),this.setAttribute("uv",new mt(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},zn=class s extends Tt{constructor(e=1,t=1,n=1,i=32,a=1,r=!1,l=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:a,openEnded:r,thetaStart:l,thetaLength:o};let c=this;i=Math.floor(i),a=Math.floor(a);let u=[],h=[],d=[],f=[],p=0,_=[],m=n/2,g=0;y(),r===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new mt(h,3)),this.setAttribute("normal",new mt(d,3)),this.setAttribute("uv",new mt(f,2));function y(){let M=new N,A=new N,w=0,x=(t-e)/n;for(let S=0;S<=a;S++){let U=[],R=S/a,z=R*(t-e)+e;for(let W=0;W<=i;W++){let B=W/i,X=B*o+l,Z=Math.sin(X),j=Math.cos(X);A.x=z*Z,A.y=-R*n+m,A.z=z*j,h.push(A.x,A.y,A.z),M.set(Z,x,j).normalize(),d.push(M.x,M.y,M.z),f.push(B,1-R),U.push(p++)}_.push(U)}for(let S=0;S<i;S++)for(let U=0;U<a;U++){let R=_[U][S],z=_[U+1][S],W=_[U+1][S+1],B=_[U][S+1];(e>0||U!==0)&&(u.push(R,z,B),w+=3),(t>0||U!==a-1)&&(u.push(z,W,B),w+=3)}c.addGroup(g,w,0),g+=w}function T(M){let A=p,w=new de,x=new N,S=0,U=M===!0?e:t,R=M===!0?1:-1;for(let W=1;W<=i;W++)h.push(0,m*R,0),d.push(0,R,0),f.push(.5,.5),p++;let z=p;for(let W=0;W<=i;W++){let X=W/i*o+l,Z=Math.cos(X),j=Math.sin(X);x.x=U*j,x.y=m*R,x.z=U*Z,h.push(x.x,x.y,x.z),d.push(0,R,0),w.x=Z*.5+.5,w.y=j*.5*R+.5,f.push(w.x,w.y),p++}for(let W=0;W<i;W++){let B=A+W,X=z+W;M===!0?u.push(X,X+1,B):u.push(X+1,X,B),S+=3}c.addGroup(g,S,M===!0?1:2),g+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ni=class s extends zn{constructor(e=1,t=1,n=32,i=1,a=!1,r=0,l=Math.PI*2){super(0,e,t,n,i,a,r,l),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:a,thetaStart:r,thetaLength:l}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ro=class s extends Tt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let a=[],r=[];l(i),c(n),u(),this.setAttribute("position",new mt(a,3)),this.setAttribute("normal",new mt(a.slice(),3)),this.setAttribute("uv",new mt(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function l(y){let T=new N,M=new N,A=new N;for(let w=0;w<t.length;w+=3)f(t[w+0],T),f(t[w+1],M),f(t[w+2],A),o(T,M,A,y)}function o(y,T,M,A){let w=A+1,x=[];for(let S=0;S<=w;S++){x[S]=[];let U=y.clone().lerp(M,S/w),R=T.clone().lerp(M,S/w),z=w-S;for(let W=0;W<=z;W++)W===0&&S===w?x[S][W]=U:x[S][W]=U.clone().lerp(R,W/z)}for(let S=0;S<w;S++)for(let U=0;U<2*(w-S)-1;U++){let R=Math.floor(U/2);U%2===0?(d(x[S][R+1]),d(x[S+1][R]),d(x[S][R])):(d(x[S][R+1]),d(x[S+1][R+1]),d(x[S+1][R]))}}function c(y){let T=new N;for(let M=0;M<a.length;M+=3)T.x=a[M+0],T.y=a[M+1],T.z=a[M+2],T.normalize().multiplyScalar(y),a[M+0]=T.x,a[M+1]=T.y,a[M+2]=T.z}function u(){let y=new N;for(let T=0;T<a.length;T+=3){y.x=a[T+0],y.y=a[T+1],y.z=a[T+2];let M=m(y)/2/Math.PI+.5,A=g(y)/Math.PI+.5;r.push(M,1-A)}p(),h()}function h(){for(let y=0;y<r.length;y+=6){let T=r[y+0],M=r[y+2],A=r[y+4],w=Math.max(T,M,A),x=Math.min(T,M,A);w>.9&&x<.1&&(T<.2&&(r[y+0]+=1),M<.2&&(r[y+2]+=1),A<.2&&(r[y+4]+=1))}}function d(y){a.push(y.x,y.y,y.z)}function f(y,T){let M=y*3;T.x=e[M+0],T.y=e[M+1],T.z=e[M+2]}function p(){let y=new N,T=new N,M=new N,A=new N,w=new de,x=new de,S=new de;for(let U=0,R=0;U<a.length;U+=9,R+=6){y.set(a[U+0],a[U+1],a[U+2]),T.set(a[U+3],a[U+4],a[U+5]),M.set(a[U+6],a[U+7],a[U+8]),w.set(r[R+0],r[R+1]),x.set(r[R+2],r[R+3]),S.set(r[R+4],r[R+5]),A.copy(y).add(T).add(M).divideScalar(3);let z=m(A);_(w,R+0,y,z),_(x,R+2,T,z),_(S,R+4,M,z)}}function _(y,T,M,A){A<0&&y.x===1&&(r[T]=y.x-1),M.x===0&&M.z===0&&(r[T]=A/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.detail)}};var eo=new N,to=new N,Gc=new N,no=new ji,ka=class extends Tt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),a=Math.cos(uo*t),r=e.getIndex(),l=e.getAttribute("position"),o=r?r.count:l.count,c=[0,0,0],u=["a","b","c"],h=new Array(3),d=new Map,f=[];for(let p=0;p<o;p+=3){r?(c[0]=r.getX(p),c[1]=r.getX(p+1),c[2]=r.getX(p+2)):(c[0]=p,c[1]=p+1,c[2]=p+2);let{a:_,b:m,c:g}=no;if(_.fromBufferAttribute(l,c[0]),m.fromBufferAttribute(l,c[1]),g.fromBufferAttribute(l,c[2]),no.getNormal(Gc),h[0]=`${Math.round(_.x*i)},${Math.round(_.y*i)},${Math.round(_.z*i)}`,h[1]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,h[2]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let y=0;y<3;y++){let T=(y+1)%3,M=h[y],A=h[T],w=no[u[y]],x=no[u[T]],S=`${M}_${A}`,U=`${A}_${M}`,R=d.get(U);R?(Gc.dot(R.normal)<=a&&(f.push(w.x,w.y,w.z),f.push(x.x,x.y,x.z)),d.set(U,null)):d.has(S)||d.set(S,{index0:c[y],index1:c[T],normal:Gc.clone()})}}for(let p of d.values())if(p){let{index0:_,index1:m}=p;eo.fromBufferAttribute(l,_),to.fromBufferAttribute(l,m),f.push(eo.x,eo.y,eo.z),f.push(to.x,to.y,to.z)}this.setAttribute("position",new mt(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Tn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ze("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),a=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),a+=n.distanceTo(i),t.push(a),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,a=n.length,r;t?r=t:r=e*n[a-1];let l=0,o=a-1,c;for(;l<=o;)if(i=Math.floor(l+(o-l)/2),c=n[i]-r,c<0)l=i+1;else if(c>0)o=i-1;else{o=i;break}if(i=o,n[i]===r)return i/(a-1);let u=n[i],d=n[i+1]-u,f=(r-u)/d;return(i+f)/(a-1)}getTangent(e,t){let i=e-1e-4,a=e+1e-4;i<0&&(i=0),a>1&&(a=1);let r=this.getPoint(i),l=this.getPoint(a),o=t||(r.isVector2?new de:new N);return o.copy(l).sub(r).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new N,i=[],a=[],r=[],l=new N,o=new ht;for(let f=0;f<=e;f++){let p=f/e;i[f]=this.getTangentAt(p,new N)}a[0]=new N,r[0]=new N;let c=Number.MAX_VALUE,u=Math.abs(i[0].x),h=Math.abs(i[0].y),d=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),l.crossVectors(i[0],n).normalize(),a[0].crossVectors(i[0],l),r[0].crossVectors(i[0],a[0]);for(let f=1;f<=e;f++){if(a[f]=a[f-1].clone(),r[f]=r[f-1].clone(),l.crossVectors(i[f-1],i[f]),l.length()>Number.EPSILON){l.normalize();let p=Math.acos(ct(i[f-1].dot(i[f]),-1,1));a[f].applyMatrix4(o.makeRotationAxis(l,p))}r[f].crossVectors(i[f],a[f])}if(t===!0){let f=Math.acos(ct(a[0].dot(a[e]),-1,1));f/=e,i[0].dot(l.crossVectors(a[0],a[e]))>0&&(f=-f);for(let p=1;p<=e;p++)a[p].applyMatrix4(o.makeRotationAxis(i[p],f*p)),r[p].crossVectors(i[p],a[p])}return{tangents:i,normals:a,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Vs=class extends Tn{constructor(e=0,t=0,n=1,i=1,a=0,r=Math.PI*2,l=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=a,this.aEndAngle=r,this.aClockwise=l,this.aRotation=o}getPoint(e,t=new de){let n=t,i=Math.PI*2,a=this.aEndAngle-this.aStartAngle,r=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=i;for(;a>i;)a-=i;a<Number.EPSILON&&(r?a=0:a=i),this.aClockwise===!0&&!r&&(a===i?a=-i:a=a-i);let l=this.aStartAngle+e*a,o=this.aX+this.xRadius*Math.cos(l),c=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=o-this.aX,f=c-this.aY;o=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return n.set(o,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Po=class extends Vs{constructor(e,t,n,i,a,r){super(e,t,n,n,i,a,r),this.isArcCurve=!0,this.type="ArcCurve"}};function Uh(){let s=0,e=0,t=0,n=0;function i(a,r,l,o){s=a,e=l,t=-3*a+3*r-2*l-o,n=2*a-2*r+l+o}return{initCatmullRom:function(a,r,l,o,c){i(r,l,c*(l-a),c*(o-r))},initNonuniformCatmullRom:function(a,r,l,o,c,u,h){let d=(r-a)/c-(l-a)/(c+u)+(l-r)/u,f=(l-r)/u-(o-r)/(u+h)+(o-l)/h;d*=u,f*=u,i(r,l,d,f)},calc:function(a){let r=a*a,l=r*a;return s+e*a+t*r+n*l}}}var rd=new N,od=new N,Wc=new Uh,Xc=new Uh,qc=new Uh,Io=class extends Tn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new N){let n=t,i=this.points,a=i.length,r=(a-(this.closed?0:1))*e,l=Math.floor(r),o=r-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/a)+1)*a:o===0&&l===a-1&&(l=a-2,o=1);let c,u;this.closed||l>0?c=i[(l-1)%a]:(od.subVectors(i[0],i[1]).add(i[0]),c=od);let h=i[l%a],d=i[(l+1)%a];if(this.closed||l+2<a?u=i[(l+2)%a]:(rd.subVectors(i[a-1],i[a-2]).add(i[a-1]),u=rd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(h),f),_=Math.pow(h.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(u),f);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),Wc.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,p,_,m),Xc.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,p,_,m),qc.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,p,_,m)}else this.curveType==="catmullrom"&&(Wc.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),Xc.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),qc.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(Wc.calc(o),Xc.calc(o),qc.calc(o)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new N().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ld(s,e,t,n,i){let a=(n-e)*.5,r=(i-t)*.5,l=s*s,o=s*l;return(2*t-2*n+a+r)*o+(-3*t+3*n-2*a-r)*l+a*s+t}function sm(s,e){let t=1-s;return t*t*e}function am(s,e){return 2*(1-s)*s*e}function rm(s,e){return s*s*e}function va(s,e,t,n){return sm(s,e)+am(s,t)+rm(s,n)}function om(s,e){let t=1-s;return t*t*t*e}function lm(s,e){let t=1-s;return 3*t*t*s*e}function cm(s,e){return 3*(1-s)*s*s*e}function hm(s,e){return s*s*s*e}function ya(s,e,t,n,i){return om(s,e)+lm(s,t)+cm(s,n)+hm(s,i)}var Ha=class extends Tn{constructor(e=new de,t=new de,n=new de,i=new de){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new de){let n=t,i=this.v0,a=this.v1,r=this.v2,l=this.v3;return n.set(ya(e,i.x,a.x,r.x,l.x),ya(e,i.y,a.y,r.y,l.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Lo=class extends Tn{constructor(e=new N,t=new N,n=new N,i=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new N){let n=t,i=this.v0,a=this.v1,r=this.v2,l=this.v3;return n.set(ya(e,i.x,a.x,r.x,l.x),ya(e,i.y,a.y,r.y,l.y),ya(e,i.z,a.z,r.z,l.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Va=class extends Tn{constructor(e=new de,t=new de){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new de){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new de){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Do=class extends Tn{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ga=class extends Tn{constructor(e=new de,t=new de,n=new de){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new de){let n=t,i=this.v0,a=this.v1,r=this.v2;return n.set(va(e,i.x,a.x,r.x),va(e,i.y,a.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},No=class extends Tn{constructor(e=new N,t=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new N){let n=t,i=this.v0,a=this.v1,r=this.v2;return n.set(va(e,i.x,a.x,r.x),va(e,i.y,a.y,r.y),va(e,i.z,a.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wa=class extends Tn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new de){let n=t,i=this.points,a=(i.length-1)*e,r=Math.floor(a),l=a-r,o=i[r===0?r:r-1],c=i[r],u=i[r>i.length-2?i.length-1:r+1],h=i[r>i.length-3?i.length-1:r+2];return n.set(ld(l,o.x,c.x,u.x,h.x),ld(l,o.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new de().fromArray(i))}return this}},Qc=Object.freeze({__proto__:null,ArcCurve:Po,CatmullRomCurve3:Io,CubicBezierCurve:Ha,CubicBezierCurve3:Lo,EllipseCurve:Vs,LineCurve:Va,LineCurve3:Do,QuadraticBezierCurve:Ga,QuadraticBezierCurve3:No,SplineCurve:Wa}),Uo=class extends Tn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Qc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),a=0;for(;a<i.length;){if(i[a]>=n){let r=i[a]-n,l=this.curves[a],o=l.getLength(),c=o===0?0:1-r/o;return l.getPointAt(c,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,a=this.curves;i<a.length;i++){let r=a[i],l=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,o=r.getPoints(l);for(let c=0;c<o.length;c++){let u=o[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Qc[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},Xa=class extends Uo{constructor(e){super(),this.type="Path",this.currentPoint=new de,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Va(this.currentPoint.clone(),new de(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let a=new Ga(this.currentPoint.clone(),new de(e,t),new de(n,i));return this.curves.push(a),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,a,r){let l=new Ha(this.currentPoint.clone(),new de(e,t),new de(n,i),new de(a,r));return this.curves.push(l),this.currentPoint.set(a,r),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Wa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,a,r){let l=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+l,t+o,n,i,a,r),this}absarc(e,t,n,i,a,r){return this.absellipse(e,t,n,n,i,a,r),this}ellipse(e,t,n,i,a,r,l,o){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,i,a,r,l,o),this}absellipse(e,t,n,i,a,r,l,o){let c=new Vs(e,t,n,i,a,r,l,o);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Gs=class extends Xa{constructor(e){super(e),this.uuid=Fi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Xa().fromJSON(i))}return this}};function um(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,a=of(s,0,i,t,!0),r=[];if(!a||a.next===a.prev)return r;let l,o,c;if(n&&(a=gm(s,e,a,t)),s.length>80*t){l=s[0],o=s[1];let u=l,h=o;for(let d=t;d<i;d+=t){let f=s[d],p=s[d+1];f<l&&(l=f),p<o&&(o=p),f>u&&(u=f),p>h&&(h=p)}c=Math.max(u-l,h-o),c=c!==0?32767/c:0}return qa(a,r,t,l,o,c,0),r}function of(s,e,t,n,i){let a;if(i===Am(s,e,t,n)>0)for(let r=e;r<t;r+=n)a=cd(r/n|0,s[r],s[r+1],a);else for(let r=t-n;r>=e;r-=n)a=cd(r/n|0,s[r],s[r+1],a);return a&&Ws(a,a.next)&&($a(a),a=a.next),a}function Qi(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Ws(t,t.next)||Nt(t.prev,t,t.next)===0)){if($a(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function qa(s,e,t,n,i,a,r){if(!s)return;!r&&a&&Mm(s,n,i,a);let l=s;for(;s.prev!==s.next;){let o=s.prev,c=s.next;if(a?fm(s,n,i,a):dm(s)){e.push(o.i,s.i,c.i),$a(s),s=c.next,l=c.next;continue}if(s=c,s===l){r?r===1?(s=pm(Qi(s),e),qa(s,e,t,n,i,a,2)):r===2&&mm(s,e,t,n,i,a):qa(Qi(s),e,t,n,i,a,1);break}}}function dm(s){let e=s.prev,t=s,n=s.next;if(Nt(e,t,n)>=0)return!1;let i=e.x,a=t.x,r=n.x,l=e.y,o=t.y,c=n.y,u=Math.min(i,a,r),h=Math.min(l,o,c),d=Math.max(i,a,r),f=Math.max(l,o,c),p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=d&&p.y>=h&&p.y<=f&&_a(i,l,a,o,r,c,p.x,p.y)&&Nt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function fm(s,e,t,n){let i=s.prev,a=s,r=s.next;if(Nt(i,a,r)>=0)return!1;let l=i.x,o=a.x,c=r.x,u=i.y,h=a.y,d=r.y,f=Math.min(l,o,c),p=Math.min(u,h,d),_=Math.max(l,o,c),m=Math.max(u,h,d),g=eh(f,p,e,t,n),y=eh(_,m,e,t,n),T=s.prevZ,M=s.nextZ;for(;T&&T.z>=g&&M&&M.z<=y;){if(T.x>=f&&T.x<=_&&T.y>=p&&T.y<=m&&T!==i&&T!==r&&_a(l,u,o,h,c,d,T.x,T.y)&&Nt(T.prev,T,T.next)>=0||(T=T.prevZ,M.x>=f&&M.x<=_&&M.y>=p&&M.y<=m&&M!==i&&M!==r&&_a(l,u,o,h,c,d,M.x,M.y)&&Nt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;T&&T.z>=g;){if(T.x>=f&&T.x<=_&&T.y>=p&&T.y<=m&&T!==i&&T!==r&&_a(l,u,o,h,c,d,T.x,T.y)&&Nt(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;M&&M.z<=y;){if(M.x>=f&&M.x<=_&&M.y>=p&&M.y<=m&&M!==i&&M!==r&&_a(l,u,o,h,c,d,M.x,M.y)&&Nt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function pm(s,e){let t=s;do{let n=t.prev,i=t.next.next;!Ws(n,i)&&cf(n,t,t.next,i)&&Ya(n,i)&&Ya(i,n)&&(e.push(n.i,t.i,i.i),$a(t),$a(t.next),t=s=i),t=t.next}while(t!==s);return Qi(t)}function mm(s,e,t,n,i,a){let r=s;do{let l=r.next.next;for(;l!==r.prev;){if(r.i!==l.i&&Em(r,l)){let o=hf(r,l);r=Qi(r,r.next),o=Qi(o,o.next),qa(r,e,t,n,i,a,0),qa(o,e,t,n,i,a,0);return}l=l.next}r=r.next}while(r!==s)}function gm(s,e,t,n){let i=[];for(let a=0,r=e.length;a<r;a++){let l=e[a]*n,o=a<r-1?e[a+1]*n:s.length,c=of(s,l,o,n,!1);c===c.next&&(c.steiner=!0),i.push(Sm(c))}i.sort(xm);for(let a=0;a<i.length;a++)t=_m(i[a],t);return t}function xm(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function _m(s,e){let t=vm(s,e);if(!t)return e;let n=hf(t,s);return Qi(n,n.next),Qi(t,t.next)}function vm(s,e){let t=e,n=s.x,i=s.y,a=-1/0,r;if(Ws(s,t))return t;do{if(Ws(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let h=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>a&&(a=h,r=t.x<t.next.x?t:t.next,h===n))return r}t=t.next}while(t!==e);if(!r)return null;let l=r,o=r.x,c=r.y,u=1/0;t=r;do{if(n>=t.x&&t.x>=o&&n!==t.x&&lf(i<c?n:a,i,o,c,i<c?a:n,i,t.x,t.y)){let h=Math.abs(i-t.y)/(n-t.x);Ya(t,s)&&(h<u||h===u&&(t.x>r.x||t.x===r.x&&ym(r,t)))&&(r=t,u=h)}t=t.next}while(t!==l);return r}function ym(s,e){return Nt(s.prev,s,e.prev)<0&&Nt(e.next,s,s.next)<0}function Mm(s,e,t,n){let i=s;do i.z===0&&(i.z=eh(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,bm(i)}function bm(s){let e,t=1;do{let n=s,i;s=null;let a=null;for(e=0;n;){e++;let r=n,l=0;for(let c=0;c<t&&(l++,r=r.nextZ,!!r);c++);let o=t;for(;l>0||o>0&&r;)l!==0&&(o===0||!r||n.z<=r.z)?(i=n,n=n.nextZ,l--):(i=r,r=r.nextZ,o--),a?a.nextZ=i:s=i,i.prevZ=a,a=i;n=r}a.nextZ=null,t*=2}while(e>1);return s}function eh(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function Sm(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function lf(s,e,t,n,i,a,r,l){return(i-r)*(e-l)>=(s-r)*(a-l)&&(s-r)*(n-l)>=(t-r)*(e-l)&&(t-r)*(a-l)>=(i-r)*(n-l)}function _a(s,e,t,n,i,a,r,l){return!(s===r&&e===l)&&lf(s,e,t,n,i,a,r,l)}function Em(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!Tm(s,e)&&(Ya(s,e)&&Ya(e,s)&&wm(s,e)&&(Nt(s.prev,s,e.prev)||Nt(s,e.prev,e))||Ws(s,e)&&Nt(s.prev,s,s.next)>0&&Nt(e.prev,e,e.next)>0)}function Nt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Ws(s,e){return s.x===e.x&&s.y===e.y}function cf(s,e,t,n){let i=so(Nt(s,e,t)),a=so(Nt(s,e,n)),r=so(Nt(t,n,s)),l=so(Nt(t,n,e));return!!(i!==a&&r!==l||i===0&&io(s,t,e)||a===0&&io(s,n,e)||r===0&&io(t,s,n)||l===0&&io(t,e,n))}function io(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function so(s){return s>0?1:s<0?-1:0}function Tm(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&cf(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Ya(s,e){return Nt(s.prev,s,s.next)<0?Nt(s,e,s.next)>=0&&Nt(s,s.prev,e)>=0:Nt(s,e,s.prev)<0||Nt(s,s.next,e)<0}function wm(s,e){let t=s,n=!1,i=(s.x+e.x)/2,a=(s.y+e.y)/2;do t.y>a!=t.next.y>a&&t.next.y!==t.y&&i<(t.next.x-t.x)*(a-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function hf(s,e){let t=th(s.i,s.x,s.y),n=th(e.i,e.x,e.y),i=s.next,a=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,a.next=n,n.prev=a,n}function cd(s,e,t,n){let i=th(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function $a(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function th(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Am(s,e,t,n){let i=0;for(let a=e,r=t-n;a<t;a+=n)i+=(s[r]-s[a])*(s[a+1]+s[r+1]),r=a;return i}var nh=class{static triangulate(e,t,n=2){return um(e,t,n)}},Zi=class s{static area(e){let t=e.length,n=0;for(let i=t-1,a=0;a<t;i=a++)n+=e[i].x*e[a].y-e[a].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],a=[];hd(e),ud(n,e);let r=e.length;t.forEach(hd);for(let o=0;o<t.length;o++)i.push(r),r+=t[o].length,ud(n,t[o]);let l=nh.triangulate(n,i);for(let o=0;o<l.length;o+=3)a.push(l.slice(o,o+3));return a}};function hd(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function ud(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var Za=class s extends Tt{constructor(e=new Gs([new de(.5,.5),new de(-.5,.5),new de(-.5,-.5),new de(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],a=[];for(let l=0,o=e.length;l<o;l++){let c=e[l];r(c)}this.setAttribute("position",new mt(i,3)),this.setAttribute("uv",new mt(a,2)),this.computeVertexNormals();function r(l){let o=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:Cm,T,M=!1,A,w,x,S;if(g){T=g.getSpacedPoints(u),M=!0,d=!1;let oe=g.isCatmullRomCurve3?g.closed:!1;A=g.computeFrenetFrames(u,oe),w=new N,x=new N,S=new N}d||(m=0,f=0,p=0,_=0);let U=l.extractPoints(c),R=U.shape,z=U.holes;!Zi.isClockWise(R)&&(R=R.reverse());for(let oe=0,fe=z.length;oe<fe;oe++){let pe=z[oe];Zi.isClockWise(pe)&&(z[oe]=pe.reverse())}function B(oe){let pe=10000000000000001e-36,Ie=oe[0];for(let xe=1;xe<=oe.length;xe++){let je=xe%oe.length,Be=oe[je],it=Be.x-Ie.x,ot=Be.y-Ie.y,pt=it*it+ot*ot,F=Math.max(Math.abs(Be.x),Math.abs(Be.y),Math.abs(Ie.x),Math.abs(Ie.y)),vt=pe*F*F;if(pt<=vt){oe.splice(je,1),xe--;continue}Ie=Be}}B(R),z.forEach(B);let X=z.length,Z=R;for(let oe=0;oe<X;oe++){let fe=z[oe];R=R.concat(fe)}function j(oe,fe,pe){return fe||$e("ExtrudeGeometry: vec does not exist"),oe.clone().addScaledVector(fe,pe)}let H=R.length;function re(oe,fe,pe){let Ie,xe,je,Be=oe.x-fe.x,it=oe.y-fe.y,ot=pe.x-oe.x,pt=pe.y-oe.y,F=Be*Be+it*it,vt=Be*pt-it*ot;if(Math.abs(vt)>Number.EPSILON){let P=Math.sqrt(F),D=Math.sqrt(ot*ot+pt*pt),C=fe.x-it/P,k=fe.y+Be/P,G=pe.x-pt/D,te=pe.y+ot/D,E=((G-C)*pt-(te-k)*ot)/(Be*pt-it*ot);Ie=C+Be*E-oe.x,xe=k+it*E-oe.y;let v=Ie*Ie+xe*xe;if(v<=2)return new de(Ie,xe);je=Math.sqrt(v/2)}else{let P=!1;Be>Number.EPSILON?ot>Number.EPSILON&&(P=!0):Be<-Number.EPSILON?ot<-Number.EPSILON&&(P=!0):Math.sign(it)===Math.sign(pt)&&(P=!0),P?(Ie=-it,xe=Be,je=Math.sqrt(F)):(Ie=Be,xe=it,je=Math.sqrt(F/2))}return new de(Ie/je,xe/je)}let J=[];for(let oe=0,fe=Z.length,pe=fe-1,Ie=oe+1;oe<fe;oe++,pe++,Ie++)pe===fe&&(pe=0),Ie===fe&&(Ie=0),J[oe]=re(Z[oe],Z[pe],Z[Ie]);let le=[],_e,Pe=J.concat();for(let oe=0,fe=X;oe<fe;oe++){let pe=z[oe];_e=[];for(let Ie=0,xe=pe.length,je=xe-1,Be=Ie+1;Ie<xe;Ie++,je++,Be++)je===xe&&(je=0),Be===xe&&(Be=0),_e[Ie]=re(pe[Ie],pe[je],pe[Be]);le.push(_e),Pe=Pe.concat(_e)}let De;if(m===0)De=Zi.triangulateShape(Z,z);else{let oe=[],fe=[];for(let pe=0;pe<m;pe++){let Ie=pe/m,xe=f*Math.cos(Ie*Math.PI/2),je=p*Math.sin(Ie*Math.PI/2)+_;for(let Be=0,it=Z.length;Be<it;Be++){let ot=j(Z[Be],J[Be],je);Ge(ot.x,ot.y,-xe),Ie===0&&oe.push(ot)}for(let Be=0,it=X;Be<it;Be++){let ot=z[Be];_e=le[Be];let pt=[];for(let F=0,vt=ot.length;F<vt;F++){let P=j(ot[F],_e[F],je);Ge(P.x,P.y,-xe),Ie===0&&pt.push(P)}Ie===0&&fe.push(pt)}}De=Zi.triangulateShape(oe,fe)}let ee=De.length,Ee=p+_;for(let oe=0;oe<H;oe++){let fe=d?j(R[oe],Pe[oe],Ee):R[oe];M?(x.copy(A.normals[0]).multiplyScalar(fe.x),w.copy(A.binormals[0]).multiplyScalar(fe.y),S.copy(T[0]).add(x).add(w),Ge(S.x,S.y,S.z)):Ge(fe.x,fe.y,0)}for(let oe=1;oe<=u;oe++)for(let fe=0;fe<H;fe++){let pe=d?j(R[fe],Pe[fe],Ee):R[fe];M?(x.copy(A.normals[oe]).multiplyScalar(pe.x),w.copy(A.binormals[oe]).multiplyScalar(pe.y),S.copy(T[oe]).add(x).add(w),Ge(S.x,S.y,S.z)):Ge(pe.x,pe.y,h/u*oe)}for(let oe=m-1;oe>=0;oe--){let fe=oe/m,pe=f*Math.cos(fe*Math.PI/2),Ie=p*Math.sin(fe*Math.PI/2)+_;for(let xe=0,je=Z.length;xe<je;xe++){let Be=j(Z[xe],J[xe],Ie);Ge(Be.x,Be.y,h+pe)}for(let xe=0,je=z.length;xe<je;xe++){let Be=z[xe];_e=le[xe];for(let it=0,ot=Be.length;it<ot;it++){let pt=j(Be[it],_e[it],Ie);M?Ge(pt.x,pt.y+T[u-1].y,T[u-1].x+pe):Ge(pt.x,pt.y,h+pe)}}}Ne(),Xe();function Ne(){let oe=i.length/3;if(d){let fe=0,pe=H*fe;for(let Ie=0;Ie<ee;Ie++){let xe=De[Ie];_t(xe[2]+pe,xe[1]+pe,xe[0]+pe)}fe=u+m*2,pe=H*fe;for(let Ie=0;Ie<ee;Ie++){let xe=De[Ie];_t(xe[0]+pe,xe[1]+pe,xe[2]+pe)}}else{for(let fe=0;fe<ee;fe++){let pe=De[fe];_t(pe[2],pe[1],pe[0])}for(let fe=0;fe<ee;fe++){let pe=De[fe];_t(pe[0]+H*u,pe[1]+H*u,pe[2]+H*u)}}n.addGroup(oe,i.length/3-oe,0)}function Xe(){let oe=i.length/3,fe=0;ve(Z,fe),fe+=Z.length;for(let pe=0,Ie=z.length;pe<Ie;pe++){let xe=z[pe];ve(xe,fe),fe+=xe.length}n.addGroup(oe,i.length/3-oe,1)}function ve(oe,fe){let pe=oe.length;for(;--pe>=0;){let Ie=pe,xe=pe-1;xe<0&&(xe=oe.length-1);for(let je=0,Be=u+m*2;je<Be;je++){let it=H*je,ot=H*(je+1),pt=fe+Ie+it,F=fe+xe+it,vt=fe+xe+ot,P=fe+Ie+ot;ze(pt,F,vt,P)}}}function Ge(oe,fe,pe){o.push(oe),o.push(fe),o.push(pe)}function _t(oe,fe,pe){tt(oe),tt(fe),tt(pe);let Ie=i.length/3,xe=y.generateTopUV(n,i,Ie-3,Ie-2,Ie-1);rt(xe[0]),rt(xe[1]),rt(xe[2])}function ze(oe,fe,pe,Ie){tt(oe),tt(fe),tt(Ie),tt(fe),tt(pe),tt(Ie);let xe=i.length/3,je=y.generateSideWallUV(n,i,xe-6,xe-3,xe-2,xe-1);rt(je[0]),rt(je[1]),rt(je[3]),rt(je[1]),rt(je[2]),rt(je[3])}function tt(oe){i.push(o[oe*3+0]),i.push(o[oe*3+1]),i.push(o[oe*3+2])}function rt(oe){a.push(oe.x),a.push(oe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Rm(t,n,e)}static fromJSON(e,t){let n=[];for(let a=0,r=e.shapes.length;a<r;a++){let l=t[e.shapes[a]];n.push(l)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Qc[i.type]().fromJSON(i)),new s(n,e.options)}},Cm={generateTopUV:function(s,e,t,n,i){let a=e[t*3],r=e[t*3+1],l=e[n*3],o=e[n*3+1],c=e[i*3],u=e[i*3+1];return[new de(a,r),new de(l,o),new de(c,u)]},generateSideWallUV:function(s,e,t,n,i,a){let r=e[t*3],l=e[t*3+1],o=e[t*3+2],c=e[n*3],u=e[n*3+1],h=e[n*3+2],d=e[i*3],f=e[i*3+1],p=e[i*3+2],_=e[a*3],m=e[a*3+1],g=e[a*3+2];return Math.abs(l-u)<Math.abs(r-c)?[new de(r,1-o),new de(c,1-h),new de(d,1-p),new de(_,1-g)]:[new de(l,1-o),new de(u,1-h),new de(f,1-p),new de(m,1-g)]}};function Rm(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let a=s[n];t.shapes.push(a.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ja=class s extends Ro{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,a,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}};var kn=class s extends Tt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let a=e/2,r=t/2,l=Math.floor(n),o=Math.floor(i),c=l+1,u=o+1,h=e/l,d=t/o,f=[],p=[],_=[],m=[];for(let g=0;g<u;g++){let y=g*d-r;for(let T=0;T<c;T++){let M=T*h-a;p.push(M,-y,0),_.push(0,0,1),m.push(T/l),m.push(1-g/o)}}for(let g=0;g<o;g++)for(let y=0;y<l;y++){let T=y+c*g,M=y+c*(g+1),A=y+1+c*(g+1),w=y+1+c*g;f.push(T,M,w),f.push(M,A,w)}this.setIndex(f),this.setAttribute("position",new mt(p,3)),this.setAttribute("normal",new mt(_,3)),this.setAttribute("uv",new mt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},es=class s extends Tt{constructor(e=.5,t=1,n=32,i=1,a=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:a,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);let l=[],o=[],c=[],u=[],h=e,d=(t-e)/i,f=new N,p=new de;for(let _=0;_<=i;_++){for(let m=0;m<=n;m++){let g=a+m/n*r;f.x=h*Math.cos(g),f.y=h*Math.sin(g),o.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,u.push(p.x,p.y)}h+=d}for(let _=0;_<i;_++){let m=_*(n+1);for(let g=0;g<n;g++){let y=g+m,T=y,M=y+n+1,A=y+n+2,w=y+1;l.push(T,M,w),l.push(M,A,w)}}this.setIndex(l),this.setAttribute("position",new mt(o,3)),this.setAttribute("normal",new mt(c,3)),this.setAttribute("uv",new mt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var xi=class s extends Tt{constructor(e=1,t=32,n=16,i=0,a=Math.PI*2,r=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:a,thetaStart:r,thetaLength:l},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let o=Math.min(r+l,Math.PI),c=0,u=[],h=new N,d=new N,f=[],p=[],_=[],m=[];for(let g=0;g<=n;g++){let y=[],T=g/n,M=r+T*l,A=e*Math.cos(M),w=Math.sqrt(e*e-A*A),x=0;g===0&&r===0?x=.5/t:g===n&&o===Math.PI&&(x=-.5/t);for(let S=0;S<=t;S++){let U=S/t,R=i+U*a;h.x=-w*Math.cos(R),h.y=A,h.z=w*Math.sin(R),p.push(h.x,h.y,h.z),d.copy(h).normalize(),_.push(d.x,d.y,d.z),m.push(U+x,1-T),y.push(c++)}u.push(y)}for(let g=0;g<n;g++)for(let y=0;y<t;y++){let T=u[g][y+1],M=u[g][y],A=u[g+1][y],w=u[g+1][y+1];(g!==0||r>0)&&f.push(T,M,w),(g!==n-1||o<Math.PI)&&f.push(M,A,w)}this.setIndex(f),this.setAttribute("position",new mt(p,3)),this.setAttribute("normal",new mt(_,3)),this.setAttribute("uv",new mt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function rs(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(dd(i))i.isRenderTargetTexture?(Ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(dd(i[0])){let a=[];for(let r=0,l=i.length;r<l;r++)a[r]=i[r].clone();e[t][n]=a}else e[t][n]=i.slice();else e[t][n]=i}}return e}function ln(s){let e={};for(let t=0;t<s.length;t++){let n=rs(s[t]);for(let i in n)e[i]=n[i]}return e}function dd(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Pm(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Fh(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}var uf={clone:rs,merge:ln},Im=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ii=class extends Bn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Im,this.fragmentShader=Lm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=rs(e.uniforms),this.uniformsGroups=Pm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;r&&r.isTexture?t.uniforms[i]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[i]={type:"m4",value:r.toArray()}:t.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Le().setHex(i.value);break;case"v2":this.uniforms[n].value=new de().fromArray(i.value);break;case"v3":this.uniforms[n].value=new N().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Et().fromArray(i.value);break;case"m3":this.uniforms[n].value=new et().fromArray(i.value);break;case"m4":this.uniforms[n].value=new ht().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Fo=class extends ii{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Zt=class extends Bn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ol,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=Ko,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Oo=class extends Bn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Wd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Bo=class extends Bn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ws(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function ao(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Pi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],a=t[n-1];n:{e:{let r;t:{i:if(!(e<i)){for(let l=n+2;;){if(i===void 0){if(e<a)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(a=i,i=t[++n],e<i)break e}r=t.length;break t}if(!(e>=a)){let l=t[1];e<l&&(n=2,a=l);for(let o=n-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=a,a=t[--n-1],e>=a)break e}r=n,n=0;break t}break n}for(;n<r;){let l=n+r>>>1;e<t[l]?r=l:n=l+1}if(i=t[n],a=t[n-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,a,i)}return this.interpolate_(n,a,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,a=e*i;for(let r=0;r!==i;++r)t[r]=n[a+r];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},zo=class extends Pi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zc,endingEnd:Zc}}intervalChanged_(e,t,n){let i=this.parameterPositions,a=e-2,r=e+1,l=i[a],o=i[r];if(l===void 0)switch(this.getSettings_().endingStart){case jc:a=e,l=2*t-n;break;case Jc:a=i.length-2,l=t+i[a]-i[a+1];break;default:a=e,l=n}if(o===void 0)switch(this.getSettings_().endingEnd){case jc:r=e,o=2*n-t;break;case Jc:r=1,o=n+i[1]-i[0];break;default:r=e-1,o=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-l),this._weightNext=c/(o-n),this._offsetPrev=a*u,this._offsetNext=r*u}interpolate_(e,t,n,i){let a=this.resultBuffer,r=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(i-t),_=p*p,m=_*p,g=-d*m+2*d*_-d*p,y=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*p+1,T=(-1-f)*m+(1.5+f)*_+.5*p,M=f*m-f*_;for(let A=0;A!==l;++A)a[A]=g*r[u+A]+y*r[c+A]+T*r[o+A]+M*r[h+A];return a}},ko=class extends Pi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let a=this.resultBuffer,r=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,u=(n-t)/(i-t),h=1-u;for(let d=0;d!==l;++d)a[d]=r[c+d]*h+r[o+d]*u;return a}},Ho=class extends Pi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Vo=class extends Pi{interpolate_(e,t,n,i){let a=this.resultBuffer,r=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(n-t)/(i-t),_=1-p;for(let m=0;m!==l;++m)a[m]=r[c+m]*_+r[o+m]*p;return a}let d=l*2,f=e-1;for(let p=0;p!==l;++p){let _=r[c+p],m=r[o+p],g=f*d+p*2,y=h[g],T=h[g+1],M=e*d+p*2,A=u[M],w=u[M+1],x=Nm(n,t,y,A,i);a[p]=df(x,_,T,w,m)}return a}};function df(s,e,t,n,i){let a=1-s;return a*a*a*e+3*a*a*s*t+3*a*s*s*n+s*s*s*i}function Dm(s,e,t,n,i){let a=1-s;return 3*a*a*(t-e)+6*a*s*(n-t)+3*s*s*(i-n)}function Nm(s,e,t,n,i){let a=(s-e)/(i-e);for(let r=0;r<8;r++){let l=df(a,e,t,n,i)-s;if(Math.abs(l)<1e-10)break;let o=Dm(a,e,t,n,i);if(Math.abs(o)<1e-10)break;a=Math.max(0,Math.min(1,a-l/o))}return a}var wn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ws(t,this.TimeBufferType),this.values=ws(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ws(e.times,Array),values:ws(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),ao(e.settings)&&(n.settings={inTangents:ws(e.settings.inTangents,Array),outTangents:ws(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ho(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ko(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new zo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Vo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ma:t=this.InterpolantFactoryMethodDiscrete;break;case bo:t=this.InterpolantFactoryMethodLinear;break;case co:t=this.InterpolantFactoryMethodSmooth;break;case $c:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ze("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ma;case this.InterpolantFactoryMethodLinear:return bo;case this.InterpolantFactoryMethodSmooth:return co;case this.InterpolantFactoryMethodBezier:return $c}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;ao(this.settings)&&(fd(this.settings.inTangents,e),fd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;ao(this.settings)&&(pd(this.settings.inTangents,e),pd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,a=0,r=i-1;for(;a!==i&&n[a]<e;)++a;for(;r!==-1&&n[r]>t;)--r;if(++r,a!==0||r!==i){a>=r&&(r=Math.max(r,1),a=r-1);let l=this.getValueSize();this.times=n.slice(a,r),this.values=this.values.slice(a*l,r*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&($e("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,a=n.length;a===0&&($e("KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let l=0;l!==a;l++){let o=n[l];if(typeof o=="number"&&isNaN(o)){$e("KeyframeTrack: Time is not a valid number.",this,l,o),e=!1;break}if(r!==null&&r>o){$e("KeyframeTrack: Out of order keys.",this,l,o,r),e=!1;break}r=o}if(i!==void 0&&Fp(i))for(let l=0,o=i.length;l!==o;++l){let c=i[l];if(isNaN(c)){$e("KeyframeTrack: Value is not a valid number.",this,l,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===co,a=e.length-1,r=1;for(let l=1;l<a;++l){let o=!1,c=e[l],u=e[l+1];if(c!==u&&(l!==1||c!==e[0]))if(i)o=!0;else{let h=l*n,d=h-n,f=h+n;for(let p=0;p!==n;++p){let _=t[h+p];if(_!==t[d+p]||_!==t[f+p]){o=!0;break}}}if(o){if(l!==r){e[r]=e[l];let h=l*n,d=r*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++r}}if(a>0){e[r]=e[a];for(let l=a*n,o=r*n,c=0;c!==n;++c)t[o+c]=t[l+c];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,ao(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function fd(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function pd(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}wn.prototype.ValueTypeName="";wn.prototype.TimeBufferType=Float32Array;wn.prototype.ValueBufferType=Float32Array;wn.prototype.DefaultInterpolation=bo;var Ii=class extends wn{constructor(e,t,n){super(e,t,n)}};Ii.prototype.ValueTypeName="bool";Ii.prototype.ValueBufferType=Array;Ii.prototype.DefaultInterpolation=Ma;Ii.prototype.InterpolantFactoryMethodLinear=void 0;Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var Go=class extends wn{constructor(e,t,n,i){super(e,t,n,i)}};Go.prototype.ValueTypeName="color";var Wo=class extends wn{constructor(e,t,n,i){super(e,t,n,i)}};Wo.prototype.ValueTypeName="number";var Xo=class extends Pi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let a=this.resultBuffer,r=this.sampleValues,l=this.valueSize,o=(n-t)/(i-t),c=e*l;for(let u=c+l;c!==u;c+=4)xn.slerpFlat(a,0,r,c-l,r,c,o);return a}},Ja=class extends wn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Xo(this.times,this.values,this.getValueSize(),e)}};Ja.prototype.ValueTypeName="quaternion";Ja.prototype.InterpolantFactoryMethodSmooth=void 0;var Li=class extends wn{constructor(e,t,n){super(e,t,n)}};Li.prototype.ValueTypeName="string";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=Ma;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var qo=class extends wn{constructor(e,t,n,i){super(e,t,n,i)}};qo.prototype.ValueTypeName="vector";var Yo=class{constructor(e,t,n){let i=this,a=!1,r=0,l=0,o,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){l++,a===!1&&i.onStart!==void 0&&i.onStart(u,r,l),a=!0},this.itemEnd=function(u){r++,i.onProgress!==void 0&&i.onProgress(u,r,l),r===l&&(a=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),o?o(u):u},this.setURLModifier=function(u){return o=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],p=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ff=new Yo,$o=class{constructor(e){this.manager=e!==void 0?e:ff,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,a){n.load(e,i,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};$o.DEFAULT_MATERIAL_NAME="__DEFAULT";var ts=class extends kt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Le(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},_i=class extends ts{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Le(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Yc=new ht,md=new N,gd=new N,Xs=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.mapType=vn,this.map=null,this.mapPass=null,this.matrix=new ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ci,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new Et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;md.setFromMatrixPosition(e.matrixWorld),t.position.copy(md),gd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(gd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){Yc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Yc,e.coordinateSystem,e.reversedDepth);let a=this._frameExtents,r=i?i.z/a.x:1,l=i?i.w/a.y:1,o=i?i.x/a.x:0,c=i?i.y/a.y:0;e.coordinateSystem===Is||e.reversedDepth?t.set(.5*r,0,0,.5*r+o,0,.5*l,0,.5*l+c,0,0,1,0,0,0,0,1):t.set(.5*r,0,0,.5*r+o,0,.5*l,0,.5*l+c,0,0,.5,.5,0,0,0,1),t.multiply(Yc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ro=new N,oo=new xn,$n=new N,Ka=class extends kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=Cn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ro,oo,$n),$n.x===1&&$n.y===1&&$n.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ro,oo,$n.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ro,oo,$n),$n.x===1&&$n.y===1&&$n.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ro,oo,$n.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},Ai=new N,xd=new de,_d=new de,zt=class extends Ka{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=wa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(uo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return wa*2*Math.atan(Math.tan(uo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ai.x,Ai.y).multiplyScalar(-e/Ai.z),Ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ai.x,Ai.y).multiplyScalar(-e/Ai.z)}getViewSize(e,t){return this.getViewBounds(e,xd,_d),t.subVectors(_d,xd)}setViewOffset(e,t,n,i,a,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(uo*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,a=-.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let o=r.fullWidth,c=r.fullHeight;a+=r.offsetX*i/o,t-=r.offsetY*n/c,i*=r.width/o,n*=r.height/c}let l=this.filmOffset;l!==0&&(a+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ih=class extends Xs{constructor(){super(new zt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=wa*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,a=e.distance||t.far;(n!==t.fov||i!==t.aspect||a!==t.far)&&(t.fov=n,t.aspect=i,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Qa=class extends ts{constructor(e,t,n=0,i=Math.PI/3,a=0,r=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.target=new kt,this.distance=n,this.angle=i,this.penumbra=a,this.decay=r,this.map=null,this.shadow=new ih}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},sh=class extends Xs{constructor(){super(new zt(90,1,.5,500)),this.isPointLightShadow=!0}},er=class extends ts{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new sh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},tr=class extends Ka{constructor(e=-1,t=1,n=1,i=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,a=n-e,r=n+e,l=i+t,o=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,l-=u*this.view.offsetY,o=l-u*this.view.height}this.projectionMatrix.makeOrthographic(a,r,l,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ah=class extends Xs{constructor(){super(new tr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},vi=class extends ts{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.target=new kt,this.shadow=new ah}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var As=-90,Cs=1,qs=class extends kt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new zt(As,Cs,e,t);i.layers=this.layers,this.add(i);let a=new zt(As,Cs,e,t);a.layers=this.layers,this.add(a);let r=new zt(As,Cs,e,t);r.layers=this.layers,this.add(r);let l=new zt(As,Cs,e,t);l.layers=this.layers,this.add(l);let o=new zt(As,Cs,e,t);o.layers=this.layers,this.add(o);let c=new zt(As,Cs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,a,r,l,o]=t;for(let c of t)this.remove(c);if(e===Cn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===Is)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,r,l,o,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,1,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,2,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,3,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,4,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Zo=class extends zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Oh="\\[\\]\\.:\\/",Um=new RegExp("["+Oh+"]","g"),Bh="[^"+Oh+"]",Fm="[^"+Oh.replace("\\.","")+"]",Om=/((?:WC+[\/:])*)/.source.replace("WC",Bh),Bm=/(WCOD+)?/.source.replace("WCOD",Fm),zm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bh),km=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bh),Hm=new RegExp("^"+Om+Bm+zm+km+"$"),Vm=["material","materials","bones","map"],lo=["__proto__","constructor","prototype"],rh=class{constructor(e,t,n){let i=n||It.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,a=n.length;i!==a;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},It=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Um,"")}static parseTrackName(e){let t=Hm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let a=n.nodeName.substring(i+1);Vm.indexOf(a)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=a)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(a){for(let r=0;r<a.length;r++){let l=a[r];if(l.name===t||l.uuid===t)return l;let o=n(l.children);if(o)return o}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,a=n.length;i!==a;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,a=n.length;i!==a;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,a=n.length;i!==a;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,a=n.length;i!==a;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,a=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(lo.includes(n)||lo.includes(t.objectIndex)||lo.includes(i)||lo.includes(a)){$e("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){$e("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){$e("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){$e("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){$e("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){$e("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let r=e[i];if(r===void 0){let c=t.nodeName;$e("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(a!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}if(r[a]===void 0){$e("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}o=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=a}else r.fromArray!==void 0&&r.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(o=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};It.Composite=rh;It.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};It.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};It.prototype.GetterByBindingType=[It.prototype._getValue_direct,It.prototype._getValue_array,It.prototype._getValue_arrayElement,It.prototype._getValue_toArray];It.prototype.SetterByBindingTypeAndVersioning=[[It.prototype._setValue_direct,It.prototype._setValue_direct_setNeedsUpdate,It.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[It.prototype._setValue_array,It.prototype._setValue_array_setNeedsUpdate,It.prototype._setValue_array_setMatrixWorldNeedsUpdate],[It.prototype._setValue_arrayElement,It.prototype._setValue_arrayElement_setNeedsUpdate,It.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[It.prototype._setValue_fromArray,It.prototype._setValue_fromArray_setNeedsUpdate,It.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var J_=new Float32Array(1);var vd=new ht,nr=class{constructor(e,t,n=0,i=1/0){this.ray=new Ji(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Ns,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):$e("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return vd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(vd),this}intersectObject(e,t=!0,n=[]){return oh(e,this,n,t),n.sort(yd),n}intersectObjects(e,t=!0,n=[]){for(let i=0,a=e.length;i<a;i++)oh(e[i],this,n,t);return n.sort(yd),n}};function yd(s,e){return s.distance-e.distance}function oh(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let a=s.children;for(let r=0,l=a.length;r<l;r++)oh(a[r],e,t,!0)}}var Wh=class Wh{constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let a=this.elements;return a[0]=e,a[2]=t,a[1]=n,a[3]=i,this}};Wh.prototype.isMatrix2=!0;var lh=Wh;var ir=class extends Ri{constructor(e=10,t=10,n=4473924,i=8947848){n=new Le(n),i=new Le(i);let a=t/2,r=e/t,l=e/2,o=[],c=[];for(let d=0,f=0,p=-l;d<=t;d++,p+=r){o.push(-l,0,p,l,0,p),o.push(p,0,-l,p,0,l);let _=d===a?n:i;_.toArray(c,f),f+=3,_.toArray(c,f),f+=3,_.toArray(c,f),f+=3,_.toArray(c,f),f+=3}let u=new Tt;u.setAttribute("position",new mt(o,3)),u.setAttribute("color",new mt(c,3));let h=new Rn({vertexColors:!0,toneMapped:!1});super(u,h),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function zh(s,e,t,n){let i=Gm(n);switch(t){case Ch:return s*e;case il:return s*e/i.components*i.byteLength;case sl:return s*e/i.components*i.byteLength;case Ui:return s*e*2/i.components*i.byteLength;case al:return s*e*2/i.components*i.byteLength;case Rh:return s*e*3/i.components*i.byteLength;case Gn:return s*e*4/i.components*i.byteLength;case rl:return s*e*4/i.components*i.byteLength;case or:case lr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case cr:case hr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ll:case hl:return Math.max(s,16)*Math.max(e,8)/4;case ol:case cl:return Math.max(s,8)*Math.max(e,8)/2;case ul:case dl:case pl:case ml:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case fl:case ur:case gl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case xl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case _l:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case vl:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case yl:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Ml:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case bl:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Sl:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case El:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Tl:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case wl:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Al:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Cl:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Rl:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Pl:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Il:case Ll:case Dl:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Nl:case Ul:return Math.ceil(s/4)*Math.ceil(e/4)*8;case dr:case Fl:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Gm(s){switch(s){case vn:case Eh:return{byteLength:1,components:1};case Zs:case Th:case Vn:return{byteLength:2,components:1};case tl:case nl:return{byteLength:2,components:4};case Hn:case el:case mn:return{byteLength:4,components:1};case wh:case Ah:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Uf(){let s=null,e=!1,t=null,n=null;function i(a,r){n=s.requestAnimationFrame(i),t(a,r)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){s=a}}}function Zm(s){let e=new WeakMap;function t(o,c){let u=o.array,h=o.usage,d=u.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,u,h),o.onUploadCallback();let p;if(u instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=s.HALF_FLOAT;else if(u instanceof Uint16Array)p=s.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=s.SHORT;else if(u instanceof Uint32Array)p=s.UNSIGNED_INT;else if(u instanceof Int32Array)p=s.INT;else if(u instanceof Int8Array)p=s.BYTE;else if(u instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,u){let h=c.array,d=c.updateRanges;if(s.bindBuffer(u,o),d.length===0)s.bufferSubData(u,0,h);else{d.sort(i);let f=0;for(let p=1;p<d.length;p++){let _=d[f],m=d[p];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++f,d[f]=m)}d.length=f+1;for(let p=0,_=d.length;p<_;p++){let m=d[p];s.bufferSubData(u,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o,c){return o.start-c.start}function a(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(s.deleteBuffer(c.buffer),e.delete(o))}function l(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let u=e.get(o);if(u===void 0)e.set(o,t(o,c));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,o,c),u.version=o.version}}return{get:a,remove:r,update:l}}var jm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jm=`#ifdef USE_ALPHAHASH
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
#endif`,Km=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,e0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,t0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,n0=`#ifdef USE_AOMAP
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
#endif`,i0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,s0=`#ifdef USE_BATCHING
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
#endif`,a0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,r0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,o0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,l0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,c0=`#ifdef USE_IRIDESCENCE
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
#endif`,h0=`#ifdef USE_BUMPMAP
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
#endif`,u0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,d0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,f0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,p0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,m0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,g0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,x0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,_0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,v0=`#define PI 3.141592653589793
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
} // validated`,y0=`vec3 transformedNormal = objectNormal;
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
#endif`,M0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,b0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,S0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,E0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,T0="gl_FragColor = linearToOutputTexel( gl_FragColor );",w0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,A0=`#ifdef USE_ENVMAP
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
#endif`,C0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,R0=`#ifdef USE_ENVMAP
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
#endif`,P0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,I0=`#ifdef USE_ENVMAP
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
#endif`,L0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,D0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,N0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,U0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,F0=`#ifdef USE_GRADIENTMAP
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
}`,O0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,B0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,z0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,k0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,H0=`#ifdef USE_ANISOTROPY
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
#endif`,V0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,G0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,W0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,X0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,q0=`PhysicalMaterial material;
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
#endif`,Y0=`uniform sampler2D dfgLUT;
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
}`,$0=`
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
#endif`,Z0=`#if defined( RE_IndirectDiffuse )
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
#endif`,j0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,J0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,K0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Q0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,eg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ng=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ig=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ag=`#if defined( USE_POINTS_UV )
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
#endif`,rg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,og=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cg=`#if defined( USE_MORPHCOLORS )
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
#endif`,hg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ug=`#ifdef USE_MORPHTARGETS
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
#endif`,dg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,pg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,mg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,_g=`#ifdef USE_NORMALMAP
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
#endif`,vg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Mg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Eg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Tg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ag=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Rg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Pg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ig=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ng=`float getShadowMask() {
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
}`,Ug=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Fg=`#ifdef USE_SKINNING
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
#endif`,Og=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Bg=`#ifdef USE_SKINNING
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
#endif`,zg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,kg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Gg=`#ifdef USE_TRANSMISSION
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
#endif`,Wg=`#ifdef USE_TRANSMISSION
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
#endif`,Xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$g=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Zg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,jg=`uniform sampler2D t2D;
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
}`,Jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kg=`uniform float backgroundBlurriness;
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
}`,Qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ex=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tx=`#include <common>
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
}`,nx=`#if DEPTH_PACKING == 3200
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
}`,ix=`#define DISTANCE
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
}`,sx=`#define DISTANCE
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
}`,ax=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,rx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ox=`uniform float scale;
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
}`,lx=`uniform vec3 diffuse;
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
}`,cx=`#include <common>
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
}`,hx=`uniform vec3 diffuse;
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
}`,ux=`#define LAMBERT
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
}`,dx=`#define LAMBERT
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
}`,fx=`#define MATCAP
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
}`,px=`#define MATCAP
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
}`,mx=`#define NORMAL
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
}`,gx=`#define NORMAL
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
}`,xx=`#define PHONG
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
}`,_x=`#define PHONG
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
}`,vx=`#define STANDARD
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
}`,yx=`#define STANDARD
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
}`,Mx=`#define TOON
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
}`,bx=`#define TOON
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
}`,Sx=`uniform float size;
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
}`,Ex=`uniform vec3 diffuse;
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
}`,Tx=`#include <common>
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
}`,wx=`uniform vec3 color;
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
}`,Ax=`uniform float rotation;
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
}`,Cx=`uniform vec3 diffuse;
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
}`,at={alphahash_fragment:jm,alphahash_pars_fragment:Jm,alphamap_fragment:Km,alphamap_pars_fragment:Qm,alphatest_fragment:e0,alphatest_pars_fragment:t0,aomap_fragment:n0,aomap_pars_fragment:i0,batching_pars_vertex:s0,batching_vertex:a0,begin_vertex:r0,beginnormal_vertex:o0,bsdfs:l0,iridescence_fragment:c0,bumpmap_pars_fragment:h0,clipping_planes_fragment:u0,clipping_planes_pars_fragment:d0,clipping_planes_pars_vertex:f0,clipping_planes_vertex:p0,color_fragment:m0,color_pars_fragment:g0,color_pars_vertex:x0,color_vertex:_0,common:v0,defaultnormal_vertex:y0,displacementmap_pars_vertex:M0,displacementmap_vertex:b0,emissivemap_fragment:S0,emissivemap_pars_fragment:E0,colorspace_fragment:T0,colorspace_pars_fragment:w0,envmap_fragment:A0,envmap_common_pars_fragment:C0,envmap_pars_fragment:R0,envmap_pars_vertex:P0,envmap_physical_pars_fragment:H0,envmap_vertex:I0,fog_vertex:L0,fog_pars_vertex:D0,fog_fragment:N0,fog_pars_fragment:U0,gradientmap_pars_fragment:F0,lightmap_pars_fragment:O0,lights_lambert_fragment:B0,lights_lambert_pars_fragment:z0,lights_pars_begin:k0,lights_toon_fragment:V0,lights_toon_pars_fragment:G0,lights_phong_fragment:W0,lights_phong_pars_fragment:X0,lights_physical_fragment:q0,lights_physical_pars_fragment:Y0,lights_fragment_begin:$0,lights_fragment_maps:Z0,lights_fragment_end:j0,lightprobes_pars_fragment:J0,logdepthbuf_fragment:K0,logdepthbuf_pars_fragment:Q0,logdepthbuf_pars_vertex:eg,logdepthbuf_vertex:tg,map_fragment:ng,map_pars_fragment:ig,map_particle_fragment:sg,map_particle_pars_fragment:ag,metalnessmap_fragment:rg,metalnessmap_pars_fragment:og,morphinstance_vertex:lg,morphcolor_vertex:cg,morphnormal_vertex:hg,morphtarget_pars_vertex:ug,morphtarget_vertex:dg,normal_fragment_begin:fg,normal_fragment_maps:pg,normal_pars_fragment:mg,normal_pars_vertex:gg,normal_vertex:xg,normalmap_pars_fragment:_g,clearcoat_normal_fragment_begin:vg,clearcoat_normal_fragment_maps:yg,clearcoat_pars_fragment:Mg,iridescence_pars_fragment:bg,opaque_fragment:Sg,packing:Eg,premultiplied_alpha_fragment:Tg,project_vertex:wg,dithering_fragment:Ag,dithering_pars_fragment:Cg,roughnessmap_fragment:Rg,roughnessmap_pars_fragment:Pg,shadowmap_pars_fragment:Ig,shadowmap_pars_vertex:Lg,shadowmap_vertex:Dg,shadowmask_pars_fragment:Ng,skinbase_vertex:Ug,skinning_pars_vertex:Fg,skinning_vertex:Og,skinnormal_vertex:Bg,specularmap_fragment:zg,specularmap_pars_fragment:kg,tonemapping_fragment:Hg,tonemapping_pars_fragment:Vg,transmission_fragment:Gg,transmission_pars_fragment:Wg,uv_pars_fragment:Xg,uv_pars_vertex:qg,uv_vertex:Yg,worldpos_vertex:$g,background_vert:Zg,background_frag:jg,backgroundCube_vert:Jg,backgroundCube_frag:Kg,cube_vert:Qg,cube_frag:ex,depth_vert:tx,depth_frag:nx,distance_vert:ix,distance_frag:sx,equirect_vert:ax,equirect_frag:rx,linedashed_vert:ox,linedashed_frag:lx,meshbasic_vert:cx,meshbasic_frag:hx,meshlambert_vert:ux,meshlambert_frag:dx,meshmatcap_vert:fx,meshmatcap_frag:px,meshnormal_vert:mx,meshnormal_frag:gx,meshphong_vert:xx,meshphong_frag:_x,meshphysical_vert:vx,meshphysical_frag:yx,meshtoon_vert:Mx,meshtoon_frag:bx,points_vert:Sx,points_frag:Ex,shadow_vert:Tx,shadow_frag:wx,sprite_vert:Ax,sprite_frag:Cx},mr=class extends Sn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Ua(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ti(5,5,5),a=new ii({name:"CubemapFromEquirect",uniforms:rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Kt,blending:ns});a.uniforms.tEquirect.value=t;let r=new Ve(i,a),l=t.minFilter;return t.minFilter===ss&&(t.minFilter=fn),new qs(1,10,this).update(e,r),t.minFilter=l,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let a=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(a)}},Vl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new qs(1,10,null),this._boxMesh=new Ve(new ti(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===yi||e.mapping===Ni?(this._cubemapMaterial===null&&(this._cubemapMaterial=mf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=pf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,a=this._cubeCamera;i.material=n,a.renderTarget=e,a.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),a.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Gl(s,e,t){return new mr(s,{minFilter:ss,generateMipmaps:e,type:Vn,colorSpace:ba,depthBuffer:t})}function Ks(s,e,t){return new ii({name:s,uniforms:e,vertexShader:at.cube_vert,fragmentShader:t,side:Kt,blending:ns,depthTest:!1,depthWrite:!1})}function pf(s){return Ks(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function mf(s){return Ks(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Rx=256,gf=256,Px=512,Yh=class{constructor(e){this._cubeMapGenerator=new Vl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,a=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,r=Math.min(Math.max(Bl(6/a),16),Rx),l=Math.min(2*r,gf),o=2/l,c=2/r,u=Math.max(Math.sqrt(Math.max(a*a-c*c/3-o*o/6,0)),.25*c);n!==null&&n.width!==r&&(n.dispose(),n=null),n===null&&(n=Gl(r,!1,!1),n.texture.minFilter=fn);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Ix());let d=this._blurMaterial.uniforms;return d.envMap.value=h.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(h.width/l),d.sourceSize.value=l,d.radius.value=r>16?Math.ceil(4*u/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===yi||e.mapping===Ni?t[0].width||t[0].image.width:t.width/8,a=Math.min(Math.max(Bl(i),gf),Px);return this._sourceTarget!==null&&this._sourceTarget.width!==a&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Gl(a,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Ix(){return Ks("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ce={common:{diffuse:{value:new Le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Le(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new Le(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},oi={basic:{uniforms:ln([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:ln([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new Le(0)},envMapIntensity:{value:1}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:ln([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new Le(0)},specular:{value:new Le(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:ln([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new Le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:ln([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new Le(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:ln([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:ln([Ce.points,Ce.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:ln([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:ln([Ce.common,Ce.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:ln([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:ln([Ce.sprite,Ce.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distance:{uniforms:ln([Ce.common,Ce.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distance_vert,fragmentShader:at.distance_frag},shadow:{uniforms:ln([Ce.lights,Ce.fog,{color:{value:new Le(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};oi.physical={uniforms:ln([oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new et},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new Le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new Le(0)},specularColor:{value:new Le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};var kl={r:0,b:0,g:0},Lx=new ht,Ff=new et;Ff.set(-1,0,0,0,1,0,0,0,1);function Dx(s,e,t,n,i,a){let r=new Le(0),l=i===!0?0:1,o,c,u=null,h=0,d=null,f=new WeakMap,p=null;function _(A){let w=A.isScene===!0?A.background:null;if(w&&w.isTexture){let x=w.mapping;(x===yi||x===Ni||x===ar||x===rr)&&A.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=m(A):w=e.get(w)}return w}function m(A){let w=A.background,x=f.get(A);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(A,x));let S=A.backgroundBlurriness;if(x.texture!==w||x.version!==w.pmremVersion||x.blurriness!==S){let U=w.image;if(!(U&&(w.isCubeTexture===!0?U.length===6&&U.includes(void 0)===!1:U.height>0)))return null;p===null&&(p=new Yh(s)),x.renderTarget=p.fromTexture(w,S,x.renderTarget),x.texture!==w&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),w.addEventListener("dispose",x.onTextureDispose),x.texture=w),x.version=w.pmremVersion,x.blurriness=S}return x.renderTarget.texture}function g(A){let w=!1,x=_(A);x===null?T(r,l):x&&x.isColor&&(T(x,1),w=!0);let S=s.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,a):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(s.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function y(A,w){let x=_(w);x&&x.isCubeTexture?(c===void 0&&(c=new Ve(new ti(1,1,1),new ii({name:"BackgroundCubeMaterial",uniforms:rs(oi.backgroundCube.uniforms),vertexShader:oi.backgroundCube.vertexShader,fragmentShader:oi.backgroundCube.fragmentShader,side:Kt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,U,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Lx.makeRotationFromEuler(w.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ff),c.material.toneMapped=dt.getTransfer(x.colorSpace)!==bt,(u!==x||h!==x.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,u=x,h=x.version,d=s.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(o===void 0&&(o=new Ve(new kn(2,2),new ii({name:"BackgroundMaterial",uniforms:rs(oi.background.uniforms),vertexShader:oi.background.vertexShader,fragmentShader:oi.background.fragmentShader,side:Di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=x,o.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,o.material.toneMapped=dt.getTransfer(x.colorSpace)!==bt,x.matrixAutoUpdate===!0&&x.updateMatrix(),o.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||h!==x.version||d!==s.toneMapping)&&(o.material.needsUpdate=!0,u=x,h=x.version,d=s.toneMapping),o.layers.enableAll(),A.unshift(o,o.geometry,o.material,0,0,null))}function T(A,w){A.getRGB(kl,Fh(s)),t.buffers.color.setClear(kl.r,kl.g,kl.b,w,a)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return r},setClearColor:function(A,w=1){r.set(A),l=w,T(r,l)},getClearAlpha:function(){return l},setClearAlpha:function(A){l=A,T(r,l)},render:g,addToRenderList:y,dispose:M}}function Nx(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),a=i,r=!1;function l(z,W,B,X,Z){let j=!1,H=h(z,X,B,W);a!==H&&(a=H,c(a.object)),j=f(z,X,B,Z),j&&p(z,X,B,Z),Z!==null&&e.update(Z,s.ELEMENT_ARRAY_BUFFER),(j||r)&&(r=!1,M(z,W,B,X),Z!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(Z).buffer))}function o(){return s.createVertexArray()}function c(z){return s.bindVertexArray(z)}function u(z){return s.deleteVertexArray(z)}function h(z,W,B,X){let Z=X.wireframe===!0,j=n[W.id];j===void 0&&(j={},n[W.id]=j);let H=z.isInstancedMesh===!0?z.id:0,re=j[H];re===void 0&&(re={},j[H]=re);let J=re[B.id];J===void 0&&(J={},re[B.id]=J);let le=J[Z];return le===void 0&&(le=d(o()),J[Z]=le),le}function d(z){let W=[],B=[],X=[];for(let Z=0;Z<t;Z++)W[Z]=0,B[Z]=0,X[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:W,enabledAttributes:B,attributeDivisors:X,object:z,attributes:{},index:null}}function f(z,W,B,X){let Z=a.attributes,j=W.attributes,H=0,re=B.getAttributes();for(let J in re)if(re[J].location>=0){let _e=Z[J],Pe=j[J];if(Pe===void 0&&(J==="instanceMatrix"&&z.instanceMatrix&&(Pe=z.instanceMatrix),J==="instanceColor"&&z.instanceColor&&(Pe=z.instanceColor)),_e===void 0||_e.attribute!==Pe||Pe&&_e.data!==Pe.data)return!0;H++}return a.attributesNum!==H||a.index!==X}function p(z,W,B,X){let Z={},j=W.attributes,H=0,re=B.getAttributes();for(let J in re)if(re[J].location>=0){let _e=j[J];_e===void 0&&(J==="instanceMatrix"&&z.instanceMatrix&&(_e=z.instanceMatrix),J==="instanceColor"&&z.instanceColor&&(_e=z.instanceColor));let Pe={};Pe.attribute=_e,_e&&_e.data&&(Pe.data=_e.data),Z[J]=Pe,H++}a.attributes=Z,a.attributesNum=H,a.index=X}function _(){let z=a.newAttributes;for(let W=0,B=z.length;W<B;W++)z[W]=0}function m(z){g(z,0)}function g(z,W){let B=a.newAttributes,X=a.enabledAttributes,Z=a.attributeDivisors;B[z]=1,X[z]===0&&(s.enableVertexAttribArray(z),X[z]=1),Z[z]!==W&&(s.vertexAttribDivisor(z,W),Z[z]=W)}function y(){let z=a.newAttributes,W=a.enabledAttributes;for(let B=0,X=W.length;B<X;B++)W[B]!==z[B]&&(s.disableVertexAttribArray(B),W[B]=0)}function T(z,W,B,X,Z,j,H){H===!0?s.vertexAttribIPointer(z,W,B,Z,j):s.vertexAttribPointer(z,W,B,X,Z,j)}function M(z,W,B,X){_();let Z=X.attributes,j=B.getAttributes(),H=W.defaultAttributeValues;for(let re in j){let J=j[re];if(J.location>=0){let le=Z[re];if(le===void 0&&(re==="instanceMatrix"&&z.instanceMatrix&&(le=z.instanceMatrix),re==="instanceColor"&&z.instanceColor&&(le=z.instanceColor)),le!==void 0){let _e=le.normalized,Pe=le.itemSize,De=e.get(le);if(De===void 0)continue;let ee=De.buffer,Ee=De.type,Ne=De.bytesPerElement,Xe=Ee===s.INT||Ee===s.UNSIGNED_INT||le.gpuType===el;if(le.isInterleavedBufferAttribute){let ve=le.data,Ge=ve.isInterleavedBuffer===!0?ve.stride:ve.itemSize,_t=le.offset;if(ve.isInstancedInterleavedBuffer||ve.isInstancedBufferAttribute){for(let ze=0;ze<J.locationSize;ze++)g(J.location+ze,ve.meshPerAttribute);z.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let ze=0;ze<J.locationSize;ze++)m(J.location+ze);s.bindBuffer(s.ARRAY_BUFFER,ee);for(let ze=0;ze<J.locationSize;ze++)T(J.location+ze,Pe/J.locationSize,Ee,_e,Ge*Ne,(_t+Pe/J.locationSize*ze)*Ne,Xe)}else{if(le.isInstancedBufferAttribute){for(let ve=0;ve<J.locationSize;ve++)g(J.location+ve,le.meshPerAttribute);z.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let ve=0;ve<J.locationSize;ve++)m(J.location+ve);s.bindBuffer(s.ARRAY_BUFFER,ee);for(let ve=0;ve<J.locationSize;ve++)T(J.location+ve,Pe/J.locationSize,Ee,_e,Pe*Ne,Pe/J.locationSize*ve*Ne,Xe)}}else if(H!==void 0){let _e=H[re];if(_e!==void 0)switch(_e.length){case 2:s.vertexAttrib2fv(J.location,_e);break;case 3:s.vertexAttrib3fv(J.location,_e);break;case 4:s.vertexAttrib4fv(J.location,_e);break;default:s.vertexAttrib1fv(J.location,_e)}}}}y()}function A(){U();for(let z in n){let W=n[z];for(let B in W){let X=W[B];for(let Z in X){let j=X[Z];for(let H in j)u(j[H].object),delete j[H];delete X[Z]}}delete n[z]}}function w(z){if(n[z.id]===void 0)return;let W=n[z.id];for(let B in W){let X=W[B];for(let Z in X){let j=X[Z];for(let H in j)u(j[H].object),delete j[H];delete X[Z]}}delete n[z.id]}function x(z){for(let W in n){let B=n[W];for(let X in B){let Z=B[X];if(Z[z.id]===void 0)continue;let j=Z[z.id];for(let H in j)u(j[H].object),delete j[H];delete Z[z.id]}}}function S(z){for(let W in n){let B=n[W],X=z.isInstancedMesh===!0?z.id:0,Z=B[X];if(Z!==void 0){for(let j in Z){let H=Z[j];for(let re in H)u(H[re].object),delete H[re];delete Z[j]}delete B[X],Object.keys(B).length===0&&delete n[W]}}}function U(){R(),r=!0,a!==i&&(a=i,c(a.object))}function R(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:l,reset:U,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:y}}function Ux(s,e,t){let n;function i(o){n=o}function a(o,c){s.drawArrays(n,o,c),t.update(c,n,1)}function r(o,c,u){u!==0&&(s.drawArraysInstanced(n,o,c,u),t.update(c,n,u))}function l(o,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,o,0,c,0,u);let d=0;for(let f=0;f<u;f++)d+=c[f];t.update(d,n,1)}this.setMode=i,this.render=a,this.renderInstances=r,this.renderMultiDraw=l}function Fx(s,e,t,n){let i;function a(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(x){return!(x!==Gn&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(x){let S=x===Vn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==vn&&x!==mn&&!S&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function o(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=o(c);u!==c&&(Ze("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),T=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),A=s.getParameter(s.MAX_SAMPLES),w=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:o,textureFormatReadable:r,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:T,maxFragmentUniforms:M,maxSamples:A,samples:w}}function Ox(s){let e=this,t=null,n=0,i=!1,a=!1,r=new On,l=new et,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||i;return i=d,n=h.length,f},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let p=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,g=s.get(h);if(!i||p===null||p.length===0||a&&!m)a?u(null):c();else{let y=a?0:n,T=y*4,M=g.clippingState||null;o.value=M,M=u(p,d,T,f);for(let A=0;A!==T;++A)M[A]=t[A];g.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){o.value!==t&&(o.value=t,o.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,p){let _=h!==null?h.length:0,m=null;if(_!==0){if(m=o.value,p!==!0||m===null){let g=f+_*4,y=d.matrixWorldInverse;l.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let T=0,M=f;T!==_;++T,M+=4)r.copy(h[T]).applyMatrix4(y,l),r.normal.toArray(m,M),m[M+3]=r.constant}o.value=m,o.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}var xf=256,Bx=3,zx=20,Of=256,Bf=16,kx=3,Hx=new N,Vx=new Le,Wl=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Vl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,a={}){let{size:r=256,position:l=Hx}=a,o=this._renderer;this._setSize(r);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=o.autoClear,d=o.autoClearColor,f=o.autoClearDepth,p=o.autoClearStencil,_=e.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,_===null&&(e.background=o.getClearColor(Vx));let m=new qs(n,i,u);return m.position.copy(l),m.update(o,e),o.autoClear=h,o.autoClearColor=d,o.autoClearDepth=f,o.autoClearStencil=p,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(xf,Bl(e))}_fromTexture(e,t){e.mapping===yi||e.mapping===Ni?this._setSize(e.image.length===0?xf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Gl(e,!1,!1),n=Math.log2(e)-Bx;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Gl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Gx(),this._integrationMaterial=Wx());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/Bf);for(let r=0;r<=n;r++){let l=s.lodToRoughness(r,n);if(r>n-kx)a.roughness.value=l,this._cubeMapGenerator.render(e,r,this._integrationMaterial);else{let o=l>0?Math.log2(t)+.5*Math.log2(6/(Of*Math.pow(l,4)))+.5:0;i.roughness.value=l,i.lodBias.value=o,this._cubeMapGenerator.render(e,r,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Xx());let n=this._blurMaterial,i=n.uniforms,a=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=a.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(a,0,n)}};function Gx(){return Ks("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Of}u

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
	`)}function Wx(){return Ks("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Bf}},`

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
	`)}function Xx(){return Ks("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${zx}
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
	`)}function qx(s){let e=new WeakMap,t=new WeakMap,n=null;function i(d,f=!1){return d==null?null:f?r(d):a(d)}function a(d){if(d&&d.isTexture){let f=d.mapping;if(f===ar||f===rr)if(e.has(d)){let p=e.get(d).texture;return l(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let _=new mr(p.height);return _.fromEquirectangularTexture(s,d),e.set(d,_),d.addEventListener("dispose",c),l(_.texture,d.mapping)}else return null}}return d}function r(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===ar||f===rr,_=f===yi||f===Ni;if(p||_){let m=t.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new Wl(s)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let y=d.image;return p&&y&&y.height>0||_&&y&&o(y)?(n===null&&(n=new Wl(s)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function l(d,f){return f===ar?d.mapping=yi:f===rr&&(d.mapping=Ni),d}function o(d){let f=0,p=6;for(let _=0;_<p;_++)d[_]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:h}}function Yx(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&jn("WebGLRenderer: "+n+" extension not supported."),i}}}function $x(s,e,t,n){let i={},a=new WeakMap,r=new FinalizationRegistry(p=>delete i[p]);function l(p){o(p.target)}function o(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",l),delete i[p.id],r.unregister(p);let _=a.get(p);_&&(e.remove(_),a.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,_){return i[_.id]!==void 0||(_.addEventListener("dispose",l),i[_.id]=new WeakRef(_),r.register(_,_.id,_),t.memory.geometries++),_}function u(p){let _=p.attributes;for(let m in _)e.update(_[m],s.ARRAY_BUFFER)}function h(p){let _=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let y=_!==null?_.count:m.count-1,T=m.count>=65535?Os:Fs,M=new T(Math.ceil(y/3)*6,1),A=M.array;if(_!==null){let x=_.array;g=_.version;for(let S=0,U=0;S<y;S+=3){let R=x[S+0],z=x[S+1],W=x[S+2];A[U++]=R,A[U++]=z,A[U++]=z,A[U++]=W,A[U++]=W,A[U++]=R}}else{g=m.version;for(let x=0,S=0;x<y;x+=3){let U=x+0,R=x+1,z=x+2;A[S++]=U,A[S++]=R,A[S++]=R,A[S++]=z,A[S++]=z,A[S++]=U}}M.version=g;let w=a.get(p);w&&e.remove(w),a.set(p,M)}function d(p){let _=a.get(p);if(_){let m=p.index;m!==null&&_.version<m.version&&h(p)}else h(p);return a.get(p)}function f(){for(let p in i){let _=i[p].deref();_!==void 0&&o(_)}}return{get:c,update:u,getWireframeAttribute:d,dispose:f}}function Zx(s,e,t){let n;function i(h){n=h}let a,r;function l(h){a=h.type,r=h.bytesPerElement}function o(h,d){s.drawElements(n,d,a,h*r),t.update(d,n,1)}function c(h,d,f){f!==0&&(s.drawElementsInstanced(n,d,a,h*r,f),t.update(d,n,f))}function u(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,a,h,0,f);let _=0;for(let m=0;m<f;m++)_+=d[m];t.update(_,n,1)}this.setMode=i,this.setIndex=l,this.render=o,this.renderInstances=c,this.renderMultiDraw=u}function jx(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,l){switch(t.calls++,r){case s.TRIANGLES:t.triangles+=l*(a/3);break;case s.LINES:t.lines+=l*(a/2);break;case s.LINE_STRIP:t.lines+=l*(a-1);break;case s.LINE_LOOP:t.lines+=l*a;break;case s.POINTS:t.points+=l*a;break;default:$e("WebGLInfo: Unknown draw mode:",r);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Jx(s,e,t){let n=new WeakMap,i=new Et;function a(r,l,o){let c=r.morphTargetInfluences,u=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(l);if(d===void 0||d.count!==h){let U=function(){x.dispose(),n.delete(l),l.removeEventListener("dispose",U)};d!==void 0&&d.texture.dispose();let f=l.morphAttributes.position!==void 0,p=l.morphAttributes.normal!==void 0,_=l.morphAttributes.color!==void 0,m=l.morphAttributes.position||[],g=l.morphAttributes.normal||[],y=l.morphAttributes.color||[],T=0;f===!0&&(T=1),p===!0&&(T=2),_===!0&&(T=3);let M=l.attributes.position.count*T,A=1;M>e.maxTextureSize&&(A=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let w=new Float32Array(M*A*4*h),x=new Aa(w,M,A,h);x.type=mn,x.needsUpdate=!0;let S=T*4;for(let R=0;R<h;R++){let z=m[R],W=g[R],B=y[R],X=M*A*4*R;for(let Z=0;Z<z.count;Z++){let j=Z*S;f===!0&&(i.fromBufferAttribute(z,Z),w[X+j+0]=i.x,w[X+j+1]=i.y,w[X+j+2]=i.z,w[X+j+3]=0),p===!0&&(i.fromBufferAttribute(W,Z),w[X+j+4]=i.x,w[X+j+5]=i.y,w[X+j+6]=i.z,w[X+j+7]=0),_===!0&&(i.fromBufferAttribute(B,Z),w[X+j+8]=i.x,w[X+j+9]=i.y,w[X+j+10]=i.z,w[X+j+11]=B.itemSize===4?i.w:1)}}d={count:h,texture:x,size:new de(M,A)},n.set(l,d),l.addEventListener("dispose",U)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)o.getUniforms().setValue(s,"morphTexture",r.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let p=l.morphTargetsRelative?1:1-f;o.getUniforms().setValue(s,"morphTargetBaseInfluence",p),o.getUniforms().setValue(s,"morphTargetInfluences",c)}o.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),o.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:a}}function Kx(s,e,t,n,i){let a=new WeakMap;function r(c){let u=i.render.frame,h=c.geometry,d=e.get(c,h);if(a.get(d)!==u&&(e.update(d),a.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),a.get(c)!==u&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),a.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;a.get(f)!==u&&(f.update(),a.set(f,u))}return d}function l(){a=new WeakMap}function o(c){let u=c.target;u.removeEventListener("dispose",o),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:r,dispose:l}}var Qx={[mh]:"LINEAR_TONE_MAPPING",[gh]:"REINHARD_TONE_MAPPING",[xh]:"CINEON_TONE_MAPPING",[_h]:"ACES_FILMIC_TONE_MAPPING",[yh]:"AGX_TONE_MAPPING",[Mh]:"NEUTRAL_TONE_MAPPING",[vh]:"CUSTOM_TONE_MAPPING"};function e1(s,e,t,n,i,a){let r=new Sn(e,t,{type:s,depthBuffer:i,stencilBuffer:a,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,o=null,c=null,u=new Tt;u.setAttribute("position",new mt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new mt([0,2,0,0,2,0],2));let h=new Fo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Ve(u,h),f=new tr(-1,1,1,-1,0,1),p=null,_=null,m=!1,g,y=null,T=[],M=!1,A=performance.now();this.setSize=function(w,x){r.setSize(w,x),l!==null&&l.setSize(w,x),o!==null&&o.setSize(w,x);for(let S=0;S<T.length;S++){let U=T[S];U.setSize&&U.setSize(w,x)}},this.setEffects=function(w){T=w,M=T.length>0&&T[0].isRenderPass===!0;let x=r.width,S=r.height;T.length>0&&l===null&&(l=new Sn(x,S,{type:Vn,depthBuffer:!1,stencilBuffer:!1}),o=new Sn(x,S,{type:Vn,depthBuffer:!1,stencilBuffer:!1}));let U=i===!0&&T.some(R=>R.needsDepthTexture===!0);U!==(r.depthTexture!==null)&&(U===!0&&c===null&&(c=new gi(x,S),a===!0&&(c.format=ai,c.type=as)),r.dispose(),r.depthTexture=U?c:null,r.resolveDepthBuffer=U,r.storeMultisampledDepthBuffer=U);for(let R=0;R<T.length;R++){let z=T[R];z.setSize&&z.setSize(x,S),U&&z.needsDepthTexture===!0&&z.setDepthTexture&&z.setDepthTexture(c)}},this.begin=function(w,x){if(m||w.toneMapping===si&&T.length===0)return!1;if(y=x,x!==null){let S=x.width,U=x.height;(r.width!==S||r.height!==U)&&this.setSize(S,U)}return M===!1&&w.setRenderTarget(r),g=w.toneMapping,w.toneMapping=si,!0},this.hasRenderPass=function(){return M},this.end=function(w){w.toneMapping=g,m=!0;let x=performance.now(),S=(x-A)/1e3;A=x;let U=r,R=l;for(let z=0;z<T.length;z++){let W=T[z];W.enabled!==!1&&(W.render(w,R,U,S),W.needsSwap!==!1&&(U=R,R=R===l?o:l))}if(p!==w.outputColorSpace||_!==w.toneMapping){p=w.outputColorSpace,_=w.toneMapping,h.defines={},dt.getTransfer(p)===bt&&(h.defines.SRGB_TRANSFER="");let z=Qx[_];z&&(h.defines[z]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=U.texture,w.setRenderTarget(y),w.render(d,f),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){r.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var zf=new pn,kf=new gi(1,1),Hf=new Oa(1),Vf=new Aa,Gf=new To,Wf=new Ua,_f=[],vf=[],yf=new Float32Array(16),Mf=new Float32Array(9),bf=new Float32Array(4);function Qs(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,a=_f[i];if(a===void 0&&(a=new Float32Array(i),_f[i]=a),e!==0){n.toArray(a,0);for(let r=1,l=0;r!==e;++r)l+=t,s[r].toArray(a,l)}return a}function Xt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function qt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Xl(s,e){let t=vf[e];t===void 0&&(t=new Int32Array(e),vf[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function t1(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function n1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;s.uniform2fv(this.addr,e),qt(t,e)}}function i1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Xt(t,e))return;s.uniform3fv(this.addr,e),qt(t,e)}}function s1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;s.uniform4fv(this.addr,e),qt(t,e)}}function a1(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;bf.set(n),s.uniformMatrix2fv(this.addr,!1,bf),qt(t,n)}}function r1(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;Mf.set(n),s.uniformMatrix3fv(this.addr,!1,Mf),qt(t,n)}}function o1(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;yf.set(n),s.uniformMatrix4fv(this.addr,!1,yf),qt(t,n)}}function l1(s,e){let t=this.cache;e=Number(e),t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function c1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;s.uniform2iv(this.addr,e),qt(t,e)}}function h1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;s.uniform3iv(this.addr,e),qt(t,e)}}function u1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;s.uniform4iv(this.addr,e),qt(t,e)}}function d1(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function f1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;s.uniform2uiv(this.addr,e),qt(t,e)}}function p1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;s.uniform3uiv(this.addr,e),qt(t,e)}}function m1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;s.uniform4uiv(this.addr,e),qt(t,e)}}function ql(s){return s.version===0&&(s.compareFunction=Lh,s.needsUpdate=!0),s}function g1(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let a;this.type===s.SAMPLER_2D_SHADOW?a=ql(kf):a=zf,t.setTexture2D(e||a,i)}function x1(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Gf,i)}function _1(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let a;this.type===s.SAMPLER_CUBE_SHADOW?a=ql(Hf):a=Wf,t.setTextureCube(e||a,i)}function v1(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Vf,i)}function y1(s){switch(s){case 5126:return t1;case 35664:return n1;case 35665:return i1;case 35666:return s1;case 35674:return a1;case 35675:return r1;case 35676:return o1;case 5124:case 35670:return l1;case 35667:case 35671:return c1;case 35668:case 35672:return h1;case 35669:case 35673:return u1;case 5125:return d1;case 36294:return f1;case 36295:return p1;case 36296:return m1;case 35678:case 36198:case 36298:case 36306:case 35682:return g1;case 35679:case 36299:case 36307:return x1;case 35680:case 36300:case 36308:case 36293:return _1;case 36289:case 36303:case 36311:case 36292:return v1}}function M1(s,e){s.uniform1fv(this.addr,e)}function b1(s,e){let t=Qs(e,this.size,2);s.uniform2fv(this.addr,t)}function S1(s,e){let t=Qs(e,this.size,3);s.uniform3fv(this.addr,t)}function E1(s,e){let t=Qs(e,this.size,4);s.uniform4fv(this.addr,t)}function T1(s,e){let t=Qs(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function w1(s,e){let t=Qs(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function A1(s,e){let t=Qs(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function C1(s,e){s.uniform1iv(this.addr,e)}function R1(s,e){s.uniform2iv(this.addr,e)}function P1(s,e){s.uniform3iv(this.addr,e)}function I1(s,e){s.uniform4iv(this.addr,e)}function L1(s,e){s.uniform1uiv(this.addr,e)}function D1(s,e){s.uniform2uiv(this.addr,e)}function N1(s,e){s.uniform3uiv(this.addr,e)}function U1(s,e){s.uniform4uiv(this.addr,e)}function F1(s,e,t){let n=this.cache,i=e.length,a=Xl(t,i);Xt(n,a)||(s.uniform1iv(this.addr,a),qt(n,a));let r;this.type===s.SAMPLER_2D_SHADOW?r=ql(kf):r=zf;for(let l=0;l!==i;++l)t.setTexture2D(e[l]||r,a[l])}function O1(s,e,t){let n=this.cache,i=e.length,a=Xl(t,i);Xt(n,a)||(s.uniform1iv(this.addr,a),qt(n,a));for(let r=0;r!==i;++r)t.setTexture3D(e[r]||Gf,a[r])}function B1(s,e,t){let n=this.cache,i=e.length,a=Xl(t,i);Xt(n,a)||(s.uniform1iv(this.addr,a),qt(n,a));let r;this.type===s.SAMPLER_CUBE_SHADOW?r=ql(Hf):r=Wf;for(let l=0;l!==i;++l)t.setTextureCube(e[l]||r,a[l])}function z1(s,e,t){let n=this.cache,i=e.length,a=Xl(t,i);Xt(n,a)||(s.uniform1iv(this.addr,a),qt(n,a));for(let r=0;r!==i;++r)t.setTexture2DArray(e[r]||Vf,a[r])}function k1(s){switch(s){case 5126:return M1;case 35664:return b1;case 35665:return S1;case 35666:return E1;case 35674:return T1;case 35675:return w1;case 35676:return A1;case 5124:case 35670:return C1;case 35667:case 35671:return R1;case 35668:case 35672:return P1;case 35669:case 35673:return I1;case 5125:return L1;case 36294:return D1;case 36295:return N1;case 36296:return U1;case 35678:case 36198:case 36298:case 36306:case 35682:return F1;case 35679:case 36299:case 36307:return O1;case 35680:case 36300:case 36308:case 36293:return B1;case 36289:case 36303:case 36311:case 36292:return z1}}var $h=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=y1(t.type)}},Zh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=k1(t.type)}},jh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let a=0,r=i.length;a!==r;++a){let l=i[a];l.setValue(e,t[l.id],n)}}},Xh=/(\w+)(\])?(\[|\.)?/g;function Sf(s,e){s.seq.push(e),s.map[e.id]=e}function H1(s,e,t){let n=s.name,i=n.length;for(Xh.lastIndex=0;;){let a=Xh.exec(n),r=Xh.lastIndex,l=a[1],o=a[2]==="]",c=a[3];if(o&&(l=l|0),c===void 0||c==="["&&r+2===i){Sf(t,c===void 0?new $h(l,s,e):new Zh(l,s,e));break}else{let h=t.map[l];h===void 0&&(h=new jh(l),Sf(t,h)),t=h}}}var js=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let l=e.getActiveUniform(t,r),o=e.getUniformLocation(t,l.name);H1(l,o,this)}let i=[],a=[];for(let r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(r):a.push(r);i.length>0&&(this.seq=i.concat(a))}setValue(e,t,n,i){let a=this.map[t];a!==void 0&&a.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let a=0,r=t.length;a!==r;++a){let l=t[a],o=n[l.id];o.needsUpdate!==!1&&l.setValue(e,o.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,a=e.length;i!==a;++i){let r=e[i];r.id in t&&n.push(r)}return n}};function Ef(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var V1=37297,G1=0;function W1(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let r=i;r<a;r++){let l=r+1;n.push(`${l===e?">":" "} ${l}: ${t[r]}`)}return n.join(`
`)}var Tf=new et;function X1(s){dt._getMatrix(Tf,dt.workingColorSpace,s);let e=`mat3( ${Tf.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(s)){case Sa:return[e,"LinearTransferOETF"];case bt:return[e,"sRGBTransferOETF"];default:return Ze("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function wf(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),a=(s.getShaderInfoLog(e)||"").trim();if(n&&a==="")return"";let r=/ERROR: 0:(\d+)/.exec(a);if(r){let l=parseInt(r[1]);return t.toUpperCase()+`

`+a+`

`+W1(s.getShaderSource(e),l)}else return a}function q1(s,e){let t=X1(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Y1={[mh]:"Linear",[gh]:"Reinhard",[xh]:"Cineon",[_h]:"ACESFilmic",[yh]:"AgX",[Mh]:"Neutral",[vh]:"Custom"};function $1(s,e){let t=Y1[e];return t===void 0?(Ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Hl=new N;function Z1(){dt.getLuminanceCoefficients(Hl);let s=Hl.x.toFixed(4),e=Hl.y.toFixed(4),t=Hl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function j1(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(pr).join(`
`)}function J1(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function K1(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let a=s.getActiveAttrib(e,i),r=a.name,l=1;a.type===s.FLOAT_MAT2&&(l=2),a.type===s.FLOAT_MAT3&&(l=3),a.type===s.FLOAT_MAT4&&(l=4),t[r]={type:a.type,location:s.getAttribLocation(e,r),locationSize:l}}return t}function pr(s){return s!==""}function Af(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Cf(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Q1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jh(s){return s.replace(Q1,e_)}function e_(s,e){let t=at[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Jh(t)}var t_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rf(s){return s.replace(t_,n_)}function n_(s,e,t,n){let i="";for(let a=parseInt(e);a<parseInt(t);a++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return i}function Pf(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}var i_={[sr]:"SHADOWMAP_TYPE_PCF",[Ys]:"SHADOWMAP_TYPE_VSM"};function s_(s){return i_[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var a_={[Ni]:"ENVMAP_MODE_REFRACTION"};function r_(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":a_[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var o_={[Ko]:"ENVMAP_BLENDING_MULTIPLY",[Hd]:"ENVMAP_BLENDING_MIX",[Vd]:"ENVMAP_BLENDING_ADD"};function l_(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":o_[s.combine]||"ENVMAP_BLENDING_NONE"}function c_(s,e,t,n){let i=s.getContext(),a=t.defines,r=t.vertexShader,l=t.fragmentShader,o=s_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=r_(t),h=l_(t),d=j1(t),f=J1(a),p=i.createProgram(),_,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(pr).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(pr).join(`
`),m.length>0&&(m+=`
`)):(_=[Pf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(pr).join(`
`),m=[Pf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==si?"#define TONE_MAPPING":"",t.toneMapping!==si?at.tonemapping_pars_fragment:"",t.toneMapping!==si?$1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,q1("linearToOutputTexel",t.outputColorSpace),Z1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(pr).join(`
`)),r=Jh(r),r=Af(r,t),r=Cf(r,t),l=Jh(l),l=Af(l,t),l=Cf(l,t),r=Rf(r),l=Rf(l),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===Nh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Nh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+_+r,T=g+m+l,M=Ef(i,i.VERTEX_SHADER,y),A=Ef(i,i.FRAGMENT_SHADER,T);i.attachShader(p,M),i.attachShader(p,A),t.index0AttributeName!==void 0?i.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function w(R){if(s.debug.checkShaderErrors){let z=i.getProgramInfoLog(p)||"",W=i.getShaderInfoLog(M)||"",B=i.getShaderInfoLog(A)||"",X=z.trim(),Z=W.trim(),j=B.trim(),H=!0,re=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(H=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,M,A);else{let J=wf(i,M,"vertex"),le=wf(i,A,"fragment");$e("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+X+`
`+J+`
`+le)}else X!==""?Ze("WebGLProgram: Program Info Log:",X):(Z===""||j==="")&&(re=!1);re&&(R.diagnostics={runnable:H,programLog:X,vertexShader:{log:Z,prefix:_},fragmentShader:{log:j,prefix:m}})}i.deleteShader(M),i.deleteShader(A),x=new js(i,p),S=K1(i,p)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=i.getProgramParameter(p,V1)),U},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=G1++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=A,this}var h_=0,Kh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Qh(e),t.set(e,n)),n}},Qh=class{constructor(e){this.id=h_++,this.code=e,this.usedTimes=0}};function u_(s){return s===Ui||s===ur||s===dr}function d_(s,e,t,n,i,a){let r=new Ns,l=new Kh,o=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return o.add(x),x===0?"uv":`uv${x}`}function p(x,S,U,R,z,W){let B=R.fog,X=z.geometry,Z=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,j=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,H=e.get(x.envMap||Z,j),re=d[x.type],J=n.precision;x.precision!==null&&(J=n.getMaxPrecision(x.precision),J!==x.precision&&Ze("WebGLProgram.getParameters:",x.precision,"not supported, using",J,"instead."));let le=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,_e=le!==void 0?le.length:0,Pe=0;X.morphAttributes.position!==void 0&&(Pe=1),X.morphAttributes.normal!==void 0&&(Pe=2),X.morphAttributes.color!==void 0&&(Pe=3);let De,ee,Ee,Ne;if(re){let Ae=oi[re];De=Ae.vertexShader,ee=Ae.fragmentShader}else{De=x.vertexShader,ee=x.fragmentShader;let Ae=l.getVertexShaderStage(x),st=l.getFragmentShaderStage(x);l.update(x,Ae,st),Ee=Ae.id,Ne=st.id}let Xe=s.getRenderTarget(),ve=s.state.buffers.depth.getReversed(),Ge=z.isInstancedMesh===!0,_t=z.isBatchedMesh===!0,ze=!!x.map,tt=!!x.matcap,rt=!!H,oe=rt&&H.isPMREMTexture===!0,fe=!!x.aoMap,pe=!!x.lightMap,Ie=!!x.bumpMap&&x.wireframe===!1,xe=!!x.normalMap,je=!!x.displacementMap,Be=!!x.emissiveMap,it=!!x.metalnessMap,ot=!!x.roughnessMap,pt=x.anisotropy>0,F=x.clearcoat>0,vt=x.diffuseRoughness>0,P=x.dispersion>0,D=x.retroreflectivity>0,C=x.iridescence>0,k=x.sheen>0,G=x.transmission>0,te=pt&&!!x.anisotropyMap,E=F&&!!x.clearcoatMap,v=F&&!!x.clearcoatNormalMap,V=F&&!!x.clearcoatRoughnessMap,ce=vt&&!!x.diffuseRoughnessMap,se=C&&!!x.iridescenceMap,me=C&&!!x.iridescenceThicknessMap,ye=k&&!!x.sheenColorMap,ie=k&&!!x.sheenRoughnessMap,ae=!!x.specularMap,Me=!!x.specularColorMap,Ue=!!x.specularIntensityMap,L=G&&!!x.transmissionMap,ne=G&&!!x.thicknessMap,he=!!x.gradientMap,ge=!!x.alphaMap,Te=x.alphaTest>0,we=!!x.alphaHash,Je=!!x.extensions,ue=si;x.toneMapped&&(Xe===null||Xe.isXRRenderTarget===!0)&&(ue=s.toneMapping);let nt=oe?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,He={shaderID:re,shaderType:x.type,shaderName:x.name,vertexShader:De,fragmentShader:ee,defines:x.defines,customVertexShaderID:Ee,customFragmentShaderID:Ne,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:J,batching:_t,batchingColor:_t&&z._colorsTexture!==null,instancing:Ge,instancingColor:Ge&&z.instanceColor!==null,instancingMorph:Ge&&z.morphTexture!==null,outputColorSpace:Xe===null?s.outputColorSpace:Xe.isXRRenderTarget===!0?Xe.texture.colorSpace:dt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:ze,matcap:tt,envMap:rt,envMapMode:rt&&H.mapping,envMapPMREM:oe,envMapMaxLod:oe?nt.length-1:null,envMapSize:oe?nt[0].width:null,aoMap:fe,lightMap:pe,bumpMap:Ie,normalMap:xe,displacementMap:je,emissiveMap:Be,normalMapObjectSpace:xe&&x.normalMapType===Xd,normalMapTangentSpace:xe&&x.normalMapType===Ol,packedNormalMap:xe&&x.normalMapType===Ol&&u_(x.normalMap.format),metalnessMap:it,roughnessMap:ot,anisotropy:pt,anisotropyMap:te,clearcoat:F,clearcoatMap:E,clearcoatNormalMap:v,clearcoatRoughnessMap:V,diffuseRoughness:vt,diffuseRoughnessMap:ce,dispersion:P,retroreflection:D,iridescence:C,iridescenceMap:se,iridescenceThicknessMap:me,sheen:k,sheenColorMap:ye,sheenRoughnessMap:ie,specularMap:ae,specularColorMap:Me,specularIntensityMap:Ue,transmission:G,transmissionMap:L,thicknessMap:ne,gradientMap:he,opaque:x.transparent===!1&&x.blending===$s&&x.alphaToCoverage===!1,alphaMap:ge,alphaTest:Te,alphaHash:we,combine:x.combine,mapUv:ze&&f(x.map.channel),aoMapUv:fe&&f(x.aoMap.channel),lightMapUv:pe&&f(x.lightMap.channel),bumpMapUv:Ie&&f(x.bumpMap.channel),normalMapUv:xe&&f(x.normalMap.channel),displacementMapUv:je&&f(x.displacementMap.channel),emissiveMapUv:Be&&f(x.emissiveMap.channel),metalnessMapUv:it&&f(x.metalnessMap.channel),roughnessMapUv:ot&&f(x.roughnessMap.channel),anisotropyMapUv:te&&f(x.anisotropyMap.channel),clearcoatMapUv:E&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:v&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ce&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:se&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:me&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:ie&&f(x.sheenRoughnessMap.channel),specularMapUv:ae&&f(x.specularMap.channel),specularColorMapUv:Me&&f(x.specularColorMap.channel),specularIntensityMapUv:Ue&&f(x.specularIntensityMap.channel),transmissionMapUv:L&&f(x.transmissionMap.channel),thicknessMapUv:ne&&f(x.thicknessMap.channel),alphaMapUv:ge&&f(x.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(xe||pt),vertexNormals:!!X.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!X.attributes.uv&&(ze||ge),fog:!!B,useFog:x.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||X.attributes.normal===void 0&&xe===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ve,skinning:z.isSkinnedMesh===!0,hasPositionAttribute:X.attributes.position!==void 0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:_e,morphTextureStride:Pe,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:W.filter(Ae=>Ae.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&U.length>0,shadowMapType:s.shadowMap.type,toneMapping:ue,decodeVideoTexture:ze&&x.map.isVideoTexture===!0&&dt.getTransfer(x.map.colorSpace)===bt,decodeVideoTextureEmissive:Be&&x.emissiveMap.isVideoTexture===!0&&dt.getTransfer(x.emissiveMap.colorSpace)===bt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===_n,flipSided:x.side===Kt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Je&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Je&&x.extensions.multiDraw===!0||_t)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return He.vertexUv1s=o.has(1),He.vertexUv2s=o.has(2),He.vertexUv3s=o.has(3),o.clear(),He}function _(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let U in x.defines)S.push(U),S.push(x.defines[U]);return x.isRawShaderMaterial===!1&&(m(S,x),g(S,x)),S.push(x.customProgramCacheKey),S.join()}function m(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function g(x,S){r.disableAll(),S.instancing&&r.enable(0),S.instancingColor&&r.enable(1),S.instancingMorph&&r.enable(2),S.matcap&&r.enable(3),S.envMap&&r.enable(4),S.normalMapObjectSpace&&r.enable(5),S.normalMapTangentSpace&&r.enable(6),S.clearcoat&&r.enable(7),S.iridescence&&r.enable(8),S.alphaTest&&r.enable(9),S.vertexColors&&r.enable(10),S.vertexAlphas&&r.enable(11),S.vertexUv1s&&r.enable(12),S.vertexUv2s&&r.enable(13),S.vertexUv3s&&r.enable(14),S.vertexTangents&&r.enable(15),S.anisotropy&&r.enable(16),S.alphaHash&&r.enable(17),S.batching&&r.enable(18),S.dispersion&&r.enable(19),S.retroreflection&&r.enable(24),S.diffuseRoughness&&r.enable(25),S.batchingColor&&r.enable(20),S.gradientMap&&r.enable(21),S.packedNormalMap&&r.enable(22),S.vertexNormals&&r.enable(23),x.push(r.mask),r.disableAll(),S.fog&&r.enable(0),S.useFog&&r.enable(1),S.flatShading&&r.enable(2),S.logarithmicDepthBuffer&&r.enable(3),S.reversedDepthBuffer&&r.enable(4),S.skinning&&r.enable(5),S.morphTargets&&r.enable(6),S.morphNormals&&r.enable(7),S.morphColors&&r.enable(8),S.premultipliedAlpha&&r.enable(9),S.shadowMapEnabled&&r.enable(10),S.doubleSided&&r.enable(11),S.flipSided&&r.enable(12),S.useDepthPacking&&r.enable(13),S.dithering&&r.enable(14),S.transmission&&r.enable(15),S.sheen&&r.enable(16),S.opaque&&r.enable(17),S.pointsUvs&&r.enable(18),S.decodeVideoTexture&&r.enable(19),S.decodeVideoTextureEmissive&&r.enable(20),S.alphaToCoverage&&r.enable(21),S.numLightProbeGrids>0&&r.enable(22),S.hasPositionAttribute&&r.enable(23),x.push(r.mask)}function y(x){let S=d[x.type],U;if(S){let R=oi[S];U=uf.clone(R.uniforms)}else U=x.uniforms;return U}function T(x,S){let U=u.get(S);return U!==void 0?++U.usedTimes:(U=new c_(s,S,x,i),c.push(U),u.set(S,U)),U}function M(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function A(x){l.remove(x)}function w(){l.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:y,acquireProgram:T,releaseProgram:M,releaseShaderCache:A,programs:c,dispose:w}}function f_(){let s=new WeakMap;function e(r){return s.has(r)}function t(r){let l=s.get(r);return l===void 0&&(l={},s.set(r,l)),l}function n(r){s.delete(r)}function i(r,l,o){s.get(r)[l]=o}function a(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:a}}function p_(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function If(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Lf(){let s=[],e=0,t=[],n=[],i=[];function a(){e=0,t.length=0,n.length=0,i.length=0}function r(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function l(d,f,p,_,m,g){let y=s[e];return y===void 0?(y={id:d.id,object:d,geometry:f,material:p,materialVariant:r(d),groupOrder:_,renderOrder:d.renderOrder,z:m,group:g},s[e]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=p,y.materialVariant=r(d),y.groupOrder=_,y.renderOrder=d.renderOrder,y.z=m,y.group=g),e++,y}function o(d,f,p,_,m,g,y){y.reversedDepth===!0&&(m=-m);let T=l(d,f,p,_,m,g);p.transmission>0?n.push(T):p.transparent===!0?i.push(T):t.push(T)}function c(d,f,p,_,m,g){let y=l(d,f,p,_,m,g);p.transmission>0?n.unshift(y):p.transparent===!0?i.unshift(y):t.unshift(y)}function u(d,f){t.length>1&&t.sort(d||p_),n.length>1&&n.sort(f||If),i.length>1&&i.sort(f||If)}function h(){for(let d=e,f=s.length;d<f;d++){let p=s[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:a,push:o,unshift:c,finish:h,sort:u}}function m_(){let s=new WeakMap;function e(n,i){let a=s.get(n),r;return a===void 0?(r=new Lf,s.set(n,[r])):i>=a.length?(r=new Lf,a.push(r)):r=a[i],r}function t(){s=new WeakMap}return{get:e,dispose:t}}function g_(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new Le};break;case"SpotLight":t={position:new N,direction:new N,color:new Le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Le,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Le,groundColor:new Le};break;case"RectAreaLight":t={color:new Le,position:new N,halfWidth:new N,halfHeight:new N};break}return s[e.id]=t,t}}}function x_(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var __=0;function v_(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function y_(s){let e=new g_,t=x_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new N,a=new ht,r=new ht;function l(c){let u=0,h=0,d=0,f=0,p=0,_=0,m=0,g=0,y=0,T=0,M=0,A=0,w=0,x=0,S=0,U=0;c.sort(v_);for(let z=0,W=c.length;z<W;z++){let B=c[z],X=B.color,Z=B.intensity,j=B.distance,H=null;if(B.shadow&&B.shadow.map&&(B.shadow.map.texture.format===Ui?H=B.shadow.map.texture:H=B.shadow.map.depthTexture||B.shadow.map.texture),B.isAmbientLight)u+=X.r*Z,h+=X.g*Z,d+=X.b*Z;else if(B.isSunLight){let re=e.get(B);if(re.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let J=B.shadow,le=t.get(B);le.shadowIntensity=J.intensity,le.shadowBias=J.bias,le.shadowNormalBias=J.normalBias,le.shadowRadius=J.radius,le.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),n.sunShadow[p]=le,n.sunShadowMap[p]=H;let _e=J.getViewportCount();for(let Pe=0;Pe<_e;Pe++)n.sunShadowMatrix[_+Pe]=J.getMatrix(Pe),n.sunShadowCascade[_+Pe]=J._cascadeData[Pe];_+=_e,p++}n.sun[f]=re,f++}else if(B.isDirectionalLight){let re=e.get(B);if(re.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let J=B.shadow,le=t.get(B);le.shadowIntensity=J.intensity,le.shadowBias=J.bias,le.shadowNormalBias=J.normalBias,le.shadowRadius=J.radius,le.shadowMapSize=J.mapSize,n.directionalShadow[m]=le,n.directionalShadowMap[m]=H,n.directionalShadowMatrix[m]=B.shadow.matrix,A++}n.directional[m]=re,m++}else if(B.isSpotLight){let re=e.get(B);re.position.setFromMatrixPosition(B.matrixWorld),re.color.copy(X).multiplyScalar(Z),re.distance=j,re.coneCos=Math.cos(B.angle),re.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),re.decay=B.decay,n.spot[y]=re;let J=B.shadow;if(B.map&&(n.spotLightMap[S]=B.map,S++,J.updateMatrices(B),B.castShadow&&U++),n.spotLightMatrix[y]=J.matrix,B.castShadow){let le=t.get(B);le.shadowIntensity=J.intensity,le.shadowBias=J.bias,le.shadowNormalBias=J.normalBias,le.shadowRadius=J.radius,le.shadowMapSize=J.mapSize,n.spotShadow[y]=le,n.spotShadowMap[y]=H,x++}y++}else if(B.isRectAreaLight){let re=e.get(B);re.color.copy(X).multiplyScalar(Z),re.halfWidth.set(B.width*.5,0,0),re.halfHeight.set(0,B.height*.5,0),n.rectArea[T]=re,T++}else if(B.isPointLight){let re=e.get(B);if(re.color.copy(B.color).multiplyScalar(B.intensity),re.distance=B.distance,re.decay=B.decay,B.castShadow){let J=B.shadow,le=t.get(B);le.shadowIntensity=J.intensity,le.shadowBias=J.bias,le.shadowNormalBias=J.normalBias,le.shadowRadius=J.radius,le.shadowMapSize=J.mapSize,le.shadowCameraNear=J.camera.near,le.shadowCameraFar=J.camera.far,n.pointShadow[g]=le,n.pointShadowMap[g]=H,n.pointShadowMatrix[g]=B.shadow.matrix,w++}n.point[g]=re,g++}else if(B.isHemisphereLight){let re=e.get(B);re.skyColor.copy(B.color).multiplyScalar(Z),re.groundColor.copy(B.groundColor).multiplyScalar(Z),n.hemi[M]=re,M++}}T>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ce.LTC_FLOAT_1,n.rectAreaLTC2=Ce.LTC_FLOAT_2):(n.rectAreaLTC1=Ce.LTC_HALF_1,n.rectAreaLTC2=Ce.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let R=n.hash;(R.sunLength!==f||R.directionalLength!==m||R.pointLength!==g||R.spotLength!==y||R.rectAreaLength!==T||R.hemiLength!==M||R.numSunShadows!==p||R.numDirectionalShadows!==A||R.numPointShadows!==w||R.numSpotShadows!==x||R.numSpotMaps!==S)&&(n.sun.length=f,n.directional.length=m,n.spot.length=y,n.rectArea.length=T,n.point.length=g,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+S-U,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=U,R.sunLength=f,R.directionalLength=m,R.pointLength=g,R.spotLength=y,R.rectAreaLength=T,R.hemiLength=M,R.numSunShadows=p,R.numDirectionalShadows=A,R.numPointShadows=w,R.numSpotShadows=x,R.numSpotMaps=S,n.version=__++)}function o(c,u){let h=0,d=0,f=0,p=0,_=0,m=0,g=u.matrixWorldInverse;for(let y=0,T=c.length;y<T;y++){let M=c[y];if(M.isSunLight){let A=n.sun[h];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(g),h++}else if(M.isDirectionalLight){let A=n.directional[d];A.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(i),A.direction.transformDirection(g),d++}else if(M.isSpotLight){let A=n.spot[p];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(i),A.direction.transformDirection(g),p++}else if(M.isRectAreaLight){let A=n.rectArea[_];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(g),r.identity(),a.copy(M.matrixWorld),a.premultiply(g),r.extractRotation(a),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(r),A.halfHeight.applyMatrix4(r),_++}else if(M.isPointLight){let A=n.point[f];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){let A=n.hemi[m];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(g),m++}}}return{setup:l,setupView:o,state:n}}function Df(s){let e=new y_(s),t=[],n=[],i=[];function a(h){u.camera=h,t.length=0,n.length=0,i.length=0}function r(h){h.isLightProbeGrid?i.push(h):t.push(h)}function l(h){n.push(h)}function o(){e.setup(t),i.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:l}}function M_(s){let e=new WeakMap;function t(i,a=0){let r=e.get(i),l;return r===void 0?(l=new Df(s),e.set(i,[l])):a>=r.length?(l=new Df(s),r.push(l)):l=r[a],l}function n(){e=new WeakMap}return{get:t,dispose:n}}var b_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,S_=`uniform sampler2D shadow_pass;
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
}`,E_=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],T_=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],Nf=new ht,fr=new N,qh=new N;function w_(s,e,t){let n=new Ci,i=new de,a=new de,r=new Et,l=new Oo,o=new Bo,c={},u=t.maxTextureSize,h={[Di]:Kt,[Kt]:Di,[_n]:_n},d=new ii({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:b_,fragmentShader:S_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Tt;p.setAttribute("position",new Dt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ve(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sr;let g=this.type;this.render=function(w,x,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===Jo&&(Ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=sr);let U=s.getRenderTarget(),R=s.getActiveCubeFace(),z=s.getActiveMipmapLevel(),W=s.state;W.setBlending(ns),W.buffers.depth.getReversed()===!0?W.buffers.color.setClear(0,0,0,0):W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let B=g!==this.type;B&&x.traverse(function(X){X.material&&(Array.isArray(X.material)?X.material.forEach(Z=>Z.needsUpdate=!0):X.material.needsUpdate=!0)});for(let X=0,Z=w.length;X<Z;X++){let j=w[X],H=j.shadow;if(H===void 0){Ze("WebGLShadowMap:",j,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;i.copy(H.mapSize);let re=H.getFrameExtents();i.multiply(re),a.copy(H.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/re.x),i.x=a.x*re.x,H.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/re.y),i.y=a.y*re.y,H.mapSize.y=a.y));let J=s.state.buffers.depth.getReversed();if(H.camera._reversedDepth=J,H.map===null||B===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Ys){if(j.isPointLight){Ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Sn(i.x,i.y,{format:Ui,type:Vn,minFilter:fn,magFilter:fn,generateMipmaps:!1}),H.map.texture.name=j.name+".shadowMap",H.map.depthTexture=new gi(i.x,i.y,mn),H.map.depthTexture.name=j.name+".shadowMapDepth",H.map.depthTexture.format=Jn,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Ut,H.map.depthTexture.magFilter=Ut}else j.isPointLight?(H.map=new mr(i.x),H.map.depthTexture=new Oa(i.x,Hn)):(H.map=new Sn(i.x,i.y),H.map.depthTexture=new gi(i.x,i.y,Hn)),H.map.depthTexture.name=j.name+".shadowMap",H.map.depthTexture.format=Jn,this.type===sr?(H.map.depthTexture.compareFunction=J?Ih:Ph,H.map.depthTexture.minFilter=fn,H.map.depthTexture.magFilter=fn):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Ut,H.map.depthTexture.magFilter=Ut);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==i.x||H.map.height!==i.y)&&H.map.setSize(i.x,i.y);let le=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();j.isPointLight!==!0&&H.updateMatrices(j,S);let _e=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:S.layers;for(let Pe=0;Pe<le;Pe++){let De=H.getCamera(Pe);if(j.isPointLight){let ee=H.camera,Ee=H.matrix,Ne=j.distance||ee.far;Ne!==ee.far&&(ee.far=Ne,ee.updateProjectionMatrix()),fr.setFromMatrixPosition(j.matrixWorld),ee.position.copy(fr),qh.copy(ee.position),qh.add(E_[Pe]),ee.up.copy(T_[Pe]),ee.lookAt(qh),ee.updateMatrixWorld(),Ee.makeTranslation(-fr.x,-fr.y,-fr.z),Nf.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Nf,ee.coordinateSystem,ee.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)s.setRenderTarget(H.map,Pe),s.clear();else{Pe===0&&(s.setRenderTarget(H.map),s.clear());let ee=H.getViewport(Pe);r.set(a.x*ee.x,a.y*ee.y,a.x*ee.z,a.y*ee.w),W.viewport(r)}n=H.getFrustum(Pe),M(x,S,De,j,_e,this.type)}H.isPointLightShadow!==!0&&this.type===Ys&&y(H,S),H.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(U,R,z)};function y(w,x){let S=e.update(_);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new Sn(i.x,i.y,{format:Ui,type:Vn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(x,null,S,d,_,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(x,null,S,f,_,null)}function T(w,x,S,U){let R=null,z=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(z!==void 0)R=z;else if(R=S.isPointLight===!0?o:l,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let W=R.uuid,B=x.uuid,X=c[W];X===void 0&&(X={},c[W]=X);let Z=X[B];Z===void 0&&(Z=R.clone(),X[B]=Z,x.addEventListener("dispose",A)),R=Z}if(R.visible=x.visible,R.wireframe=x.wireframe,U===Ys?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:h[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let W=s.properties.get(R);W.light=S}return R}function M(w,x,S,U,R,z){if(w.visible===!1)return;if(w.layers.test(R)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&z===Ys)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let X=e.update(w),Z=w.material;if(Array.isArray(Z)){let j=X.groups;for(let H=0,re=j.length;H<re;H++){let J=j[H],le=Z[J.materialIndex];if(le&&le.visible){let _e=T(w,le,U,z);w.onBeforeShadow(s,w,x,S,X,_e,J),s.renderBufferDirect(S,null,X,_e,w,J),w.onAfterShadow(s,w,x,S,X,_e,J)}}}else if(Z.visible){let j=T(w,Z,U,z);w.onBeforeShadow(s,w,x,S,X,j,null),s.renderBufferDirect(S,null,X,j,w,null),w.onAfterShadow(s,w,x,S,X,j,null)}}let B=w.children;for(let X=0,Z=B.length;X<Z;X++)M(B[X],x,S,U,R,z)}function A(w){w.target.removeEventListener("dispose",A);for(let S in c){let U=c[S],R=w.target.uuid;R in U&&(U[R].dispose(),delete U[R])}}}function A_(s,e){function t(){let L=!1,ne=new Et,he=null,ge=new Et(0,0,0,0);return{setMask:function(Te){he!==Te&&!L&&(s.colorMask(Te,Te,Te,Te),he=Te)},setLocked:function(Te){L=Te},setClear:function(Te,we,Je,ue,nt){nt===!0&&(Te*=ue,we*=ue,Je*=ue),ne.set(Te,we,Je,ue),ge.equals(ne)===!1&&(s.clearColor(Te,we,Je,ue),ge.copy(ne))},reset:function(){L=!1,he=null,ge.set(-1,0,0,0)}}}function n(){let L=!1,ne=!1,he=null,ge=null,Te=null;return{setReversed:function(we){if(ne!==we){let Je=e.get("EXT_clip_control");we?Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.ZERO_TO_ONE_EXT):Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.NEGATIVE_ONE_TO_ONE_EXT),ne=we;let ue=Te;Te=null,this.setClear(ue)}},getReversed:function(){return ne},setTest:function(we){we?ve(s.DEPTH_TEST):Ge(s.DEPTH_TEST)},setMask:function(we){he!==we&&!L&&(s.depthMask(we),he=we)},setFunc:function(we){if(ne&&(we=tf[we]),ge!==we){switch(we){case fo:s.depthFunc(s.NEVER);break;case po:s.depthFunc(s.ALWAYS);break;case mo:s.depthFunc(s.LESS);break;case Ps:s.depthFunc(s.LEQUAL);break;case go:s.depthFunc(s.EQUAL);break;case xo:s.depthFunc(s.GEQUAL);break;case _o:s.depthFunc(s.GREATER);break;case vo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ge=we}},setLocked:function(we){L=we},setClear:function(we){Te!==we&&(Te=we,ne&&(we=1-we),s.clearDepth(we))},reset:function(){L=!1,he=null,ge=null,Te=null,ne=!1}}}function i(){let L=!1,ne=null,he=null,ge=null,Te=null,we=null,Je=null,ue=null,nt=null;return{setTest:function(He){L||(He?ve(s.STENCIL_TEST):Ge(s.STENCIL_TEST))},setMask:function(He){ne!==He&&!L&&(s.stencilMask(He),ne=He)},setFunc:function(He,Ae,st){(he!==He||ge!==Ae||Te!==st)&&(s.stencilFunc(He,Ae,st),he=He,ge=Ae,Te=st)},setOp:function(He,Ae,st){(we!==He||Je!==Ae||ue!==st)&&(s.stencilOp(He,Ae,st),we=He,Je=Ae,ue=st)},setLocked:function(He){L=He},setClear:function(He){nt!==He&&(s.clearStencil(He),nt=He)},reset:function(){L=!1,ne=null,he=null,ge=null,Te=null,we=null,Je=null,ue=null,nt=null}}}let a=new t,r=new n,l=new i,o={},c=new WeakMap,u={},h={},d={},f=new WeakMap,p=[],_=null,m=!1,g=null,y=null,T=null,M=null,A=null,w=null,x=null,S=new Le(0,0,0),U=0,R=!1,z=null,W=null,B=null,X=null,Z=null,j=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,re=0,J=s.getParameter(s.VERSION);J.indexOf("WebGL")!==-1?(re=parseFloat(/^WebGL (\d)/.exec(J)[1]),H=re>=1):J.indexOf("OpenGL ES")!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),H=re>=2);let le=null,_e={},Pe=s.getParameter(s.SCISSOR_BOX),De=s.getParameter(s.VIEWPORT),ee=new Et().fromArray(Pe),Ee=new Et().fromArray(De);function Ne(L,ne,he,ge){let Te=new Uint8Array(4),we=s.createTexture();s.bindTexture(L,we),s.texParameteri(L,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(L,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Je=0;Je<he;Je++)L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY?s.texImage3D(ne,0,s.RGBA,1,1,ge,0,s.RGBA,s.UNSIGNED_BYTE,Te):s.texImage2D(ne+Je,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Te);return we}let Xe={};Xe[s.TEXTURE_2D]=Ne(s.TEXTURE_2D,s.TEXTURE_2D,1),Xe[s.TEXTURE_CUBE_MAP]=Ne(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Xe[s.TEXTURE_2D_ARRAY]=Ne(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Xe[s.TEXTURE_3D]=Ne(s.TEXTURE_3D,s.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),l.setClear(0),ve(s.DEPTH_TEST),r.setFunc(Ps),xe(!1),je(ch),ve(s.CULL_FACE),pe(ns);function ve(L){u[L]!==!0&&(s.enable(L),u[L]=!0)}function Ge(L){u[L]!==!1&&(s.disable(L),u[L]=!1)}function _t(L,ne){return L===s.FRAMEBUFFER?d[s.DRAW_FRAMEBUFFER]===ne&&d[s.READ_FRAMEBUFFER]===ne?!1:(s.bindFramebuffer(s.FRAMEBUFFER,ne),d[s.DRAW_FRAMEBUFFER]=ne,d[s.READ_FRAMEBUFFER]=ne,!0):d[L]===ne?!1:(s.bindFramebuffer(L,ne),d[L]=ne,!0)}function ze(L){return L===s.FRAMEBUFFER&&(L=s.DRAW_FRAMEBUFFER),d[L]||null}function tt(L,ne){let he=p,ge=!1;if(L){he=f.get(ne),he===void 0&&(he=[],f.set(ne,he));let Te=L.textures;if(he.length!==Te.length||he[0]!==s.COLOR_ATTACHMENT0){for(let we=0,Je=Te.length;we<Je;we++)he[we]=s.COLOR_ATTACHMENT0+we;he.length=Te.length,ge=!0}}else he[0]!==s.BACK&&(he[0]=s.BACK,ge=!0);ge&&s.drawBuffers(he)}function rt(L){return _!==L?(s.useProgram(L),_=L,!0):!1}let oe={[is]:s.FUNC_ADD,[Ed]:s.FUNC_SUBTRACT,[Td]:s.FUNC_REVERSE_SUBTRACT};oe[wd]=s.MIN,oe[Ad]=s.MAX;let fe={[Cd]:s.ZERO,[Rd]:s.ONE,[Pd]:s.SRC_COLOR,[fh]:s.SRC_ALPHA,[Fd]:s.SRC_ALPHA_SATURATE,[Nd]:s.DST_COLOR,[Ld]:s.DST_ALPHA,[Id]:s.ONE_MINUS_SRC_COLOR,[ph]:s.ONE_MINUS_SRC_ALPHA,[Ud]:s.ONE_MINUS_DST_COLOR,[Dd]:s.ONE_MINUS_DST_ALPHA,[Od]:s.CONSTANT_COLOR,[Bd]:s.ONE_MINUS_CONSTANT_COLOR,[zd]:s.CONSTANT_ALPHA,[kd]:s.ONE_MINUS_CONSTANT_ALPHA};function pe(L,ne,he,ge,Te,we,Je,ue,nt,He){if(L===ns){m===!0&&(Ge(s.BLEND),m=!1);return}if(m===!1&&(ve(s.BLEND),m=!0),L!==Sd){if(L!==g||He!==R){if((y!==is||A!==is)&&(s.blendEquation(s.FUNC_ADD),y=is,A=is),He)switch(L){case $s:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case hh:s.blendFunc(s.ONE,s.ONE);break;case uh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case dh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:$e("WebGLState: Invalid blending: ",L);break}else switch(L){case $s:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case hh:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case uh:$e("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case dh:$e("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$e("WebGLState: Invalid blending: ",L);break}T=null,M=null,w=null,x=null,S.set(0,0,0),U=0,g=L,R=He}return}Te=Te||ne,we=we||he,Je=Je||ge,(ne!==y||Te!==A)&&(s.blendEquationSeparate(oe[ne],oe[Te]),y=ne,A=Te),(he!==T||ge!==M||we!==w||Je!==x)&&(s.blendFuncSeparate(fe[he],fe[ge],fe[we],fe[Je]),T=he,M=ge,w=we,x=Je),(ue.equals(S)===!1||nt!==U)&&(s.blendColor(ue.r,ue.g,ue.b,nt),S.copy(ue),U=nt),g=L,R=!1}function Ie(L,ne){L.side===_n?Ge(s.CULL_FACE):ve(s.CULL_FACE);let he=L.side===Kt;ne&&(he=!he),xe(he),L.blending===$s&&L.transparent===!1?pe(ns):pe(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),r.setFunc(L.depthFunc),r.setTest(L.depthTest),r.setMask(L.depthWrite),a.setMask(L.colorWrite);let ge=L.stencilWrite;l.setTest(ge),ge&&(l.setMask(L.stencilWriteMask),l.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),l.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),it(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ve(s.SAMPLE_ALPHA_TO_COVERAGE):Ge(s.SAMPLE_ALPHA_TO_COVERAGE)}function xe(L){z!==L&&(L?s.frontFace(s.CW):s.frontFace(s.CCW),z=L)}function je(L){L!==Md?(ve(s.CULL_FACE),L!==W&&(L===ch?s.cullFace(s.BACK):L===bd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ge(s.CULL_FACE),W=L}function Be(L){L!==B&&(H&&s.lineWidth(L),B=L)}function it(L,ne,he){L?(ve(s.POLYGON_OFFSET_FILL),(X!==ne||Z!==he)&&(X=ne,Z=he,r.getReversed()&&(ne=-ne,he=-he),s.polygonOffset(ne,he))):Ge(s.POLYGON_OFFSET_FILL)}function ot(L){L?ve(s.SCISSOR_TEST):Ge(s.SCISSOR_TEST)}function pt(L){L===void 0&&(L=s.TEXTURE0+j-1),le!==L&&(s.activeTexture(L),le=L)}function F(L,ne,he){he===void 0&&(le===null?he=s.TEXTURE0+j-1:he=le);let ge=_e[he];ge===void 0&&(ge={type:void 0,texture:void 0},_e[he]=ge),(ge.type!==L||ge.texture!==ne)&&(le!==he&&(s.activeTexture(he),le=he),s.bindTexture(L,ne||Xe[L]),ge.type=L,ge.texture=ne)}function vt(){let L=_e[le];L!==void 0&&L.type!==void 0&&(s.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function P(){try{s.compressedTexImage2D(...arguments)}catch(L){$e("WebGLState:",L)}}function D(){try{s.compressedTexImage3D(...arguments)}catch(L){$e("WebGLState:",L)}}function C(){try{s.texSubImage2D(...arguments)}catch(L){$e("WebGLState:",L)}}function k(){try{s.texSubImage3D(...arguments)}catch(L){$e("WebGLState:",L)}}function G(){try{s.compressedTexSubImage2D(...arguments)}catch(L){$e("WebGLState:",L)}}function te(){try{s.compressedTexSubImage3D(...arguments)}catch(L){$e("WebGLState:",L)}}function E(){try{s.texStorage2D(...arguments)}catch(L){$e("WebGLState:",L)}}function v(){try{s.texStorage3D(...arguments)}catch(L){$e("WebGLState:",L)}}function V(){try{s.texImage2D(...arguments)}catch(L){$e("WebGLState:",L)}}function ce(){try{s.texImage3D(...arguments)}catch(L){$e("WebGLState:",L)}}function se(L){return h[L]!==void 0?h[L]:s.getParameter(L)}function me(L,ne){h[L]!==ne&&(s.pixelStorei(L,ne),h[L]=ne)}function ye(L){ee.equals(L)===!1&&(s.scissor(L.x,L.y,L.z,L.w),ee.copy(L))}function ie(L){Ee.equals(L)===!1&&(s.viewport(L.x,L.y,L.z,L.w),Ee.copy(L))}function ae(L,ne){let he=c.get(ne);he===void 0&&(he=new WeakMap,c.set(ne,he));let ge=he.get(L);ge===void 0&&(ge=s.getUniformBlockIndex(ne,L.name),s.uniformBlockBinding(ne,ge,ge),he.set(L,ge))}function Me(L,ne,he){let Te=c.get(ne).get(L);o[Te]!==he&&(s.bindBufferBase(s.UNIFORM_BUFFER,Te,he),o[Te]=he)}function Ue(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),r.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),u={},h={},le=null,_e={},d={},o={},f=new WeakMap,p=[],_=null,m=!1,g=null,y=null,T=null,M=null,A=null,w=null,x=null,S=new Le(0,0,0),U=0,R=!1,z=null,W=null,B=null,X=null,Z=null,ee.set(0,0,s.canvas.width,s.canvas.height),Ee.set(0,0,s.canvas.width,s.canvas.height),a.reset(),r.reset(),l.reset()}return{buffers:{color:a,depth:r,stencil:l},enable:ve,disable:Ge,bindFramebuffer:_t,getBoundFramebuffer:ze,drawBuffers:tt,useProgram:rt,setBlending:pe,setMaterial:Ie,setFlipSided:xe,setCullFace:je,setLineWidth:Be,setPolygonOffset:it,setScissorTest:ot,activeTexture:pt,bindTexture:F,unbindTexture:vt,compressedTexImage2D:P,compressedTexImage3D:D,texImage2D:V,texImage3D:ce,pixelStorei:me,getParameter:se,updateUBOMapping:ae,uniformBlockBinding:Me,texStorage2D:E,texStorage3D:v,texSubImage2D:C,texSubImage3D:k,compressedTexSubImage2D:G,compressedTexSubImage3D:te,scissor:ye,viewport:ie,reset:Ue}}function C_(s,e,t,n,i,a,r){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new de,u=new WeakMap,h=new Set,d,f=new WeakMap,p=new Set,_=new FinalizationRegistry(E=>p.delete(E)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,v){return m?new OffscreenCanvas(E,v):Ea("canvas")}function y(E,v,V){let ce=1,se=te(E);if((se.width>V||se.height>V)&&(ce=V/Math.max(se.width,se.height)),ce<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let me=Math.floor(ce*se.width),ye=Math.floor(ce*se.height);d===void 0&&(d=g(me,ye));let ie=v?g(me,ye):d;return ie.width=me,ie.height=ye,ie.getContext("2d").drawImage(E,0,0,me,ye),Ze("WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+me+"x"+ye+")."),ie}else return"data"in E&&Ze("WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),E;return E}function T(E){return E.type===mn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:E.generateMipmaps}function M(E){s.generateMipmap(E)}function A(E){return E.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?s.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function w(E,v,V,ce,se,me=!1){if(E!==null){if(s[E]!==void 0)return s[E];Ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let ye;ce&&(ye=e.get("EXT_texture_norm16"),ye||Ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ie=v;if(v===s.RED&&(V===s.FLOAT&&(ie=s.R32F),V===s.HALF_FLOAT&&(ie=s.R16F),V===s.UNSIGNED_BYTE&&(ie=s.R8),V===s.UNSIGNED_SHORT&&ye&&(ie=ye.R16_EXT),V===s.SHORT&&ye&&(ie=ye.R16_SNORM_EXT)),v===s.RED_INTEGER&&(V===s.UNSIGNED_BYTE&&(ie=s.R8UI),V===s.UNSIGNED_SHORT&&(ie=s.R16UI),V===s.UNSIGNED_INT&&(ie=s.R32UI),V===s.BYTE&&(ie=s.R8I),V===s.SHORT&&(ie=s.R16I),V===s.INT&&(ie=s.R32I)),v===s.RG&&(V===s.FLOAT&&(ie=s.RG32F),V===s.HALF_FLOAT&&(ie=s.RG16F),V===s.UNSIGNED_BYTE&&(ie=s.RG8),V===s.UNSIGNED_SHORT&&ye&&(ie=ye.RG16_EXT),V===s.SHORT&&ye&&(ie=ye.RG16_SNORM_EXT)),v===s.RG_INTEGER&&(V===s.UNSIGNED_BYTE&&(ie=s.RG8UI),V===s.UNSIGNED_SHORT&&(ie=s.RG16UI),V===s.UNSIGNED_INT&&(ie=s.RG32UI),V===s.BYTE&&(ie=s.RG8I),V===s.SHORT&&(ie=s.RG16I),V===s.INT&&(ie=s.RG32I)),v===s.RGB_INTEGER&&(V===s.UNSIGNED_BYTE&&(ie=s.RGB8UI),V===s.UNSIGNED_SHORT&&(ie=s.RGB16UI),V===s.UNSIGNED_INT&&(ie=s.RGB32UI),V===s.BYTE&&(ie=s.RGB8I),V===s.SHORT&&(ie=s.RGB16I),V===s.INT&&(ie=s.RGB32I)),v===s.RGBA_INTEGER&&(V===s.UNSIGNED_BYTE&&(ie=s.RGBA8UI),V===s.UNSIGNED_SHORT&&(ie=s.RGBA16UI),V===s.UNSIGNED_INT&&(ie=s.RGBA32UI),V===s.BYTE&&(ie=s.RGBA8I),V===s.SHORT&&(ie=s.RGBA16I),V===s.INT&&(ie=s.RGBA32I)),v===s.RGB&&(V===s.UNSIGNED_SHORT&&ye&&(ie=ye.RGB16_EXT),V===s.SHORT&&ye&&(ie=ye.RGB16_SNORM_EXT),V===s.UNSIGNED_INT_5_9_9_9_REV&&(ie=s.RGB9_E5),V===s.UNSIGNED_INT_10F_11F_11F_REV&&(ie=s.R11F_G11F_B10F)),v===s.RGBA){let ae=me?Sa:dt.getTransfer(se);V===s.FLOAT&&(ie=s.RGBA32F),V===s.HALF_FLOAT&&(ie=s.RGBA16F),V===s.UNSIGNED_BYTE&&(ie=ae===bt?s.SRGB8_ALPHA8:s.RGBA8),V===s.UNSIGNED_SHORT&&ye&&(ie=ye.RGBA16_EXT),V===s.SHORT&&ye&&(ie=ye.RGBA16_SNORM_EXT),V===s.UNSIGNED_SHORT_4_4_4_4&&(ie=s.RGBA4),V===s.UNSIGNED_SHORT_5_5_5_1&&(ie=s.RGB5_A1)}return(ie===s.R16F||ie===s.R32F||ie===s.RG16F||ie===s.RG32F||ie===s.RGBA16F||ie===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function x(E,v){let V;return E?v===null||v===Hn||v===as?V=s.DEPTH24_STENCIL8:v===mn?V=s.DEPTH32F_STENCIL8:v===Zs&&(V=s.DEPTH24_STENCIL8,Ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Hn||v===as?V=s.DEPTH_COMPONENT24:v===mn?V=s.DEPTH_COMPONENT32F:v===Zs&&(V=s.DEPTH_COMPONENT16),V}function S(E,v){return T(E)===!0||E.isFramebufferTexture&&E.minFilter!==Ut&&E.minFilter!==fn?Math.log2(Math.max(v.width,v.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?v.mipmaps.length:1}function U(E){let v=new WeakRef(E);n.get(E).__ref=v,p.add(v),_.register(E,v,v)}function R(E){let v=n.get(E).__ref;v!==void 0&&(p.delete(v),_.unregister(v))}function z(E){B(E.target)}function W(E){X(E.target)}function B(E){E.removeEventListener("dispose",z),R(E),j(E),E.isVideoTexture&&u.delete(E),E.isHTMLTexture&&h.delete(E)}function X(E){E.removeEventListener("dispose",W),R(E),re(E)}function Z(){for(let E of p){let v=E.deref();v!==void 0&&(v.isRenderTarget===!0?X(v):B(v))}p.clear(),h.clear()}function j(E){let v=n.get(E);if(v.__webglInit===void 0)return;let V=E.source,ce=f.get(V);if(ce){let se=ce[v.__cacheKey];se.usedTimes--,se.usedTimes===0&&H(E),Object.keys(ce).length===0&&f.delete(V)}n.remove(E)}function H(E){let v=n.get(E);s.deleteTexture(v.__webglTexture);let V=E.source,ce=f.get(V);delete ce[v.__cacheKey],r.memory.textures--}function re(E){let v=n.get(E);v.__depthDisposeCallback&&v.__depthDisposeCallback();let V=E.depthTexture;if(V&&V.renderTarget===E&&B(V),E.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(v.__webglFramebuffer[se]))for(let me=0;me<v.__webglFramebuffer[se].length;me++)s.deleteFramebuffer(v.__webglFramebuffer[se][me]);else s.deleteFramebuffer(v.__webglFramebuffer[se]);v.__webglDepthbuffer&&s.deleteRenderbuffer(v.__webglDepthbuffer[se])}else{if(Array.isArray(v.__webglFramebuffer))for(let se=0;se<v.__webglFramebuffer.length;se++)s.deleteFramebuffer(v.__webglFramebuffer[se]);else s.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&s.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&s.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let se=0;se<v.__webglColorRenderbuffer.length;se++)v.__webglColorRenderbuffer[se]&&s.deleteRenderbuffer(v.__webglColorRenderbuffer[se]);v.__webglDepthRenderbuffer&&s.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let ce=E.textures;for(let se=0,me=ce.length;se<me;se++){let ye=n.get(ce[se]);ye.__webglTexture&&(s.deleteTexture(ye.__webglTexture),r.memory.textures--),n.remove(ce[se])}n.remove(E)}let J=0;function le(){J=0}function _e(){return J}function Pe(E){J=E}function De(){let E=J;return E>=i.maxTextures&&Ze("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+i.maxTextures),J+=1,E}function ee(E){let v=[];return v.push(E.wrapS),v.push(E.wrapT),v.push(E.wrapR||0),v.push(E.magFilter),v.push(E.minFilter),v.push(E.anisotropy),v.push(E.internalFormat),v.push(E.format),v.push(E.type),v.push(E.generateMipmaps),v.push(E.mipmapsAutoUpdate),v.push(E.premultiplyAlpha),v.push(E.flipY),v.push(E.unpackAlignment),v.push(E.colorSpace),v.join()}function Ee(E,v){let V=n.get(E);if(E.isVideoTexture&&k(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&V.__version!==E.version){let ce=E.image;if(ce===null)Ze("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)Ze("WebGLRenderer: Texture marked for update but image is incomplete");else{pe(V,E,v);return}}else E.isExternalTexture&&(V.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,V.__webglTexture,s.TEXTURE0+v)}function Ne(E,v){let V=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&V.__version!==E.version){pe(V,E,v);return}else E.isExternalTexture&&(V.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,V.__webglTexture,s.TEXTURE0+v)}function Xe(E,v){let V=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&V.__version!==E.version){pe(V,E,v);return}t.bindTexture(s.TEXTURE_3D,V.__webglTexture,s.TEXTURE0+v)}function ve(E,v){let V=n.get(E);if(E.version>0&&V.__version!==E.version){Ie(V,E,v);return}t.bindTexture(s.TEXTURE_CUBE_MAP,V.__webglTexture,s.TEXTURE0+v)}let Ge={[yo]:s.REPEAT,[Zn]:s.CLAMP_TO_EDGE,[Mo]:s.MIRRORED_REPEAT},_t={[Ut]:s.NEAREST,[Qo]:s.NEAREST_MIPMAP_NEAREST,[Sh]:s.NEAREST_MIPMAP_LINEAR,[fn]:s.LINEAR,[Gd]:s.LINEAR_MIPMAP_NEAREST,[ss]:s.LINEAR_MIPMAP_LINEAR},ze={[Yd]:s.NEVER,[Lh]:s.ALWAYS,[$d]:s.LESS,[Ph]:s.LEQUAL,[Zd]:s.EQUAL,[Ih]:s.GEQUAL,[jd]:s.GREATER,[Jd]:s.NOTEQUAL};function tt(E,v){let V=v.magFilter,ce=v.minFilter;if(v.type===mn&&v.format!==Jn&&v.format!==ai&&e.has("OES_texture_float_linear")===!1&&((V!==Ut||ce!==Ut&&ce!==Qo)&&jn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=Ut,ce=ce!==Ut&&ce!==fn&&v.mipmaps.length>0?Qo:Ut),s.texParameteri(E,s.TEXTURE_WRAP_S,Ge[v.wrapS]),s.texParameteri(E,s.TEXTURE_WRAP_T,Ge[v.wrapT]),(E===s.TEXTURE_3D||E===s.TEXTURE_2D_ARRAY)&&s.texParameteri(E,s.TEXTURE_WRAP_R,Ge[v.wrapR]),s.texParameteri(E,s.TEXTURE_MAG_FILTER,_t[V]),s.texParameteri(E,s.TEXTURE_MIN_FILTER,_t[ce]),v.compareFunction&&(s.texParameteri(E,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(E,s.TEXTURE_COMPARE_FUNC,ze[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Ut||v.minFilter!==Sh&&v.minFilter!==ss||v.type===mn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let se=e.get("EXT_texture_filter_anisotropic");s.texParameterf(E,se.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,i.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function rt(E,v){let V=!1;E.__webglInit===void 0&&(E.__webglInit=!0,v.addEventListener("dispose",z),U(v));let ce=v.source,se=f.get(ce);se===void 0&&(se={},f.set(ce,se));let me=ee(v);if(me!==E.__cacheKey){se[me]===void 0&&(se[me]={texture:s.createTexture(),usedTimes:0},r.memory.textures++,V=!0),se[me].usedTimes++;let ye=se[E.__cacheKey];ye!==void 0&&(se[E.__cacheKey].usedTimes--,ye.usedTimes===0&&H(v)),E.__cacheKey=me,E.__webglTexture=se[me].texture}return V}function oe(E,v,V){return Math.floor(Math.floor(E/V)/v)}function fe(E,v,V,ce){let me=E.updateRanges;if(me.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,v.width,v.height,V,ce,v.data);else{me.sort((Ue,L)=>Ue.start-L.start);let ye=0;for(let Ue=1;Ue<me.length;Ue++){let L=me[ye],ne=me[Ue],he=L.start+L.count,ge=oe(ne.start,v.width,4),Te=oe(L.start,v.width,4);ne.start<=he+1&&ge===Te&&oe(ne.start+ne.count-1,v.width,4)===ge?L.count=Math.max(L.count,ne.start+ne.count-L.start):(++ye,me[ye]=ne)}me.length=ye+1;let ie=t.getParameter(s.UNPACK_ROW_LENGTH),ae=t.getParameter(s.UNPACK_SKIP_PIXELS),Me=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,v.width);for(let Ue=0,L=me.length;Ue<L;Ue++){let ne=me[Ue],he=Math.floor(ne.start/4),ge=Math.ceil(ne.count/4),Te=he%v.width,we=Math.floor(he/v.width),Je=ge,ue=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,Te),t.pixelStorei(s.UNPACK_SKIP_ROWS,we),t.texSubImage2D(s.TEXTURE_2D,0,Te,we,Je,ue,V,ce,v.data)}E.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,ie),t.pixelStorei(s.UNPACK_SKIP_PIXELS,ae),t.pixelStorei(s.UNPACK_SKIP_ROWS,Me)}}function pe(E,v,V){let ce=s.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(ce=s.TEXTURE_2D_ARRAY),v.isData3DTexture&&(ce=s.TEXTURE_3D);let se=rt(E,v),me=v.source;t.bindTexture(ce,E.__webglTexture,s.TEXTURE0+V);let ye=n.get(me);if(me.version!==ye.__version||se===!0){if(t.activeTexture(s.TEXTURE0+V),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let ue=dt.getPrimaries(dt.workingColorSpace),nt=v.colorSpace===Mi?null:dt.getPrimaries(v.colorSpace),He=v.colorSpace===Mi||ue===nt?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,He)}t.pixelStorei(s.UNPACK_ALIGNMENT,v.unpackAlignment);let ae=y(v.image,!1,i.maxTextureSize);ae=G(v,ae);let Me=a.convert(v.format,v.colorSpace),Ue=a.convert(v.type),L=w(v.internalFormat,Me,Ue,v.normalized,v.colorSpace,v.isVideoTexture);tt(ce,v);let ne,he=v.mipmaps,ge=v.isVideoTexture!==!0,Te=ye.__version===void 0||se===!0,we=me.dataReady,Je=S(v,ae);if(v.isDepthTexture)L=x(v.format===ai,v.type),Te&&(ge?t.texStorage2D(s.TEXTURE_2D,1,L,ae.width,ae.height):t.texImage2D(s.TEXTURE_2D,0,L,ae.width,ae.height,0,Me,Ue,null));else if(v.isDataTexture)if(he.length>0){ge&&Te&&t.texStorage2D(s.TEXTURE_2D,Je,L,he[0].width,he[0].height);for(let ue=0,nt=he.length;ue<nt;ue++)ne=he[ue],ge?we&&t.texSubImage2D(s.TEXTURE_2D,ue,0,0,ne.width,ne.height,Me,Ue,ne.data):t.texImage2D(s.TEXTURE_2D,ue,L,ne.width,ne.height,0,Me,Ue,ne.data);v.generateMipmaps=!1}else ge?(Te&&t.texStorage2D(s.TEXTURE_2D,Je,L,ae.width,ae.height),we&&fe(v,ae,Me,Ue)):t.texImage2D(s.TEXTURE_2D,0,L,ae.width,ae.height,0,Me,Ue,ae.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){ge&&Te&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Je,L,he[0].width,he[0].height,ae.depth);for(let ue=0,nt=he.length;ue<nt;ue++)if(ne=he[ue],v.format!==Gn)if(Me!==null)if(ge){if(we)if(v.layerUpdates.size>0){let He=zh(ne.width,ne.height,v.format,v.type);for(let Ae of v.layerUpdates){let st=ne.data.subarray(Ae*He/ne.data.BYTES_PER_ELEMENT,(Ae+1)*He/ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ue,0,0,Ae,ne.width,ne.height,1,Me,st)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ue,0,0,0,ne.width,ne.height,ae.depth,Me,ne.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ue,L,ne.width,ne.height,ae.depth,0,ne.data,0,0);else Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ge?we&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ue,0,0,0,ne.width,ne.height,ae.depth,Me,Ue,ne.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ue,L,ne.width,ne.height,ae.depth,0,Me,Ue,ne.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{ge&&Te&&t.texStorage2D(s.TEXTURE_2D,Je,L,he[0].width,he[0].height);for(let ue=0,nt=he.length;ue<nt;ue++)ne=he[ue],v.format!==Gn?Me!==null?ge?we&&t.compressedTexSubImage2D(s.TEXTURE_2D,ue,0,0,ne.width,ne.height,Me,ne.data):t.compressedTexImage2D(s.TEXTURE_2D,ue,L,ne.width,ne.height,0,ne.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ge?we&&t.texSubImage2D(s.TEXTURE_2D,ue,0,0,ne.width,ne.height,Me,Ue,ne.data):t.texImage2D(s.TEXTURE_2D,ue,L,ne.width,ne.height,0,Me,Ue,ne.data)}else if(v.isDataArrayTexture)if(ge){if(Te&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Je,L,ae.width,ae.height,ae.depth),we)if(v.layerUpdates.size>0){let ue=zh(ae.width,ae.height,v.format,v.type);for(let nt of v.layerUpdates){let He=ae.data.subarray(nt*ue/ae.data.BYTES_PER_ELEMENT,(nt+1)*ue/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,nt,ae.width,ae.height,1,Me,Ue,He)}v.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,Me,Ue,ae.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,L,ae.width,ae.height,ae.depth,0,Me,Ue,ae.data);else if(v.isData3DTexture)ge?(Te&&t.texStorage3D(s.TEXTURE_3D,Je,L,ae.width,ae.height,ae.depth),we&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,Me,Ue,ae.data)):t.texImage3D(s.TEXTURE_3D,0,L,ae.width,ae.height,ae.depth,0,Me,Ue,ae.data);else if(v.isFramebufferTexture){if(Te)if(ge)t.texStorage2D(s.TEXTURE_2D,Je,L,ae.width,ae.height);else{let ue=ae.width,nt=ae.height;for(let He=0;He<Je;He++)t.texImage2D(s.TEXTURE_2D,He,L,ue,nt,0,Me,Ue,null),ue>>=1,nt>>=1}}else if(v.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let ue=s.canvas;if(ue.getAttribute("content")!=="drawable"&&ue.setAttribute("content","drawable"),ae.hasAttribute("drawable")||ae.setAttribute("drawable",""),ae.parentNode!==ue){ue.appendChild(ae),h.add(v),ue.onpaint=st=>{let Vt=st.changedElements;for(let In of h)Vt.includes(In.image)&&(In.needsUpdate=!0)},ue.requestPaint();return}let nt;try{nt=ue.getElementImageDefaultSize(ae)}catch(st){if(st.name!=="InvalidStateError")throw st;ue.requestPaint();return}let He=Math.ceil(nt.width),Ae=Math.ceil(nt.height);if(He===0||Ae===0)return;(Te||E.__width!==He||E.__height!==Ae)&&(t.texImage2D(s.TEXTURE_2D,0,s.RGBA8,He,Ae,0,s.RGBA,s.UNSIGNED_BYTE,null),E.__width=He,E.__height=Ae),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,ae,{width:He,height:Ae}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(he.length>0){if(ge&&Te){let ue=te(he[0]);t.texStorage2D(s.TEXTURE_2D,Je,L,ue.width,ue.height)}for(let ue=0,nt=he.length;ue<nt;ue++)ne=he[ue],ge?we&&t.texSubImage2D(s.TEXTURE_2D,ue,0,0,Me,Ue,ne):t.texImage2D(s.TEXTURE_2D,ue,L,Me,Ue,ne);v.generateMipmaps=!1}else if(ge){if(Te){let ue=te(ae);t.texStorage2D(s.TEXTURE_2D,Je,L,ue.width,ue.height)}we&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Me,Ue,ae)}else t.texImage2D(s.TEXTURE_2D,0,L,Me,Ue,ae);T(v)&&v.mipmapsAutoUpdate===!0&&M(ce),ye.__version=me.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function Ie(E,v,V){if(v.image.length!==6)return;let ce=rt(E,v),se=v.source;t.bindTexture(s.TEXTURE_CUBE_MAP,E.__webglTexture,s.TEXTURE0+V);let me=n.get(se);if(se.version!==me.__version||ce===!0){t.activeTexture(s.TEXTURE0+V);let ye=dt.getPrimaries(dt.workingColorSpace),ie=v.colorSpace===Mi?null:dt.getPrimaries(v.colorSpace),ae=v.colorSpace===Mi||ye===ie?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let Me=v.isCompressedTexture||v.image[0].isCompressedTexture,Ue=v.image[0]&&v.image[0].isDataTexture,L=[];for(let Ae=0;Ae<6;Ae++)!Me&&!Ue?L[Ae]=y(v.image[Ae],!0,i.maxCubemapSize):L[Ae]=Ue?v.image[Ae].image:v.image[Ae],L[Ae]=G(v,L[Ae]);let ne=L[0],he=a.convert(v.format,v.colorSpace),ge=a.convert(v.type),Te=w(v.internalFormat,he,ge,v.normalized,v.colorSpace),we=v.isVideoTexture!==!0,Je=me.__version===void 0||ce===!0,ue=se.dataReady,nt=S(v,ne);tt(s.TEXTURE_CUBE_MAP,v);let He;if(v.isDepthTexture){if(Te=x(v.format===ai,v.type),Je)if(we)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,Te,ne.width,ne.height);else for(let Ae=0;Ae<6;Ae++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Te,ne.width,ne.height,0,he,ge,null)}else if(Me){we&&Je&&t.texStorage2D(s.TEXTURE_CUBE_MAP,nt,Te,ne.width,ne.height);for(let Ae=0;Ae<6;Ae++){He=L[Ae].mipmaps;for(let st=0;st<He.length;st++){let Vt=He[st];v.format!==Gn?he!==null?we?ue&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,st,0,0,Vt.width,Vt.height,he,Vt.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,st,Te,Vt.width,Vt.height,0,Vt.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):we?ue&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,st,0,0,Vt.width,Vt.height,he,ge,Vt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,st,Te,Vt.width,Vt.height,0,he,ge,Vt.data)}}}else{if(He=v.mipmaps,we&&Je){He.length>0&&nt++;let Ae=te(L[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,nt,Te,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(Ue){we?ue&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,L[Ae].width,L[Ae].height,he,ge,L[Ae].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Te,L[Ae].width,L[Ae].height,0,he,ge,L[Ae].data);for(let st=0;st<He.length;st++){let In=He[st].image[Ae].image;we?ue&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,st+1,0,0,In.width,In.height,he,ge,In.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,st+1,Te,In.width,In.height,0,he,ge,In.data)}}else{we?ue&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,he,ge,L[Ae]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Te,he,ge,L[Ae]);for(let st=0;st<He.length;st++){let Vt=He[st];we?ue&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,st+1,0,0,he,ge,Vt.image[Ae]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,st+1,Te,he,ge,Vt.image[Ae])}}}T(v)&&v.mipmapsAutoUpdate===!0&&M(s.TEXTURE_CUBE_MAP),me.__version=se.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function xe(E,v,V,ce,se,me){let ye=a.convert(V.format,V.colorSpace),ie=a.convert(V.type),ae=w(V.internalFormat,ye,ie,V.normalized,V.colorSpace),Me=n.get(v),Ue=n.get(V);if(Ue.__renderTarget=v,!Me.__hasExternalTextures){let L=Math.max(1,v.width>>me),ne=Math.max(1,v.height>>me);se===s.TEXTURE_3D||se===s.TEXTURE_2D_ARRAY?t.texImage3D(se,me,ae,L,ne,v.depth,0,ye,ie,null):t.texImage2D(se,me,ae,L,ne,0,ye,ie,null)}t.bindFramebuffer(s.FRAMEBUFFER,E),C(v)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ce,se,Ue.__webglTexture,0,D(v)):(se===s.TEXTURE_2D||se>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ce,se,Ue.__webglTexture,me),t.bindFramebuffer(s.FRAMEBUFFER,null)}function je(E,v,V){if(s.bindRenderbuffer(s.RENDERBUFFER,E),v.depthBuffer){let ce=v.depthTexture,se=ce&&ce.isDepthTexture?ce.type:null,me=x(v.stencilBuffer,se),ye=v.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;C(v)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,D(v),me,v.width,v.height):V?s.renderbufferStorageMultisample(s.RENDERBUFFER,D(v),me,v.width,v.height):s.renderbufferStorage(s.RENDERBUFFER,me,v.width,v.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ye,s.RENDERBUFFER,E)}else{let ce=v.textures;for(let se=0;se<ce.length;se++){let me=ce[se],ye=a.convert(me.format,me.colorSpace),ie=a.convert(me.type),ae=w(me.internalFormat,ye,ie,me.normalized,me.colorSpace);C(v)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,D(v),ae,v.width,v.height):V?s.renderbufferStorageMultisample(s.RENDERBUFFER,D(v),ae,v.width,v.height):s.renderbufferStorage(s.RENDERBUFFER,ae,v.width,v.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Be(E,v,V){let ce=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,E),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let se=n.get(v.depthTexture);se.__renderTarget=v;let me=ce?v.depthTexture.image[0]:v.depthTexture.image;(!se.__webglTexture||me.width!==v.width||me.height!==v.height)&&(me.width=v.width,me.height=v.height,v.depthTexture.needsUpdate=!0),ce?ve(v.depthTexture,0):Ee(v.depthTexture,0);let ye=se.__webglTexture,ie=D(v),ae=ce?s.TEXTURE_CUBE_MAP_POSITIVE_X+V:s.TEXTURE_2D,Me=v.depthTexture.format===ai?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(v.depthTexture.format===Jn)C(v)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Me,ae,ye,0,ie):s.framebufferTexture2D(s.FRAMEBUFFER,Me,ae,ye,0);else if(v.depthTexture.format===ai)C(v)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Me,ae,ye,0,ie):s.framebufferTexture2D(s.FRAMEBUFFER,Me,ae,ye,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function it(E){let v=n.get(E),V=E.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==E.depthTexture){let ce=E.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),ce){let se=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,ce.removeEventListener("dispose",se)};ce.addEventListener("dispose",se),v.__depthDisposeCallback=se}v.__boundDepthTexture=ce}if(E.depthTexture&&!v.__autoAllocateDepthBuffer)if(V)for(let ce=0;ce<6;ce++)Be(v.__webglFramebuffer[ce],E,ce);else E.texture.mipmaps.length>0?Be(v.__webglFramebuffer[0],E,0):Be(v.__webglFramebuffer,E,0);else if(V){v.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer[ce]),v.__webglDepthbuffer[ce]===void 0)v.__webglDepthbuffer[ce]=s.createRenderbuffer(),je(v.__webglDepthbuffer[ce],E,!1);else{let se=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,me=v.__webglDepthbuffer[ce];s.bindRenderbuffer(s.RENDERBUFFER,me),s.framebufferRenderbuffer(s.FRAMEBUFFER,se,s.RENDERBUFFER,me)}}else if(E.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=s.createRenderbuffer(),je(v.__webglDepthbuffer,E,!1);else{let se=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,me=v.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,me),s.framebufferRenderbuffer(s.FRAMEBUFFER,se,s.RENDERBUFFER,me)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function ot(E,v,V){let ce=n.get(E);v!==void 0&&xe(ce.__webglFramebuffer,E,E.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),V!==void 0&&it(E)}function pt(E){let v=E.texture,V=n.get(E),ce=n.get(v);E.addEventListener("dispose",W),U(E);let se=E.textures,me=E.isWebGLCubeRenderTarget===!0,ye=se.length>1;if(ye||(ce.__webglTexture===void 0&&(ce.__webglTexture=s.createTexture()),ce.__version=v.version,r.memory.textures++),me){V.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(v.mipmaps.length>0){V.__webglFramebuffer[ie]=[];for(let ae=0;ae<v.mipmaps.length;ae++)V.__webglFramebuffer[ie][ae]=s.createFramebuffer()}else V.__webglFramebuffer[ie]=s.createFramebuffer()}else{if(v.mipmaps.length>0){V.__webglFramebuffer=[];for(let ie=0;ie<v.mipmaps.length;ie++)V.__webglFramebuffer[ie]=s.createFramebuffer()}else V.__webglFramebuffer=s.createFramebuffer();if(ye)for(let ie=0,ae=se.length;ie<ae;ie++){let Me=n.get(se[ie]);Me.__webglTexture===void 0&&(Me.__webglTexture=s.createTexture(),r.memory.textures++)}if(E.samples>0&&C(E)===!1){V.__webglMultisampledFramebuffer=s.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ie=0;ie<se.length;ie++){let ae=se[ie];V.__webglColorRenderbuffer[ie]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,V.__webglColorRenderbuffer[ie]);let Me=a.convert(ae.format,ae.colorSpace),Ue=a.convert(ae.type),L=w(ae.internalFormat,Me,Ue,ae.normalized,ae.colorSpace,E.isXRRenderTarget===!0),ne=D(E);s.renderbufferStorageMultisample(s.RENDERBUFFER,ne,L,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ie,s.RENDERBUFFER,V.__webglColorRenderbuffer[ie])}s.bindRenderbuffer(s.RENDERBUFFER,null),E.depthBuffer&&(V.__webglDepthRenderbuffer=s.createRenderbuffer(),je(V.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(me){t.bindTexture(s.TEXTURE_CUBE_MAP,ce.__webglTexture),tt(s.TEXTURE_CUBE_MAP,v);for(let ie=0;ie<6;ie++)if(v.mipmaps.length>0)for(let ae=0;ae<v.mipmaps.length;ae++)xe(V.__webglFramebuffer[ie][ae],E,v,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ae);else xe(V.__webglFramebuffer[ie],E,v,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);T(v)?M(s.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(ye){for(let ie=0,ae=se.length;ie<ae;ie++){let Me=se[ie],Ue=n.get(Me),L=s.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(L=E.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(L,Ue.__webglTexture),tt(L,Me),xe(V.__webglFramebuffer,E,Me,s.COLOR_ATTACHMENT0+ie,L,0),T(Me)&&M(L)}t.unbindTexture()}else{let ie=s.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ie=E.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ie,ce.__webglTexture),tt(ie,v),v.mipmaps.length>0)for(let ae=0;ae<v.mipmaps.length;ae++)xe(V.__webglFramebuffer[ae],E,v,s.COLOR_ATTACHMENT0,ie,ae);else xe(V.__webglFramebuffer,E,v,s.COLOR_ATTACHMENT0,ie,0);T(v)?M(ie):v.mipmaps.length>0&&s.texParameteri(ie,s.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}E.depthBuffer&&it(E)}function F(E){let v=E.textures;for(let V=0,ce=v.length;V<ce;V++){let se=v[V];if(T(se)&&se.mipmapsAutoUpdate===!0){let me=A(E),ye=n.get(se).__webglTexture;t.bindTexture(me,ye),M(me),t.unbindTexture()}}}let vt=[];function P(E){if(E.samples>0){if(C(E)===!1){let v=E.textures,V=E.width,ce=E.height,se=s.COLOR_BUFFER_BIT,me=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ye=n.get(E),ie=v.length>1;if(ie)for(let Me=0;Me<v.length;Me++)t.bindFramebuffer(s.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Me,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,ye.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Me,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ye.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let Me=0;Me<v.length;Me++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(se|=s.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(se|=s.STENCIL_BUFFER_BIT)),ie){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ye.__webglColorRenderbuffer[Me]);let Ue=n.get(v[Me]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ue,0)}s.blitFramebuffer(0,0,V,ce,0,0,V,ce,se,s.NEAREST),o===!0&&(vt.length=0,vt.push(s.COLOR_ATTACHMENT0+Me),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&vt.push(me),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,vt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ie)for(let Me=0;Me<v.length;Me++){t.bindFramebuffer(s.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Me,s.RENDERBUFFER,ye.__webglColorRenderbuffer[Me]);let Ue=n.get(v[Me]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,ye.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Me,s.TEXTURE_2D,Ue,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&o){let v=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[v])}}}function D(E){return Math.min(i.maxSamples,E.samples)}function C(E){let v=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function k(E){let v=r.render.frame;u.get(E)!==v&&(u.set(E,v),E.update())}function G(E,v){let V=E.colorSpace,ce=E.format,se=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||V!==ba&&V!==Mi&&(dt.getTransfer(V)===bt?(ce!==Gn||se!==vn)&&Ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$e("WebGLTextures: Unsupported texture color space:",V)),v}function te(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=De,this.resetTextureUnits=le,this.getTextureUnits=_e,this.setTextureUnits=Pe,this.setTexture2D=Ee,this.setTexture2DArray=Ne,this.setTexture3D=Xe,this.setTextureCube=ve,this.rebindTextures=ot,this.setupRenderTarget=pt,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=P,this.setupDepthRenderbuffer=it,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=C,this.dispose=Z}function R_(s,e){function t(n,i=Mi){let a,r=dt.getTransfer(i);if(n===vn)return s.UNSIGNED_BYTE;if(n===tl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===nl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===wh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Ah)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Eh)return s.BYTE;if(n===Th)return s.SHORT;if(n===Zs)return s.UNSIGNED_SHORT;if(n===el)return s.INT;if(n===Hn)return s.UNSIGNED_INT;if(n===mn)return s.FLOAT;if(n===Vn)return s.HALF_FLOAT;if(n===Ch)return s.ALPHA;if(n===Rh)return s.RGB;if(n===Gn)return s.RGBA;if(n===Jn)return s.DEPTH_COMPONENT;if(n===ai)return s.DEPTH_STENCIL;if(n===il)return s.RED;if(n===sl)return s.RED_INTEGER;if(n===Ui)return s.RG;if(n===al)return s.RG_INTEGER;if(n===rl)return s.RGBA_INTEGER;if(n===or||n===lr||n===cr||n===hr)if(r===bt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===or)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===lr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===cr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===hr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===or)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===lr)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===cr)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===hr)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ol||n===ll||n===cl||n===hl)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===ol)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ll)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===cl)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===hl)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ul||n===dl||n===fl||n===pl||n===ml||n===ur||n===gl)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(n===ul||n===dl)return r===bt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===fl)return r===bt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(n===pl)return a.COMPRESSED_R11_EAC;if(n===ml)return a.COMPRESSED_SIGNED_R11_EAC;if(n===ur)return a.COMPRESSED_RG11_EAC;if(n===gl)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===xl||n===_l||n===vl||n===yl||n===Ml||n===bl||n===Sl||n===El||n===Tl||n===wl||n===Al||n===Cl||n===Rl||n===Pl)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(n===xl)return r===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===_l)return r===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===vl)return r===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===yl)return r===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ml)return r===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===bl)return r===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Sl)return r===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===El)return r===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Tl)return r===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wl)return r===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Al)return r===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Cl)return r===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Rl)return r===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Pl)return r===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Il||n===Ll||n===Dl)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(n===Il)return r===bt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ll)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Dl)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Nl||n===Ul||n===dr||n===Fl)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(n===Nl)return a.COMPRESSED_RED_RGTC1_EXT;if(n===Ul)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===dr)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Fl)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===as?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var P_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,I_=`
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

}`,eu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ba(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ii({vertexShader:P_,fragmentShader:I_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ve(new kn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},tu=class extends Kn{constructor(e,t){super();let n=this,i=null,a=1,r=null,l="local-floor",o=1,c=null,u=null,h=null,d=null,f=null,p=null,_=typeof XRWebGLBinding<"u",m=new eu,g={},y=t.getContextAttributes(),T=null,M=null,A=[],w=[],x=new de,S=null,U=null,R=new zt;R.viewport=new Et;let z=new zt;z.viewport=new Et;let W=[R,z],B=new Zo,X=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let Ee=A[ee];return Ee===void 0&&(Ee=new Us,A[ee]=Ee),Ee.getTargetRaySpace()},this.getControllerGrip=function(ee){let Ee=A[ee];return Ee===void 0&&(Ee=new Us,A[ee]=Ee),Ee.getGripSpace()},this.getHand=function(ee){let Ee=A[ee];return Ee===void 0&&(Ee=new Us,A[ee]=Ee),Ee.getHandSpace()};function j(ee){let Ee=w.indexOf(ee.inputSource);if(Ee===-1)return;let Ne=A[Ee];Ne!==void 0&&(Ne.update(ee.inputSource,ee.frame,c||r),Ne.dispatchEvent({type:ee.type,data:ee.inputSource}))}function H(){i.removeEventListener("select",j),i.removeEventListener("selectstart",j),i.removeEventListener("selectend",j),i.removeEventListener("squeeze",j),i.removeEventListener("squeezestart",j),i.removeEventListener("squeezeend",j),i.removeEventListener("end",H),i.removeEventListener("inputsourceschange",re);for(let ee=0;ee<A.length;ee++){let Ee=w[ee];Ee!==null&&(w[ee]=null,A[ee].disconnect(Ee))}X=null,Z=null,m.reset();for(let ee in g)delete g[ee];if(e.setRenderTarget(T),f=null,d=null,h=null,i=null,M=null,De.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(x.width,x.height,!1),U!==null){let ee=U.camera;ee.fov=U.fov,ee.zoom=U.zoom,ee.updateProjectionMatrix(),U=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){a=ee,n.isPresenting===!0&&Ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){l=ee,n.isPresenting===!0&&Ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(ee){c=ee},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(i,t)),h},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(ee){if(i=ee,i!==null){if(T=e.getRenderTarget(),i.addEventListener("select",j),i.addEventListener("selectstart",j),i.addEventListener("selectend",j),i.addEventListener("squeeze",j),i.addEventListener("squeezestart",j),i.addEventListener("squeezeend",j),i.addEventListener("end",H),i.addEventListener("inputsourceschange",re),y.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ne=null,Xe=null,ve=null;y.depth&&(ve=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ne=y.stencil?ai:Jn,Xe=y.stencil?as:Hn);let Ge={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:a};h=this.getBinding(),d=h.createProjectionLayer(Ge),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new Sn(d.textureWidth,d.textureHeight,{format:Gn,type:vn,depthTexture:new gi(d.textureWidth,d.textureHeight,Xe,void 0,void 0,void 0,void 0,void 0,void 0,Ne),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Ne={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(i,t,Ne),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Sn(f.framebufferWidth,f.framebufferHeight,{format:Gn,type:vn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(o),c=null,r=await i.requestReferenceSpace(l),De.setContext(i),De.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function re(ee){for(let Ee=0;Ee<ee.removed.length;Ee++){let Ne=ee.removed[Ee],Xe=w.indexOf(Ne);Xe>=0&&(w[Xe]=null,A[Xe].disconnect(Ne))}for(let Ee=0;Ee<ee.added.length;Ee++){let Ne=ee.added[Ee],Xe=w.indexOf(Ne);if(Xe===-1){for(let Ge=0;Ge<A.length;Ge++)if(Ge>=w.length){w.push(Ne),Xe=Ge;break}else if(w[Ge]===null){w[Ge]=Ne,Xe=Ge;break}if(Xe===-1)break}let ve=A[Xe];ve&&ve.connect(Ne)}}function J(ee,Ee){Ee===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(Ee.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(i===null)return;let Ee=ee.near,Ne=ee.far;m.texture!==null&&(m.depthNear>0&&(Ee=m.depthNear),m.depthFar>0&&(Ne=m.depthFar)),B.near=z.near=R.near=Ee,B.far=z.far=R.far=Ne,(X!==B.near||Z!==B.far)&&(i.updateRenderState({depthNear:B.near,depthFar:B.far}),X=B.near,Z=B.far),B.layers.mask=ee.layers.mask|6,R.layers.mask=B.layers.mask&-5,z.layers.mask=B.layers.mask&-3;let Xe=ee.parent,ve=B.cameras;J(B,Xe);for(let Ge=0;Ge<ve.length;Ge++)J(ve[Ge],Xe);B.projectionMatrix.copy(R.projectionMatrix),B.projectionMatrixInverse.copy(R.projectionMatrixInverse),U===null&&ee.isPerspectiveCamera&&(U={camera:ee,fov:ee.fov,zoom:ee.zoom}),le(ee,B,Xe)};function le(ee,Ee,Ne){Ne===null?ee.matrix.copy(Ee.matrixWorld):(ee.matrix.copy(Ne.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(Ee.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(Ee.projectionMatrix),ee.projectionMatrixInverse.copy(Ee.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=wa*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(d===null&&f===null))return o},this.setFoveation=function(ee){o=ee,d!==null&&(d.fixedFoveation=ee),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ee)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(B)},this.getCameraTexture=function(ee){return g[ee]};let _e=null;function Pe(ee,Ee){if(u=Ee.getViewerPose(c||r),p=Ee,u!==null){let Ne=u.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let Xe=!1;Ne.length!==B.cameras.length&&(B.cameras.length=0,Xe=!0);for(let ze=0;ze<Ne.length;ze++){let tt=Ne[ze],rt=null;if(f!==null)rt=f.getViewport(tt);else{let fe=h.getViewSubImage(d,tt);rt=fe.viewport,ze===0&&(e.setRenderTargetTextures(M,fe.colorTexture,fe.depthStencilTexture),e.setRenderTarget(M))}let oe=W[ze];oe===void 0&&(oe=new zt,oe.layers.enable(ze),oe.viewport=new Et,W[ze]=oe),oe.matrix.fromArray(tt.transform.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.projectionMatrix.fromArray(tt.projectionMatrix),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert(),oe.viewport.set(rt.x,rt.y,rt.width,rt.height),ze===0&&(B.matrix.copy(oe.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Xe===!0&&B.cameras.push(oe)}let ve=i.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){h=n.getBinding();let ze=h.getDepthInformation(Ne[0]);ze&&ze.isValid&&ze.texture&&m.init(ze,i.renderState)}if(ve&&ve.includes("camera-access")&&_){e.state.unbindTexture(),h=n.getBinding();for(let ze=0;ze<Ne.length;ze++){let tt=Ne[ze].camera;if(tt){let rt=g[tt];rt||(rt=new Ba,g[tt]=rt);let oe=h.getCameraImage(tt);rt.sourceTexture=oe}}}}for(let Ne=0;Ne<A.length;Ne++){let Xe=w[Ne],ve=A[Ne];Xe!==null&&ve!==void 0&&ve.update(Xe,Ee,c||r)}_e&&_e(ee,Ee),Ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Ee}),p=null}let De=new Uf;De.setAnimationLoop(Pe),this.setAnimationLoop=function(ee){_e=ee},this.dispose=function(){}}},L_=new ht,Xf=new et;Xf.set(-1,0,0,0,1,0,0,0,1);function D_(s,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Fh(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,y,T,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?a(m,g):g.isMeshLambertMaterial?(a(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(a(m,g),h(m,g)):g.isMeshPhongMaterial?(a(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(a(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,M)):g.isMeshMatcapMaterial?(a(m,g),p(m,g)):g.isMeshDepthMaterial?a(m,g):g.isMeshDistanceMaterial?(a(m,g),_(m,g)):g.isMeshNormalMaterial?a(m,g):g.isLineBasicMaterial?(r(m,g),g.isLineDashedMaterial&&l(m,g)):g.isPointsMaterial?o(m,g,y,T):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function a(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Kt&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Kt&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=e.get(g),T=y.envMap,M=y.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(L_.makeRotationFromEuler(M)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Xf),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function r(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function l(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function o(m,g,y,T){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=T*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function h(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Kt&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let y=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function N_(s,e,t,n){let i={},a={};function r(y,T){let M=T.program;n.uniformBlockBinding(y,M,i[y.id])}function l(y,T){let M=i[y.id];M===void 0&&(p(y),M=o(y),i[y.id]=M,y.addEventListener("dispose",m));let A=T.program;n.updateUBOMapping(y,A);let w=e.render.frame;a[y.id]!==w&&(c(y),a[y.id]=w)}function o(y){let T=s.createBuffer(),M=y.__size,A=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,T),s.bufferData(s.UNIFORM_BUFFER,M,A),s.bindBuffer(s.UNIFORM_BUFFER,null),T}function c(y){let T=i[y.id],M=y.uniforms,A=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,T);for(let w=0,x=M.length;w<x;w++){let S=M[w];if(Array.isArray(S))for(let U=0,R=S.length;U<R;U++)u(S[U],w,U,A);else u(S,w,0,A)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(y,T,M,A){if(d(y,T,M,A)===!0){let w=y.__offset,x=y.value;if(Array.isArray(x)){let S=0;for(let U=0;U<x.length;U++){let R=x[U],z=_(R,!0);h(R,y.__data,S),S+=z.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,y.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,w,y.__data)}}function h(y,T,M){typeof y=="number"||typeof y=="boolean"?T[M]=y:y.isMatrix3?(T[M]=y.elements[0],T[M+1]=y.elements[1],T[M+2]=y.elements[2],T[M+3]=0,T[M+4]=y.elements[3],T[M+5]=y.elements[4],T[M+6]=y.elements[5],T[M+7]=0,T[M+8]=y.elements[6],T[M+9]=y.elements[7],T[M+10]=y.elements[8],T[M+11]=0):ArrayBuffer.isView(y)?T.set(y.subarray(0,T.length-M),M):y.toArray(T,M)}function d(y,T,M,A){let w=y.value,x=T+"_"+M;if(Array.isArray(w)){A[x]===void 0&&(A[x]=[]);let S=A[x],U=!1;for(let R=0;R<w.length;R++)f(w[R],S,R)===!0&&(U=!0);return U}return f(w,A,x)}function f(y,T,M){if(T[M]===void 0)return typeof y=="number"||typeof y=="boolean"?T[M]=y:ArrayBuffer.isView(y)?T[M]=y.slice():T[M]=y.clone(),!0;{let A=T[M];if(typeof y=="number"||typeof y=="boolean"){if(A!==y)return T[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(A.equals(y)===!1)return A.copy(y),!0}}return!1}function p(y){let T=y.uniforms,M=0,A=16;for(let x=0,S=T.length;x<S;x++){let U=Array.isArray(T[x])?T[x]:[T[x]];for(let R=0,z=U.length;R<z;R++){let W=U[R],B=Array.isArray(W.value)?W.value:[W.value],X=Array.isArray(T[x])||Array.isArray(W.value),Z=M;for(let H=0,re=B.length;H<re;H++){let J=B[H],le=_(J,X),_e=M%A,Pe=_e%le.boundary,De=_e+Pe;M+=Pe,De!==0&&A-De<le.storage&&(M+=A-De),H===0&&(Z=M),M+=le.storage}let j=W.type==="int"?Int32Array:W.type==="uint"?Uint32Array:Float32Array;W.__data=new j((M-Z)/Float32Array.BYTES_PER_ELEMENT),W.__offset=Z}}let w=M%A;return w>0&&(M+=A-w),y.__size=M,y.__cache={},this}function _(y,T){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?Ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):Ze("WebGLRenderer: Unsupported uniform value type.",y),T===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(y){let T=y.target;T.removeEventListener("dispose",m),s.deleteBuffer(i[T.id]),delete i[T.id],delete a[T.id]}function g(){for(let y in i)s.deleteBuffer(i[y]);i={},a={}}return{bind:r,update:l,dispose:g}}var U_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ri=null;function F_(){return ri===null&&(ri=new La(U_,16,16,Ui,Vn),ri.name="DFG_LUT",ri.minFilter=fn,ri.magFilter=fn,ri.wrapS=Zn,ri.wrapT=Zn,ri.generateMipmaps=!1,ri.needsUpdate=!0),ri}var Js=class{constructor(e={}){let{canvas:t=Kd(),context:n=null,depth:i=!0,stencil:a=!1,alpha:r=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=vn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=r;let _=f,m=new Set([rl,al,sl]),g=new Set([vn,Hn,Zs,as,tl,nl]),y=new Uint32Array(4),T=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,w=null,x=[],S=[],U=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,z=!1,W=null,B=null,X=null,Z=null;this._outputColorSpace=dn;let j=0,H=0,re=null,J=-1,le=null,_e=new Et,Pe=new Et,De=null,ee=new Le(0),Ee=0,Ne=t.width,Xe=t.height,ve=1,Ge=null,_t=null,ze=new Et(0,0,Ne,Xe),tt=new Et(0,0,Ne,Xe),rt=!1,oe=new Ci,fe=new wo,pe=!1,Ie=!1,xe=new ht,je=new N,Be=new Et,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ot=!1;function pt(){return re===null?ve:1}let F=n;function vt(b,O){return t.getContext(b,O)}let P,D,C,k,G,te,E,v,V,ce,se,me,ye,ie,ae,Me,Ue,L,ne,he,ge,Te,we;try{let b={alpha:!0,depth:i,stencil:a,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",nt,!1),t.addEventListener("webglcontextrestored",He,!1),t.addEventListener("webglcontextcreationerror",Ae,!1),F===null){let O="webgl2";if(F=vt(O,b),F===null)throw vt(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Je()}catch(b){throw t.removeEventListener("webglcontextlost",nt,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),$e("WebGLRenderer: "+b.message),b}function Je(){P=new Yx(F),P.init(),ge=new R_(F,P),D=new Fx(F,P,e,ge),C=new A_(F,P),D.reversedDepthBuffer&&d&&C.buffers.depth.setReversed(!0),B=F.createFramebuffer(),X=F.createFramebuffer(),Z=F.createFramebuffer(),k=new jx(F),G=new f_,te=new C_(F,P,C,G,D,ge,k),E=new qx(R),v=new Zm(F),Te=new Nx(F,v),V=new $x(F,v,k,Te),ce=new Kx(F,V,v,Te,k),L=new Jx(F,D,te),ae=new Ox(G),se=new d_(R,E,P,D,Te,ae),me=new D_(R,G),ye=new m_,ie=new M_(P),Ue=new Dx(R,E,C,ce,p,o),Me=new w_(R,ce,D),we=new N_(F,k,D,C),ne=new Ux(F,P,k),he=new Zx(F,P,k),k.programs=se.programs,R.capabilities=D,R.extensions=P,R.properties=G,R.renderLists=ye,R.shadowMap=Me,R.state=C,R.info=k}_!==vn&&(U=new e1(_,t.width,t.height,l,i,a));let ue=new tu(R,F);this.xr=ue,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let b=P.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=P.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(b){b===void 0||b===ve||(ve=b,this.setSize(Ne,Xe,!1))},this.getSize=function(b){return b.set(Ne,Xe)},this.setSize=function(b,O,K=!0){if(ue.isPresenting){Ze("WebGLRenderer: Can't change size while VR device is presenting.");return}Ne=b,Xe=O,t.width=Math.floor(b*ve),t.height=Math.floor(O*ve),K===!0&&(t.style.width=b+"px",t.style.height=O+"px"),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,b,O)},this.getDrawingBufferSize=function(b){return b.set(Ne*ve,Xe*ve).floor()},this.setDrawingBufferSize=function(b,O,K){Ne=b,Xe=O,ve=K,t.width=Math.floor(b*K),t.height=Math.floor(O*K),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,b,O)},this.setEffects=function(b){if(_===vn){$e("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let O=0;O<b.length;O++)if(b[O].isOutputPass===!0){Ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(_e)},this.getViewport=function(b){return b.copy(ze)},this.setViewport=function(b,O,K,q){b.isVector4?ze.set(b.x,b.y,b.z,b.w):ze.set(b,O,K,q),C.viewport(_e.copy(ze).multiplyScalar(pt()).round())},this.getScissor=function(b){return b.copy(tt)},this.setScissor=function(b,O,K,q){b.isVector4?tt.set(b.x,b.y,b.z,b.w):tt.set(b,O,K,q),C.scissor(Pe.copy(tt).multiplyScalar(pt()).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(b){C.setScissorTest(rt=b)},this.setOpaqueSort=function(b){Ge=b},this.setTransparentSort=function(b){_t=b},this.getClearColor=function(b){return b.copy(Ue.getClearColor())},this.setClearColor=function(){Ue.setClearColor(...arguments)},this.getClearAlpha=function(){return Ue.getClearAlpha()},this.setClearAlpha=function(){Ue.setClearAlpha(...arguments)},this.clear=function(b=!0,O=!0,K=!0){let q=0;if(b){let $=!1;if(re!==null){let be=re.texture.format;$=m.has(be)}if($){let be=re.texture.type,Fe=g.has(be),Se=Ue.getClearColor(),Re=Ue.getClearAlpha(),qe=Se.r,Qe=Se.g,ut=Se.b;Fe?(y[0]=qe,y[1]=Qe,y[2]=ut,y[3]=Re,F.clearBufferuiv(F.COLOR,0,y)):(T[0]=qe,T[1]=Qe,T[2]=ut,T[3]=Re,F.clearBufferiv(F.COLOR,0,T))}else q|=F.COLOR_BUFFER_BIT}O&&(q|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(q|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&F.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),W=b},this.dispose=function(){t.removeEventListener("webglcontextlost",nt,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),U!==null&&U.dispose(),Ue.dispose(),ye.dispose(),ie.dispose(),te.dispose(),G.dispose(),E.dispose(),ce.dispose(),V.dispose(),Te.dispose(),we.dispose(),se.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",yu),ue.removeEventListener("sessionend",Mu),Hi.stop()};function nt(b){b.preventDefault(),Ta("WebGLRenderer: Context Lost."),z=!0}function He(){Ta("WebGLRenderer: Context Restored."),z=!1;let b=k.autoReset,O=Me.enabled,K=Me.autoUpdate,q=Me.needsUpdate,$=Me.type;Je(),k.autoReset=b,Me.enabled=O,Me.autoUpdate=K,Me.needsUpdate=q,Me.type=$}function Ae(b){$e("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function st(b){let O=b.target;O.removeEventListener("dispose",st),Vt(O)}function Vt(b){In(b),G.remove(b)}function In(b){let O=G.get(b).programs;O!==void 0&&(O.forEach(function(K){se.releaseProgram(K)}),(b.isShaderMaterial||b.isNodeMaterial)&&se.releaseShaderCache(b))}this.renderBufferDirect=function(b,O,K,q,$,be){O===null&&(O=it);let Fe=$.isMesh&&$.matrixWorld.determinantAffine()<0,Se=Ip(b,O,K,q,$);C.setMaterial(q,Fe);let Re=K.index,qe=1;if(q.wireframe===!0){if(Re=V.getWireframeAttribute(K),Re===void 0)return;qe=2}let Qe=K.drawRange,ut=K.attributes.position,ke=Qe.start*qe,lt=(Qe.start+Qe.count)*qe;be!==null&&(ke=Math.max(ke,be.start*qe),lt=Math.min(lt,(be.start+be.count)*qe)),Re!==null?(ke=Math.max(ke,0),lt=Math.min(lt,Re.count)):ut!=null&&(ke=Math.max(ke,0),lt=Math.min(lt,ut.count));let Ot=lt-ke;if(Ot<0||Ot===1/0)return;Te.setup($,q,Se,K,Re);let At,St=ne;if(Re!==null&&(At=v.get(Re),St=he,St.setIndex(At)),$.isMesh)q.wireframe===!0?(C.setLineWidth(q.wireframeLinewidth*pt()),St.setMode(F.LINES)):St.setMode(F.TRIANGLES);else if($.isLine){let nn=q.linewidth;nn===void 0&&(nn=1),C.setLineWidth(nn*pt()),$.isLineSegments?St.setMode(F.LINES):$.isLineLoop?St.setMode(F.LINE_LOOP):St.setMode(F.LINE_STRIP)}else $.isPoints?St.setMode(F.POINTS):$.isSprite&&St.setMode(F.TRIANGLES);if($.isBatchedMesh)if(P.get("WEBGL_multi_draw"))St.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let nn=$._multiDrawStarts,Oe=$._multiDrawCounts,hn=$._multiDrawCount,yt=Re?v.get(Re).bytesPerElement:1,Vi=G.get(q).currentProgram.getUniforms();for(let sn=0;sn<hn;sn++)Vi.setValue(F,"_gl_DrawID",sn),St.render(nn[sn]/yt,Oe[sn])}else if($.isInstancedMesh)St.renderInstances(ke,Ot,$.count);else if(K.isInstancedBufferGeometry){let nn=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Oe=Math.min(K.instanceCount,nn);St.renderInstances(ke,Ot,Oe)}else St.render(ke,Ot)};function vu(b,O,K,q){W!==null&&b.isNodeMaterial&&W.setObject(q,b),pe===!0&&ae.setState(b,K,!1),b.transparent===!0&&b.side===_n&&b.forceSinglePass===!1?(b.side=Kt,b.needsUpdate=!0,oa(b,O,q),b.side=Di,b.needsUpdate=!0,oa(b,O,q),b.side=_n):oa(b,O,q)}this.compile=function(b,O,K=null){K===null&&(K=b),W!==null&&W.renderStart(b,O,K),w=ie.get(K),w.init(O),S.push(w),K.traverseVisible(function($){$.isLight&&$.layers.test(O.layers)&&(w.pushLight($),$.castShadow&&w.pushShadow($))}),b!==K&&b.traverseVisible(function($){$.isLight&&$.layers.test(O.layers)&&(w.pushLight($),$.castShadow&&w.pushShadow($))}),w.setupLights(),W!==null&&W.updateLights(w.state.lightsArray),Ie=this.localClippingEnabled,pe=ae.init(this.clippingPlanes,Ie),pe===!0&&ae.setGlobalState(this.clippingPlanes,O),W!==null&&Me.render(w.state.shadowsArray,K,O);let q=new Set;return b.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let be=$.material;if(be)if(Array.isArray(be))for(let Fe=0;Fe<be.length;Fe++){let Se=be[Fe];vu(Se,K,O,$),q.add(Se)}else vu(be,K,O,$),q.add(be)}),w=S.pop(),W!==null&&W.renderEnd(),q},this.compileAsync=function(b,O,K=null){let q=this.compile(b,O,K);return new Promise($=>{function be(){if(q.forEach(function(Fe){let Re=G.get(Fe).currentProgram;(Re===void 0||Re.isReady())&&q.delete(Fe)}),q.size===0){$(b);return}setTimeout(be,10)}P.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let xc=null;function Rp(b){xc&&xc(b)}function yu(){Hi.stop()}function Mu(){Hi.start()}let Hi=new Uf;Hi.setAnimationLoop(Rp),typeof self<"u"&&Hi.setContext(self),this.setAnimationLoop=function(b){xc=b,ue.setAnimationLoop(b),b===null?Hi.stop():Hi.start()},ue.addEventListener("sessionstart",yu),ue.addEventListener("sessionend",Mu),this.render=function(b,O){if(O!==void 0&&O.isCamera!==!0){$e("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;W!==null&&W.renderStart(b,O);let K=ue.enabled===!0&&ue.isPresenting===!0,q=U!==null&&(re===null||K)&&U.begin(R,re);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(O),O=ue.getCamera()),b.isScene===!0&&b.onBeforeRender(R,b,O,re),w=ie.get(b,S.length),w.init(O),w.state.textureUnits=te.getTextureUnits(),S.push(w),xe.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?fe.setFromArrayCamera(O):oe.setFromProjectionMatrix(xe,Cn,O.reversedDepth),Ie=this.localClippingEnabled,pe=ae.init(this.clippingPlanes,Ie),A=ye.get(b,x.length),A.init(),x.push(A),this.info.render.frame++,ue.enabled===!0&&ue.isPresenting===!0){let Fe=R.xr.getDepthSensingMesh();Fe!==null&&_c(Fe,O,-1/0,R.sortObjects)}_c(b,O,0,R.sortObjects),A.finish(),W!==null&&W.updateLights(w.state.lightsArray),R.sortObjects===!0&&A.sort(Ge,_t),ot=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,ot&&Ue.addToRenderList(A,b),this.info.autoReset===!0&&this.info.reset(),pe===!0&&ae.beginShadows();let $=w.state.shadowsArray;if(Me.render($,b,O),pe===!0&&ae.endShadows(),(q&&U.hasRenderPass())===!1){let Fe=A.opaque,Se=A.transmissive;if(w.setupLights(),O.isArrayCamera){let Re=O.cameras;if(Se.length>0)for(let qe=0,Qe=Re.length;qe<Qe;qe++){let ut=Re[qe];Su(Fe,Se,b,ut)}ot&&Ue.render(b);for(let qe=0,Qe=Re.length;qe<Qe;qe++){let ut=Re[qe];bu(A,b,ut,ut.viewport)}}else Se.length>0&&Su(Fe,Se,b,O),ot&&Ue.render(b),bu(A,b,O)}re!==null&&H===0&&(te.updateMultisampleRenderTarget(re),te.updateRenderTargetMipmap(re)),q&&U.end(R),b.isScene===!0&&b.onAfterRender(R,b,O),Te.resetDefaultState(),J=-1,le=null,S.pop(),S.length>0?(w=S[S.length-1],te.setTextureUnits(w.state.textureUnits),pe===!0&&ae.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,W!==null&&W.renderEnd()};function _c(b,O,K,q){if(b.visible===!1)return;if(b.layers.test(O.layers)){if(b.isGroup)K=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(O);else if(b.isLight)w.pushLight(b),b.castShadow&&w.pushShadow(b);else if(b.isSprite){let Fe=O.isArrayCamera?fe:oe;if(!b.frustumCulled||b.intersectsFrustum(Fe)){q&&Be.setFromMatrixPosition(b.matrixWorld).applyMatrix4(xe);let Se=ce.update(b),Re=b.material;Re.visible&&A.push(b,Se,Re,K,Be.z,null,O)}}else if(b.isMesh||b.isLine||b.isPoints){let Fe=O.isArrayCamera?fe:oe;if(!b.frustumCulled||b.intersectsFrustum(Fe)){let Se=ce.update(b),Re=b.material;if(q&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Be.copy(b.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),Be.copy(Se.boundingSphere.center)),Be.applyMatrix4(b.matrixWorld).applyMatrix4(xe)),Array.isArray(Re)){let qe=Se.groups;for(let Qe=0,ut=qe.length;Qe<ut;Qe++){let ke=qe[Qe],lt=Re[ke.materialIndex];lt&&lt.visible&&A.push(b,Se,lt,K,Be.z,ke,O)}}else Re.visible&&A.push(b,Se,Re,K,Be.z,null,O)}}}let be=b.children;for(let Fe=0,Se=be.length;Fe<Se;Fe++)_c(be[Fe],O,K,q)}function bu(b,O,K,q){let{opaque:$,transmissive:be,transparent:Fe}=b;w.setupLightsView(K),pe===!0&&ae.setGlobalState(R.clippingPlanes,K),q&&C.viewport(_e.copy(q)),$.length>0&&Sr($,O,K),be.length>0&&Sr(be,O,K),Fe.length>0&&Sr(Fe,O,K),C.buffers.depth.setTest(!0),C.buffers.depth.setMask(!0),C.buffers.color.setMask(!0),C.setPolygonOffset(!1)}function Su(b,O,K,q){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[q.id]===void 0){let ke=P.has("EXT_color_buffer_half_float")||P.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[q.id]=new Sn(1,1,{generateMipmaps:!0,type:ke?Vn:vn,minFilter:ss,samples:Math.max(4,D.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:dt.workingColorSpace})}let be=w.state.transmissionRenderTarget[q.id],Fe=q.viewport||_e;be.setSize(Fe.z*R.transmissionResolutionScale,Fe.w*R.transmissionResolutionScale);let Se=R.getRenderTarget(),Re=R.getActiveCubeFace(),qe=R.getActiveMipmapLevel();R.setRenderTarget(be),R.getClearColor(ee),Ee=R.getClearAlpha(),Ee<1&&R.setClearColor(16777215,.5),R.clear(),ot&&Ue.render(K);let Qe=R.toneMapping;R.toneMapping=si;let ut=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),w.setupLightsView(q),pe===!0&&ae.setGlobalState(R.clippingPlanes,q),Sr(b,K,q),te.updateMultisampleRenderTarget(be),te.updateRenderTargetMipmap(be),P.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let lt=0,Ot=O.length;lt<Ot;lt++){let At=O[lt],{object:St,geometry:nn,material:Oe,group:hn}=At;if(Oe.side===_n&&St.layers.test(q.layers)){let yt=Oe.side;Oe.side=Kt,Oe.needsUpdate=!0,Eu(St,K,q,nn,Oe,hn),Oe.side=yt,Oe.needsUpdate=!0,ke=!0}}ke===!0&&(te.updateMultisampleRenderTarget(be),te.updateRenderTargetMipmap(be))}R.setRenderTarget(Se,Re,qe),R.setClearColor(ee,Ee),ut!==void 0&&(q.viewport=ut),R.toneMapping=Qe}function Sr(b,O,K){let q=O.isScene===!0?O.overrideMaterial:null;for(let $=0,be=b.length;$<be;$++){let Fe=b[$],{object:Se,geometry:Re,group:qe}=Fe,Qe=Fe.material;Qe.allowOverride===!0&&q!==null&&(Qe=q),Se.layers.test(K.layers)&&Eu(Se,O,K,Re,Qe,qe)}}function Eu(b,O,K,q,$,be){W!==null&&$.isNodeMaterial&&W.setObject(b,$),b.onBeforeRender(R,O,K,q,$,be),b.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),$.onBeforeRender(R,O,K,q,b,be),$.transparent===!0&&$.side===_n&&$.forceSinglePass===!1?($.side=Kt,$.needsUpdate=!0,R.renderBufferDirect(K,O,q,$,b,be),$.side=Di,$.needsUpdate=!0,R.renderBufferDirect(K,O,q,$,b,be),$.side=_n):R.renderBufferDirect(K,O,q,$,b,be),b.onAfterRender(R,O,K,q,$,be)}function Tu(b){let O=0;for(let K of b)K.texture!==null&&O++;return O}function oa(b,O,K){O.isScene!==!0&&(O=it);let q=G.get(b),$=w.state.lights,be=w.state.shadowsArray,Fe=$.state.version,Se=se.getParameters(b,$.state,be,O,K,w.state.lightProbeGridArray),Re=se.getProgramCacheKey(Se),qe=q.programs;q.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?O.environment:null,q.fog=O.fog;let Qe=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;q.envMap=E.get(b.envMap||q.environment,Qe),q.envMapRotation=q.environment!==null&&b.envMap===null?O.environmentRotation:b.envMapRotation,qe===void 0&&(b.addEventListener("dispose",st),qe=new Map,q.programs=qe,q.programVariants=new Map);let ut=qe.get(Re);if(ut!==void 0){if(q.currentProgram===ut&&q.lightsStateVersion===Fe)return Au(b,Se),ut}else Se.uniforms=se.getUniforms(b),W!==null&&b.isNodeMaterial&&W.build(b,K,Se),b.onBeforeCompile(Se,R),ut=se.acquireProgram(Se,Re),qe.set(Re,ut),q.uniforms=Se.uniforms;let ke=q.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(ke.clippingPlanes=ae.uniform),Au(b,Se),q.needsLights=Dp(b),q.lightsStateVersion=Fe,q.needsLights&&(ke.ambientLightColor.value=$.state.ambient,ke.sunLights.value=$.state.sun,ke.sunLightShadows.value=$.state.sunShadow,ke.directionalLights.value=$.state.directional,ke.directionalLightShadows.value=$.state.directionalShadow,ke.spotLights.value=$.state.spot,ke.spotLightShadows.value=$.state.spotShadow,ke.rectAreaLights.value=$.state.rectArea,ke.ltc_1.value=$.state.rectAreaLTC1,ke.ltc_2.value=$.state.rectAreaLTC2,ke.pointLights.value=$.state.point,ke.pointLightShadows.value=$.state.pointShadow,ke.hemisphereLights.value=$.state.hemi,ke.sunShadowMatrix.value=$.state.sunShadowMatrix,ke.sunShadowCascade.value=$.state.sunShadowCascade,ke.directionalShadowMatrix.value=$.state.directionalShadowMatrix,ke.spotLightMatrix.value=$.state.spotLightMatrix,ke.spotLightMap.value=$.state.spotLightMap,ke.pointShadowMatrix.value=$.state.pointShadowMatrix),q.numLightProbeGrids=Tu(w.state.lightProbeGridArray),q.currentProgram=ut,q.uniformsList=null,ut}function Pp(b,O,K,q,$){let be=G.get(b),Fe=be.currentProgram.id+","+q+","+$,Se=be.programVariants.get(Fe);return Se===void 0?(Se=oa(b,O,K),be.programVariants.set(Fe,Se)):(be.currentProgram=Se,be.uniformsList=null,be.outputColorSpace=q,be.toneMapping=$),Se}function wu(b){if(b.uniformsList===null){let O=b.currentProgram.getUniforms();b.uniformsList=js.seqWithValue(O.seq,b.uniforms)}return b.uniformsList}function Au(b,O){let K=G.get(b);K.outputColorSpace=O.outputColorSpace,K.batching=O.batching,K.batchingColor=O.batchingColor,K.instancing=O.instancing,K.instancingColor=O.instancingColor,K.instancingMorph=O.instancingMorph,K.skinning=O.skinning,K.morphTargets=O.morphTargets,K.morphNormals=O.morphNormals,K.morphColors=O.morphColors,K.morphTargetsCount=O.morphTargetsCount,K.numClippingPlanes=O.numClippingPlanes,K.numIntersection=O.numClipIntersection,K.vertexAlphas=O.vertexAlphas,K.vertexTangents=O.vertexTangents,K.toneMapping=O.toneMapping}function Ip(b,O,K,q,$){O.isScene!==!0&&(O=it),te.resetTextureUnits();let be=O.fog,Fe=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?O.environment:null,Se=re===null?R.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:dt.workingColorSpace,Re=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,qe=E.get(q.envMap||Fe,Re),Qe=q.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,ut=!!K.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),ke=!!K.morphAttributes.position,lt=!!K.morphAttributes.normal,Ot=!!K.morphAttributes.color,At=si;q.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(At=R.toneMapping);let St=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,nn=St!==void 0?St.length:0,Oe=G.get(q),hn=w.state.lights;if(pe===!0&&(Ie===!0||b!==le)){let Pt=b===le&&q.id===J;ae.setState(q,b,Pt)}let yt=!1,Vi=!1;q.version===Oe.__version?Oe.needsLights&&Oe.lightsStateVersion!==hn.state.version||$.isBatchedMesh&&Oe.batching===!1||!$.isBatchedMesh&&Oe.batching===!0||$.isBatchedMesh&&Oe.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Oe.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Oe.instancing===!1||!$.isInstancedMesh&&Oe.instancing===!0||$.isSkinnedMesh&&Oe.skinning===!1||!$.isSkinnedMesh&&Oe.skinning===!0||$.isInstancedMesh&&Oe.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Oe.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Oe.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Oe.instancingMorph===!1&&$.morphTexture!==null||Oe.envMap!==qe||q.fog===!0&&Oe.fog!==be||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==ae.numPlanes||Oe.numIntersection!==ae.numIntersection)||Oe.vertexAlphas!==Qe||Oe.vertexTangents!==ut||Oe.morphTargets!==ke||Oe.morphNormals!==lt||Oe.morphColors!==Ot||Oe.morphTargetsCount!==nn||Oe.numLightProbeGrids!==Tu(w.state.lightProbeGridArray)?yt=!0:(Oe.outputColorSpace!==Se||Oe.toneMapping!==At)&&(Vi=!0):(yt=!0,Oe.__version=q.version);let sn=Oe.currentProgram;(yt===!0||Vi===!0)&&(sn=Vi===!0?Pp(q,O,$,Se,At):oa(q,O,$),W&&q.isNodeMaterial&&W.onUpdateProgram(q,sn,Oe));let Er=!1,Si=!1,Gi=!1,xt=sn.getUniforms(),$t=Oe.uniforms;if(C.useProgram(sn.program)&&(Er=!0,Si=!0,Gi=!0),q.id!==J&&(J=q.id,Si=!0),Er||le!==b){C.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),xt.setValue(F,"projectionMatrix",b.projectionMatrix),xt.setValue(F,"viewMatrix",b.matrixWorldInverse);let Wt=xt.map.cameraPosition;Wt!==void 0&&Wt.setValue(F,je.setFromMatrixPosition(b.matrixWorld)),D.logarithmicDepthBuffer&&xt.setValue(F,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&xt.setValue(F,"isOrthographic",b.isOrthographicCamera===!0),le!==b&&(le=b,Si=!0,Gi=!0)}if(Oe.needsLights&&(hn.state.sunShadowMap.length>0&&xt.setValue(F,"sunShadowMap",hn.state.sunShadowMap,te),hn.state.directionalShadowMap.length>0&&xt.setValue(F,"directionalShadowMap",hn.state.directionalShadowMap,te),hn.state.spotShadowMap.length>0&&xt.setValue(F,"spotShadowMap",hn.state.spotShadowMap,te),hn.state.pointShadowMap.length>0&&xt.setValue(F,"pointShadowMap",hn.state.pointShadowMap,te)),$.isSkinnedMesh){xt.setOptional(F,$,"bindMatrix"),xt.setOptional(F,$,"bindMatrixInverse");let Pt=$.skeleton;Pt&&(Pt.boneTexture===null&&Pt.computeBoneTexture(),xt.setValue(F,"boneTexture",Pt.boneTexture,te))}$.isBatchedMesh&&(xt.setOptional(F,$,"batchingTexture"),xt.setValue(F,"batchingTexture",$._matricesTexture,te),xt.setOptional(F,$,"batchingIdTexture"),xt.setValue(F,"batchingIdTexture",$._indirectTexture,te),xt.setOptional(F,$,"batchingColorTexture"),$._colorsTexture!==null&&xt.setValue(F,"batchingColorTexture",$._colorsTexture,te));let Ln=K.morphAttributes;if((Ln.position!==void 0||Ln.normal!==void 0||Ln.color!==void 0)&&L.update($,K,sn),(Si||Oe.receiveShadow!==$.receiveShadow)&&(Oe.receiveShadow=$.receiveShadow,xt.setValue(F,"receiveShadow",$.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&O.environment!==null&&($t.envMapIntensity.value=O.environmentIntensity),$t.dfgLUT!==void 0&&($t.dfgLUT.value=F_()),Si){if(xt.setValue(F,"toneMappingExposure",R.toneMappingExposure),Oe.needsLights&&Lp($t,Gi),be&&q.fog===!0&&me.refreshFogUniforms($t,be),me.refreshMaterialUniforms($t,q,ve,Xe,w.state.transmissionRenderTarget[b.id]),Oe.needsLights&&Oe.numLightProbeGrids>0){let Pt=M,Wt=0;for(let qn of w.state.lightProbeGridArray)qn.texture!==null&&(Pt.textures[Wt]=qn.texture,Pt.min[Wt]=qn.boundingBox.min,Pt.max[Wt]=qn.boundingBox.max,Pt.resolution[Wt]=qn.resolution,Pt.intensity[Wt]=qn.intensity,Wt++);for(let qn in Pt)Pt[qn].length=Wt;$t.probesSH.value=Pt.textures,$t.probesMin.value=Pt.min,$t.probesMax.value=Pt.max,$t.probesResolution.value=Pt.resolution,$t.probesIntensity.value=Pt.intensity}js.upload(F,wu(Oe),$t,te)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(js.upload(F,wu(Oe),$t,te),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&xt.setValue(F,"center",$.center),xt.setValue(F,"modelViewMatrix",$.modelViewMatrix),xt.setValue(F,"normalMatrix",$.normalMatrix),xt.setValue(F,"modelMatrix",$.matrixWorld),q.uniformsGroups!==void 0){let Pt=q.uniformsGroups;for(let Wt=0,qn=Pt.length;Wt<qn;Wt++){let Ru=Pt[Wt];we.update(Ru,sn),we.bind(Ru,sn)}}return sn}function Lp(b,O){b.ambientLightColor.needsUpdate=O,b.sunLights.needsUpdate=O,b.sunLightShadows.needsUpdate=O,b.directionalLights.needsUpdate=O,b.directionalLightShadows.needsUpdate=O,b.pointLights.needsUpdate=O,b.pointLightShadows.needsUpdate=O,b.spotLights.needsUpdate=O,b.spotLightShadows.needsUpdate=O,b.rectAreaLights.needsUpdate=O,b.hemisphereLights.needsUpdate=O}function Dp(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return re},this.setRenderTargetTextures=function(b,O,K){let q=G.get(b);q.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),G.get(b.texture).__webglTexture=O,G.get(b.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:K,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,O){let K=G.get(b);K.__webglFramebuffer=O,K.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(b,O=0,K=0){re=b,j=O,H=K;let q=null,$=!1,be=!1;if(b){let Se=G.get(b);if(Se.__useDefaultFramebuffer!==void 0){C.bindFramebuffer(F.FRAMEBUFFER,Se.__webglFramebuffer),_e.copy(b.viewport),Pe.copy(b.scissor),De=b.scissorTest,C.viewport(_e),C.scissor(Pe),C.setScissorTest(De),J=-1;return}else if(Se.__webglFramebuffer===void 0)te.setupRenderTarget(b);else if(Se.__hasExternalTextures)te.rebindTextures(b,G.get(b.texture).__webglTexture,G.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Qe=b.depthTexture;if(Se.__boundDepthTexture!==Qe){if(Qe!==null&&G.has(Qe)&&(b.width!==Qe.image.width||b.height!==Qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");te.setupDepthRenderbuffer(b)}}let Re=b.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(be=!0);let qe=G.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(qe[O])?q=qe[O][K]:q=qe[O],$=!0):b.samples>0&&te.useMultisampledRTT(b)===!1?q=G.get(b).__webglMultisampledFramebuffer:Array.isArray(qe)?q=qe[K]:q=qe,_e.copy(b.viewport),Pe.copy(b.scissor),De=b.scissorTest}else _e.copy(ze).multiplyScalar(ve).round(),Pe.copy(tt).multiplyScalar(ve).round(),De=rt;if(K!==0&&(q=B),C.bindFramebuffer(F.FRAMEBUFFER,q)&&C.drawBuffers(b,q),C.viewport(_e),C.scissor(Pe),C.setScissorTest(De),$){let Se=G.get(b.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+O,Se.__webglTexture,K)}else if(be){let Se=O;for(let Re=0;Re<b.textures.length;Re++){let qe=G.get(b.textures[Re]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Re,qe.__webglTexture,K,Se)}}else if(b!==null&&K!==0){let Se=G.get(b.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Se.__webglTexture,K)}J=-1};function Cu(b){let O=G.get(b);return(O.__readFormat!==b.format||O.__readType!==b.type)&&(O.__readFormat=b.format,O.__readType=b.type,O.__formatReadable=D.textureFormatReadable(b.format),O.__typeReadable=D.textureTypeReadable(b.type)),O}this.readRenderTargetPixels=function(b,O,K,q,$,be,Fe,Se=0){if(!(b&&b.isWebGLRenderTarget)){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=G.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Fe!==void 0&&(Re=Re[Fe]),Array.isArray(Re)&&(Re=Re[0]),Re){let qe=C.getBoundFramebuffer(F.READ_FRAMEBUFFER);C.bindFramebuffer(F.READ_FRAMEBUFFER,Re);try{let Qe=b.textures[Se],ut=Qe.format,ke=Qe.type;b.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Se);let lt=Cu(Qe);if(lt.__formatReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(lt.__typeReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=b.width-q&&K>=0&&K<=b.height-$&&F.readPixels(O,K,q,$,ge.convert(ut),ge.convert(ke),be)}finally{C.bindFramebuffer(F.READ_FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(b,O,K,q,$,be,Fe,Se=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=G.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Fe!==void 0&&(Re=Re[Fe]),Array.isArray(Re)&&(Re=Re[0]),Re)if(O>=0&&O<=b.width-q&&K>=0&&K<=b.height-$){let qe=C.getBoundFramebuffer(F.READ_FRAMEBUFFER);C.bindFramebuffer(F.READ_FRAMEBUFFER,Re);let Qe=b.textures[Se],ut=Qe.format,ke=Qe.type;b.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Se);let lt=Cu(Qe);if(lt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(lt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ot=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Ot),F.bufferData(F.PIXEL_PACK_BUFFER,be.byteLength,F.STREAM_READ),F.readPixels(O,K,q,$,ge.convert(ut),ge.convert(ke),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),C.bindFramebuffer(F.READ_FRAMEBUFFER,qe);let At=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await ef(F,At,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Ot),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,be),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Ot),F.deleteSync(At),be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,O=null,K=0){let q=Math.pow(2,-K),$=Math.floor(b.image.width*q),be=Math.floor(b.image.height*q),Fe=O!==null?O.x:0,Se=O!==null?O.y:0;te.setTexture2D(b,0),C.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,K,0,0,Fe,Se,$,be),C.unbindTexture()},this.copyTextureToTexture=function(b,O,K=null,q=null,$=0,be=0){let Fe,Se,Re,qe,Qe,ut,ke,lt,Ot,At=b.isCompressedTexture?b.mipmaps[be]:b.image;if(K!==null)Fe=K.max.x-K.min.x,Se=K.max.y-K.min.y,Re=K.isBox3?K.max.z-K.min.z:1,qe=K.min.x,Qe=K.min.y,ut=K.isBox3?K.min.z:0;else{let xt=Math.pow(2,-$);Fe=Math.floor(b.width*xt),Se=Math.floor(b.height*xt),b.isDataArrayTexture?Re=At.depth:b.isData3DTexture?Re=Math.floor(At.depth*xt):Re=1,qe=0,Qe=0,ut=0}q!==null?(ke=q.x,lt=q.y,Ot=q.z):(ke=0,lt=0,Ot=0);let St=ge.convert(O.format),nn=ge.convert(O.type),Oe;O.isData3DTexture?(te.setTexture3D(O,0),Oe=F.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(te.setTexture2DArray(O,0),Oe=F.TEXTURE_2D_ARRAY):(te.setTexture2D(O,0),Oe=F.TEXTURE_2D),C.activeTexture(F.TEXTURE0),C.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,O.flipY),C.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),C.pixelStorei(F.UNPACK_ALIGNMENT,O.unpackAlignment);let hn=C.getParameter(F.UNPACK_ROW_LENGTH),yt=C.getParameter(F.UNPACK_IMAGE_HEIGHT),Vi=C.getParameter(F.UNPACK_SKIP_PIXELS),sn=C.getParameter(F.UNPACK_SKIP_ROWS),Er=C.getParameter(F.UNPACK_SKIP_IMAGES);C.pixelStorei(F.UNPACK_ROW_LENGTH,At.width),C.pixelStorei(F.UNPACK_IMAGE_HEIGHT,At.height),C.pixelStorei(F.UNPACK_SKIP_PIXELS,qe),C.pixelStorei(F.UNPACK_SKIP_ROWS,Qe),C.pixelStorei(F.UNPACK_SKIP_IMAGES,ut);let Si=b.isDataArrayTexture||b.isData3DTexture,Gi=O.isDataArrayTexture||O.isData3DTexture;if(b.isDepthTexture){let xt=G.get(b),$t=G.get(O),Ln=G.get(xt.__renderTarget),Pt=G.get($t.__renderTarget);C.bindFramebuffer(F.READ_FRAMEBUFFER,Ln.__webglFramebuffer),C.bindFramebuffer(F.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let Wt=0;Wt<Re;Wt++)Si&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,G.get(b).__webglTexture,$,ut+Wt),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,G.get(O).__webglTexture,be,Ot+Wt)),F.blitFramebuffer(qe,Qe,qe+Fe,Qe+Se,ke,lt,ke+Fe,lt+Se,F.DEPTH_BUFFER_BIT,F.NEAREST);C.bindFramebuffer(F.READ_FRAMEBUFFER,null),C.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if($!==0||b.isRenderTargetTexture||G.has(b)){let xt=G.get(b),$t=G.get(O);C.bindFramebuffer(F.READ_FRAMEBUFFER,X),C.bindFramebuffer(F.DRAW_FRAMEBUFFER,Z);for(let Ln=0;Ln<Re;Ln++)Si?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,xt.__webglTexture,$,ut+Ln):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,xt.__webglTexture,$),Gi?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,$t.__webglTexture,be,Ot+Ln):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,$t.__webglTexture,be),$!==0?F.blitFramebuffer(qe,Qe,qe+Fe,Qe+Se,ke,lt,ke+Fe,lt+Se,F.COLOR_BUFFER_BIT,F.NEAREST):Gi?F.copyTexSubImage3D(Oe,be,ke,lt,Ot+Ln,qe,Qe,Fe,Se):F.copyTexSubImage2D(Oe,be,ke,lt,qe,Qe,Fe,Se);C.bindFramebuffer(F.READ_FRAMEBUFFER,null),C.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Gi?b.isDataTexture||b.isData3DTexture?F.texSubImage3D(Oe,be,ke,lt,Ot,Fe,Se,Re,St,nn,At.data):O.isCompressedArrayTexture?F.compressedTexSubImage3D(Oe,be,ke,lt,Ot,At.width,At.height,Re,St,At.data):F.texSubImage3D(Oe,be,ke,lt,Ot,Fe,Se,Re,St,nn,At):b.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,be,ke,lt,Fe,Se,St,nn,At.data):b.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,be,ke,lt,At.width,At.height,St,At.data):F.texSubImage2D(F.TEXTURE_2D,be,ke,lt,Fe,Se,St,nn,At);C.pixelStorei(F.UNPACK_ROW_LENGTH,hn),C.pixelStorei(F.UNPACK_IMAGE_HEIGHT,yt),C.pixelStorei(F.UNPACK_SKIP_PIXELS,Vi),C.pixelStorei(F.UNPACK_SKIP_ROWS,sn),C.pixelStorei(F.UNPACK_SKIP_IMAGES,Er),be===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&F.generateMipmap(Oe),C.unbindTexture()},this.initRenderTarget=function(b){G.get(b).__webglFramebuffer===void 0&&te.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?te.setTextureCube(b,0):b.isData3DTexture?te.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?te.setTexture2DArray(b,0):te.setTexture2D(b,0),C.unbindTexture()},this.resetState=function(){j=0,H=0,re=null,C.reset(),Te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Cn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}};var bi={FrenteAmazonico:{name:"Frente Amaz\xF3nico",color:4156202,css:"#4f8a34",desc:"Guerrilla ideol\xF3gica de la selva. Disciplina f\xE9rrea y un c\xF3digo propio."},FuerzaNacional:{name:"Fuerza Nacional",color:3100538,css:"#3d6fb0",desc:"Ej\xE9rcito del Estado. Entre ellos hay oficiales honestos y otros que no lo son."},Halcones:{name:"Los Halcones",color:7039851,css:"#9a9a9a",desc:"Paramilitares de uniforme gris. Siembran terror para quedarse con la tierra."},CartelDelNorte:{name:"Cartel del Norte",color:9052706,css:"#c43b3b",desc:"Narcotr\xE1fico, miner\xEDa ilegal y contrabando. Todo tiene precio."},Civiles:{name:"Civiles y ONG",color:13214247,css:"#e0b52c",desc:"Campesinos, comunidades ind\xEDgenas y afro, maestros y m\xE9dicos. Los que siempre ponen los muertos."}},nu={FrenteAmazonico:60,FuerzaNacional:20,Halcones:0,CartelDelNorte:30,Civiles:40},Bi=[{id:"protagonista",name:"T\xFA \u2014 \u201CCeniza\u201D",age:24,origin:"Caquet\xE1",faction:"FrenteAmazonico",role:"Protagonista",desc:"Hijo de campesinos del Caquet\xE1. La noche que quemaron la finca familiar perdi\xF3 a sus padres y a su hermana Luc\xEDa desapareci\xF3. Despierta con fiebre en un campamento del Frente Amaz\xF3nico sin recordar c\xF3mo lleg\xF3. Lo llaman \u201CCeniza\u201D porque lo encontraron entre los escombros.",look:{skin:9263675,top:4151850,pants:2964002,hat:"panoleta",hatColor:8003359,hair:1709072,beard:!1,extra:"mochila"}},{id:"lucia",name:"Luc\xEDa R\xEDos",age:16,origin:"Caquet\xE1",faction:"Civiles",role:"Hermana desaparecida",desc:"La hermana menor del protagonista. Vio qui\xE9n orden\xF3 quemar la finca. Por eso se la llevaron. Su rastro cruza todo el pa\xEDs.",look:{skin:9263675,top:14272928,pants:3885675,hat:"none",hair:1709072,longHair:!0,female:!0}},{id:"comandante_arana",name:"Comandante Ara\xF1a",age:45,origin:"Meta",faction:"FrenteAmazonico",role:"Mentor / antagonista potencial",desc:"Veinte a\xF1os de guerra en la selva. Pragm\xE1tico, despiadado y con un c\xF3digo de honor propio. Te salv\xF3 la vida, y espera que se la pagues.",look:{skin:8014640,top:3428394,pants:2832418,hat:"boina",hatColor:1907997,hair:2763306,beard:!0,extra:"canana"}},{id:"marcos",name:"Marcos \u201CEl Flaco\u201D",age:19,origin:"Putumayo",faction:"FrenteAmazonico",role:"Compa\xF1ero",desc:"Tu mejor amigo en el campamento. Impulsivo, chistoso y leal hasta los huesos. Sue\xF1a con ser futbolista cuando acabe la guerra.",look:{skin:10118724,top:4876851,pants:2964002,hat:"gorra",hatColor:2837026,hair:1314828,slim:!0}},{id:"la_doctora",name:"Dra. In\xE9s Caicedo",age:32,origin:"Bogot\xE1",faction:"Civiles",role:"Aliada (ONG)",desc:"M\xE9dica de una ONG que atiende a todos los heridos sin preguntar el bando. Valiente e idealista. Si alguien puede llevar la verdad a la mesa de paz, es ella.",look:{skin:13212534,top:15921906,pants:4872826,hat:"none",hair:3810582,longHair:!0,female:!0,extra:"cruz"}},{id:"capitana_restrepo",name:"Capitana Sof\xEDa Restrepo",age:34,origin:"Antioquia",faction:"FuerzaNacional",role:"Aliada potencial",desc:"Oficial de la Fuerza Nacional que investiga la corrupci\xF3n dentro de su propia instituci\xF3n. Desconf\xEDa de ti, pero necesita lo que t\xFA sabes.",look:{skin:11895902,top:4086330,pants:3426351,hat:"casco",hatColor:3096362,hair:2759184,female:!0,camo:!0}},{id:"coronel_vargas",name:"Coronel Vargas",age:50,origin:"Boyac\xE1",faction:"FuerzaNacional",role:"Antagonista",desc:"Oficial de inteligencia que no distingue entre guerrilleros y civiles. Cobra en secreto al Senador V\xE9lez por mirar hacia otro lado.",look:{skin:12751472,top:4086330,pants:3426351,hat:"quepis",hatColor:3096362,hair:9079434,beard:!1,camo:!0,mustache:!0}},{id:"buitre_salcedo",name:"Comandante \u201CBuitre\u201D Salcedo",age:47,origin:"C\xF3rdoba",faction:"Halcones",role:"Antagonista",desc:"Jefe militar de Los Halcones. Fr\xEDo, met\xF3dico, siempre con gafas oscuras. Fue \xE9l quien quem\xF3 tu finca.",look:{skin:11565653,top:5921370,pants:3815994,hat:"gorra",hatColor:2763306,hair:1118481,beard:!0,glasses:!0}},{id:"el_patron",name:"Don Aurelio \u201CEl Patr\xF3n\u201D",age:55,origin:"Antioquia",faction:"CartelDelNorte",role:"Antagonista / aliado potencial",desc:"Jefe del Cartel del Norte. Carism\xE1tico, generoso con los suyos y brutal con todos los dem\xE1s. Te ofrecer\xE1 riqueza a cambio de lealtad.",look:{skin:13606778,top:15788248,pants:14209215,hat:"aguadeno",hatColor:15260864,hair:5592405,mustache:!0,extra:"cadena",heavy:!0}},{id:"senador_velez",name:"Senador Esteban V\xE9lez",age:61,origin:"Bogot\xE1",faction:"Halcones",role:"Villano final",desc:"Pol\xEDtico respetado en Bogot\xE1. Detr\xE1s de su discurso de paz financia a Los Halcones y lava el dinero de El Patr\xF3n. Quiere sabotear el acuerdo para quedarse con las tierras de los desplazados.",look:{skin:14266508,top:1909811,pants:1909811,hat:"none",hair:11579568,extra:"corbata",heavy:!0}},{id:"taita_uriel",name:"Taita Uriel",age:70,origin:"Amazonas",faction:"Civiles",role:"Gu\xEDa",desc:"Sabedor ind\xEDgena del Amazonas. Conoce cada r\xEDo y cada trocha. Te recuerda que la selva no tiene bando.",look:{skin:8016434,top:14205066,pants:9071162,hat:"corona",hatColor:13647904,hair:1052688,longHair:!0}},{id:"profe_yolanda",name:"Profe Yolanda",age:41,origin:"Choc\xF3",faction:"Civiles",role:"Aliada",desc:"Maestra de una escuela palaf\xEDtica en el Atrato. Protege a sus estudiantes del reclutamiento como una leona.",look:{skin:4860956,top:15777856,pants:2767466,hat:"turbante",hatColor:13656112,hair:657930,female:!0}}],Rt={machete:{name:"Machete",type:"Melee",slot:1,damage:60,rpm:90,mag:0,reserve:0,reload:0,range:2.6,spread:0,auto:!1,pellets:1,desc:"Herramienta y arma de la selva. Silencioso y letal de cerca.",color:10133670},beretta92:{name:"Beretta 92",type:"Pistol",slot:2,damage:25,rpm:300,mag:15,reserve:60,reload:1.5,range:60,spread:.018,auto:!1,pellets:1,recoil:.018,desc:"Pistola semiautom\xE1tica. Arma secundaria est\xE1ndar.",color:2763306},ak47:{name:"AK-47",type:"AssaultRifle",slot:3,damage:35,rpm:600,mag:30,reserve:120,reload:2.5,range:140,spread:.028,auto:!0,pellets:1,recoil:.022,desc:"Fusil de asalto sovi\xE9tico. Confiable en cualquier condici\xF3n.",color:5913122},remington870:{name:"Remington 870",type:"Shotgun",slot:4,damage:16,rpm:70,mag:7,reserve:28,reload:3.2,range:30,spread:.09,auto:!1,pellets:8,recoil:.06,desc:"Escopeta de bombeo. Devastadora a corta distancia.",color:4861984},galil:{name:"Galil ACE",type:"AssaultRifle",slot:5,damage:38,rpm:680,mag:35,reserve:140,reload:2.3,range:160,spread:.022,auto:!0,pellets:1,recoil:.018,desc:"Fusil est\xE1ndar de las Fuerzas Militares. Preciso y moderno.",color:2829099},mini_uzi:{name:"Mini Uzi",type:"SMG",slot:6,damage:22,rpm:950,mag:32,reserve:128,reload:1.8,range:50,spread:.045,auto:!0,pellets:1,recoil:.014,desc:"Subfusil compacto. Favorito de sicarios y escoltas.",color:2039583},dragunov:{name:"SVD Dragunov",type:"SniperRifle",slot:7,damage:95,rpm:45,mag:10,reserve:40,reload:3,range:320,spread:.002,auto:!1,pellets:1,recoil:.08,scope:!0,desc:"Rifle de francotirador. Preciso a larga distancia. Mant\xE9n apuntado para usar la mira.",color:5913122},m4a1:{name:"M4A1",type:"AssaultRifle",slot:8,damage:33,rpm:720,mag:30,reserve:150,reload:2.1,range:150,spread:.017,auto:!0,pellets:1,recoil:.014,desc:"Carabina ligera y precisa, usada por fuerzas especiales.",color:2763304},m60:{name:"M60",type:"MachineGun",slot:9,damage:40,rpm:550,mag:100,reserve:200,reload:5,range:150,spread:.04,auto:!0,pellets:1,recoil:.02,desc:"Ametralladora pesada. Fuego de supresi\xF3n incansable, pero lenta de recargar.",color:2763304},rpg7:{name:"RPG-7",type:"Launcher",slot:10,damage:300,rpm:12,mag:1,reserve:4,reload:4,range:200,spread:.01,auto:!1,pellets:1,recoil:.1,projectile:!0,splash:8,desc:"Lanzacohetes. Destruye veh\xEDculos, helic\xF3pteros y posiciones fortificadas.",color:4872762}},qf=["machete","beretta92","ak47"],Yl={frag:{name:"Granada de fragmentaci\xF3n",damage:150,radius:9,fuse:2.6,key:"G"},molotov:{name:"C\xF3ctel molotov",damage:20,radius:5,fuse:0,dps:22,duration:7,key:"G"}},_r=[{id:0,name:"Explorador",desc:"Disfruta la historia sin frustraci\xF3n.",enemyDmg:.45,playerDmg:1.5,enemyAcc:.35,aimAssist:.8,decisionTime:2,res:1.5,count:.75},{id:1,name:"Guerrillero",desc:"Experiencia balanceada. Combate desafiante con narrativa rica.",enemyDmg:1,playerDmg:1,enemyAcc:.6,aimAssist:.4,decisionTime:1,res:1,count:1},{id:2,name:"Veterano",desc:"Para jugadores experimentados. Cada bala cuenta.",enemyDmg:1.5,playerDmg:.85,enemyAcc:.75,aimAssist:.1,decisionTime:.7,res:.65,count:1.25},{id:3,name:"Realista",desc:"Un par de disparos te matan. Sin HUD de ayuda. Sin piedad.",enemyDmg:2.5,playerDmg:.6,enemyAcc:.85,aimAssist:0,decisionTime:.5,res:.35,count:1.4,noHud:!0}],$l={selva:{name:"Selva amaz\xF3nica",ground:[3099166,4087334,4864546],sky:10470568,fog:8232068,fogDensity:.016,hills:6,trees:520,treeKinds:["ceiba","palma","arbusto"],water:"rio",grass:4090410},pacifico:{name:"Selva del Pac\xEDfico",ground:[2771492,3495210,3813408],sky:9084576,fog:7308676,fogDensity:.02,hills:5,trees:460,treeKinds:["ceiba","palma","arbusto"],water:"rio",grass:3498020,stilts:!0},andes:{name:"Monta\xF1a andina",ground:[4876852,6126140,6969920],sky:11060444,fog:10466500,fogDensity:.011,hills:22,trees:260,treeKinds:["pino","arbusto","cafeto"],water:"quebrada",grass:5929524},cafetero:{name:"Eje cafetero",ground:[5208624,6261304,6967352],sky:11128294,fog:11125972,fogDensity:.012,hills:18,trees:300,treeKinds:["palma_cera","cafeto","platano"],water:"quebrada",grass:5933620},paramo:{name:"P\xE1ramo",ground:[6975560,8026704,5921352],sky:12109004,fog:11581628,fogDensity:.022,hills:16,trees:380,treeKinds:["frailejon","arbusto"],water:"laguna",grass:7371336},llanos:{name:"Llanos orientales",ground:[9083450,10135624,8022586],sky:10932464,fog:13031648,fogDensity:.007,hills:1.5,trees:160,treeKinds:["moriche","arbusto"],water:"rio",grass:10135620},caribe:{name:"Costa Caribe",ground:[10132048,11575392,14207120],sky:9227248,fog:12640496,fogDensity:.006,hills:3,trees:200,treeKinds:["coco","arbusto","platano"],water:"mar",grass:9083456},desierto:{name:"Desierto",ground:[13146714,14200944,11565632],sky:11064560,fog:14733488,fogDensity:.007,hills:4,trees:140,treeKinds:["cactus","trupillo"],water:"none",grass:11571280},ciudad:{name:"Ciudad",ground:[5921368,6974054,4868680],sky:9082536,fog:8029332,fogDensity:.012,hills:2,trees:60,treeKinds:["arbol_urbano"],water:"none",grass:4876852,urban:!0},isla:{name:"Isla caribe\xF1a",ground:[10133584,12628080,15260848],sky:8177908,fog:12576502,fogDensity:.005,hills:3,trees:180,treeKinds:["coco","arbusto"],water:"mar",grass:9084992}},vr={eliminar:s=>"Neutraliza a todos los hostiles",rescatar:s=>s.n===1?"Libera a Luc\xEDa (USAR) y ll\xE9vala a la extracci\xF3n":`Libera a ${s.n} rehenes (USAR) y ll\xE9valos a la extracci\xF3n`,sabotaje:s=>`Sabotea ${s.n} objetivos (mant\xE9n USAR)`,recuperar:s=>`Recupera ${s.n} documentos de inteligencia`,defender:s=>`Defiende la posici\xF3n durante ${s.t} s`,extraccion:s=>"Llega al punto de extracci\xF3n",jefe:s=>`Derrota a ${s.boss}`},iu=[{id:1,name:"La Selva No Perdona",region:"Amazon\xEDa"},{id:2,name:"R\xEDos de Sangre",region:"Pac\xEDfico y Macizo"},{id:3,name:"Luces y Sombras",region:"Antioquia y Eje Cafetero"},{id:4,name:"Fuego en la Llanura y el Mar",region:"Orinoqu\xEDa, Caribe e Insular"},{id:5,name:"Cenizas",region:"Andes nororientales y la Capital"}],Yt="Comandante Ara\xF1a",Ct="Marcos",Ye="Narrador",cn="Dra. In\xE9s",Bt="Capitana Restrepo",Oi="Don Aurelio",ta="Taita Uriel",gr="Profe Yolanda",xr="Coronel Vargas",O_="Buitre Salcedo",B_="Senador V\xE9lez",z_="Luc\xEDa",Qt="Ceniza",jt=[{id:"PUT",dept:"Putumayo",capital:"Mocoa",chapter:1,biome:"selva",time:"amanecer",weather:"lluvia",landmark:"campamento",skull:1,title:"Despertar en la Selva",obj:{type:"eliminar"},e:["Halcones",5,["fusilero","fusilero","escopetero"]],civ:0,allies:1,tutorial:!0,brief:[[Yt,"Al fin despertaste, hermano. Tres d\xEDas con fiebre... pensamos que la selva te iba a tragar."],[Yt,"Aqu\xED no hay hospital ni mam\xE1 que te cuide. Aqu\xED sobrevives o te pudres. As\xED de simple."],[Ct,"\xA1Comandante! \xA1Paracos en la orilla! \xA1Vienen hacia el campamento!"]],choice:{who:Yt,text:"Te necesito operativo. \xBFEst\xE1s listo?",opts:[{t:"Estoy listo, Comandante. Cuente conmigo.",honor:5,fac:{FrenteAmazonico:5},mod:"municion",note:"Mostr\xE9 lealtad al Comandante Ara\xF1a."},{t:"\xBFQu\xE9 pas\xF3 mientras estuve inconsciente?",note:"Ped\xED informaci\xF3n antes de comprometerme.",mod:"botiquin"},{t:"No s\xE9 si esto es lo que quiero...",honor:-5,hum:5,fac:{FrenteAmazonico:-3},note:"Expres\xE9 dudas sobre mi lugar en la guerrilla."}]},outro:[[Ct,"\xA1Eso, Ceniza! Pens\xE9 que te hab\xEDas olvidado de disparar."],[Yt,"No est\xE1 mal para un muerto. Ma\xF1ana salimos r\xEDo abajo, hacia el Caquet\xE1. Dicen que all\xE1 alguien pregunta por ti."]]},{id:"CAQ",dept:"Caquet\xE1",capital:"Florencia",chapter:1,biome:"selva",time:"atardecer",weather:"claro",landmark:"finca_quemada",skull:1,title:"Las Cenizas de Casa",obj:{type:"recuperar",n:3},e:["Halcones",8,["fusilero","fusilero","escopetero"]],civ:2,allies:1,unlock:"remington870",brief:[[Ye,"La finca de tu familia. O lo que queda de ella. Las vigas negras todav\xEDa huelen a humo."],[Qt,"(interno) Aqu\xED jugaba con Luc\xEDa... aqu\xED nos escond\xEDamos de los aguaceros."],[Ct,"Hay Halcones vigilando las ruinas. \xBFPor qu\xE9 cuidar\xEDan una casa quemada?"]],choice:{who:Ct,text:"Un campesino dice que vio todo esa noche. Est\xE1 muerto del miedo.",opts:[{t:"H\xE1blale con calma. Nadie le va a hacer da\xF1o.",hum:6,fac:{Civiles:6},mod:"menos",note:"Proteg\xED al testigo. Me cont\xF3 por d\xF3nde patrullan."},{t:"Que hable ya o que se atenga.",honor:2,hum:-6,fac:{Civiles:-6},mod:"municion",note:"Amenac\xE9 a un campesino asustado."}]},outro:[[Ye,"Entre los papeles quemados aparece una foto: Luc\xEDa, viva, subida a un cami\xF3n de Los Halcones. Al reverso, una firma: \u201CB. Salcedo\u201D."],[Qt,"Est\xE1 viva. Luc\xEDa est\xE1 viva."]]},{id:"GUV",dept:"Guaviare",capital:"San Jos\xE9 del Guaviare",chapter:1,biome:"selva",time:"dia",weather:"niebla",landmark:"trocha",skull:2,title:"Emboscada en la Trocha",obj:{type:"eliminar"},e:["FuerzaNacional",9,["fusilero","fusilero","ametrallador"]],civ:0,allies:2,brief:[[Yt,"Un convoy de la Fuerza Nacional sube por la trocha. Traen pertrechos y un oficial de inteligencia."],[Yt,"Los emboscamos en la curva del ca\xF1o. Nadie dispara antes de mi orden."],[Ct,"Hermano... yo nunca he disparado contra soldados. \xBFT\xFA s\xED?"]],choice:{who:Yt,text:"Cuando caigan, \xBFqu\xE9 hacemos con los heridos?",opts:[{t:"Los heridos se respetan. Se les deja agua y se les deja ir.",hum:8,honor:3,fac:{FuerzaNacional:6,FrenteAmazonico:-4},note:"Ped\xED respetar a los soldados heridos."},{t:"Usted da las \xF3rdenes, Comandante.",honor:4,fac:{FrenteAmazonico:5},mod:"aliado",note:"Obedec\xED sin cuestionar."},{t:"Ni uno debe quedar para contarlo.",hum:-10,fac:{FrenteAmazonico:6,FuerzaNacional:-12},mod:"granadas",note:"Ped\xED no dejar testigos."}]},outro:[[Ye,"Entre los documentos del convoy hay una lista: nombres de campesinos se\xF1alados como \u201Ccolaboradores\u201D. La firma un tal Coronel Vargas."],[Yt,"Vargas... ese perro sigue vivo. Guarda esa lista, Ceniza."]]},{id:"AMA",dept:"Amazonas",capital:"Leticia",chapter:1,biome:"selva",time:"dia",weather:"lluvia",landmark:"rio_amazonas",skull:2,title:"El R\xEDo de los Tres Pa\xEDses",obj:{type:"rescatar",n:3},e:["CartelDelNorte",9,["fusilero","sicario","escopetero"]],civ:2,allies:0,brief:[[ta,"Los del Norte se llevaron a tres de nuestros j\xF3venes para cargar su mercanc\xEDa por el r\xEDo."],[ta,"La selva no tiene bando, muchacho. Pero t\xFA s\xED. Escoge bien."],[Qt,"Los traer\xE9 de vuelta, Taita."]],choice:{who:ta,text:"Te ofrezco medicina de la selva para el camino. \xBFLa aceptas?",opts:[{t:"La acepto con respeto, Taita.",hum:4,fac:{Civiles:6},mod:"botiquin",note:"Acept\xE9 la medicina del Taita Uriel."},{t:"No necesito rezos, necesito balas.",honor:2,fac:{Civiles:-4},mod:"municion",note:"Rechac\xE9 la ayuda del Taita."}]},outro:[[ta,"Los muchachos est\xE1n en casa. La selva te lo va a recordar."],[ta,"Uno de ellos vio a una muchacha de Caquet\xE1 en una lancha gris. Iba hacia el norte... hacia el Vaup\xE9s."]]},{id:"VAU",dept:"Vaup\xE9s",capital:"Mit\xFA",chapter:1,biome:"selva",time:"atardecer",weather:"niebla",landmark:"aldea",skull:2,title:"La Aldea Silenciosa",obj:{type:"rescatar",n:4},e:["Halcones",10,["fusilero","fusilero","escopetero","francotirador"]],civ:3,allies:1,brief:[[Ye,"La aldea no ha respondido por radio en tres d\xEDas. Ni un perro ladra."],[Ye,"Un anciano sale de entre las malocas con las manos arriba: \u201C\xA1No dispare! Somos gente de paz.\u201D"],[Ye,"\u201CVinieron los hombres de gris. Se llevaron a los j\xF3venes. Dijeron que volver\xEDan a quemar todo si habl\xE1bamos con la guerrilla.\u201D"]],choice:{who:Ye,text:"El anciano tiembla. Sabe d\xF3nde est\xE1n los Halcones.",opts:[{t:"No le vamos a hacer da\xF1o, abuelo. Ay\xFAdenos a ayudarlos.",hum:8,fac:{Civiles:8},mod:"menos",note:"Calm\xE9 al anciano. Me mostr\xF3 la ruta sin vigilancia."},{t:"Necesito saber d\xF3nde est\xE1n. Ahora.",hum:-2,mod:"alerta",note:"Presion\xE9 al anciano. Los Halcones oyeron el esc\xE1ndalo."},{t:"\xBFY c\xF3mo s\xE9 que ustedes no son informantes?",hum:-8,honor:2,fac:{Civiles:-10},note:"Trat\xE9 a la aldea como enemiga."}]},outro:[[Ye,"Los rehenes vuelven a sus malocas. Uno de los Halcones capturados habla antes de huir:"],[Ye,"\u201CLa muchacha de Caquet\xE1... Salcedo la mand\xF3 al Guain\xEDa, a las dragas de oro. All\xE1 trabajan para El Patr\xF3n.\u201D"]]},{id:"GUA",dept:"Guain\xEDa",capital:"In\xEDrida",chapter:1,biome:"selva",time:"noche",weather:"claro",landmark:"cerros_mavecure",skull:2,title:"Los Cerros de Mavecure",obj:{type:"sabotaje",n:3},e:["CartelDelNorte",11,["fusilero","sicario","ametrallador"]],civ:0,allies:1,brief:[[Yt,"Las dragas de oro del Cartel envenenan el r\xEDo con mercurio. Quiero esas tres m\xE1quinas hundidas."],[Ct,"Dicen que esos cerros tienen esp\xEDritus. Yo no les tengo miedo... casi."],[Yt,"Pon las cargas y sal de ah\xED. Sin hero\xEDsmos."]],choice:{who:Ct,text:"Hay mineros obligados a trabajar en las dragas. \xBFLos sacamos primero?",opts:[{t:"Primero la gente. Despu\xE9s las m\xE1quinas.",hum:8,honor:2,fac:{Civiles:6,CartelDelNorte:-6},mod:"alerta",note:"Saqu\xE9 a los mineros antes de sabotear."},{t:"No hay tiempo. Que corran cuando suene.",hum:-4,honor:3,mod:"menos",note:"Prioric\xE9 la misi\xF3n sobre los mineros."}]},outro:[[Ye,"Las dragas arden bajo los cerros. En la cabina de una aparece un registro: \u201CCarga especial \u2014 Luc\xEDa R. \u2014 trasladada a Nari\xF1o\u201D."],[Yt,"Se acab\xF3 la selva para ti, Ceniza. Te vas al sur, con la ONG. Y no me preguntes por qu\xE9."]]},{id:"NAR",dept:"Nari\xF1o",capital:"Pasto",chapter:2,biome:"andes",time:"dia",weather:"niebla",landmark:"volcan",skull:2,title:"La Frontera del Volc\xE1n",obj:{type:"extraccion"},e:["CartelDelNorte",10,["fusilero","sicario","francotirador"]],e2:["Halcones",5,["fusilero"]],civ:2,allies:0,brief:[[cn,"Soy In\xE9s Caicedo, m\xE9dica. Ara\xF1a dice que eres de fiar. Yo no estoy tan segura."],[cn,"El Cartel y Los Halcones se pelean esta frontera. Mi brigada qued\xF3 atrapada al otro lado del volc\xE1n."],[cn,"Llega a la camioneta de la ONG. Si los dos bandos se matan entre ellos, mejor para nosotros."]],choice:{who:cn,text:"\xBFPor qu\xE9 un guerrillero ayuda a una ONG?",opts:[{t:"Porque busco a mi hermana. Y porque usted cura a todos.",hum:6,fac:{Civiles:8},mod:"botiquin",note:"Le cont\xE9 a In\xE9s la verdad sobre Luc\xEDa."},{t:"Porque me lo ordenaron.",honor:4,fac:{FrenteAmazonico:3},mod:"municion",note:"Fui fr\xEDo con la Dra. In\xE9s."}]},outro:[[cn,"Llegamos. Gracias... Ceniza. Vi un nombre en los registros de mis pacientes: Luc\xEDa R\xEDos. Pas\xF3 por mi cl\xEDnica en Popay\xE1n hace un mes."]]},{id:"CAU",dept:"Cauca",capital:"Popay\xE1n",chapter:2,biome:"andes",time:"atardecer",weather:"claro",landmark:"ciudad_blanca",skull:3,title:"La Ciudad Blanca",obj:{type:"defender",t:120},e:["Halcones",14,["fusilero","escopetero","ametrallador"]],civ:3,allies:2,unlock:"galil",brief:[[cn,"Los Halcones vienen por la cl\xEDnica. Saben que guardamos las historias cl\xEDnicas de las v\xEDctimas."],[cn,"Ah\xED est\xE1n las pruebas de lo que hicieron. Si las queman, nadie nos creer\xE1 nunca."],[Ye,"A lo lejos, camionetas grises suben por la calle empedrada."]],choice:{who:cn,text:"Mis enfermeros quieren ayudar a pelear. \xBFLes das armas?",opts:[{t:"S\xED. Que defiendan lo suyo.",honor:3,hum:-2,mod:"aliado",note:"Arm\xE9 a los enfermeros de la cl\xEDnica."},{t:"No. Ustedes curan, nosotros peleamos.",hum:6,fac:{Civiles:6},mod:"botiquin",note:"Proteg\xED a los enfermeros de la pelea."}]},outro:[[cn,"Las historias siguen a salvo. Y encontr\xE9 la de Luc\xEDa: la trataron por una herida leve y la llevaron a Cali. Un tal Don Aurelio pag\xF3 la cuenta."],[Qt,"El Patr\xF3n. \xBFQu\xE9 quiere El Patr\xF3n con mi hermana?"]]},{id:"VAC",dept:"Valle del Cauca",capital:"Cali",chapter:2,biome:"ciudad",time:"noche",weather:"claro",landmark:"bodegas",skull:3,title:"Salsa y Plomo",obj:{type:"recuperar",n:3},e:["CartelDelNorte",13,["sicario","sicario","fusilero","escopetero"]],civ:4,allies:0,unlock:"mini_uzi",brief:[[Ye,"Cali de noche: salsa en cada esquina y bodegas del Cartel junto al r\xEDo."],[cn,"Los contadores de El Patr\xF3n guardan memorias USB en tres bodegas. Ah\xED est\xE1 el rastro del dinero."],[cn,"Hay rumba cerca. Cuidado con los civiles."]],choice:{who:Ye,text:"Un sicario joven te reconoce y baja el arma: \u201CYo no quiero morir por esto, parce.\u201D",opts:[{t:"Vete. Y no vuelvas a esta vida.",hum:8,fac:{CartelDelNorte:-2},mod:"menos",note:"Dej\xE9 ir a un sicario arrepentido."},{t:"Dime d\xF3nde est\xE1n las USB y vivir\xE1s.",honor:3,mod:"municion",note:"Us\xE9 a un sicario como informante."},{t:"Trabajas para El Patr\xF3n. Eso basta.",hum:-10,fac:{CartelDelNorte:-6},note:"Ejecut\xE9 a un sicario que se rend\xEDa."}]},outro:[[Ye,"Las memorias muestran transferencias entre El Patr\xF3n, Los Halcones y una cuenta en Bogot\xE1: \u201CE. V\xE9lez\u201D."],[cn,"V\xE9lez... el senador que da discursos de paz en la televisi\xF3n. Dios m\xEDo."]]},{id:"CHO",dept:"Choc\xF3",capital:"Quibd\xF3",chapter:2,biome:"pacifico",time:"dia",weather:"tormenta",landmark:"escuela_palafito",skull:3,title:"La Escuela sobre el R\xEDo",obj:{type:"defender",t:150},e:["CartelDelNorte",15,["fusilero","sicario","escopetero"]],civ:4,allies:1,brief:[[gr,"Soy la profe Yolanda. Ayer vinieron en lancha a llevarse a mis muchachos para \u201Ctrabajar\u201D."],[gr,"Hoy vuelven. Y mis muchachos no se van. Primero me llevan a m\xED."],[Qt,"Nadie se lleva a sus estudiantes, profe."]],choice:{who:gr,text:"\xBFMe ayuda a esconder a los ni\xF1os en la iglesia o se quedan en el sal\xF3n?",opts:[{t:"A la iglesia. Que no vean nada de esto.",hum:8,fac:{Civiles:8},note:"Escond\xED a los ni\xF1os lejos del combate."},{t:"Que se queden. As\xED s\xE9 d\xF3nde est\xE1n.",honor:2,hum:-3,mod:"aliado",note:"Mantuve a los ni\xF1os cerca del combate."}]},outro:[[gr,"Ninguno se fue. Ninguno. Que Dios se lo pague, mijo."],[gr,"Los lancheros hablaban de un francotirador de Los Halcones en la Tatacoa, \u201CEl B\xFAho\u201D. Dicen que \xE9l custodi\xF3 a una muchacha de Caquet\xE1."]]},{id:"HUI",dept:"Huila",capital:"Neiva",chapter:2,biome:"desierto",time:"atardecer",weather:"claro",landmark:"tatacoa",skull:3,title:"El Desierto de la Tatacoa",obj:{type:"jefe",boss:"\u201CEl B\xFAho\u201D"},e:["Halcones",10,["francotirador","fusilero","fusilero"]],civ:0,allies:0,unlock:"dragunov",boss:{name:"El B\xFAho",type:"francotirador",hp:450},brief:[[Ye,"Laberintos de arcilla roja y gris. En alg\xFAn lugar, una mira te observa."],[Ct,"(radio) Ceniza, me mandaron a cubrirte. Si ves un destello en las rocas... ag\xE1chate."],[Ye,"Toma el rifle de un francotirador ca\xEDdo. Vas a necesitarlo."]],choice:{who:Ct,text:"\xBFLo quieres vivo o muerto?",opts:[{t:"Vivo. Sabe d\xF3nde est\xE1 Luc\xEDa.",hum:4,honor:4,note:"Quise capturar al B\xFAho con vida."},{t:"Muerto. Que pague.",hum:-6,honor:2,mod:"municion",note:"Fui a matar al B\xFAho."}]},outro:[[Ye,"El B\xFAho, herido, escupe arena: \u201CLa muchacha est\xE1 en el Tolima... con la gente de Salcedo. Pero ya no importa: el Senador va a firmar la paz encima de sus tumbas.\u201D"]]},{id:"TOL",dept:"Tolima",capital:"Ibagu\xE9",chapter:3,biome:"cafetero",time:"dia",weather:"claro",landmark:"antenas",skull:3,title:"La Capital Musical",obj:{type:"sabotaje",n:3},e:["Halcones",13,["fusilero","ametrallador","francotirador"]],civ:2,allies:1,brief:[[Ct,"\xA1Ceniza! Ara\xF1a me mand\xF3 contigo. Dice que no conf\xEDa en que vuelvas solo."],[Ct,"Los Halcones tienen tres antenas en esas monta\xF1as. As\xED coordinan sus patrullas."],[Ct,"Sin antenas, quedan sordos. Y los sordos se pierden."]],choice:{who:Ct,text:"Ara\xF1a dice que est\xE1s cambiando, que la doctora te abland\xF3. \xBFEs cierto?",opts:[{t:"Estoy abriendo los ojos, Flaco. Esta guerra se come a los pobres.",hum:6,fac:{FrenteAmazonico:-4,Civiles:4},note:"Le confes\xE9 mis dudas a Marcos."},{t:"Sigo siendo del Frente. Hasta el final.",honor:5,fac:{FrenteAmazonico:6},mod:"aliado",note:"Reafirm\xE9 mi lealtad al Frente."}]},outro:[[Ye,"Las antenas caen. En la radio muerta queda una \xFAltima transmisi\xF3n: \u201CPaquete R\xEDos trasladado a Medell\xEDn. Lo recibe El Patr\xF3n.\u201D"]]},{id:"QUI",dept:"Quind\xEDo",capital:"Armenia",chapter:3,biome:"cafetero",time:"amanecer",weather:"niebla",landmark:"cocora",skull:3,title:"Las Palmas de Cocora",obj:{type:"extraccion"},e:["FuerzaNacional",12,["fusilero","fusilero","francotirador"]],civ:0,allies:0,brief:[[Ye,"Palmas de cera m\xE1s altas que edificios entre la niebla. Hermoso... y lleno de soldados."],[xr,"(radio interceptada) Todas las unidades: el guerrillero \u201CCeniza\u201D cruza el valle. Lo quiero en una bolsa."],[Qt,"Vargas me est\xE1 cazando. Tengo que cruzar el valle hasta el puente."]],choice:{who:Ye,text:"Un soldado joven se separ\xF3 de su patrulla y est\xE1 perdido en la niebla.",opts:[{t:"Esquivarlo. \xC9l no es el enemigo.",hum:6,fac:{FuerzaNacional:6},mod:"menos",note:"Evit\xE9 a un soldado perdido."},{t:"Quitarle el radio para escuchar a Vargas.",honor:3,fac:{FuerzaNacional:-3},mod:"alerta",note:"Rob\xE9 el radio de un soldado."}]},outro:[[Bt,"(por el radio robado) Aqu\xED Capitana Restrepo. S\xE9 qui\xE9n eres. Y s\xE9 que Vargas trabaja para alguien. Cuando quieras hablar, b\xFAscame en el Meta."]]},{id:"RIS",dept:"Risaralda",capital:"Pereira",chapter:3,biome:"ciudad",time:"noche",weather:"lluvia",landmark:"viaducto",skull:3,title:"El Viaducto",obj:{type:"eliminar"},e:["CartelDelNorte",14,["sicario","fusilero","escopetero","ametrallador"]],civ:3,allies:1,brief:[[Ct,"Una c\xE9lula del Cartel cobra \u201Cvacunas\u201D a todo el barrio bajo el viaducto."],[Ct,"Si los sacamos, El Patr\xF3n va a saber que vamos por \xE9l. Y nos va a llamar."],[Qt,"Que llame."]],choice:{who:Ct,text:"Los comerciantes ofrecen pagarte por limpiar el barrio.",opts:[{t:"No cobramos por proteger a la gente.",hum:5,honor:4,fac:{Civiles:8},note:"Rechac\xE9 el pago de los comerciantes."},{t:"Acepto. La guerra no se paga sola.",honor:-6,fac:{Civiles:-4,CartelDelNorte:2},mod:"municion",note:"Cobr\xE9 a los comerciantes."}]},outro:[[Ye,"Suena un celular en el bolsillo de un sicario ca\xEDdo. Una voz tranquila: \u201CMuchacho, soy Aurelio. Ven a Medell\xEDn. Tu hermana te manda saludos.\u201D"]]},{id:"CAL",dept:"Caldas",capital:"Manizales",chapter:3,biome:"paramo",time:"dia",weather:"niebla",landmark:"nevado",skull:3,title:"Entre Nevados",obj:{type:"recuperar",n:4},e:["FuerzaNacional",12,["fusilero","ametrallador","francotirador"]],civ:0,allies:1,brief:[[Yt,"(radio) Un avi\xF3n nuestro cay\xF3 en el p\xE1ramo del nevado. Lleva cuatro cajas: munici\xF3n y medicinas."],[Yt,"Recup\xE9ralas antes que el ej\xE9rcito. Y Ceniza... no vayas a Medell\xEDn. Es una trampa."],[Qt,"(interno) Si es una trampa, ella est\xE1 ah\xED."]],choice:{who:Yt,text:"\xBFMe vas a obedecer?",opts:[{t:"Ir\xE9 a Medell\xEDn, Comandante. Es mi hermana.",hum:4,fac:{FrenteAmazonico:-6},note:"Desobedec\xED a Ara\xF1a por Luc\xEDa."},{t:"Har\xE9 lo que el Frente necesite.",honor:6,fac:{FrenteAmazonico:6},mod:"municion",note:"Promet\xED obediencia a Ara\xF1a."}]},outro:[[Ye,"El fr\xEDo cala hasta los huesos. Entre las medicinas del avi\xF3n hay vacunas con el sello de la ONG de la Dra. In\xE9s. Robadas."]]},{id:"ANT",dept:"Antioquia",capital:"Medell\xEDn",chapter:3,biome:"ciudad",time:"noche",weather:"claro",landmark:"metrocable",skull:4,title:"Luces y Sombras",obj:{type:"jefe",boss:"los escoltas de El Patr\xF3n"},e:["CartelDelNorte",16,["sicario","sicario","fusilero","escopetero","ametrallador"]],civ:4,allies:0,boss:{name:"Jefe de escoltas \u201CTornillo\u201D",type:"escopetero",hp:520},brief:[[Oi,"Bienvenido a Medell\xEDn, muchacho. Si\xE9ntate. \xBFAguardientico?"],[Oi,"Tu hermana est\xE1 bien. Yo la saqu\xE9 de las manos de Salcedo. Ese hombre es un animal."],[Oi,"Te la devuelvo. Solo te pido una cosa: trabaja para m\xED. Con tu cabeza y mi plata, este pa\xEDs es nuestro."]],choice:{who:Oi,text:"\xBFQu\xE9 me dices, muchacho?",opts:[{t:"Acepto, Don Aurelio. Por ahora.",honor:-8,fac:{CartelDelNorte:20,FrenteAmazonico:-8},mod:"menos",note:"Acept\xE9 trabajar para El Patr\xF3n."},{t:"Mi hermana no es mercanc\xEDa. No hay trato.",honor:6,hum:4,fac:{CartelDelNorte:-15},note:"Rechac\xE9 a El Patr\xF3n en su propia casa."},{t:"D\xE9jeme pensarlo... (buscar una salida)",honor:-2,mod:"alerta",note:"Intent\xE9 enga\xF1ar a El Patr\xF3n."}]},outro:[[Oi,"Eres terco como tu pap\xE1. Tu hermana ya no est\xE1 aqu\xED: Salcedo la recuper\xF3 anoche. Se la llev\xF3 a C\xF3rdoba."],[Oi,"Si cambias de idea, ya sabes d\xF3nde encontrarme."]]},{id:"COR",dept:"C\xF3rdoba",capital:"Monter\xEDa",chapter:3,biome:"llanos",time:"atardecer",weather:"claro",landmark:"hacienda",skull:4,title:"El R\xEDo Sin\xFA",obj:{type:"rescatar",n:4},e:["Halcones",15,["fusilero","escopetero","ametrallador","francotirador"]],civ:2,allies:1,brief:[[Ye,"La hacienda de Salcedo a orillas del Sin\xFA. Ganado, palmas... y una casa donde encierran campesinos."],[Ct,"No veo a Luc\xEDa, hermano. Pero hay cuatro personas amarradas en el corral."],[Qt,"Las sacamos a todas."]],choice:{who:Ct,text:"Podr\xEDamos quemar la hacienda para distraerlos.",opts:[{t:"No. Hay animales y peones que no tienen la culpa.",hum:6,fac:{Civiles:4},note:"Me negu\xE9 a quemar la hacienda."},{t:"Que arda. Es de Salcedo.",hum:-6,honor:2,fac:{Halcones:-6},mod:"menos",note:"Quem\xE9 la hacienda de Salcedo."}]},outro:[[Ye,"Uno de los rescatados era capataz de Salcedo: \u201CLa muchacha se la llevaron a los Llanos. Al Meta. All\xE1 Salcedo se re\xFAne con un coronel del ej\xE9rcito.\u201D"]]},{id:"MET",dept:"Meta",capital:"Villavicencio",chapter:4,biome:"llanos",time:"dia",weather:"claro",landmark:"cano_cristales",skull:4,title:"Ca\xF1o Cristales",obj:{type:"eliminar"},e:["Halcones",15,["fusilero","fusilero","ametrallador","francotirador"]],civ:0,allies:2,unlock:"m4a1",brief:[[Bt,"As\xED que t\xFA eres Ceniza. M\xE1s flaco de lo que pensaba."],[Bt,"Vargas y Salcedo se re\xFAnen junto al Ca\xF1o Cristales. Si los atrapamos juntos, tengo c\xF3mo probar la corrupci\xF3n."],[Bt,"No me caes bien. Pero hoy peleamos del mismo lado."]],choice:{who:Bt,text:"Mis superiores dicen que te arreste despu\xE9s. \xBFConf\xEDas en m\xED?",opts:[{t:"Conf\xEDo en usted, Capitana. Hag\xE1moslo bien.",honor:4,fac:{FuerzaNacional:12},mod:"aliado",note:"Me ali\xE9 con la Capitana Restrepo."},{t:"Conf\xEDo en mi fusil. Usted cubra el flanco.",fac:{FuerzaNacional:3},mod:"municion",note:"Cooper\xE9 con Restrepo, con distancia."}]},outro:[[Bt,"Vargas escap\xF3. Pero encontramos esto: un contrato. Tierras de desplazados en Casanare y Arauca, a nombre de una empresa del Senador V\xE9lez."],[Bt,"Esto es m\xE1s grande de lo que pensaba."]]},{id:"CAS",dept:"Casanare",capital:"Yopal",chapter:4,biome:"llanos",time:"atardecer",weather:"claro",landmark:"pozos",skull:4,title:"Oro Negro",obj:{type:"sabotaje",n:3},e:["CartelDelNorte",15,["fusilero","sicario","ametrallador"]],civ:2,allies:1,brief:[[Bt,"El Cartel roba combustible de los oleoductos para procesar droga. Tres v\xE1lvulas ilegales."],[Bt,"Ci\xE9rralas sin hacer volar todo el Llano, por favor."],[Ct,"Uy, qu\xE9 olor a gasolina... nadie prenda un cigarrillo."]],choice:{who:Bt,text:"Los trabajadores de las v\xE1lvulas son campesinos endeudados con el Cartel.",opts:[{t:"Avis\xE9mosles para que se vayan antes.",hum:6,fac:{Civiles:6},mod:"alerta",note:"Avis\xE9 a los trabajadores endeudados."},{t:"Si est\xE1n ah\xED, es su problema.",hum:-5,mod:"menos",note:"Ignor\xE9 a los trabajadores."}]},outro:[[Ye,"Las v\xE1lvulas cerradas. En la oficina del Cartel, un mapa marca un punto en Arauca, en la frontera: \u201CEntrega R\xEDos\u201D."]]},{id:"ARA",dept:"Arauca",capital:"Arauca",chapter:4,biome:"llanos",time:"dia",weather:"claro",landmark:"rio_frontera",skull:4,title:"La Frontera Caliente",obj:{type:"eliminar"},e:["CartelDelNorte",10,["sicario","fusilero","ametrallador"]],e2:["Halcones",10,["fusilero","escopetero","ametrallador"]],civ:2,allies:1,unlock:"m60",brief:[[Ye,"En la frontera, el Cartel y Los Halcones se disputan un cargamento. Y a una prisionera."],[Ct,"Se est\xE1n matando entre ellos, hermano. Dejemos que se cansen."],[Qt,"Y cuando se cansen, entramos."]],choice:{who:Ct,text:"\xBFApoyamos a un bando para inclinar la pelea?",opts:[{t:"Que se destruyan solos.",honor:3,note:"Dej\xE9 que Cartel y Halcones se desangraran."},{t:"Ayudemos al Cartel. El Patr\xF3n me debe una.",honor:-4,fac:{CartelDelNorte:10,Halcones:-10},mod:"menos",note:"Ayud\xE9 al Cartel en la frontera."}]},outro:[[Ye,"Entre los cajones hay una ametralladora M60. Y una celda vac\xEDa con unas iniciales rayadas en la pared: \u201CL.R. \u2014 mar\u201D."],[Qt,"El mar... se la llevan a la costa."]]},{id:"VID",dept:"Vichada",capital:"Puerto Carre\xF1o",chapter:4,biome:"llanos",time:"dia",weather:"claro",landmark:"tuparro",skull:4,title:"El Tuparro",obj:{type:"recuperar",n:4},e:["Halcones",14,["fusilero","francotirador","ametrallador"]],civ:0,allies:1,brief:[[Bt,"Una avioneta de V\xE9lez se estrell\xF3 en el Tuparro. Lleva documentos que lo hunden."],[Bt,"Los Halcones ya est\xE1n all\xE1. Recupera las cuatro cajas."],[ta,"(por radio, desde lejos) Cuida las rocas sagradas, muchacho."]],choice:{who:Bt,text:"Si los documentos son reales, \xBFa qui\xE9n se los damos?",opts:[{t:"A la Dra. In\xE9s. Que lleguen a la mesa de paz.",hum:6,fac:{Civiles:8},note:"Decid\xED que las pruebas ir\xEDan a la mesa de paz."},{t:"A usted, Capitana. Que el Estado limpie su casa.",honor:4,fac:{FuerzaNacional:10},note:"Confi\xE9 las pruebas al Estado."},{t:"Me las quedo. Valen mucho.",honor:-6,fac:{CartelDelNorte:6},mod:"municion",note:"Me qued\xE9 con las pruebas para negociar."}]},outro:[[Ye,"Los papeles son claros: V\xE9lez financia a Los Halcones para sabotear la paz y quedarse con millones de hect\xE1reas."]]},{id:"SUC",dept:"Sucre",capital:"Sincelejo",chapter:4,biome:"caribe",time:"dia",weather:"claro",landmark:"sabana",skull:4,title:"Sabanas de Sucre",obj:{type:"rescatar",n:4},e:["Halcones",15,["fusilero","escopetero","ametrallador"]],civ:3,allies:1,brief:[[Ye,"Sabanas calientes, sombreros vueltiaos y el olor del mar cerca."],[cn,"Los Halcones tienen a cuatro l\xEDderes sociales encerrados en una finca. Los van a \u201Cdesaparecer\u201D esta noche."],[Qt,"No esta noche."]],choice:{who:cn,text:"Uno de los l\xEDderes es el que denunci\xF3 a tu Frente por reclutamiento.",opts:[{t:"No importa. Lo saco igual.",hum:8,honor:4,fac:{Civiles:8,FrenteAmazonico:-4},note:"Rescat\xE9 tambi\xE9n al l\xEDder que denunci\xF3 al Frente."},{t:"Que lo saque otro.",hum:-8,fac:{FrenteAmazonico:4,Civiles:-8},mod:"menos",note:"Me negu\xE9 a rescatar al denunciante."}]},outro:[[Ye,"Los l\xEDderes llegan a salvo. Uno de ellos te da la mano: \u201CSu hermana pas\xF3 por aqu\xED. La embarcaron en Cartagena.\u201D"]]},{id:"BOL",dept:"Bol\xEDvar",capital:"Cartagena",chapter:4,biome:"caribe",time:"atardecer",weather:"claro",landmark:"murallas",skull:4,title:"La Ciudad Amurallada",obj:{type:"recuperar",n:3},e:["CartelDelNorte",16,["sicario","fusilero","escopetero","ametrallador"]],civ:4,allies:0,unlock:"rpg7",brief:[[Ye,"Murallas de piedra, balcones de colores y un puerto lleno de contenedores del Cartel."],[cn,"Los manifiestos de carga prueban el lavado de dinero. Est\xE1n en tres oficinas del puerto."],[Oi,"(llamada) Muchacho... en Cartagena no te puedo proteger. Aqu\xED mandan los de V\xE9lez."]],choice:{who:Oi,text:"Te ofrezco un lanzacohetes a cambio de que no toques mi contenedor.",opts:[{t:"Trato hecho, Don Aurelio.",honor:-5,fac:{CartelDelNorte:10},mod:"municion",note:"Hice un trato con El Patr\xF3n en Cartagena."},{t:"Sus contenedores se hunden con todo lo dem\xE1s.",honor:4,fac:{CartelDelNorte:-10,Civiles:4},note:"Rechac\xE9 el trato de El Patr\xF3n."}]},outro:[[Ye,"Los manifiestos muestran un yate: \u201CEsperanza\u201D, rumbo a San Andr\xE9s. Pasajera: Luc\xEDa R\xEDos."]]},{id:"ATL",dept:"Atl\xE1ntico",capital:"Barranquilla",chapter:4,biome:"ciudad",time:"dia",weather:"claro",landmark:"carnaval",skull:4,title:"Carnaval de P\xF3lvora",obj:{type:"eliminar"},e:["Halcones",14,["sicario","fusilero","escopetero"]],civ:8,allies:1,brief:[[Ye,"Barranquilla en Carnaval: marimondas, cumbia y miles de personas en la calle."],[Bt,"Hay un comando de Halcones disfrazado entre la gente. Quieren matar a un fiscal que investiga a V\xE9lez."],[Bt,"Mucho cuidado: hay civiles por todas partes. Cada bala cuenta."]],choice:{who:Bt,text:"\xBFEvacuamos la calle o seguimos ocultos?",opts:[{t:"Evacuar. Las vidas primero.",hum:8,fac:{Civiles:6},mod:"alerta",note:"Orden\xE9 evacuar el Carnaval."},{t:"Ocultos. Si nos ven, el fiscal muere.",honor:3,mod:"menos",note:"Pele\xE9 oculto entre la multitud."}]},outro:[[Bt,"El fiscal est\xE1 vivo. Y nos dio una pista: V\xE9lez tiene una \u201Ccasa de descanso\u201D en la Sierra Nevada, donde guarda a los testigos."]]},{id:"MAG",dept:"Magdalena",capital:"Santa Marta",chapter:4,biome:"selva",time:"amanecer",weather:"niebla",landmark:"sierra_nevada",skull:4,title:"La Sierra Nevada",obj:{type:"rescatar",n:3},e:["Halcones",15,["fusilero","francotirador","ametrallador","escopetero"]],civ:2,allies:0,brief:[[Ye,"Terrazas de piedra antiguas, r\xEDos fr\xEDos y bosque de niebla. La Sierra es el coraz\xF3n del mundo, dicen sus pueblos."],[Ye,"Un mamo te detiene en el camino: \u201CAqu\xED no se derrama sangre sin pagar el precio.\u201D"],[Qt,"Vengo por tres testigos, abuelo. Solo eso."]],choice:{who:Ye,text:"El mamo te pide dejar las armas pesadas fuera de la tierra sagrada.",opts:[{t:"Respeto su tierra. Entro solo con lo necesario.",hum:6,fac:{Civiles:8},mod:"menos",note:"Respet\xE9 la tierra sagrada de la Sierra."},{t:"Lo siento, abuelo. No puedo.",honor:2,fac:{Civiles:-6},mod:"municion",note:"Entr\xE9 armado a la tierra sagrada."}]},outro:[[Ye,"Uno de los testigos rescatados era el piloto del yate \u201CEsperanza\u201D: \u201CLa muchacha no fue a San Andr\xE9s. Fue un se\xF1uelo. Pero en la isla est\xE1 el libro contable de V\xE9lez.\u201D"]]},{id:"CES",dept:"Cesar",capital:"Valledupar",chapter:4,biome:"caribe",time:"atardecer",weather:"claro",landmark:"acordeones",skull:4,title:"Tierra de Acordeones",obj:{type:"sabotaje",n:3},e:["Halcones",16,["fusilero","ametrallador","escopetero","francotirador"]],civ:3,allies:1,brief:[[Ct,"\xA1Ceniza! Hay festival vallenato en el pueblo. Hasta la guerra se detiene por un acorde\xF3n."],[Ct,"Pero los Halcones no. Tienen tres camiones con armas para el golpe en Bogot\xE1."],[Qt,"Entonces esos camiones no llegan a Bogot\xE1."]],choice:{who:Ct,text:"Hermano... cuando esto acabe, \xBFme vas a ayudar a ser futbolista?",opts:[{t:"Te voy a ver jugar en el Camp\xEDn, Flaco. Te lo juro.",hum:6,mod:"aliado",note:"Le promet\xED a Marcos verlo jugar."},{t:"Conc\xE9ntrate. No hay \u201Cdespu\xE9s\u201D en la guerra.",honor:4,mod:"municion",note:"Le cort\xE9 el sue\xF1o a Marcos."}]},outro:[[Ye,"Los camiones arden. Marcos toca un acorde\xF3n abandonado, desafinado, y por un momento todos se r\xEDen."]]},{id:"LAG",dept:"La Guajira",capital:"Riohacha",chapter:4,biome:"desierto",time:"dia",weather:"claro",landmark:"molinos",skull:5,title:"El Viento del Desierto",obj:{type:"extraccion"},e:["CartelDelNorte",17,["sicario","fusilero","ametrallador","francotirador"]],civ:2,allies:0,brief:[[Ye,"Dunas, molinos de viento y el mar m\xE1s azul que has visto. Tierra wayuu."],[Ye,"Los contrabandistas del Cartel controlan las trochas al Cabo de la Vela. Ah\xED te espera una lancha a San Andr\xE9s."],[Ye,"Una mujer wayuu teje a la sombra de una enramada: \u201CEl viento ve todo, alijuna. Cu\xEDdate de \xE9l.\u201D"]],choice:{who:Ye,text:"La mujer ofrece guiarte por un camino escondido si compartes tu agua.",opts:[{t:"Le doy mi agua. Gracias, se\xF1ora.",hum:6,fac:{Civiles:6},mod:"menos",note:"Compart\xED mi agua con una tejedora wayuu."},{t:"Necesito mi agua. Ir\xE9 por la trocha.",honor:2,mod:"municion",note:"Segu\xED solo por el desierto."}]},outro:[[Ye,"La lancha arranca hacia el norte. Atr\xE1s, el Cabo de la Vela se ti\xF1e de naranja."]]},{id:"SAP",dept:"San Andr\xE9s y Providencia",capital:"San Andr\xE9s",chapter:4,biome:"isla",time:"dia",weather:"claro",landmark:"mar_siete_colores",skull:4,title:"El Mar de Siete Colores",obj:{type:"jefe",boss:"el contador \u201CGringo\u201D Lemaitre"},e:["CartelDelNorte",14,["sicario","sicario","fusilero","escopetero"]],civ:4,allies:0,boss:{name:"Contador \u201CGringo\u201D Lemaitre",type:"ametrallador",hp:600},brief:[[Ye,"Agua de siete azules, m\xFAsica kriol y un yate de lujo atracado en el muelle."],[Ye,"El contador de V\xE9lez y El Patr\xF3n guarda el libro contable en su villa. \xC9l sabe a d\xF3nde llevaron a Luc\xEDa."],[Qt,"Despu\xE9s de esto, se acaba el escondite, Senador."]],choice:{who:Ye,text:"El contador ofrece una fortuna en d\xF3lares por tu silencio.",opts:[{t:"Gu\xE1rdese su plata.",honor:6,hum:2,fac:{CartelDelNorte:-8},note:"Rechac\xE9 el soborno del contador."},{t:"Acepto la plata... y el libro tambi\xE9n.",honor:-10,fac:{CartelDelNorte:12},mod:"municion",note:"Acept\xE9 el soborno del contador."}]},outro:[[Ye,"El libro tiene todo: nombres, fechas, cuentas. Y una nota: \u201CTestigo L. R\xEDos \u2014 base Guatavita. Eliminar tras la firma.\u201D"],[Qt,"Guatavita... Cundinamarca. Voy por ti, Luc\xEDa."]]},{id:"NSA",dept:"Norte de Santander",capital:"C\xFAcuta",chapter:5,biome:"ciudad",time:"atardecer",weather:"claro",landmark:"puente_frontera",skull:5,title:"El Puente de la Frontera",obj:{type:"eliminar"},e:["Halcones",18,["fusilero","escopetero","ametrallador","francotirador","sicario"]],civ:4,allies:2,brief:[[Yt,"Ceniza. Volv\xED por ti. Los Halcones se reagrupan en C\xFAcuta antes de subir a Bogot\xE1."],[Yt,"S\xE9 que hablas con la Capitana. S\xE9 que la doctora te cambi\xF3. No importa: hoy peleamos juntos."],[Yt,"Despu\xE9s de esto... tendremos que hablar."]],choice:{who:Yt,text:"\xBFSigues siendo de los nuestros, Ceniza?",opts:[{t:"Siempre fui del Frente, Comandante.",honor:6,fac:{FrenteAmazonico:10},mod:"aliado",note:"Le dije a Ara\xF1a que segu\xEDa con el Frente."},{t:"Soy de mi gente, Comandante. No de un bando.",hum:6,fac:{FrenteAmazonico:-6,Civiles:6},note:"Le dije a Ara\xF1a que ya no ten\xEDa bando."}]},outro:[[Yt,"Peleaste bien. Ma\xF1ana, Santander. El ca\xF1\xF3n es el \xFAnico camino que Vargas no vigila."]]},{id:"SAN",dept:"Santander",capital:"Bucaramanga",chapter:5,biome:"andes",time:"dia",weather:"claro",landmark:"chicamocha",skull:5,title:"El Ca\xF1\xF3n del Chicamocha",obj:{type:"extraccion"},e:["FuerzaNacional",17,["fusilero","francotirador","ametrallador"]],e2:["Halcones",6,["fusilero"]],civ:0,allies:1,brief:[[Ye,"El ca\xF1\xF3n: kil\xF3metros de roca dorada cayendo hacia el r\xEDo. Un error y no hay regreso."],[xr,"(radio) Ceniza... s\xE9 que tienes el libro. Entr\xE9gamelo y te dejo vivir."],[Bt,"(radio) No le creas. Vargas ya no tiene nada que perder."]],choice:{who:xr,text:"\xBFQu\xE9 me respondes, guerrillero?",opts:[{t:"Venga a buscarlo, Coronel.",honor:6,fac:{FuerzaNacional:-4},mod:"alerta",note:"Desafi\xE9 a Vargas por radio."},{t:"(silencio de radio y avanzar escondido)",honor:1,mod:"menos",note:"Ignor\xE9 a Vargas y avanc\xE9 en silencio."}]},outro:[[Bt,"Lo lograste. Vargas se repleg\xF3 a Boyac\xE1, al puente hist\xF3rico. Quiere cerrarte el paso a Bogot\xE1."]]},{id:"BOY",dept:"Boyac\xE1",capital:"Tunja",chapter:5,biome:"paramo",time:"amanecer",weather:"niebla",landmark:"puente_boyaca",skull:5,title:"El Puente de Boyac\xE1",obj:{type:"jefe",boss:"el Coronel Vargas"},e:["FuerzaNacional",16,["fusilero","ametrallador","francotirador","escopetero"]],civ:0,allies:1,boss:{name:"Coronel Vargas",type:"fusilero",hp:650,char:"coronel_vargas"},brief:[[Ye,"Niebla sobre el p\xE1ramo y un peque\xF1o puente de piedra donde una vez se gan\xF3 la independencia."],[xr,"Aqu\xED empez\xF3 este pa\xEDs, guerrillero. Y aqu\xED se acaba tu historia."],[Bt,"Ceniza, mis soldados no saben que Vargas es corrupto. No los mates si puedes evitarlo."]],choice:{who:Bt,text:"Si capturamos a Vargas vivo, puede declarar contra V\xE9lez.",opts:[{t:"Lo quiero vivo. Que hable en un juicio.",hum:6,honor:6,fac:{FuerzaNacional:10},note:"Decid\xED entregar a Vargas a la justicia."},{t:"Vargas firm\xF3 la lista de mi pueblo. Se acaba hoy.",hum:-6,fac:{FrenteAmazonico:6,FuerzaNacional:-6},mod:"municion",note:"Fui a matar a Vargas."}]},outro:[[xr,"(herido) V\xE9lez... me va a matar de todas formas... La muchacha... est\xE1 en Guatavita... con Salcedo. Corran."]]},{id:"CUN",dept:"Cundinamarca",capital:"Bogot\xE1 (sede)",chapter:5,biome:"paramo",time:"noche",weather:"lluvia",landmark:"guatavita",skull:5,title:"La Laguna Sagrada",obj:{type:"rescatar",n:1},e:["Halcones",18,["fusilero","escopetero","ametrallador","francotirador"]],civ:0,allies:1,rescueLucia:!0,boss:{name:"Buitre Salcedo",type:"escopetero",hp:700,char:"buitre_salcedo"},brief:[[Ye,"La laguna de Guatavita, redonda como un espejo negro bajo la lluvia. En la orilla, una base de Los Halcones."],[O_,"(meg\xE1fono) \xA1Ceniza! Tu hermana est\xE1 aqu\xED. Ven por ella... si te atreves."],[Ct,"Hermano, es una trampa. Lo s\xE9. Pero voy contigo."]],choice:{who:Ct,text:"Si las cosas salen mal... \xBFa qui\xE9n salvo primero, a Luc\xEDa o a ti?",opts:[{t:"A Luc\xEDa. Siempre a Luc\xEDa.",hum:6,honor:4,mod:"aliado",note:"Le ped\xED a Marcos salvar primero a Luc\xEDa."},{t:"Nadie se queda atr\xE1s. Ni t\xFA, Flaco.",honor:6,mod:"botiquin",note:"Promet\xED que nadie se quedaba atr\xE1s."}]},outro:[[z_,"\xBF...Hermano? \xA1Hermano! Sab\xEDa que vendr\xEDas. Yo los vi, esa noche. Vi al Senador en la finca, dando la orden."],[Qt,"Ya pas\xF3, Luc\xEDa. Ya pas\xF3. Ahora vamos a Bogot\xE1. Todo el pa\xEDs lo va a saber."]]},{id:"DC",dept:"Bogot\xE1 D.C.",capital:"Bogot\xE1",chapter:5,biome:"ciudad",time:"atardecer",weather:"lluvia",landmark:"monserrate",skull:5,final:!0,title:"La Capital Gris",obj:{type:"jefe",boss:"la guardia del Senador V\xE9lez"},e:["Halcones",20,["fusilero","escopetero","ametrallador","francotirador","sicario"]],civ:5,allies:2,heli:!0,boss:{name:"Senador V\xE9lez (guardia blindada)",type:"ametrallador",hp:900,char:"senador_velez"},brief:[[Ye,"Bogot\xE1. Lluvia fr\xEDa, cerros envueltos en niebla y la mesa de paz instalada en el centro."],[cn,"Tenemos el libro, los documentos y a Luc\xEDa. Si llegamos a la mesa, V\xE9lez cae."],[B_,"(televisi\xF3n) \u201CColombia merece paz. Y yo, Esteban V\xE9lez, la voy a firmar.\u201D"],[Bt,"Su guardia privada y un helic\xF3ptero de Los Halcones cubren el edificio. Es ahora o nunca."]],choice:{who:Ye,text:"Antes de entrar, todos te miran: Ara\xF1a, In\xE9s, Restrepo, Luc\xEDa. Y tu tel\xE9fono suena: es El Patr\xF3n.",opts:[{t:"Llevar las pruebas a la mesa de paz, a la vista de todo el pa\xEDs.",hum:15,honor:10,fac:{Civiles:15},final:"la_paz_imperfecta",note:"Eleg\xED llevar la verdad a la mesa de paz."},{t:"Entregar todo a la Capitana Restrepo y a la justicia del Estado.",honor:12,fac:{FuerzaNacional:25},final:"el_hombre_del_estado",note:"Eleg\xED entregar todo al Estado."},{t:"Hacer justicia a la manera del Frente: V\xE9lez no sale vivo.",hum:-12,fac:{FrenteAmazonico:25},final:"la_selva_lo_reclamo",note:"Eleg\xED la justicia del Frente."},{t:"Contestar a El Patr\xF3n: con el libro, el pa\xEDs es nuestro.",honor:-15,fac:{CartelDelNorte:30},final:"el_senor_del_norte",note:"Eleg\xED el poder de El Patr\xF3n."}]},outro:[[Ye,"El helic\xF3ptero cae envuelto en humo sobre los cerros. V\xE9lez, rodeado, ya no tiene a d\xF3nde huir."]]}],os={la_paz_imperfecta:{name:"La Paz Imperfecta",tone:"Esperanzador pero agridulce",color:"#e0b52c",test:s=>s.hum>=60&&s.honor>=50,text:["Las pruebas se leen en voz alta frente a las c\xE1maras. El Senador V\xE9lez sale esposado del recinto mientras la lluvia lava las escalinatas.","El acuerdo se firma meses despu\xE9s. No es perfecto: hay quienes no lo cumplen y la tierra tarda en volver a sus due\xF1os. Pero hay pueblos donde por primera vez en d\xE9cadas los ni\xF1os duermen sin o\xEDr disparos.","Luc\xEDa declara ante la Comisi\xF3n de la Verdad. La Dra. In\xE9s abre una cl\xEDnica en el Caquet\xE1. La profe Yolanda te manda una foto: todos sus muchachos, graduados.","T\xFA siembras cacao en la tierra de tus padres. Cuando te preguntan tu nombre, ya no dices \u201CCeniza\u201D."]},el_hombre_del_estado:{name:"El Hombre del Estado",tone:"Autoritario, fr\xEDo",color:"#3d6fb0",test:s=>s.fac.FuerzaNacional>=60&&s.honor>=45,text:["Entregas todo a la Capitana Restrepo. V\xE9lez cae, pero el juicio es a puerta cerrada y la verdad completa nunca llega al p\xFAblico.","Te ofrecen un indulto a cambio de servir como informante. Aceptas. Con los a\xF1os, Restrepo asciende a general y t\xFA te vuelves su sombra.","Hay orden en las carreteras. Tambi\xE9n hay silencio. Luc\xEDa vive protegida bajo otro nombre, lejos de ti.","A veces, en las noches fr\xEDas de Bogot\xE1, te preguntas si cambiaste de bando... o solo de uniforme."]},la_selva_lo_reclamo:{name:"La Selva lo Reclam\xF3",tone:"Tr\xE1gico, inevitable",color:"#4f8a34",test:s=>s.fac.FrenteAmazonico>=65&&s.hum<60,text:["V\xE9lez muere en las escalinatas del Capitolio. El pa\xEDs entero lo ve. La mesa de paz se rompe esa misma noche.","El Comandante Ara\xF1a cae meses despu\xE9s en un bombardeo. Los muchachos te miran a ti. Ahora el comandante eres t\xFA.","Luc\xEDa no te habla. In\xE9s tampoco. Marcos guarda un bal\xF3n desinflado en su equipo, por si acaso.","La selva te recibe como a uno de los suyos. Y como a todos los suyos, alg\xFAn d\xEDa te va a tragar."]},el_senor_del_norte:{name:"El Se\xF1or del Norte",tone:"Oscuro, corrupto",color:"#c43b3b",test:s=>s.fac.CartelDelNorte>=55&&s.honor<45,text:["Con el libro contable en tus manos, V\xE9lez se arrodilla. Y El Patr\xF3n sonr\xEDe: ahora el Senador trabaja para ustedes.","Las rutas del Pac\xEDfico, las dragas del Guain\xEDa, los puertos de Cartagena. Todo es tuyo cuando Don Aurelio muere \u201Cde un infarto\u201D.","Tienes fincas, helic\xF3pteros y guardaespaldas. Luc\xEDa se fue al extranjero y no contesta tus llamadas.","En el espejo de tu mansi\xF3n en Medell\xEDn ya no ves a un muchacho del Caquet\xE1. Ves a El Patr\xF3n."]},la_ceniza:{name:"La Ceniza",tone:"Nihilista, devastador",color:"#888888",test:()=>!0,text:["Nadie conf\xEDa en ti. El Frente te llama traidor, el Estado te busca, El Patr\xF3n te puso precio.","Las pruebas desaparecen en un \u201Cincendio\u201D en un archivo. V\xE9lez da otro discurso sobre la paz.","Te encuentran en una trocha del Caquet\xE1, cerca de la finca donde todo empez\xF3. Solo. Sin bando. Sin causa.","Luc\xEDa sobrevive. Ella s\xED cuenta la historia. Y en su historia, t\xFA no eres un villano: eres una v\xEDctima m\xE1s de una guerra que se come a sus hijos."]}},Yf=["la_paz_imperfecta","el_hombre_del_estado","la_selva_lo_reclamo","el_senor_del_norte","la_ceniza"],su={fusilero:{name:"Fusilero",hp:100,weapon:"ak47",speed:3.2,range:55,burst:4,cd:1.1},escopetero:{name:"Escopetero",hp:130,weapon:"remington870",speed:3.8,range:16,burst:1,cd:1.2},ametrallador:{name:"Ametrallador",hp:170,weapon:"m60",speed:2.4,range:60,burst:6,cd:1.9},francotirador:{name:"Francotirador",hp:80,weapon:"dragunov",speed:2.6,range:140,burst:1,cd:3.2},sicario:{name:"Sicario",hp:85,weapon:"mini_uzi",speed:4.2,range:28,burst:6,cd:.9}},$f={FrenteAmazonico:"ak47",FuerzaNacional:"galil",Halcones:"ak47",CartelDelNorte:"ak47"};var Zf="tierra_en_llamas_v1",au=s=>Math.max(0,Math.min(100,s)),Zl=class{constructor(){this.reset(),this.settings={sens:1,vol:.8,music:.5,quality:/Android|iPhone|iPad|Mobi/i.test(navigator.userAgent)?0:1,invertY:!1},this.load()}reset(e=!0){let t=this.settings;Object.assign(this,{started:!1,name:"Ceniza",look:{...Bi[0].look},difficulty:1,honor:50,hum:50,fac:{...nu},completed:{},journal:[],choices:{},endings:[]}),e&&t&&(this.settings=t)}load(){try{let e=localStorage.getItem(Zf);if(!e)return;let t=JSON.parse(e);Object.assign(this,t),this.settings={...this.settings,...t.settings||{}},this.fac={...nu,...t.fac||{}}}catch{}}persist(){try{let{started:e,name:t,look:n,difficulty:i,honor:a,hum:r,fac:l,completed:o,journal:c,choices:u,endings:h,settings:d}=this;localStorage.setItem(Zf,JSON.stringify({started:e,name:t,look:n,difficulty:i,honor:a,hum:r,fac:l,completed:o,journal:c,choices:u,endings:h,settings:d}))}catch{}}applyKarma(e={}){if(e.honor&&(this.honor=au(this.honor+e.honor)),e.hum&&(this.hum=au(this.hum+e.hum)),e.fac)for(let[t,n]of Object.entries(e.fac))this.fac[t]=au((this.fac[t]??0)+n)}unlockedWeapons(){let e=[...qf];for(let t of jt)t.unlock&&this.completed[t.id]&&!e.includes(t.unlock)&&e.push(t.unlock);return e.sort((t,n)=>Rt[t].slot-Rt[n].slot)}levelIndexAvailable(e){return e===0||!!this.completed[jt[e-1].id]}nextLevelIndex(){let e=jt.findIndex(t=>!this.completed[t.id]);return e<0?jt.length-1:e}get progress(){return Object.keys(this.completed).length}};var jl=class{constructor(e){this.canvas=e,this.keys=new Set,this.pressed=new Set,this.move={x:0,y:0},this.lookDX=0,this.lookDY=0,this.fire=!1,this.aim=!1,this.interact=!1,this.sprint=!1,this.aimToggle=!1,this.enabled=!1,this.sens=1,this.invertY=!1,this.isTouch="ontouchstart"in window||navigator.maxTouchPoints>0,this.usingTouch=!1,this._bindKeyboard(),this._bindMouse(),this.touchUI=document.getElementById("touch"),this._bindTouch()}consume(e){return this.pressed.has(e)?(this.pressed.delete(e),!0):!1}takeLook(){let e=[this.lookDX,this.lookDY];return this.lookDX=this.lookDY=0,e}reset(){this.keys.clear(),this.pressed.clear(),this.fire=this.aim=this.interact=this.sprint=!1,this.aimToggle=!1,this.move.x=this.move.y=0,this.lookDX=this.lookDY=0}_bindKeyboard(){let e={KeyR:"reload",Space:"jump",KeyC:"crouch",ControlLeft:"crouch",KeyG:"grenade",KeyQ:"next",KeyH:"medkit",Escape:"pause",KeyP:"pause",KeyM:"map",Tab:"map",KeyV:"shoulder",KeyF:"melee",KeyB:"firemode"};window.addEventListener("keydown",t=>{t.target&&(t.target.tagName==="INPUT"||t.target.tagName==="TEXTAREA")||(this.usingTouch=!1,this.keys.has(t.code)||(e[t.code]&&this.pressed.add(e[t.code]),/^Digit[0-9]$/.test(t.code)&&this.pressed.add("slot"+(t.code==="Digit0"?10:+t.code.slice(5))),t.code==="Enter"&&this.pressed.add("enter")),this.keys.add(t.code),t.code==="KeyE"&&(this.interact=!0),["Tab","Space","ArrowUp","ArrowDown"].includes(t.code)&&this.enabled&&t.preventDefault(),this._kbMove())}),window.addEventListener("keyup",t=>{this.keys.delete(t.code),t.code==="KeyE"&&(this.interact=!1),this._kbMove()}),window.addEventListener("blur",()=>{this.keys.clear(),this.fire=!1,this.interact=!1,this._kbMove()})}_kbMove(){if(this.usingTouch)return;let e=this.keys;this.move.x=(e.has("KeyD")||e.has("ArrowRight")?1:0)-(e.has("KeyA")||e.has("ArrowLeft")?1:0),this.move.y=(e.has("KeyW")||e.has("ArrowUp")?1:0)-(e.has("KeyS")||e.has("ArrowDown")?1:0),this.sprint=e.has("ShiftLeft")||e.has("ShiftRight")}_bindMouse(){let e=this.canvas;e.addEventListener("mousedown",t=>{if(this.enabled){if(this.usingTouch=!1,document.pointerLockElement!==e){try{let n=e.requestPointerLock();n&&n.catch&&n.catch(()=>{})}catch{}return}t.button===0&&(this.fire=!0),t.button===2&&(this.aim=!0)}}),window.addEventListener("mouseup",t=>{t.button===0&&(this.fire=!1),t.button===2&&(this.aim=!1)}),e.addEventListener("contextmenu",t=>t.preventDefault()),window.addEventListener("mousemove",t=>{!this.enabled||document.pointerLockElement!==e||(this.lookDX+=t.movementX*.0022*this.sens,this.lookDY+=t.movementY*.0022*this.sens*(this.invertY?-1:1))}),e.addEventListener("wheel",t=>{this.enabled&&this.pressed.add(t.deltaY>0?"next":"prev")},{passive:!0}),document.addEventListener("pointerlockchange",()=>{document.pointerLockElement!==e&&this.enabled&&!this.usingTouch&&!this.isTouch&&this.pressed.add("lockLost")})}exitPointer(){document.pointerLockElement&&document.exitPointerLock()}_bindTouch(){let e=this.touchUI;if(!e)return;let t=e.querySelector("#joy"),n=e.querySelector("#joyKnob"),i=e.querySelector("#lookZone"),a=null,r=0,l=0,o=null,c=0,u=0,h=55,d=(_,m)=>{let g=_-r,y=m-l,T=Math.hypot(g,y);T>h&&(g=g/T*h,y=y/T*h),n.style.transform=`translate(${g}px, ${y}px)`,this.move.x=g/h,this.move.y=-y/h,this.sprint=T>h*1.25};t.addEventListener("touchstart",_=>{_.preventDefault(),this.usingTouch=!0;let m=_.changedTouches[0];a=m.identifier;let g=t.getBoundingClientRect();r=g.left+g.width/2,l=g.top+g.height/2,d(m.clientX,m.clientY)},{passive:!1});let f=_=>{o=_.identifier,c=_.clientX,u=_.clientY};i.addEventListener("touchstart",_=>{_.preventDefault(),this.usingTouch=!0,f(_.changedTouches[0])},{passive:!1}),window.addEventListener("touchmove",_=>{for(let m of _.changedTouches)if(m.identifier===a)d(m.clientX,m.clientY);else if(m.identifier===o||this._btnLook.has(m.identifier)){let g=this._btnLook.get(m.identifier)||{x:c,y:u},y=m.clientX-g.x,T=m.clientY-g.y,M=.0052*this.sens*(this.aim||this.aimToggle?.55:1);this.lookDX+=y*M,this.lookDY+=T*M*(this.invertY?-1:1),m.identifier===o?(c=m.clientX,u=m.clientY):this._btnLook.set(m.identifier,{x:m.clientX,y:m.clientY})}this.enabled&&_.cancelable&&_.preventDefault()},{passive:!1});let p=_=>{for(let m of _.changedTouches)m.identifier===a&&(a=null,n.style.transform="",this.move.x=this.move.y=0,this.sprint=!1),m.identifier===o&&(o=null),this._btnLook.delete(m.identifier)};window.addEventListener("touchend",p),window.addEventListener("touchcancel",p),this._btnLook=new Map,e.querySelectorAll("[data-btn]").forEach(_=>{let m=_.dataset.btn;_.addEventListener("touchstart",y=>{y.preventDefault(),y.stopPropagation(),this.usingTouch=!0,_.classList.add("on");let T=y.changedTouches[0];m==="fire"?(this.fire=!0,this._btnLook.set(T.identifier,{x:T.clientX,y:T.clientY})):m==="aim"?this.aimToggle=!this.aimToggle:m==="interact"?this.interact=!0:this.pressed.add(m)},{passive:!1});let g=y=>{_.classList.remove("on"),m==="fire"&&(this.fire=!1),m==="interact"&&(this.interact=!1);for(let T of y.changedTouches)this._btnLook.delete(T.identifier)};_.addEventListener("touchend",g),_.addEventListener("touchcancel",g)})}showTouch(e){this.touchUI&&(this.touchUI.style.display=e&&this.isTouch?"block":"none"),document.body.classList.toggle("touch",this.isTouch)}};function Jf(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),a={},r={},l=s[0].morphTargetsRelative,o=new Tt;o.morphTargetsRelative=l;let c=0;for(let u=0;u<s.length;++u){let h=s[u],d=0,f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in h.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(h.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(l!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in h.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[p].length!==s[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(h.morphAttributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;o.addGroup(c,p,u),c+=p}}if(t){let u=0,h=[];for(let d=0;d<s.length;++d){let f=s[d].index;for(let p=0;p<f.count;++p)h.push(f.getX(p)+u);u+=s[d].attributes.position.count}o.setIndex(h)}for(let u in a){let h=jf(a[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;o.setAttribute(u,h)}for(let u in r){let h=r[u][0].length;if(h!==0){o.morphAttributes=o.morphAttributes||{},o.morphAttributes[u]=[];for(let d=0;d<h;++d){let f=[];for(let _=0;_<r[u].length;++_)f.push(r[u][_][d]);let p=jf(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;o.morphAttributes[u].push(p)}}}return o}function jf(s){let e,t,n,i=-1,a=0;for(let c=0;c<s.length;++c){let u=s[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let h=u.isInterleavedBufferAttribute?mn:u.gpuType;if(i===-1&&(i=h),i!==h)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=u.count*t}let r=new e(a),l=new Dt(r,t,n),o=0;for(let c=0;c<s.length;++c){let u=s[c];if(u.isInterleavedBufferAttribute){let h=o/t;for(let d=0,f=u.count;d<f;d++)for(let p=0;p<t;p++){let _=u.getComponent(d,p);l.setComponent(d+h,p,_)}}else r.set(u.array,o);o+=u.count*t}return i!==void 0&&(l.gpuType=i),l}var k_=new Float64Array(1),Z2=new Int32Array(k_.buffer);var wt=new Zt({vertexColors:!0}),ip=new Zt({vertexColors:!0,side:_n}),ls=new Le,Kf=new ht,Qf=new xn,ep=new En,tp=new N,np=new N;function I(s,e,t=0,n=0,i=0,a=0,r=0,l=0,o=1,c=1,u=1){let h=s.index?s.toNonIndexed():s.clone();ep.set(a,r,l),Qf.setFromEuler(ep),np.set(t,n,i),tp.set(o,c,u),Kf.compose(np,Qf,tp),h.applyMatrix4(Kf),ls.set(e);let d=h.attributes.position.count,f=new Float32Array(d*3);for(let p=0;p<d;p++)f[p*3]=ls.r,f[p*3+1]=ls.g,f[p*3+2]=ls.b;return h.setAttribute("color",new Dt(f,3)),h.attributes.uv&&h.deleteAttribute("uv"),h}function We(s){let e=Jf(s,!1);return e.computeBoundingSphere(),e}var Y=(s,e,t)=>new ti(s,e,t),Ke=(s,e,t,n=8)=>new zn(s,e,t,n),en=(s,e,t=8)=>new ni(s,e,t),Ft=(s,e=1)=>new ja(s,e);function zi(s,e){return ls.set(s),ls.multiplyScalar(e),ls.getHex()}function H_(s){let e=[];switch(s){case"machete":e.push(I(Y(.04,.1,.14),2759184,0,0,.02)),e.push(I(Y(.012,.08,.55),12107460,0,.01,-.33)),e.push(I(Y(.012,.05,.12),12107460,0,.025,-.62,.3,0,0));break;case"beretta92":e.push(I(Y(.04,.06,.2),1842204,0,.05,-.06)),e.push(I(Y(.035,.12,.05),2763306,0,-.02,.02,.25,0,0)),e.push(I(Ke(.012,.012,.06),3816768,0,.06,-.18,Math.PI/2,0,0));break;case"remington870":e.push(I(Y(.06,.08,.5),1842204,0,.04,-.2)),e.push(I(Ke(.022,.022,.55),3816768,0,.07,-.55,Math.PI/2,0,0)),e.push(I(Ke(.03,.03,.25),6963234,0,.02,-.5,Math.PI/2,0,0)),e.push(I(Y(.05,.12,.32),6963234,0,-.02,.18,-.15,0,0));break;case"dragunov":e.push(I(Y(.05,.08,.6),6963234,0,.03,-.2)),e.push(I(Ke(.014,.014,.6),3816768,0,.06,-.75,Math.PI/2,0,0)),e.push(I(Y(.04,.16,.06),1842204,0,-.06,-.08,.2,0,0)),e.push(I(Ke(.025,.025,.24),1842204,0,.14,-.15,Math.PI/2,0,0)),e.push(I(Y(.04,.14,.3),6963234,0,-.01,.2));break;case"m60":e.push(I(Y(.09,.12,.6),1842204,0,.04,-.2)),e.push(I(Ke(.022,.022,.55),3816768,0,.06,-.75,Math.PI/2,0,0)),e.push(I(Y(.12,.1,.12),4868650,.08,-.04,-.1)),e.push(I(Y(.06,.12,.3),1842204,0,0,.22)),e.push(I(Ke(.01,.01,.3),3816768,.05,-.12,-.6,.6,0,0));break;case"rpg7":e.push(I(Ke(.04,.04,1),4872762,0,.06,-.2,Math.PI/2,0,0)),e.push(I(en(.07,.25),5925434,0,.06,-.85,-Math.PI/2,0,0)),e.push(I(Ke(.05,.08,.15),1842204,0,.06,.35,Math.PI/2,0,0)),e.push(I(Y(.03,.12,.04),1842204,0,-.04,-.1));break;case"mini_uzi":e.push(I(Y(.05,.1,.28),1842204,0,.04,-.08)),e.push(I(Y(.035,.2,.04),2763306,0,-.08,-.04)),e.push(I(Ke(.012,.012,.08),3816768,0,.06,-.26,Math.PI/2,0,0));break;case"galil":case"m4a1":{let a=s==="galil"?2829099:2763304;e.push(I(Y(.06,.1,.5),a,0,.04,-.15)),e.push(I(Ke(.015,.015,.35),3816768,0,.06,-.55,Math.PI/2,0,0)),e.push(I(Y(.04,.16,.06),1842204,0,-.07,-.18,.15,0,0)),e.push(I(Y(.045,.12,.05),1842204,0,-.04,.02,.3,0,0)),e.push(I(Y(.05,.1,.24),1842204,0,.01,.22)),e.push(I(Y(.02,.05,.12),1842204,0,.12,-.12));break}default:e.push(I(Y(.06,.09,.42),3026478,0,.04,-.12)),e.push(I(Y(.065,.06,.25),6963234,0,.02,-.4)),e.push(I(Ke(.015,.015,.3),3816768,0,.07,-.6,Math.PI/2,0,0)),e.push(I(Y(.04,.2,.06),3811866,0,-.1,-.16,.35,0,0)),e.push(I(Y(.04,.11,.05),6963234,0,-.05,.03,.3,0,0)),e.push(I(Y(.05,.1,.28),6963234,0,0,.22,-.08,0,0))}return We(e)}var ru={};function ou(s){ru[s]||(ru[s]=H_(s));let e=new Ve(ru[s],wt);return e.userData.weaponId=s,e}var lu={machete:-.6,beretta92:-.2,remington870:-.82,dragunov:-1.05,m60:-1.02,rpg7:-.95,mini_uzi:-.3,galil:-.72,m4a1:-.72,ak47:-.75};function na(s={}){let e=s.skin??10118724,t=s.top??4876851,n=s.pants??2964002,i=s.hair??1446416,a=s.hatColor??3355443,r=s.heavy?1.18:s.slim?.88:1,l=1709586,o=new Jt,c=[];switch(c.push(I(Y(.46*r,.58,.26*r),t,0,.29,0)),s.camo&&(c.push(I(Y(.2,.14,.02),zi(t,.75),-.1,.4,.135)),c.push(I(Y(.16,.12,.02),zi(t,1.25),.12,.18,.135))),c.push(I(Y(.48*r,.1,.28*r),zi(n,.8),0,.02,0)),c.push(I(Y(.12,.08,.12),e,0,.62,0)),c.push(I(Y(.24,.27,.25),e,0,.8,0)),c.push(I(Y(.05,.03,.02),1118481,-.06,.83,-.126)),c.push(I(Y(.05,.03,.02),1118481,.06,.83,-.126)),c.push(I(Y(.04,.06,.04),zi(e,.9),0,.77,-.135)),s.glasses&&c.push(I(Y(.2,.05,.02),328965,0,.83,-.135)),s.mustache&&c.push(I(Y(.12,.03,.02),i,0,.73,-.13)),s.beard&&c.push(I(Y(.25,.1,.06),i,0,.7,-.11)),c.push(I(Y(.26,.08,.27),i,0,.95,.005)),c.push(I(Y(.26,.2,.05),i,0,.84,.12)),s.longHair&&c.push(I(Y(.27,.36,.08),i,0,.72,.14)),s.hat){case"boina":c.push(I(Ke(.15,.16,.06,10),a,.02,1,0,0,0,-.15));break;case"gorra":c.push(I(Y(.27,.08,.27),a,0,.99,0)),c.push(I(Y(.22,.02,.12),a,0,.96,-.18));break;case"casco":c.push(I(Ft(.17,1),a,0,.97,0,0,0,0,1,.75,1.05));break;case"quepis":c.push(I(Ke(.14,.13,.1,10),a,0,1.01,0)),c.push(I(Y(.2,.02,.1),1118481,0,.97,-.15));break;case"panoleta":c.push(I(Y(.27,.07,.27),a,0,.98,0)),c.push(I(Y(.06,.16,.04),a,.05,.88,.15,.3));break;case"aguadeno":case"vueltiao":c.push(I(Ke(.3,.3,.02,14),a,0,.98,0)),c.push(I(Ke(.13,.15,.14,10),a,0,1.05,0)),c.push(I(Ke(.155,.155,.03,10),1710618,0,1,0));break;case"corona":c.push(I(Ke(.16,.14,.08,10),a,0,1,0));for(let y=0;y<6;y++)c.push(I(Y(.03,.18,.01),y%2?14729248:2130128,Math.sin(y)*.12,1.1,Math.cos(y)*.12-.02,0,y,0));break;case"turbante":c.push(I(Ft(.16,1),a,0,1,.02,0,0,0,1.05,.8,1.05));break}s.extra==="canana"&&c.push(I(Y(.06,.7,.29*r),6969898,0,.32,0,0,0,.7)),s.extra==="mochila"&&c.push(I(Y(.34,.4,.16),4864546,0,.32,.2)),s.extra==="cruz"&&(c.push(I(Y(.1,.03,.01),13378082,.12,.45,-.135)),c.push(I(Y(.03,.1,.01),13378082,.12,.45,-.135))),s.extra==="corbata"&&(c.push(I(Y(.18,.5,.01),15790320,0,.32,-.133)),c.push(I(Y(.05,.4,.01),7999504,0,.36,-.14))),s.extra==="cadena"&&c.push(I(Y(.18,.02,.01),14200880,0,.5,-.135)),s.vest&&c.push(I(Y(.48*r,.4,.3*r),s.vest,0,.32,0));let u=new Ve(We(c),wt);u.position.y=.95,o.add(u);let h=y=>{let T=We([I(Y(.13,.32,.13),t,0,-.16,0),I(Y(.12,.28,.12),s.sleeves===!1?e:zi(t,.92),0,-.44,0),I(Y(.1,.1,.1),e,0,-.62,0)]),M=new Ve(T,wt);return M.position.set(y*(.3*r),.52,0),u.add(M),M},d=h(-1),f=h(1),p=y=>{let T=We([I(Y(.17,.46,.18),n,0,-.23,0),I(Y(.15,.4,.16),zi(n,.92),0,-.66,0),I(Y(.16,.1,.26),l,0,-.9,-.04)]),M=new Ve(T,wt);return M.position.set(y*.12*r,.95,0),o.add(M),M},_=p(-1),m=p(1);s.female&&s.longHair;let g=new Jt;return g.position.set(.1,.46,-.32),u.add(g),o.userData={torso:u,armL:d,armR:f,legL:_,legR:m,mount:g,weapon:null,anim:0},o.rotation.order="YXZ",o}function cs(s,e){let t=s.userData;t.weapon&&(t.weapon.parent&&t.weapon.parent.remove(t.weapon),t.weapon=null),e?(t.weapon=ou(e),t.weaponId=e,e==="machete"?(t.weapon.position.set(0,-.64,-.04),t.armR.add(t.weapon)):(t.weapon.position.set(0,0,0),t.mount.add(t.weapon))):t.weaponId=null}function yr(s,e,t,n,i=0){let a=s.userData;a.anim+=e*(t*2.2+.001);let r=Math.sin(a.anim),l=Math.min(1,t/4)*.7,{torso:o,armL:c,armR:u,legL:h,legR:d,mount:f}=a,p=n==="crouch"||n==="kneel"||n==="cower";h.rotation.x=r*l,d.rotation.x=-r*l,o.position.y=p?.62:.95+Math.abs(Math.cos(a.anim))*.03*l,h.position.y=d.position.y=p?.62:.95,p&&(h.rotation.x=-1.3,d.rotation.x=n==="kneel"?.2:-1.1),o.rotation.x=p?.15:0;let _=!!a.weapon&&a.weaponId!=="machete";if(n==="surrender"){c.rotation.set(Math.PI,0,-.25),u.rotation.set(Math.PI,0,.25),a.weapon&&(a.weapon.visible=!1);return}if(n==="kneel"||n==="cower"){c.rotation.set(.4,0,.3),u.rotation.set(.4,0,-.3),n==="cower"&&(c.rotation.set(2.6,0,.4),u.rotation.set(2.6,0,-.4));return}if(a.weapon&&(a.weapon.visible=!0),_){let m=Math.PI/2+i;u.rotation.set(m-.12,0,-.18),c.rotation.set(m-.05,0,.62),f.rotation.x=i}else c.rotation.set(-r*l*.8,0,.05),u.rotation.set(r*l*.8-(a.swing||0),0,-.05),f.rotation.x=0}function sp(s,e=Math.random){let t=[];switch(s){case"ceiba":{t.push(I(Ke(.45,.8,12,7),6969928,0,6,0));for(let l=0;l<4;l++)t.push(I(Y(.25,1.4,1.6),6969928,0,.7,0,0,l*Math.PI/2,0));t.push(I(Ft(4.5,0),3037730,0,13,0,0,0,0,1.3,.45,1.3)),t.push(I(Ft(3.2,0),4160044,2,14,1,0,0,0,1.2,.5,1.2)),t.push(I(Ft(3,0),4160044,-2,13.6,-1.5,0,0,0,1.2,.5,1.2));break}case"palma":case"coco":case"moriche":{let l=s==="moriche"?11:s==="coco"?8:7,o=s==="coco"?.18:.05;for(let h=0;h<5;h++)t.push(I(Ke(.18,.24,l/5+.1,6),8022608,o*h*l/5,l/10+h*l/5,0,0,0,-o));let c=o*l,u=l;for(let h=0;h<8;h++){let d=h/8*Math.PI*2;t.push(I(Y(.5,.04,2.6),h%2?4160044:5937720,c+Math.sin(d)*1.2,u-.3,Math.cos(d)*1.2,.45,d,0))}s==="coco"&&t.push(I(Ft(.35,0),6965792,c,u-.4,.2)),s==="moriche"&&t.push(I(Ft(1.2,0),4160044,c,u+.2,0,0,0,0,1,.6,1));break}case"palma_cera":{t.push(I(Ke(.2,.28,24,6),14209216,0,12,0));for(let l=0;l<7;l++){let o=l/7*Math.PI*2;t.push(I(Y(.4,.04,2.4),4160044,Math.sin(o)*1.1,23.8,Math.cos(o)*1.1,.5,o,0))}break}case"pino":t.push(I(Ke(.2,.3,3,6),5914672,0,1.5,0)),t.push(I(en(2.2,4,7),3037730,0,4.5,0)),t.push(I(en(1.6,3.4,7),4160044,0,6.6,0)),t.push(I(en(1,2.4,7),4160044,0,8.3,0));break;case"cafeto":t.push(I(Ft(1,0),3041834,0,1,0,0,0,0,1,1.1,1));for(let l=0;l<5;l++)t.push(I(Ft(.09,0),12591136,Math.sin(l*2)*.8,.8+l%3*.3,Math.cos(l*2)*.8));break;case"platano":t.push(I(Ke(.18,.25,2.5,6),8030784,0,1.25,0));for(let l=0;l<6;l++){let o=l/6*Math.PI*2;t.push(I(Y(.6,.03,2),5937720,Math.sin(o)*.9,2.6,Math.cos(o)*.9,.6,o,0))}break;case"frailejon":t.push(I(Ke(.22,.26,1.4,6),5917242,0,.7,0)),t.push(I(Ft(.6,0),10528888,0,1.6,0,0,0,0,1,.7,1)),t.push(I(en(.1,.7,4),14729264,.3,2.1,0));break;case"cactus":t.push(I(Ke(.25,.3,3.5,7),4880954,0,1.75,0)),t.push(I(Ke(.15,.15,1.2,6),4880954,.45,2,0)),t.push(I(Ke(.15,.15,.6,6),4880954,.3,1.5,0,0,0,1.2)),t.push(I(Ke(.14,.14,1,6),4880954,-.4,2.4,0)),t.push(I(Ke(.14,.14,.5,6),4880954,-.25,1.95,0,0,0,-1.2));break;case"trupillo":t.push(I(Ke(.12,.2,2,5),6967360,0,1,0,0,0,.2)),t.push(I(Ft(1.6,0),8030784,.4,2.4,0,0,0,0,1.3,.5,1.3));break;case"arbol_urbano":t.push(I(Ke(.15,.22,2.5,6),5914672,0,1.25,0)),t.push(I(Ft(1.6,0),4160044,0,3.4,0));break;default:t.push(I(Ft(1,0),4160044,0,.6,0,0,0,0,1.3,.8,1.3)),t.push(I(Ft(.7,0),5937720,.5,.9,.3));break}return We(t)}var ap={ceiba:.9,palma:.3,coco:.3,moriche:.3,palma_cera:.35,pino:.4,cafeto:0,platano:.3,frailejon:.3,cactus:.35,trupillo:.25,arbol_urbano:.3,arbusto:0},rp={ceiba:16,palma:8,coco:9,moriche:12,palma_cera:25,pino:9,cafeto:2,platano:3,frailejon:2,cactus:3.5,trupillo:3,arbol_urbano:4.5,arbusto:1.5};function op(s=1){return We([I(Ft(s,0),6973024,0,s*.5,0,.3,.5,0,1.2,.8,1)])}function ia(s,e,t,n,i,a={}){let r=[];r.push(I(Y(s,t,e),n,0,t/2,0));let l=a.lit?16767120:2765888,o=Math.max(1,Math.round(t/3));for(let c=0;c<o;c++){let u=1.6+c*3;if(u>t-.6)break;for(let h=-s/2+1.2;h<s/2-.6;h+=2.2)r.push(I(Y(.9,1.1,.06),l,h,u,e/2+.02)),r.push(I(Y(.9,1.1,.06),l,h,u,-e/2-.02))}if(r.push(I(Y(1.1,2.1,.08),4860440,0,1.05,e/2+.03)),a.flat)r.push(I(Y(s+.3,.3,e+.3),zi(n,.8),0,t+.15,0));else{let c=new zn(.01,Math.max(s,e)*.75,1.6,4,1);r.push(I(c,i,0,t+.8,0,0,Math.PI/4,0,s/Math.max(s,e)*1.05,1,e/Math.max(s,e)*1.05))}return a.balcony&&r.push(I(Y(s*.6,.15,1),6961696,0,3.2,e/2+.5)),We(r)}function lp(s=3,e=3,t=10521184,n=12099680){return We([I(Ke(s,s,e,10),t,0,e/2,0),I(en(s*1.35,e*1.3,10),n,0,e+e*.6,0),I(Y(1,1.8,.2),2759184,0,.9,s)])}function cu(s=3820074){return We([I(Ke(.01,2.2,2.2,4),s,0,1.1,0,0,Math.PI/4,0,1.4,1,1),I(Y(.1,2.3,.1),5914672,0,1.15,0)])}function hu(s=6,e=5,t=9067066,n=9079434){let i=[];for(let a of[-1,1])for(let r of[-1,1])i.push(I(Y(.25,3,.25),4861984,a*(s/2-.3),1.5,r*(e/2-.3)));return i.push(I(Y(s,.25,e),6965802,0,3,0)),i.push(I(Y(s,2.4,e),t,0,4.3,0)),i.push(I(Y(s+.8,.12,e+.8),n,0,5.7,0,0,0,.12)),i.push(I(Y(1,1.8,.1),2759184,0,4,e/2+.02)),We(i)}function cp(){return We([I(Y(1.2,1.2,1.2),8018480,0,.6,0),I(Y(1.2,1.2,1.2),6965800,1.3,.6,.1,0,.2,0),I(Y(1.1,1.1,1.1),8018480,.6,1.75,0,0,.5,0)])}function hp(){let s=[];for(let e=0;e<5;e++)for(let t=0;t<2;t++)s.push(I(Y(.7,.35,.45),10127962,-1.5+e*.72+t*.3,.18+t*.36,0));return We(s)}function up(s=3824186){return We([I(Ke(.35,.35,1,10),s,0,.5,0),I(Ke(.36,.36,.06,10),2236962,0,.75,0),I(Ke(.36,.36,.06,10),2236962,0,.25,0)])}function Jl(s=3820074){let e=[];e.push(I(Y(2,.9,4.2),s,0,1,0)),e.push(I(Y(1.9,.7,1.8),zi(s,.9),0,1.8,.4)),e.push(I(Y(1.8,.55,.06),8954032,0,1.85,-.52));for(let t of[-1,1])for(let n of[-1.3,1.4])e.push(I(Ke(.45,.45,.35,10),1118481,t*1,.45,n,0,0,Math.PI/2));return e.push(I(Y(.3,.2,.05),16777164,-.6,1.2,-2.12)),e.push(I(Y(.3,.2,.05),16777164,.6,1.2,-2.12)),We(e)}function uu(s=6957610){let e=[];e.push(I(Y(2.4,1.9,2.2),s,0,1.6,-2.8)),e.push(I(Y(2.2,.6,.06),8954032,0,2.1,-3.92)),e.push(I(Y(2.5,2.2,5.2),5921354,0,1.9,1));for(let t of[-1,1])for(let n of[-2.8,0,2.6])e.push(I(Ke(.55,.55,.4,10),1118481,t*1.15,.55,n,0,0,Math.PI/2));return We(e)}function dp(s=8018490){return We([I(Y(1.6,.6,7),s,0,.3,0),I(en(.8,1.6,4),s,0,.3,-4.2,-Math.PI/2,Math.PI/4,0,1,1,.4),I(Y(.4,.5,.5),2236962,0,.7,3.2)])}function fp(){let s=new Jt,e=new Ve(We([I(Ft(1.6,1),3815994,0,0,0,0,0,0,1,.9,1.6),I(Y(.5,.5,6),3815994,0,.3,4.5),I(Y(.1,1.4,.8),3815994,0,1,7.4),I(Ft(1,1),2241348,0,.3,-1.6,0,0,0,1,.8,.9),I(Y(.1,.1,3),1118481,-1,-1.5,0),I(Y(.1,.1,3),1118481,1,-1.5,0),I(Y(.1,.6,.1),1118481,-1,-1.2,0),I(Y(.1,.6,.1),1118481,1,-1.2,0),I(Y(.4,.12,.7),1118481,-1.6,-.4,-.5),I(Y(.4,.12,.7),1118481,1.6,-.4,-.5)]),wt),t=new Ve(We([I(Y(11,.06,.35),1381653,0,0,0),I(Y(.35,.06,11),1381653,0,0,0),I(Ke(.15,.15,.5),1381653,0,-.2,0)]),wt);t.position.y=1.55;let n=new Ve(We([I(Y(.05,2,.2),1381653,0,0,0)]),wt);return n.position.set(.3,1,7.4),s.add(e,t,n),s.userData={rotor:t,tail:n},s}function Kl(s,e){let t=document.createElement("canvas");t.width=t.height=96;let n=t.getContext("2d"),i=r=>"#"+r.toString(16).padStart(6,"0");if(n.fillStyle="#1b1b1b",n.fillRect(0,0,96,96),!s)return n.fillStyle="#c8a050",n.font="bold 44px sans-serif",n.textAlign="center",n.fillText((e||"?")[0],48,64),t.toDataURL();n.fillStyle=i(s.top??4876851),n.fillRect(14,70,68,30),n.fillStyle=i(s.skin??10118724),n.fillRect(40,58,16,14),n.fillRect(26,18,44,46),n.fillStyle=i(s.hair??1118481),n.fillRect(26,14,44,10),s.longHair&&(n.fillRect(20,20,8,50),n.fillRect(68,20,8,50)),n.fillStyle="#111",n.fillRect(34,36,8,5),n.fillRect(54,36,8,5),s.glasses&&n.fillRect(30,34,36,8),s.beard&&(n.fillStyle=i(s.hair??1118481),n.fillRect(26,52,44,12)),s.mustache&&(n.fillStyle=i(s.hair??1118481),n.fillRect(38,50,20,4));let a=i(s.hatColor??3355443);if((s.hat==="boina"||s.hat==="panoleta"||s.hat==="gorra"||s.hat==="quepis"||s.hat==="casco")&&(n.fillStyle=a,n.fillRect(22,8,52,14),s.hat==="gorra"&&n.fillRect(22,20,30,5)),(s.hat==="aguadeno"||s.hat==="vueltiao")&&(n.fillStyle=a,n.fillRect(8,16,80,6),n.fillRect(28,2,40,16),n.fillStyle="#111",n.fillRect(28,12,40,4)),s.hat==="corona"){n.fillStyle=a,n.fillRect(24,10,48,8);for(let r=0;r<6;r++)n.fillStyle=r%2?"#e0c020":"#2080d0",n.fillRect(26+r*8,0,4,12)}return s.hat==="turbante"&&(n.fillStyle=a,n.beginPath(),n.ellipse(48,14,28,14,0,0,Math.PI*2),n.fill()),s.extra==="corbata"&&(n.fillStyle="#eee",n.fillRect(40,72,16,24),n.fillStyle="#7a1010",n.fillRect(45,72,6,24)),t.toDataURL()}var Mt=null,Pn=null,Wn=null,li=null,ec=null,tc=[],Ql=null,nc={vol:.8,music:.5};function sa(){if(Mt){Mt.state==="suspended"&&Mt.resume();return}try{Mt=new(window.AudioContext||window.webkitAudioContext),Pn=Mt.createGain(),Pn.gain.value=nc.vol,Pn.connect(Mt.destination),Wn=Mt.createGain(),Wn.connect(Pn),li=Mt.createGain(),li.gain.value=nc.music*.5,li.connect(Pn),ec=Mt.createBuffer(1,Mt.sampleRate*2,Mt.sampleRate);let s=ec.getChannelData(0);for(let e=0;e<s.length;e++)s[e]=Math.random()*2-1}catch{Mt=null}}function mp(s,e){nc.vol=s,nc.music=e,Pn&&(Pn.gain.value=s),li&&(li.gain.value=e*.5)}function gn(s,e,t,n,i,a=.001,r=Wn,l=0){if(!Mt)return;let o=Mt.currentTime+l,c=Mt.createBufferSource();c.buffer=ec,c.playbackRate.value=.8+Math.random()*.4;let u=Mt.createBiquadFilter();u.type=e,u.frequency.value=t,u.Q.value=n;let h=Mt.createGain();return h.gain.setValueAtTime(1e-4,o),h.gain.exponentialRampToValueAtTime(i,o+a),h.gain.exponentialRampToValueAtTime(1e-4,o+s),c.connect(u),u.connect(h),h.connect(r),c.start(o,Math.random()),c.stop(o+s+.05),{f:u,g:h,t:o}}function tn(s,e,t="sine",n=.2,i=null,a=Wn,r=0){if(!Mt)return;let l=Mt.currentTime+r,o=Mt.createOscillator();o.type=t,o.frequency.setValueAtTime(s,l),i&&o.frequency.exponentialRampToValueAtTime(i,l+e);let c=Mt.createGain();c.gain.setValueAtTime(1e-4,l),c.gain.exponentialRampToValueAtTime(n,l+.005),c.gain.exponentialRampToValueAtTime(1e-4,l+e),o.connect(c),c.connect(a),o.start(l),o.stop(l+e+.05)}var pp={beretta92:[.16,2200,.5],ak47:[.22,1500,.7],galil:[.2,1700,.65],m4a1:[.18,1900,.6],mini_uzi:[.12,2400,.45],remington870:[.35,900,.9],dragunov:[.45,1100,.9],m60:[.24,1200,.75],rpg7:[.6,500,.9]};function ic(s,e=0){if(!Mt)return;let t=pp[s]||pp.ak47,n=Math.max(.05,1-e/160),i=Math.max(500,t[1]*(1-e/220));gn(t[0],"lowpass",i,.8,t[2]*n),tn(140-Math.random()*30,t[0]*.8,"triangle",.35*n,50),s==="remington870"&&gn(.12,"bandpass",1800,2,.15*n,.001,Wn,.35)}function gp(){gn(.18,"bandpass",2500,1.5,.25,.04)}function du(s=!1){tn(s?1400:900,.07,"square",.08)}function xp(){gn(.2,"lowpass",600,1,.4),tn(90,.2,"sine",.3,50)}function _p(){gn(.05,"highpass",3e3,1,.25),gn(.05,"highpass",2500,1,.25,.001,Wn,.35),gn(.07,"bandpass",1500,2,.3,.001,Wn,.7)}function vp(){tn(2e3,.03,"square",.06)}function yp(s=0){if(!Mt)return;let e=Math.max(.08,1-s/200);gn(1.6,"lowpass",700,.7,1*e,.005),tn(70,1,"sine",.8*e,25),gn(.4,"highpass",2e3,.5,.3*e)}function fu(){tn(660,.08,"triangle",.15),tn(990,.12,"triangle",.15,null,Wn,.07)}function sc(){tn(520,.05,"triangle",.08)}function hs(){[523,659,784,1046].forEach((s,e)=>tn(s,.25,"triangle",.15,null,Wn,e*.09))}function Mp(s){s?[660,880].forEach((e,t)=>tn(e,.2,"sine",.12,null,Wn,t*.1)):[330,247].forEach((e,t)=>tn(e,.25,"sawtooth",.06,null,Wn,t*.12))}function bp(){Mt&&gn(3,"lowpass",250,.6,.7,.3)}function Sp(s){gn(.06,s?"bandpass":"lowpass",s?900:350,1,.06)}function pu(){tn(1200,.06,"square",.05)}function Ep(s){if(mu(),!Mt)return;let e=s.biome,t=s.weather==="lluvia"||s.weather==="tormenta",n=(a,r,l)=>{let o=Mt.createBufferSource();o.buffer=ec,o.loop=!0;let c=Mt.createBiquadFilter();c.type=r,c.frequency.value=a;let u=Mt.createGain();u.gain.value=l,o.connect(c),c.connect(u),u.connect(Pn),o.start(),tc.push(o)};t&&n(2500,"bandpass",.12),(e==="desierto"||e==="paramo"||e==="llanos")&&n(400,"lowpass",.08),(e==="caribe"||e==="isla")&&n(500,"lowpass",.07),e==="ciudad"&&n(180,"lowpass",.1),(e==="selva"||e==="pacifico"||e==="cafetero")&&n(4200,"highpass",.02);let i=setInterval(()=>{if(!(!Mt||Math.random()<.4))if(e==="selva"||e==="pacifico"||e==="cafetero"||e==="llanos"){let a=1400+Math.random()*1800,r=2+Math.floor(Math.random()*4);for(let l=0;l<r;l++)tn(a*(1+(Math.random()-.5)*.2),.09,"sine",.03,a*1.3,Pn,l*.13);Math.random()<.12&&e==="selva"&&gn(1.4,"bandpass",380,4,.08,.3,Pn)}else e==="ciudad"&&Math.random()<.3?tn(600,.4,"square",.015,900,Pn):(e==="caribe"||e==="isla")&&gn(2.5,"lowpass",700,.5,.1,1,Pn)},2200);tc.push({stop:()=>clearInterval(i)})}function mu(){tc.forEach(s=>{try{s.stop()}catch{}}),tc=[]}function Mr(s="menu"){if(ac(),!Mt)return;let e=s==="combat"?112:96,t=60/e,n=0,i=s==="menu"?[55,55,82.4,73.4,55,55,65.4,61.7]:[49,49,58.3,55,49,49,65.4,61.7];Ql=setInterval(()=>{if(!Mt)return;let a=n++%16;a%4===0&&tn(60,.18,"sine",.5,40,li),a%2===1&&gn(.06,"highpass",5e3,1,.18,.002,li),a%4===2&&gn(.12,"bandpass",900,1.5,.15,.002,li),a%2===0&&tn(i[a/2%8],t*.9,"triangle",.22,null,li),s==="menu"&&a%8===4&&tn([330,392,440,494][Math.floor(Math.random()*4)],t*1.5,"sine",.05,null,li)},t*500)}function ac(){Ql&&clearInterval(Ql),Ql=null}var Q=s=>document.getElementById(s),Ht=s=>String(s).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),V_={"Comandante Ara\xF1a":"comandante_arana",Marcos:"marcos","Dra. In\xE9s":"la_doctora","Capitana Restrepo":"capitana_restrepo","Don Aurelio":"el_patron","Taita Uriel":"taita_uriel","Profe Yolanda":"profe_yolanda","Coronel Vargas":"coronel_vargas","Buitre Salcedo":"buitre_salcedo","Senador V\xE9lez":"senador_velez",Luc\u00EDa:"lucia"},Tp={1:"#4f8a34",2:"#2f8a8a",3:"#c06a2a",4:"#d0a020",5:"#a83a3a"},G_={dia:"D\xEDa",amanecer:"Amanecer",atardecer:"Atardecer",noche:"Noche"},W_={claro:"despejado",lluvia:"lluvia",niebla:"niebla",tormenta:"tormenta"},rc=["Ag\xE1chate (C) para que te detecten m\xE1s tarde.","Los enemigos con \u2691 se rindieron: perdonarlos sube tu Humanidad.","El machete elimina en silencio a quien no te ha visto.","Usa la mira (clic derecho) para disparar con precisi\xF3n.","Las granadas sacan a los enemigos de su cobertura.","Herir civiles baja tu Humanidad y la confianza de los Civiles.","Tus decisiones deciden cu\xE1l de los 5 finales vives.","El diamante dorado se\xF1ala tu siguiente objetivo."],oc=class{constructor(e){this.canvas=e,this.r=new Js({canvas:e,antialias:!0,alpha:!0}),this.r.setPixelRatio(Math.min(2,devicePixelRatio)),this.scene=new mi,this.cam=new zt(35,1,.1,50),this.scene.add(new _i(16777215,4210736,1.6));let t=new vi(16777215,2);t.position.set(2,4,3),this.scene.add(t);let n=new Ve(new za(1.2,32),new Zt({color:2763300}));n.rotation.x=-Math.PI/2,this.scene.add(n),this.obj=null,this.spin=0,this.kind="human"}set(e,t="human"){this.obj&&this.scene.remove(this.obj),this.obj=e,this.kind=t,e&&this.scene.add(e),t==="human"?(this.cam.position.set(0,1.25,4.2),this.cam.lookAt(0,.95,0)):(this.cam.position.set(0,1.25,2.4),this.cam.lookAt(0,1,0))}render(e){let t=this.canvas.clientWidth,n=this.canvas.clientHeight;!t||!n||(this.canvas.width!==Math.floor(t*this.r.getPixelRatio())&&(this.r.setSize(t,n,!1),this.cam.aspect=t/n,this.cam.updateProjectionMatrix()),this.spin+=e*.7,this.obj&&(this.obj.rotation.y=this.spin,this.kind==="human"&&yr(this.obj,e,0,"aim",0)),this.r.render(this.scene,this.cam))}},lc=class{constructor(e){this.app=e,this.save=e.save,this.hudCache={},this.toastT=0,this.buildTitle(),this.buildCreator(),this.buildMapUI(),this.buildSettings(),this.buildPause(),this.buildCodex(),Q("btnControls").onclick=()=>this.show("controls",!0),Q("ctClose").onclick=()=>this.hide("controls"),Q("pControls").onclick=()=>this.show("controls",!0);let t=Q("embers");for(let n=0;n<40;n++){let i=document.createElement("i");i.style.left=Math.random()*100+"%",i.style.animationDuration=5+Math.random()*8+"s",i.style.animationDelay=-Math.random()*10+"s";let a=2+Math.random()*4;i.style.width=i.style.height=a+"px",t.appendChild(i)}document.addEventListener("click",n=>{n.target.tagName==="BUTTON"&&sc()})}askConfirm(e){return new Promise(t=>{Q("confirmTxt").textContent=e,Q("confirmBox").classList.add("on"),Q("confirmYes").onclick=()=>{Q("confirmBox").classList.remove("on"),t(!0)},Q("confirmNo").onclick=()=>{Q("confirmBox").classList.remove("on"),t(!1)}})}show(e,t=!1){t||document.querySelectorAll(".screen.on").forEach(n=>{n.id!==e&&n.classList.remove("on")}),Q(e).classList.add("on")}hide(e){Q(e).classList.remove("on")}buildTitle(){Q("btnContinue").onclick=()=>{sa(),this.app.openMap()},Q("btnNew").onclick=async()=>{sa(),!(this.save.started&&!await this.askConfirm("\xBFEmpezar de nuevo? Se borrar\xE1 el progreso de la campa\xF1a actual."))&&this.openCreator()},Q("btnCodex").onclick=()=>{sa(),this.openCodex()},Q("btnSettings").onclick=()=>this.openSettings()}refreshTitle(){Q("btnContinue").style.display=this.save.started?"":"none",Q("btnNew").className=this.save.started?"":"primary"}buildCreator(){let e=[13212534,11895902,10118724,9263675,6963240,4860956],t=[[4151850,2964002],[5921354,3815984],[3100538,2765638],[8006170,3811874],[14272928,3885675],[2236962,1710618]],n=[["panoleta","Pa\xF1oleta"],["boina","Boina"],["gorra","Gorra"],["vueltiao","Vueltiao"],["none","Nada"]],i=this.creatorLook={...Bi[0].look},a=(l,o,c,u)=>{l.innerHTML="",o.forEach((h,d)=>{let f=document.createElement("button");f.className="swatch";let p=Array.isArray(h)?h[0]:h;f.style.background="#"+p.toString(16).padStart(6,"0"),f.setAttribute("aria-label","color "+(d+1)),f.onclick=()=>{c(h),l.querySelectorAll("button").forEach(_=>_.classList.remove("sel")),f.classList.add("sel"),this.updateCreator()},d===u&&f.classList.add("sel"),l.appendChild(f)})};a(Q("cSkin"),e,l=>i.skin=l,3),a(Q("cTop"),t,l=>{i.top=l[0],i.pants=l[1]},0);let r=Q("cHat");n.forEach(([l,o],c)=>{let u=document.createElement("button");u.textContent=o,c===0&&u.classList.add("sel"),u.onclick=()=>{i.hat=l,i.hatColor=l==="vueltiao"?15260864:l==="boina"?1907997:l==="gorra"?2837026:8003359,r.querySelectorAll("button").forEach(h=>h.classList.remove("sel")),u.classList.add("sel"),this.updateCreator()},r.appendChild(u)}),this.diffButtons(Q("cDiff"),()=>this.creatorDiff,l=>this.creatorDiff=l),Q("cBack").onclick=()=>{this.creatorOpen=!1,this.show("title")},Q("cGo").onclick=()=>{let l=Q("cName").value.trim()||"Ceniza";this.save.reset(),this.save.started=!0,this.save.name=l,this.save.look={...i},this.save.difficulty=this.creatorDiff,this.save.persist(),this.creatorOpen=!1,this.app.openMap(!0)}}diffButtons(e,t,n){e.innerHTML="",_r.forEach((i,a)=>{let r=document.createElement("button");r.innerHTML=`<b>${i.name}</b><small>${i.desc}</small>`,r.onclick=()=>{n(a),[...e.children].forEach((l,o)=>l.classList.toggle("sel",o===a))},e.appendChild(r)}),[...e.children].forEach((i,a)=>i.classList.toggle("sel",a===t()))}openCreator(){this.creatorDiff=1,this.diffButtons(Q("cDiff"),()=>this.creatorDiff,e=>this.creatorDiff=e),this.show("creator"),this.creatorOpen=!0,this.cPrev||(this.cPrev=new oc(Q("creatorView"))),this.updateCreator()}updateCreator(){let e=na(this.creatorLook);cs(e,"ak47"),this.cPrev?.set(e)}buildMapUI(){Q("mBack").onclick=()=>this.app.openTitle(),Q("dcClose").onclick=()=>{Q("deptCard").classList.remove("on"),this.app.map.selected=null},Q("dcPlay").onclick=()=>{let e=jt.find(t=>t.id===this.app.map.selected);e&&this.app.playLevel(e)},Q("mFactions").onclick=()=>{this.openCodex("facciones")},Q("chapList").innerHTML=iu.map(e=>`<div><span style="background:${Tp[e.id]}"></span><b>Cap. ${e.id}</b> ${e.name}</div>`).join("")+'<div class="dim" style="margin-top:6px">Toca un departamento. Arrastra para girar.</div>'}refreshMap(){let e=this.save;Q("kHonor").textContent=Math.round(e.honor),Q("mHonor").style.width=e.honor+"%",Q("kHum").textContent=Math.round(e.hum),Q("mHum").style.width=e.hum+"%"}showDept(e){let t=jt.find(c=>c.id===e);if(!t)return;let n=jt.indexOf(t),i=this.save,a=i.levelIndexAvailable(n),r=i.completed[t.id],l=iu[t.chapter-1];Q("dcChap").innerHTML=`<span style="color:${Tp[t.chapter]}">Cap\xEDtulo ${t.chapter} \xB7 ${l.name}</span> \xB7 Misi\xF3n ${n+1}/33`,Q("dcTitle").textContent=`${t.dept}: ${t.title}`,Q("dcMeta").textContent=`${t.capital} \xB7 ${$l[t.biome].name} \xB7 ${G_[t.time]}, ${W_[t.weather]} \xB7 Dificultad ${"\u2620".repeat(t.skull)}`,Q("dcObj").innerHTML=`<b>Objetivo:</b> ${Ht(vr[t.obj.type]({n:t.obj.n,t:t.obj.t,boss:t.obj.boss}))}`;let o=[t.e,t.e2].filter(Boolean).map(c=>`<span style="color:${bi[c[0]].css}">${bi[c[0]].name}</span>`).join(" y ");Q("dcInfo").innerHTML=`Enemigos: ${o}${t.unlock?` \xB7 Desbloquea: <b>${Rt[t.unlock].name}</b>`:""}${a?"":'<br><b style="color:#e04a3a">Bloqueado:</b> completa la misi\xF3n anterior.'}`,Q("dcStars").textContent=r?"\u2605".repeat(r.stars)+"\u2606".repeat(3-r.stars):"",Q("dcPlay").disabled=!a,Q("dcPlay").textContent=r?"Repetir":"Jugar",Q("deptCard").classList.add("on")}async dialogue(e,t,n=null,i=!0){this.show("dialog"),Q("dlgDept").textContent=i?`${e.dept} \xB7 ${e.capital}`:"",Q("dlgTitle").textContent=i?e.title:"";for(let[a,r]of t)await this.say(a,r);return n?await this.ask(n,e):null}portrait(e){let t=V_[e];return t?Kl(Bi.find(n=>n.id===t).look,e):e==="Ceniza"?Kl(this.save.look,e):Kl(null,e==="Narrador"?"\u2026":e)}say(e,t){return new Promise(n=>{let i=e==="Ceniza"?this.save.name:e;Q("dlgWho").textContent=i,Q("dlgImg").src=this.portrait(e),Q("dlgOpts").innerHTML="",Q("dlgTimer").style.width="0";let a=t.replace(/Ceniza/g,this.save.name),r=Q("dlgTxt");r.textContent="";let l=0,o=!1,c=Q("dlgNext");c.style.display="";let u=setInterval(()=>{l+=2,r.textContent=a.slice(0,l),l>=a.length&&(clearInterval(u),o=!0)},18),h=()=>{if(!o){clearInterval(u),r.textContent=a,o=!0;return}f(),n()},d=p=>{(p.code==="Enter"||p.code==="Space")&&(p.preventDefault(),h())},f=()=>{c.onclick=null,Q("dialog").onclick=null,window.removeEventListener("keydown",d)};c.onclick=p=>{p.stopPropagation(),h()},Q("dialog").onclick=()=>h(),window.addEventListener("keydown",d)})}ask(e,t){return new Promise(n=>{Q("dlgWho").textContent=e.who,Q("dlgImg").src=this.portrait(e.who),Q("dlgTxt").textContent=e.text.replace(/Ceniza/g,this.save.name),Q("dlgNext").style.display="none",Q("dialog").onclick=null;let i=Q("dlgOpts");i.innerHTML="";let a=30*_r[this.save.difficulty].decisionTime,r=a,l=!1,o=h=>{l||(l=!0,clearInterval(u),i.innerHTML="",n(h))};e.opts.forEach((h,d)=>{let f=[];if(h.hum&&f.push(`Humanidad ${h.hum>0?"\u2191":"\u2193"}`),h.honor&&f.push(`Honor ${h.honor>0?"\u2191":"\u2193"}`),h.fac)for(let[m,g]of Object.entries(h.fac))f.push(`${bi[m].name} ${g>0?"\u2191":"\u2193"}`);let p={aliado:"+1 aliado",menos:"menos enemigos",municion:"+munici\xF3n",botiquin:"+botiquines",alerta:"enemigos alerta",granadas:"+granadas"}[h.mod];p&&f.push(p);let _=document.createElement("button");_.innerHTML=`${d+1}. ${Ht(h.t)}${f.length?`<small>${f.join(" \xB7 ")}</small>`:""}`,_.onclick=m=>{m.stopPropagation(),o(d)},i.appendChild(_)});let c=h=>{let d=+h.key;d>=1&&d<=e.opts.length&&(window.removeEventListener("keydown",c),o(d-1))};window.addEventListener("keydown",c);let u=setInterval(()=>{r-=.1,Q("dlgTimer").style.width=Math.max(0,r/a*100)+"%",r<=0&&(window.removeEventListener("keydown",c),o(Math.min(1,e.opts.length-1)))},100)})}showHUD(e){Q("hud").classList.toggle("on",e)}clearToasts(){Q("toast").style.opacity=0,Q("ktoast").style.opacity=0,Q("prompt").style.display="none",this._pr=null,Q("objList").style.display="none"}toast(e,t=3){let n=Q("toast");n.textContent=e,n.style.opacity=1,clearTimeout(this._tt),this._tt=setTimeout(()=>n.style.opacity=0,t*1e3)}karmaToast(e,t,n){if(!e)return;let i=Q("ktoast");i.innerHTML=`<b style="color:${n?"#5fbf4a":"#e04a3a"}">${Ht(e)}</b><br><span class="dim">${Ht(t)}</span>`,i.style.opacity=1,clearTimeout(this._kt),this._kt=setTimeout(()=>i.style.opacity=0,3e3)}hitmarker(e,t){let n=Q("hit");n.className=e||t?"head":"",n.style.opacity=1,clearTimeout(this._ht),this._ht=setTimeout(()=>n.style.opacity=0,t?300:120)}damage(e,t){let n=Q("dmg");n.style.boxShadow=`inset 0 0 140px ${40+e*60}px rgba(200,0,0,${.35+e*.35})`,clearTimeout(this._dt),this._dt=setTimeout(()=>n.style.boxShadow="inset 0 0 120px 40px rgba(200,0,0,0)",220);let i=Q("dmgdir");i.style.transform=`rotate(${-t}rad)`,i.style.opacity=1,clearTimeout(this._dd),this._dd=setTimeout(()=>i.style.opacity=0,600)}scope(e){this._scope!==e&&(this._scope=e,Q("scope").style.display=e?"block":"none",Q("cross").style.display=e?"none":"block")}prompt(e,t){let n=Q("prompt");if(!e){this._pr&&(n.style.display="none",this._pr=null);return}this._pr!==e&&(this._pr=e,n.style.display="block",Q("promptTxt").textContent=(this.app.input.usingTouch?"\u270B ":"[E] ")+e),Q("promptBar").style.width=t*100+"%",Q("promptBar").parentElement.style.display=t>0?"block":"none"}objective(e,t){this.hudCache.obj!==e&&(this.hudCache.obj=e,Q("objtxt").textContent=e),this.hudCache.prog!==t&&(this.hudCache.prog=t,Q("objprog").textContent=t)}toggleObjectives(e){let t=Q("objList");if(t.style.display==="block"){t.style.display="none";return}let n=e.level,i=this.save;t.innerHTML=`<h3>${Ht(n.dept)}: ${Ht(n.title)}</h3><p>${Ht(Q("objtxt").textContent)} <b>${Ht(Q("objprog").textContent)}</b></p><p class="dim">Enemigos restantes: ${e.remainingEnemies()} \xB7 Bajas: ${e.stats.kills} \xB7 Perdonados: ${e.stats.spared}</p><p>Honor ${Math.round(i.honor)} \xB7 Humanidad ${Math.round(i.hum)}</p><p class="dim" style="font-size:12px">Pulsa Tab / \u{1F4CB} para cerrar.</p>`,t.style.display="block"}updateHUD(e){let t=e.player,n=t.weapons[t.cur],i=Rt[n],a=this.hudCache,r=e.diff.noHud,l=Math.ceil(t.hp);a.hp!==l&&(a.hp=l,Q("hpnum").textContent=r?"":l,Q("hpbar").firstElementChild.style.width=l+"%");let o=Math.round(t.stamina);a.st!==o&&(a.st=o,Q("stbar").firstElementChild.style.width=o+"%"),a.med!==t.medkits&&(a.med=t.medkits,Q("nmed").textContent=t.medkits),a.gren!==t.grenades&&(a.gren=t.grenades,Q("ngren").textContent=t.grenades);let c=t.crouch?"Agachado":t.sprinting?"Corriendo":"";a.stance!==c&&(a.stance=c,Q("stance").textContent=c),a.w!==n&&(a.w=n,Q("wname").textContent=`${t.cur+1}. ${i.name}`);let u=t.ammo[n],h=i.mag?`${u.mag}<small> / ${u.res}</small>`:"\u2014";a.am!==h&&(a.am=h,Q("wammo").innerHTML=h);let d=t.reloadT>0?"Recargando\u2026":i.mag&&u.mag===0?u.res?"Recarga (R)":"Sin munici\xF3n":"";a.rl!==d&&(a.rl=d,Q("reloadTxt").textContent=d);let f=Q("bossbar"),p=e.boss&&e.boss.alive&&(e.boss.state==="combat"||e.boss.pos.distanceTo(t.pos)<45)?e.boss:e.heli&&e.heli.alive&&e.heli.active?e.heli:null;p?(f.style.display="block",Q("bossname").textContent=p===e.heli?"Helic\xF3ptero de Los Halcones":p.name,Q("bossfill").style.width=Math.max(0,p.hp/p.maxHp*100)+"%"):f.style.display="none";let _=Q("mini");_.style.display=r?"none":"block",r||this.drawMini(e,_);let m=Q("marker"),g=e.nextObjectivePos();if(g&&!r){let y=new N(g.x,g.y+2,g.z).project(e.camera),T=(y.x*.5+.5)*innerWidth,M=(-y.y*.5+.5)*innerHeight;y.z>1&&(T=innerWidth-T,M=innerHeight-30),T=Math.max(30,Math.min(innerWidth-30,T)),M=Math.max(60,Math.min(innerHeight-40,M)),m.style.display="block",m.style.left=T+"px",m.style.top=M+"px",m.lastElementChild.textContent=Math.round(g.distanceTo(t.pos))+" m"}else m.style.display="none"}drawMini(e,t){let n=t.getContext("2d"),i=t.width,a=t.height,r=e.player,l=1.1,o=i/2,c=a/2;n.clearRect(0,0,i,a),n.save(),n.beginPath(),n.arc(o,c,i/2-1,0,Math.PI*2),n.clip(),n.fillStyle="rgba(20,30,20,.55)",n.fillRect(0,0,i,a);let u=Math.cos(r.yaw),h=Math.sin(r.yaw),d=g=>{let y=g.x-r.pos.x,T=g.z-r.pos.z;return[o+(y*u-T*h)*l,c+(y*h+T*u)*l]},f=(g,y,T=3)=>{let[M,A]=d(g);n.fillStyle=y,n.beginPath(),n.arc(M,A,T,0,Math.PI*2),n.fill()},p=(g,y,T=4)=>{let[M,A]=d(g);n.fillStyle=y,n.fillRect(M-T,A-T,T*2,T*2)};if(e.W.extractMarker.ring.visible&&f(e.W.extract,"#40ff80",5),e.W.sites.defend){let[g,y]=d(e.W.sites.defend);n.strokeStyle="#4a8ad0",n.lineWidth=2,n.beginPath(),n.arc(g,y,16*l,0,Math.PI*2),n.stroke()}e.W.sites.intel?.forEach(g=>!g.done&&p(g.pos,"#f0d040")),e.W.sites.targets?.forEach(g=>!g.done&&p(g.pos,g.armed?"#ff3a3a":"#ff9a30"));for(let g of e.agents)g.alive&&(g.kind==="enemy"?g.surrendered?f(g.pos,"#ffffff",2.5):(g.state==="combat"||g.pos.distanceTo(r.pos)<28||g.boss)&&f(g.pos,g.team==="E2"?"#ff9a3a":"#ff3a3a",g.boss?5:3):g.kind==="ally"?f(g.pos,"#4a9aff",3):g.kind==="hostage"?f(g.pos,"#f0d040",4):f(g.pos,"#d8d0b0",2));e.heli?.alive&&e.heli.active&&f(e.heli.pos,"#ff3a3a",6),n.restore(),n.fillStyle="#fff",n.beginPath(),n.moveTo(o,c-7),n.lineTo(o-5,c+5),n.lineTo(o+5,c+5),n.closePath(),n.fill(),n.fillStyle="#e0b52c",n.font="bold 11px sans-serif",n.textAlign="center";let[_,m]=d({x:r.pos.x,z:r.pos.z-56/l});n.fillText("N",Math.max(8,Math.min(i-8,_)),Math.max(12,Math.min(a-4,m)))}buildPause(){Q("pResume").onclick=()=>this.app.resume(),Q("pRestart").onclick=()=>this.app.restartLevel(),Q("pSettings").onclick=()=>this.openSettings(),Q("pQuit").onclick=()=>{this.hide("pause"),this.app.openMap()}}pause(){this.app.pause()}showPause(e){Q("pauseInfo").textContent=`${e.level.dept}: ${e.level.title}`,this.show("pause",!0)}buildSettings(){let e=this.save.settings;Q("sSens").oninput=t=>{e.sens=+t.target.value,Q("sSensV").textContent=e.sens.toFixed(1),this.app.applySettings()},Q("sVol").oninput=t=>{e.vol=+t.target.value,this.app.applySettings()},Q("sMusic").oninput=t=>{e.music=+t.target.value,this.app.applySettings()},Q("sQual").querySelectorAll("button").forEach(t=>t.onclick=()=>{e.quality=+t.dataset.q,this.syncSettings(),this.app.applySettings()}),Q("sInv").querySelectorAll("button").forEach(t=>t.onclick=()=>{e.invertY=t.dataset.i==="1",this.syncSettings(),this.app.applySettings()}),Q("sClose").onclick=()=>{this.save.persist(),this.hide("settings")},Q("sReset").onclick=async()=>{await this.askConfirm("\xBFBorrar todo el progreso? No se puede deshacer.")&&(this.save.reset(),this.save.persist(),this.hide("settings"),this.app.openTitle())}}syncSettings(){let e=this.save.settings;Q("sSens").value=e.sens,Q("sSensV").textContent=(+e.sens).toFixed(1),Q("sVol").value=e.vol,Q("sMusic").value=e.music,Q("sQual").querySelectorAll("button").forEach(t=>t.classList.toggle("sel",+t.dataset.q===e.quality)),Q("sInv").querySelectorAll("button").forEach(t=>t.classList.toggle("sel",t.dataset.i==="1"==!!e.invertY)),this.diffButtons(Q("sDiff"),()=>this.save.difficulty,t=>{this.save.difficulty=t})}openSettings(){this.syncSettings(),this.show("settings",!0)}buildCodex(){Q("cxClose").onclick=()=>{this.hide("codex"),this.codexOpen=!1};let e=[["personajes","Personajes"],["armas","Armas"],["facciones","Facciones"],["diario","Diario"]];Q("cxTabs").innerHTML="",e.forEach(([t,n])=>{let i=document.createElement("button");i.textContent=n,i.dataset.t=t,i.onclick=()=>this.codexTab(t),Q("cxTabs").appendChild(i)})}openCodex(e="personajes"){this.show("codex",!0),this.codexOpen=!0,this.xPrev||(this.xPrev=new oc(Q("codexView"))),this.codexTab(e)}codexTab(e){[...Q("cxTabs").children].forEach(i=>i.classList.toggle("sel",i.dataset.t===e));let t=Q("cxBody"),n=this.save;if(Q("codexView").style.display=e==="personajes"||e==="armas"?"block":"none",e==="personajes"){t.innerHTML='<div class="clist" id="cxList"></div><div id="cxDesc" style="margin-top:10px;font-size:14px;line-height:1.5"></div>';let i=(a,r)=>{[...Q("cxList").children].forEach(u=>u.classList.remove("sel")),r.classList.add("sel");let l=a.id==="protagonista"?n.look:a.look,o=na(l),c={protagonista:"ak47",comandante_arana:"ak47",marcos:"ak47",capitana_restrepo:"galil",coronel_vargas:"m4a1",buitre_salcedo:"remington870",el_patron:"beretta92"}[a.id];c&&cs(o,c),this.xPrev.set(o),Q("cxDesc").innerHTML=`<b style="font-size:17px">${Ht(a.id==="protagonista"?`${n.name} \u2014 \u201C${n.name}\u201D`:a.name)}</b><br><span class="dim">${a.role} \xB7 ${a.age} a\xF1os \xB7 ${a.origin} \xB7 <span style="color:${bi[a.faction].css}">${bi[a.faction].name}</span></span><p>${Ht(a.desc)}</p>`};Bi.forEach((a,r)=>{let l=document.createElement("button");l.textContent=a.id==="protagonista"?`${n.name} (t\xFA)`:a.name,l.onclick=()=>i(a,l),Q("cxList").appendChild(l),r===0&&i(a,l)})}else if(e==="armas"){let i=n.unlockedWeapons();t.innerHTML='<div class="clist" id="cxList"></div><div id="cxDesc" style="margin-top:10px;font-size:14px"></div>';let a=(l,o,c)=>`<div class="statbar"><span>${l}</span><div class="bar" style="margin:0"><i style="width:${Math.min(100,o/c*100)}%;background:var(--fire)"></i></div></div>`,r=(l,o)=>{[...Q("cxList").children].forEach(f=>f.classList.remove("sel")),o.classList.add("sel");let c=Rt[l],u=ou(l),h=new Jt;u.rotation.y=Math.PI/2,u.position.set(.2,1,0),u.scale.setScalar(1.4),h.add(u),this.xPrev.set(h,"weapon");let d=jt.find(f=>f.unlock===l);Q("cxDesc").innerHTML=`<b style="font-size:17px">${c.name}</b> <span class="dim">(${c.type})</span><p>${Ht(c.desc)}</p>${a("Da\xF1o",c.damage*(c.pellets||1),300)}${a("Cadencia",c.rpm,950)}${a("Alcance",c.range,320)}${a("Precisi\xF3n",c.spread?.1-c.spread:.1,.1)}${a("Cargador",c.mag,100)}<p class="dim">${i.includes(l)?"Disponible":`Se desbloquea en ${d?d.dept:"\u2014"}`}</p>`};Object.keys(Rt).forEach((l,o)=>{let c=document.createElement("button");c.textContent=(i.includes(l)?"":"\u{1F512} ")+Rt[l].name,c.onclick=()=>r(l,c),Q("cxList").appendChild(c),o===2&&r(l,c)})}else e==="facciones"?(this.xPrev.set(null),t.innerHTML=Object.entries(bi).map(([i,a])=>`<div style="margin:8px 0"><b style="color:${a.css}">${a.name}</b> <span class="dim">\u2014 ${Math.round(n.fac[i]??0)}/100</span><div class="bar"><i style="width:${n.fac[i]??0}%;background:${a.css}"></i></div><div class="dim" style="font-size:12px;margin-top:3px">${a.desc}</div></div>`).join("")+`<div style="margin-top:14px"><b>Honor</b> ${Math.round(n.honor)} \xB7 <b>Humanidad</b> ${Math.round(n.hum)}</div><p class="dim" style="font-size:12px">Honor: lealtad, palabra y disciplina. Humanidad: compasi\xF3n con civiles y enemigos. Las facciones recuerdan lo que haces.</p><div style="margin-top:10px"><b>Finales descubiertos:</b> ${n.endings.length?n.endings.map(i=>os[i].name).join(", "):"ninguno todav\xEDa"} (${n.endings.length}/5)</div>`):(this.xPrev.set(null),t.innerHTML=`<h3 style="font-size:16px">Diario de ${Ht(n.name)}</h3>`+(n.journal.length?`<ul class="journal">${n.journal.map(i=>`<li><b>${Ht(i.dept)}:</b> ${Ht(i.note)}</li>`).join("")}</ul>`:'<p class="dim">A\xFAn no hay entradas. Tus decisiones quedar\xE1n aqu\xED.</p>'))}levelComplete(e){this.app.onLevelComplete(e)}levelFailed(e,t){this.clearToasts(),this.showHUD(!1),this.app.input.showTouch(!1),Q("resPanel").innerHTML=`<h2 style="color:#e04a3a">Misi\xF3n fallida</h2><p>${Ht(t)}</p><p class="dim">${Ht(rc[Math.floor(Math.random()*rc.length)])}</p><div class="row" style="justify-content:flex-end;margin-top:14px"><button id="rMap">Volver al mapa</button><button class="primary" id="rRetry">Reintentar</button></div>`,this.show("results",!0),Q("rRetry").onclick=()=>{this.hide("results"),this.app.restartLevel()},Q("rMap").onclick=()=>{this.hide("results"),this.app.openMap()}}showResults(e,t,n,i){let a=e.stats,r=Math.floor(a.time/60),l=Math.floor(a.time%60),o=a.shots?Math.round(a.hits/a.shots*100):0;Q("resPanel").innerHTML=`<div class="dim" style="letter-spacing:.15em;text-transform:uppercase;font-size:12px">${Ht(e.level.dept)} \xB7 misi\xF3n cumplida</div><h2>${Ht(e.level.title)}</h2>
      <div class="bigstars">${"\u2605".repeat(t)}${"\u2606".repeat(3-t)}</div>
      <div class="stats"><div><b>${r}:${String(l).padStart(2,"0")}</b><small>Tiempo</small></div><div><b>${a.kills}</b><small>Bajas (${a.heads} a la cabeza)</small></div><div><b>${o}%</b><small>Precisi\xF3n</small></div><div><b>${a.spared}</b><small>Enemigos perdonados</small></div><div><b style="color:${a.civHurt?"#e04a3a":"#5fbf4a"}">${a.civHurt}</b><small>Civiles heridos</small></div><div><b>${Math.round(this.save.honor)} / ${Math.round(this.save.hum)}</b><small>Honor / Humanidad</small></div></div>
      ${n?`<p style="color:var(--gold)">\u{1F513} Nueva arma desbloqueada: <b>${Rt[n].name}</b></p>`:""}
      <p class="dim" style="font-size:12px">\u2605 misi\xF3n cumplida \xB7 \u2605 sin civiles heridos ni ejecuciones \xB7 \u2605 r\xE1pido o en dificultad Veterano+</p>
      <div class="row" style="justify-content:flex-end"><button class="primary" id="rNext">Continuar \u25B8</button></div>`,this.show("results",!0),Q("rNext").onclick=()=>{this.hide("results"),i()}}async showEnding(e){let t=os[e],n=Q("ending");this.show("ending"),n.innerHTML=`<div class="dim" style="letter-spacing:.3em;text-transform:uppercase;font-size:12px">Final ${Object.keys(os).indexOf(e)+1} de 5 \xB7 ${Ht(t.tone)}</div><h1 style="color:${t.color}">${Ht(t.name)}</h1>`+t.text.map(a=>`<p>${Ht(a.replace(/Ceniza/g,this.save.name))}</p>`).join("")+'<div id="endBtns" style="margin-top:20px;opacity:0;transition:opacity 1s" class="row"><button id="eCodex">Ver diario</button><button class="primary" id="eMenu">Volver al men\xFA</button></div><p class="dim" style="font-size:12px;margin-top:18px">Tierra en Llamas \xB7 Gracias por jugar. Hay 5 finales: tus decisiones cambian la historia.</p>';let i=n.querySelectorAll("p");for(let a=0;a<i.length-1;a++)await new Promise(r=>setTimeout(r,a?2600:600)),i[a].classList.add("on");i[i.length-1].classList.add("on"),Q("endBtns").style.opacity=1,Q("eMenu").onclick=()=>this.app.openTitle(),Q("eCodex").onclick=()=>this.openCodex("diario")}loading(e){e?(Q("loadTip").textContent=rc[Math.floor(Math.random()*rc.length)],Q("loading").classList.add("on")):Q("loading").classList.remove("on")}renderPreviews(e){this.creatorOpen&&this.cPrev&&this.cPrev.render(e),this.codexOpen&&this.xPrev&&this.xPrev.render(e)}};var Lt=100,yn=101,cc=Lt*2/(yn-1);function X_(s){let e=s>>>0;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function q_(s){let e=2166136261;for(let t of s)e^=t.charCodeAt(0),e=Math.imul(e,16777619);return e>>>0}function Y_(s){let e=new Float32Array(65536);for(let a=0;a<e.length;a++)e[a]=s();let t=(a,r)=>e[(r&255)<<8|a&255],n=a=>a*a*(3-2*a),i=(a,r)=>{let l=Math.floor(a),o=Math.floor(r),c=n(a-l),u=n(r-o),h=t(l,o),d=t(l+1,o),f=t(l,o+1),p=t(l+1,o+1);return(h+(d-h)*c)*(1-u)+(f+(p-f)*c)*u};return(a,r)=>(i(a,r)*.55+i(a*2.03,r*2.03)*.28+i(a*4.1,r*4.1)*.17)*2-1}var wp={dia:{sun:16773853,sunI:2,hemiTop:14412031,hemiBot:4872762,hemiI:1.25,tint:null,elev:.9},amanecer:{sun:16760976,sunI:1.5,hemiTop:15780016,hemiBot:4866096,hemiI:1,tint:15775888,elev:.25},atardecer:{sun:16751200,sunI:1.5,hemiTop:15773840,hemiBot:4206632,hemiI:.95,tint:15243888,elev:.22},noche:{sun:8425664,sunI:.45,hemiTop:3361399,hemiBot:1053720,hemiI:.55,tint:791588,elev:.6}};function Ap(s,e,t=1){let n=X_(q_(e.id)+7),i=Y_(n),a=$l[e.biome],r=e.landmark,l=!!a.urban,o={level:e,biome:a,obstacles:[],covers:[],water:-999,waterKind:a.water,sites:{},outposts:[],updaters:[],hazards:[],lights:{}},c=new Jt;s.add(c),o.group=c;let u=[],h=(P,D,C)=>u.push({x:P,z:D,r:C});o.spawn=new N(0,0,e.biome==="isla"?76:84),h(0,o.spawn.z,12);let d=P=>30+Math.sin(P/27)*12,f={x:-10,z:-30,r:r==="guatavita"?26:20},p=(P,D,C=0)=>(a.water==="rio"||a.water==="quebrada")&&Math.abs(D-d(P))<16+C||a.water==="laguna"&&Math.hypot(P-f.x,D-f.z)<f.r+14+C||a.water==="mar"&&e.biome!=="isla"&&P>42-C||e.biome==="isla"&&Math.hypot(P*.95,D*.9)>72-C||r==="chicamocha"&&P>32-C,_=4+Math.floor(n()*2);for(let P=0;P<_;P++){let D,C,k=!1,G=0;for(;!k&&G++<60;)D=(n()*2-1)*70,C=-82+P/(_-1)*92+(n()-.5)*10,k=o.outposts.every(te=>Math.hypot(te.x-D,te.z-C)>30)&&Math.hypot(D-o.spawn.x,C-o.spawn.z)>45&&!p(D,C);o.outposts.push({x:D,z:C,r:11}),h(D,C,13)}o.extract=new N((n()-.5)*60,0,e.biome==="isla"?-78:-88),h(o.extract.x,o.extract.z,9),o.defend=new N(0,0,-10),e.obj.type==="defender"&&(h(0,-10,16),o.spawn.set(0,0,10));let m=a.hills,g=(P,D)=>{let C=i(P/55+3,D/55+7)*m+i(P/14,D/14)*Math.min(1.2,m*.08)+2;l&&(C=i(P/80,D/80)*1.2+2);let k=Math.max(Math.abs(P),Math.abs(D));k>88&&a.water!=="mar"&&(C+=(k-88)*(m>8?2.2:.8));for(let G of u){let te=Math.hypot(P-G.x,D-G.z);if(te<G.r+10){let E=Math.min(1,Math.max(0,(te-G.r)/10)),v=2+i(G.x/55+3,G.z/55+7)*m*.5;C=v+(C-v)*E}}if(a.water!=="none"&&C<1.6&&(C=Math.max(.6,1.6-(1.6-C)*.12)),a.water==="rio"||a.water==="quebrada"){let G=a.water==="rio"?r==="rio_amazonas"?16:9:3.5,te=Math.abs(D-d(P));if(te<G+6){let E=Math.max(0,(te-G)/6),v=a.water==="rio"?-1.05:-.6;C=v+(Math.min(C,2.4)-v)*(E*E*(3-2*E))}}if(a.water==="laguna"){let G=Math.hypot(P-f.x,D-f.z);if(G<f.r+8){let te=Math.max(0,(G-f.r)/8);C=-3+(Math.min(C,3)+3)*(te*te)}}if(a.water==="mar")if(e.biome==="isla"){let G=Math.hypot(P*.95,D*.9);G>84&&(C=Math.min(C,2-(G-84)*.3))}else P>55&&(C=Math.min(C,2-(P-55)*.18));return r==="chicamocha"&&P>45&&(C-=Math.min(45,(P-45)*2.2)),r==="tatacoa"&&(C+=Math.max(0,i(P/9,D/9)-.35)*7),C};({finca_quemada:[[-12,0,8]],aldea:[[-20,-15,22]],ciudad_blanca:[[-10,-10,30]],escuela_palafito:[[0,-26,8]],hacienda:[[-20,-30,10]],acordeones:[[20,0,9]],campamento:[[0,80,14]]}[r]||[]).forEach(([P,D,C])=>h(P,D,C));let y=new Float32Array(yn*yn);for(let P=0;P<yn;P++)for(let D=0;D<yn;D++)y[P*yn+D]=g(-Lt+D*cc,-Lt+P*cc);o.heightAt=(P,D)=>{let C=(P+Lt)/cc,k=(D+Lt)/cc,G=Math.max(0,Math.min(yn-2,Math.floor(C))),te=Math.max(0,Math.min(yn-2,Math.floor(k))),E=Math.min(1,Math.max(0,C-G)),v=Math.min(1,Math.max(0,k-te)),V=y[te*yn+G],ce=y[te*yn+G+1],se=y[(te+1)*yn+G],me=y[(te+1)*yn+G+1];return E+v<=1?V+(ce-V)*E+(se-V)*v:me+(se-me)*(1-E)+(ce-me)*(1-v)},a.water!=="none"&&(o.water=0),o.isDeep=(P,D)=>o.heightAt(P,D)<o.water-1.25||r==="chicamocha"&&o.heightAt(P,D)<-6;let T=new kn(Lt*2,Lt*2,yn-1,yn-1);T.rotateX(-Math.PI/2);let M=T.attributes.position,A=new Float32Array(M.count*3),w=new Le(a.ground[0]),x=new Le(a.ground[1]),S=new Le(a.ground[2]),U=new Le(e.biome==="pacifico"||e.biome==="selva"?6969914:14207120),R=new Le,z=new Le(r==="tatacoa"?11557424:r==="chicamocha"?11569744:9075306);for(let P=0;P<M.count;P++){let D=M.getX(P),C=M.getZ(P),k=o.heightAt(D,C);M.setY(P,k);let G=i(D/9+11,C/9+5)*.5+.5;R.copy(w).lerp(x,G);let te=Math.abs(o.heightAt(D+1.5,C)-k)+Math.abs(o.heightAt(D,C+1.5)-k);te>1.4&&R.lerp(r==="tatacoa"||r==="chicamocha"?z:S,Math.min(1,(te-1.4)*.6)),o.water>-100&&k<o.water+.8&&R.lerp(U,Math.min(1,(o.water+.8-k)*.8)),(e.biome==="paramo"||r==="nevado")&&k>14&&R.lerp(new Le(15659766),Math.min(1,(k-14)/6)),A[P*3]=R.r,A[P*3+1]=R.g,A[P*3+2]=R.b}T.setAttribute("color",new Dt(A,3)),T.computeVertexNormals();let W=new Ve(T,new Zt({vertexColors:!0}));W.receiveShadow=!0,c.add(W),o.terrain=W;let B=new Ve(new es(Lt*1.38,900,24,1),new Zt({color:a.water==="mar"?2779786:w.getHex()}));B.rotation.x=-Math.PI/2,B.position.y=a.water==="mar"?-.2:1.5,c.add(B);let X=new Ve(new kn(Lt*2.8,Lt*2.8),B.material);if(X.rotation.x=-Math.PI/2,X.position.y=a.water==="mar"?-.25:-6,c.add(X),o.water>-100){let P=3108730,D=.78;(e.biome==="selva"||e.biome==="pacifico")&&(P=5921328),a.water==="mar"&&(P=e.biome==="isla"?2274760:2788008),r==="cano_cristales"&&(P=12593210),r==="guatavita"&&(P=1060922,D=.9);let C=new Zt({color:P,transparent:!0,opacity:D}),k=new Ve(new kn(Lt*2.8,Lt*2.8,1,1),C);if(k.rotation.x=-Math.PI/2,k.position.y=o.water-.15,c.add(k),o.waterMesh=k,e.biome==="isla")for(let[G,te]of[[78,6283472],[92,2274760],[115,1735344]]){let E=new Ve(new es(G-12,G,48),new on({color:te,transparent:!0,opacity:.45}));E.rotation.x=-Math.PI/2,E.position.y=o.water-.1,c.add(E)}}let Z=[],j=(P,D,C,k=0,G=1,te=0)=>{let E=o.heightAt(D,C)+te,v=P.clone(),V=new ht().compose(new N(D,E,C),new xn().setFromEuler(new En(0,k,0)),new N(G,G,G));return v.applyMatrix4(V),Z.push(v),E},H=(P,D,C,k,G,te=!0)=>{let E=o.heightAt(P,D);if(o.obstacles.push({t:"b",x:P,z:D,hw:C,hd:k,h:G,y0:E}),te&&G>.9)for(let[v,V]of[[C+.7,0],[-C-.7,0],[0,k+.7],[0,-k-.7]])o.covers.push({x:P+v,z:D+V,ox:P,oz:D})},re=(P,D,C,k,G=!1)=>{let te=o.heightAt(P,D);if(o.obstacles.push({t:"c",x:P,z:D,r:C,h:k,y0:te}),G)for(let E=0;E<4;E++)o.covers.push({x:P+Math.cos(E*1.57)*(C+.7),z:D+Math.sin(E*1.57)*(C+.7),ox:P,oz:D})},J=(P,D,C=1)=>o.obstacles.some(k=>k.t==="c"?Math.hypot(k.x-P,k.z-D)<k.r+C:Math.abs(k.x-P)<k.hw+C&&Math.abs(k.z-D)<k.hd+C),le=(P,D,C=0)=>u.some(k=>Math.hypot(k.x-P,k.z-D)<k.r+C);o.blocked=J,o.freeSpot=(P,D,C,k=1)=>{for(let G=0;G<40;G++){let te=P+(n()*2-1)*C,E=D+(n()*2-1)*C;if(Math.abs(te)<Lt-6&&Math.abs(E)<Lt-6&&!J(te,E,k)&&!o.isDeep(te,E))return new N(te,o.heightAt(te,E),E)}return new N(P,o.heightAt(P,D),D)};let _e=l?r==="murallas"||r==="carnaval"?[15253568,4235456,14708816,15786176,8437872]:r==="metrocable"?[10506288,11558976,12619888,10111536]:[9079432,10131088,8026752,11577496,6975608]:[],Pe=[];if(l){let P=r==="monserrate"?1.8:r==="metrocable"?.5:1;for(let k=-84;k<=84;k+=28)for(let G=-84;G<=84;G+=28){if(Math.hypot(k-o.spawn.x,G-o.spawn.z)<20||o.outposts.some(E=>Math.hypot(E.x-k,E.z-G)<16)||Math.hypot(k-o.extract.x,G-o.extract.z)<14||n()<.12)continue;let te=1+Math.floor(n()*3);for(let E=0;E<te;E++){let v=7+n()*8,V=7+n()*8,ce=(4+n()*(r==="monserrate"?26:14))*P,se=k+(n()-.5)*(20-v),me=G+(n()-.5)*(20-V);if(J(se,me,Math.max(v,V)/2+1))continue;let ye=_e[Math.floor(n()*_e.length)];j(ia(v,V,ce,ye,8010282,{flat:ce>7||n()<.5,lit:e.time==="noche",balcony:r==="murallas"&&n()<.6}),se,me,0),H(se,me,v/2,V/2,ce)}}let D=[];for(let k=-98;k<=98;k+=28)D.push(I(Y(200,.05,6),3026480,0,0,k+14)),D.push(I(Y(6,.05,200),3026480,k+14,0,0));let C=new Ve(We(D),wt);C.position.y=2.06,c.add(C),Pe.push(C);for(let k=0;k<18;k++){let G=o.freeSpot((n()-.5)*170,(n()-.5)*170,2,3);if(le(G.x,G.z,-6))continue;let te=n()<.5?0:Math.PI/2;j(Jl([11542560,2117792,14737632,2105376,14729248][k%5]),G.x,G.z,te),te?H(G.x,G.z,2.1,1.1,2.2):H(G.x,G.z,1.1,2.1,2.2)}if(e.time==="noche"||e.time==="atardecer")for(let k=0;k<26;k++){let G=-84+k%7*28+4,te=-84+Math.floor(k/7)*28*1.6+4;j(We([I(Ke(.08,.1,5),3355443,0,2.5,0),I(Ft(.3,0),16769184,0,5.1,0)]),G,te)}}let De=P=>P(),ee=(P,D,C,k=1,G=null)=>{let te=P.clone();te.applyMatrix4(new ht().makeScale(k,k,k)),te.translate(D,G??0,C),Z.push(te)};switch(r){case"campamento":De(()=>{for(let P=0;P<6;P++){let D=P/6*Math.PI*2,C=Math.cos(D)*9,k=80+Math.sin(D)*7;j(cu(),C,k,D),H(C,k,1.6,1.6,2)}j(We([I(Ke(.6,.8,.3),3355443,0,.15,0),I(en(.4,.9),16742944,0,.6,0)]),0,78)});break;case"finca_quemada":De(()=>{h(-12,0,6);let C=[];for(let[k,G]of[[-4,-3],[4,-3],[-4,3],[4,3]])C.push(I(Y(.4,3.5,.4),1709586,k,1.75,G));C.push(I(Y(8.4,.4,.4),1709586,0,3.4,-3)),C.push(I(Y(.4,.4,6.4),1709586,-4,3.4,0)),C.push(I(Y(8,.2,6),2761760,0,.1,0)),C.push(I(Y(3,1.2,.3),3814448,2,.6,3)),j(We(C),-12,0),H(-10,3,1.5,.3,1.2)});break;case"aldea":De(()=>{for(let P=0;P<7;P++){let D=P/7*Math.PI*2,C=-20+Math.cos(D)*16,k=-15+Math.sin(D)*16;j(lp(3.2,3,10521184,12626032),C,k,-D-Math.PI/2),re(C,k,3.2,5,!0)}});break;case"rio_amazonas":case"rio_frontera":De(()=>{for(let P=0;P<6;P++){let D=-70+P*28,C=d(D),k=dp(P%2?8018490:3824250),G=new Ve(k,wt);G.position.set(D,-.1,C+(n()-.5)*6),G.rotation.y=Math.PI/2+n()*.4,c.add(G)}if(r==="rio_frontera"){let P=[I(Y(5,.6,34),9079424,0,3,0)];for(let D of[-12,0,12])P.push(I(Y(1,4,1),8026736,0,1,D));P.push(I(Y(.2,1,34),12632240,-2.4,3.8,0),I(Y(.2,1,34),12632240,2.4,3.8,0)),ee(We(P),20,d(20),1,0)}});break;case"cerros_mavecure":case"tuparro":De(()=>{let P=r==="tuparro"?6:3;for(let D=0;D<P;D++){let C=(D-(P-1)/2)*(r==="tuparro"?30:55)+(n()-.5)*10,k=r==="tuparro"?-40+n()*40:-150-n()*20,G=r==="tuparro"?6+n()*5:40+D*15;ee(We([I(Ft(1,2),3814964,0,0,0,0,0,0,1,1.4,1)]),C,k,G,o.heightAt(Math.max(-95,Math.min(95,C)),Math.max(-95,Math.min(95,k)))-1),r==="tuparro"&&re(C,k,G*.95,G*1.3,!0)}});break;case"volcan":case"nevado":case"sierra_nevada":De(()=>{let P=r!=="volcan";if(ee(We([I(en(1,1,12),5918792,0,.5,0),I(en(.42,.42,12),P?15791352:4867136,0,.79,0)]),-60,-260,180),r==="volcan"){let D=new Ve(Ft(1,1),new Zt({color:9079434,transparent:!0,opacity:.5}));D.position.set(-60,190,-260),D.scale.set(30,18,30),c.add(D),o.updaters.push((C,k)=>{D.scale.y=18+Math.sin(k*.3)*3})}if(r==="sierra_nevada")for(let D=0;D<5;D++){let C=-30+D*6,k=-40-D*5;j(We([I(Ke(5-D*.5,5.2-D*.5,.8,14),8026730,0,.4,0)]),C,k)}});break;case"ciudad_blanca":De(()=>{for(let P=0;P<10;P++){let D=-40+P%5*20,C=-30+Math.floor(P/5)*26;J(D,C,6)||(j(ia(10,8,6,16052970,10504752,{balcony:!0}),D,C),H(D,C,5,4,6))}j(We([I(Y(8,10,12),16052970,0,5,0),I(Y(4,18,4),16052970,0,9,-6),I(en(2.8,4,4),10504752,0,20,-6,0,Math.PI/4)]),-10,-10),H(-10,-10,4,6,10),H(-10,-16,2,2,18)});break;case"bodegas":De(()=>{for(let P=0;P<5;P++){let D=-60+P*30,C=-50+P%2*30;J(D,C,8)||(j(ia(16,12,7,8026736,6974058,{flat:!0,lit:!0}),D,C),H(D,C,8,6,7))}});break;case"escuela_palafito":De(()=>{for(let P=0;P<8;P++){let D=-50+P*14,C=d(-50+P*14)+(P%2?12:-12);j(hu(7,6,[3836608,14721072,4235360,12599360][P%4]),D,C),H(D,C,3.5,3,6)}j(hu(10,8,15790320,6974058),0,-26),H(0,-26,5,4,6)});break;case"tatacoa":break;case"antenas":De(()=>{});break;case"cocora":break;case"viaducto":case"puente_frontera":De(()=>{let P=[I(Y(200,1.2,10),10132120,0,18,0)];for(let D of[-40,40]){P.push(I(Y(2,44,2),13684944,D,22,-5.5),I(Y(2,44,2),13684944,D,22,5.5));for(let C=0;C<8;C++)P.push(I(Y(.12,26,.12),14737632,D+(C-3.5)*5,30,0,0,0,(C-3.5)*.18))}ee(We(P),0,-40,1,0);for(let D of[-40,40])H(D,-40,1.5,6.5,40)});break;case"metrocable":De(()=>{for(let C=0;C<70;C++){let k=-95+n()*190,G=-150-n()*40;ee(ia(4+n()*3,4,3+n()*3,[10506288,11558976,12619888,3832512,14729280][C%5],6961706,{flat:!0,lit:!0}),k,G,1,10+(G+150)*-.9+n()*4)}let P=new Ve(We([I(Y(.08,.08,260),1118481,0,0,0)]),wt);P.position.set(30,30,-60),P.rotation.x=-.18,c.add(P);let D=[];for(let C=0;C<6;C++){let k=new Ve(We([I(Y(2,2,2),14737632,0,-1.4,0),I(Y(2.05,.8,1.6),2241348,0,-1.1,0),I(Y(.1,1.2,.1),1118481,0,-.2,0)]),wt);c.add(k),D.push(k)}o.updaters.push((C,k)=>D.forEach((G,te)=>{let E=(k*.02+te/6)%1*2-1;G.position.set(30,30+Math.sin(.18)*E*130,-60-Math.cos(.18)*E*130)}))});break;case"hacienda":De(()=>{j(ia(16,10,5,15788248,10504752,{balcony:!0}),-20,-30),H(-20,-30,8,5,5);let P=[];for(let D=0;D<20;D++)P.push(I(Y(.15,1.3,.15),5914672,D*2,.65,0));P.push(I(Y(40,.1,.1),5914672,19,1.1,0),I(Y(40,.1,.1),5914672,19,.6,0)),j(We(P),5,-50)});break;case"cano_cristales":break;case"pozos":De(()=>{for(let P=0;P<4;P++){let D=-60+P*38,C=-60+P%2*30;if(J(D,C,4))continue;let k=new Ve(We([I(Y(1,4,1),4210752,0,2,0),I(Y(3,.6,2),4210752,0,.3,1.5)]),wt),G=o.heightAt(D,C);k.position.set(D,G,C),c.add(k);let te=new Ve(We([I(Y(.5,.5,6),13672480,0,0,0),I(Y(1.2,1.4,.6),13672480,0,-.5,-3)]),wt);te.position.set(D,G+4.2,C),c.add(te),o.updaters.push((E,v)=>{te.rotation.x=Math.sin(v*1.2+P)*.3}),H(D,C,1.5,2,4)}});break;case"murallas":De(()=>{let P=[];P.push(I(Y(200,7,5),11049080,0,3.5,0));for(let D=-4;D<=4;D++)P.push(I(Y(6,9,6),10127978,D*22,4.5,0));ee(We(P),0,-96,1,o.heightAt(0,-95)),o.obstacles.push({t:"b",x:0,z:-96,hw:100,hd:2.5,h:7,y0:o.heightAt(0,-95)})});break;case"carnaval":De(()=>{let P=[],D=[14688288,14729248,2138176,2113760,14688448,16744480];for(let k=-84;k<=84;k+=28)for(let G=0;G<40;G++)P.push(I(en(.35,.6,3),D[G%6],-90+G*4.6,0,k+14,Math.PI,0,0));let C=new Ve(We(P),ip);C.position.y=9,c.add(C)});break;case"acordeones":De(()=>{j(We([I(Y(14,1.2,8),6965802,0,.6,0),I(Y(14,6,.3),2763306,0,4,-3.8),I(Y(.3,7,.3),3355443,-6.8,3.5,3.8),I(Y(.3,7,.3),3355443,6.8,3.5,3.8),I(Y(14,.4,8),14729248,0,7,0)]),20,0),H(20,0,7,4,1.2)});break;case"molinos":De(()=>{for(let P=0;P<7;P++){let D=-150+P*50,C=-150+P%2*20,k=new Ve(We([I(Ke(.8,1.4,40,8),15790320,0,20,0),I(Y(2,2,4),15790320,0,40,0)]),wt);k.position.set(D,0,C),c.add(k);let G=new Ve(We([0,1,2].map(te=>I(Y(1.2,18,.2),16316664,Math.sin(te*2.094)*9,Math.cos(te*2.094)*9,0,0,0,-te*2.094))),wt);G.position.set(D,40,C-2.2),c.add(G),o.updaters.push(te=>{G.rotation.z+=te*.9})}});break;case"mar_siete_colores":De(()=>{let P=new Ve(We([I(Y(5,2,16),16316664,0,1,0),I(Y(4,1.6,7),15790320,0,2.8,1),I(Y(4.1,.6,7.1),2241348,0,2.9,1),I(en(2.5,4,4),16316664,0,1,-9.5,-Math.PI/2,Math.PI/4,0,1,1,.6)]),wt);P.position.set(78,-.3,-20),P.rotation.y=.4,c.add(P),o.updaters.push((D,C)=>{P.position.y=-.3+Math.sin(C)*.15})});break;case"chicamocha":break;case"puente_boyaca":De(()=>{let P=[I(Y(4,.6,12),9077880,0,1.6,0)];for(let D=-2;D<=2;D++)P.push(I(Y(.3,.8,.3),9077880,1.9,2.3,D*2.5),I(Y(.3,.8,.3),9077880,-1.9,2.3,D*2.5));j(We(P),0,d(0)),j(We([I(Y(3,4,3),14209216,0,2,0),I(Ke(.5,.6,8),14209216,0,8,0),I(Ft(.9,0),12623920,0,12.6,0)]),14,d(14)-14),H(14,d(14)-14,1.5,1.5,12)});break;case"guatavita":break;case"monserrate":De(()=>{ee(We([I(en(1,1,10),3824186,0,.5,0)]),10,-240,150),ee(We([I(Y(6,4,10),16053492,0,2,0),I(Y(3,8,3),16053492,0,4,-4)]),10,-240,1,150)});break;case"trocha":De(()=>{let P=[];for(let C=-90;C<90;C+=4){let k=Math.sin(C/30)*25;P.push(I(Y(5,.05,4.2),6967344,k,0,C))}let D=new Ve(We(P),wt);c.add(D),D.geometry.attributes.position&&(()=>{let C=D.geometry.attributes.position;for(let k=0;k<C.count;k++)C.setY(k,o.heightAt(C.getX(k),C.getZ(k))+.06);C.needsUpdate=!0})(),j(uu(3820074),25*Math.sin(-20/30),-20,0),H(25*Math.sin(-20/30),-20,1.3,4,3),j(Jl(3820074),25*Math.sin(-35/30),-35,0),H(25*Math.sin(-35/30),-35,1.1,2.1,2.2)});break;case"sabana":break}let Ee={FuerzaNacional:3820090,Halcones:4868682,CartelDelNorte:6969920,FrenteAmazonico:3820074}[e.e[0]]||4868666;for(let P of o.outposts){let D=3+Math.floor(n()*3);for(let C=0;C<D;C++){let k=n()*Math.PI*2,G=4+n()*6,te=P.x+Math.cos(k)*G,E=P.z+Math.sin(k)*G;if(J(te,E,1.8))continue;let v=n();v<.35?(j(hp(),te,E,k+Math.PI/2),H(te,E,1.8,1.8,1.1)):v<.6?(j(cp(),te,E,k),H(te+.6,E,1.4,1,2.2)):v<.8&&!l?(j(cu(Ee),te,E,k),H(te,E,1.5,1.5,2.1)):(j(up([3824186,9054762,2771594][C%3]),te,E),re(te,E,.4,1))}if(!l&&n()<.6){let C=P.x+8,k=P.z-4;J(C,k,3)||(j(Jl(Ee),C,k,n()*3),H(C,k,1.8,1.8,2.2))}}let Ne=a.treeKinds,Xe=Math.round(a.trees*(t>=1?1:.6)),ve={};for(let P=0;P<Xe;P++){let D=Ne[Math.floor(n()*Ne.length)];r==="cocora"&&n()<.5&&(D="palma_cera");let C=(n()*2-1)*(Lt+18),k=(n()*2-1)*(Lt+18),G=Math.abs(C)<Lt-2&&Math.abs(k)<Lt-2;if(G&&(le(C,k,2)||J(C,k,1.5)))continue;let te=o.heightAt(Math.max(-Lt,Math.min(Lt,C)),Math.max(-Lt,Math.min(Lt,k)));if(o.water>-100&&te<o.water+.3||l&&G&&Math.abs((C+98)%28-14)>4&&Math.abs((k+98)%28-14)>4)continue;let E=.7+n()*.6;(ve[D]||(ve[D]=[])).push({x:C,z:k,y:te,s:E,ry:n()*Math.PI*2});let v=ap[D]*E;G&&v>0&&re(C,k,v,rp[D]*E,v>.5)}let Ge=[];for(let P=0;P<(e.biome==="desierto"||e.biome==="paramo"||e.biome==="andes"?60:25);P++){let D=(n()*2-1)*(Lt-5),C=(n()*2-1)*(Lt-5);if(le(D,C,3)||J(D,C,2)||o.isDeep(D,C))continue;let k=.8+n()*1.8;Ge.push({x:D,z:C,y:o.heightAt(D,C)-.2,s:k,ry:n()*6}),re(D,C,k*1,k*1.4,k>1.4)}ve.__rock=Ge;let _t=new kt;for(let[P,D]of Object.entries(ve)){if(!D.length)continue;let C=P==="__rock"?op(1):sp(P),k=new Da(C,wt,D.length);D.forEach((G,te)=>{_t.position.set(G.x,G.y,G.z),_t.rotation.set(0,G.ry,0),_t.scale.setScalar(G.s),_t.updateMatrix(),k.setMatrixAt(te,_t.matrix)}),k.castShadow=t>=1,k.receiveShadow=!1,c.add(k)}if(!l&&e.biome!=="isla"&&e.biome!=="caribe"){let P=[],D=e.biome==="paramo"?5922896:e.biome==="desierto"?11569754:e.biome==="llanos"?6978122:3033642,C=e.biome==="llanos"?10:22;for(let k=0;k<C;k++){let G=k/C*Math.PI*2+n()*.2,te=260+n()*60,E=(e.biome==="llanos"?20:60)+n()*(m*5+30),v=70+n()*50;e.biome==="desierto"||e.biome==="llanos"?P.push(I(Ft(1,1),D,Math.cos(G)*te,-5,Math.sin(G)*te,0,n()*3,0,v,E*.7,v*.8)):(P.push(I(en(v,E,9),D,Math.cos(G)*te,E/2-5,Math.sin(G)*te,0,n()*3,0)),P.push(I(en(v*.6,E*.75,8),new Le(D).multiplyScalar(.85).getHex(),Math.cos(G+.12)*(te+30),E*.37-5,Math.sin(G+.12)*(te+30))))}c.add(new Ve(We(P),wt))}if(Z.length){let P=new Ve(We(Z),wt);P.castShadow=t>=1,P.receiveShadow=!0,c.add(P)}let ze=e.obj;o.sites.type=ze.type;let tt=[...o.outposts].sort((P,D)=>P.z-D.z),rt=P=>tt[P%tt.length];if(ze.type==="recuperar"){o.sites.intel=[];for(let P=0;P<ze.n;P++){let D=rt(P),C=o.freeSpot(D.x,D.z,6,1),k=new Ve(We([I(Y(.9,.8,.6),5914672,0,.4,0),I(Y(.5,.05,.35),15781952,0,.83,0)]),wt);k.position.copy(C),c.add(k),o.sites.intel.push({pos:C,mesh:k,done:!1})}}if(ze.type==="sabotaje"){o.sites.targets=[];for(let P=0;P<ze.n;P++){let D=rt(P),C=o.freeSpot(D.x,D.z,5,3),k;e.landmark==="antenas"?k=We([I(Y(1.4,18,1.4),11579568,0,9,0),I(Y(.2,4,.2),13639712,0,19.5,0),I(Y(2,2,2),3815994,1.8,1,0)]):e.landmark==="cerros_mavecure"?k=We([I(Y(4,1.2,7),6974042,0,.6,0),I(Y(3,3,3),9071152,0,2.4,1),I(Ke(.3,.3,4),3355443,0,3,-2,.8,0,0)]):e.landmark==="pozos"?k=We([I(Ke(.5,.5,6),5921370,0,.6,0,0,0,Math.PI/2),I(Ke(.6,.6,1.4,10),13639712,0,1.4,0),I(Ke(.9,.9,.1,10),13639712,0,2.2,0)]):k=uu(5921354);let G=new Ve(k,wt);G.position.copy(C),G.rotation.y=n()*Math.PI,c.add(G),H(C.x,C.z,1.6,1.6,2.5),o.sites.targets.push({pos:C,mesh:G,done:!1,armed:!1,timer:0})}}if(ze.type==="rescatar"){o.sites.hostages=[];for(let P=0;P<ze.n;P++){let D=rt(P),C=o.freeSpot(D.x,D.z,4,1);o.sites.hostages.push(C)}}ze.type==="defender"&&(o.sites.defend=o.defend.clone().setY(o.heightAt(o.defend.x,o.defend.z))),o.extract.y=o.heightAt(o.extract.x,o.extract.z),o.spawn.y=o.heightAt(o.spawn.x,o.spawn.z);let oe=(P,D,C)=>{let k=new Ve(new es(C-.4,C,32),new on({color:D,transparent:!0,opacity:.7,side:_n,depthWrite:!1}));k.rotation.x=-Math.PI/2,k.position.set(P.x,P.y+.25,P.z),c.add(k);let G=new Ve(new zn(C*.15,C*.15,60,8,1,!0),new on({color:D,transparent:!0,opacity:.18,depthWrite:!1}));return G.position.set(P.x,P.y+30,P.z),c.add(G),{ring:k,beam:G}};o.extractMarker=oe(o.extract,4259712,5),o.extractMarker.ring.visible=o.extractMarker.beam.visible=!1,o.sites.defend&&(o.defendMarker=oe(o.sites.defend,4235519,14));let fe=wp[e.time]||wp.dia,pe=new Le(a.sky),Ie=new Le(a.fog);fe.tint&&(pe.lerp(new Le(fe.tint),e.time==="noche"?.88:.45),Ie.lerp(new Le(fe.tint),e.time==="noche"?.85:.4)),(e.weather==="lluvia"||e.weather==="tormenta")&&(pe.lerp(new Le(6975608),.45),Ie.lerp(new Le(6975608),.45));let xe=a.fogDensity;e.weather==="niebla"&&(xe*=2),e.weather==="lluvia"&&(xe*=1.3),e.weather==="tormenta"&&(xe*=1.6),e.time==="noche"&&(xe*=1.3),s.background=pe,s.fog=new Ca(Ie,xe),o.fogDensity=xe;let je=new xi(700,16,10),Be=new Float32Array(je.attributes.position.count*3),it=pe.clone().multiplyScalar(e.time==="noche"?.6:.85),ot=Ie.clone();for(let P=0;P<je.attributes.position.count;P++){let D=Math.max(0,je.attributes.position.getY(P)/700),C=ot.clone().lerp(it,Math.pow(D,.6));Be[P*3]=C.r,Be[P*3+1]=C.g,Be[P*3+2]=C.b}je.setAttribute("color",new Dt(Be,3));let pt=new Ve(je,new on({vertexColors:!0,side:Kt,fog:!1,depthWrite:!1}));if(c.add(pt),o.sky=pt,e.time==="noche"){let P=new Float32Array(900);for(let k=0;k<300;k++){let G=n()*Math.PI*2,te=n()*1.2+.2;P[k*3]=Math.cos(G)*Math.cos(te)*650,P[k*3+1]=Math.sin(te)*650,P[k*3+2]=Math.sin(G)*Math.cos(te)*650}let D=new Tt;D.setAttribute("position",new Dt(P,3));let C=new Na(D,new Hs({color:16777215,size:2,sizeAttenuation:!1,fog:!1}));c.add(C),o.stars=C}let F=new _i(fe.hemiTop,fe.hemiBot,fe.hemiI);c.add(F);let vt=new vi(fe.sun,e.weather==="claro"?fe.sunI:fe.sunI*.6);if(vt.position.set(60,140*fe.elev+20,40),c.add(vt),c.add(vt.target),t>=1){vt.castShadow=!0,vt.shadow.mapSize.set(2048,2048);let P=vt.shadow.camera;P.left=P.bottom=-45,P.right=P.top=45,P.near=1,P.far=400,vt.shadow.bias=-8e-4}if(o.lights={hemi:F,sun:vt,baseSun:vt.intensity,baseHemi:F.intensity},o.sunOffset=vt.position.clone(),e.weather==="lluvia"||e.weather==="tormenta"){let P=t>=1?2200:1200,D=new Float32Array(P*6);for(let G=0;G<P;G++){let te=(n()-.5)*60,E=n()*30,v=(n()-.5)*60;D.set([te,E,v,te+.05,E-.9,v],G*6)}let C=new Tt;C.setAttribute("position",new Dt(D,3));let k=new Ri(C,new Rn({color:11189196,transparent:!0,opacity:.45}));k.frustumCulled=!1,c.add(k),o.rain=k}return o}function hc(s,e,t,n){let i=n,a=null;for(let o of s.obstacles){let c,u;if(o.t==="c"){let m=e.x-o.x,g=e.z-o.z,y=t.x*t.x+t.z*t.z;if(y<1e-8)continue;let T=2*(m*t.x+g*t.z),M=m*m+g*g-o.r*o.r,A=T*T-4*y*M;if(A<0)continue;let w=Math.sqrt(A);c=(-T-w)/(2*y),u=(-T+w)/(2*y)}else{let m=-1/0,g=1/0;for(let[y,T,M,A]of[[e.x,t.x,o.x-o.hw,o.x+o.hw],[e.z,t.z,o.z-o.hd,o.z+o.hd]]){if(Math.abs(T)<1e-8){if(y<M||y>A){m=1/0;break}continue}let w=(M-y)/T,x=(A-y)/T;w>x&&([w,x]=[x,w]),m=Math.max(m,w),g=Math.min(g,x)}if(m>g)continue;c=m,u=g}if(u<0||c>i)continue;let h=Math.max(0,c),d=o.y0-.5,f=o.y0+o.h,p=e.y+t.y*h,_=e.y+t.y*Math.min(u,i);if(p>=d&&p<=f)h<i&&(i=h,a=o);else if(p>f&&_<f||p<d&&_>d){let m=p>f?f:d,g=t.y!==0?(m-e.y)/t.y:h;g>=0&&g<i&&(i=g,a=o)}}let r=1.2,l=!0;for(let o=.5;o<i;o+=r){let c=e.x+t.x*o,u=e.y+t.y*o,h=e.z+t.z*o;if(Math.abs(c)>140||Math.abs(h)>140)break;let d=s.heightAt(c,h);if(u<d){let f=o-r,p=o;for(let _=0;_<6;_++){let m=(f+p)/2;e.y+t.y*m<s.heightAt(e.x+t.x*m,e.z+t.z*m)?p=m:f=m}p<i&&(i=p,a="terrain");break}}return{dist:i,hit:a}}function aa(s,e,t){let n=t.x-e.x,i=t.y-e.y,a=t.z-e.z,r=Math.hypot(n,i,a);if(r<.01)return!0;let l={x:n/r,y:i/r,z:a/r};return hc(s,e,l,r-.3).hit===null}function uc(s,e,t){for(let i of s.obstacles)if(!(e.y>i.y0+i.h-.3))if(i.t==="c"){let a=e.x-i.x,r=e.z-i.z,l=Math.hypot(a,r),o=i.r+t;l<o&&l>1e-4&&(e.x=i.x+a/l*o,e.z=i.z+r/l*o)}else{let a=Math.max(i.x-i.hw,Math.min(e.x,i.x+i.hw)),r=Math.max(i.z-i.hd,Math.min(e.z,i.z+i.hd)),l=e.x-a,o=e.z-r,c=Math.hypot(l,o);if(c<t)if(c>1e-4)e.x=a+l/c*t,e.z=r+o/c*t;else{let u=i.hw-Math.abs(e.x-i.x),h=i.hd-Math.abs(e.z-i.z);u<h?e.x=i.x+Math.sign(e.x-i.x||1)*(i.hw+t):e.z=i.z+Math.sign(e.z-i.z||1)*(i.hd+t)}}let n=Lt-3;e.x=Math.max(-n,Math.min(n,e.x)),e.z=Math.max(-n,Math.min(n,e.z))}var gt=(s=0,e=0,t=0)=>new N(s,e,t),Xn=gt(),fc=gt(),$_=gt(),br=(s,e=gt())=>e.set(-Math.sin(s),0,-Math.cos(s)),ft=(s,e)=>s+Math.random()*(e-s),ra=(s,e,t)=>Math.max(e,Math.min(t,s)),pc=(s,e)=>{let t=s-e;for(;t>Math.PI;)t-=Math.PI*2;for(;t<-Math.PI;)t+=Math.PI*2;return t},dc=s=>Bi.find(e=>e.id===s)?.look;function xu(s,e){let t=document.createElement("canvas");t.width=64,t.height=64;let n=t.getContext("2d");n.font="bold 52px sans-serif",n.textAlign="center",n.lineWidth=6,n.strokeStyle="#000",n.strokeText(s,32,50),n.fillStyle=e,n.fillText(s,32,50);let i=new Ia(new zs({map:new Fa(t),depthTest:!1,transparent:!0}));return i.scale.set(.7,.7,.7),i.renderOrder=10,i}var ki=class{constructor(e,t){this.g=e,this.kind=t.kind,this.faction=t.faction,this.team=t.team,this.type=t.type||"fusilero";let n=su[this.type]||su.fusilero;this.T=n,this.boss=!!t.boss,this.name=t.name||n.name,this.maxHp=t.hp||n.hp,this.hp=this.maxHp,this.alive=!0,this.pos=t.pos.clone(),this.home=t.pos.clone(),this.yaw=ft(0,Math.PI*2),this.state=t.state||(this.kind==="enemy"?"patrol":this.kind==="ally"?"follow":this.kind==="hostage"?"captive":"wander"),this.goal=null,this.target=null,this.lastSeen=null,this.lastSeenT=-99,this.suspicion=0,this.fireCd=ft(.5,1.5),this.burst=0,this.decideT=0,this.perceiveT=ft(0,.25),this.stuckT=0,this.lastPos=this.pos.clone(),this.weapon=t.weapon||(this.kind==="enemy"||this.kind==="ally"?this.type==="fusilero"&&$f[this.faction]||n.weapon:null),this.speedNow=0,this.crouch=!1,this.downT=0,this.surrendered=!1,this.spared=!1,this.triedSurrender=!1,this.fleeT=0,this.deadT=0,this.grenadeT=ft(12,25),this.aimPitch=0,this.moveSpeed=(n.speed||3)*(this.kind==="civil"?.6:1);let i=t.look;if(!i){let a=bi[this.faction]?.color??6710886;if(this.kind==="civil"||this.kind==="hostage"){let r=[13680800,3828400,12599360,14733376,4235376,15790320];i={skin:[9263675,5913124,13212534,8014640][Math.floor(Math.random()*4)],top:r[Math.floor(Math.random()*r.length)],pants:3816016,hat:Math.random()<.4?"vueltiao":"none",hatColor:15260864,hair:1118481,longHair:Math.random()<.4,sleeves:!1}}else{let r={FuerzaNacional:"casco",Halcones:"gorra",CartelDelNorte:Math.random()<.5?"gorra":"none",FrenteAmazonico:Math.random()<.5?"boina":"panoleta"},l=this.faction==="CartelDelNorte"?[14737632,2763306,8002074,3824288][Math.floor(Math.random()*4)]:a;i={skin:[9263675,6963240,11895902,10118724][Math.floor(Math.random()*4)],top:l,pants:this.faction==="CartelDelNorte"?2767450:new Le(a).multiplyScalar(.7).getHex(),hat:r[this.faction]||"none",hatColor:new Le(a).multiplyScalar(.6).getHex(),hair:1118481,beard:Math.random()<.3,camo:this.faction==="FuerzaNacional",vest:this.type==="ametrallador"?2763298:this.boss?1710618:void 0,heavy:this.boss||this.type==="ametrallador"}}}this.model=na(i),this.boss&&this.model.scale.setScalar(1.12),this.weapon&&cs(this.model,this.weapon),this.model.position.copy(this.pos),this.model.traverse(a=>{a.isMesh&&(a.castShadow=e.quality>=1)}),e.scene.add(this.model),this.icon=null}get eye(){return $_.set(this.pos.x,this.pos.y+(this.crouch||this.state==="captive"?1:1.55),this.pos.z)}setIcon(e){this.iconT!==e&&(this.iconT=e,this.icon&&(this.model.remove(this.icon),this.icon=null),e&&(this.icon=this.g.icons[e].clone(),this.icon.position.y=2.3,this.model.add(this.icon)))}hostileTo(e){return!e.alive||e.surrendered||this.team==="C"||e.team==="C"?!1:this.team!==e.team}hurt(e,t,n=!1){if(!this.alive)return;let i=this.g;if(this.kind==="ally"){this.hp-=e,this.hp<=0&&(this.hp=0,this.downT=10,this.state="down",i.msg(`${this.name} est\xE1 herido. Se recupera en unos segundos.`));return}if(this.hp-=e,t&&t.team&&this.kind==="enemy"&&this.alertTo(t.pos,t),this.kind==="civil"||this.kind==="hostage"){t&&t.isPlayer?(this.die(t),i.karma({hum:-8,fac:{Civiles:-10}},"Herir a un civil inocente"),i.stats.civHurt++):this.hp<=0&&this.die(t),!this.alive&&this.kind==="hostage"?(i.msg(`${this.name} ha muerto.`,3),i.checkObjectives()):(this.state="flee",this.fleeFrom=t?t.pos.clone():this.pos.clone(),this.fleeT=6);return}if(this.surrendered){t&&t.isPlayer&&(i.karma({hum:-7,honor:-3},"Ejecutar a alguien que se rindi\xF3"),i.stats.execs++),this.die(t,n);return}if(this.hp<=0){this.die(t,n);return}!this.boss&&!this.triedSurrender&&this.hp<this.maxHp*.3&&this.kind==="enemy"&&(this.triedSurrender=!0,Math.random()<.22&&this.surrender())}surrender(){this.surrendered=!0,this.state="surrender",this.target=null,this.setIcon("flag"),this.model.userData.weapon&&(this.model.userData.weapon.visible=!1),this.g.msg("Un enemigo se rinde. Ac\xE9rcate y pulsa USAR (E) para perdonarlo."),this.g.onNeutralized(this)}spare(){this.spared=!0,this.state="fleeing",this.fleeT=20,this.g.karma({hum:4,honor:1},"Perdonar a un enemigo rendido"),this.g.stats.spared++,this.setIcon(null)}die(e,t){if(!this.alive)return;this.alive=!1,this.state="dead",this.deadT=0,this.setIcon(null);let n=this.g;this.kind==="enemy"&&(e&&e.isPlayer&&(n.stats.kills++,t&&n.stats.heads++),this.surrendered||n.onNeutralized(this),Math.random()<.4*n.diff.res+(this.boss?1:0)&&n.spawnPickup(this.pos.clone(),Math.random()<.7?"ammo":Math.random()<.6?"med":"gren"),this.boss&&(n.bossDead=!0,n.msg(`${this.name} ha ca\xEDdo.`),n.checkObjectives()))}alertTo(e,t){!this.alive||this.surrendered||this.kind!=="enemy"||(this.lastSeen=e.clone(),this.lastSeenT=this.g.time,t&&this.hostileTo(t)&&(this.target=t),(this.state==="patrol"||this.state==="search"||this.state==="investigate")&&(this.state="combat"),this.suspicion=1)}update(e){let t=this.g,n=t.W;if(!this.alive){this.laser&&(this.laser.visible=!1),this.deadT+=e;let o=Math.min(1,this.deadT*3);this.model.rotation.x=-o*Math.PI/2*.98,this.model.position.y=this.pos.y+o*.15,this.deadT>25&&(this.model.visible=!1);return}let i=null,a=0,r="idle",l=null;switch(this.perceiveT-=e,this.perceiveT<=0&&(this.kind==="enemy"||this.kind==="ally")&&this.state!=="surrender"&&this.state!=="fleeing"&&this.state!=="down"&&(this.perceiveT=.25,this.perceive()),this.state){case"patrol":{!this.goal||this.pos.distanceTo(this.goal)<1.5?(this.waitT=(this.waitT??ft(1,4))-e,this.waitT<=0&&(this.goal=n.freeSpot(this.home.x,this.home.z,12),this.waitT=ft(2,6))):(i=this.goal,a=this.moveSpeed*.45);break}case"investigate":case"search":{this.lastSeen&&this.pos.distanceTo(this.lastSeen)>2?(i=this.lastSeen,a=this.moveSpeed*.8):(this.searchT=(this.searchT??6)-e,this.searchT<=0?(this.state="patrol",this.searchT=6,this.home.copy(this.pos),this.setIcon(null)):this.yaw+=e*1.2);break}case"combat":{let o=this.target,c=o&&o.alive&&this.canSeeT>0;this.decideT-=e;let u=o?this.pos.distanceTo(o.pos):99;if(o&&(c||t.time-this.lastSeenT<1.5)){if(l=Math.atan2(-(o.pos.x-this.pos.x),-(o.pos.z-this.pos.z)),this.decideT<=0){this.decideT=ft(.8,2);let h=this.T.range;u>h*.85?(this.goal=o.pos.clone(),this.mode="approach"):Math.random()<.55&&this.type!=="francotirador"?(this.goal=this.findCover(o)||this.strafePoint(o),this.mode="cover"):this.type==="escopetero"||this.type==="sicario"?(this.goal=o.pos.clone(),this.mode="rush"):(this.goal=Math.random()<.5?this.strafePoint(o):null,this.mode="hold")}if(this.goal&&this.pos.distanceTo(this.goal)>1?(i=this.goal,a=this.moveSpeed*(this.mode==="approach"||this.mode==="rush"?.95:.75)):this.crouch=this.mode==="cover"||this.type==="francotirador",this.type==="francotirador"&&c){if(!this.laser){let d=new Tt;d.setAttribute("position",new Dt(new Float32Array(6),3)),this.laser=new Ki(d,new Rn({color:16719904,transparent:!0,opacity:.6})),this.laser.frustumCulled=!1,t.scene.add(this.laser)}let h=this.fireCd<1.3;if(this.laser.visible=h,h){let d=this.muzzlePos(),f=this.laser.geometry.attributes.position;f.setXYZ(0,d.x,d.y,d.z),f.setXYZ(1,o.pos.x,o.pos.y+1.3,o.pos.z),f.needsUpdate=!0}}else this.laser&&(this.laser.visible=!1);if(this.fireCd-=e,c&&this.fireCd<=0&&u<this.T.range*1.25){this.burst<=0&&(this.burst=this.T.burst+(this.boss?3:0)),this.shootAt(o,u),this.burst--;let h=Rt[this.weapon]||Rt.ak47;this.fireCd=this.burst>0?60/h.rpm*1.15:this.T.cd*ft(.8,1.4)*(this.boss?.7:1)}this.grenadeT-=e,!c&&this.kind==="enemy"&&this.grenadeT<=0&&u<28&&u>8&&(this.type==="fusilero"||this.boss)&&(this.grenadeT=ft(18,30),t.throwGrenade(this,o.pos.clone()))}else this.state=this.kind==="ally"?"follow":"search",this.searchT=8,this.target=null,this.crouch=!1,this.laser&&(this.laser.visible=!1),this.kind==="enemy"&&this.setIcon("q");break}case"follow":{let o=t.player,c=this.pos.distanceTo(o.pos);c>7?(i=Xn.copy(o.pos).addScaledVector(br(o.yaw+(this.slot||0),fc),-3.5).clone(),a=c>14?this.moveSpeed*1.15:this.moveSpeed*.8):c<2.5&&(i=Xn.copy(this.pos).add(fc.copy(this.pos).sub(o.pos).setY(0).normalize().multiplyScalar(2)).clone(),a=1.5),c>45&&this.pos.copy(n.freeSpot(o.pos.x,o.pos.z,4));break}case"down":{this.downT-=e,r="kneel",this.downT<=0&&(this.hp=this.maxHp*.6,this.state="follow");break}case"surrender":{r="surrender";break}case"fleeing":case"flee":{this.fleeT-=e;let o=this.fleeFrom||t.player.pos,c=Xn.copy(this.pos).sub(o).setY(0);c.lengthSq()<.01&&c.set(1,0,0),c.normalize(),i=this.pos.clone().addScaledVector(c,6),a=this.moveSpeed*1.2,this.fleeT<=0&&(this.state==="fleeing"?(this.alive=!1,this.model.visible=!1):this.state="cower");break}case"cower":{r="cower",this.cowerT=(this.cowerT??8)-e,this.cowerT<=0&&(this.cowerT=8,this.state="wander");break}case"wander":{!this.goal||this.pos.distanceTo(this.goal)<1.2?(this.waitT=(this.waitT??2)-e,this.waitT<=0&&(this.goal=n.freeSpot(this.home.x,this.home.z,10),this.waitT=ft(3,8))):(i=this.goal,a=1.3);break}case"captive":{r="kneel";break}case"escort":{let o=t.player,c=this.pos.distanceTo(o.pos);c>3&&(i=o.pos,a=c>8?5.5:3.5),c>40&&this.pos.copy(n.freeSpot(o.pos.x,o.pos.z,3)),this.pos.distanceTo(n.extract)<5.5&&(this.state="saved",this.model.visible=!1,this.alive=!1,t.onHostageSaved(this));break}}if(i){let o=i.x-this.pos.x,c=i.z-this.pos.z,u=Math.hypot(o,c);if(u>.3){let h=a*(this.crouch?.5:1)*(n.water>-100&&this.pos.y<n.water-.3?.6:1),d=this.pos.x+o/u*h*e,f=this.pos.z+c/u*h*e;n.isDeep(d,f)?this.goal=null:(this.pos.x=d,this.pos.z=f),l===null&&(l=Math.atan2(-o,-c)),this.speedNow=h,a>.1&&r==="idle"&&(r=a>4?"run":"walk")}this.stuckT+=e,this.stuckT>1.2&&(this.pos.distanceTo(this.lastPos)<.4&&(this.goal=n.freeSpot(this.pos.x,this.pos.z,8),this.decideT=0),this.stuckT=0,this.lastPos.copy(this.pos))}else this.speedNow=0;this.state!=="captive"&&this.state!=="surrender"&&uc(n,this.pos,.38),this.pos.y=n.heightAt(this.pos.x,this.pos.z),l!==null&&(this.yaw+=pc(l,this.yaw)*Math.min(1,e*8)),this.crouch&&r==="idle"&&(r="crouch"),r==="idle"&&this.state==="combat"&&!i&&(r=this.crouch?"crouch":"aim"),this.model.position.copy(this.pos),this.model.rotation.y=this.yaw,yr(this.model,e,this.speedNow,r,this.aimPitch)}perceive(){let e=this.g,t=e.W,n=[e.player,...e.agents.filter(u=>u!==this&&(u.kind==="enemy"||u.kind==="ally"))],i=null,a=1e9,r=e.level.time==="noche"?.6:1,l=e.level.weather==="niebla"?.65:e.level.weather==="tormenta"?.75:1,o=(this.kind==="ally"?45:this.type==="francotirador"?110:60)*r*l,c=this.eye.clone();this.canSeeT=0;for(let u of n){if(!this.hostileTo(u))continue;let h=this.pos.distanceTo(u.pos),d=o*(u.isPlayer&&e.player.crouch?.6:1)*(u.isPlayer&&e.player.inBush?.7:1);if(this.state==="combat"&&(d*=1.4),h>d||Math.abs(pc(Math.atan2(-(u.pos.x-this.pos.x),-(u.pos.z-this.pos.z)),this.yaw))>1.1&&h>10&&this.state!=="combat"&&this.kind!=="ally")continue;let p=gt(u.pos.x,u.pos.y+(u.crouch?.9:1.4),u.pos.z);aa(t,c,p)&&h<a&&(a=h,i=u)}if(i){if(this.kind==="enemy"&&this.state!=="combat"){let u=i.isPlayer?(1.4-a/(o*1.1))*(e.player.crouch?.6:1.2)*(e.player.firing?3:1):2;if(this.suspicion+=Math.max(.15,u)*.25*2.2,this.setIcon("q"),this.suspicion<1){this.lastSeen=i.pos.clone(),this.state="investigate",this.searchT=6;return}e.agents.forEach(h=>{h!==this&&h.kind==="enemy"&&h.team===this.team&&h.pos.distanceTo(this.pos)<30&&h.alertTo(i.pos,i)})}this.target=i,this.lastSeen=i.pos.clone(),this.lastSeenT=e.time,this.canSeeT=1,this.state!=="combat"&&(this.state="combat",this.decideT=0,this.fireCd=Math.max(this.fireCd,ft(.6,1.3))),this.kind==="enemy"&&this.setIcon("ex")}else this.suspicion=Math.max(0,this.suspicion-.05),this.kind==="enemy"&&this.state==="patrol"&&this.setIcon(null)}findCover(e){let t=this.g.W,n=null,i=-1e9;for(let a of t.covers){let r=Math.hypot(a.x-this.pos.x,a.z-this.pos.z);if(r>16||r<1)continue;let l=a.ox-a.x,o=a.oz-a.z,c=e.pos.x-a.x,u=e.pos.z-a.z,h=(l*c+o*u)/(Math.hypot(l,o)*Math.hypot(c,u)+1e-6),d=Math.hypot(c,u);if(d<6||d>this.T.range)continue;let f=h*3-r*.15+Math.random()*.5;f>i&&(i=f,n=a)}return n&&i>1?gt(n.x,0,n.z):null}strafePoint(e){let t=Xn.copy(e.pos).sub(this.pos).setY(0).normalize(),n=gt(-t.z,0,t.x).multiplyScalar(ft(-6,6));return this.g.W.freeSpot(this.pos.x+n.x,this.pos.z+n.z,1.5)}shootAt(e,t){let n=this.g,i=Rt[this.weapon]||Rt.ak47,a=this.kind==="enemy",r=a?n.diff.enemyAcc:.55;this.boss&&(r=Math.min(.95,r+.15));let l=r*.8*ra(1.15-t/(this.T.range*1.5),.15,1);e.isPlayer&&(n.player.crouch&&(l*=.75),n.player.moving&&(l*=n.player.sprinting?.6:.82),n.player.inWater&&(l*=.9)),this.speedNow>.5&&(l*=.7),this.type==="francotirador"&&(l=Math.min(.85,l*1.25));let o=i.pellets||1,c=this.muzzlePos(),u=!1;for(let f=0;f<Math.min(o,3);f++){let p=Math.random()<l,_=gt(e.pos.x,e.pos.y+(e.crouch?.8:1.2),e.pos.z);p||_.add(gt(ft(-1.5,1.5),ft(-.5,1.5),ft(-1.5,1.5))),n.tracer(c,_,a?16756832:10551184),p&&(u=!0)}let h=this.type==="francotirador";if(u){let f=i.damage*(o>1?2.2:1)*(a?n.diff.enemyDmg*.24:.9);h&&(f*=.75),e.isPlayer?n.damagePlayer(f,this.pos):e.hurt(f,this)}let d=this.pos.distanceTo(n.player.pos);ic(this.weapon,d),n.flash(c),h&&e.isPlayer&&t>25&&n.msg("\xA1Francotirador! Busca cobertura.",1.2)}muzzlePos(){let e=this.model.userData,t=gt(0,0,lu[this.weapon]||-.7);return e.weapon?(this.model.updateMatrixWorld(!0),e.weapon.localToWorld(t)):t.copy(this.pos).setY(this.pos.y+1.4),t}},mc=class{constructor(e,t,n,i){this.renderer=e,this.ui=t,this.input=n,this.save=i,this.camera=new zt(65,innerWidth/innerHeight,.1,1200),this.camera.rotation.order="YXZ",this.icons={q:xu("?","#ffd23a"),ex:xu("!","#ff3a3a"),flag:xu("\u2691","#ffffff")},this.running=!1,this.paused=!1}get quality(){return this.save.settings.quality??1}start(e,t=[]){this.dispose(),this.level=e,this.mods=t,this.diff=_r[this.save.difficulty??1];let n=this.scene=new mi;this.W=Ap(n,e,this.quality),this.time=0,this.agents=[],this.projectiles=[],this.effects=[],this.pickups=[],this.fires=[],this.stats={kills:0,heads:0,shots:0,hits:0,civHurt:0,execs:0,spared:0,time:0,karma:[]},this.bossDead=!e.boss,this.heliDead=!e.heli,this.neutralized=0,this.saved=0,this.collected=0,this.sabotaged=0,this.objDone=!1,this.needExtract=!1,this.ended=!1,this.defT=e.obj.t||0;let i=this.diff.res,a=this.player={isPlayer:!0,team:"P",alive:!0,pos:this.W.spawn.clone(),vy:0,onGround:!0,yaw:0,pitch:-.05,hp:100,maxHp:100,stamina:100,crouch:!1,aiming:!1,moving:!1,sprinting:!1,lastHurt:-99,fireCd:0,reloadT:0,recoil:0,swingT:0,interactT:0,shoulder:1,firing:!1,weapons:this.save.unlockedWeapons(),cur:2,ammo:{},grenades:Math.round(3*i),medkits:Math.max(1,Math.round(2*i))};a.cur=Math.min(2,a.weapons.length-1);for(let h of a.weapons){let d=Rt[h];a.ammo[h]={mag:d.mag,res:Math.round(d.reserve*i)}}if(t.includes("municion"))for(let h of a.weapons)a.ammo[h].res=Math.round(a.ammo[h].res*1.6);t.includes("botiquin")&&(a.medkits+=2),t.includes("granadas")&&(a.grenades+=2),a.model=na(this.save.look),a.model.traverse(h=>{h.isMesh&&(h.castShadow=this.quality>=1)}),n.add(a.model),cs(a.model,a.weapons[a.cur]);let r=e,l=this.diff.count*(t.includes("menos")?.75:1),o=(h,d)=>{if(!h)return;let[f,p,_]=h,m=Math.max(2,Math.round(p*l));for(let g=0;g<m;g++){let y=this.W.outposts[g%this.W.outposts.length],T=this.W.freeSpot(y.x,y.z,10),M=new ki(this,{kind:"enemy",faction:f,team:d,type:_[g%_.length],pos:T});t.includes("alerta")&&(M.state="search",M.lastSeen=this.W.spawn.clone().add(gt(ft(-20,20),0,ft(-30,-10)))),this.agents.push(M)}};if(r.obj.type==="defender"){this.reserve=[];let[h,d,f]=r.e,p=Math.round(d*l),_=Math.ceil(p*.35);o([h,_,f],"E1");for(let m=_;m<p;m++)this.reserve.push({fac:h,type:f[m%f.length]});this.waveT=8}else o(r.e,"E1");if(o(r.e2,"E2"),r.boss){let h=[...this.W.outposts].sort((f,p)=>f.z-p.z)[0],d=new ki(this,{kind:"enemy",faction:r.e[0],team:"E1",type:r.boss.type,pos:this.W.freeSpot(h.x,h.z,4),boss:!0,hp:r.boss.hp*(.7+this.diff.id*.15),name:r.boss.name,look:r.boss.char?dc(r.boss.char):void 0});this.agents.push(d),this.boss=d}this.enemyTotal=this.agents.filter(h=>h.kind==="enemy").length+(this.reserve?.length||0);let c=(r.allies||0)+(t.includes("aliado")?1:0),u=["MET","BOY","SAN","ATL","QUI","VID"].includes(r.id);for(let h=0;h<c;h++){let d=h===0&&!u&&r.chapter!==2,f=h===0&&u,p=new ki(this,{kind:"ally",faction:u?"FuerzaNacional":"FrenteAmazonico",team:"P",type:"fusilero",pos:this.W.freeSpot(a.pos.x+(h?3:-3),a.pos.z+2,2),hp:220,name:d?"Marcos":f?"Capitana Restrepo":"Aliado",look:d?dc("marcos"):f?dc("capitana_restrepo"):void 0,weapon:u?"galil":"ak47"});p.slot=h%2?.8:-.8,this.agents.push(p)}for(let h=0;h<(r.civ||0);h++){let d=this.W.outposts[(h+1)%this.W.outposts.length],f=h%2?this.W.spawn.clone().add(gt(ft(-25,25),0,-20)):gt(d.x+ft(-15,15),0,d.z+18);this.agents.push(new ki(this,{kind:"civil",faction:"Civiles",team:"C",type:"fusilero",pos:this.W.freeSpot(f.x,f.z,6),hp:40}))}this.W.sites.hostages&&this.W.sites.hostages.forEach((h,d)=>{let f=new ki(this,{kind:"hostage",faction:"Civiles",team:"C",pos:h,hp:60,state:"captive",name:r.rescueLucia?"Luc\xEDa":"Reh\xE9n",look:r.rescueLucia?dc("lucia"):void 0});this.agents.push(f)}),r.heli&&(this.heli={model:fp(),hp:900,maxHp:900,alive:!0,t:0,fireCd:3,active:!1,pos:gt(0,40,-120)},n.add(this.heli.model),this.heli.model.position.copy(this.heli.pos));for(let h of this.W.outposts)Math.random()<.8&&this.spawnPickup(this.W.freeSpot(h.x,h.z,8),"ammo"),Math.random()<.4&&this.spawnPickup(this.W.freeSpot(h.x,h.z,8),"med");this.spawnPickup(this.W.freeSpot(a.pos.x+4,a.pos.z-4,2),"ammo"),this.tracerPool=[],this.flashMesh=new Ve(new xi(.18,6,4),new on({color:16765056,transparent:!0,opacity:.9})),this.flashMesh.visible=!1,n.add(this.flashMesh),this.muzzleLight=new er(16756832,0,12),n.add(this.muzzleLight),r.time==="noche"&&(this.flashlight=new Qa(16773328,40,45,.45,.5,1.2),n.add(this.flashlight),n.add(this.flashlight.target)),this.partGeo=new ti(.12,.12,.12),n.add(this.camera),this.camDist=3,this.shake=0,this.lightningT=ft(6,14),this.running=!0,this.paused=!1,this.updateObjectiveText(),this.msg(vr[r.obj.type](r.obj),5),r.tutorial&&setTimeout(()=>this.msg(this.input.isTouch?"Joystick izquierdo: moverte \xB7 Arrastra a la derecha: mirar \xB7 Bot\xF3n \u{1F525}: disparar":"WASD: moverte \xB7 Rat\xF3n: apuntar \xB7 Clic: disparar \xB7 Clic derecho: mira \xB7 R: recargar \xB7 E: usar \xB7 G: granada",7),1200),Ep(r)}dispose(){this.scene&&(this.scene.traverse(e=>{e.geometry&&!e.geometry.userData?.shared&&e.geometry.dispose?.()}),this.scene=null,this.running=!1,mu())}msg(e,t=3){this.ui.toast(e,t)}karma(e,t){this.save.applyKarma(e),this.stats.karma.push({ch:e,reason:t});let n=[];e.hum&&n.push(`Humanidad ${e.hum>0?"+":""}${e.hum}`),e.honor&&n.push(`Honor ${e.honor>0?"+":""}${e.honor}`),this.ui.karmaToast(n.join(" \xB7 "),t,(e.hum||0)+(e.honor||0)>=0),Mp((e.hum||0)+(e.honor||0)>=0)}update(e){if(!this.running||this.paused)return;this.time+=e,this.stats.time+=e;let t=this.input,n=this.player,i=this.W;if(t.consume("pause")||t.consume("lockLost")){this.ui.pause();return}this.updatePlayer(e);for(let a of this.agents)a.update(e);this.heli&&this.updateHeli(e),this.updateProjectiles(e),this.updateEffects(e),this.updatePickups(e),this.updateObjectives(e);for(let a of i.updaters)a(e,this.time);if(i.rain){i.rain.position.set(this.camera.position.x,this.camera.position.y-12,this.camera.position.z);let a=i.rain.geometry.attributes.position;for(let r=0;r<a.count;r+=2){let l=a.getY(r)-e*26;l<0&&(l+=30),a.setY(r,l),a.setY(r+1,l-.9)}a.needsUpdate=!0}this.level.weather==="tormenta"&&(this.lightningT-=e,this.lightningT<=0&&(this.lightningT=ft(7,16),this.lightning=.25,setTimeout(()=>bp(),600))),this.lightning>0&&(this.lightning-=e,i.lights.hemi.intensity=i.lights.baseHemi*(this.lightning>0?3:1)),i.lights.sun.position.copy(n.pos).add(i.sunOffset),i.lights.sun.target.position.copy(n.pos),i.sky&&i.sky.position.copy(this.camera.position),i.stars&&i.stars.position.copy(this.camera.position),this.flashlight&&(this.flashlight.position.copy(n.pos).add(gt(0,1.5,0)).addScaledVector(br(n.yaw,fc),.5),br(n.yaw,Xn),Xn.y=Math.sin(n.pitch),this.flashlight.target.position.copy(this.camera.position).addScaledVector(Xn,10)),this.ui.updateHUD(this)}updatePlayer(e){let t=this.input,n=this.player,i=this.W,[a,r]=t.takeLook(),o=n.aiming&&Rt[n.weapons[n.cur]].scope?.3:n.aiming?.6:1;n.yaw-=a*o,n.pitch=ra(n.pitch-r*o,-1.2,1);let c=this.diff.aimAssist*(t.usingTouch?1:.35);if(c>0&&(n.aiming||t.fire)){let S=this.assistTarget(.12+c*.1);if(S){let U=S.eye,R=Math.atan2(-(U.x-this.camera.position.x),-(U.z-this.camera.position.z)),z=Math.atan2(U.y-.2-this.camera.position.y,Math.hypot(U.x-this.camera.position.x,U.z-this.camera.position.z));n.yaw+=pc(R,n.yaw)*Math.min(1,e*4*c),n.pitch+=(z-n.pitch)*Math.min(1,e*3*c)}}t.consume("crouch")&&(n.crouch=!n.crouch),t.consume("shoulder")&&(n.shoulder*=-1),n.aiming=(t.aim||t.aimToggle)&&n.swingT<=0;let u=n.weapons[n.cur],h=Rt[u];for(let S=1;S<=10;S++)t.consume("slot"+S)&&S<=n.weapons.length&&this.switchWeapon(S-1);if(t.consume("next")&&this.switchWeapon((n.cur+1)%n.weapons.length),t.consume("prev")&&this.switchWeapon((n.cur-1+n.weapons.length)%n.weapons.length),t.consume("melee")&&u!=="machete"){let S=n.cur;this.switchWeapon(0),this.fireWeapon(),n.backTo=S}if(t.consume("reload")&&this.reload(),t.consume("medkit")&&this.useMedkit(),t.consume("grenade"))if(n.grenades>0){n.grenades--;let S=this.camDir();this.throwGrenade(n,null,S)}else this.msg("Sin granadas");t.consume("map")&&this.ui.toggleObjectives(this);let d=t.move.x,f=t.move.y,p=Math.hypot(d,f);n.moving=p>.1,n.sprinting=t.sprint&&n.moving&&f>.2&&!n.aiming&&n.stamina>5&&!n.crouch,n.sprinting?n.stamina=Math.max(0,n.stamina-e*18):n.stamina=Math.min(100,n.stamina+e*14),n.inWater=i.water>-100&&n.pos.y<i.water-.25;let _=n.sprinting?7.2:n.crouch?2.4:n.aiming?3.2:4.6;n.inWater&&(_*=.6);let m=br(n.yaw,Xn),g=fc.set(-m.z,0,m.x),y=n.pos.x,T=n.pos.z,M=i.heightAt(y,T);if(n.moving){let S=_*Math.min(1,p);n.pos.x+=(m.x*f+g.x*d)/Math.max(1,p)*S*e,n.pos.z+=(m.z*f+g.z*d)/Math.max(1,p)*S*e}uc(i,n.pos,.42);let A=i.heightAt(n.pos.x,n.pos.z);(i.isDeep(n.pos.x,n.pos.z)||A-M>.8*Math.max(1,_*e*4)&&A>n.pos.y+.6)&&(n.pos.x=y,n.pos.z=T),t.consume("jump")&&n.onGround&&(n.vy=6.5,n.onGround=!1,n.crouch=!1),n.vy-=20*e,n.pos.y+=n.vy*e;let w=i.heightAt(n.pos.x,n.pos.z);n.pos.y<=w?(n.pos.y=w,n.vy=0,n.onGround=!0):n.pos.y-w>.25&&(n.onGround=!1),n.onGround&&n.pos.y<w+.3&&(n.pos.y=w),n.moving&&n.onGround&&(n.stepT=(n.stepT||0)-e*_,n.stepT<=0&&(n.stepT=1.7,Sp(n.inWater))),!this.diff.noHud&&this.time-n.lastHurt>5&&n.hp<70&&(n.hp=Math.min(70,n.hp+e*6)),n.fireCd-=e,n.swingT-=e,n.recoil=Math.max(0,n.recoil-e*2.5),n.reloadT>0&&(n.reloadT-=e,n.reloadT<=0&&this.finishReload()),n.firing=!1,t.fire?((h.auto||!n.fireLatch)&&this.fireWeapon(),n.fireLatch=!0):n.fireLatch=!1,n.backTo!==void 0&&n.swingT<=0&&(this.switchWeapon(n.backTo),n.backTo=void 0),this.updateInteract(e),n.model.position.copy(n.pos),n.model.rotation.y=n.yaw;let x=n.swingT>0?"walk":n.crouch?"crouch":n.aiming||this.time-n.lastShot<.6?n.moving?"walk":"aim":n.moving?n.sprinting?"run":"walk":"idle";n.model.userData.swing=n.swingT>0?Math.sin((.35-n.swingT)/.35*Math.PI)*2.2:0,yr(n.model,e,n.moving?_:0,x,n.pitch*.8),n.inBush=!1,this.updateCamera(e)}updateCamera(e){let t=this.player,n=this.W,i=this.camera,a=t.aiming&&Rt[t.weapons[t.cur]].scope,r=a?.01:t.aiming?1.9:3.6;this.camDist+=(r-this.camDist)*Math.min(1,e*12);let l=t.crouch?1.15:1.6,o=gt(t.pos.x,t.pos.y+l,t.pos.z),c=t.pitch+t.recoil*.4,u=gt(-Math.sin(t.yaw)*Math.cos(c),Math.sin(c),-Math.cos(t.yaw)*Math.cos(c)),h=gt(Math.cos(t.yaw),0,-Math.sin(t.yaw)),d=a?0:(t.aiming?.72:.85)*t.shoulder,f=o.clone().addScaledVector(h,d).add(gt(0,a?0:t.aiming?.22:.38,0)),p=f.clone().addScaledVector(u,-this.camDist),_=p.clone().sub(f),m=_.length();if(m>.05){let y=hc(n,f,_.clone().divideScalar(m),m);y.hit&&(p=f.clone().addScaledVector(_,Math.max(.05,(y.dist-.25)/m)))}p.y=Math.max(p.y,n.heightAt(p.x,p.z)+.3),this.shake>0&&(this.shake-=e,p.add(gt(ft(-1,1),ft(-1,1),ft(-1,1)).multiplyScalar(this.shake*.4))),i.position.copy(p),i.rotation.set(c,t.yaw,0);let g=a?18:t.aiming?50:65;Math.abs(i.fov-g)>.1&&(i.fov+=(g-i.fov)*Math.min(1,e*14),i.updateProjectionMatrix()),t.model.visible=!a&&this.camDist>.6,this.ui.scope(a)}camDir(){let e=this.player,t=e.pitch+e.recoil*.4;return gt(-Math.sin(e.yaw)*Math.cos(t),Math.sin(t),-Math.cos(e.yaw)*Math.cos(t))}assistTarget(e){let t=this.camera.position,n=this.camDir(),i=null,a=e;for(let r of this.agents){if(!r.alive||r.kind!=="enemy"||r.surrendered)continue;let l=r.eye,o=Xn.copy(l).sub(t),c=o.length();if(c>70)continue;o.divideScalar(c);let u=Math.acos(ra(o.dot(n),-1,1));u<a&&aa(this.W,t,l)&&(a=u,i=r)}return i}switchWeapon(e){let t=this.player;e===t.cur||e<0||e>=t.weapons.length||(t.cur=e,t.reloadT=0,t.fireCd=.35,cs(t.model,t.weapons[e]),sc())}reload(){let e=this.player,t=e.weapons[e.cur],n=Rt[t],i=e.ammo[t];!n.mag||e.reloadT>0||i.mag>=n.mag||i.res<=0||(e.reloadT=n.reload,_p())}finishReload(){let e=this.player,t=e.weapons[e.cur],n=Rt[t],i=e.ammo[t],a=Math.min(n.mag-i.mag,i.res);i.mag+=a,i.res-=a}useMedkit(){let e=this.player;if(e.medkits<=0){this.msg("Sin botiquines");return}e.hp>=e.maxHp||(e.medkits--,e.hp=Math.min(e.maxHp,e.hp+55),fu(),this.msg("Botiqu\xEDn usado (+55)"))}fireWeapon(){let e=this.player,t=e.weapons[e.cur],n=Rt[t];if(e.fireCd>0||e.reloadT>0)return;if(n.type==="Melee"){this.melee();return}let i=e.ammo[t];if(i.mag<=0){vp(),e.fireCd=.3,i.res>0?this.reload():this.msg("Sin munici\xF3n. Cambia de arma (Q).",1.5);return}i.mag--,e.fireCd=60/n.rpm,e.lastShot=this.time,e.firing=!0,this.stats.shots++;let a=this.camera.position.clone(),r=this.camDir(),l=this.playerMuzzle();ic(t,0),this.flash(l,!0);let o=t==="beretta92"?30:60;for(let h of this.agents)h.kind==="enemy"&&h.alive&&h.pos.distanceTo(e.pos)<o&&h.alertTo(e.pos,e);for(let h of this.agents)h.kind==="civil"&&h.alive&&h.state!=="flee"&&h.pos.distanceTo(e.pos)<35&&(h.state="flee",h.fleeFrom=e.pos.clone(),h.fleeT=6);if(n.projectile){this.spawnRocket(l,r.clone(),e),e.recoil+=n.recoil;return}let c=n.spread*(e.aiming?.4:1)*(e.crouch?.75:1)*(e.moving?1.6:1)*(1+e.recoil*6)*(n.scope&&e.aiming?.2:1),u=!1;for(let h=0;h<(n.pellets||1);h++){let d=r.clone();d.x+=ft(-1,1)*c,d.y+=ft(-1,1)*c,d.z+=ft(-1,1)*c,d.normalize();let f=a.clone().addScaledVector(d,Math.max(0,this.camDist-.2)),p=this.traceShot(f,d,n.range*1.6),_=f.clone().addScaledVector(d,p.dist);if(this.tracer(l,_,16769184),p.agent){let m=p.dist>n.range?.5:1,g=n.damage*this.diff.playerDmg*m*(p.head?2.3:1);p.agent.state==="patrol"&&p.agent.kind==="enemy"&&n.type==="SniperRifle"&&(g*=1.5),p.agent.hurt(g,e,p.head),u=!0,this.particles(_,p.agent.kind==="enemy"||p.agent.kind==="ally"?7999504:9050650,5),this.stats.hits++,this.ui.hitmarker(p.head,!p.agent.alive),(p.agent.alive||p.head)&&du(p.head)}else p.heli?(this.stats.heliHits=(this.stats.heliHits||0)+1,this.heli.hp-=n.damage*this.diff.playerDmg*.6,this.particles(_,16765056,4),this.ui.hitmarker(!1,!1),this.heli.hp<=0&&this.killHeli()):p.hit&&this.particles(_,p.hit==="terrain"?6969920:10132122,4)}e.recoil+=n.recoil*(e.aiming?.6:1)*(e.crouch?.7:1),e.pitch+=n.recoil*.35*(e.aiming?.6:1),e.yaw+=ft(-1,1)*n.recoil*.12,i.mag===0&&i.res>0&&setTimeout(()=>this.running&&this.reload(),150)}traceShot(e,t,n){let i=hc(this.W,e,t,n),a=i.dist,r=null,l=!1,o=!1;for(let c of this.agents){if(!c.alive||c.kind==="ally"||c.state==="saved")continue;let u=c.crouch||c.state==="captive"||c.state==="cower"||c.state==="down",h=c.pos.y+.05,d=c.pos.y+(u?1.2:1.8)*(c.boss?1.12:1),f=e.x-c.pos.x,p=e.z-c.pos.z,_=t.x*t.x+t.z*t.z;if(_<1e-6)continue;let m=-(f*t.x+p*t.z)/_;if(m<0||m>a)continue;let g=f+t.x*m,y=p+t.z*m,T=g*g+y*y,M=c.boss?.45:.38;if(T>M*M)continue;let A=e.y+t.y*m;A<h||A>d||(a=m,r=c,l=A>d-.3)}if(this.heli&&this.heli.alive){let c=this.heli.pos,u=Xn.copy(e).sub(c),h=u.dot(t),d=u.lengthSq()-9,f=h*h-d;if(f>0){let p=-h-Math.sqrt(f);p>0&&p<a&&(a=p,r=null,o=!0)}}return{dist:a,agent:r,head:l,heli:o,hit:r||o?null:i.hit}}melee(){let e=this.player;e.fireCd=.55,e.swingT=.35,gp();let t=br(e.yaw,gt());for(let n of this.agents){if(!n.alive||n.kind==="ally"||n.state==="saved")continue;let i=Xn.copy(n.pos).sub(e.pos);if(i.length()>2.6||(i.y=0,i.normalize(),i.dot(t)<.55))continue;let r=n.kind==="enemy"&&n.state!=="combat"&&!n.surrendered;n.hurt(Rt.machete.damage*this.diff.playerDmg*(r?6:1),e,!1),this.particles(n.eye.clone(),7999504,6),du(r),this.ui.hitmarker(r,!n.alive),r&&!n.alive&&this.msg("Eliminaci\xF3n silenciosa",1.2);break}}playerMuzzle(){let e=this.player,t=e.model.userData,n=e.weapons[e.cur];return!t.weapon||!e.model.visible?this.camera.position.clone().addScaledVector(this.camDir(),.8).add(gt(0,-.15,0)):(e.model.updateMatrixWorld(!0),t.weapon.localToWorld(gt(0,.05,lu[n]||-.7)))}throwGrenade(e,t,n){let i=e.isPlayer?this.camera.position.clone().addScaledVector(this.camDir(),1.2):gt(e.pos.x,e.pos.y+1.6,e.pos.z),a;if(n)a=n.clone().multiplyScalar(17).add(gt(0,4.5,0));else{let l=t.clone().sub(i),o=Math.hypot(l.x,l.z),c=ra(o/13,.6,2.2);a=gt(l.x/c,(l.y+.5*20*c*c)/c,l.z/c)}let r=new Ve(We([I(new xi(.11,6,4),2767394,0,0,0)]),wt);r.position.copy(i),this.scene.add(r),this.projectiles.push({kind:"grenade",mesh:r,pos:i,vel:a,fuse:Yl.frag.fuse,owner:e}),!e.isPlayer&&e.kind==="enemy"&&this.msg("\xA1Granada!",1.2)}spawnRocket(e,t,n){let i=new Ve(We([I(new zn(.06,.06,.6,6),4872762,0,0,0,Math.PI/2,0,0),I(new ni(.09,.25,6),5925434,0,0,-.4,-Math.PI/2,0,0)]),wt);i.position.copy(e),i.lookAt(e.clone().add(t)),i.rotateY(Math.PI),this.scene.add(i),this.projectiles.push({kind:"rocket",mesh:i,pos:e.clone(),vel:t.clone().multiplyScalar(60),owner:n,life:4})}updateProjectiles(e){let t=this.W;for(let n of this.projectiles)if(!n.dead){if(n.kind==="grenade"){n.vel.y-=20*e;let i=n.pos.clone().addScaledVector(n.vel,e),a=t.heightAt(i.x,i.z);i.y<a+.1&&(i.y=a+.1,n.vel.y=Math.abs(n.vel.y)*.35,n.vel.x*=.55,n.vel.z*=.55);let r=i.clone();uc(t,i,.15),r.x!==i.x&&(n.vel.x*=-.4),r.z!==i.z&&(n.vel.z*=-.4),n.pos.copy(i),n.mesh.position.copy(i),n.fuse-=e,n.fuse<=0&&(this.explode(n.pos,Yl.frag.radius,Yl.frag.damage,n.owner),n.dead=!0)}else if(n.kind==="rocket"){let i=n.vel.length()*e,a=n.vel.clone().normalize(),r=this.traceShot(n.pos,a,i);if(n.life-=e,r.dist<i||n.life<=0){let l=n.pos.clone().addScaledVector(a,Math.min(r.dist,i));r.heli&&(this.heli.hp-=520,this.heli.hp<=0&&this.killHeli()),this.explode(l,Rt.rpg7.splash,Rt.rpg7.damage,n.owner),n.dead=!0}else n.pos.addScaledVector(a,i),n.mesh.position.copy(n.pos),Math.random()<.7&&this.particles(n.pos.clone(),10132122,1,.3)}n.dead&&this.scene.remove(n.mesh)}this.projectiles=this.projectiles.filter(n=>!n.dead)}explode(e,t,n,i){let a=this.player,r=e.distanceTo(a.pos);yp(r),this.shake=Math.max(this.shake,ra(1-r/40,0,.8));let l=new Ve(new xi(1,10,8),new on({color:16752688,transparent:!0,opacity:.95}));l.position.copy(e),this.scene.add(l),this.effects.push({mesh:l,t:0,life:.5,kind:"fireball",r:t*.6}),this.particles(e,3815994,14,1.6),this.particles(e,16744480,8,1.2),this.muzzleLight.position.copy(e),this.muzzleLight.intensity=60,this.muzzleLight.distance=40;for(let o of this.agents){if(!o.alive)continue;let c=o.pos.distanceTo(e);if(c>t)continue;let u=1-c/t;o.hurt(n*u*(i?.isPlayer?this.diff.playerDmg:.8),i||null,!1)}if(r<t&&!(i&&i.team==="P"&&!i.isPlayer)&&this.damagePlayer(n*(1-r/t)*(i?.isPlayer?.5:this.diff.enemyDmg*.6),e),i?.isPlayer)for(let o of this.agents)o.kind==="enemy"&&o.alive&&o.pos.distanceTo(e)<50&&o.alertTo(a.pos,a);if(this.W.sites.targets)for(let o of this.W.sites.targets)!o.done&&o.pos.distanceTo(e)<3&&i?.isPlayer&&o.armed&&this.destroyTarget(o)}updateHeli(e){let t=this.heli,n=this.player;if(!t.alive){t.fallV=(t.fallV||0)+12*e,t.pos.y-=t.fallV*e,t.model.rotation.y+=e*3,t.model.position.copy(t.pos),t.pos.y<this.W.heightAt(t.pos.x,t.pos.z)&&!t.crashed&&(t.crashed=!0,this.explode(t.pos.clone(),10,120,null),t.model.visible=!1);return}if(!t.active)if(this.time>25||this.boss&&this.boss.hp<this.boss.maxHp*.6)t.active=!0,this.msg("\xA1Helic\xF3ptero de Los Halcones! Usa el RPG-7 o fuego sostenido.",4);else return;t.t+=e*.25;let i=gt(n.pos.x+Math.cos(t.t)*38,n.pos.y+24+Math.sin(t.t*2)*4,n.pos.z+Math.sin(t.t)*38);if(t.pos.lerp(i,Math.min(1,e*.8)),t.model.position.copy(t.pos),t.model.lookAt(n.pos.x,t.pos.y,n.pos.z),t.model.rotateY(Math.PI),t.model.rotation.z=Math.sin(t.t)*.12,t.model.userData.rotor.rotation.y+=e*30,t.model.userData.tail.rotation.x+=e*40,t.fireCd-=e,t.fireCd<=0&&(t.fireCd=ft(2.5,4),aa(this.W,t.pos,gt(n.pos.x,n.pos.y+1.4,n.pos.z))))for(let r=0;r<6;r++)setTimeout(()=>{if(!this.running||!t.alive)return;let l=Math.random()<.28*this.diff.enemyAcc/.6*(n.moving?.7:1),o=gt(n.pos.x+(l?0:ft(-3,3)),n.pos.y+1.2,n.pos.z+(l?0:ft(-3,3)));this.tracer(t.pos.clone().add(gt(0,-1,0)),o,16756832),ic("m60",t.pos.distanceTo(n.pos)),l&&this.damagePlayer(9*this.diff.enemyDmg,t.pos)},r*90);(!this.heliSoundT||this.time>this.heliSoundT)&&(this.heliSoundT=this.time+.12)}killHeli(){let e=this.heli;e.alive&&(e.alive=!1,this.heliDead=!0,this.msg("\xA1Helic\xF3ptero derribado!",3),this.explode(e.pos.clone(),6,0,this.player),this.checkObjectives())}damagePlayer(e,t){let n=this.player;if(!n.alive||this.ended)return;n.hp-=e,n.lastHurt=this.time,xp();let i=0;t&&(i=pc(Math.atan2(-(t.x-n.pos.x),-(t.z-n.pos.z)),n.yaw)),this.ui.damage(ra(e/30,.2,1),i),n.hp<=0&&(n.hp=0,n.alive=!1,this.fail("Has ca\xEDdo en combate."))}flash(e,t=!1){this.flashMesh.position.copy(e),this.flashMesh.visible=!0,this.flashT=.05,(t||Math.random()<.3)&&(this.muzzleLight.position.copy(e),this.muzzleLight.intensity=t?8:4,this.muzzleLight.distance=12)}tracer(e,t,n){let i=this.tracerPool.find(u=>!u.active);if(!i){let u=new Tt;u.setAttribute("position",new Dt(new Float32Array(6),3));let h=new Ki(u,new Rn({color:n,transparent:!0,opacity:.85}));h.frustumCulled=!1,this.scene.add(h),i={line:h},this.tracerPool.push(i)}i.active=!0,i.life=.07,i.line.visible=!0,i.line.material.color.set(n);let a=i.line.geometry.attributes.position,r=t.clone().sub(e),l=r.length(),o=e.clone().addScaledVector(r,Math.random()*.3),c=e.clone().addScaledVector(r,Math.min(1,.35+Math.random()*.65));a.setXYZ(0,o.x,o.y,o.z),a.setXYZ(1,l>0?c.x:t.x,c.y,c.z),a.needsUpdate=!0}particles(e,t,n,i=.6){for(let a=0;a<n&&!(this.effects.length>220);a++){let r=new Ve(this.partGeo,new on({color:t,transparent:!0}));r.position.copy(e),this.scene.add(r),this.effects.push({mesh:r,t:0,life:ft(.35,.9)*(i>1?2:1),kind:"part",v:gt(ft(-1,1),ft(.2,1.6),ft(-1,1)).multiplyScalar(i*4),s:i>1?4:1})}}updateEffects(e){this.flashT>0&&(this.flashT-=e,this.flashT<=0&&(this.flashMesh.visible=!1)),this.muzzleLight.intensity*=Math.max(0,1-e*18);for(let t of this.tracerPool)t.active&&(t.life-=e,t.life<=0&&(t.active=!1,t.line.visible=!1));for(let t of this.effects){t.t+=e;let n=t.t/t.life;t.kind==="part"?(t.v.y-=6*e*(t.s>1?.1:1),t.mesh.position.addScaledVector(t.v,e),t.mesh.material.opacity=1-n,t.mesh.scale.setScalar(1+n*t.s)):t.kind==="fireball"?(t.mesh.scale.setScalar(.5+n*t.r),t.mesh.material.opacity=1-n):t.kind==="fire"&&(t.mesh.scale.y=1+Math.sin(this.time*20+t.t)*.25,t.life<900),n>=1&&t.kind!=="fire"&&(this.scene.remove(t.mesh),t.mesh.material.dispose(),t.dead=!0)}this.effects=this.effects.filter(t=>!t.dead)}spawnPickup(e,t){let n=t==="ammo"?12623904:t==="med"?15790320:3824170,i=[I(Y(.6,.35,.4),n,0,.2,0)];t==="med"&&i.push(I(Y(.3,.08,.02),13639712,0,.22,.21),I(Y(.08,.3,.02),13639712,0,.22,.21)),t==="ammo"&&i.push(I(Y(.62,.06,.42),4868650,0,.3,0));let a=new Ve(We(i),wt);a.position.copy(e),a.position.y=this.W.heightAt(e.x,e.z),this.scene.add(a),this.pickups.push({kind:t,mesh:a,pos:a.position})}updatePickups(e){let t=this.player;for(let n of this.pickups)if(!n.taken&&(n.mesh.rotation.y+=e*1.5,n.pos.distanceTo(t.pos)<1.6)){if(n.taken=!0,this.scene.remove(n.mesh),fu(),n.kind==="ammo"){for(let i of t.weapons){let a=Rt[i];a.reserve&&(t.ammo[i].res=Math.min(a.reserve*2,t.ammo[i].res+Math.ceil(a.mag*(i==="rpg7"?1:1.2))))}this.msg("+ Munici\xF3n",1.2)}n.kind==="med"&&(t.medkits++,this.msg("+ Botiqu\xEDn",1.2)),n.kind==="gren"&&(t.grenades++,this.msg("+ Granada",1.2))}this.pickups=this.pickups.filter(n=>!n.taken)}updateInteract(e){let t=this.player,n=this.input,i=this.W.sites,a=null,r=null,l=0;for(let o of this.agents)if(!(!o.alive||o.pos.distanceTo(t.pos)>2.6)){if(o.state==="captive"){a=`Liberar a ${o.name}`,r=()=>{o.state="escort",this.W.extractMarker.ring.visible=this.W.extractMarker.beam.visible=!0,this.msg(`${o.name} te sigue. Ll\xE9valo a la extracci\xF3n (verde).`),hs(),this.updateObjectiveText()};break}if(o.state==="surrender"&&!o.spared){a="Perdonar y dejar ir",r=()=>o.spare();break}}if(!r&&i.intel){for(let o of i.intel)if(!o.done&&o.pos.distanceTo(t.pos)<2.4){a="Recoger documentos",r=()=>{o.done=!0,this.scene.remove(o.mesh),this.collected++,hs(),this.msg(`Documentos ${this.collected}/${this.level.obj.n}`),this.checkObjectives()};break}}if(!r&&i.targets){for(let o of i.targets)if(!o.done&&!o.armed&&o.pos.distanceTo(t.pos)<3.6){a="Colocar carga explosiva (mant\xE9n)",l=1.8,r=()=>{o.armed=!0,o.timer=4,this.msg("\xA1Carga colocada! Al\xE9jate.",2),pu()};break}}if(r?l>0?n.interact?(t.interactT+=e,t.interactT>=l&&(t.interactT=0,r(),n.interact=!1)):t.interactT=0:n.interact&&(r(),n.interact=!1):t.interactT=0,this.ui.prompt(a,l?t.interactT/l:0),i.targets)for(let o of i.targets)o.armed&&!o.done&&(o.timer-=e,Math.floor(o.timer*2)!==Math.floor((o.timer+e)*2)&&pu(),o.timer<=0&&this.destroyTarget(o))}destroyTarget(e){if(e.done)return;e.done=!0,this.explode(e.pos.clone().add(gt(0,1,0)),7,160,this.player),e.mesh.traverse(n=>{n.isMesh&&(n.material=new Zt({color:1709586}))}),e.mesh.scale.y=.6;let t=new Ve(new ni(1.2,3,7),new on({color:16740384,transparent:!0,opacity:.8}));t.position.copy(e.pos).add(gt(0,1.8,0)),this.scene.add(t),this.effects.push({mesh:t,t:0,life:1e9,kind:"fire"}),this.sabotaged++,hs(),this.msg(`Objetivo saboteado ${this.sabotaged}/${this.level.obj.n}`),this.checkObjectives()}onNeutralized(e){e.kind!=="enemy"||e._counted||(e._counted=!0,this.neutralized++,this.checkObjectives())}onHostageSaved(e){this.saved++,hs(),this.msg(`${e.name} a salvo (${this.saved}/${this.level.obj.n})`),this.checkObjectives()}remainingEnemies(){return this.agents.filter(e=>e.kind==="enemy"&&e.alive&&!e.surrendered).length+(this.reserve?.length||0)}checkObjectives(){if(this.ended||this.objDone)return;let e=this.level.obj,t=!1;switch(e.type){case"eliminar":t=this.remainingEnemies()===0;break;case"jefe":t=this.bossDead&&this.heliDead;break;case"recuperar":this.collected>=e.n&&!this.needExtract&&(this.needExtract=!0,this.showExtract("Inteligencia asegurada. Ve a la extracci\xF3n."));break;case"sabotaje":this.sabotaged>=e.n&&!this.needExtract&&(this.needExtract=!0,this.showExtract("Objetivos destruidos. Ve a la extracci\xF3n."));break;case"rescatar":{let n=this.agents.filter(i=>i.kind==="hostage"&&!i.alive&&i.state==="dead").length;if(n&&(this.level.rescueLucia||this.saved+n>=e.n&&this.saved===0)){this.fail(this.level.rescueLucia?"Luc\xEDa no sobrevivi\xF3.":"Ning\xFAn reh\xE9n sobrevivi\xF3.");return}t=this.saved>0&&this.saved+n>=e.n;break}case"defender":t=this.defT<=0;break;case"extraccion":break}this.updateObjectiveText(),t&&this.complete()}showExtract(e){this.W.extractMarker.ring.visible=this.W.extractMarker.beam.visible=!0,this.msg(e,4),hs(),this.updateObjectiveText()}updateObjectives(e){let t=this.level.obj,n=this.player;if(t.type==="extraccion"&&(this.W.extractMarker.ring.visible=this.W.extractMarker.beam.visible=!0,n.pos.distanceTo(this.W.extract)<5.5&&this.complete()),this.needExtract&&n.pos.distanceTo(this.W.extract)<5.5&&this.complete(),t.type==="defender"&&!this.objDone){if(n.pos.distanceTo(this.W.sites.defend)<16?this.defT-=e:Math.floor(this.time)%4===0&&Math.floor(this.time-e)%4!==0&&this.msg("\xA1Vuelve a la zona de defensa (azul)!",1.5),this.waveT-=e,this.waveT<=0&&this.reserve.length){this.waveT=10;let a=Math.min(4,this.reserve.length),r=ft(0,Math.PI*2);for(let l=0;l<a;l++){let o=this.reserve.shift(),c=this.W.freeSpot(Math.cos(r)*75,Math.sin(r)*75-10,10),u=new ki(this,{kind:"enemy",faction:o.fac,team:"E1",type:o.type,pos:c});u.state="search",u.lastSeen=this.W.sites.defend.clone(),this.agents.push(u)}this.msg("\xA1Llegan refuerzos enemigos!",2)}this.defT<=0&&this.checkObjectives()}this.updateObjectiveText(!0)}updateObjectiveText(e=!1){let t=this.level.obj,n=vr[t.type](t),i="";switch(t.type){case"eliminar":i=`${this.enemyTotal-this.remainingEnemies()}/${this.enemyTotal}`;break;case"recuperar":i=`${this.collected}/${t.n}`;break;case"sabotaje":i=`${this.sabotaged}/${t.n}`;break;case"rescatar":i=`${this.saved}/${t.n}`;break;case"defender":i=`${Math.max(0,Math.ceil(this.defT))} s`;break;case"jefe":i=this.bossDead?this.heliDead?"\u2714":"Derriba el helic\xF3ptero":"";break}this.needExtract&&(n="Llega al punto de extracci\xF3n (verde)",i=""),this.ui.objective(n,i)}nextObjectivePos(){let e=this.player,t=this.W.sites,n=this.level.obj;if(this.needExtract||n.type==="extraccion")return this.W.extract;let i=a=>a.reduce((r,l)=>!r||l.distanceTo(e.pos)<r.distanceTo(e.pos)?l:r,null);return n.type==="recuperar"?i(t.intel.filter(a=>!a.done).map(a=>a.pos)):n.type==="sabotaje"?i(t.targets.filter(a=>!a.done&&!a.armed).map(a=>a.pos)):n.type==="rescatar"?this.agents.some(a=>a.state==="escort")?this.W.extract:i(this.agents.filter(a=>a.state==="captive").map(a=>a.pos)):n.type==="defender"?t.defend:n.type==="jefe"&&this.boss&&this.boss.alive?this.boss.lastSeenT>-99||this.boss.pos.distanceTo(e.pos)<60?this.boss.pos:null:n.type==="jefe"&&this.heli&&this.heli.alive&&this.heli.active?this.heli.pos:n.type==="eliminar"&&this.remainingEnemies()<=3?i(this.agents.filter(a=>a.kind==="enemy"&&a.alive&&!a.surrendered).map(a=>a.pos)):null}complete(){this.ended||(this.objDone=!0,this.ended=!0,hs(),this.input.exitPointer(),setTimeout(()=>{this.running=!1,this.ui.levelComplete(this)},1200))}fail(e){this.ended||(this.ended=!0,this.input.exitPointer(),setTimeout(()=>{this.running=!1,this.ui.levelFailed(this,e)},1500))}render(){this.scene&&this.renderer.render(this.scene,this.camera)}resize(){this.camera.aspect=innerWidth/innerHeight,this.camera.updateProjectionMatrix()}};var Cp={NAR:[[[-78.641,1.259],[-78.829,1.434],[-78.861,1.558],[-78.9,1.545],[-79.022,1.638],[-78.846,1.822],[-78.759,1.831],[-78.571,1.782],[-78.545,1.915],[-78.591,1.897],[-78.608,2.028],[-78.666,1.983],[-78.703,2.19],[-78.574,2.433],[-78.559,2.382],[-78.525,2.496],[-78.346,2.648],[-78.255,2.542],[-78.27,2.635],[-78.247,2.664],[-78.208,2.537],[-78.132,2.493],[-78.085,2.516],[-78.096,2.651],[-77.984,2.587],[-77.933,2.477],[-77.949,2.382],[-77.84,2.177],[-77.703,2.143],[-77.446,2.221],[-77.313,2.171],[-77.326,2.062],[-77.199,1.961],[-77.283,1.856],[-77.325,1.689],[-77.099,1.668],[-76.941,1.728],[-76.845,1.607],[-76.854,1.558],[-76.924,1.503],[-76.912,1.313],[-76.97,1.295],[-76.991,1.226],[-77.089,1.186],[-77.087,1.073],[-77.032,1.041],[-77.038,.996],[-77.119,.835],[-77.239,.697],[-77.109,.585],[-77.125,.54],[-77.086,.391],[-77.104,.354],[-77.185,.335],[-77.424,.408],[-77.468,.651],[-77.543,.656],[-77.646,.716],[-77.703,.843],[-77.848,.809],[-77.903,.832],[-77.918,.874],[-78.078,.901],[-78.349,1.056],[-78.485,1.193],[-78.57,1.196],[-78.602,1.264]],[[-78.131,2.627],[-78.096,2.54],[-78.134,2.504],[-78.207,2.575],[-78.217,2.67],[-78.166,2.686]]],PUT:[[[-76.178,.4],[-76.312,.459],[-76.416,.402],[-76.408,.255],[-76.565,.216],[-76.725,.278],[-76.734,.233],[-76.882,.24],[-77.104,.354],[-77.085,.397],[-77.112,.594],[-77.239,.697],[-77.119,.835],[-77.029,1.023],[-77.087,1.073],[-77.089,1.186],[-76.977,1.238],[-76.97,1.295],[-76.746,1.33],[-76.654,1.438],[-76.588,1.407],[-76.52,1.302],[-76.546,1.118],[-76.492,1.025],[-76.351,.977],[-76.21,.972],[-76.062,1.043],[-75.95,1.035],[-75.828,.879],[-75.6,.847],[-75.459,.749],[-75.274,.736],[-75.187,.496],[-75.096,.507],[-75.072,.473],[-74.996,.47],[-74.962,.271],[-74.743,.2],[-74.683,.151],[-74.664,-.054],[-74.559,-.117],[-74.47,-.126],[-74.43,-.083],[-74.399,-.132],[-74.328,-.123],[-74.252,-.221],[-74.193,-.22],[-74.169,-.258],[-74.117,-.246],[-73.99,-.35],[-73.864,-.393],[-74.415,-.564],[-74.642,-.34],[-74.687,-.353],[-74.791,-.313],[-74.755,-.278],[-74.825,-.17],[-74.873,-.222],[-74.933,-.209],[-75.142,-.043],[-75.222,-.032],[-75.283,-.107],[-75.465,-.04],[-75.627,.079],[-75.79,.084],[-75.952,.204],[-76.053,.364],[-76.12,.352],[-76.136,.397]]],CHO:[[[-77.469,8.538],[-77.434,8.628],[-77.367,8.678],[-77.275,8.496],[-77.144,8.421],[-77.053,8.276],[-76.985,8.256],[-76.96,8.065],[-77.022,7.898],[-77.12,7.842],[-77.126,7.781],[-76.877,7.565],[-76.692,7.354],[-76.543,7.267],[-76.508,7.186],[-76.505,7.074],[-76.546,6.991],[-76.683,7.026],[-76.817,7.008],[-76.811,6.863],[-76.973,6.81],[-76.949,6.732],[-76.97,6.705],[-76.932,6.672],[-76.906,6.694],[-76.901,6.65],[-76.866,6.64],[-76.893,6.582],[-76.788,6.483],[-76.798,6.301],[-76.674,6.162],[-76.35,6.192],[-76.258,6.174],[-76.217,6.035],[-76.111,5.976],[-76.136,5.837],[-76.088,5.728],[-76.098,5.643],[-76.042,5.577],[-76.093,5.455],[-76.166,5.409],[-76.183,5.352],[-76.098,5.175],[-76.076,5.036],[-76.17,4.889],[-76.299,4.764],[-76.317,4.679],[-76.427,4.582],[-76.456,4.421],[-76.547,4.392],[-76.496,4.32],[-76.497,4.238],[-76.443,4.188],[-76.575,4.056],[-76.654,4.063],[-76.743,3.995],[-76.893,4.042],[-76.957,4.123],[-77.066,4.104],[-77.155,4.183],[-77.221,4.168],[-77.254,4.242],[-77.236,4.265],[-77.337,4.269],[-77.387,4.347],[-77.313,4.471],[-77.333,4.471],[-77.319,4.684],[-77.299,4.656],[-77.292,4.682],[-77.326,4.753],[-77.258,4.704],[-77.349,4.854],[-77.373,5.149],[-77.346,5.245],[-77.381,5.375],[-77.409,5.386],[-77.381,5.403],[-77.462,5.501],[-77.559,5.503],[-77.491,5.595],[-77.405,5.628],[-77.333,5.615],[-77.246,5.734],[-77.353,6.026],[-77.367,5.999],[-77.484,6.189],[-77.483,6.294],[-77.415,6.239],[-77.381,6.301],[-77.399,6.388],[-77.36,6.39],[-77.381,6.445],[-77.345,6.566],[-77.415,6.636],[-77.411,6.694],[-77.463,6.721],[-77.538,6.664],[-77.532,6.712],[-77.593,6.828],[-77.671,6.88],[-77.696,6.849],[-77.665,7.016],[-77.696,7.075],[-77.696,7.047],[-77.896,7.235],[-77.82,7.477],[-77.755,7.486],[-77.731,7.53],[-77.764,7.706],[-77.74,7.719],[-77.68,7.671],[-77.613,7.537],[-77.58,7.528],[-77.34,7.707],[-77.38,7.774],[-77.3,7.902],[-77.163,7.939],[-77.317,8.251],[-77.374,8.289],[-77.422,8.456],[-77.489,8.474]],[[-77.435,4.153],[-77.36,4.221],[-77.285,4.211],[-77.299,4.179],[-77.35,4.195]],[[-77.353,4.265],[-77.272,4.258],[-77.303,4.218],[-77.333,4.245],[-77.55,4.205],[-77.5,4.261],[-77.436,4.258],[-77.463,4.286],[-77.428,4.286],[-77.452,4.292],[-77.415,4.321],[-77.428,4.341]]],GUA:[[[-67.065,1.173],[-67.098,1.253],[-67.074,1.541],[-67.117,1.71],[-67.382,2.123],[-67.44,2.14],[-67.593,2.055],[-67.821,1.784],[-67.929,1.741],[-68.032,1.778],[-68.111,1.942],[-68.177,1.973],[-68.192,2.015],[-68.28,1.829],[-68.163,1.721],[-69.352,1.72],[-69.542,1.773],[-69.841,1.708],[-70.05,1.781],[-70.164,1.885],[-70.103,2.122],[-69.994,2.213],[-70.037,2.277],[-70.285,2.258],[-70.304,2.226],[-70.407,2.263],[-70.493,2.245],[-70.503,2.276],[-70.622,2.328],[-70.747,2.529],[-70.909,2.611],[-70.5,2.785],[-70.359,2.861],[-70.281,2.942],[-70.292,3.03],[-70.263,3.063],[-70.309,3.084],[-70.203,3.196],[-70.164,3.186],[-70.16,3.228],[-70.129,3.204],[-70.142,3.276],[-70.116,3.29],[-70.151,3.348],[-70.12,3.417],[-70.069,3.425],[-70.055,3.485],[-70.083,3.525],[-69.963,3.505],[-69.894,3.566],[-69.867,3.531],[-69.849,3.559],[-69.722,3.569],[-69.658,3.532],[-69.649,3.595],[-69.611,3.619],[-69.612,3.686],[-69.474,3.716],[-69.431,3.686],[-69.302,3.7],[-69.28,3.729],[-69.184,3.652],[-69.14,3.675],[-69.106,3.656],[-69.09,3.609],[-69.041,3.655],[-68.962,3.641],[-68.938,3.707],[-68.804,3.69],[-68.81,3.728],[-68.744,3.736],[-68.74,3.773],[-68.689,3.798],[-68.546,3.796],[-68.438,3.873],[-68.445,3.913],[-68.373,3.924],[-68.356,4.02],[-68.268,4.003],[-68.252,3.943],[-68.188,3.973],[-68.183,3.922],[-68.093,4.005],[-68.049,3.956],[-68.013,3.998],[-67.999,3.936],[-67.951,3.957],[-67.877,3.923],[-67.797,3.954],[-67.717,4.04],[-67.632,3.762],[-67.5,3.718],[-67.404,3.504],[-67.305,3.426],[-67.396,3.267],[-67.839,2.886],[-67.856,2.79],[-67.751,2.842],[-67.69,2.806],[-67.627,2.813],[-67.576,2.691],[-67.5,2.675],[-67.325,2.475],[-67.19,2.394],[-67.174,2.336],[-67.217,2.266],[-67.178,2.154],[-67.115,2.103],[-67.133,1.991],[-67.067,1.894],[-66.934,1.502],[-66.933,1.425],[-66.884,1.35],[-66.901,1.289],[-66.875,1.223]]],VAU:[[[-69.841,1.708],[-69.852,1.059],[-69.75,1.091],[-69.716,1.059],[-69.478,1.061],[-69.418,1.029],[-69.339,1.064],[-69.233,.988],[-69.21,.908],[-69.152,.868],[-69.192,.729],[-69.141,.668],[-69.162,.631],[-69.297,.618],[-69.302,.657],[-69.363,.641],[-69.478,.733],[-69.594,.689],[-69.619,.651],[-69.695,.669],[-69.805,.607],[-70.054,.588],[-70.068,-.16],[-69.934,-.314],[-69.62,-.525],[-69.584,-.645],[-69.628,-.733],[-69.533,-.934],[-69.443,-1.008],[-69.448,-1.092],[-69.399,-1.183],[-69.421,-1.239],[-69.465,-1.18],[-69.564,-1.137],[-69.651,-1.16],[-69.649,-1.055],[-69.716,-.995],[-69.774,-1.044],[-69.865,-1.026],[-69.931,-1.055],[-69.947,-1.029],[-69.903,-.916],[-70.1,-.942],[-70.124,-.974],[-70.072,-1.044],[-70.138,-1.071],[-70.196,-1.023],[-70.186,-.956],[-70.242,-.988],[-70.28,-.934],[-70.213,-.852],[-70.273,-.752],[-70.235,-.72],[-70.244,-.564],[-70.305,-.534],[-70.216,-.423],[-70.28,-.405],[-70.33,-.434],[-70.334,-.472],[-70.448,-.466],[-70.501,-.36],[-70.567,-.36],[-70.741,-.279],[-70.787,-.322],[-70.847,-.321],[-70.984,.001],[-71.14,.038],[-71.174,.116],[-71.268,.098],[-71.421,.192],[-71.539,.178],[-71.689,.258],[-71.787,.373],[-71.847,.356],[-71.843,.417],[-71.936,.487],[-71.933,.555],[-71.995,.576],[-72.036,.664],[-71.757,.971],[-71.673,.982],[-71.61,1.043],[-71.553,1.161],[-71.505,1.115],[-71.552,1.262],[-71.405,1.599],[-71.391,1.732],[-71.264,1.673],[-70.905,1.919],[-70.655,1.904],[-70.444,1.988],[-70.202,2.031],[-70.105,2.101],[-70.157,1.869],[-70,1.755]]],AMA:[[[-69.421,-1.239],[-69.965,-4.236],[-70.031,-4.132],[-70.188,-4.029],[-70.217,-3.925],[-70.311,-3.829],[-70.378,-3.819],[-70.491,-3.878],[-70.734,-3.782],[-70.051,-2.715],[-70.095,-2.633],[-70.15,-2.669],[-70.184,-2.62],[-70.236,-2.625],[-70.274,-2.546],[-70.365,-2.558],[-70.358,-2.487],[-70.445,-2.499],[-70.579,-2.405],[-70.599,-2.447],[-70.648,-2.451],[-70.707,-2.328],[-70.788,-2.307],[-70.905,-2.211],[-71.021,-2.197],[-71.03,-2.264],[-71.12,-2.252],[-71.209,-2.339],[-71.315,-2.334],[-71.421,-2.376],[-71.412,-2.327],[-71.456,-2.255],[-71.498,-2.315],[-71.538,-2.223],[-71.679,-2.17],[-71.731,-2.19],[-71.746,-2.132],[-71.836,-2.18],[-71.949,-2.324],[-72.062,-2.32],[-72.176,-2.41],[-72.251,-2.396],[-72.284,-2.433],[-72.378,-2.451],[-72.644,-2.334],[-72.712,-2.422],[-72.734,-2.368],[-72.762,-2.402],[-72.805,-2.378],[-72.935,-2.425],[-72.988,-2.338],[-73.056,-2.3],[-73.084,-2.345],[-73.159,-2.293],[-73.198,-2.214],[-73.111,-2.073],[-73.169,-1.959],[-73.193,-1.789],[-73.257,-1.742],[-73.268,-1.772],[-73.351,-1.791],[-73.511,-1.699],[-73.529,-1.635],[-73.485,-1.572],[-73.497,-1.478],[-73.574,-1.417],[-73.563,-1.372],[-73.637,-1.255],[-73.755,-1.183],[-73.803,-1.224],[-73.857,-1.211],[-73.92,-1.114],[-73.981,-1.107],[-73.983,-1.066],[-74.037,-1.08],[-74.077,-.991],[-74.12,-1.021],[-74.267,-.972],[-74.344,-.859],[-74.289,-.836],[-74.303,-.785],[-74.385,-.722],[-74.365,-.676],[-74.415,-.564],[-73.864,-.393],[-73.714,-.387],[-73.554,-.521],[-73.389,-.531],[-73.332,-.507],[-73.165,-.608],[-73.081,-.594],[-72.997,-.527],[-72.885,-.602],[-72.75,-.559],[-72.55,-.683],[-72.422,-.557],[-72.325,-.629],[-72.28,-.621],[-72.242,-.587],[-72.232,-.467],[-72.129,-.326],[-72.037,-.26],[-71.774,-.225],[-71.689,-.086],[-71.39,.067],[-71.322,.133],[-71.252,.096],[-71.174,.116],[-71.14,.038],[-70.972,-.013],[-70.847,-.321],[-70.787,-.322],[-70.741,-.279],[-70.567,-.36],[-70.501,-.36],[-70.448,-.466],[-70.334,-.472],[-70.33,-.434],[-70.28,-.405],[-70.216,-.423],[-70.305,-.534],[-70.244,-.564],[-70.235,-.72],[-70.273,-.752],[-70.213,-.852],[-70.28,-.934],[-70.242,-.988],[-70.186,-.956],[-70.196,-1.023],[-70.138,-1.071],[-70.072,-1.044],[-70.124,-.974],[-70.1,-.942],[-69.903,-.916],[-69.947,-1.029],[-69.931,-1.055],[-69.865,-1.026],[-69.774,-1.044],[-69.716,-.995],[-69.649,-1.055],[-69.651,-1.16],[-69.564,-1.137],[-69.465,-1.18]]],LAG:[[[-71.328,11.85],[-71.991,11.649],[-72.267,11.155],[-72.499,11.121],[-72.576,10.957],[-72.683,10.856],[-72.754,10.675],[-72.915,10.428],[-73.14,10.404],[-73.181,10.457],[-73.075,10.63],[-73.25,10.734],[-73.285,10.852],[-73.606,10.846],[-73.65,11.01],[-73.638,11.139],[-73.582,11.191],[-73.566,11.277],[-73.292,11.294],[-72.741,11.708],[-72.433,11.796],[-72.263,11.886],[-72.139,12.105],[-72.171,12.234],[-71.97,12.255],[-72.015,12.194],[-71.967,12.153],[-71.938,12.166],[-71.868,12.208],[-71.871,12.256],[-71.961,12.283],[-71.829,12.376],[-71.809,12.372],[-71.843,12.338],[-71.803,12.324],[-71.733,12.41],[-71.694,12.365],[-71.631,12.427],[-71.679,12.417],[-71.659,12.44],[-71.694,12.427],[-71.686,12.455],[-71.735,12.414],[-71.697,12.464],[-71.511,12.443],[-71.227,12.305],[-71.107,12.075],[-71.138,12.016],[-71.299,11.92]]],CES:[[[-72.915,10.428],[-72.936,10.175],[-72.988,9.999],[-72.986,9.812],[-73.108,9.578],[-73.178,9.523],[-73.324,9.256],[-73.391,9.195],[-73.364,9.165],[-73.437,9.116],[-73.427,8.782],[-73.562,8.609],[-73.492,8.462],[-73.527,8.381],[-73.456,8.324],[-73.406,8.374],[-73.42,8.455],[-73.357,8.439],[-73.409,8.128],[-73.376,8.03],[-73.289,7.986],[-73.291,7.946],[-73.351,7.896],[-73.396,7.747],[-73.484,7.682],[-73.598,7.737],[-73.752,7.741],[-73.744,7.831],[-73.67,7.929],[-73.771,8.077],[-73.796,8.213],[-73.755,8.329],[-73.762,8.459],[-73.83,8.644],[-73.808,8.817],[-73.87,8.888],[-73.8,9.056],[-73.879,9.184],[-73.959,9.203],[-73.956,9.295],[-74.001,9.399],[-74.137,9.498],[-74.027,9.591],[-73.876,9.569],[-73.784,9.597],[-73.842,9.79],[-74.066,10.054],[-74.051,10.17],[-73.906,10.368],[-73.77,10.391],[-73.571,10.512],[-73.614,10.65],[-73.564,10.744],[-73.646,10.771],[-73.606,10.846],[-73.285,10.852],[-73.25,10.734],[-73.075,10.63],[-73.181,10.457],[-73.14,10.404]]],NSA:[[[-73.01,9.295],[-72.955,9.104],[-72.827,9.142],[-72.791,9.114],[-72.675,8.652],[-72.387,8.339],[-72.396,8.257],[-72.334,8.065],[-72.407,8.044],[-72.491,7.938],[-72.452,7.833],[-72.479,7.484],[-72.415,7.414],[-72.206,7.382],[-72.164,7.329],[-72.164,7.221],[-72.098,7.087],[-71.994,7.013],[-72.182,7.04],[-72.242,6.979],[-72.288,7.006],[-72.383,6.878],[-72.505,6.915],[-72.547,6.885],[-72.561,6.999],[-72.67,6.973],[-72.689,7.005],[-72.745,6.989],[-72.879,7.06],[-72.83,7.162],[-72.881,7.256],[-72.842,7.358],[-72.903,7.476],[-72.984,7.547],[-72.991,7.613],[-73.216,7.63],[-73.261,7.545],[-73.36,7.55],[-73.497,7.601],[-73.64,7.745],[-73.505,7.679],[-73.453,7.696],[-73.366,7.792],[-73.351,7.896],[-73.287,7.96],[-73.319,8.012],[-73.376,8.03],[-73.409,8.128],[-73.357,8.439],[-73.42,8.455],[-73.406,8.374],[-73.462,8.328],[-73.529,8.385],[-73.492,8.462],[-73.562,8.588],[-73.547,8.645],[-73.427,8.782],[-73.437,9.116],[-73.408,9.155],[-73.212,9.173]]],ARA:[[[-71.964,7.006],[-71.848,6.984],[-71.774,7.029],[-71.62,7.052],[-71.468,7.012],[-71.293,7.026],[-71.276,6.984],[-71.184,6.963],[-71.136,6.992],[-71.011,6.991],[-70.896,7.069],[-70.703,7.1],[-70.579,7.086],[-70.511,7.01],[-70.319,6.938],[-70.129,6.973],[-69.432,6.122],[-69.532,6.062],[-69.785,6.062],[-69.856,6.026],[-70.165,6.268],[-70.348,6.279],[-70.505,6.225],[-70.727,6.209],[-71.207,6.274],[-71.462,6.199],[-71.722,6.2],[-72.156,6.074],[-72.26,6.138],[-72.351,6.298],[-72.273,6.432],[-72.236,6.426],[-72.136,6.504],[-72.102,6.729]]],BOY:[[[-71.994,7.013],[-71.965,7.001],[-72.102,6.729],[-72.136,6.504],[-72.282,6.422],[-72.416,6.204],[-72.341,6.079],[-72.393,5.901],[-72.447,5.854],[-72.311,5.774],[-72.238,5.683],[-72.319,5.506],[-72.421,5.558],[-72.69,5.278],[-72.808,5.384],[-72.858,5.346],[-72.938,5.24],[-72.953,5.16],[-72.906,5.083],[-72.974,4.979],[-73.031,4.985],[-73.069,4.811],[-73.053,4.735],[-73.113,4.664],[-73.218,4.678],[-73.228,4.724],[-73.296,4.73],[-73.368,4.798],[-73.403,4.871],[-73.523,4.888],[-73.545,4.919],[-73.476,5.066],[-73.522,5.237],[-73.585,5.305],[-73.59,5.386],[-73.654,5.462],[-73.792,5.508],[-73.813,5.562],[-74,5.374],[-74.089,5.42],[-74.098,5.456],[-74.25,5.491],[-74.314,5.614],[-74.288,5.682],[-74.339,5.826],[-74.441,5.767],[-74.534,5.791],[-74.646,5.753],[-74.662,5.772],[-74.591,5.918],[-74.605,5.978],[-74.574,6.002],[-74.605,6.136],[-74.567,6.241],[-74.519,6.282],[-74.42,6.074],[-74.357,6.039],[-74.29,6.071],[-74.27,6.05],[-74.239,5.982],[-74.257,5.848],[-74.175,5.901],[-73.973,5.733],[-73.894,5.747],[-73.879,5.711],[-73.737,5.761],[-73.649,5.715],[-73.589,5.989],[-73.499,6.107],[-73.382,6.001],[-73.401,5.922],[-73.472,5.848],[-73.403,5.756],[-73.351,5.863],[-73.286,5.856],[-73.219,5.982],[-73.017,5.941],[-72.894,6.123],[-72.817,6.153],[-72.755,6.23],[-72.733,6.457],[-72.792,6.567],[-72.709,6.529],[-72.662,6.435],[-72.551,6.49],[-72.477,6.76],[-72.505,6.915],[-72.383,6.878],[-72.288,7.006],[-72.242,6.979],[-72.182,7.04]]],VID:[[[-67.456,6.193],[-67.491,6.114],[-67.429,6.038],[-67.422,5.978],[-67.625,5.785],[-67.649,5.656],[-67.617,5.542],[-67.652,5.478],[-67.81,5.379],[-67.844,5.297],[-67.815,5.21],[-67.827,5.12],[-67.793,5.063],[-67.875,4.533],[-67.793,4.429],[-67.799,4.235],[-67.714,4.056],[-67.797,3.954],[-67.838,3.924],[-67.951,3.957],[-67.999,3.936],[-68.013,3.998],[-68.049,3.956],[-68.093,4.005],[-68.169,3.92],[-68.188,3.973],[-68.252,3.943],[-68.268,4.003],[-68.356,4.02],[-68.373,3.924],[-68.445,3.913],[-68.438,3.873],[-68.546,3.796],[-68.689,3.798],[-68.74,3.773],[-68.744,3.736],[-68.81,3.728],[-68.804,3.69],[-68.938,3.707],[-68.962,3.641],[-69.041,3.655],[-69.09,3.609],[-69.106,3.656],[-69.14,3.675],[-69.184,3.652],[-69.28,3.729],[-69.302,3.7],[-69.431,3.686],[-69.474,3.716],[-69.603,3.692],[-69.658,3.532],[-69.722,3.569],[-69.849,3.559],[-69.867,3.531],[-69.894,3.566],[-69.963,3.505],[-70.083,3.525],[-70.055,3.485],[-70.069,3.425],[-70.12,3.417],[-70.151,3.348],[-70.116,3.29],[-70.142,3.276],[-70.129,3.204],[-70.16,3.228],[-70.164,3.186],[-70.203,3.196],[-70.309,3.084],[-70.263,3.063],[-70.292,3.03],[-70.275,2.96],[-70.383,2.847],[-70.5,2.785],[-70.695,2.869],[-70.686,2.823],[-70.735,2.783],[-70.748,2.814],[-70.811,2.792],[-70.962,2.866],[-70.98,2.813],[-70.987,2.855],[-71.064,2.869],[-71.06,4.919],[-70.96,5.118],[-70.696,5.314],[-70.679,5.389],[-70.449,5.533],[-70.123,5.621],[-69.987,5.779],[-69.899,5.971],[-69.817,6.055],[-69.532,6.062],[-69.331,6.156],[-69.246,6.081],[-69.061,6.218],[-68.635,6.136],[-68.449,6.195],[-68.304,6.177],[-68.147,6.224],[-68.019,6.212],[-67.924,6.235],[-67.827,6.313],[-67.574,6.266]]],CAU:[[[-77.902,2.696],[-77.785,2.594],[-77.888,2.594],[-77.868,2.64],[-77.914,2.659]],[[-77.806,2.662],[-77.759,2.603],[-77.847,2.648],[-77.883,2.725],[-77.847,2.724]],[[-78.074,2.647],[-77.95,2.675],[-77.888,2.635],[-77.904,2.58],[-77.76,2.592],[-77.812,2.764],[-77.734,2.786],[-77.786,2.795],[-77.765,2.816],[-77.689,2.792],[-77.735,2.822],[-77.708,2.848],[-77.668,2.867],[-77.642,2.846],[-77.658,2.877],[-77.709,2.861],[-77.716,2.898],[-77.696,2.929],[-77.64,2.9],[-77.627,2.991],[-77.722,2.982],[-77.54,3.197],[-77.48,3.227],[-77.542,3.246],[-77.465,3.302],[-77.372,3.17],[-77.319,3.175],[-77.261,3.124],[-77.11,3.192],[-76.87,3.093],[-76.779,3.184],[-76.673,3.108],[-76.553,3.11],[-76.448,3.204],[-76.463,3.285],[-76.437,3.318],[-76.076,3.213],[-76.113,3.095],[-76.045,3.036],[-76.024,2.912],[-75.781,2.67],[-75.823,2.53],[-75.795,2.475],[-75.878,2.427],[-75.966,2.491],[-76.05,2.421],[-76.234,2.352],[-76.379,2.42],[-76.393,2.367],[-76.357,2.272],[-76.417,2.131],[-76.551,2.122],[-76.601,1.959],[-76.577,1.88],[-76.382,1.659],[-76.145,1.576],[-76.282,1.34],[-76.297,1.196],[-76.255,1.138],[-76.16,1.133],[-76.061,1.044],[-76.078,1.021],[-76.21,.972],[-76.351,.977],[-76.512,1.039],[-76.546,1.118],[-76.52,1.302],[-76.588,1.407],[-76.654,1.438],[-76.773,1.314],[-76.912,1.313],[-76.924,1.503],[-76.844,1.599],[-76.924,1.72],[-77.099,1.668],[-77.325,1.689],[-77.283,1.856],[-77.199,1.961],[-77.326,2.062],[-77.313,2.171],[-77.446,2.221],[-77.703,2.143],[-77.84,2.177],[-77.949,2.382],[-77.953,2.556]],[[-78.187,2.99],[-78.164,3.002],[-78.167,2.96],[-78.22,2.934]]],VAC:[[[-77.465,3.302],[-77.469,3.345],[-77.381,3.388],[-77.319,3.32],[-77.367,3.402],[-77.353,3.43],[-77.333,3.412],[-77.333,3.512],[-77.264,3.471],[-77.299,3.512],[-77.275,3.533],[-77.322,3.548],[-77.278,3.546],[-77.285,3.581],[-77.21,3.581],[-77.189,3.663],[-77.118,3.678],[-77.171,3.677],[-77.126,3.717],[-77.185,3.704],[-77.201,3.743],[-77.126,3.734],[-77.175,3.758],[-77.126,3.779],[-77.15,3.814],[-77.12,3.799],[-77.114,3.853],[-77.032,3.916],[-77.126,3.93],[-77.123,3.886],[-77.181,3.853],[-77.292,3.861],[-77.272,3.885],[-77.312,3.908],[-77.3,3.969],[-77.21,3.977],[-77.244,3.977],[-77.189,4.067],[-77.264,4.108],[-77.264,4.067],[-77.319,4.053],[-77.362,3.928],[-77.431,4.013],[-77.408,4.046],[-77.435,4.153],[-77.35,4.195],[-77.299,4.179],[-77.254,4.242],[-77.221,4.168],[-77.155,4.183],[-77.066,4.104],[-76.957,4.123],[-76.893,4.042],[-76.761,3.996],[-76.654,4.063],[-76.575,4.056],[-76.44,4.201],[-76.497,4.238],[-76.496,4.32],[-76.546,4.395],[-76.456,4.421],[-76.427,4.582],[-76.317,4.679],[-76.299,4.764],[-76.17,4.889],[-76.076,5.036],[-75.981,4.873],[-75.922,4.872],[-75.919,4.77],[-75.852,4.777],[-75.854,4.732],[-75.714,4.713],[-75.716,4.659],[-75.825,4.664],[-75.862,4.613],[-75.89,4.424],[-75.809,4.397],[-75.788,4.351],[-75.838,4.122],[-75.745,4.042],[-75.796,4.008],[-75.989,3.647],[-76.076,3.213],[-76.437,3.318],[-76.463,3.285],[-76.448,3.204],[-76.553,3.11],[-76.673,3.108],[-76.779,3.184],[-76.87,3.093],[-77.11,3.192],[-77.261,3.124],[-77.319,3.175],[-77.372,3.17]]],ANT:[[[-76.985,8.256],[-76.962,8.267],[-76.963,8.204],[-76.918,8.189],[-76.943,8.129],[-76.832,8.137],[-76.847,8.096],[-76.825,8.103],[-76.86,8.083],[-76.839,8.055],[-76.866,8.062],[-76.832,8.027],[-76.908,8.044],[-76.934,7.965],[-76.854,7.913],[-76.757,7.924],[-76.731,8.051],[-76.759,8.115],[-76.775,8.417],[-76.839,8.5],[-76.947,8.545],[-76.894,8.62],[-76.66,8.687],[-76.647,8.747],[-76.56,8.775],[-76.445,8.87],[-76.346,8.675],[-76.229,8.578],[-76.214,8.453],[-76.419,8.099],[-76.419,7.979],[-76.505,7.741],[-76.498,7.6],[-76.408,7.38],[-75.857,7.367],[-75.769,7.499],[-75.59,7.57],[-75.459,7.808],[-75.229,8.046],[-74.943,8.073],[-74.835,8.189],[-74.552,7.929],[-74.522,7.772],[-74.481,7.724],[-74.574,7.606],[-74.563,7.424],[-74.508,7.363],[-74.469,7.361],[-74.364,7.489],[-74.347,7.433],[-74.396,7.343],[-74.405,7.2],[-74.344,7.01],[-74.253,6.996],[-73.93,7.301],[-73.927,7.126],[-73.888,7.02],[-74.016,6.928],[-74.109,6.79],[-74.293,6.654],[-74.386,6.626],[-74.406,6.475],[-74.379,6.423],[-74.58,6.216],[-74.605,6.136],[-74.574,6.002],[-74.605,5.978],[-74.591,5.918],[-74.662,5.772],[-74.715,5.773],[-74.744,5.7],[-74.777,5.69],[-74.867,5.744],[-75.091,5.66],[-75.092,5.596],[-75.134,5.535],[-75.216,5.503],[-75.276,5.434],[-75.291,5.474],[-75.318,5.464],[-75.385,5.674],[-75.426,5.694],[-75.487,5.67],[-75.601,5.735],[-75.586,5.519],[-75.725,5.559],[-75.858,5.489],[-75.925,5.494],[-76.098,5.643],[-76.088,5.728],[-76.136,5.837],[-76.111,5.976],[-76.217,6.035],[-76.258,6.174],[-76.714,6.178],[-76.798,6.301],[-76.788,6.483],[-76.893,6.582],[-76.866,6.64],[-76.901,6.65],[-76.906,6.694],[-76.932,6.672],[-76.97,6.705],[-76.949,6.732],[-76.973,6.81],[-76.811,6.863],[-76.817,7.008],[-76.683,7.026],[-76.546,6.991],[-76.505,7.074],[-76.508,7.186],[-76.543,7.267],[-76.692,7.354],[-76.877,7.565],[-77.126,7.781],[-77.12,7.842],[-77.022,7.898],[-76.96,8.065]]],COR:[[[-76.445,8.87],[-76.427,8.911],[-76.324,8.941],[-76.264,8.996],[-76.168,9.247],[-76.117,9.266],[-76.096,9.333],[-75.977,9.383],[-75.944,9.441],[-75.811,9.444],[-75.798,9.418],[-75.853,9.412],[-75.812,9.392],[-75.698,9.417],[-75.699,9.354],[-75.465,9.238],[-75.43,9.153],[-75.213,9.042],[-75.209,8.924],[-75.357,8.842],[-75.305,8.491],[-75.184,8.402],[-74.943,8.486],[-74.809,8.351],[-74.801,8.25],[-74.943,8.073],[-75.229,8.046],[-75.459,7.808],[-75.59,7.57],[-75.769,7.499],[-75.857,7.367],[-76.408,7.38],[-76.498,7.6],[-76.505,7.741],[-76.419,7.979],[-76.419,8.099],[-76.214,8.453],[-76.229,8.578],[-76.346,8.675]]],SUC:[[[-75.698,9.417],[-75.621,9.453],[-75.576,9.621],[-75.618,9.689],[-75.705,9.701],[-75.64,9.783],[-75.582,10.092],[-75.486,10.143],[-75.537,10.047],[-75.476,10.04],[-75.478,9.915],[-75.327,9.881],[-75.374,9.64],[-75.298,9.678],[-75.183,9.643],[-75.068,9.54],[-75.008,9.531],[-75.02,9.468],[-74.942,9.469],[-74.904,9.437],[-74.941,9.347],[-74.9,9.177],[-74.825,9.076],[-74.659,8.966],[-74.542,8.815],[-74.603,8.727],[-74.551,8.463],[-74.636,8.332],[-74.805,8.28],[-74.809,8.351],[-74.943,8.486],[-75.184,8.402],[-75.295,8.481],[-75.357,8.842],[-75.209,8.924],[-75.213,9.042],[-75.43,9.153],[-75.465,9.238],[-75.699,9.354]]],BOL:[[[-75.582,10.092],[-75.531,10.241],[-75.704,10.134],[-75.592,10.303],[-75.584,10.282],[-75.516,10.319],[-75.524,10.392],[-75.551,10.419],[-75.578,10.398],[-75.503,10.488],[-75.522,10.433],[-75.493,10.435],[-75.525,10.567],[-75.404,10.68],[-75.258,10.737],[-75.263,10.674],[-75.227,10.628],[-75.254,10.497],[-75.175,10.479],[-75.133,10.403],[-75.077,10.414],[-74.983,10.343],[-74.917,10.267],[-74.943,10.137],[-74.808,10.034],[-74.812,9.985],[-74.879,9.915],[-74.874,9.849],[-74.815,9.769],[-74.828,9.686],[-74.781,9.631],[-74.8,9.449],[-74.636,9.382],[-74.533,9.243],[-74.431,9.267],[-74.413,9.227],[-74.312,9.214],[-74.295,9.166],[-74.238,9.154],[-74.153,9.049],[-74.091,9.029],[-74.043,9.055],[-73.984,8.989],[-73.872,8.973],[-73.882,8.914],[-73.808,8.817],[-73.83,8.644],[-73.755,8.389],[-73.786,8.161],[-73.855,8.105],[-73.872,8.045],[-73.817,7.801],[-73.83,7.61],[-73.913,7.495],[-73.899,7.421],[-73.93,7.301],[-74.253,6.996],[-74.344,7.01],[-74.398,7.169],[-74.396,7.343],[-74.347,7.433],[-74.364,7.489],[-74.489,7.358],[-74.582,7.467],[-74.574,7.606],[-74.481,7.724],[-74.522,7.772],[-74.552,7.929],[-74.835,8.189],[-74.805,8.28],[-74.657,8.317],[-74.604,8.405],[-74.568,8.413],[-74.562,8.57],[-74.603,8.727],[-74.542,8.815],[-74.659,8.966],[-74.825,9.076],[-74.9,9.177],[-74.941,9.347],[-74.904,9.437],[-74.942,9.469],[-75.02,9.468],[-75.008,9.531],[-75.068,9.54],[-75.183,9.643],[-75.298,9.678],[-75.374,9.64],[-75.327,9.881],[-75.478,9.915],[-75.476,10.04],[-75.537,10.047],[-75.486,10.143]],[[-75.23,10.763],[-75.27,10.759],[-75.267,10.795],[-75.229,10.811]],[[-75.587,10.368],[-75.535,10.351],[-75.591,10.319]]],ATL:[[[-75.256,10.709],[-75.256,10.707],[-75.25,10.707],[-75.222,10.735],[-75.23,10.758],[-75.23,10.763],[-75.222,10.779],[-75.225,10.804],[-75.229,10.811],[-75.216,10.827],[-75.171,10.839],[-75.108,10.88],[-75.07,10.89],[-75.05,10.901],[-75.036,10.917],[-75.037,10.933],[-75.024,10.974],[-75,10.986],[-74.982,10.987],[-74.963,10.995],[-74.95,11.009],[-74.926,11.029],[-74.924,11.046],[-74.896,11.046],[-74.862,11.049],[-74.845,11.062],[-74.847,11.088],[-74.838,11.073],[-74.797,11.036],[-74.774,11.01],[-74.766,10.995],[-74.759,10.954],[-74.75,10.941],[-74.729,10.919],[-74.725,10.9],[-74.738,10.864],[-74.742,10.841],[-74.741,10.828],[-74.723,10.775],[-74.722,10.755],[-74.729,10.669],[-74.726,10.605],[-74.729,10.584],[-74.748,10.55],[-74.807,10.51],[-74.825,10.474],[-74.83,10.428],[-74.836,10.406],[-74.864,10.37],[-74.917,10.267],[-74.983,10.343],[-75.008,10.364],[-75.031,10.37],[-75.077,10.414],[-75.133,10.403],[-75.162,10.448],[-75.177,10.457],[-75.169,10.469],[-75.171,10.476],[-75.188,10.482],[-75.205,10.485],[-75.244,10.488],[-75.254,10.497],[-75.254,10.501],[-75.264,10.518],[-75.266,10.531],[-75.255,10.569],[-75.253,10.583],[-75.23,10.6],[-75.228,10.607],[-75.227,10.628],[-75.234,10.647],[-75.263,10.674],[-75.264,10.694]]],MAG:[[[-74.847,11.088],[-74.844,11.11],[-74.523,10.996],[-74.298,10.991],[-74.492,10.979],[-74.517,10.927],[-74.482,10.851],[-74.525,10.883],[-74.597,10.868],[-74.598,10.782],[-74.564,10.831],[-74.544,10.762],[-74.5,10.765],[-74.51,10.845],[-74.477,10.828],[-74.457,10.748],[-74.402,10.748],[-74.362,10.776],[-74.218,11.079],[-74.234,11.241],[-74.153,11.344],[-74.139,11.324],[-74.112,11.358],[-74.084,11.331],[-74.005,11.355],[-73.826,11.277],[-73.566,11.277],[-73.582,11.191],[-73.638,11.139],[-73.651,11],[-73.606,10.846],[-73.646,10.771],[-73.564,10.744],[-73.614,10.65],[-73.571,10.512],[-73.77,10.391],[-73.92,10.357],[-74.051,10.17],[-74.069,10.079],[-74.008,9.958],[-73.842,9.79],[-73.784,9.597],[-73.876,9.569],[-74.027,9.591],[-74.137,9.498],[-74.001,9.399],[-73.956,9.295],[-73.959,9.203],[-73.879,9.184],[-73.8,9.056],[-73.87,8.888],[-73.872,8.973],[-73.984,8.989],[-74.043,9.055],[-74.091,9.029],[-74.153,9.049],[-74.238,9.154],[-74.295,9.166],[-74.312,9.214],[-74.413,9.227],[-74.431,9.267],[-74.533,9.243],[-74.636,9.382],[-74.8,9.449],[-74.781,9.631],[-74.828,9.686],[-74.815,9.769],[-74.874,9.849],[-74.879,9.915],[-74.804,10.025],[-74.948,10.166],[-74.807,10.51],[-74.726,10.605],[-74.729,10.919]]],SAP:[[[-81.711,12.523],[-81.72,12.543],[-81.717,12.563],[-81.706,12.58],[-81.691,12.591],[-81.686,12.58],[-81.705,12.504],[-81.717,12.502],[-81.724,12.512]],[[-81.383,13.319],[-81.386,13.341],[-81.379,13.363],[-81.365,13.374],[-81.351,13.366],[-81.346,13.349],[-81.352,13.334],[-81.365,13.324]]],CAQ:[[[-75.156,2.524],[-75.003,2.638],[-75.053,2.768],[-74.923,2.942],[-74.713,2.897],[-74.596,2.721],[-74.659,2.383],[-74.646,2.318],[-74.544,2.182],[-74.616,2.043],[-74.607,1.962],[-74.551,1.871],[-73.918,1.635],[-73.675,1.625],[-73.443,1.302],[-73.426,1.209],[-73.135,.942],[-73.063,.925],[-73.011,.948],[-72.893,1.047],[-72.871,1.158],[-72.826,1.195],[-72.761,1.153],[-72.739,1.197],[-72.671,1.191],[-72.428,1.042],[-72.403,.947],[-72.362,.933],[-72.347,.877],[-72.312,.884],[-72.312,.814],[-72.238,.737],[-72.152,.728],[-72.02,.655],[-71.995,.576],[-71.933,.555],[-71.936,.487],[-71.843,.417],[-71.847,.356],[-71.787,.373],[-71.689,.258],[-71.539,.178],[-71.421,.192],[-71.322,.133],[-71.39,.067],[-71.689,-.086],[-71.774,-.225],[-72.012,-.248],[-72.129,-.326],[-72.232,-.467],[-72.242,-.587],[-72.28,-.621],[-72.325,-.629],[-72.422,-.557],[-72.564,-.685],[-72.75,-.559],[-72.885,-.602],[-72.997,-.527],[-73.081,-.594],[-73.165,-.608],[-73.332,-.507],[-73.389,-.531],[-73.554,-.521],[-73.696,-.394],[-73.787,-.407],[-73.942,-.37],[-74.117,-.246],[-74.24,-.228],[-74.328,-.123],[-74.399,-.132],[-74.43,-.083],[-74.47,-.126],[-74.593,-.102],[-74.61,-.064],[-74.664,-.054],[-74.683,.151],[-74.743,.2],[-74.962,.271],[-74.996,.47],[-75.072,.473],[-75.096,.507],[-75.187,.496],[-75.263,.729],[-75.459,.749],[-75.6,.847],[-75.828,.879],[-75.933,1.031],[-76.061,1.044],[-76.16,1.133],[-76.255,1.138],[-76.295,1.185],[-76.282,1.34],[-76.165,1.563],[-75.981,1.564],[-75.841,1.681],[-75.551,2.033],[-75.421,2.247],[-75.306,2.345],[-75.231,2.531]]],HUI:[[[-74.898,2.951],[-74.977,2.892],[-75.053,2.768],[-75.003,2.638],[-75.122,2.534],[-75.231,2.531],[-75.306,2.345],[-75.421,2.247],[-75.551,2.033],[-75.96,1.573],[-76.145,1.576],[-76.347,1.639],[-76.577,1.88],[-76.601,1.959],[-76.562,2.024],[-76.567,2.1],[-76.537,2.129],[-76.419,2.126],[-76.357,2.272],[-76.393,2.367],[-76.379,2.42],[-76.234,2.352],[-76.05,2.421],[-75.966,2.491],[-75.878,2.427],[-75.795,2.475],[-75.823,2.53],[-75.781,2.67],[-75.806,2.72],[-76.031,2.93],[-75.974,2.948],[-75.812,2.892],[-75.628,3.09],[-75.478,3.361],[-75.355,3.409],[-75.258,3.374],[-75.213,3.41],[-75.178,3.389],[-75.143,3.432],[-75.036,3.434],[-75.068,3.301],[-74.909,3.29],[-74.777,3.441],[-74.728,3.609],[-74.564,3.772],[-74.494,3.704],[-74.498,3.675],[-74.616,3.485],[-74.652,3.26],[-74.825,3.107]]],GUV:[[[-73.083,.924],[-73.176,.968],[-73.426,1.209],[-73.443,1.302],[-73.665,1.584],[-73.66,2.253],[-73.598,2.386],[-73.455,2.347],[-73.445,2.386],[-73.427,2.331],[-73.25,2.344],[-73.215,2.388],[-73.145,2.362],[-73.124,2.394],[-73.021,2.411],[-72.93,2.468],[-72.938,2.514],[-72.82,2.597],[-72.737,2.56],[-72.67,2.614],[-72.642,2.563],[-72.61,2.621],[-72.577,2.58],[-72.573,2.629],[-72.536,2.642],[-72.554,2.675],[-72.507,2.665],[-72.367,2.738],[-72.31,2.717],[-72.284,2.752],[-72.252,2.698],[-72.248,2.755],[-72.193,2.773],[-72.181,2.854],[-72.121,2.867],[-71.98,2.799],[-71.792,2.861],[-71.759,2.817],[-71.743,2.882],[-71.683,2.84],[-71.65,2.863],[-71.623,2.816],[-71.443,2.876],[-71.382,2.846],[-71.357,2.875],[-71.33,2.858],[-71.293,2.905],[-71.225,2.855],[-71.169,2.884],[-71.041,2.873],[-70.987,2.855],[-70.98,2.813],[-70.97,2.865],[-70.924,2.828],[-70.904,2.858],[-70.89,2.816],[-70.849,2.829],[-70.811,2.792],[-70.748,2.814],[-70.735,2.783],[-70.686,2.823],[-70.695,2.869],[-70.65,2.832],[-70.593,2.842],[-70.5,2.785],[-70.909,2.602],[-70.747,2.529],[-70.622,2.328],[-70.503,2.276],[-70.493,2.245],[-70.407,2.263],[-70.304,2.226],[-70.285,2.258],[-70.051,2.287],[-69.995,2.22],[-70.202,2.031],[-70.444,1.988],[-70.673,1.901],[-70.905,1.919],[-71.264,1.673],[-71.391,1.732],[-71.405,1.599],[-71.552,1.262],[-71.505,1.115],[-71.553,1.161],[-71.61,1.043],[-71.673,.982],[-71.757,.971],[-72.036,.664],[-72.152,.728],[-72.238,.737],[-72.312,.814],[-72.312,.884],[-72.347,.877],[-72.362,.933],[-72.403,.947],[-72.428,1.042],[-72.703,1.204],[-72.761,1.153],[-72.818,1.198],[-72.858,1.174],[-72.893,1.047],[-73.033,.932]]],CAL:[[[-74.662,5.772],[-74.632,5.703],[-74.66,5.574],[-74.641,5.563],[-74.678,5.549],[-74.66,5.458],[-74.749,5.291],[-74.833,5.314],[-75.013,5.294],[-75.063,5.269],[-75.125,5.164],[-75.294,5.132],[-75.348,5.06],[-75.317,5.027],[-75.354,4.939],[-75.331,4.879],[-75.378,4.8],[-75.492,4.919],[-75.611,4.934],[-75.638,4.974],[-75.706,4.949],[-75.748,5.045],[-75.819,4.92],[-75.896,4.973],[-75.927,5.043],[-75.888,5.124],[-75.838,5.111],[-75.804,5.208],[-75.817,5.272],[-75.692,5.257],[-75.644,5.304],[-75.719,5.396],[-75.856,5.374],[-75.858,5.489],[-75.725,5.559],[-75.586,5.519],[-75.613,5.735],[-75.487,5.67],[-75.426,5.694],[-75.385,5.674],[-75.318,5.464],[-75.291,5.474],[-75.276,5.434],[-75.216,5.503],[-75.134,5.535],[-75.092,5.596],[-75.091,5.66],[-74.867,5.744],[-74.777,5.69],[-74.744,5.7],[-74.715,5.773]]],CAS:[[[-72.322,6.351],[-72.351,6.288],[-72.323,6.226],[-72.246,6.127],[-72.131,6.069],[-71.946,6.15],[-71.722,6.2],[-71.462,6.199],[-71.207,6.274],[-70.96,6.222],[-70.672,6.209],[-70.348,6.279],[-70.118,6.25],[-69.856,6.026],[-70.091,5.645],[-70.185,5.587],[-70.449,5.533],[-70.662,5.405],[-70.696,5.314],[-70.96,5.118],[-71.049,4.93],[-71.215,4.816],[-71.809,4.578],[-72.012,4.399],[-72.07,4.394],[-72.15,4.451],[-72.323,4.41],[-72.367,4.344],[-72.433,4.355],[-72.505,4.321],[-72.56,4.355],[-72.595,4.306],[-72.718,4.298],[-73.041,4.694],[-73.066,4.83],[-73.031,4.985],[-72.974,4.979],[-72.906,5.083],[-72.953,5.16],[-72.938,5.24],[-72.858,5.346],[-72.808,5.384],[-72.69,5.278],[-72.421,5.558],[-72.319,5.506],[-72.238,5.683],[-72.448,5.874],[-72.393,5.901],[-72.341,6.079],[-72.416,6.204]]],MET:[[[-74.898,2.951],[-74.825,3.107],[-74.652,3.26],[-74.616,3.485],[-74.494,3.704],[-74.428,3.68],[-74.224,4.01],[-74.123,4.005],[-73.919,4.154],[-73.752,4.202],[-73.811,4.421],[-73.71,4.518],[-73.622,4.484],[-73.528,4.3],[-73.366,4.322],[-73.221,4.283],[-73.144,4.226],[-73.053,4.735],[-72.927,4.525],[-72.726,4.301],[-72.595,4.306],[-72.56,4.355],[-72.505,4.321],[-72.433,4.355],[-72.367,4.344],[-72.323,4.41],[-72.15,4.451],[-72.05,4.388],[-71.974,4.422],[-71.809,4.578],[-71.215,4.816],[-71.06,4.919],[-71.064,2.869],[-71.169,2.884],[-71.225,2.855],[-71.303,2.905],[-71.33,2.858],[-71.357,2.875],[-71.382,2.846],[-71.443,2.876],[-71.623,2.816],[-71.65,2.863],[-71.683,2.84],[-71.743,2.882],[-71.759,2.817],[-71.792,2.861],[-71.98,2.799],[-72.121,2.867],[-72.192,2.848],[-72.193,2.773],[-72.248,2.755],[-72.252,2.698],[-72.284,2.752],[-72.31,2.717],[-72.367,2.738],[-72.507,2.665],[-72.554,2.675],[-72.536,2.642],[-72.573,2.629],[-72.577,2.58],[-72.61,2.621],[-72.642,2.563],[-72.67,2.614],[-72.737,2.56],[-72.82,2.597],[-72.938,2.514],[-72.93,2.468],[-73.021,2.411],[-73.124,2.394],[-73.145,2.362],[-73.215,2.388],[-73.25,2.344],[-73.427,2.331],[-73.445,2.386],[-73.455,2.347],[-73.607,2.383],[-73.66,2.253],[-73.675,1.625],[-73.918,1.635],[-74.551,1.871],[-74.607,1.962],[-74.616,2.043],[-74.544,2.182],[-74.646,2.318],[-74.659,2.383],[-74.596,2.721],[-74.713,2.897]]],DC:[[[-74.154,4.007],[-74.208,4.02],[-74.224,4.01],[-74.243,3.969],[-74.256,3.948],[-74.31,3.887],[-74.309,3.865],[-74.317,3.843],[-74.337,3.81],[-74.402,3.731],[-74.415,3.702],[-74.422,3.693],[-74.428,3.68],[-74.436,3.675],[-74.465,3.678],[-74.494,3.704],[-74.421,3.805],[-74.396,3.851],[-74.37,3.909],[-74.361,3.945],[-74.363,3.967],[-74.37,3.987],[-74.372,4.034],[-74.342,4.113],[-74.328,4.126],[-74.297,4.106],[-74.273,4.099],[-74.267,4.101],[-74.263,4.109],[-74.25,4.153],[-74.251,4.196],[-74.231,4.22],[-74.214,4.256],[-74.203,4.34],[-74.192,4.377],[-74.192,4.394],[-74.196,4.401],[-74.216,4.399],[-74.179,4.501],[-74.177,4.541],[-74.189,4.582],[-74.195,4.592],[-74.212,4.606],[-74.225,4.629],[-74.198,4.65],[-74.172,4.662],[-74.166,4.668],[-74.161,4.676],[-74.162,4.68],[-74.164,4.683],[-74.174,4.683],[-74.175,4.699],[-74.157,4.711],[-74.151,4.726],[-74.134,4.731],[-74.111,4.784],[-74.104,4.792],[-74.09,4.799],[-74.085,4.807],[-74.082,4.813],[-74.081,4.825],[-74.085,4.833],[-74.081,4.836],[-74.067,4.829],[-74.039,4.827],[-74.011,4.815],[-74.017,4.791],[-74.019,4.772],[-74.016,4.691],[-74.014,4.682],[-74.016,4.671],[-74.026,4.664],[-74.03,4.658],[-74.031,4.651],[-74.029,4.643],[-74.014,4.631],[-73.995,4.632],[-74.014,4.567],[-74.029,4.559],[-74.035,4.553],[-74.088,4.467],[-74.106,4.453],[-74.113,4.444],[-74.116,4.43],[-74.116,4.405],[-74.103,4.372],[-74.108,4.342],[-74.149,4.277],[-74.153,4.249],[-74.139,4.209],[-74.115,4.181],[-74.104,4.163],[-74.094,4.142],[-74.095,4.132],[-74.104,4.118],[-74.129,4.097],[-74.133,4.088],[-74.136,4.056]]],SAN:[[[-73.625,7.735],[-73.497,7.601],[-73.36,7.55],[-73.261,7.545],[-73.216,7.63],[-72.991,7.613],[-72.984,7.547],[-72.903,7.476],[-72.842,7.358],[-72.881,7.256],[-72.83,7.162],[-72.879,7.06],[-72.745,6.989],[-72.689,7.005],[-72.67,6.973],[-72.561,6.999],[-72.547,6.885],[-72.505,6.915],[-72.478,6.844],[-72.481,6.722],[-72.542,6.503],[-72.617,6.438],[-72.662,6.435],[-72.709,6.529],[-72.792,6.567],[-72.733,6.457],[-72.748,6.241],[-72.817,6.153],[-72.894,6.123],[-73.017,5.941],[-73.219,5.982],[-73.286,5.856],[-73.351,5.863],[-73.415,5.755],[-73.472,5.848],[-73.401,5.922],[-73.382,6.001],[-73.499,6.107],[-73.614,5.922],[-73.638,5.723],[-73.737,5.761],[-73.879,5.711],[-73.894,5.747],[-74.008,5.752],[-74.175,5.901],[-74.257,5.848],[-74.239,5.982],[-74.27,6.05],[-74.29,6.071],[-74.357,6.039],[-74.42,6.074],[-74.519,6.282],[-74.379,6.423],[-74.406,6.475],[-74.386,6.626],[-74.293,6.654],[-74.109,6.79],[-74.016,6.928],[-73.888,7.02],[-73.937,7.254],[-73.899,7.421],[-73.913,7.495],[-73.835,7.595],[-73.823,7.672],[-73.817,7.801],[-73.874,8.026],[-73.855,8.105],[-73.786,8.161],[-73.729,7.987],[-73.67,7.929],[-73.744,7.831],[-73.752,7.741]]],TOL:[[[-74.564,3.772],[-74.728,3.609],[-74.777,3.441],[-74.909,3.29],[-75.068,3.301],[-75.036,3.434],[-75.143,3.432],[-75.178,3.389],[-75.213,3.41],[-75.258,3.374],[-75.355,3.409],[-75.492,3.347],[-75.628,3.09],[-75.812,2.892],[-75.974,2.948],[-76.031,2.93],[-76.045,3.036],[-76.113,3.106],[-76.044,3.314],[-76.065,3.358],[-75.989,3.647],[-75.796,4.008],[-75.745,4.042],[-75.762,4.079],[-75.601,4.296],[-75.582,4.427],[-75.513,4.559],[-75.422,4.637],[-75.331,4.879],[-75.354,4.939],[-75.317,5.027],[-75.339,5.086],[-75.28,5.139],[-75.125,5.164],[-75.063,5.269],[-74.941,5.309],[-74.749,5.291],[-74.729,4.985],[-74.763,4.964],[-74.767,4.787],[-74.828,4.722],[-74.791,4.652],[-74.818,4.608],[-74.806,4.505],[-74.891,4.28],[-74.784,4.284],[-74.655,4.209],[-74.581,4.273],[-74.524,4.243],[-74.48,4.133],[-74.525,4.052],[-74.511,3.937]]],QUI:[[[-75.39,4.717],[-75.39,4.709],[-75.417,4.661],[-75.422,4.637],[-75.428,4.627],[-75.435,4.62],[-75.483,4.594],[-75.505,4.57],[-75.513,4.559],[-75.53,4.512],[-75.559,4.476],[-75.582,4.427],[-75.59,4.359],[-75.601,4.296],[-75.637,4.243],[-75.659,4.226],[-75.666,4.208],[-75.687,4.181],[-75.711,4.137],[-75.762,4.079],[-75.781,4.086],[-75.8,4.099],[-75.83,4.109],[-75.838,4.122],[-75.838,4.154],[-75.83,4.174],[-75.828,4.21],[-75.819,4.232],[-75.806,4.251],[-75.79,4.288],[-75.788,4.351],[-75.809,4.397],[-75.854,4.415],[-75.873,4.416],[-75.89,4.424],[-75.884,4.444],[-75.867,4.458],[-75.875,4.477],[-75.877,4.553],[-75.868,4.586],[-75.86,4.6],[-75.862,4.613],[-75.825,4.664],[-75.756,4.654],[-75.746,4.658],[-75.716,4.659],[-75.708,4.668],[-75.714,4.713],[-75.703,4.72],[-75.695,4.72],[-75.668,4.705],[-75.659,4.703],[-75.57,4.704],[-75.533,4.699],[-75.497,4.673],[-75.485,4.671],[-75.471,4.678],[-75.441,4.685]]],CUN:[[[-74.494,3.704],[-74.564,3.772],[-74.511,3.937],[-74.525,4.052],[-74.48,4.133],[-74.524,4.243],[-74.581,4.273],[-74.655,4.209],[-74.784,4.284],[-74.891,4.28],[-74.806,4.505],[-74.818,4.608],[-74.791,4.652],[-74.828,4.722],[-74.767,4.787],[-74.763,4.964],[-74.729,4.985],[-74.751,5.302],[-74.66,5.458],[-74.68,5.54],[-74.641,5.563],[-74.646,5.753],[-74.534,5.791],[-74.441,5.767],[-74.348,5.826],[-74.288,5.682],[-74.314,5.614],[-74.244,5.484],[-74.098,5.456],[-74.089,5.42],[-74,5.374],[-73.798,5.564],[-73.792,5.508],[-73.654,5.462],[-73.59,5.386],[-73.585,5.305],[-73.522,5.237],[-73.476,5.066],[-73.545,4.932],[-73.523,4.888],[-73.412,4.878],[-73.296,4.73],[-73.228,4.724],[-73.218,4.678],[-73.113,4.664],[-73.053,4.735],[-73.138,4.23],[-73.366,4.322],[-73.528,4.3],[-73.622,4.484],[-73.697,4.521],[-73.811,4.421],[-73.752,4.202],[-73.919,4.154],[-74.154,4.007],[-74.094,4.142],[-74.153,4.249],[-74.108,4.342],[-74.116,4.43],[-73.995,4.632],[-74.031,4.651],[-74.011,4.815],[-74.085,4.833],[-74.175,4.699],[-74.166,4.668],[-74.225,4.629],[-74.179,4.501],[-74.263,4.109],[-74.342,4.113],[-74.37,3.909]]],RIS:[[[-75.858,5.489],[-75.856,5.374],[-75.719,5.396],[-75.644,5.304],[-75.692,5.257],[-75.817,5.272],[-75.804,5.208],[-75.838,5.111],[-75.888,5.124],[-75.927,5.043],[-75.896,4.973],[-75.819,4.92],[-75.748,5.045],[-75.706,4.949],[-75.638,4.974],[-75.611,4.934],[-75.492,4.919],[-75.378,4.8],[-75.39,4.717],[-75.441,4.685],[-75.854,4.732],[-75.852,4.777],[-75.924,4.775],[-75.922,4.872],[-75.981,4.873],[-76.076,5.036],[-76.098,5.175],[-76.18,5.309],[-76.166,5.409],[-76.093,5.455],[-76.042,5.577],[-75.96,5.507]]]};var Z_={1:5212724,2:3115658,3:12610090,4:13672480,5:11024954},j_=(s,e)=>[(s+73.4)*5.2,-(e-4.3)*5.2],gc=class{constructor(e){this.renderer=e;let t=this.scene=new mi;t.background=new Le(922648),t.fog=new Ra(922648,120,260),this.camera=new zt(45,innerWidth/innerHeight,.1,1e3),t.add(new _i(14543103,2105368,1.3));let n=new vi(16773336,2.2);n.position.set(-30,80,40),t.add(n);let i=new Ve(new kn(600,600),new Zt({color:1058874}));i.rotation.x=-Math.PI/2,i.position.y=-.6,t.add(i);let a=new ir(400,80,1718858,1323070);a.position.y=-.55,t.add(a),this.depts={},this.pickables=[];for(let[r,l]of Object.entries(Cp)){let o=jt.find(p=>p.id===r),c=new Jt;c.userData.code=r;let u=0,h=0,d=0;for(let p of l){if(r==="SAP"){let w=p.reduce((x,S)=>[x[0]+S[0]/p.length,x[1]+S[1]/p.length],[0,0]);p=p.map(x=>[-79.4+(x[0]-w[0])*7+(w[1]>13?1.2:0),11.4+(x[1]-w[1])*7+(w[1]>13?1.8:0)])}let _=p.map(([w,x])=>j_(w,x)),m=new Gs(_.map(([w,x])=>new de(w,-x))),g=r==="DC"?1.6:.8,y=new Za(m,{depth:g,bevelEnabled:!1});y.rotateX(-Math.PI/2);let T=new Zt({color:3355443}),M=new Ve(y,T);M.userData.code=r,c.add(M),this.pickables.push(M);let A=new Ri(new ka(y,30),new Rn({color:723723}));c.add(A);for(let[w,x]of _)u+=w,h+=x,d++}u/=d,h/=d,r==="CUN"&&(u-=2,h+=2),r==="BOL"&&(h+=3);let f=new Ve(new ni(.7,2.2,8),new on({color:16742944}));f.rotation.x=Math.PI,f.position.set(u,3,h),f.visible=!1,c.add(f),t.add(c),this.depts[r]={grp:c,meshes:c.children.filter(p=>p.isMesh&&p!==f),pin:f,center:new N(u,0,h),level:o}}this.target=new N(0,0,0),this.theta=0,this.phi=.95,this.dist=105,this.selected=null,this.hover=null,this.t=0,this.ray=new nr,this.mouse=new de,this.active=!1}refresh(e){jt.forEach((t,n)=>{let i=this.depts[t.id];if(!i)return;let a=e.levelIndexAvailable(n),r=!!e.completed[t.id],l=new Le(Z_[t.chapter]);a?r||l.lerp(new Le(16777215),.12):l.lerp(new Le(2236962),.78),i.meshes.forEach(o=>{o.material.color.copy(l),o.material.emissive=new Le(r?662024:0)}),i.state=r?"done":a?"avail":"locked",i.pin.visible=a&&!r,i.grp.position.y=r?.6:0})}select(e){this.selected=e;let t=this.depts[e];t&&this.target.copy(t.center)}update(e){this.t+=e;for(let i of Object.values(this.depts)){i.pin.visible&&(i.pin.position.y=3+Math.sin(this.t*3)*.5,i.pin.rotation.y+=e*2);let r=this.selected&&i.level&&i.level.id===this.selected?2.2:this.hover===i.level?.id?1:0;i.grp.position.y+=((i.state==="done"?.6:0)+r-i.grp.position.y)*Math.min(1,e*8)}!this.dragging&&!this.selected&&(this.theta+=e*.03);let t=this.camera,n=this.phi;t.position.set(this.target.x+Math.sin(this.theta)*Math.sin(n)*this.dist,this.target.y+Math.cos(n)*this.dist,this.target.z+Math.cos(this.theta)*Math.sin(n)*this.dist),t.lookAt(this.target)}pick(e,t){this.mouse.set(e/innerWidth*2-1,-(t/innerHeight)*2+1),this.ray.setFromCamera(this.mouse,this.camera);let n=this.ray.intersectObjects(this.pickables,!1);if(!n.length)return null;let i=n.find(a=>a.object.userData.code==="DC");return i&&n[0].distance>i.distance-1?"DC":n[0].object.userData.code}bind(e,t){let n=0,i=0,a=0,r=!1,l=0,o=(h,d)=>{r=!0,n=h,i=d,a=0,this.dragging=!0},c=(h,d)=>{if(!r){this.hover=this.pick(h,d),e.style.cursor=this.hover?"pointer":"grab";return}let f=h-n,p=d-i;a+=Math.abs(f)+Math.abs(p),this.theta-=f*.006,this.phi=Math.max(.25,Math.min(1.35,this.phi-p*.005)),n=h,i=d},u=(h,d)=>{if(r&&(r=!1,this.dragging=!1,a<8)){let f=this.pick(h,d);f&&t(f)}};e.addEventListener("mousedown",h=>o(h.clientX,h.clientY)),window.addEventListener("mousemove",h=>this.active&&c(h.clientX,h.clientY)),window.addEventListener("mouseup",h=>this.active&&u(h.clientX,h.clientY)),e.addEventListener("wheel",h=>{this.dist=Math.max(35,Math.min(170,this.dist+h.deltaY*.06))},{passive:!0}),e.addEventListener("touchstart",h=>{if(h.touches.length===2){l=Math.hypot(h.touches[0].clientX-h.touches[1].clientX,h.touches[0].clientY-h.touches[1].clientY),r=!1;return}let d=h.touches[0];o(d.clientX,d.clientY)},{passive:!0}),e.addEventListener("touchmove",h=>{if(h.touches.length===2){let f=Math.hypot(h.touches[0].clientX-h.touches[1].clientX,h.touches[0].clientY-h.touches[1].clientY);this.dist=Math.max(35,Math.min(170,this.dist*l/f)),l=f;return}let d=h.touches[0];c(d.clientX,d.clientY)},{passive:!0}),e.addEventListener("touchend",h=>{let d=h.changedTouches[0];u(d.clientX,d.clientY)})}render(){this.renderer.render(this.scene,this.camera)}resize(){this.camera.aspect=innerWidth/innerHeight,this.camera.updateProjectionMatrix()}};var _u=class{constructor(){let e=document.getElementById("c");this.save=new Zl,this.renderer=new Js({canvas:e,antialias:this.save.settings.quality>=1,powerPreference:"high-performance"}),this.renderer.outputColorSpace=dn,this.input=new jl(e),this.map=new gc(this.renderer),this.game=new mc(this.renderer,null,this.input,this.save),this.ui=new lc(this),this.game.ui=this.ui,this.map.bind(e,t=>{this.mode==="map"&&(this.map.select(t),this.ui.showDept(t))}),this.applySettings(),this.mode="title",this.openTitle(),addEventListener("resize",()=>this.resize()),this.resize(),document.addEventListener("visibilitychange",()=>{document.hidden&&this.mode==="play"&&this.pause()}),this.last=performance.now(),this.renderer.setAnimationLoop(t=>this.frame(t)),window.__TEL=this,window.__los=(t,n)=>aa(this.game.W,t,n)}applySettings(){let e=this.save.settings;this.renderer.setPixelRatio(Math.min(devicePixelRatio,e.quality>=1?2:1.25)),this.renderer.shadowMap.enabled=e.quality>=1,this.renderer.shadowMap.type=Jo,this.input.sens=e.sens,this.input.invertY=!!e.invertY,mp(e.vol,e.music),this.resize()}resize(){this.renderer.setSize(innerWidth,innerHeight,!1),this.map.resize(),this.game.resize()}openTitle(){this.stopGame(),this.mode="title",this.ui.refreshTitle(),this.ui.show("title"),this.map.active=!1,this.map.selected=null,this.map.refresh(this.save),Mr("menu")}openMap(e=!1){this.stopGame(),this.mode="map",this.map.active=!0,this.map.refresh(this.save),this.ui.refreshMap(),this.ui.show("mapui"),document.getElementById("deptCard").classList.remove("on");let t=jt[this.save.nextLevelIndex()];this.map.select(t.id),this.ui.showDept(t.id),Mr("menu"),e&&this.ui.toast("Tu historia empieza en el Putumayo. Toca \u201CJugar\u201D.",4)}stopGame(){this.game.scene&&this.game.dispose(),this.ui.showHUD(!1),this.input.enabled=!1,this.input.showTouch(!1),this.input.exitPointer()}async playLevel(e){sa(),this.map.active=!1,this.mode="dialog",ac();let t=!!this.save.completed[e.id]||this.save.choices[e.id]!==void 0,n=await this.ui.dialogue(e,e.brief,e.choice),i=e.choice.opts[n];t||(this.save.applyKarma(i),this.save.journal.push({dept:e.dept,note:i.note})),this.save.choices[e.id]=n,this.save.persist(),this.ui.toast(i.note,3),this.currentLevel=e,this.currentMods=i.mod?[i.mod]:[],this.startGame()}startGame(){this.ui.loading(!0),this.ui.show("loading",!0),this.mode="loading",setTimeout(()=>{try{this.game.start(this.currentLevel,this.currentMods)}catch(e){console.error(e),this.ui.loading(!1),this.openMap(),this.ui.toast("Error al cargar el nivel: "+e.message,6);return}document.querySelectorAll(".screen.on").forEach(e=>e.classList.remove("on")),this.ui.loading(!1),this.ui.showHUD(!0),this.ui.hudCache={},this.input.reset(),this.input.enabled=!0,this.input.showTouch(!0),this.mode="play",Mr("combat"),this.input.isTouch||this.ui.toast("Haz clic para controlar la c\xE1mara",2.5)},60)}restartLevel(){this.ui.hide("pause"),this.ui.hide("results"),this.startGame()}pause(){this.mode==="play"&&(this.mode="paused",this.game.paused=!0,this.input.enabled=!1,this.input.exitPointer(),this.input.reset(),this.input.showTouch(!1),this.ui.showPause(this.game))}resume(){this.ui.hide("pause"),this.ui.hide("settings"),this.ui.hide("controls"),this.mode="play",this.game.paused=!1,this.input.reset(),this.input.enabled=!0,this.input.showTouch(!0)}async onLevelComplete(e){let t=e.level,n=this.save;this.mode="results",this.ui.showHUD(!1),this.input.enabled=!1,this.input.showTouch(!1),ac(),this.ui.clearToasts();let i=360+t.skull*60,a=1;!e.stats.civHurt&&!e.stats.execs&&a++,(e.stats.time<i||n.difficulty>=2)&&a++;let r=n.completed[t.id],l=t.unlock&&!r?t.unlock:null;if(n.completed[t.id]={stars:Math.max(a,r?.stars||0),time:Math.round(e.stats.time)},n.persist(),await new Promise(c=>this.ui.showResults(e,a,l,c)),this.mode="dialog",await this.ui.dialogue(t,t.outro,null,!1),t.final){this.finishCampaign();return}this.openMap();let o=jt[jt.indexOf(t)+1];o&&(this.map.select(o.id),this.ui.showDept(o.id))}finishCampaign(){let e=this.save,t=jt.find(l=>l.final),n=e.choices[t.id],i=t.choice.opts[n]?.final,a={hum:e.hum,honor:e.honor,fac:e.fac},r=i&&os[i].test(a)?i:"la_ceniza";i||(r=Yf.find(l=>os[l].test(a))),e.endings.includes(r)||e.endings.push(r),e.persist(),this.mode="ending",this.stopGame(),Mr("menu"),this.ui.showEnding(r)}frame(e){let t=Math.min(.05,(e-this.last)/1e3);this.last=e,this.mode==="play"?(this.game.update(t),this.game.render()):this.mode==="paused"||this.mode==="results"?this.game.render():this.mode==="loading"||(this.mode==="ending"?this.renderer.clear():(this.map.update(t),this.map.render())),this.ui.renderPreviews(t)}};window.addEventListener("DOMContentLoaded",()=>{try{new _u}catch(s){document.body.innerHTML=`<div style="padding:24px;color:#fff;font-family:sans-serif"><h2>No se pudo iniciar el juego</h2><p>Tu navegador necesita WebGL. Prueba con Chrome actualizado.</p><pre>${s.message}</pre></div>`,console.error(s)}});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

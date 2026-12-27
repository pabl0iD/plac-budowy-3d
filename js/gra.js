/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var ef=0,pc=1,tf=2;var za=1,rf=2,gs=3,ia=0,di=1,Mi=2,Ua=0,xs=1,fc=2,mc=3,gc=4,af=5;var Ia=100,sf=101,nf=102,of=103,lf=104,hf=200,cf=201,uf=202,df=203,Fu=204,Bu=205,pf=206,ff=207,mf=208,gf=209,yf=210,vf=211,xf=212,_f=213,Mf=214,bl=0,wl=1,Sl=2,bs=3,El=4,Tl=5,Al=6,Rl=7,Gu=0,bf=1,wf=2,br=0,Hu=1,Vu=2,Wu=3,lo=4,ju=5,Xu=6,qu=7;var ho=300,Dr=301,ra=302,Da=303,Bn=304,ws=1e3,_r=1001,Cl=1002,Zt=1003,Go=1004;var yc=1005;var bi=1006,Sf=1007;var ka=1008;var Ii=1009,Yu=1010,Zu=1011,Ss=1012,ph=1013,ar=1014,Li=1015,sr=1016,fh=1017,mh=1018,Fa=1020,Ju=35902,Ku=35899,$u=1021,Qu=1022,ir=1023,Sr=1026,xr=1027,gh=1028,yh=1029,aa=1030,vh=1031;var xh=1033,Gn=33776,Hn=33777,Vn=33778,Wn=33779,Pl=35840,Il=35841,Ll=35842,Nl=35843,zl=36196,Ul=37492,Dl=37496,Ol=37488,kl=37489,Yn=37490,Fl=37491,Bl=37808,Gl=37809,Hl=37810,Vl=37811,Wl=37812,jl=37813,Xl=37814,ql=37815,Yl=37816,Zl=37817,Jl=37818,Kl=37819,$l=37820,Ql=37821,eh=36492,th=36494,ih=36495,rh=36283,ah=36284,Zn=36285,sh=36286;var Jn=2300,nh=2301,Ho=2302,vc=2303,xc=2400,_c=2401,Mc=2402;var Ef=3200;var oh=0,Tf=1,tr="",Ht="srgb",Kn="srgb-linear",$n="linear",Ct="srgb";var Vo=7680;var Af=519,Rf=512,Cf=513,Pf=514,ed=515,If=516,Lf=517,td=518,id=519,rd=35044;var bc="300 es",ji=2e3,Es=2001;function Nf(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}var zf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(zf.Float16Array=Float16Array);function Uf(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Qn(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Df(){let e=Qn("canvas");return e.style.display="block",e}var wc={},Ba=null;function eo(...e){let t="THREE."+e.shift();Ba?Ba("log",t,...e):console.log(t,...e)}function ad(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let i=e[1];i&&i.isStackTrace?e[0]+=" "+i.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function $e(...e){e=ad(e);let t="THREE."+e.shift();if(Ba)Ba("warn",t,...e);else{let i=e[0];i&&i.isStackTrace?console.warn(i.getError(t)):console.warn(t,...e)}}function Ke(...e){e=ad(e);let t="THREE."+e.shift();if(Ba)Ba("error",t,...e);else{let i=e[0];i&&i.isStackTrace?console.error(i.getError(t)):console.error(t,...e)}}function Mr(...e){let t=e.join(" ");t in wc||(wc[t]=!0,$e(...e))}function Of(e,t,i){return new Promise(function(r,a){function s(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:a();break;case e.TIMEOUT_EXPIRED:setTimeout(s,i);break;default:r()}}setTimeout(s,i)})}var kf={[bl]:bl,[Sl]:Al,[El]:El,[bs]:Tl,[wl]:wl,[Al]:Sl,[Rl]:Rl,[Tl]:bs},na=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let a=0,s=r.length;a<s;a++)r[a].call(this,e);e.target=null}}},ci=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var jn=Math.PI/180,to=180/Math.PI;function Or(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(ci[e&255]+ci[e>>8&255]+ci[e>>16&255]+ci[e>>24&255]+"-"+ci[t&255]+ci[t>>8&255]+"-"+ci[t>>16&15|64]+ci[t>>24&255]+"-"+ci[i&63|128]+ci[i>>8&255]+"-"+ci[i>>16&255]+ci[i>>24&255]+ci[r&255]+ci[r>>8&255]+ci[r>>16&255]+ci[r>>24&255]).toLowerCase()}function dt(e,t,i){return Math.max(t,Math.min(i,e))}function Ff(e,t){return(e%t+t)%t}function Wo(e,t,i){return(1-i)*e+i*t}function lh(e){return Math.pow(2,Math.floor(Math.log2(e)))}function co(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function sd(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let i=co(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(e/i,-1)}function nd(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let i=co(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(e*i)}var ae=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(dt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(dt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*i-s*r+e.x,this.y=a*r+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ii=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,s,n){let o=i[r+0],l=i[r+1],h=i[r+2],c=i[r+3],d=a[s+0],u=a[s+1],p=a[s+2],f=a[s+3];if(c!==f||o!==d||l!==u||h!==p){let y=o*d+l*u+h*p+c*f;y<0&&(d=-d,u=-u,p=-p,f=-f,y=-y);let g=1-n;if(y<.9995){let m=Math.acos(y),x=Math.sin(m);g=Math.sin(g*m)/x,n=Math.sin(n*m)/x,o=o*g+d*n,l=l*g+u*n,h=h*g+p*n,c=c*g+f*n}else{o=o*g+d*n,l=l*g+u*n,h=h*g+p*n,c=c*g+f*n;let m=1/Math.sqrt(o*o+l*l+h*h+c*c);o*=m,l*=m,h*=m,c*=m}}e[t]=o,e[t+1]=l,e[t+2]=h,e[t+3]=c}static multiplyQuaternionsFlat(e,t,i,r,a,s){let n=i[r],o=i[r+1],l=i[r+2],h=i[r+3],c=a[s],d=a[s+1],u=a[s+2],p=a[s+3];return e[t]=n*p+h*c+o*u-l*d,e[t+1]=o*p+h*d+l*c-n*u,e[t+2]=l*p+h*u+n*d-o*c,e[t+3]=h*p-n*c-o*d-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,s=e._order,n=Math.cos,o=Math.sin,l=n(i/2),h=n(r/2),c=n(a/2),d=o(i/2),u=o(r/2),p=o(a/2);switch(s){case"XYZ":this._x=d*h*c+l*u*p,this._y=l*u*c-d*h*p,this._z=l*h*p+d*u*c,this._w=l*h*c-d*u*p;break;case"YXZ":this._x=d*h*c+l*u*p,this._y=l*u*c-d*h*p,this._z=l*h*p-d*u*c,this._w=l*h*c+d*u*p;break;case"ZXY":this._x=d*h*c-l*u*p,this._y=l*u*c+d*h*p,this._z=l*h*p+d*u*c,this._w=l*h*c-d*u*p;break;case"ZYX":this._x=d*h*c-l*u*p,this._y=l*u*c+d*h*p,this._z=l*h*p-d*u*c,this._w=l*h*c+d*u*p;break;case"YZX":this._x=d*h*c+l*u*p,this._y=l*u*c+d*h*p,this._z=l*h*p-d*u*c,this._w=l*h*c-d*u*p;break;case"XZY":this._x=d*h*c-l*u*p,this._y=l*u*c-d*h*p,this._z=l*h*p+d*u*c,this._w=l*h*c+d*u*p;break;default:$e("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],s=t[1],n=t[5],o=t[9],l=t[2],h=t[6],c=t[10],d=i+n+c;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-o)*u,this._y=(a-l)*u,this._z=(s-r)*u}else if(i>n&&i>c){let u=2*Math.sqrt(1+i-n-c);this._w=(h-o)/u,this._x=.25*u,this._y=(r+s)/u,this._z=(a+l)/u}else if(n>c){let u=2*Math.sqrt(1+n-i-c);this._w=(a-l)/u,this._x=(r+s)/u,this._y=.25*u,this._z=(o+h)/u}else{let u=2*Math.sqrt(1+c-i-n);this._w=(s-r)/u,this._x=(a+l)/u,this._y=(o+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,s=e._w,n=t._x,o=t._y,l=t._z,h=t._w;return this._x=i*h+s*n+r*l-a*o,this._y=r*h+s*o+a*n-i*l,this._z=a*h+s*l+i*o-r*n,this._w=s*h-i*n-r*o-a*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,a=e._z,s=e._w,n=this.dot(e);n<0&&(i=-i,r=-r,a=-a,s=-s,n=-n);let o=1-t;if(n<.9995){let l=Math.acos(n),h=Math.sin(l);o=Math.sin(o*l)/h,t=Math.sin(t*l)/h,this._x=this._x*o+i*t,this._y=this._y*o+r*t,this._z=this._z*o+a*t,this._w=this._w*o+s*t,this._onChangeCallback()}else this._x=this._x*o+i*t,this._y=this._y*o+r*t,this._z=this._z*o+a*t,this._w=this._w*o+s*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Sc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Sc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*r,this.y=a[1]*t+a[4]*i+a[7]*r,this.z=a[2]*t+a[5]*i+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=e.elements,s=1/(a[3]*t+a[7]*i+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*r+a[12])*s,this.y=(a[1]*t+a[5]*i+a[9]*r+a[13])*s,this.z=(a[2]*t+a[6]*i+a[10]*r+a[14])*s,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,a=e.x,s=e.y,n=e.z,o=e.w,l=2*(s*r-n*i),h=2*(n*t-a*r),c=2*(a*i-s*t);return this.x=t+o*l+s*c-n*h,this.y=i+o*h+n*l-a*c,this.z=r+o*c+a*h-s*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r,this.y=a[1]*t+a[5]*i+a[9]*r,this.z=a[2]*t+a[6]*i+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(dt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,a=e.z,s=t.x,n=t.y,o=t.z;return this.x=r*o-a*n,this.y=a*s-i*o,this.z=i*n-r*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return jo.copy(this).projectOnVector(e),this.sub(jo)}reflect(e){return this.sub(jo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(dt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},jo=new I,Sc=new ii,rt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,r,a,s,n,o,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,n,o,l)}set(e,t,i,r,a,s,n,o,l){let h=this.elements;return h[0]=e,h[1]=r,h[2]=n,h[3]=t,h[4]=a,h[5]=o,h[6]=i,h[7]=s,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],n=i[3],o=i[6],l=i[1],h=i[4],c=i[7],d=i[2],u=i[5],p=i[8],f=r[0],y=r[3],g=r[6],m=r[1],x=r[4],_=r[7],M=r[2],S=r[5],w=r[8];return a[0]=s*f+n*m+o*M,a[3]=s*y+n*x+o*S,a[6]=s*g+n*_+o*w,a[1]=l*f+h*m+c*M,a[4]=l*y+h*x+c*S,a[7]=l*g+h*_+c*w,a[2]=d*f+u*m+p*M,a[5]=d*y+u*x+p*S,a[8]=d*g+u*_+p*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],n=e[5],o=e[6],l=e[7],h=e[8];return t*s*h-t*n*l-i*a*h+i*n*o+r*a*l-r*s*o}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],n=e[5],o=e[6],l=e[7],h=e[8],c=h*s-n*l,d=n*o-h*a,u=l*a-s*o,p=t*c+i*d+r*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let f=1/p;return e[0]=c*f,e[1]=(r*l-h*i)*f,e[2]=(n*i-r*s)*f,e[3]=d*f,e[4]=(h*t-r*o)*f,e[5]=(r*a-n*t)*f,e[6]=u*f,e[7]=(i*o-l*t)*f,e[8]=(s*t-i*a)*f,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,a,s,n){let o=Math.cos(a),l=Math.sin(a);return this.set(i*o,i*l,-i*(o*s+l*n)+s+e,-r*l,r*o,-r*(-l*s+o*n)+n+t,0,0,1),this}scale(e,t){return Mr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Xo.makeScale(e,t)),this}rotate(e){return Mr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Xo.makeRotation(-e)),this}translate(e,t){return Mr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Xo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Xo=new rt,Ec=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tc=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Bf(){let e={enabled:!0,workingColorSpace:Kn,spaces:{},convert:function(a,s,n){return this.enabled===!1||s===n||!s||!n||(this.spaces[s].transfer===Ct&&(a.r=wr(a.r),a.g=wr(a.g),a.b=wr(a.b)),this.spaces[s].primaries!==this.spaces[n].primaries&&(a.applyMatrix3(this.spaces[s].toXYZ),a.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===Ct&&(a.r=Oa(a.r),a.g=Oa(a.g),a.b=Oa(a.b))),a},workingToColorSpace:function(a,s){return this.convert(a,this.workingColorSpace,s)},colorSpaceToWorking:function(a,s){return this.convert(a,s,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===tr?$n:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,s=this.workingColorSpace){return a.fromArray(this.spaces[s].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,s,n){return a.copy(this.spaces[n].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Kn]:{primaries:t,whitePoint:r,transfer:$n,toXYZ:Ec,fromXYZ:Tc,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Ht},outputColorSpaceConfig:{drawingBufferColorSpace:Ht}},[Ht]:{primaries:t,whitePoint:r,transfer:Ct,toXYZ:Ec,fromXYZ:Tc,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Ht}}}),e}var _t=Bf();function wr(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function Oa(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var pa,Gf=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{pa===void 0&&(pa=Qn("canvas")),pa.width=e.width,pa.height=e.height;let r=pa.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=pa}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Qn("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=wr(a[s]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(wr(t[i]/255)*255):t[i]=wr(t[i]);return{data:t,width:e.width,height:e.height}}else return $e("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Hf=0,_h=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Hf++}),this.uuid=Or(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,n=r.length;s<n;s++)r[s].isDataTexture?a.push(qo(r[s].image)):a.push(qo(r[s]))}else a=qo(r);i.url=a}return t||(e.images[this.uuid]=i),i}};function qo(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?Gf.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:($e("Texture: Unable to serialize Texture."),{})}var Vf=0,Yo=new I,Oi=class Xn extends na{constructor(t=Xn.DEFAULT_IMAGE,i=Xn.DEFAULT_MAPPING,r=_r,a=_r,s=bi,n=ka,o=ir,l=Ii,h=Xn.DEFAULT_ANISOTROPY,c=tr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vf++}),this.uuid=Or(),this.name="",this.source=new _h(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=s,this.minFilter=n,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Yo).x}get height(){return this.source.getSize(Yo).y}get depth(){return this.source.getSize(Yo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let i in t){let r=t[i];if(r===void 0){$e(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}let a=this[i];if(a===void 0){$e(`Texture.setValues(): property '${i}' does not exist.`);continue}a&&r&&a.isVector2&&r.isVector2||a&&r&&a.isVector3&&r.isVector3||a&&r&&a.isMatrix3&&r.isMatrix3?a.copy(r):this[i]=r}}toJSON(t){let i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ho)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ws:t.x=t.x-Math.floor(t.x);break;case _r:t.x=t.x<0?0:1;break;case Cl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ws:t.y=t.y-Math.floor(t.y);break;case _r:t.y=t.y<0?0:1;break;case Cl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Oi.DEFAULT_IMAGE=null;Oi.DEFAULT_MAPPING=ho;Oi.DEFAULT_ANISOTROPY=1;var Pt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r+s[12]*a,this.y=s[1]*t+s[5]*i+s[9]*r+s[13]*a,this.z=s[2]*t+s[6]*i+s[10]*r+s[14]*a,this.w=s[3]*t+s[7]*i+s[11]*r+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=dt(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,r,a,s=e.elements,n=s[0],o=s[4],l=s[8],h=s[1],c=s[5],d=s[9],u=s[2],p=s[6],f=s[10];if(Math.abs(o-h)<.01&&Math.abs(l-u)<.01&&Math.abs(d-p)<.01){if(Math.abs(o+h)<.1&&Math.abs(l+u)<.1&&Math.abs(d+p)<.1&&Math.abs(n+c+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let g=(n+1)/2,m=(c+1)/2,x=(f+1)/2,_=(o+h)/4,M=(l+u)/4,S=(d+p)/4;return g>m&&g>x?g<.01?(i=0,r=.707106781,a=.707106781):(i=Math.sqrt(g),r=_/i,a=M/i):m>x?m<.01?(i=.707106781,r=0,a=.707106781):(r=Math.sqrt(m),i=_/r,a=S/r):x<.01?(i=.707106781,r=.707106781,a=0):(a=Math.sqrt(x),i=M/a,r=S/a),this.set(i,r,a,t),this}let y=Math.sqrt((p-d)*(p-d)+(l-u)*(l-u)+(h-o)*(h-o));return Math.abs(y)<.001&&(y=1),this.x=(p-d)/y,this.y=(l-u)/y,this.z=(h-o)/y,this.w=Math.acos((n+c+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this.w=dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this.w=dt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(dt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Wf=class extends na{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Pt(0,0,e,t),this.scissorTest=!1,this.viewport=new Pt(0,0,e,t),this.textures=[];let r=i.count;for(let a=0;a<r;a++)this.textures[a]=new Oi({width:e,height:t,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:bi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let a=0,s=this.textures.length;a<s;a++){let n=this.textures[a],o=n.images?n.images[0]:n.image;o.width=e,o.height=t,o.depth=i,n.isData3DTexture!==!0&&(n.isArrayTexture=o.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new _h(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},rr=class extends Wf{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},od=class extends Oi{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=_r,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var jf=class extends Oi{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=_r,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var lt=class ld{static{this.prototype.isMatrix4=!0}constructor(t,i,r,a,s,n,o,l,h,c,d,u,p,f,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,r,a,s,n,o,l,h,c,d,u,p,f,y,g)}set(t,i,r,a,s,n,o,l,h,c,d,u,p,f,y,g){let m=this.elements;return m[0]=t,m[4]=i,m[8]=r,m[12]=a,m[1]=s,m[5]=n,m[9]=o,m[13]=l,m[2]=h,m[6]=c,m[10]=d,m[14]=u,m[3]=p,m[7]=f,m[11]=y,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ld().fromArray(this.elements)}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(t){let i=this.elements,r=t.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(t){let i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,r){return this.determinantAffine()===0?(t.set(1,0,0),i.set(0,1,0),r.set(0,0,1),this):(t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(t,i,r){return this.set(t.x,i.x,r.x,0,t.y,i.y,r.y,0,t.z,i.z,r.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let i=this.elements,r=t.elements,a=1/fa.setFromMatrixColumn(t,0).length(),s=1/fa.setFromMatrixColumn(t,1).length(),n=1/fa.setFromMatrixColumn(t,2).length();return i[0]=r[0]*a,i[1]=r[1]*a,i[2]=r[2]*a,i[3]=0,i[4]=r[4]*s,i[5]=r[5]*s,i[6]=r[6]*s,i[7]=0,i[8]=r[8]*n,i[9]=r[9]*n,i[10]=r[10]*n,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){let i=this.elements,r=t.x,a=t.y,s=t.z,n=Math.cos(r),o=Math.sin(r),l=Math.cos(a),h=Math.sin(a),c=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){let u=n*c,p=n*d,f=o*c,y=o*d;i[0]=l*c,i[4]=-l*d,i[8]=h,i[1]=p+f*h,i[5]=u-y*h,i[9]=-o*l,i[2]=y-u*h,i[6]=f+p*h,i[10]=n*l}else if(t.order==="YXZ"){let u=l*c,p=l*d,f=h*c,y=h*d;i[0]=u+y*o,i[4]=f*o-p,i[8]=n*h,i[1]=n*d,i[5]=n*c,i[9]=-o,i[2]=p*o-f,i[6]=y+u*o,i[10]=n*l}else if(t.order==="ZXY"){let u=l*c,p=l*d,f=h*c,y=h*d;i[0]=u-y*o,i[4]=-n*d,i[8]=f+p*o,i[1]=p+f*o,i[5]=n*c,i[9]=y-u*o,i[2]=-n*h,i[6]=o,i[10]=n*l}else if(t.order==="ZYX"){let u=n*c,p=n*d,f=o*c,y=o*d;i[0]=l*c,i[4]=f*h-p,i[8]=u*h+y,i[1]=l*d,i[5]=y*h+u,i[9]=p*h-f,i[2]=-h,i[6]=o*l,i[10]=n*l}else if(t.order==="YZX"){let u=n*l,p=n*h,f=o*l,y=o*h;i[0]=l*c,i[4]=y-u*d,i[8]=f*d+p,i[1]=d,i[5]=n*c,i[9]=-o*c,i[2]=-h*c,i[6]=p*d+f,i[10]=u-y*d}else if(t.order==="XZY"){let u=n*l,p=n*h,f=o*l,y=o*h;i[0]=l*c,i[4]=-d,i[8]=h*c,i[1]=u*d+y,i[5]=n*c,i[9]=p*d-f,i[2]=f*d-p,i[6]=o*c,i[10]=y*d+u}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Xf,t,qf)}lookAt(t,i,r){let a=this.elements;return Ri.subVectors(t,i),Ri.lengthSq()===0&&(Ri.z=1),Ri.normalize(),Ir.crossVectors(r,Ri),Ir.lengthSq()===0&&(Math.abs(r.z)===1?Ri.x+=1e-4:Ri.z+=1e-4,Ri.normalize(),Ir.crossVectors(r,Ri)),Ir.normalize(),Qs.crossVectors(Ri,Ir),a[0]=Ir.x,a[4]=Qs.x,a[8]=Ri.x,a[1]=Ir.y,a[5]=Qs.y,a[9]=Ri.y,a[2]=Ir.z,a[6]=Qs.z,a[10]=Ri.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,a=i.elements,s=this.elements,n=r[0],o=r[4],l=r[8],h=r[12],c=r[1],d=r[5],u=r[9],p=r[13],f=r[2],y=r[6],g=r[10],m=r[14],x=r[3],_=r[7],M=r[11],S=r[15],w=a[0],v=a[4],b=a[8],A=a[12],P=a[1],C=a[5],U=a[9],D=a[13],O=a[2],k=a[6],Z=a[10],H=a[14],q=a[3],z=a[7],X=a[11],ne=a[15];return s[0]=n*w+o*P+l*O+h*q,s[4]=n*v+o*C+l*k+h*z,s[8]=n*b+o*U+l*Z+h*X,s[12]=n*A+o*D+l*H+h*ne,s[1]=c*w+d*P+u*O+p*q,s[5]=c*v+d*C+u*k+p*z,s[9]=c*b+d*U+u*Z+p*X,s[13]=c*A+d*D+u*H+p*ne,s[2]=f*w+y*P+g*O+m*q,s[6]=f*v+y*C+g*k+m*z,s[10]=f*b+y*U+g*Z+m*X,s[14]=f*A+y*D+g*H+m*ne,s[3]=x*w+_*P+M*O+S*q,s[7]=x*v+_*C+M*k+S*z,s[11]=x*b+_*U+M*Z+S*X,s[15]=x*A+_*D+M*H+S*ne,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[4],a=t[8],s=t[12],n=t[1],o=t[5],l=t[9],h=t[13],c=t[2],d=t[6],u=t[10],p=t[14],f=t[3],y=t[7],g=t[11],m=t[15],x=l*p-h*u,_=o*p-h*d,M=o*u-l*d,S=n*p-h*c,w=n*u-l*c,v=n*d-o*c;return i*(y*x-g*_+m*M)-r*(f*x-g*S+m*w)+a*(f*_-y*S+m*v)-s*(f*M-y*w+g*v)}determinantAffine(){let t=this.elements,i=t[0],r=t[4],a=t[8],s=t[1],n=t[5],o=t[9],l=t[2],h=t[6],c=t[10];return i*(n*c-o*h)-r*(s*c-o*l)+a*(s*h-n*l)}transpose(){let t=this.elements,i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,r){let a=this.elements;return t.isVector3?(a[12]=t.x,a[13]=t.y,a[14]=t.z):(a[12]=t,a[13]=i,a[14]=r),this}invert(){let t=this.elements,i=t[0],r=t[1],a=t[2],s=t[3],n=t[4],o=t[5],l=t[6],h=t[7],c=t[8],d=t[9],u=t[10],p=t[11],f=t[12],y=t[13],g=t[14],m=t[15],x=i*o-r*n,_=i*l-a*n,M=i*h-s*n,S=r*l-a*o,w=r*h-s*o,v=a*h-s*l,b=c*y-d*f,A=c*g-u*f,P=c*m-p*f,C=d*g-u*y,U=d*m-p*y,D=u*m-p*g,O=x*D-_*U+M*C+S*P-w*A+v*b;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/O;return t[0]=(o*D-l*U+h*C)*k,t[1]=(a*U-r*D-s*C)*k,t[2]=(y*v-g*w+m*S)*k,t[3]=(u*w-d*v-p*S)*k,t[4]=(l*P-n*D-h*A)*k,t[5]=(i*D-a*P+s*A)*k,t[6]=(g*M-f*v-m*_)*k,t[7]=(c*v-u*M+p*_)*k,t[8]=(n*U-o*P+h*b)*k,t[9]=(r*P-i*U-s*b)*k,t[10]=(f*w-y*M+m*x)*k,t[11]=(d*M-c*w-p*x)*k,t[12]=(o*A-n*C-l*b)*k,t[13]=(i*C-r*A+a*b)*k,t[14]=(y*_-f*S-g*x)*k,t[15]=(c*S-d*_+u*x)*k,this}scale(t){let i=this.elements,r=t.x,a=t.y,s=t.z;return i[0]*=r,i[4]*=a,i[8]*=s,i[1]*=r,i[5]*=a,i[9]*=s,i[2]*=r,i[6]*=a,i[10]*=s,i[3]*=r,i[7]*=a,i[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],a=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,r,a))}makeTranslation(t,i,r){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(t){let i=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){let r=Math.cos(i),a=Math.sin(i),s=1-r,n=t.x,o=t.y,l=t.z,h=s*n,c=s*o;return this.set(h*n+r,h*o-a*l,h*l+a*o,0,h*o+a*l,c*o+r,c*l-a*n,0,h*l-a*o,c*l+a*n,s*l*l+r,0,0,0,0,1),this}makeScale(t,i,r){return this.set(t,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,i,r,a,s,n){return this.set(1,r,s,0,t,1,n,0,i,a,1,0,0,0,0,1),this}compose(t,i,r){let a=this.elements,s=i._x,n=i._y,o=i._z,l=i._w,h=s+s,c=n+n,d=o+o,u=s*h,p=s*c,f=s*d,y=n*c,g=n*d,m=o*d,x=l*h,_=l*c,M=l*d,S=r.x,w=r.y,v=r.z;return a[0]=(1-(y+m))*S,a[1]=(p+M)*S,a[2]=(f-_)*S,a[3]=0,a[4]=(p-M)*w,a[5]=(1-(u+m))*w,a[6]=(g+x)*w,a[7]=0,a[8]=(f+_)*v,a[9]=(g-x)*v,a[10]=(1-(u+y))*v,a[11]=0,a[12]=t.x,a[13]=t.y,a[14]=t.z,a[15]=1,this}decompose(t,i,r){let a=this.elements;t.x=a[12],t.y=a[13],t.z=a[14];let s=this.determinantAffine();if(s===0)return r.set(1,1,1),i.identity(),this;let n=fa.set(a[0],a[1],a[2]).length(),o=fa.set(a[4],a[5],a[6]).length(),l=fa.set(a[8],a[9],a[10]).length();s<0&&(n=-n),Gi.copy(this);let h=1/n,c=1/o,d=1/l;return Gi.elements[0]*=h,Gi.elements[1]*=h,Gi.elements[2]*=h,Gi.elements[4]*=c,Gi.elements[5]*=c,Gi.elements[6]*=c,Gi.elements[8]*=d,Gi.elements[9]*=d,Gi.elements[10]*=d,i.setFromRotationMatrix(Gi),r.x=n,r.y=o,r.z=l,this}makePerspective(t,i,r,a,s,n,o=ji,l=!1){let h=this.elements,c=2*s/(i-t),d=2*s/(r-a),u=(i+t)/(i-t),p=(r+a)/(r-a),f,y;if(l)f=s/(n-s),y=n*s/(n-s);else if(o===ji)f=-(n+s)/(n-s),y=-2*n*s/(n-s);else if(o===Es)f=-n/(n-s),y=-n*s/(n-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=u,h[12]=0,h[1]=0,h[5]=d,h[9]=p,h[13]=0,h[2]=0,h[6]=0,h[10]=f,h[14]=y,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,i,r,a,s,n,o=ji,l=!1){let h=this.elements,c=2/(i-t),d=2/(r-a),u=-(i+t)/(i-t),p=-(r+a)/(r-a),f,y;if(l)f=1/(n-s),y=n/(n-s);else if(o===ji)f=-2/(n-s),y=-(n+s)/(n-s);else if(o===Es)f=-1/(n-s),y=-s/(n-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=0,h[12]=u,h[1]=0,h[5]=d,h[9]=0,h[13]=p,h[2]=0,h[6]=0,h[10]=f,h[14]=y,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let i=this.elements,r=t.elements;for(let a=0;a<16;a++)if(i[a]!==r[a])return!1;return!0}fromArray(t,i=0){for(let r=0;r<16;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t[i+9]=r[9],t[i+10]=r[10],t[i+11]=r[11],t[i+12]=r[12],t[i+13]=r[13],t[i+14]=r[14],t[i+15]=r[15],t}},fa=new I,Gi=new lt,Xf=new I(0,0,0),qf=new I(1,1,1),Ir=new I,Qs=new I,Ri=new I,Ac=new lt,Rc=new ii,Di=class hd{constructor(t=0,i=0,r=0,a=hd.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=r,this._order=a}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,r,a=this._order){return this._x=t,this._y=i,this._z=r,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,r=!0){let a=t.elements,s=a[0],n=a[4],o=a[8],l=a[1],h=a[5],c=a[9],d=a[2],u=a[6],p=a[10];switch(i){case"XYZ":this._y=Math.asin(dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-n,s)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(dt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-n,h)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-dt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-n,h));break;case"YZX":this._z=Math.asin(dt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-dt(n,-1,1)),Math.abs(n)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-c,p),this._y=0);break;default:$e("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,r){return Ac.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ac,i,r)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return Rc.setFromEuler(this),this.setFromQuaternion(Rc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Di.DEFAULT_ORDER="XYZ";var cd=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Yf=0,Cc=new I,ma=new ii,fr=new lt,en=new I,as=new I,Zf=new I,Jf=new ii,Pc=new I(1,0,0),Ic=new I(0,1,0),Lc=new I(0,0,1),Nc={type:"added"},Kf={type:"removed"},ga={type:"childadded",child:null},Zo={type:"childremoved",child:null},Jo=!0,Ko=!0,Bt=class ud extends na{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yf++}),this.uuid=Or(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ud.DEFAULT_UP.clone();let t=new I,i=new Di,r=new ii,a=new I(1,1,1);function s(){r.setFromEuler(i,!1)}function n(){i.setFromQuaternion(r,void 0,!1)}i._onChange(s),r._onChange(n),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new lt},normalMatrix:{value:new rt}}),this.matrix=new lt,this.matrixWorld=new lt,this.matrixAutoUpdate=Jo,this.matrixWorldAutoUpdate=Ko,this.matrixWorldNeedsUpdate=!1,this.layers=new cd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return ma.setFromAxisAngle(t,i),this.quaternion.multiply(ma),this}rotateOnWorldAxis(t,i){return ma.setFromAxisAngle(t,i),this.quaternion.premultiply(ma),this}rotateX(t){return this.rotateOnAxis(Pc,t)}rotateY(t){return this.rotateOnAxis(Ic,t)}rotateZ(t){return this.rotateOnAxis(Lc,t)}translateOnAxis(t,i){return Cc.copy(t).applyQuaternion(this.quaternion),this.position.add(Cc.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(Pc,t)}translateY(t){return this.translateOnAxis(Ic,t)}translateZ(t){return this.translateOnAxis(Lc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(fr.copy(this.matrixWorld).invert())}lookAt(t,i,r){t.isVector3?en.copy(t):en.set(t,i,r);let a=this.parent;this.updateWorldMatrix(!0,!1),as.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fr.lookAt(as,en,this.up):fr.lookAt(en,as,this.up),this.quaternion.setFromRotationMatrix(fr),a&&(fr.extractRotation(a.matrixWorld),ma.setFromRotationMatrix(fr),this.quaternion.premultiply(ma.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(Ke("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Nc),ga.child=t,this.dispatchEvent(ga),ga.child=null):Ke("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(Kf),Zo.child=t,this.dispatchEvent(Zo),Zo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),fr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),fr.multiply(t.parent.matrixWorld)),t.applyMatrix4(fr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Nc),ga.child=t,this.dispatchEvent(ga),ga.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let r=0,a=this.children.length;r<a;r++){let s=this.children[r].getObjectByProperty(t,i);if(s!==void 0)return s}}getObjectsByProperty(t,i,r=[]){this[t]===i&&r.push(this);let a=this.children;for(let s=0,n=a.length;s<n;s++)a[s].getObjectsByProperty(t,i,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(as,t,Zf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(as,Jf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverseVisible(t)}traverseAncestors(t){let i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let i=t.x,r=t.y,a=t.z,s=this.matrix.elements;s[12]+=i-s[0]*i-s[4]*r-s[8]*a,s[13]+=r-s[1]*i-s[5]*r-s[9]*a,s[14]+=a-s[2]*i-s[6]*r-s[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateMatrixWorld(t)}updateWorldMatrix(t,i,r=!1){let a=this.parent;if(t===!0&&a!==null&&a.updateWorldMatrix(!0,!1)===!0&&(r=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),i===!0){let s=this.children;for(let n=0,o=s.length;n<o;n++)s[n].updateWorldMatrix(!1,!0,r)}return r}toJSON(t){let i=t===void 0||typeof t=="string",r={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,a.name=this.name,a.castShadow=this.castShadow,a.receiveShadow=this.receiveShadow,a.visible=this.visible,a.frustumCulled=this.frustumCulled,a.renderOrder=this.renderOrder,a.static=this.static,a.matrixAutoUpdate=this.matrixAutoUpdate,a.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(a.count=this.count),this.isInstancedMesh&&(a.type="InstancedMesh",a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(a.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(o=>({...o})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(t),a.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let d=l[h];s(t.shapes,d)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(s(t.materials,this.material[l]));a.material=o}else a.material=s(t.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];a.animations.push(s(t.animations,l))}}if(i){let o=n(t.geometries),l=n(t.materials),h=n(t.textures),c=n(t.images),d=n(t.shapes),u=n(t.skeletons),p=n(t.animations),f=n(t.nodes);o.length>0&&(r.geometries=o),l.length>0&&(r.materials=l),h.length>0&&(r.textures=h),c.length>0&&(r.images=c),d.length>0&&(r.shapes=d),u.length>0&&(r.skeletons=u),p.length>0&&(r.animations=p),f.length>0&&(r.nodes=f)}return r.object=a,r;function n(o){let l=[];for(let h in o){let c=o[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let r=0;r<t.children.length;r++){let a=t.children[r];this.add(a.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Mr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Jo}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Mr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Jo=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Mr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ko}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Mr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ko=t}};Bt.DEFAULT_UP=new I(0,1,0);var Ce=class extends Bt{constructor(){super(),this.isGroup=!0,this.type="Group"}},$f={type:"move"},$o=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ce,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ce,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ce,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,s=null,n=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){s=!0;for(let f of e.hand.values()){let y=t.getJointPose(f,i),g=this._getHandJoint(l,f);y!==null&&(g.matrix.fromArray(y.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=y.radius),g.visible=y!==null}let h=l.joints["index-finger-tip"],c=l.joints["thumb-tip"],d=h.position.distanceTo(c.position),u=.02,p=.005;l.inputState.pinching&&d>u+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=u-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));n!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(n.matrix.fromArray(r.transform.matrix),n.matrix.decompose(n.position,n.quaternion,n.scale),n.matrixWorldNeedsUpdate=!0,r.linearVelocity?(n.hasLinearVelocity=!0,n.linearVelocity.copy(r.linearVelocity)):n.hasLinearVelocity=!1,r.angularVelocity?(n.hasAngularVelocity=!0,n.angularVelocity.copy(r.angularVelocity)):n.hasAngularVelocity=!1,this.dispatchEvent($f)))}return n!==null&&(n.visible=r!==null),o!==null&&(o.visible=a!==null),l!==null&&(l.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ce;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},dd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hi={h:0,s:0,l:0},Jr={h:0,s:0,l:0};function Qo(e,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?e+(t-e)*6*i:i<1/2?t:i<2/3?e+(t-e)*6*(2/3-i):e}var Qe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ht){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,_t.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=_t.workingColorSpace){return this.r=e,this.g=t,this.b=i,_t.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=_t.workingColorSpace){if(e=Ff(e,1),t=dt(t,0,1),i=dt(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,s=2*i-a;this.r=Qo(s,a,e+1/3),this.g=Qo(s,a,e),this.b=Qo(s,a,e-1/3)}return _t.colorSpaceToWorking(this,r),this}setStyle(e,t=Ht){function i(a){a!==void 0&&parseFloat(a)<1&&$e("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=r[1],n=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(n))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(n))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(n))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:$e("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);$e("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ht){let i=dd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):$e("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=wr(e.r),this.g=wr(e.g),this.b=wr(e.b),this}copyLinearToSRGB(e){return this.r=Oa(e.r),this.g=Oa(e.g),this.b=Oa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ht){return _t.workingToColorSpace(ui.copy(this),e),Math.round(dt(ui.r*255,0,255))*65536+Math.round(dt(ui.g*255,0,255))*256+Math.round(dt(ui.b*255,0,255))}getHexString(e=Ht){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=_t.workingColorSpace){_t.workingToColorSpace(ui.copy(this),t);let i=ui.r,r=ui.g,a=ui.b,s=Math.max(i,r,a),n=Math.min(i,r,a),o,l,h=(n+s)/2;if(n===s)o=0,l=0;else{let c=s-n;switch(l=h<=.5?c/(s+n):c/(2-s-n),s){case i:o=(r-a)/c+(r<a?6:0);break;case r:o=(a-i)/c+2;break;case a:o=(i-r)/c+4;break}o/=6}return e.h=o,e.s=l,e.l=h,e}getRGB(e,t=_t.workingColorSpace){return _t.workingToColorSpace(ui.copy(this),t),e.r=ui.r,e.g=ui.g,e.b=ui.b,e}getStyle(e=Ht){_t.workingToColorSpace(ui.copy(this),e);let t=ui.r,i=ui.g,r=ui.b;return e!==Ht?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Hi),this.setHSL(Hi.h+e,Hi.s+t,Hi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Hi),e.getHSL(Jr),Hi.s===0&&(Hi.h=Jr.h),Jr.s===0&&(Jr.h=Hi.h);let i=Wo(Hi.h,Jr.h,t),r=Wo(Hi.s,Jr.s,t),a=Wo(Hi.l,Jr.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ui=new Qe;Qe.NAMES=dd;var pd=class fd{constructor(t,i=1,r=1e3){this.isFog=!0,this.name="",this.color=new Qe(t),this.near=i,this.far=r}clone(){return new fd(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},md=class extends Bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Di,this.environmentIntensity=1,this.environmentRotation=new Di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Vi=new I,mr=new I,el=new I,gr=new I,ya=new I,va=new I,zc=new I,tl=new I,il=new I,rl=new I,al=new Pt,sl=new Pt,nl=new Pt,io=class La{constructor(t=new I,i=new I,r=new I){this.a=t,this.b=i,this.c=r}static getNormal(t,i,r,a){a.subVectors(r,i),Vi.subVectors(t,i),a.cross(Vi);let s=a.lengthSq();return s>0?a.multiplyScalar(1/Math.sqrt(s)):a.set(0,0,0)}static getBarycoord(t,i,r,a,s){Vi.subVectors(a,i),mr.subVectors(r,i),el.subVectors(t,i);let n=Vi.dot(Vi),o=Vi.dot(mr),l=Vi.dot(el),h=mr.dot(mr),c=mr.dot(el),d=n*h-o*o;if(d===0)return s.set(0,0,0),null;let u=1/d,p=(h*l-o*c)*u,f=(n*c-o*l)*u;return s.set(1-p-f,f,p)}static containsPoint(t,i,r,a){return this.getBarycoord(t,i,r,a,gr)===null?!1:gr.x>=0&&gr.y>=0&&gr.x+gr.y<=1}static getInterpolation(t,i,r,a,s,n,o,l){return this.getBarycoord(t,i,r,a,gr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,gr.x),l.addScaledVector(n,gr.y),l.addScaledVector(o,gr.z),l)}static getInterpolatedAttribute(t,i,r,a,s,n){return al.setScalar(0),sl.setScalar(0),nl.setScalar(0),al.fromBufferAttribute(t,i),sl.fromBufferAttribute(t,r),nl.fromBufferAttribute(t,a),n.setScalar(0),n.addScaledVector(al,s.x),n.addScaledVector(sl,s.y),n.addScaledVector(nl,s.z),n}static isFrontFacing(t,i,r,a){return Vi.subVectors(r,i),mr.subVectors(t,i),Vi.cross(mr).dot(a)<0}set(t,i,r){return this.a.copy(t),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(t,i,r,a){return this.a.copy(t[i]),this.b.copy(t[r]),this.c.copy(t[a]),this}setFromAttributeAndIndices(t,i,r,a){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,a),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Vi.subVectors(this.c,this.b),mr.subVectors(this.a,this.b),Vi.cross(mr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return La.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return La.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,r,a,s){return La.getInterpolation(t,this.a,this.b,this.c,i,r,a,s)}containsPoint(t){return La.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return La.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){let r=this.a,a=this.b,s=this.c,n,o;ya.subVectors(a,r),va.subVectors(s,r),tl.subVectors(t,r);let l=ya.dot(tl),h=va.dot(tl);if(l<=0&&h<=0)return i.copy(r);il.subVectors(t,a);let c=ya.dot(il),d=va.dot(il);if(c>=0&&d<=c)return i.copy(a);let u=l*d-c*h;if(u<=0&&l>=0&&c<=0&&l-c>0)return n=l/(l-c),i.copy(r).addScaledVector(ya,n);rl.subVectors(t,s);let p=ya.dot(rl),f=va.dot(rl);if(f>=0&&p<=f)return i.copy(s);let y=p*h-l*f;if(y<=0&&h>=0&&f<=0)return o=h/(h-f),i.copy(r).addScaledVector(va,o);let g=c*f-p*d;if(g<=0&&d-c>=0&&p-f>=0)return zc.subVectors(s,a),o=(d-c)/(d-c+(p-f)),i.copy(a).addScaledVector(zc,o);let m=1/(g+y+u);return n=y*m,o=u*m,i.copy(r).addScaledVector(ya,n).addScaledVector(va,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Tr=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Wi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Wi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Wi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let s=0,n=a.count;s<n;s++)e.isMesh===!0?e.getVertexPosition(s,Wi):Wi.fromBufferAttribute(a,s),Wi.applyMatrix4(e.matrixWorld),this.expandByPoint(Wi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),tn.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),tn.copy(i.boundingBox)),tn.applyMatrix4(e.matrixWorld),this.union(tn)}let r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Wi),Wi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ss),rn.subVectors(this.max,ss),xa.subVectors(e.a,ss),_a.subVectors(e.b,ss),Ma.subVectors(e.c,ss),!ol(Qf,xa,_a,Ma,rn)))return!1;Lr.subVectors(_a,xa),Nr.subVectors(Ma,_a),Kr.subVectors(xa,Ma);let t=[0,-Lr.z,Lr.y,0,-Nr.z,Nr.y,0,-Kr.z,Kr.y,Lr.z,0,-Lr.x,Nr.z,0,-Nr.x,Kr.z,0,-Kr.x,-Lr.y,Lr.x,0,-Nr.y,Nr.x,0,-Kr.y,Kr.x,0];return ol(t,xa,_a,Ma,rn)?(an.crossVectors(Lr,Nr),t=[an.x,an.y,an.z],ol(t,xa,_a,Ma,rn)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Wi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Wi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(yr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),yr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),yr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),yr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),yr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),yr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),yr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),yr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(yr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},yr=[new I,new I,new I,new I,new I,new I,new I,new I],Wi=new I,tn=new Tr,xa=new I,_a=new I,Ma=new I,Lr=new I,Nr=new I,Kr=new I,ss=new I,rn=new I,an=new I,$r=new I,Qf=[1,0,0,0,1,0,0,0,1];function ol(e,t,i,r,a){for(let s=0,n=e.length-3;s<=n;s+=3){$r.fromArray(e,s);let o=a.x*Math.abs($r.x)+a.y*Math.abs($r.y)+a.z*Math.abs($r.z),l=t.dot($r),h=i.dot($r),c=r.dot($r);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}var Kt=new I,sn=new ae,em=0,Wt=class extends na{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:em++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=rd,this.updateRanges=[],this.gpuType=Li,this.version=0,this._normalizationScale=e!==void 0?co(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix3(e),this.setXY(t,sn.x,sn.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix3(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):sd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):nd(e,this.array)}};var gd=class extends Wt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var yd=class extends Wt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ze=class extends Wt{constructor(e,t,i){super(new Float32Array(e),t,i)}},tm=new Tr,ns=new I,ll=new I,Xi=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):tm.setFromPoints(e).getCenter(i);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ns.subVectors(e,this.center);let t=ns.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(ns,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ll.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ns.copy(e.center).add(ll)),this.expandByPoint(ns.copy(e.center).sub(ll))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},im=0,zi=new lt,hl=new Bt,ba=new I,Ci=new Tr,os=new Tr,Ki=new I,nn=new I,on=new I,At=class vd extends na{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=Or(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Nf(t)?yd:gd)(t,1):this.index=t,this}setIndirect(t,i=0){return this.indirect=t,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,r=0){this.groups.push({start:t,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){let i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);let r=this.attributes.normal;if(r!==void 0){let s=new rt().getNormalMatrix(t);r.applyNormalMatrix(s),r.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(t),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return zi.makeRotationFromQuaternion(t),this.applyMatrix4(zi),this}rotateX(t){return zi.makeRotationX(t),this.applyMatrix4(zi),this}rotateY(t){return zi.makeRotationY(t),this.applyMatrix4(zi),this}rotateZ(t){return zi.makeRotationZ(t),this.applyMatrix4(zi),this}translate(t,i,r){return zi.makeTranslation(t,i,r),this.applyMatrix4(zi),this}scale(t,i,r){return zi.makeScale(t,i,r),this.applyMatrix4(zi),this}lookAt(t){return hl.lookAt(t),hl.updateMatrix(),this.applyMatrix4(hl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ba).negate(),this.translate(ba.x,ba.y,ba.z),this}setFromPoints(t){let i=this.getAttribute("position");if(i===void 0){let r=[];for(let a=0,s=t.length;a<s;a++){let n=t[a];r.push(n.x,n.y,n.z||0)}this.setAttribute("position",new Ze(r,3))}else{let r=Math.min(t.length,i.count);for(let a=0;a<r;a++){let s=t[a];i.setXYZ(a,s.x,s.y,s.z||0)}t.length>i.count&&$e("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Tr);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let r=0,a=i.length;r<a;r++){let s=i[r];Ci.setFromBufferAttribute(s),this.morphTargetsRelative?(nn.addVectors(this.boundingBox.min,Ci.min),on.addVectors(this.boundingBox.max,Ci.max),this.boundingBox.expandByPoint(nn),this.boundingBox.expandByPoint(on)):(this.boundingBox.expandByPoint(Ci.min),this.boundingBox.expandByPoint(Ci.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xi);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let r=this.boundingSphere.center;if(Ci.setFromBufferAttribute(t),i)for(let s=0,n=i.length;s<n;s++){let o=i[s];os.setFromBufferAttribute(o),this.morphTargetsRelative?(nn.addVectors(Ci.min,os.min),on.addVectors(Ci.max,os.max),Ci.expandByPoint(nn),Ci.expandByPoint(on)):(Ci.expandByPoint(os.min),Ci.expandByPoint(os.max))}Ci.getCenter(r);let a=0;for(let s=0,n=t.count;s<n;s++)Ki.fromBufferAttribute(t,s),a=Math.max(a,r.distanceToSquared(Ki));if(i)for(let s=0,n=i.length;s<n;s++){let o=i[s],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)Ki.fromBufferAttribute(o,h),l&&(ba.fromBufferAttribute(t,h),Ki.add(ba)),a=Math.max(a,r.distanceToSquared(Ki))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&Ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){Ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let r=i.position,a=i.normal,s=i.uv,n=this.getAttribute("tangent");(n===void 0||n.count!==r.count)&&(n=new Wt(new Float32Array(4*r.count),4),this.setAttribute("tangent",n));let o=[],l=[],h=new Uint8Array(r.count);for(let A=0;A<r.count;A++)o[A]=new I,l[A]=new I;let c=new I,d=new I,u=new I,p=new ae,f=new ae,y=new ae,g=new I,m=new I;function x(A,P,C){h[A]=h[P]=h[C]=1,c.fromBufferAttribute(r,A),d.fromBufferAttribute(r,P),u.fromBufferAttribute(r,C),p.fromBufferAttribute(s,A),f.fromBufferAttribute(s,P),y.fromBufferAttribute(s,C),d.sub(c),u.sub(c),f.sub(p),y.sub(p);let U=1/(f.x*y.y-y.x*f.y);isFinite(U)&&(g.copy(d).multiplyScalar(y.y).addScaledVector(u,-f.y).multiplyScalar(U),m.copy(u).multiplyScalar(f.x).addScaledVector(d,-y.x).multiplyScalar(U),o[A].add(g),o[P].add(g),o[C].add(g),l[A].add(m),l[P].add(m),l[C].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let A=0,P=_.length;A<P;++A){let C=_[A],U=C.start,D=C.count;for(let O=U,k=Math.min(t.count,U+D);O<k;O+=3)x(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let M=new I,S=new I,w=new I,v=new I;function b(A){w.fromBufferAttribute(a,A),v.copy(w);let P=o[A];M.copy(P),M.sub(w.multiplyScalar(w.dot(P))).normalize(),M.lengthSq()===0&&(Math.abs(v.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(v,M).normalize()),S.crossVectors(v,P);let C=S.dot(l[A])<0?-1:1;n.setXYZW(A,M.x,M.y,M.z,C)}for(let A=0,P=r.count;A<P;++A)h[A]&&b(A);this._transformed=!0}computeVertexNormals(){let t=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0||r.count!==i.count)r=new Wt(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let u=0,p=r.count;u<p;u++)r.setXYZ(u,0,0,0);let a=new I,s=new I,n=new I,o=new I,l=new I,h=new I,c=new I,d=new I;if(t)for(let u=0,p=t.count;u<p;u+=3){let f=t.getX(u+0),y=t.getX(u+1),g=t.getX(u+2);a.fromBufferAttribute(i,f),s.fromBufferAttribute(i,y),n.fromBufferAttribute(i,g),c.subVectors(n,s),d.subVectors(a,s),c.cross(d),o.fromBufferAttribute(r,f),l.fromBufferAttribute(r,y),h.fromBufferAttribute(r,g),o.add(c),l.add(c),h.add(c),r.setXYZ(f,o.x,o.y,o.z),r.setXYZ(y,l.x,l.y,l.z),r.setXYZ(g,h.x,h.y,h.z)}else for(let u=0,p=i.count;u<p;u+=3)a.fromBufferAttribute(i,u+0),s.fromBufferAttribute(i,u+1),n.fromBufferAttribute(i,u+2),c.subVectors(n,s),d.subVectors(a,s),c.cross(d),r.setXYZ(u+0,c.x,c.y,c.z),r.setXYZ(u+1,c.x,c.y,c.z),r.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let i=0,r=t.count;i<r;i++)Ki.fromBufferAttribute(t,i),Ki.normalize(),t.setXYZ(i,Ki.x,Ki.y,Ki.z)}toNonIndexed(){function t(o,l){let h=o.array,c=o.itemSize,d=o.normalized,u=new h.constructor(l.length*c),p=0,f=0;for(let y=0,g=l.length;y<g;y++){o.isInterleavedBufferAttribute?p=l[y]*o.data.stride+o.offset:p=l[y]*c;for(let m=0;m<c;m++)u[f++]=h[p++]}return new Wt(u,c,d)}if(this.index===null)return $e("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let i=new vd,r=this.index.array,a=this.attributes;for(let o in a){let l=a[o],h=t(l,r);i.setAttribute(o,h)}let s=this.morphAttributes;for(let o in s){let l=[],h=s[o];for(let c=0,d=h.length;c<d;c++){let u=h[c],p=t(u,r);l.push(p)}i.morphAttributes[o]=l}i.morphTargetsRelative=this.morphTargetsRelative;let n=this.groups;for(let o=0,l=n.length;o<l;o++){let h=n[o];i.addGroup(h.start,h.count,h.materialIndex)}return i}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});let r=this.attributes;for(let l in r){let h=r[l];t.data.attributes[l]=h.toJSON(t.data)}let a={},s=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let d=0,u=h.length;d<u;d++){let p=h[d];c.push(p.toJSON(t.data))}c.length>0&&(a[l]=c,s=!0)}s&&(t.data.morphAttributes=a,t.data.morphTargetsRelative=this.morphTargetsRelative);let n=this.groups;n.length>0&&(t.data.groups=JSON.parse(JSON.stringify(n)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let i={};this.name=t.name;let r=t.index;r!==null&&this.setIndex(r.clone());let a=t.attributes;for(let h in a){let c=a[h];this.setAttribute(h,c.clone(i))}let s=t.morphAttributes;for(let h in s){let c=[],d=s[h];for(let u=0,p=d.length;u<p;u++)c.push(d[u].clone(i));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let n=t.groups;for(let h=0,c=n.length;h<c;h++){let d=n[h];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},rm=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=rd,this.updateRanges=[],this.version=0,this.uuid=Or()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,a=this.stride;r<a;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Uc(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Uc(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Uc(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=Or()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+":"+e.byteOffset+":"+e.byteLength}var gi=new I,Dc=class xd{constructor(t,i,r,a=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=i,this.offset=r,this.normalized=a,this._normalizationScale=t!==void 0?co(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let i=0,r=this.data.count;i<r;i++)gi.fromBufferAttribute(this,i),gi.applyMatrix4(t),this.setXYZ(i,gi.x,gi.y,gi.z);return this}applyNormalMatrix(t){for(let i=0,r=this.count;i<r;i++)gi.fromBufferAttribute(this,i),gi.applyNormalMatrix(t),this.setXYZ(i,gi.x,gi.y,gi.z);return this}transformDirection(t){for(let i=0,r=this.count;i<r;i++)gi.fromBufferAttribute(this,i),gi.transformDirection(t),this.setXYZ(i,gi.x,gi.y,gi.z);return this}getComponent(t,i){let r=this.array[t*this.data.stride+this.offset+i];return this.normalized&&(r=this._denormalize(r)),r}setComponent(t,i,r){return this.normalized&&(r=this._normalize(r)),this.data.array[t*this.data.stride+this.offset+i]=r,this}setX(t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset]=i,this}setY(t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+1]=i,this}setZ(t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+2]=i,this}setW(t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+3]=i,this}getX(t){let i=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(i=this._denormalize(i)),i}getY(t){let i=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(i=this._denormalize(i)),i}getZ(t){let i=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(i=this._denormalize(i)),i}getW(t){let i=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(i=this._denormalize(i)),i}setXY(t,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=i,this.data.array[t+1]=r,this}setXYZ(t,i,r,a){return t=t*this.data.stride+this.offset,this.normalized&&(i=this._normalize(i),r=this._normalize(r),a=this._normalize(a)),this.data.array[t+0]=i,this.data.array[t+1]=r,this.data.array[t+2]=a,this}setXYZW(t,i,r,a,s){return t=t*this.data.stride+this.offset,this.normalized&&(i=this._normalize(i),r=this._normalize(r),a=this._normalize(a),s=this._normalize(s)),this.data.array[t+0]=i,this.data.array[t+1]=r,this.data.array[t+2]=a,this.data.array[t+3]=s,this}clone(t){if(t===void 0){eo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let i=[];for(let r=0;r<this.count;r++){let a=r*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)i.push(this.data.array[a+s])}return new Wt(new this.array.constructor(i),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new xd(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){eo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let i=[];for(let r=0;r<this.count;r++){let a=r*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)i.push(this.data.array[a+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:i,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let i=this._normalizationScale;return i!==void 0?Math.max(t/i,-1):sd(t,this.data.array)}_normalize(t){let i=this._normalizationScale;return i!==void 0?Math.round(t*i):nd(t,this.data.array)}},cl=new I,am=new I,sm=new rt,Ur=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=cl.subVectors(i,t).cross(am.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(cl),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(s<0||s>1)?null:t.copy(e.start).addScaledVector(r,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||sm.getNormalMatrix(e),r=this.coplanarPoint(cl).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},nm=0,kr=class extends na{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:nm++}),this.uuid=Or(),this.name="",this.type="Material",this.blending=xs,this.side=ia,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fu,this.blendDst=Bu,this.blendEquation=Ia,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qe(0,0,0),this.blendAlpha=0,this.depthFunc=bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Af,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vo,this.stencilZFail=Vo,this.stencilZPass=Vo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){$e(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){$e(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){let s=[];for(let n in a){let o=a[n];delete o.metadata,s.push(o)}return s}if(t){let a=r(e.textures),s=r(e.images);a.length>0&&(i.textures=a),s.length>0&&(i.images=s)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Ur().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ae().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ae().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Mh=class extends kr{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Qe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},wa,ls=new I,Sa=new I,Ea=new I,Ta=new ae,hs=new ae,_d=new lt,ln=new I,cs=new I,hn=new I,Oc=new ae,ul=new ae,kc=new ae,Md=class extends Bt{constructor(e=new Mh){if(super(),this.isSprite=!0,this.type="Sprite",wa===void 0){wa=new At;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new rm(t,5);wa.setIndex([0,1,2,0,2,3]),wa.setAttribute("position",new Dc(i,3,0,!1)),wa.setAttribute("uv",new Dc(i,2,3,!1))}this.geometry=wa,this.material=e,this.center=new ae(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ke('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Sa.setFromMatrixScale(this.matrixWorld),_d.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ea.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Sa.multiplyScalar(-Ea.z);let i=this.material.rotation,r,a;i!==0&&(a=Math.cos(i),r=Math.sin(i));let s=this.center;cn(ln.set(-.5,-.5,0),Ea,s,Sa,r,a),cn(cs.set(.5,-.5,0),Ea,s,Sa,r,a),cn(hn.set(.5,.5,0),Ea,s,Sa,r,a),Oc.set(0,0),ul.set(1,0),kc.set(1,1);let n=e.ray.intersectTriangle(ln,cs,hn,!1,ls);if(n===null&&(cn(cs.set(-.5,.5,0),Ea,s,Sa,r,a),ul.set(0,1),n=e.ray.intersectTriangle(ln,hn,cs,!1,ls),n===null))return;let o=e.ray.origin.distanceTo(ls);o<e.near||o>e.far||t.push({distance:o,point:ls.clone(),uv:io.getInterpolation(ls,ln,cs,hn,Oc,ul,kc,new ae),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function cn(e,t,i,r,a,s){Ta.subVectors(e,i).addScalar(.5).multiply(r),a!==void 0?(hs.x=s*Ta.x-a*Ta.y,hs.y=a*Ta.x+s*Ta.y):hs.copy(Ta),e.copy(t),e.x+=hs.x,e.y+=hs.y,e.applyMatrix4(_d)}var a_=new I,s_=new I;var vr=new I,dl=new I,un=new I,dn=new I,uo=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,vr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=vr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(vr.copy(this.origin).addScaledVector(this.direction,t),vr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){dl.copy(e).add(t).multiplyScalar(.5),un.copy(t).sub(e).normalize(),dn.copy(this.origin).sub(dl);let a=e.distanceTo(t)*.5,s=-this.direction.dot(un),n=dn.dot(this.direction),o=-dn.dot(un),l=dn.lengthSq(),h=Math.abs(1-s*s),c,d,u,p;if(h>0)if(c=s*o-n,d=s*n-o,p=a*h,c>=0)if(d>=-p)if(d<=p){let f=1/h;c*=f,d*=f,u=c*(c+s*d+2*n)+d*(s*c+d+2*o)+l}else d=a,c=Math.max(0,-(s*d+n)),u=-c*c+d*(d+2*o)+l;else d=-a,c=Math.max(0,-(s*d+n)),u=-c*c+d*(d+2*o)+l;else d<=-p?(c=Math.max(0,-(-s*a+n)),d=c>0?-a:Math.min(Math.max(-a,-o),a),u=-c*c+d*(d+2*o)+l):d<=p?(c=0,d=Math.min(Math.max(-a,-o),a),u=d*(d+2*o)+l):(c=Math.max(0,-(s*a+n)),d=c>0?a:Math.min(Math.max(-a,-o),a),u=-c*c+d*(d+2*o)+l);else d=s>0?-a:a,c=Math.max(0,-(s*d+n)),u=-c*c+d*(d+2*o)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,c),r&&r.copy(dl).addScaledVector(un,d),u}intersectSphere(e,t){if(e.radius<0)return null;vr.subVectors(e.center,this.origin);let i=vr.dot(this.direction),r=vr.dot(vr)-i*i,a=e.radius*e.radius;if(r>a)return null;let s=Math.sqrt(a-r),n=i-s,o=i+s;return o<0?null:n<0?this.at(o,t):this.at(n,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,s,n,o,l=1/this.direction.x,h=1/this.direction.y,c=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,r=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,r=(e.min.x-d.x)*l),h>=0?(a=(e.min.y-d.y)*h,s=(e.max.y-d.y)*h):(a=(e.max.y-d.y)*h,s=(e.min.y-d.y)*h),i>s||a>r||((a>i||isNaN(i))&&(i=a),(s<r||isNaN(r))&&(r=s),c>=0?(n=(e.min.z-d.z)*c,o=(e.max.z-d.z)*c):(n=(e.max.z-d.z)*c,o=(e.min.z-d.z)*c),i>o||n>r)||((n>i||i!==i)&&(i=n),(o<r||r!==r)&&(r=o),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,vr)!==null}intersectTriangle(e,t,i,r,a){let s=this.origin,n=this.direction,o=n.x,l=n.y,h=n.z,c=e.x-s.x,d=e.y-s.y,u=e.z-s.z,p=t.x-s.x,f=t.y-s.y,y=t.z-s.z,g=i.x-s.x,m=i.y-s.y,x=i.z-s.z,_=Math.abs(o),M=Math.abs(l),S=Math.abs(h),w,v,b,A,P,C,U,D,O,k,Z,H;if(_>=M&&_>=S?(b=o,C=c,O=p,H=g,o>=0?(w=l,v=h,A=d,P=u,U=f,D=y,k=m,Z=x):(w=h,v=l,A=u,P=d,U=y,D=f,k=x,Z=m)):M>=S?(b=l,C=d,O=f,H=m,l>=0?(w=h,v=o,A=u,P=c,U=y,D=p,k=x,Z=g):(w=o,v=h,A=c,P=u,U=p,D=y,k=g,Z=x)):(b=h,C=u,O=y,H=x,h>=0?(w=o,v=l,A=c,P=d,U=p,D=f,k=g,Z=m):(w=l,v=o,A=d,P=c,U=f,D=p,k=m,Z=g)),b===0)return null;let q=w/b,z=v/b,X=1/b,ne=A-q*C,le=P-z*C,J=U-q*O,$=D-z*O,fe=k-q*H,Ne=Z-z*H,be=fe*$-Ne*J,Q=ne*Ne-le*fe,Fe=J*le-$*ne;if(r){if(be<0||Q<0||Fe<0)return null}else if((be<0||Q<0||Fe<0)&&(be>0||Q>0||Fe>0))return null;let vt=be+Q+Fe;if(vt===0)return null;let De=X*(be*C+Q*O+Fe*H);return(vt>0?De<0:De>0)?null:this.at(De/vt,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$t=class extends kr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.combine=Gu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Fc=new lt,Qr=new uo,pn=new Xi,Bc=new I,fn=new I,mn=new I,gn=new I,Gc=new I,Hc=new I,Vc=new I,yn=new ae,vn=new ae,xn=new ae,pl=new Pt,_n=new Pt,Wc=new I,Mn=new I,pt=class extends Bt{constructor(e=new At,t=new $t){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let s=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let r=this.geometry,a=r.attributes[e],s=r.morphAttributes[e],n=r.morphTargetsRelative;i.fromBufferAttribute(a,t);let o=this.morphTargetInfluences;if(s&&o){_n.setScalar(0);for(let l=0,h=s.length;l<h;l++){let c=o[l];c!==0&&(pl.fromBufferAttribute(s[l],t),n?_n.addScaledVector(pl,c):_n.addScaledVector(pl.sub(i),c))}i.add(_n)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),pn.copy(i.boundingSphere),pn.applyMatrix4(a),Qr.copy(e.ray).recast(e.near),!(pn.containsPoint(Qr.origin)===!1&&(Qr.intersectSphere(pn,Bc)===null||Qr.origin.distanceToSquared(Bc)>(e.far-e.near)**2))&&(Fc.copy(a).invert(),Qr.copy(e.ray).applyMatrix4(Fc),!(i.boundingBox!==null&&Qr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Qr)))}_computeIntersections(e,t,i){let r,a=this.geometry,s=this.material,n=a.index,o=a.attributes.position,l=a.attributes.uv,h=a.attributes.uv1,c=a.attributes.normal,d=a.groups,u=a.drawRange;if(n!==null)if(Array.isArray(s))for(let p=0,f=d.length;p<f;p++){let y=d[p],g=s[y.materialIndex],m=Math.max(y.start,u.start),x=Math.min(n.count,Math.min(y.start+y.count,u.start+u.count));for(let _=m,M=x;_<M;_+=3){let S=n.getX(_),w=n.getX(_+1),v=n.getX(_+2);r=bn(this,g,e,i,l,h,c,S,w,v),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=y.materialIndex,t.push(r))}}else{let p=Math.max(0,u.start),f=Math.min(n.count,u.start+u.count);for(let y=p,g=f;y<g;y+=3){let m=n.getX(y),x=n.getX(y+1),_=n.getX(y+2);r=bn(this,s,e,i,l,h,c,m,x,_),r&&(r.faceIndex=Math.floor(y/3),t.push(r))}}else if(o!==void 0)if(Array.isArray(s))for(let p=0,f=d.length;p<f;p++){let y=d[p],g=s[y.materialIndex],m=Math.max(y.start,u.start),x=Math.min(o.count,Math.min(y.start+y.count,u.start+u.count));for(let _=m,M=x;_<M;_+=3){let S=_,w=_+1,v=_+2;r=bn(this,g,e,i,l,h,c,S,w,v),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=y.materialIndex,t.push(r))}}else{let p=Math.max(0,u.start),f=Math.min(o.count,u.start+u.count);for(let y=p,g=f;y<g;y+=3){let m=y,x=y+1,_=y+2;r=bn(this,s,e,i,l,h,c,m,x,_),r&&(r.faceIndex=Math.floor(y/3),t.push(r))}}}};function om(e,t,i,r,a,s,n,o){let l;if(t.side===di?l=r.intersectTriangle(n,s,a,!0,o):l=r.intersectTriangle(a,s,n,t.side===ia,o),l===null)return null;Mn.copy(o),Mn.applyMatrix4(e.matrixWorld);let h=i.ray.origin.distanceTo(Mn);return h<i.near||h>i.far?null:{distance:h,point:Mn.clone(),object:e}}function bn(e,t,i,r,a,s,n,o,l,h){e.getVertexAttribute("position",o,fn),e.getVertexAttribute("position",l,mn),e.getVertexAttribute("position",h,gn);let c=om(e,t,i,r,fn,mn,gn,Wc);if(c){let d=new I;io.getBarycoord(Wc,fn,mn,gn,d),a&&(e.getVertexAttribute("uv",o,yn),e.getVertexAttribute("uv",l,vn),e.getVertexAttribute("uv",h,xn),c.uv=new ae().addScaledVector(yn,d.x).addScaledVector(vn,d.y).addScaledVector(xn,d.z)),s&&(e.getVertexAttribute("uv1",o,yn),e.getVertexAttribute("uv1",l,vn),e.getVertexAttribute("uv1",h,xn),c.uv1=new ae().addScaledVector(yn,d.x).addScaledVector(vn,d.y).addScaledVector(xn,d.z)),n&&(e.getVertexAttribute("normal",o,Gc),e.getVertexAttribute("normal",l,Hc),e.getVertexAttribute("normal",h,Vc),c.normal=new I().addScaledVector(Gc,d.x).addScaledVector(Hc,d.y).addScaledVector(Vc,d.z),c.normal.dot(r.direction)>0&&c.normal.multiplyScalar(-1));let u={a:o,b:l,c:h,normal:new I,materialIndex:0};io.getNormal(fn,mn,gn,u.normal),c.face=u,c.barycoord=d}return c}var n_=new Pt,o_=new Pt,l_=new Pt,h_=new Pt,c_=new Pt,u_=new I,d_=new Xi,p_=new lt,f_=new uo;var bd=class extends Oi{constructor(e=null,t=1,i=1,r,a,s,n,o,l=Zt,h=Zt,c,d){super(null,s,n,o,l,h,r,a,c,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},m_=new lt,g_=new lt;var jc=class extends Wt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Aa=new lt,Xc=new lt,wn=[],qc=new Tr,lm=new lt,us=new pt,ds=new Xi,Fr=class extends pt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new jc(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,lm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Tr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Aa),qc.copy(e.boundingBox).applyMatrix4(Aa),this.boundingBox.union(qc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Aa),ds.copy(e.boundingSphere).applyMatrix4(Aa),this.boundingSphere.union(ds)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=i.length+1,s=e*a+1;for(let n=0;n<i.length;n++)i[n]=r[s+n]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(us.geometry=this.geometry,us.material=this.material,us.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ds.copy(this.boundingSphere),ds.applyMatrix4(i),e.ray.intersectsSphere(ds)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,Aa),Xc.multiplyMatrices(i,Aa),us.matrixWorld=Xc,us.raycast(e,wn);for(let s=0,n=wn.length;s<n;s++){let o=wn[s];o.instanceId=a,o.object=this,t.push(o)}wn.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new jc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new bd(new Float32Array(r*this.count),r,this.count,gh,Li));let a=this.morphTexture.source.data.data,s=0;for(let l=0;l<i.length;l++)s+=i[l];let n=this.geometry.morphTargetsRelative?1:1-s,o=r*e;return a[o]=n,a.set(i,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ea=new Xi,hm=new ae(.5,.5),Sn=new I,Ga=class{constructor(e=new Ur,t=new Ur,i=new Ur,r=new Ur,a=new Ur,s=new Ur){this.planes=[e,t,i,r,a,s]}set(e,t,i,r,a,s){let n=this.planes;return n[0].copy(e),n[1].copy(t),n[2].copy(i),n[3].copy(r),n[4].copy(a),n[5].copy(s),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ji,i=!1){let r=this.planes,a=e.elements,s=a[0],n=a[1],o=a[2],l=a[3],h=a[4],c=a[5],d=a[6],u=a[7],p=a[8],f=a[9],y=a[10],g=a[11],m=a[12],x=a[13],_=a[14],M=a[15];if(r[0].setComponents(l-s,u-h,g-p,M-m).normalize(),r[1].setComponents(l+s,u+h,g+p,M+m).normalize(),r[2].setComponents(l+n,u+c,g+f,M+x).normalize(),r[3].setComponents(l-n,u-c,g-f,M-x).normalize(),i)r[4].setComponents(o,d,y,_).normalize(),r[5].setComponents(l-o,u-d,g-y,M-_).normalize();else if(r[4].setComponents(l-o,u-d,g-y,M-_).normalize(),t===ji)r[5].setComponents(l+o,u+d,g+y,M+_).normalize();else if(t===Es)r[5].setComponents(o,d,y,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ea.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ea.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ea)}intersectsSprite(e){ea.center.set(0,0,0);let t=hm.distanceTo(e.center);return ea.radius=.7071067811865476+t,ea.applyMatrix4(e.matrixWorld),this.intersectsSphere(ea)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Sn.x=r.normal.x>0?e.max.x:e.min.x,Sn.y=r.normal.y>0?e.max.y:e.min.y,Sn.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Sn)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Yc=new lt,wd=class Sd{constructor(){this.coordinateSystem=ji,this._frustums=[],this._count=0}setFromArrayCamera(t){let i=t.cameras,r=this._frustums;for(let a=0;a<i.length;a++){let s=i[a];Yc.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),r[a]===void 0&&(r[a]=new Ga),r[a].setFromProjectionMatrix(Yc,s.coordinateSystem,s.reversedDepth)}return this._count=i.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsObject(t))return!0;return!1}intersectsSprite(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSphere(t))return!0;return!1}intersectsBox(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsBox(t))return!0;return!1}containsPoint(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let i=this._frustums,r=t._frustums;for(let a=0;a<t._count;a++)i[a]===void 0&&(i[a]=new Ga),i[a].copy(r[a]);return this._count=t._count,this}clone(){return new Sd().copy(this)}};var cm=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,r){let a=this.pool,s=this.list;this.index>=a.length&&a.push({start:-1,count:-1,z:-1,index:-1});let n=a[this.index];s.push(n),this.index++,n.start=e,n.count=t,n.z=i,n.index=r}reset(){this.list.length=0,this.index=0}},y_=new lt,v_=new Qe(1,1,1),x_=new Ga,__=new wd,M_=new Tr,b_=new Xi,w_=new I,S_=new I,E_=new I,T_=new I,A_=new cm,R_=new pt;var bh=class extends kr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ro=new I,ao=new I,Zc=new lt,ps=new uo,En=new Xi,fl=new I,Jc=new I,um=class extends Bt{constructor(e=new At,t=new bh){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,a=t.count;r<a;r++)ro.fromBufferAttribute(t,r-1),ao.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=ro.distanceTo(ao);e.setAttribute("lineDistance",new Ze(i,1))}else $e("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,a=e.params.Line.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),En.copy(i.boundingSphere),En.applyMatrix4(r),En.radius+=a,e.ray.intersectsSphere(En)===!1)return;Zc.copy(r).invert(),ps.copy(e.ray).applyMatrix4(Zc);let n=a/r.getMaxScaleOnAxis(),o=n*n,l=this.isLineSegments?2:1,h=i.index,c=i.attributes.position;if(h!==null){let d=Math.max(0,s.start),u=Math.min(h.count,s.start+s.count);for(let p=d,f=u-1;p<f;p+=l){let y=h.getX(p),g=h.getX(p+1),m=Tn(this,e,ps,o,y,g,p);m&&t.push(m)}if(this.isLineLoop){let p=h.getX(u-1),f=h.getX(d),y=Tn(this,e,ps,o,p,f,u-1);y&&t.push(y)}}else{let d=Math.max(0,s.start),u=Math.min(c.count,s.start+s.count);for(let p=d,f=u-1;p<f;p+=l){let y=Tn(this,e,ps,o,p,p+1,p);y&&t.push(y)}if(this.isLineLoop){let p=Tn(this,e,ps,o,u-1,d,u-1);p&&t.push(p)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let s=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}};function Tn(e,t,i,r,a,s,n){let o=e.geometry.attributes.position;if(ro.fromBufferAttribute(o,a),ao.fromBufferAttribute(o,s),i.distanceSqToSegment(ro,ao,fl,Jc)>r)return;fl.applyMatrix4(e.matrixWorld);let l=t.ray.origin.distanceTo(fl);if(!(l<t.near||l>t.far))return{distance:l,point:Jc.clone().applyMatrix4(e.matrixWorld),index:n,face:null,faceIndex:null,barycoord:null,object:e}}var Kc=new I,$c=new I,Ed=class extends um{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,a=t.count;r<a;r+=2)Kc.fromBufferAttribute(t,r),$c.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Kc.distanceTo($c);e.setAttribute("lineDistance",new Ze(i,1))}else $e("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var dm=class extends kr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Qc=new lt,hh=new uo,An=new Xi,Rn=new I,Td=class extends Bt{constructor(e=new At,t=new dm){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,a=e.params.Points.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),An.copy(i.boundingSphere),An.applyMatrix4(r),An.radius+=a,e.ray.intersectsSphere(An)===!1)return;Qc.copy(r).invert(),hh.copy(e.ray).applyMatrix4(Qc);let n=a/r.getMaxScaleOnAxis(),o=n*n,l=i.index,h=i.attributes.position;if(l!==null){let c=Math.max(0,s.start),d=Math.min(l.count,s.start+s.count);for(let u=c,p=d;u<p;u++){let f=l.getX(u);Rn.fromBufferAttribute(h,f),eu(Rn,f,o,r,e,t,this)}}else{let c=Math.max(0,s.start),d=Math.min(h.count,s.start+s.count);for(let u=c,p=d;u<p;u++)Rn.fromBufferAttribute(h,u),eu(Rn,u,o,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let s=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}};function eu(e,t,i,r,a,s,n){let o=hh.distanceSqToPoint(e);if(o<i){let l=new I;hh.closestPointToPoint(e,l),l.applyMatrix4(r);let h=a.ray.origin.distanceTo(l);if(h<a.near||h>a.far)return;s.push({distance:h,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:n})}}var Ad=class extends Oi{constructor(e=[],t=Dr,i,r,a,s,n,o,l,h){super(e,t,i,r,a,s,n,o,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ar=class extends Oi{constructor(e,t,i,r,a,s,n,o,l){super(e,t,i,r,a,s,n,o,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ha=class extends Oi{constructor(e,t,i=ar,r,a,s,n=Zt,o=Zt,l,h=Sr,c=1){if(h!==Sr&&h!==xr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:c};super(d,r,a,s,n,o,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new _h(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Rd=class extends Ha{constructor(e,t=ar,i=Dr,r,a,s=Zt,n=Zt,o,l=Sr){let h={width:e,height:e,depth:1},c=[h,h,h,h,h,h];super(e,e,t,i,r,a,s,n,o,l),this.image=c,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Cd=class extends Oi{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},oa=class Pd extends At{constructor(t=1,i=1,r=1,a=1,s=1,n=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:r,widthSegments:a,heightSegments:s,depthSegments:n};let o=this;a=Math.floor(a),s=Math.floor(s),n=Math.floor(n);let l=[],h=[],c=[],d=[],u=0,p=0;f("z","y","x",-1,-1,r,i,t,n,s,0),f("z","y","x",1,-1,r,i,-t,n,s,1),f("x","z","y",1,1,t,r,i,a,n,2),f("x","z","y",1,-1,t,r,-i,a,n,3),f("x","y","z",1,-1,t,i,r,a,s,4),f("x","y","z",-1,-1,t,i,-r,a,s,5),this.setIndex(l),this.setAttribute("position",new Ze(h,3)),this.setAttribute("normal",new Ze(c,3)),this.setAttribute("uv",new Ze(d,2));function f(y,g,m,x,_,M,S,w,v,b,A){let P=M/v,C=S/b,U=M/2,D=S/2,O=w/2,k=v+1,Z=b+1,H=0,q=0,z=new I;for(let X=0;X<Z;X++){let ne=X*C-D;for(let le=0;le<k;le++){let J=le*P-U;z[y]=J*x,z[g]=ne*_,z[m]=O,h.push(z.x,z.y,z.z),z[y]=0,z[g]=0,z[m]=w>0?1:-1,c.push(z.x,z.y,z.z),d.push(le/v),d.push(1-X/b),H+=1}}for(let X=0;X<b;X++)for(let ne=0;ne<v;ne++){let le=u+ne+k*X,J=u+ne+k*(X+1),$=u+(ne+1)+k*(X+1),fe=u+(ne+1)+k*X;l.push(le,J,fe),l.push(J,$,fe),q+=6}o.addGroup(p,q,A),p+=q,u+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pd(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},wh=class Id extends At{constructor(t=1,i=1,r=4,a=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:i,capSegments:r,radialSegments:a,heightSegments:s},i=Math.max(0,i),r=Math.max(1,Math.floor(r)),a=Math.max(3,Math.floor(a)),s=Math.max(1,Math.floor(s));let n=[],o=[],l=[],h=[],c=i/2,d=Math.PI/2*t,u=i,p=2*d+u,f=r*2+s,y=a+1,g=new I,m=new I;for(let x=0;x<=f;x++){let _=0,M=0,S=0,w=0;if(x<=r){let A=x/r,P=A*Math.PI/2;M=-c-t*Math.cos(P),S=t*Math.sin(P),w=-t*Math.cos(P),_=A*d}else if(x<=r+s){let A=(x-r)/s;M=-c+A*i,S=t,w=0,_=d+A*u}else{let A=(x-r-s)/r,P=A*Math.PI/2;M=c+t*Math.sin(P),S=t*Math.cos(P),w=t*Math.sin(P),_=d+u+A*d}let v=Math.max(0,Math.min(1,_/p)),b=0;x===0?b=-.5/a:x===f&&(b=.5/a);for(let A=0;A<=a;A++){let P=A/a,C=P*Math.PI*2,U=Math.sin(C),D=Math.cos(C);m.x=-S*D,m.y=M,m.z=S*U,o.push(m.x,m.y,m.z),g.set(-S*D,w,S*U),g.normalize(),l.push(g.x,g.y,g.z),h.push(P+b,v)}if(x>0){let A=(x-1)*y;for(let P=0;P<a;P++){let C=A+P,U=A+P+1,D=x*y+P,O=x*y+P+1;n.push(C,U,D),n.push(U,O,D)}}}this.setIndex(n),this.setAttribute("position",new Ze(o,3)),this.setAttribute("normal",new Ze(l,3)),this.setAttribute("uv",new Ze(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Id(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},pm=class Ld extends At{constructor(t=1,i=32,r=0,a=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:i,thetaStart:r,thetaLength:a},i=Math.max(3,i);let s=[],n=[],o=[],l=[],h=new I,c=new ae;n.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=i;d++,u+=3){let p=r+d/i*a;h.x=t*Math.cos(p),h.y=t*Math.sin(p),n.push(h.x,h.y,h.z),o.push(0,0,1),c.x=(n[u]/t+1)/2,c.y=(n[u+1]/t+1)/2,l.push(c.x,c.y)}for(let d=1;d<=i;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new Ze(n,3)),this.setAttribute("normal",new Ze(o,3)),this.setAttribute("uv",new Ze(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ld(t.radius,t.segments,t.thetaStart,t.thetaLength)}},oi=class Nd extends At{constructor(t=1,i=1,r=1,a=32,s=1,n=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:r,radialSegments:a,heightSegments:s,openEnded:n,thetaStart:o,thetaLength:l};let h=this;a=Math.floor(a),s=Math.floor(s);let c=[],d=[],u=[],p=[],f=0,y=[],g=r/2,m=0;x(),n===!1&&(t>0&&_(!0),i>0&&_(!1)),this.setIndex(c),this.setAttribute("position",new Ze(d,3)),this.setAttribute("normal",new Ze(u,3)),this.setAttribute("uv",new Ze(p,2));function x(){let M=new I,S=new I,w=0,v=(i-t)/r;for(let b=0;b<=s;b++){let A=[],P=b/s,C=P*(i-t)+t;for(let U=0;U<=a;U++){let D=U/a,O=D*l+o,k=Math.sin(O),Z=Math.cos(O);S.x=C*k,S.y=-P*r+g,S.z=C*Z,d.push(S.x,S.y,S.z),M.set(k,v,Z).normalize(),u.push(M.x,M.y,M.z),p.push(D,1-P),A.push(f++)}y.push(A)}for(let b=0;b<a;b++)for(let A=0;A<s;A++){let P=y[A][b],C=y[A+1][b],U=y[A+1][b+1],D=y[A][b+1];(t>0||A!==0)&&(c.push(P,C,D),w+=3),(i>0||A!==s-1)&&(c.push(C,U,D),w+=3)}h.addGroup(m,w,0),m+=w}function _(M){let S=f,w=new ae,v=new I,b=0,A=M===!0?t:i,P=M===!0?1:-1;for(let U=1;U<=a;U++)d.push(0,g*P,0),u.push(0,P,0),p.push(.5,.5),f++;let C=f;for(let U=0;U<=a;U++){let D=U/a*l+o,O=Math.cos(D),k=Math.sin(D);v.x=A*k,v.y=g*P,v.z=A*O,d.push(v.x,v.y,v.z),u.push(0,P,0),w.x=O*.5+.5,w.y=k*.5*P+.5,p.push(w.x,w.y),f++}for(let U=0;U<a;U++){let D=S+U,O=C+U;M===!0?c.push(O,O+1,D):c.push(O+1,O,D),b+=3}h.addGroup(m,b,M===!0?1:2),m+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Nd(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},nr=class zd extends oi{constructor(t=1,i=1,r=32,a=1,s=!1,n=0,o=Math.PI*2){super(0,t,i,r,a,s,n,o),this.type="ConeGeometry",this.parameters={radius:t,height:i,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:n,thetaLength:o}}static fromJSON(t){return new zd(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Cs=class Ud extends At{constructor(t=[],i=[],r=1,a=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:i,radius:r,detail:a};let s=[],n=[];o(a),h(r),c(),this.setAttribute("position",new Ze(s,3)),this.setAttribute("normal",new Ze(s.slice(),3)),this.setAttribute("uv",new Ze(n,2)),a===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let _=new I,M=new I,S=new I;for(let w=0;w<i.length;w+=3)p(i[w+0],_),p(i[w+1],M),p(i[w+2],S),l(_,M,S,x)}function l(x,_,M,S){let w=S+1,v=[];for(let b=0;b<=w;b++){v[b]=[];let A=x.clone().lerp(M,b/w),P=_.clone().lerp(M,b/w),C=w-b;for(let U=0;U<=C;U++)U===0&&b===w?v[b][U]=A:v[b][U]=A.clone().lerp(P,U/C)}for(let b=0;b<w;b++)for(let A=0;A<2*(w-b)-1;A++){let P=Math.floor(A/2);A%2===0?(u(v[b][P+1]),u(v[b+1][P]),u(v[b][P])):(u(v[b][P+1]),u(v[b+1][P+1]),u(v[b+1][P]))}}function h(x){let _=new I;for(let M=0;M<s.length;M+=3)_.x=s[M+0],_.y=s[M+1],_.z=s[M+2],_.normalize().multiplyScalar(x),s[M+0]=_.x,s[M+1]=_.y,s[M+2]=_.z}function c(){let x=new I;for(let _=0;_<s.length;_+=3){x.x=s[_+0],x.y=s[_+1],x.z=s[_+2];let M=g(x)/2/Math.PI+.5,S=m(x)/Math.PI+.5;n.push(M,1-S)}f(),d()}function d(){for(let x=0;x<n.length;x+=6){let _=n[x+0],M=n[x+2],S=n[x+4],w=Math.max(_,M,S),v=Math.min(_,M,S);w>.9&&v<.1&&(_<.2&&(n[x+0]+=1),M<.2&&(n[x+2]+=1),S<.2&&(n[x+4]+=1))}}function u(x){s.push(x.x,x.y,x.z)}function p(x,_){let M=x*3;_.x=t[M+0],_.y=t[M+1],_.z=t[M+2]}function f(){let x=new I,_=new I,M=new I,S=new I,w=new ae,v=new ae,b=new ae;for(let A=0,P=0;A<s.length;A+=9,P+=6){x.set(s[A+0],s[A+1],s[A+2]),_.set(s[A+3],s[A+4],s[A+5]),M.set(s[A+6],s[A+7],s[A+8]),w.set(n[P+0],n[P+1]),v.set(n[P+2],n[P+3]),b.set(n[P+4],n[P+5]),S.copy(x).add(_).add(M).divideScalar(3);let C=g(S);y(w,P+0,x,C),y(v,P+2,_,C),y(b,P+4,M,C)}}function y(x,_,M,S){S<0&&x.x===1&&(n[_]=x.x-1),M.x===0&&M.z===0&&(n[_]=S/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ud(t.vertices,t.indices,t.radius,t.detail)}},Ps=class Dd extends Cs{constructor(t=1,i=0){let r=(1+Math.sqrt(5))/2,a=1/r,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-a,-r,0,-a,r,0,a,-r,0,a,r,-a,-r,0,-a,r,0,a,-r,0,a,r,0,-r,0,-a,r,0,-a,-r,0,a,r,0,a],n=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,n,t,i),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new Dd(t.radius,t.detail)}},Cn=new I,Pn=new I,ml=new I,In=new io,fm=class extends At{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),r=Math.cos(jn*t),a=e.getIndex(),s=e.getAttribute("position"),n=a?a.count:s.count,o=[0,0,0],l=["a","b","c"],h=new Array(3),c=new Map,d=[];for(let u=0;u<n;u+=3){a?(o[0]=a.getX(u),o[1]=a.getX(u+1),o[2]=a.getX(u+2)):(o[0]=u,o[1]=u+1,o[2]=u+2);let{a:p,b:f,c:y}=In;if(p.fromBufferAttribute(s,o[0]),f.fromBufferAttribute(s,o[1]),y.fromBufferAttribute(s,o[2]),In.getNormal(ml),h[0]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,h[1]=`${Math.round(f.x*i)},${Math.round(f.y*i)},${Math.round(f.z*i)}`,h[2]=`${Math.round(y.x*i)},${Math.round(y.y*i)},${Math.round(y.z*i)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let g=0;g<3;g++){let m=(g+1)%3,x=h[g],_=h[m],M=In[l[g]],S=In[l[m]],w=`${x}_${_}`,v=`${_}_${x}`,b=c.get(v);b?(ml.dot(b.normal)<=r&&(d.push(M.x,M.y,M.z),d.push(S.x,S.y,S.z)),c.set(v,null)):c.has(w)||c.set(w,{index0:o[g],index1:o[m],normal:ml.clone()})}}for(let u of c.values())if(u){let{index0:p,index1:f}=u;Cn.fromBufferAttribute(s,p),Pn.fromBufferAttribute(s,f),d.push(Cn.x,Cn.y,Cn.z),d.push(Pn.x,Pn.y,Pn.z)}this.setAttribute("position",new Ze(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},or=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){$e("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),a=0;t.push(0);for(let s=1;s<=e;s++)i=this.getPoint(s/e),a+=i.distanceTo(r),t.push(a),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,a=i.length,s;t?s=t:s=e*i[a-1];let n=0,o=a-1,l;for(;n<=o;)if(r=Math.floor(n+(o-n)/2),l=i[r]-s,l<0)n=r+1;else if(l>0)o=r-1;else{o=r;break}if(r=o,i[r]===s)return r/(a-1);let h=i[r],c=i[r+1]-h,d=(s-h)/c;return(r+d)/(a-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),s=this.getPoint(r),n=t||(a.isVector2?new ae:new I);return n.copy(s).sub(a).normalize(),n}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new I,r=[],a=[],s=[],n=new I,o=new lt;for(let u=0;u<=e;u++){let p=u/e;r[u]=this.getTangentAt(p,new I)}a[0]=new I,s[0]=new I;let l=Number.MAX_VALUE,h=Math.abs(r[0].x),c=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=l&&(l=h,i.set(1,0,0)),c<=l&&(l=c,i.set(0,1,0)),d<=l&&i.set(0,0,1),n.crossVectors(r[0],i).normalize(),a[0].crossVectors(r[0],n),s[0].crossVectors(r[0],a[0]);for(let u=1;u<=e;u++){if(a[u]=a[u-1].clone(),s[u]=s[u-1].clone(),n.crossVectors(r[u-1],r[u]),n.length()>Number.EPSILON){n.normalize();let p=Math.acos(dt(r[u-1].dot(r[u]),-1,1));a[u].applyMatrix4(o.makeRotationAxis(n,p))}s[u].crossVectors(r[u],a[u])}if(t===!0){let u=Math.acos(dt(a[0].dot(a[e]),-1,1));u/=e,r[0].dot(n.crossVectors(a[0],a[e]))>0&&(u=-u);for(let p=1;p<=e;p++)a[p].applyMatrix4(o.makeRotationAxis(r[p],u*p)),s[p].crossVectors(r[p],a[p])}return{tangents:r,normals:a,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Sh=class extends or{constructor(e=0,t=0,i=1,r=1,a=0,s=Math.PI*2,n=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=s,this.aClockwise=n,this.aRotation=o}getPoint(e,t=new ae){let i=t,r=Math.PI*2,a=this.aEndAngle-this.aStartAngle,s=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(s?a=0:a=r),this.aClockwise===!0&&!s&&(a===r?a=-r:a=a-r);let n=this.aStartAngle+e*a,o=this.aX+this.xRadius*Math.cos(n),l=this.aY+this.yRadius*Math.sin(n);if(this.aRotation!==0){let h=Math.cos(this.aRotation),c=Math.sin(this.aRotation),d=o-this.aX,u=l-this.aY;o=d*h-u*c+this.aX,l=d*c+u*h+this.aY}return i.set(o,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},mm=class extends Sh{constructor(e,t,i,r,a,s){super(e,t,i,i,r,a,s),this.isArcCurve=!0,this.type="ArcCurve"}};function Eh(){let e=0,t=0,i=0,r=0;function a(s,n,o,l){e=s,t=o,i=-3*s+3*n-2*o-l,r=2*s-2*n+o+l}return{initCatmullRom:function(s,n,o,l,h){a(n,o,h*(o-s),h*(l-n))},initNonuniformCatmullRom:function(s,n,o,l,h,c,d){let u=(n-s)/h-(o-s)/(h+c)+(o-n)/c,p=(o-n)/c-(l-n)/(c+d)+(l-o)/d;u*=c,p*=c,a(n,o,u,p)},calc:function(s){let n=s*s,o=n*s;return e+t*s+i*n+r*o}}}var tu=new I,iu=new I,gl=new Eh,yl=new Eh,vl=new Eh,gm=class extends or{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new I){let i=t,r=this.points,a=r.length,s=(a-(this.closed?0:1))*e,n=Math.floor(s),o=s-n;this.closed?n+=n>0?0:(Math.floor(Math.abs(n)/a)+1)*a:o===0&&n===a-1&&(n=a-2,o=1);let l,h;this.closed||n>0?l=r[(n-1)%a]:(iu.subVectors(r[0],r[1]).add(r[0]),l=iu);let c=r[n%a],d=r[(n+1)%a];if(this.closed||n+2<a?h=r[(n+2)%a]:(tu.subVectors(r[a-1],r[a-2]).add(r[a-1]),h=tu),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(c),u),f=Math.pow(c.distanceToSquared(d),u),y=Math.pow(d.distanceToSquared(h),u);f<1e-4&&(f=1),p<1e-4&&(p=f),y<1e-4&&(y=f),gl.initNonuniformCatmullRom(l.x,c.x,d.x,h.x,p,f,y),yl.initNonuniformCatmullRom(l.y,c.y,d.y,h.y,p,f,y),vl.initNonuniformCatmullRom(l.z,c.z,d.z,h.z,p,f,y)}else this.curveType==="catmullrom"&&(gl.initCatmullRom(l.x,c.x,d.x,h.x,this.tension),yl.initCatmullRom(l.y,c.y,d.y,h.y,this.tension),vl.initCatmullRom(l.z,c.z,d.z,h.z,this.tension));return i.set(gl.calc(o),yl.calc(o),vl.calc(o)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new I().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ru(e,t,i,r,a){let s=(r-t)*.5,n=(a-i)*.5,o=e*e,l=e*o;return(2*i-2*r+s+n)*l+(-3*i+3*r-2*s-n)*o+s*e+i}function ym(e,t){let i=1-e;return i*i*t}function vm(e,t){return 2*(1-e)*e*t}function xm(e,t){return e*e*t}function _s(e,t,i,r){return ym(e,t)+vm(e,i)+xm(e,r)}function _m(e,t){let i=1-e;return i*i*i*t}function Mm(e,t){let i=1-e;return 3*i*i*e*t}function bm(e,t){return 3*(1-e)*e*e*t}function wm(e,t){return e*e*e*t}function Ms(e,t,i,r,a){return _m(e,t)+Mm(e,i)+bm(e,r)+wm(e,a)}var Od=class extends or{constructor(e=new ae,t=new ae,i=new ae,r=new ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new ae){let i=t,r=this.v0,a=this.v1,s=this.v2,n=this.v3;return i.set(Ms(e,r.x,a.x,s.x,n.x),Ms(e,r.y,a.y,s.y,n.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Sm=class extends or{constructor(e=new I,t=new I,i=new I,r=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new I){let i=t,r=this.v0,a=this.v1,s=this.v2,n=this.v3;return i.set(Ms(e,r.x,a.x,s.x,n.x),Ms(e,r.y,a.y,s.y,n.y),Ms(e,r.z,a.z,s.z,n.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},kd=class extends or{constructor(e=new ae,t=new ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ae){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Em=class extends or{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fd=class extends or{constructor(e=new ae,t=new ae,i=new ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ae){let i=t,r=this.v0,a=this.v1,s=this.v2;return i.set(_s(e,r.x,a.x,s.x),_s(e,r.y,a.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Bd=class extends or{constructor(e=new I,t=new I,i=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new I){let i=t,r=this.v0,a=this.v1,s=this.v2;return i.set(_s(e,r.x,a.x,s.x),_s(e,r.y,a.y,s.y),_s(e,r.z,a.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Gd=class extends or{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ae){let i=t,r=this.points,a=(r.length-1)*e,s=Math.floor(a),n=a-s,o=r[s===0?s:s-1],l=r[s],h=r[s>r.length-2?r.length-1:s+1],c=r[s>r.length-3?r.length-1:s+2];return i.set(ru(n,o.x,l.x,h.x,c.x),ru(n,o.y,l.y,h.y,c.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new ae().fromArray(r))}return this}},so=Object.freeze({__proto__:null,ArcCurve:mm,CatmullRomCurve3:gm,CubicBezierCurve:Od,CubicBezierCurve3:Sm,EllipseCurve:Sh,LineCurve:kd,LineCurve3:Em,QuadraticBezierCurve:Fd,QuadraticBezierCurve3:Bd,SplineCurve:Gd}),Tm=class extends or{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new so[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=i){let s=r[a]-i,n=this.curves[a],o=n.getLength(),l=o===0?0:1-s/o;return n.getPointAt(l,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,a=this.curves;r<a.length;r++){let s=a[r],n=s.isEllipseCurve?e*2:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,o=s.getPoints(n);for(let l=0;l<o.length;l++){let h=o[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new so[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},au=class extends Tm{constructor(e){super(),this.type="Path",this.currentPoint=new ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new kd(this.currentPoint.clone(),new ae(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let a=new Fd(this.currentPoint.clone(),new ae(e,t),new ae(i,r));return this.curves.push(a),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,a,s){let n=new Od(this.currentPoint.clone(),new ae(e,t),new ae(i,r),new ae(a,s));return this.curves.push(n),this.currentPoint.set(a,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Gd(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,a,s){let n=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+n,t+o,i,r,a,s),this}absarc(e,t,i,r,a,s){return this.absellipse(e,t,i,i,r,a,s),this}ellipse(e,t,i,r,a,s,n,o){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,r,a,s,n,o),this}absellipse(e,t,i,r,a,s,n,o){let l=new Sh(e,t,i,r,a,s,n,o);if(this.curves.length>0){let c=l.getPoint(0);c.equals(this.currentPoint)||this.lineTo(c.x,c.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},po=class extends au{constructor(e){super(e),this.uuid=Or(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new au().fromJSON(r))}return this}};function Am(e,t,i=2){let r=t&&t.length,a=r?t[0]*i:e.length,s=Hd(e,0,a,i,!0),n=[];if(!s||s.next===s.prev)return n;let o,l,h;if(r&&(s=Lm(e,t,s,i)),e.length>80*i){o=e[0],l=e[1];let c=o,d=l;for(let u=i;u<a;u+=i){let p=e[u],f=e[u+1];p<o&&(o=p),f<l&&(l=f),p>c&&(c=p),f>d&&(d=f)}h=Math.max(c-o,d-l),h=h!==0?32767/h:0}return Ts(s,n,i,o,l,h,0),n}function Hd(e,t,i,r,a){let s;if(a===Vm(e,t,i,r)>0)for(let n=t;n<i;n+=r)s=su(n/r|0,e[n],e[n+1],s);else for(let n=i-r;n>=t;n-=r)s=su(n/r|0,e[n],e[n+1],s);return s&&Va(s,s.next)&&(Rs(s),s=s.next),s}function sa(e,t){if(!e)return e;t||(t=e);let i=e,r;do if(r=!1,!i.steiner&&(Va(i,i.next)||Vt(i.prev,i,i.next)===0)){if(Rs(i),i=t=i.prev,i===i.next)break;r=!0}else i=i.next;while(r||i!==t);return t}function Ts(e,t,i,r,a,s,n){if(!e)return;!n&&s&&Om(e,r,a,s);let o=e;for(;e.prev!==e.next;){let l=e.prev,h=e.next;if(s?Cm(e,r,a,s):Rm(e)){t.push(l.i,e.i,h.i),Rs(e),e=h.next,o=h.next;continue}if(e=h,e===o){n?n===1?(e=Pm(sa(e),t),Ts(e,t,i,r,a,s,2)):n===2&&Im(e,t,i,r,a,s):Ts(sa(e),t,i,r,a,s,1);break}}}function Rm(e){let t=e.prev,i=e,r=e.next;if(Vt(t,i,r)>=0)return!1;let a=t.x,s=i.x,n=r.x,o=t.y,l=i.y,h=r.y,c=Math.min(a,s,n),d=Math.min(o,l,h),u=Math.max(a,s,n),p=Math.max(o,l,h),f=r.next;for(;f!==t;){if(f.x>=c&&f.x<=u&&f.y>=d&&f.y<=p&&ys(a,o,s,l,n,h,f.x,f.y)&&Vt(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function Cm(e,t,i,r){let a=e.prev,s=e,n=e.next;if(Vt(a,s,n)>=0)return!1;let o=a.x,l=s.x,h=n.x,c=a.y,d=s.y,u=n.y,p=Math.min(o,l,h),f=Math.min(c,d,u),y=Math.max(o,l,h),g=Math.max(c,d,u),m=ch(p,f,t,i,r),x=ch(y,g,t,i,r),_=e.prevZ,M=e.nextZ;for(;_&&_.z>=m&&M&&M.z<=x;){if(_.x>=p&&_.x<=y&&_.y>=f&&_.y<=g&&_!==a&&_!==n&&ys(o,c,l,d,h,u,_.x,_.y)&&Vt(_.prev,_,_.next)>=0||(_=_.prevZ,M.x>=p&&M.x<=y&&M.y>=f&&M.y<=g&&M!==a&&M!==n&&ys(o,c,l,d,h,u,M.x,M.y)&&Vt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;_&&_.z>=m;){if(_.x>=p&&_.x<=y&&_.y>=f&&_.y<=g&&_!==a&&_!==n&&ys(o,c,l,d,h,u,_.x,_.y)&&Vt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;M&&M.z<=x;){if(M.x>=p&&M.x<=y&&M.y>=f&&M.y<=g&&M!==a&&M!==n&&ys(o,c,l,d,h,u,M.x,M.y)&&Vt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Pm(e,t){let i=e;do{let r=i.prev,a=i.next.next;!Va(r,a)&&Wd(r,i,i.next,a)&&As(r,a)&&As(a,r)&&(t.push(r.i,i.i,a.i),Rs(i),Rs(i.next),i=e=a),i=i.next}while(i!==e);return sa(i)}function Im(e,t,i,r,a,s){let n=e;do{let o=n.next.next;for(;o!==n.prev;){if(n.i!==o.i&&Bm(n,o)){let l=jd(n,o);n=sa(n,n.next),l=sa(l,l.next),Ts(n,t,i,r,a,s,0),Ts(l,t,i,r,a,s,0);return}o=o.next}n=n.next}while(n!==e)}function Lm(e,t,i,r){let a=[];for(let s=0,n=t.length;s<n;s++){let o=t[s]*r,l=s<n-1?t[s+1]*r:e.length,h=Hd(e,o,l,r,!1);h===h.next&&(h.steiner=!0),a.push(Fm(h))}a.sort(Nm);for(let s=0;s<a.length;s++)i=zm(a[s],i);return i}function Nm(e,t){let i=e.x-t.x;if(i===0&&(i=e.y-t.y,i===0)){let r=(e.next.y-e.y)/(e.next.x-e.x),a=(t.next.y-t.y)/(t.next.x-t.x);i=r-a}return i}function zm(e,t){let i=Um(e,t);if(!i)return t;let r=jd(i,e);return sa(r,r.next),sa(i,i.next)}function Um(e,t){let i=t,r=e.x,a=e.y,s=-1/0,n;if(Va(e,i))return i;do{if(Va(e,i.next))return i.next;if(a<=i.y&&a>=i.next.y&&i.next.y!==i.y){let d=i.x+(a-i.y)*(i.next.x-i.x)/(i.next.y-i.y);if(d<=r&&d>s&&(s=d,n=i.x<i.next.x?i:i.next,d===r))return n}i=i.next}while(i!==t);if(!n)return null;let o=n,l=n.x,h=n.y,c=1/0;i=n;do{if(r>=i.x&&i.x>=l&&r!==i.x&&Vd(a<h?r:s,a,l,h,a<h?s:r,a,i.x,i.y)){let d=Math.abs(a-i.y)/(r-i.x);As(i,e)&&(d<c||d===c&&(i.x>n.x||i.x===n.x&&Dm(n,i)))&&(n=i,c=d)}i=i.next}while(i!==o);return n}function Dm(e,t){return Vt(e.prev,e,t.prev)<0&&Vt(t.next,e,e.next)<0}function Om(e,t,i,r){let a=e;do a.z===0&&(a.z=ch(a.x,a.y,t,i,r)),a.prevZ=a.prev,a.nextZ=a.next,a=a.next;while(a!==e);a.prevZ.nextZ=null,a.prevZ=null,km(a)}function km(e){let t,i=1;do{let r=e,a;e=null;let s=null;for(t=0;r;){t++;let n=r,o=0;for(let h=0;h<i&&(o++,n=n.nextZ,!!n);h++);let l=i;for(;o>0||l>0&&n;)o!==0&&(l===0||!n||r.z<=n.z)?(a=r,r=r.nextZ,o--):(a=n,n=n.nextZ,l--),s?s.nextZ=a:e=a,a.prevZ=s,s=a;r=n}s.nextZ=null,i*=2}while(t>1);return e}function ch(e,t,i,r,a){return e=(e-i)*a|0,t=(t-r)*a|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function Fm(e){let t=e,i=e;do(t.x<i.x||t.x===i.x&&t.y<i.y)&&(i=t),t=t.next;while(t!==e);return i}function Vd(e,t,i,r,a,s,n,o){return(a-n)*(t-o)>=(e-n)*(s-o)&&(e-n)*(r-o)>=(i-n)*(t-o)&&(i-n)*(s-o)>=(a-n)*(r-o)}function ys(e,t,i,r,a,s,n,o){return!(e===n&&t===o)&&Vd(e,t,i,r,a,s,n,o)}function Bm(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Gm(e,t)&&(As(e,t)&&As(t,e)&&Hm(e,t)&&(Vt(e.prev,e,t.prev)||Vt(e,t.prev,t))||Va(e,t)&&Vt(e.prev,e,e.next)>0&&Vt(t.prev,t,t.next)>0)}function Vt(e,t,i){return(t.y-e.y)*(i.x-t.x)-(t.x-e.x)*(i.y-t.y)}function Va(e,t){return e.x===t.x&&e.y===t.y}function Wd(e,t,i,r){let a=Nn(Vt(e,t,i)),s=Nn(Vt(e,t,r)),n=Nn(Vt(i,r,e)),o=Nn(Vt(i,r,t));return!!(a!==s&&n!==o||a===0&&Ln(e,i,t)||s===0&&Ln(e,r,t)||n===0&&Ln(i,e,r)||o===0&&Ln(i,t,r))}function Ln(e,t,i){return t.x<=Math.max(e.x,i.x)&&t.x>=Math.min(e.x,i.x)&&t.y<=Math.max(e.y,i.y)&&t.y>=Math.min(e.y,i.y)}function Nn(e){return e>0?1:e<0?-1:0}function Gm(e,t){let i=e;do{if(i.i!==e.i&&i.next.i!==e.i&&i.i!==t.i&&i.next.i!==t.i&&Wd(i,i.next,e,t))return!0;i=i.next}while(i!==e);return!1}function As(e,t){return Vt(e.prev,e,e.next)<0?Vt(e,t,e.next)>=0&&Vt(e,e.prev,t)>=0:Vt(e,t,e.prev)<0||Vt(e,e.next,t)<0}function Hm(e,t){let i=e,r=!1,a=(e.x+t.x)/2,s=(e.y+t.y)/2;do i.y>s!=i.next.y>s&&i.next.y!==i.y&&a<(i.next.x-i.x)*(s-i.y)/(i.next.y-i.y)+i.x&&(r=!r),i=i.next;while(i!==e);return r}function jd(e,t){let i=uh(e.i,e.x,e.y),r=uh(t.i,t.x,t.y),a=e.next,s=t.prev;return e.next=t,t.prev=e,i.next=a,a.prev=i,r.next=i,i.prev=r,s.next=r,r.prev=s,r}function su(e,t,i,r){let a=uh(e,t,i);return r?(a.next=r.next,a.prev=r,r.next.prev=a,r.next=a):(a.prev=a,a.next=a),a}function Rs(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function uh(e,t,i){return{i:e,x:t,y:i,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Vm(e,t,i,r){let a=0;for(let s=t,n=i-r;s<i;s+=r)a+=(e[n]-e[s])*(e[s+1]+e[n+1]),n=s;return a}var Wm=class{static triangulate(e,t,i=2){return Am(e,t,i)}},ta=class Xd{static area(t){let i=t.length,r=0;for(let a=i-1,s=0;s<i;a=s++)r+=t[a].x*t[s].y-t[s].x*t[a].y;return r*.5}static isClockWise(t){return Xd.area(t)<0}static triangulateShape(t,i){let r=[],a=[],s=[];nu(t),ou(r,t);let n=t.length;i.forEach(nu);for(let l=0;l<i.length;l++)a.push(n),n+=i[l].length,ou(r,i[l]);let o=Wm.triangulate(r,a);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function nu(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function ou(e,t){for(let i=0;i<t.length;i++)e.push(t[i].x),e.push(t[i].y)}var Th=class qd extends At{constructor(t=new po([new ae(.5,.5),new ae(-.5,.5),new ae(-.5,-.5),new ae(.5,-.5)]),i={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:i},t=Array.isArray(t)?t:[t];let r=this,a=[],s=[];for(let o=0,l=t.length;o<l;o++){let h=t[o];n(h)}this.setAttribute("position",new Ze(a,3)),this.setAttribute("uv",new Ze(s,2)),this.computeVertexNormals();function n(o){let l=[],h=i.curveSegments!==void 0?i.curveSegments:12,c=i.steps!==void 0?i.steps:1,d=i.depth!==void 0?i.depth:1,u=i.bevelEnabled!==void 0?i.bevelEnabled:!0,p=i.bevelThickness!==void 0?i.bevelThickness:.2,f=i.bevelSize!==void 0?i.bevelSize:p-.1,y=i.bevelOffset!==void 0?i.bevelOffset:0,g=i.bevelSegments!==void 0?i.bevelSegments:3,m=i.extrudePath,x=i.UVGenerator!==void 0?i.UVGenerator:jm,_,M=!1,S,w,v,b;if(m){_=m.getSpacedPoints(c),M=!0,u=!1;let he=m.isCatmullRomCurve3?m.closed:!1;S=m.computeFrenetFrames(c,he),w=new I,v=new I,b=new I}u||(g=0,p=0,f=0,y=0);let A=o.extractPoints(h),P=A.shape,C=A.holes;!ta.isClockWise(P)&&(P=P.reverse());for(let he=0,pe=C.length;he<pe;he++){let ce=C[he];ta.isClockWise(ce)&&(C[he]=ce.reverse())}function U(he){let pe=10000000000000001e-36,ce=he[0];for(let Re=1;Re<=he.length;Re++){let ze=Re%he.length,Be=he[ze],We=Be.x-ce.x,ft=Be.y-ce.y,mt=We*We+ft*ft,Et=Math.max(Math.abs(Be.x),Math.abs(Be.y),Math.abs(ce.x),Math.abs(ce.y)),B=pe*Et*Et;if(mt<=B){he.splice(ze,1),Re--;continue}ce=Be}}U(P),C.forEach(U);let D=C.length,O=P;for(let he=0;he<D;he++){let pe=C[he];P=P.concat(pe)}function k(he,pe,ce){return pe||Ke("ExtrudeGeometry: vec does not exist"),he.clone().addScaledVector(pe,ce)}let Z=P.length;function H(he,pe,ce){let Re,ze,Be,We=he.x-pe.x,ft=he.y-pe.y,mt=ce.x-he.x,Et=ce.y-he.y,B=We*We+ft*ft,ni=We*Et-ft*mt;if(Math.abs(ni)>Number.EPSILON){let nt=Math.sqrt(B),Jt=Math.sqrt(mt*mt+Et*Et),me=pe.x-ft/nt,Rt=pe.y+We/nt,Je=ce.x-Et/Jt,tt=ce.y+mt/Jt,Qt=((Je-me)*Et-(tt-Rt)*mt)/(We*Et-ft*mt);Re=me+We*Qt-he.x,ze=Rt+ft*Qt-he.y;let R=Re*Re+ze*ze;if(R<=2)return new ae(Re,ze);Be=Math.sqrt(R/2)}else{let nt=!1;We>Number.EPSILON?mt>Number.EPSILON&&(nt=!0):We<-Number.EPSILON?mt<-Number.EPSILON&&(nt=!0):Math.sign(ft)===Math.sign(Et)&&(nt=!0),nt?(Re=-ft,ze=We,Be=Math.sqrt(B)):(Re=We,ze=ft,Be=Math.sqrt(B/2))}return new ae(Re/Be,ze/Be)}let q=[];for(let he=0,pe=O.length,ce=pe-1,Re=he+1;he<pe;he++,ce++,Re++)ce===pe&&(ce=0),Re===pe&&(Re=0),q[he]=H(O[he],O[ce],O[Re]);let z=[],X,ne=q.concat();for(let he=0,pe=D;he<pe;he++){let ce=C[he];X=[];for(let Re=0,ze=ce.length,Be=ze-1,We=Re+1;Re<ze;Re++,Be++,We++)Be===ze&&(Be=0),We===ze&&(We=0),X[Re]=H(ce[Re],ce[Be],ce[We]);z.push(X),ne=ne.concat(X)}let le;if(g===0)le=ta.triangulateShape(O,C);else{let he=[],pe=[];for(let ce=0;ce<g;ce++){let Re=ce/g,ze=p*Math.cos(Re*Math.PI/2),Be=f*Math.sin(Re*Math.PI/2)+y;for(let We=0,ft=O.length;We<ft;We++){let mt=k(O[We],q[We],Be);Q(mt.x,mt.y,-ze),Re===0&&he.push(mt)}for(let We=0,ft=D;We<ft;We++){let mt=C[We];X=z[We];let Et=[];for(let B=0,ni=mt.length;B<ni;B++){let nt=k(mt[B],X[B],Be);Q(nt.x,nt.y,-ze),Re===0&&Et.push(nt)}Re===0&&pe.push(Et)}}le=ta.triangulateShape(he,pe)}let J=le.length,$=f+y;for(let he=0;he<Z;he++){let pe=u?k(P[he],ne[he],$):P[he];M?(v.copy(S.normals[0]).multiplyScalar(pe.x),w.copy(S.binormals[0]).multiplyScalar(pe.y),b.copy(_[0]).add(v).add(w),Q(b.x,b.y,b.z)):Q(pe.x,pe.y,0)}for(let he=1;he<=c;he++)for(let pe=0;pe<Z;pe++){let ce=u?k(P[pe],ne[pe],$):P[pe];M?(v.copy(S.normals[he]).multiplyScalar(ce.x),w.copy(S.binormals[he]).multiplyScalar(ce.y),b.copy(_[he]).add(v).add(w),Q(b.x,b.y,b.z)):Q(ce.x,ce.y,d/c*he)}for(let he=g-1;he>=0;he--){let pe=he/g,ce=p*Math.cos(pe*Math.PI/2),Re=f*Math.sin(pe*Math.PI/2)+y;for(let ze=0,Be=O.length;ze<Be;ze++){let We=k(O[ze],q[ze],Re);Q(We.x,We.y,d+ce)}for(let ze=0,Be=C.length;ze<Be;ze++){let We=C[ze];X=z[ze];for(let ft=0,mt=We.length;ft<mt;ft++){let Et=k(We[ft],X[ft],Re);M?Q(Et.x,Et.y+_[c-1].y,_[c-1].x+ce):Q(Et.x,Et.y,d+ce)}}}fe(),Ne();function fe(){let he=a.length/3;if(u){let pe=0,ce=Z*pe;for(let Re=0;Re<J;Re++){let ze=le[Re];Fe(ze[2]+ce,ze[1]+ce,ze[0]+ce)}pe=c+g*2,ce=Z*pe;for(let Re=0;Re<J;Re++){let ze=le[Re];Fe(ze[0]+ce,ze[1]+ce,ze[2]+ce)}}else{for(let pe=0;pe<J;pe++){let ce=le[pe];Fe(ce[2],ce[1],ce[0])}for(let pe=0;pe<J;pe++){let ce=le[pe];Fe(ce[0]+Z*c,ce[1]+Z*c,ce[2]+Z*c)}}r.addGroup(he,a.length/3-he,0)}function Ne(){let he=a.length/3,pe=0;be(O,pe),pe+=O.length;for(let ce=0,Re=C.length;ce<Re;ce++){let ze=C[ce];be(ze,pe),pe+=ze.length}r.addGroup(he,a.length/3-he,1)}function be(he,pe){let ce=he.length;for(;--ce>=0;){let Re=ce,ze=ce-1;ze<0&&(ze=he.length-1);for(let Be=0,We=c+g*2;Be<We;Be++){let ft=Z*Be,mt=Z*(Be+1),Et=pe+Re+ft,B=pe+ze+ft,ni=pe+ze+mt,nt=pe+Re+mt;vt(Et,B,ni,nt)}}}function Q(he,pe,ce){l.push(he),l.push(pe),l.push(ce)}function Fe(he,pe,ce){De(he),De(pe),De(ce);let Re=a.length/3,ze=x.generateTopUV(r,a,Re-3,Re-2,Re-1);Nt(ze[0]),Nt(ze[1]),Nt(ze[2])}function vt(he,pe,ce,Re){De(he),De(pe),De(Re),De(pe),De(ce),De(Re);let ze=a.length/3,Be=x.generateSideWallUV(r,a,ze-6,ze-3,ze-2,ze-1);Nt(Be[0]),Nt(Be[1]),Nt(Be[3]),Nt(Be[1]),Nt(Be[2]),Nt(Be[3])}function De(he){a.push(l[he*3+0]),a.push(l[he*3+1]),a.push(l[he*3+2])}function Nt(he){s.push(he.x),s.push(he.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),i=this.parameters.shapes,r=this.parameters.options;return Xm(i,r,t)}static fromJSON(t,i){let r=[];for(let s=0,n=t.shapes.length;s<n;s++){let o=i[t.shapes[s]];r.push(o)}let a=t.options.extrudePath;return a!==void 0&&(t.options.extrudePath=new so[a.type]().fromJSON(a)),new qd(r,t.options)}},jm={generateTopUV:function(e,t,i,r,a){let s=t[i*3],n=t[i*3+1],o=t[r*3],l=t[r*3+1],h=t[a*3],c=t[a*3+1];return[new ae(s,n),new ae(o,l),new ae(h,c)]},generateSideWallUV:function(e,t,i,r,a,s){let n=t[i*3],o=t[i*3+1],l=t[i*3+2],h=t[r*3],c=t[r*3+1],d=t[r*3+2],u=t[a*3],p=t[a*3+1],f=t[a*3+2],y=t[s*3],g=t[s*3+1],m=t[s*3+2];return Math.abs(o-c)<Math.abs(n-h)?[new ae(n,1-l),new ae(h,1-d),new ae(u,1-f),new ae(y,1-m)]:[new ae(o,1-l),new ae(c,1-d),new ae(p,1-f),new ae(g,1-m)]}};function Xm(e,t,i){if(i.shapes=[],Array.isArray(e))for(let r=0,a=e.length;r<a;r++){let s=e[r];i.shapes.push(s.uuid)}else i.shapes.push(e.uuid);return i.options=Object.assign({},t),t.extrudePath!==void 0&&(i.options.extrudePath=t.extrudePath.toJSON()),i}var Ah=class Yd extends Cs{constructor(t=1,i=0){let r=(1+Math.sqrt(5))/2,a=[-1,r,0,1,r,0,-1,-r,0,1,-r,0,0,-1,r,0,1,r,0,-1,-r,0,1,-r,r,0,-1,r,0,1,-r,0,-1,-r,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(a,s,t,i),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new Yd(t.radius,t.detail)}},Is=class Zd extends At{constructor(t=[new ae(0,-.5),new ae(.5,0),new ae(0,.5)],i=12,r=0,a=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:i,phiStart:r,phiLength:a},i=Math.floor(i),a=dt(a,0,Math.PI*2);let s=[],n=[],o=[],l=[],h=[],c=1/i,d=new I,u=new ae,p=new I,f=new I,y=new I,g=0,m=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:g=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,p.x=m*1,p.y=-g,p.z=m*0,y.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:g=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,p.x=m*1,p.y=-g,p.z=m*0,f.copy(p),p.x+=y.x,p.y+=y.y,p.z+=y.z,p.normalize(),l.push(p.x,p.y,p.z),y.copy(f)}for(let x=0;x<=i;x++){let _=r+x*c*a,M=Math.sin(_),S=Math.cos(_);for(let w=0;w<=t.length-1;w++){d.x=t[w].x*M,d.y=t[w].y,d.z=t[w].x*S,n.push(d.x,d.y,d.z),u.x=x/i,u.y=w/(t.length-1),o.push(u.x,u.y);let v=l[3*w+0]*M,b=l[3*w+1],A=l[3*w+0]*S;h.push(v,b,A)}}for(let x=0;x<i;x++)for(let _=0;_<t.length-1;_++){let M=_+x*t.length,S=M,w=M+t.length,v=M+t.length+1,b=M+1;s.push(S,w,b),s.push(v,b,w)}this.setIndex(s),this.setAttribute("position",new Ze(n,3)),this.setAttribute("uv",new Ze(o,2)),this.setAttribute("normal",new Ze(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zd(t.points,t.segments,t.phiStart,t.phiLength)}},qm=class Jd extends Cs{constructor(t=1,i=0){let r=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],a=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(r,a,t,i),this.type="OctahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new Jd(t.radius,t.detail)}},vi=class Kd extends At{constructor(t=1,i=1,r=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:r,heightSegments:a};let s=t/2,n=i/2,o=Math.floor(r),l=Math.floor(a),h=o+1,c=l+1,d=t/o,u=i/l,p=[],f=[],y=[],g=[];for(let m=0;m<c;m++){let x=m*u-n;for(let _=0;_<h;_++){let M=_*d-s;f.push(M,-x,0),y.push(0,0,1),g.push(_/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let x=0;x<o;x++){let _=x+h*m,M=x+h*(m+1),S=x+1+h*(m+1),w=x+1+h*m;p.push(_,M,w),p.push(M,S,w)}this.setIndex(p),this.setAttribute("position",new Ze(f,3)),this.setAttribute("normal",new Ze(y,3)),this.setAttribute("uv",new Ze(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Kd(t.width,t.height,t.widthSegments,t.heightSegments)}},Ls=class $d extends At{constructor(t=.5,i=1,r=32,a=1,s=0,n=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:i,thetaSegments:r,phiSegments:a,thetaStart:s,thetaLength:n},r=Math.max(3,r),a=Math.max(1,a);let o=[],l=[],h=[],c=[],d=t,u=(i-t)/a,p=new I,f=new ae;for(let y=0;y<=a;y++){for(let g=0;g<=r;g++){let m=s+g/r*n;p.x=d*Math.cos(m),p.y=d*Math.sin(m),l.push(p.x,p.y,p.z),h.push(0,0,1),f.x=(p.x/i+1)/2,f.y=(p.y/i+1)/2,c.push(f.x,f.y)}d+=u}for(let y=0;y<a;y++){let g=y*(r+1);for(let m=0;m<r;m++){let x=m+g,_=x,M=x+r+1,S=x+r+2,w=x+1;o.push(_,M,w),o.push(M,S,w)}}this.setIndex(o),this.setAttribute("position",new Ze(l,3)),this.setAttribute("normal",new Ze(h,3)),this.setAttribute("uv",new Ze(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $d(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Ym=class Qd extends At{constructor(t=new po([new ae(0,.5),new ae(-.5,-.5),new ae(.5,-.5)]),i=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:i};let r=[],a=[],s=[],n=[],o=0,l=0;if(Array.isArray(t)===!1)h(t);else for(let c=0;c<t.length;c++)h(t[c]),this.addGroup(o,l,c),o+=l,l=0;this.setIndex(r),this.setAttribute("position",new Ze(a,3)),this.setAttribute("normal",new Ze(s,3)),this.setAttribute("uv",new Ze(n,2));function h(c){let d=a.length/3,u=c.extractPoints(i),p=u.shape,f=u.holes;ta.isClockWise(p)===!1&&(p=p.reverse());for(let g=0,m=f.length;g<m;g++){let x=f[g];ta.isClockWise(x)===!0&&(f[g]=x.reverse())}let y=ta.triangulateShape(p,f);for(let g=0,m=f.length;g<m;g++){let x=f[g];p=p.concat(x)}for(let g=0,m=p.length;g<m;g++){let x=p[g];a.push(x.x,x.y,0),s.push(0,0,1),n.push(x.x,x.y)}for(let g=0,m=y.length;g<m;g++){let x=y[g],_=x[0]+d,M=x[1]+d,S=x[2]+d;r.push(_,M,S),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),i=this.parameters.shapes;return Zm(i,t)}static fromJSON(t,i){let r=[];for(let a=0,s=t.shapes.length;a<s;a++){let n=i[t.shapes[a]];r.push(n)}return new Qd(r,t.curveSegments)}};function Zm(e,t){if(t.shapes=[],Array.isArray(e))for(let i=0,r=e.length;i<r;i++){let a=e[i];t.shapes.push(a.uuid)}else t.shapes.push(e.uuid);return t}var wi=class ep extends At{constructor(t=1,i=32,r=16,a=0,s=Math.PI*2,n=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:r,phiStart:a,phiLength:s,thetaStart:n,thetaLength:o},i=Math.max(3,Math.floor(i)),r=Math.max(2,Math.floor(r));let l=Math.min(n+o,Math.PI),h=0,c=[],d=new I,u=new I,p=[],f=[],y=[],g=[];for(let m=0;m<=r;m++){let x=[],_=m/r,M=n+_*o,S=t*Math.cos(M),w=Math.sqrt(t*t-S*S),v=0;m===0&&n===0?v=.5/i:m===r&&l===Math.PI&&(v=-.5/i);for(let b=0;b<=i;b++){let A=b/i,P=a+A*s;d.x=-w*Math.cos(P),d.y=S,d.z=w*Math.sin(P),f.push(d.x,d.y,d.z),u.copy(d).normalize(),y.push(u.x,u.y,u.z),g.push(A+v,1-_),x.push(h++)}c.push(x)}for(let m=0;m<r;m++)for(let x=0;x<i;x++){let _=c[m][x+1],M=c[m][x],S=c[m+1][x],w=c[m+1][x+1];(m!==0||n>0)&&p.push(_,M,w),(m!==r-1||l<Math.PI)&&p.push(M,S,w)}this.setIndex(p),this.setAttribute("position",new Ze(f,3)),this.setAttribute("normal",new Ze(y,3)),this.setAttribute("uv",new Ze(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ep(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Jm=class tp extends Cs{constructor(t=1,i=0){let r=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],a=[2,1,0,0,3,2,1,3,0,2,3,1];super(r,a,t,i),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new tp(t.radius,t.detail)}},qi=class ip extends At{constructor(t=1,i=.4,r=12,a=48,s=Math.PI*2,n=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:i,radialSegments:r,tubularSegments:a,arc:s,thetaStart:n,thetaLength:o},r=Math.floor(r),a=Math.floor(a);let l=[],h=[],c=[],d=[],u=new I,p=new I,f=new I;for(let y=0;y<=r;y++){let g=n+y/r*o;for(let m=0;m<=a;m++){let x=m/a*s;p.x=(t+i*Math.cos(g))*Math.cos(x),p.y=(t+i*Math.cos(g))*Math.sin(x),p.z=i*Math.sin(g),h.push(p.x,p.y,p.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),f.subVectors(p,u).normalize(),c.push(f.x,f.y,f.z),d.push(m/a),d.push(y/r)}}for(let y=1;y<=r;y++)for(let g=1;g<=a;g++){let m=(a+1)*y+g-1,x=(a+1)*(y-1)+g-1,_=(a+1)*(y-1)+g,M=(a+1)*y+g;l.push(m,x,M),l.push(x,_,M)}this.setIndex(l),this.setAttribute("position",new Ze(h,3)),this.setAttribute("normal",new Ze(c,3)),this.setAttribute("uv",new Ze(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ip(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},Km=class rp extends At{constructor(t=1,i=.4,r=64,a=8,s=2,n=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:i,tubularSegments:r,radialSegments:a,p:s,q:n},r=Math.floor(r),a=Math.floor(a);let o=[],l=[],h=[],c=[],d=new I,u=new I,p=new I,f=new I,y=new I,g=new I,m=new I;for(let _=0;_<=r;++_){let M=_/r*s*Math.PI*2;x(M,s,n,t,p),x(M+.01,s,n,t,f),g.subVectors(f,p),m.addVectors(f,p),y.crossVectors(g,m),m.crossVectors(y,g),y.normalize(),m.normalize();for(let S=0;S<=a;++S){let w=S/a*Math.PI*2,v=-i*Math.cos(w),b=i*Math.sin(w);d.x=p.x+(v*m.x+b*y.x),d.y=p.y+(v*m.y+b*y.y),d.z=p.z+(v*m.z+b*y.z),l.push(d.x,d.y,d.z),u.subVectors(d,p).normalize(),h.push(u.x,u.y,u.z),c.push(_/r),c.push(S/a)}}for(let _=1;_<=r;_++)for(let M=1;M<=a;M++){let S=(a+1)*(_-1)+(M-1),w=(a+1)*_+(M-1),v=(a+1)*_+M,b=(a+1)*(_-1)+M;o.push(S,w,b),o.push(w,v,b)}this.setIndex(o),this.setAttribute("position",new Ze(l,3)),this.setAttribute("normal",new Ze(h,3)),this.setAttribute("uv",new Ze(c,2));function x(_,M,S,w,v){let b=Math.cos(_),A=Math.sin(_),P=S/M*_,C=Math.cos(P);v.x=w*(2+C)*.5*b,v.y=w*(2+C)*A*.5,v.z=w*Math.sin(P)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rp(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}},$m=class ap extends At{constructor(t=new Bd(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),i=64,r=1,a=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:i,radius:r,radialSegments:a,closed:s};let n=t.computeFrenetFrames(i,s);this.tangents=n.tangents,this.normals=n.normals,this.binormals=n.binormals;let o=new I,l=new I,h=new ae,c=new I,d=[],u=[],p=[],f=[];y(),this.setIndex(f),this.setAttribute("position",new Ze(d,3)),this.setAttribute("normal",new Ze(u,3)),this.setAttribute("uv",new Ze(p,2));function y(){for(let _=0;_<i;_++)g(_);g(s===!1?i:0),x(),m()}function g(_){c=t.getPointAt(_/i,c);let M=n.normals[_],S=n.binormals[_];for(let w=0;w<=a;w++){let v=w/a*Math.PI*2,b=Math.sin(v),A=-Math.cos(v);l.x=A*M.x+b*S.x,l.y=A*M.y+b*S.y,l.z=A*M.z+b*S.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=c.x+r*l.x,o.y=c.y+r*l.y,o.z=c.z+r*l.z,d.push(o.x,o.y,o.z)}}function m(){for(let _=1;_<=i;_++)for(let M=1;M<=a;M++){let S=(a+1)*(_-1)+(M-1),w=(a+1)*_+(M-1),v=(a+1)*_+M,b=(a+1)*(_-1)+M;f.push(S,w,b),f.push(w,v,b)}}function x(){for(let _=0;_<=i;_++)for(let M=0;M<=a;M++)h.x=_/i,h.y=M/a,p.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new ap(new so[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},Qm=class extends At{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,r=new I,a=new I;if(e.index!==null){let s=e.attributes.position,n=e.index,o=e.groups;o.length===0&&(o=[{start:0,count:n.count,materialIndex:0}]);for(let l=0,h=o.length;l<h;++l){let c=o[l],d=c.start,u=c.count;for(let p=d,f=Math.min(n.count,d+u);p<f;p+=3)for(let y=0;y<3;y++){let g=n.getX(p+y),m=n.getX(p+(y+1)%3);r.fromBufferAttribute(s,g),a.fromBufferAttribute(s,m),lu(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}}else{let s=e.attributes.position;for(let n=0,o=s.count/3;n<o;n++)for(let l=0;l<3;l++){let h=3*n+l,c=3*n+(l+1)%3;r.fromBufferAttribute(s,h),a.fromBufferAttribute(s,c),lu(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}this.setAttribute("position",new Ze(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function lu(e,t,i){let r=`${e.x},${e.y},${e.z}-${t.x},${t.y},${t.z}`,a=`${t.x},${t.y},${t.z}-${e.x},${e.y},${e.z}`;return i.has(r)===!0||i.has(a)===!0?!1:(i.add(r),i.add(a),!0)}var C_=Object.freeze({__proto__:null,BoxGeometry:oa,CapsuleGeometry:wh,CircleGeometry:pm,ConeGeometry:nr,CylinderGeometry:oi,DodecahedronGeometry:Ps,EdgesGeometry:fm,ExtrudeGeometry:Th,IcosahedronGeometry:Ah,LatheGeometry:Is,OctahedronGeometry:qm,PlaneGeometry:vi,PolyhedronGeometry:Cs,RingGeometry:Ls,ShapeGeometry:Ym,SphereGeometry:wi,TetrahedronGeometry:Jm,TorusGeometry:qi,TorusKnotGeometry:Km,TubeGeometry:$m,WireframeGeometry:Qm});function Wa(e){let t={};for(let i in e){t[i]={};for(let r in e[i]){let a=e[i][r];if(hu(a))a.isRenderTargetTexture?($e("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][r]=null):t[i][r]=a.clone();else if(Array.isArray(a))if(hu(a[0])){let s=[];for(let n=0,o=a.length;n<o;n++)s[n]=a[n].clone();t[i][r]=s}else t[i][r]=a.slice();else t[i][r]=a}}return t}function yi(e){let t={};for(let i=0;i<e.length;i++){let r=Wa(e[i]);for(let a in r)t[a]=r[a]}return t}function hu(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function e0(e){let t=[];for(let i=0;i<e.length;i++)t.push(e[i].clone());return t}function sp(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:_t.workingColorSpace}var t0={clone:Wa,merge:yi},i0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,r0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Er=class extends kr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=i0,this.fragmentShader=r0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Wa(e.uniforms),this.uniformsGroups=e0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Qe().setHex(r.value);break;case"v2":this.uniforms[i].value=new ae().fromArray(r.value);break;case"v3":this.uniforms[i].value=new I().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Pt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new rt().fromArray(r.value);break;case"m4":this.uniforms[i].value=new lt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},a0=class extends Er{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},si=class extends kr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=oh,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var s0=class extends kr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ef,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},n0=class extends kr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ra(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function zn(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Ns=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];i:{e:{let s;t:{r:if(!(e<r)){for(let n=i+2;;){if(r===void 0){if(e<a)break r;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===n)break;if(a=r,r=t[++i],e<r)break e}s=t.length;break t}if(!(e>=a)){let n=t[1];e<n&&(i=2,a=n);for(let o=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===o)break;if(r=a,a=t[--i-1],e>=a)break e}s=i,i=0;break t}break i}for(;i<s;){let n=i+s>>>1;e<t[n]?s=n:i=n+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let s=0;s!==r;++s)t[s]=i[a+s];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},o0=class extends Ns{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xc,endingEnd:xc}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,s=e+1,n=r[a],o=r[s];if(n===void 0)switch(this.getSettings_().endingStart){case _c:a=e,n=2*t-i;break;case Mc:a=r.length-2,n=t+r[a]-r[a+1];break;default:a=e,n=i}if(o===void 0)switch(this.getSettings_().endingEnd){case _c:s=e,o=2*i-t;break;case Mc:s=1,o=i+r[1]-r[0];break;default:s=e-1,o=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-n),this._weightNext=l/(o-i),this._offsetPrev=a*h,this._offsetNext=s*h}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,n=this.valueSize,o=e*n,l=o-n,h=this._offsetPrev,c=this._offsetNext,d=this._weightPrev,u=this._weightNext,p=(i-t)/(r-t),f=p*p,y=f*p,g=-d*y+2*d*f-d*p,m=(1+d)*y+(-1.5-2*d)*f+(-.5+d)*p+1,x=(-1-u)*y+(1.5+u)*f+.5*p,_=u*y-u*f;for(let M=0;M!==n;++M)a[M]=g*s[h+M]+m*s[l+M]+x*s[o+M]+_*s[c+M];return a}},l0=class extends Ns{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,n=this.valueSize,o=e*n,l=o-n,h=(i-t)/(r-t),c=1-h;for(let d=0;d!==n;++d)a[d]=s[l+d]*c+s[o+d]*h;return a}},h0=class extends Ns{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},c0=class extends Ns{interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,n=this.valueSize,o=e*n,l=o-n,h=this.inTangents,c=this.outTangents;if(!h||!c){let p=(i-t)/(r-t),f=1-p;for(let y=0;y!==n;++y)a[y]=s[l+y]*f+s[o+y]*p;return a}let d=n*2,u=e-1;for(let p=0;p!==n;++p){let f=s[l+p],y=s[o+p],g=u*d+p*2,m=c[g],x=c[g+1],_=e*d+p*2,M=h[_],S=h[_+1],w=d0(i,t,m,M,r);a[p]=np(w,f,x,S,y)}return a}};function np(e,t,i,r,a){let s=1-e;return s*s*s*t+3*s*s*e*i+3*s*e*e*r+e*e*e*a}function u0(e,t,i,r,a){let s=1-e;return 3*s*s*(i-t)+6*s*e*(r-i)+3*e*e*(a-r)}function d0(e,t,i,r,a){let s=(e-t)/(a-t);for(let n=0;n<8;n++){let o=np(s,t,i,r,a)-e;if(Math.abs(o)<1e-10)break;let l=u0(s,t,i,r,a);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var lr=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ra(t,this.TimeBufferType),this.values=Ra(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ra(e.times,Array),values:Ra(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),zn(e.settings)&&(i.settings={inTangents:Ra(e.settings.inTangents,Array),outTangents:Ra(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new h0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new l0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new o0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new c0(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Jn:t=this.InterpolantFactoryMethodDiscrete;break;case nh:t=this.InterpolantFactoryMethodLinear;break;case Ho:t=this.InterpolantFactoryMethodSmooth;break;case vc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return $e("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Jn;case this.InterpolantFactoryMethodLinear:return nh;case this.InterpolantFactoryMethodSmooth:return Ho;case this.InterpolantFactoryMethodBezier:return vc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;zn(this.settings)&&(cu(this.settings.inTangents,e),cu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;zn(this.settings)&&(uu(this.settings.inTangents,e),uu(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,a=0,s=r-1;for(;a!==r&&i[a]<e;)++a;for(;s!==-1&&i[s]>t;)--s;if(++s,a!==0||s!==r){a>=s&&(s=Math.max(s,1),a=s-1);let n=this.getValueSize();this.times=i.slice(a,s),this.values=this.values.slice(a*n,s*n)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ke("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(Ke("KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let n=0;n!==a;n++){let o=i[n];if(typeof o=="number"&&isNaN(o)){Ke("KeyframeTrack: Time is not a valid number.",this,n,o),e=!1;break}if(s!==null&&s>o){Ke("KeyframeTrack: Out of order keys.",this,n,o,s),e=!1;break}s=o}if(r!==void 0&&Uf(r))for(let n=0,o=r.length;n!==o;++n){let l=r[n];if(isNaN(l)){Ke("KeyframeTrack: Value is not a valid number.",this,n,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Ho,a=e.length-1,s=1;for(let n=1;n<a;++n){let o=!1,l=e[n],h=e[n+1];if(l!==h&&(n!==1||l!==e[0]))if(r)o=!0;else{let c=n*i,d=c-i,u=c+i;for(let p=0;p!==i;++p){let f=t[c+p];if(f!==t[d+p]||f!==t[u+p]){o=!0;break}}}if(o){if(n!==s){e[s]=e[n];let c=n*i,d=s*i;for(let u=0;u!==i;++u)t[d+u]=t[c+u]}++s}}if(a>0){e[s]=e[a];for(let n=a*i,o=s*i,l=0;l!==i;++l)t[o+l]=t[n+l];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,zn(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function cu(e,t){for(let i=0,r=e.length;i!==r;i+=2)e[i]+=t}function uu(e,t){for(let i=0,r=e.length;i!==r;i+=2)e[i]*=t}lr.prototype.ValueTypeName="";lr.prototype.TimeBufferType=Float32Array;lr.prototype.ValueBufferType=Float32Array;lr.prototype.DefaultInterpolation=nh;var zs=class extends lr{constructor(e,t,i){super(e,t,i)}};zs.prototype.ValueTypeName="bool";zs.prototype.ValueBufferType=Array;zs.prototype.DefaultInterpolation=Jn;zs.prototype.InterpolantFactoryMethodLinear=void 0;zs.prototype.InterpolantFactoryMethodSmooth=void 0;var p0=class extends lr{constructor(e,t,i,r){super(e,t,i,r)}};p0.prototype.ValueTypeName="color";var f0=class extends lr{constructor(e,t,i,r){super(e,t,i,r)}};f0.prototype.ValueTypeName="number";var m0=class extends Ns{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,n=this.valueSize,o=(i-t)/(r-t),l=e*n;for(let h=l+n;l!==h;l+=4)ii.slerpFlat(a,0,s,l-n,s,l,o);return a}},op=class extends lr{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new m0(this.times,this.values,this.getValueSize(),e)}};op.prototype.ValueTypeName="quaternion";op.prototype.InterpolantFactoryMethodSmooth=void 0;var Us=class extends lr{constructor(e,t,i){super(e,t,i)}};Us.prototype.ValueTypeName="string";Us.prototype.ValueBufferType=Array;Us.prototype.DefaultInterpolation=Jn;Us.prototype.InterpolantFactoryMethodLinear=void 0;Us.prototype.InterpolantFactoryMethodSmooth=void 0;var g0=class extends lr{constructor(e,t,i,r){super(e,t,i,r)}};g0.prototype.ValueTypeName="vector";var y0=class{constructor(e,t,i){let r=this,a=!1,s=0,n=0,o,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){n++,a===!1&&r.onStart!==void 0&&r.onStart(h,s,n),a=!0},this.itemEnd=function(h){s++,r.onProgress!==void 0&&r.onProgress(h,s,n),s===n&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),o?o(h):h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,c){return l.push(h,c),this},this.removeHandler=function(h){let c=l.indexOf(h);return c!==-1&&l.splice(c,2),this},this.getHandler=function(h){for(let c=0,d=l.length;c<d;c+=2){let u=l[c],p=l[c+1];if(u.global&&(u.lastIndex=0),u.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},v0=new y0,x0=class{constructor(e){this.manager=e!==void 0?e:v0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,a){i.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};x0.DEFAULT_MATERIAL_NAME="__DEFAULT";var Rh=class extends Bt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Qe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},lp=class extends Rh{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},xl=new lt,du=new I,pu=new I,hp=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.mapType=Ii,this.map=null,this.mapPass=null,this.matrix=new lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ga,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new Pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;du.setFromMatrixPosition(e.matrixWorld),t.position.copy(du),pu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(pu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){xl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(xl,e.coordinateSystem,e.reversedDepth);let a=this._frameExtents,s=r?r.z/a.x:1,n=r?r.w/a.y:1,o=r?r.x/a.x:0,l=r?r.y/a.y:0;e.coordinateSystem===Es||e.reversedDepth?t.set(.5*s,0,0,.5*s+o,0,.5*n,0,.5*n+l,0,0,1,0,0,0,0,1):t.set(.5*s,0,0,.5*s+o,0,.5*n,0,.5*n+l,0,0,.5,.5,0,0,0,1),t.multiply(xl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Un=new I,Dn=new ii,$i=new I,Ch=class extends Bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new lt,this.projectionMatrix=new lt,this.projectionMatrixInverse=new lt,this.coordinateSystem=ji,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Un,Dn,$i),$i.x===1&&$i.y===1&&$i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Un,Dn,$i.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let r=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Un,Dn,$i),$i.x===1&&$i.y===1&&$i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Un,Dn,$i.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},zr=new I,fu=new ae,mu=new ae,Pi=class extends Ch{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=to*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(jn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return to*2*Math.atan(Math.tan(jn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){zr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(zr.x,zr.y).multiplyScalar(-e/zr.z),zr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(zr.x,zr.y).multiplyScalar(-e/zr.z)}getViewSize(e,t){return this.getViewBounds(e,fu,mu),t.subVectors(mu,fu)}setViewOffset(e,t,i,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(jn*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let o=s.fullWidth,l=s.fullHeight;a+=s.offsetX*r/o,t-=s.offsetY*i/l,r*=s.width/o,i*=s.height/l}let n=this.filmOffset;n!==0&&(a+=e*n/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},_0=class extends hp{constructor(){super(new Pi(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=to*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,a=e.distance||t.far;(i!==t.fov||r!==t.aspect||a!==t.far)&&(t.fov=i,t.aspect=r,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},fo=class extends Rh{constructor(e,t,i=0,r=Math.PI/3,a=0,s=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.target=new Bt,this.distance=i,this.angle=r,this.penumbra=a,this.decay=s,this.map=null,this.shadow=new _0}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}};var cp=class extends Ch{constructor(e=-1,t=1,i=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,s=i+e,n=r+t,o=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,s=a+l*this.view.width,n-=h*this.view.offsetY,o=n-h*this.view.height}this.projectionMatrix.makeOrthographic(a,s,n,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},M0=class extends hp{constructor(){super(new cp(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},up=class extends Rh{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.target=new Bt,this.shadow=new M0}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var P_=new lt,I_=new lt,L_=new lt;var Ca=-90,Pa=1,Ph=class extends Bt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Pi(Ca,Pa,e,t);r.layers=this.layers,this.add(r);let a=new Pi(Ca,Pa,e,t);a.layers=this.layers,this.add(a);let s=new Pi(Ca,Pa,e,t);s.layers=this.layers,this.add(s);let n=new Pi(Ca,Pa,e,t);n.layers=this.layers,this.add(n);let o=new Pi(Ca,Pa,e,t);o.layers=this.layers,this.add(o);let l=new Pi(Ca,Pa,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,s,n,o]=t;for(let l of t)this.remove(l);if(e===ji)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),n.up.set(0,1,0),n.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===Es)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),n.up.set(0,-1,0),n.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,s,n,o,l,h]=this.children,c=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let f=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let y=!1;e.isWebGLRenderer===!0?y=e.state.buffers.depth.getReversed():y=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,r),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,2,r),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,n),e.setRenderTarget(i,3,r),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,4,r),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=f,e.setRenderTarget(i,5,r),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(c,d,u),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},b0=class extends Pi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var N_=new I,z_=new ii,U_=new I,D_=new I,O_=new I;var k_=new I,F_=new ii,B_=new I,G_=new I;var Ih="\\[\\]\\.:\\/",w0=new RegExp("["+Ih+"]","g"),Lh="[^"+Ih+"]",S0="[^"+Ih.replace("\\.","")+"]",E0=/((?:WC+[\/:])*)/.source.replace("WC",Lh),T0=/(WCOD+)?/.source.replace("WCOD",S0),A0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lh),R0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lh),C0=new RegExp("^"+E0+T0+A0+R0+"$"),P0=["material","materials","bones","map"],On=["__proto__","constructor","prototype"],I0=class{constructor(e,t,i){let r=i||Yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=i.length;r!==a;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Yt=class Na{constructor(t,i,r){this.path=i,this.parsedPath=r||Na.parseTrackName(i),this.node=Na.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,i,r){return t&&t.isAnimationObjectGroup?new Na.Composite(t,i,r):new Na(t,i,r)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(w0,"")}static parseTrackName(t){let i=C0.exec(t);if(i===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let r={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},a=r.nodeName&&r.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let s=r.nodeName.substring(a+1);P0.indexOf(s)!==-1&&(r.nodeName=r.nodeName.substring(0,a),r.objectName=s)}if(r.propertyName===null||r.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return r}static findNode(t,i){if(i===void 0||i===""||i==="."||i===-1||i===t.name||i===t.uuid)return t;if(t.skeleton){let r=t.skeleton.getBoneByName(i);if(r!==void 0)return r}if(t.children){let r=function(s){for(let n=0;n<s.length;n++){let o=s[n];if(o.name===i||o.uuid===i)return o;let l=r(o.children);if(l)return l}return null},a=r(t.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,i){t[i]=this.targetObject[this.propertyName]}_getValue_array(t,i){let r=this.resolvedProperty;for(let a=0,s=r.length;a!==s;++a)t[i++]=r[a]}_getValue_arrayElement(t,i){t[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,i){this.resolvedProperty.toArray(t,i)}_setValue_direct(t,i){this.targetObject[this.propertyName]=t[i]}_setValue_direct_setNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,i){let r=this.resolvedProperty;for(let a=0,s=r.length;a!==s;++a)r[a]=t[i++]}_setValue_array_setNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,s=r.length;a!==s;++a)r[a]=t[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,s=r.length;a!==s;++a)r[a]=t[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,i){this.resolvedProperty[this.propertyIndex]=t[i]}_setValue_arrayElement_setNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,i){this.resolvedProperty.fromArray(t,i)}_setValue_fromArray_setNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,i){this.bind(),this.getValue(t,i)}_setValue_unbound(t,i){this.bind(),this.setValue(t,i)}bind(){let t=this.node,i=this.parsedPath,r=i.objectName,a=i.propertyName,s=i.propertyIndex;if(t||(t=Na.findNode(this.rootNode,i.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){$e("PropertyBinding: No target node found for track: "+this.path+".");return}if(On.includes(r)||On.includes(i.objectIndex)||On.includes(a)||On.includes(s)){Ke("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(r){let h=i.objectIndex;switch(r){case"materials":if(!t.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ke("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ke("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ke("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[r]===void 0){Ke("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[r]}if(h!==void 0){if(t[h]===void 0){Ke("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let n=t[a];if(n===void 0){let h=i.nodeName;Ke("PropertyBinding: Trying to update property for track: "+h+"."+a+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(a==="morphTargetInfluences"){if(!t.geometry){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}if(n[s]===void 0){Ke("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=n,this.propertyIndex=s}else n.fromArray!==void 0&&n.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=n):Array.isArray(n)?(l=this.BindingType.EntireArray,this.resolvedProperty=n):this.propertyName=a;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Yt.Composite=I0;Yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Yt.prototype.GetterByBindingType=[Yt.prototype._getValue_direct,Yt.prototype._getValue_array,Yt.prototype._getValue_arrayElement,Yt.prototype._getValue_toArray];Yt.prototype.SetterByBindingTypeAndVersioning=[[Yt.prototype._setValue_direct,Yt.prototype._setValue_direct_setNeedsUpdate,Yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_array,Yt.prototype._setValue_array_setNeedsUpdate,Yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_arrayElement,Yt.prototype._setValue_arrayElement_setNeedsUpdate,Yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_fromArray,Yt.prototype._setValue_fromArray_setNeedsUpdate,Yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var H_=new Float32Array(1);var V_=new lt;var W_=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let a=this.elements;return a[0]=e,a[2]=t,a[1]=i,a[3]=r,this}},j_=new ae;var X_=new I,q_=new I,Y_=new I,Z_=new I,J_=new I,K_=new I,$_=new I;var Q_=new I;var eM=new I,tM=new lt,iM=new lt;var rM=new I,aM=new Qe,sM=new Qe;var nM=new I,oM=new I,lM=new I;var hM=new I,cM=new Ch;var uM=new Tr;var dM=new I;var pM=L0();function L0(){let e=new ArrayBuffer(4),t=new Float32Array(e),i=new Uint32Array(e),r=new Uint32Array(512),a=new Uint32Array(512);for(let l=0;l<256;++l){let h=l-127;h<-27?(r[l]=0,r[l|256]=32768,a[l]=24,a[l|256]=24):h<-14?(r[l]=1024>>-h-14,r[l|256]=1024>>-h-14|32768,a[l]=-h-1,a[l|256]=-h-1):h<=15?(r[l]=h+15<<10,r[l|256]=h+15<<10|32768,a[l]=13,a[l|256]=13):h<128?(r[l]=31744,r[l|256]=64512,a[l]=24,a[l|256]=24):(r[l]=31744,r[l|256]=64512,a[l]=13,a[l|256]=13)}let s=new Uint32Array(2048),n=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let h=l<<13,c=0;for(;(h&8388608)===0;)h<<=1,c-=8388608;h&=-8388609,c+=947912704,s[l]=h|c}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)n[l]=l<<23;n[31]=1199570944,n[32]=2147483648;for(let l=33;l<63;++l)n[l]=2147483648+(l-32<<23);n[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:i,baseTable:r,shiftTable:a,mantissaTable:s,exponentTable:n,offsetTable:o}}function gu(e,t,i,r){let a=N0(r);switch(i){case $u:return e*t;case gh:return e*t/a.components*a.byteLength;case yh:return e*t/a.components*a.byteLength;case aa:return e*t*2/a.components*a.byteLength;case vh:return e*t*2/a.components*a.byteLength;case Qu:return e*t*3/a.components*a.byteLength;case ir:return e*t*4/a.components*a.byteLength;case xh:return e*t*4/a.components*a.byteLength;case Gn:case Hn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Vn:case Wn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Il:case Nl:return Math.max(e,16)*Math.max(t,8)/4;case Pl:case Ll:return Math.max(e,8)*Math.max(t,8)/2;case zl:case Ul:case Ol:case kl:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Dl:case Yn:case Fl:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Bl:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Gl:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Hl:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Vl:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Wl:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case jl:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Xl:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ql:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Yl:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Zl:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Jl:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Kl:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case $l:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Ql:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case eh:case th:case ih:return Math.ceil(e/4)*Math.ceil(t/4)*16;case rh:case ah:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Zn:case sh:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function N0(e){switch(e){case Ii:case Yu:return{byteLength:1,components:1};case Ss:case Zu:case sr:return{byteLength:2,components:1};case fh:case mh:return{byteLength:2,components:4};case ar:case ph:case Li:return{byteLength:4,components:1};case Ju:case Ku:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?$e("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");/**
* @license
* Copyright 2010-2026 Three.js Authors
* SPDX-License-Identifier: MIT
*/function dp(){let e=null,t=!1,i=null,r=null;function a(s,n){r=e.requestAnimationFrame(a),i(s,n)}return{start:function(){t!==!0&&i!==null&&e!==null&&(r=e.requestAnimationFrame(a),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(s){i=s},setContext:function(s){e=s}}}function z0(e){let t=new WeakMap;function i(l,h){let c=l.array,d=l.usage,u=c.byteLength,p=e.createBuffer();e.bindBuffer(h,p),e.bufferData(h,c,d),l.onUploadCallback();let f;if(c instanceof Float32Array)f=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=e.HALF_FLOAT;else if(c instanceof Uint16Array)f=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=e.SHORT;else if(c instanceof Uint32Array)f=e.UNSIGNED_INT;else if(c instanceof Int32Array)f=e.INT;else if(c instanceof Int8Array)f=e.BYTE;else if(c instanceof Uint8Array)f=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:u}}function r(l,h,c){let d=h.array,u=h.updateRanges;if(e.bindBuffer(c,l),u.length===0)e.bufferSubData(c,0,d);else{u.sort(a);let p=0;for(let f=1;f<u.length;f++){let y=u[p],g=u[f];g.start<=y.start+y.count+1?y.count=Math.max(y.count,g.start+g.count-y.start):(++p,u[p]=g)}u.length=p+1;for(let f=0,y=u.length;f<y;f++){let g=u[f];e.bufferSubData(c,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}h.clearUpdateRanges()}h.onUploadCallback()}function a(l,h){return l.start-h.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function n(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=t.get(l);h&&(e.deleteBuffer(h.buffer),t.delete(l))}function o(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let c=t.get(l);if(c===void 0)t.set(l,i(l,h));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(c.buffer,l,h),c.version=l.version}}return{get:s,remove:n,update:o}}var U0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,D0=`#ifdef USE_ALPHAHASH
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
#endif`,O0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,k0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,F0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,B0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,G0=`#ifdef USE_AOMAP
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
#endif`,H0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,V0=`#ifdef USE_BATCHING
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
#endif`,W0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,j0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,X0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,q0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Y0=`#ifdef USE_IRIDESCENCE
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
#endif`,Z0=`#ifdef USE_BUMPMAP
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
#endif`,J0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,K0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Q0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,eg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,tg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ig=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,rg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ag=`#define PI 3.141592653589793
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
} // validated`,sg=`vec3 transformedNormal = objectNormal;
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
#endif`,ng=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,og=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cg="gl_FragColor = linearToOutputTexel( gl_FragColor );",ug=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,dg=`#ifdef USE_ENVMAP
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
#endif`,pg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,fg=`#ifdef USE_ENVMAP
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
#endif`,mg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gg=`#ifdef USE_ENVMAP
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
#endif`,yg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_g=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Mg=`#ifdef USE_GRADIENTMAP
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
}`,bg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Eg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Tg=`#ifdef USE_ANISOTROPY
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
#endif`,Ag=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Cg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Pg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ig=`PhysicalMaterial material;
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
#endif`,Lg=`uniform sampler2D dfgLUT;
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
}`,Ng=`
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
#endif`,zg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ug=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Dg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Og=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,kg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Gg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Wg=`#if defined( USE_POINTS_UV )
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
#endif`,jg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Yg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Zg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jg=`#ifdef USE_MORPHTARGETS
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
#endif`,Kg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$g=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Qg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,e1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,t1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,i1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,r1=`#ifdef USE_NORMALMAP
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
#endif`,a1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,s1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,n1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,o1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,l1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,h1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,c1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,u1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,d1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,p1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,f1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,m1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,g1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,y1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,v1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,x1=`float getShadowMask() {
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
}`,_1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,M1=`#ifdef USE_SKINNING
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
#endif`,b1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,w1=`#ifdef USE_SKINNING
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
#endif`,S1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,E1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,T1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,A1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,R1=`#ifdef USE_TRANSMISSION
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
#endif`,C1=`#ifdef USE_TRANSMISSION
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
#endif`,P1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,z1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,U1=`uniform sampler2D t2D;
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
}`,D1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,O1=`uniform float backgroundBlurriness;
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
}`,k1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,F1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,B1=`#include <common>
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
}`,G1=`#if DEPTH_PACKING == 3200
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
}`,H1=`#define DISTANCE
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
}`,V1=`#define DISTANCE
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
}`,W1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,j1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X1=`uniform float scale;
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
}`,q1=`uniform vec3 diffuse;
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
}`,Y1=`#include <common>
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
}`,Z1=`uniform vec3 diffuse;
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
}`,J1=`#define LAMBERT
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
}`,K1=`#define LAMBERT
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
}`,$1=`#define MATCAP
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
}`,Q1=`#define MATCAP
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
}`,ey=`#define NORMAL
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
}`,ty=`#define NORMAL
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
}`,iy=`#define PHONG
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
}`,ry=`#define PHONG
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
}`,ay=`#define STANDARD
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
}`,sy=`#define STANDARD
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
}`,ny=`#define TOON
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
}`,oy=`#define TOON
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
}`,ly=`uniform float size;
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
}`,hy=`uniform vec3 diffuse;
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
}`,cy=`#include <common>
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
}`,uy=`uniform vec3 color;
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
}`,dy=`uniform float rotation;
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
}`,py=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:U0,alphahash_pars_fragment:D0,alphamap_fragment:O0,alphamap_pars_fragment:k0,alphatest_fragment:F0,alphatest_pars_fragment:B0,aomap_fragment:G0,aomap_pars_fragment:H0,batching_pars_vertex:V0,batching_vertex:W0,begin_vertex:j0,beginnormal_vertex:X0,bsdfs:q0,iridescence_fragment:Y0,bumpmap_pars_fragment:Z0,clipping_planes_fragment:J0,clipping_planes_pars_fragment:K0,clipping_planes_pars_vertex:$0,clipping_planes_vertex:Q0,color_fragment:eg,color_pars_fragment:tg,color_pars_vertex:ig,color_vertex:rg,common:ag,defaultnormal_vertex:sg,displacementmap_pars_vertex:ng,displacementmap_vertex:og,emissivemap_fragment:lg,emissivemap_pars_fragment:hg,colorspace_fragment:cg,colorspace_pars_fragment:ug,envmap_fragment:dg,envmap_common_pars_fragment:pg,envmap_pars_fragment:fg,envmap_pars_vertex:mg,envmap_physical_pars_fragment:Tg,envmap_vertex:gg,fog_vertex:yg,fog_pars_vertex:vg,fog_fragment:xg,fog_pars_fragment:_g,gradientmap_pars_fragment:Mg,lightmap_pars_fragment:bg,lights_lambert_fragment:wg,lights_lambert_pars_fragment:Sg,lights_pars_begin:Eg,lights_toon_fragment:Ag,lights_toon_pars_fragment:Rg,lights_phong_fragment:Cg,lights_phong_pars_fragment:Pg,lights_physical_fragment:Ig,lights_physical_pars_fragment:Lg,lights_fragment_begin:Ng,lights_fragment_maps:zg,lights_fragment_end:Ug,lightprobes_pars_fragment:Dg,logdepthbuf_fragment:Og,logdepthbuf_pars_fragment:kg,logdepthbuf_pars_vertex:Fg,logdepthbuf_vertex:Bg,map_fragment:Gg,map_pars_fragment:Hg,map_particle_fragment:Vg,map_particle_pars_fragment:Wg,metalnessmap_fragment:jg,metalnessmap_pars_fragment:Xg,morphinstance_vertex:qg,morphcolor_vertex:Yg,morphnormal_vertex:Zg,morphtarget_pars_vertex:Jg,morphtarget_vertex:Kg,normal_fragment_begin:$g,normal_fragment_maps:Qg,normal_pars_fragment:e1,normal_pars_vertex:t1,normal_vertex:i1,normalmap_pars_fragment:r1,clearcoat_normal_fragment_begin:a1,clearcoat_normal_fragment_maps:s1,clearcoat_pars_fragment:n1,iridescence_pars_fragment:o1,opaque_fragment:l1,packing:h1,premultiplied_alpha_fragment:c1,project_vertex:u1,dithering_fragment:d1,dithering_pars_fragment:p1,roughnessmap_fragment:f1,roughnessmap_pars_fragment:m1,shadowmap_pars_fragment:g1,shadowmap_pars_vertex:y1,shadowmap_vertex:v1,shadowmask_pars_fragment:x1,skinbase_vertex:_1,skinning_pars_vertex:M1,skinning_vertex:b1,skinnormal_vertex:w1,specularmap_fragment:S1,specularmap_pars_fragment:E1,tonemapping_fragment:T1,tonemapping_pars_fragment:A1,transmission_fragment:R1,transmission_pars_fragment:C1,uv_pars_fragment:P1,uv_pars_vertex:I1,uv_vertex:L1,worldpos_vertex:N1,background_vert:z1,background_frag:U1,backgroundCube_vert:D1,backgroundCube_frag:O1,cube_vert:k1,cube_frag:F1,depth_vert:B1,depth_frag:G1,distance_vert:H1,distance_frag:V1,equirect_vert:W1,equirect_frag:j1,linedashed_vert:X1,linedashed_frag:q1,meshbasic_vert:Y1,meshbasic_frag:Z1,meshlambert_vert:J1,meshlambert_frag:K1,meshmatcap_vert:$1,meshmatcap_frag:Q1,meshnormal_vert:ey,meshnormal_frag:ty,meshphong_vert:iy,meshphong_frag:ry,meshphysical_vert:ay,meshphysical_frag:sy,meshtoon_vert:ny,meshtoon_frag:oy,points_vert:ly,points_frag:hy,shadow_vert:cy,shadow_frag:uy,sprite_vert:dy,sprite_frag:py},Nh=class extends rr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Ad(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new oa(5,5,5),a=new Er({name:"CubemapFromEquirect",uniforms:Wa(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:di,blending:Ua});a.uniforms.tEquirect.value=t;let s=new pt(r,a),n=t.minFilter;return t.minFilter===ka&&(t.minFilter=bi),new Ph(1,10,this).update(e,s),t.minFilter=n,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,r);e.setRenderTarget(a)}},pp=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Ph(1,10,null),this._boxMesh=new pt(new oa(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Dr||e.mapping===ra?(this._cubemapMaterial===null&&(this._cubemapMaterial=vu(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=yu(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let r=this._boxMesh,a=this._cubeCamera;r.material=i,a.renderTarget=e,a.activeMipmapLevel=t;let s=e.width>>t;e.viewport.set(0,0,s,s),a.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function no(e,t,i){return new Nh(e,{minFilter:ka,generateMipmaps:t,type:sr,colorSpace:Kn,depthBuffer:i})}function ja(e,t,i){return new Er({name:e,uniforms:t,vertexShader:ct.cube_vert,fragmentShader:i,side:di,blending:Ua,depthTest:!1,depthWrite:!1})}function yu(e){return ja(e+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function vu(e){return ja(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var fy=256,xu=256,my=512,gy=class{constructor(e){this._cubeMapGenerator=new pp(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let r=t*9-1,a=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,s=Math.min(Math.max(lh(6/a),16),fy),n=Math.min(2*s,xu),o=2/n,l=2/s,h=Math.max(Math.sqrt(Math.max(a*a-l*l/3-o*o/6,0)),.25*l);i!==null&&i.width!==s&&(i.dispose(),i=null),i===null&&(i=no(s,!1,!1),i.texture.minFilter=bi);let c=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=yy());let d=this._blurMaterial.uniforms;return d.envMap.value=c.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(c.width/n),d.sourceSize.value=n,d.radius.value=s>16?Math.ceil(4*h/o):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===Dr||e.mapping===ra?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(lh(i),xu),my);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=no(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function yy(){return ja("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Me={common:{diffuse:{value:new Qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new Qe(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},er={basic:{uniforms:yi([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:yi([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Qe(0)},envMapIntensity:{value:1}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:yi([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Qe(0)},specular:{value:new Qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:yi([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new Qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:yi([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new Qe(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:yi([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:yi([Me.points,Me.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:yi([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:yi([Me.common,Me.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:yi([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:yi([Me.sprite,Me.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distance:{uniforms:yi([Me.common,Me.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distance_vert,fragmentShader:ct.distance_frag},shadow:{uniforms:yi([Me.lights,Me.fog,{color:{value:new Qe(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};er.physical={uniforms:yi([er.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new rt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new Qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new Qe(0)},specularColor:{value:new Qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};var kn={r:0,b:0,g:0},vy=new lt,fp=new rt;fp.set(-1,0,0,0,1,0,0,0,1);function xy(e,t,i,r,a,s){let n=new Qe(0),o=a===!0?0:1,l,h,c=null,d=0,u=null,p=new WeakMap,f=null;function y(S){let w=S.isScene===!0?S.background:null;if(w&&w.isTexture){let v=w.mapping;(v===Dr||v===ra||v===Da||v===Bn)&&S.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=g(S):w=t.get(w)}return w}function g(S){let w=S.background,v=p.get(S);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},p.set(S,v));let b=S.backgroundBlurriness;if(v.texture!==w||v.version!==w.pmremVersion||v.blurriness!==b){let A=w.image;if(!(A&&(w.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;f===null&&(f=new gy(e)),v.renderTarget=f.fromTexture(w,b,v.renderTarget),v.texture!==w&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),w.addEventListener("dispose",v.onTextureDispose),v.texture=w),v.version=w.pmremVersion,v.blurriness=b}return v.renderTarget.texture}function m(S){let w=!1,v=y(S);v===null?_(n,o):v&&v.isColor&&(_(v,1),w=!0);let b=e.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,s):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,s),(e.autoClear||w)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function x(S,w){let v=y(w);v&&v.isCubeTexture?(h===void 0&&(h=new pt(new oa(1,1,1),new Er({name:"BackgroundCubeMaterial",uniforms:Wa(er.backgroundCube.uniforms),vertexShader:er.backgroundCube.vertexShader,fragmentShader:er.backgroundCube.fragmentShader,side:di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,A,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),h.material.uniforms.envMap.value=v,h.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(vy.makeRotationFromEuler(w.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(fp),h.material.toneMapped=_t.getTransfer(v.colorSpace)!==Ct,(c!==v||d!==v.version||u!==e.toneMapping)&&(h.material.needsUpdate=!0,c=v,d=v.version,u=e.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new pt(new vi(2,2),new Er({name:"BackgroundMaterial",uniforms:Wa(er.background.uniforms),vertexShader:er.background.vertexShader,fragmentShader:er.background.fragmentShader,side:ia,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=_t.getTransfer(v.colorSpace)!==Ct,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(c!==v||d!==v.version||u!==e.toneMapping)&&(l.material.needsUpdate=!0,c=v,d=v.version,u=e.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function _(S,w){S.getRGB(kn,sp(e)),i.buffers.color.setClear(kn.r,kn.g,kn.b,w,s)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,f!==null&&(f.dispose(),f=null)}return{getClearColor:function(){return n},setClearColor:function(S,w=1){n.set(S),o=w,_(n,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,_(n,o)},render:m,addToRenderList:x,dispose:M}}function _y(e,t){let i=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},a=u(null),s=a,n=!1;function o(C,U,D,O,k){let Z=!1,H=d(C,O,D,U);s!==H&&(s=H,h(s.object)),Z=p(C,O,D,k),Z&&f(C,O,D,k),k!==null&&t.update(k,e.ELEMENT_ARRAY_BUFFER),(Z||n)&&(n=!1,M(C,U,D,O),k!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return e.createVertexArray()}function h(C){return e.bindVertexArray(C)}function c(C){return e.deleteVertexArray(C)}function d(C,U,D,O){let k=O.wireframe===!0,Z=r[U.id];Z===void 0&&(Z={},r[U.id]=Z);let H=C.isInstancedMesh===!0?C.id:0,q=Z[H];q===void 0&&(q={},Z[H]=q);let z=q[D.id];z===void 0&&(z={},q[D.id]=z);let X=z[k];return X===void 0&&(X=u(l()),z[k]=X),X}function u(C){let U=[],D=[],O=[];for(let k=0;k<i;k++)U[k]=0,D[k]=0,O[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:D,attributeDivisors:O,object:C,attributes:{},index:null}}function p(C,U,D,O){let k=s.attributes,Z=U.attributes,H=0,q=D.getAttributes();for(let z in q)if(q[z].location>=0){let X=k[z],ne=Z[z];if(ne===void 0&&(z==="instanceMatrix"&&C.instanceMatrix&&(ne=C.instanceMatrix),z==="instanceColor"&&C.instanceColor&&(ne=C.instanceColor)),X===void 0||X.attribute!==ne||ne&&X.data!==ne.data)return!0;H++}return s.attributesNum!==H||s.index!==O}function f(C,U,D,O){let k={},Z=U.attributes,H=0,q=D.getAttributes();for(let z in q)if(q[z].location>=0){let X=Z[z];X===void 0&&(z==="instanceMatrix"&&C.instanceMatrix&&(X=C.instanceMatrix),z==="instanceColor"&&C.instanceColor&&(X=C.instanceColor));let ne={};ne.attribute=X,X&&X.data&&(ne.data=X.data),k[z]=ne,H++}s.attributes=k,s.attributesNum=H,s.index=O}function y(){let C=s.newAttributes;for(let U=0,D=C.length;U<D;U++)C[U]=0}function g(C){m(C,0)}function m(C,U){let D=s.newAttributes,O=s.enabledAttributes,k=s.attributeDivisors;D[C]=1,O[C]===0&&(e.enableVertexAttribArray(C),O[C]=1),k[C]!==U&&(e.vertexAttribDivisor(C,U),k[C]=U)}function x(){let C=s.newAttributes,U=s.enabledAttributes;for(let D=0,O=U.length;D<O;D++)U[D]!==C[D]&&(e.disableVertexAttribArray(D),U[D]=0)}function _(C,U,D,O,k,Z,H){H===!0?e.vertexAttribIPointer(C,U,D,k,Z):e.vertexAttribPointer(C,U,D,O,k,Z)}function M(C,U,D,O){y();let k=O.attributes,Z=D.getAttributes(),H=U.defaultAttributeValues;for(let q in Z){let z=Z[q];if(z.location>=0){let X=k[q];if(X===void 0&&(q==="instanceMatrix"&&C.instanceMatrix&&(X=C.instanceMatrix),q==="instanceColor"&&C.instanceColor&&(X=C.instanceColor)),X!==void 0){let ne=X.normalized,le=X.itemSize,J=t.get(X);if(J===void 0)continue;let $=J.buffer,fe=J.type,Ne=J.bytesPerElement,be=fe===e.INT||fe===e.UNSIGNED_INT||X.gpuType===ph;if(X.isInterleavedBufferAttribute){let Q=X.data,Fe=Q.isInterleavedBuffer===!0?Q.stride:Q.itemSize,vt=X.offset;if(Q.isInstancedInterleavedBuffer||Q.isInstancedBufferAttribute){for(let De=0;De<z.locationSize;De++)m(z.location+De,Q.meshPerAttribute);C.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let De=0;De<z.locationSize;De++)g(z.location+De);e.bindBuffer(e.ARRAY_BUFFER,$);for(let De=0;De<z.locationSize;De++)_(z.location+De,le/z.locationSize,fe,ne,Fe*Ne,(vt+le/z.locationSize*De)*Ne,be)}else{if(X.isInstancedBufferAttribute){for(let Q=0;Q<z.locationSize;Q++)m(z.location+Q,X.meshPerAttribute);C.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let Q=0;Q<z.locationSize;Q++)g(z.location+Q);e.bindBuffer(e.ARRAY_BUFFER,$);for(let Q=0;Q<z.locationSize;Q++)_(z.location+Q,le/z.locationSize,fe,ne,le*Ne,le/z.locationSize*Q*Ne,be)}}else if(H!==void 0){let ne=H[q];if(ne!==void 0)switch(ne.length){case 2:e.vertexAttrib2fv(z.location,ne);break;case 3:e.vertexAttrib3fv(z.location,ne);break;case 4:e.vertexAttrib4fv(z.location,ne);break;default:e.vertexAttrib1fv(z.location,ne)}}}}x()}function S(){A();for(let C in r){let U=r[C];for(let D in U){let O=U[D];for(let k in O){let Z=O[k];for(let H in Z)c(Z[H].object),delete Z[H];delete O[k]}}delete r[C]}}function w(C){if(r[C.id]===void 0)return;let U=r[C.id];for(let D in U){let O=U[D];for(let k in O){let Z=O[k];for(let H in Z)c(Z[H].object),delete Z[H];delete O[k]}}delete r[C.id]}function v(C){for(let U in r){let D=r[U];for(let O in D){let k=D[O];if(k[C.id]===void 0)continue;let Z=k[C.id];for(let H in Z)c(Z[H].object),delete Z[H];delete k[C.id]}}}function b(C){for(let U in r){let D=r[U],O=C.isInstancedMesh===!0?C.id:0,k=D[O];if(k!==void 0){for(let Z in k){let H=k[Z];for(let q in H)c(H[q].object),delete H[q];delete k[Z]}delete D[O],Object.keys(D).length===0&&delete r[U]}}}function A(){P(),n=!0,s!==a&&(s=a,h(s.object))}function P(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:A,resetDefaultState:P,dispose:S,releaseStatesOfGeometry:w,releaseStatesOfObject:b,releaseStatesOfProgram:v,initAttributes:y,enableAttribute:g,disableUnusedAttributes:x}}function My(e,t,i){let r;function a(l){r=l}function s(l,h){e.drawArrays(r,l,h),i.update(h,r,1)}function n(l,h,c){c!==0&&(e.drawArraysInstanced(r,l,h,c),i.update(h,r,c))}function o(l,h,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,l,0,h,0,c);let d=0;for(let u=0;u<c;u++)d+=h[u];i.update(d,r,1)}this.setMode=a,this.render=s,this.renderInstances=n,this.renderMultiDraw=o}function by(e,t,i,r){let a;function s(){if(a!==void 0)return a;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");a=e.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function n(v){return!(v!==ir&&r.convert(v)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let b=v===sr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==Ii&&v!==Li&&!b&&r.convert(v)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=i.precision!==void 0?i.precision:"highp",c=l(h);c!==h&&($e("WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let d=i.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=i.logarithmicDepthBuffer===!0&&d===!1;i.reversedDepthBuffer===!0&&d===!1&&$e("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),i.logarithmicDepthBuffer===!0&&d===!0&&$e("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),x=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),_=e.getParameter(e.MAX_VARYING_VECTORS),M=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),S=e.getParameter(e.MAX_SAMPLES),w=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:n,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:f,maxTextureSize:y,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:M,maxSamples:S,samples:w}}function wy(e){let t=this,i=null,r=0,a=!1,s=!1,n=new Ur,o=new rt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||r!==0||a;return a=u,r=d.length,p},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){i=c(d,u,0)},this.setState=function(d,u,p){let f=d.clippingPlanes,y=d.clipIntersection,g=d.clipShadows,m=e.get(d);if(!a||f===null||f.length===0||s&&!g)s?c(null):h();else{let x=s?0:r,_=x*4,M=m.clippingState||null;l.value=M,M=c(f,u,_,p);for(let S=0;S!==_;++S)M[S]=i[S];m.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=x}};function h(){l.value!==i&&(l.value=i,l.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function c(d,u,p,f){let y=d!==null?d.length:0,g=null;if(y!==0){if(g=l.value,f!==!0||g===null){let m=p+y*4,x=u.matrixWorldInverse;o.getNormalMatrix(x),(g===null||g.length<m)&&(g=new Float32Array(m));for(let _=0,M=p;_!==y;++_,M+=4)n.copy(d[_]).applyMatrix4(x,o),n.normal.toArray(g,M),g[M+3]=n.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}var _u=256,Sy=3,Ey=20,mp=256,gp=16,Ty=3,Ay=new I,Ry=new Qe,oo=class yp{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new pp(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,i=0,r=.1,a=100,s={}){let{size:n=256,position:o=Ay}=s,l=this._renderer;this._setSize(n);let h=this._allocateTarget(),c=this._getSourceTarget(!0);i>0&&(c.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,f=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(Ry));let g=new Ph(r,a,c);return g.position.copy(o),g.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=f,t.background=y,i>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(h,i)),this._applyPMREM(h),h}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,i){return i>0?1-Math.sqrt(1-t/i):0}_setSize(t){this._cubeSize=Math.max(_u,lh(t))}_fromTexture(t,i){t.mapping===Dr||t.mapping===ra?this._setSize(t.image.length===0?_u:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let r=i||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(r),r}_allocateTarget(){let t=this._cubeSize,i=no(t,!1,!1),r=Math.log2(t)-Sy;for(let a=0;a<=r;a++)i.texture.mipmaps.push({width:t>>a,height:t>>a});return i.texture.name="PMREM",i.texture.isPMREMTexture=!0,i}_getSourceTarget(t=!1){let i=this._cubeSize,r=this._sourceTarget;return(r===null||r.width!==i||t&&r.depthBuffer===!1)&&(r!==null&&r.dispose(),this._sourceTarget=no(i,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Cy(),this._integrationMaterial=Py());let i=this._cubeSize,r=t.texture.mipmaps.length-1,a=this._ggxMaterial.uniforms;a.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(i/gp);for(let n=0;n<=r;n++){let o=yp.lodToRoughness(n,r);if(n>r-Ty)s.roughness.value=o,this._cubeMapGenerator.render(t,n,this._integrationMaterial);else{let l=o>0?Math.log2(i)+.5*Math.log2(6/(mp*Math.pow(o,4)))+.5:0;a.roughness.value=o,a.lodBias.value=l,this._cubeMapGenerator.render(t,n,this._ggxMaterial)}}}_blur(t,i){this._blurMaterial===null&&(this._blurMaterial=Iy());let r=this._blurMaterial,a=r.uniforms,s=this._sourceTarget;a.sigma.value=Math.min(i,Math.PI)/Math.SQRT2,a.envMap.value=s.texture,this._cubeMapGenerator.render(t,0,r),a.envMap.value=t.texture,this._cubeMapGenerator.render(s,0,r)}};function Cy(){return ja("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${mp}u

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
	`)}function Py(){return ja("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:gp}},`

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
	`)}function Iy(){return ja("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ey}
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
	`)}function Ly(e){let t=new WeakMap,i=new WeakMap,r=null;function a(u,p=!1){return u==null?null:p?n(u):s(u)}function s(u){if(u&&u.isTexture){let p=u.mapping;if(p===Da||p===Bn)if(t.has(u)){let f=t.get(u).texture;return o(f,u.mapping)}else{let f=u.image;if(f&&f.height>0){let y=new Nh(f.height);return y.fromEquirectangularTexture(e,u),t.set(u,y),u.addEventListener("dispose",h),o(y.texture,u.mapping)}else return null}}return u}function n(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,f=p===Da||p===Bn,y=p===Dr||p===ra;if(f||y){let g=i.get(u),m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return r===null&&(r=new oo(e)),g=f?r.fromEquirectangular(u,g):r.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,i.set(u,g),g.texture;if(g!==void 0)return g.texture;{let x=u.image;return f&&x&&x.height>0||y&&x&&l(x)?(r===null&&(r=new oo(e)),g=f?r.fromEquirectangular(u):r.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,i.set(u,g),u.addEventListener("dispose",c),g.texture):null}}}return u}function o(u,p){return p===Da?u.mapping=Dr:p===Bn&&(u.mapping=ra),u}function l(u){let p=0,f=6;for(let y=0;y<f;y++)u[y]!==void 0&&p++;return p===f}function h(u){let p=u.target;p.removeEventListener("dispose",h);let f=t.get(p);f!==void 0&&(t.delete(p),f.dispose())}function c(u){let p=u.target;p.removeEventListener("dispose",c);let f=i.get(p);f!==void 0&&(i.delete(p),f.dispose())}function d(){t=new WeakMap,i=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:a,dispose:d}}function Ny(e){let t={};function i(r){if(t[r]!==void 0)return t[r];let a=e.getExtension(r);return t[r]=a,a}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){let a=i(r);return a===null&&Mr("WebGLRenderer: "+r+" extension not supported."),a}}}function zy(e,t,i,r){let a={},s=new WeakMap,n=new FinalizationRegistry(f=>delete a[f]);function o(f){l(f.target)}function l(f){f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete a[f.id],n.unregister(f);let y=s.get(f);y&&(t.remove(y),s.delete(f)),r.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,i.memory.geometries--}function h(f,y){return a[y.id]!==void 0||(y.addEventListener("dispose",o),a[y.id]=new WeakRef(y),n.register(y,y.id,y),i.memory.geometries++),y}function c(f){let y=f.attributes;for(let g in y)t.update(y[g],e.ARRAY_BUFFER)}function d(f){let y=f.index,g=f.attributes.position,m=0;if(g===void 0)return;let x=y!==null?y.count:g.count-1,_=g.count>=65535?yd:gd,M=new _(Math.ceil(x/3)*6,1),S=M.array;if(y!==null){let v=y.array;m=y.version;for(let b=0,A=0;b<x;b+=3){let P=v[b+0],C=v[b+1],U=v[b+2];S[A++]=P,S[A++]=C,S[A++]=C,S[A++]=U,S[A++]=U,S[A++]=P}}else{m=g.version;for(let v=0,b=0;v<x;v+=3){let A=v+0,P=v+1,C=v+2;S[b++]=A,S[b++]=P,S[b++]=P,S[b++]=C,S[b++]=C,S[b++]=A}}M.version=m;let w=s.get(f);w&&t.remove(w),s.set(f,M)}function u(f){let y=s.get(f);if(y){let g=f.index;g!==null&&y.version<g.version&&d(f)}else d(f);return s.get(f)}function p(){for(let f in a){let y=a[f].deref();y!==void 0&&l(y)}}return{get:h,update:c,getWireframeAttribute:u,dispose:p}}function Uy(e,t,i){let r;function a(d){r=d}let s,n;function o(d){s=d.type,n=d.bytesPerElement}function l(d,u){e.drawElements(r,u,s,d*n),i.update(u,r,1)}function h(d,u,p){p!==0&&(e.drawElementsInstanced(r,u,s,d*n,p),i.update(u,r,p))}function c(d,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,u,0,s,d,0,p);let f=0;for(let y=0;y<p;y++)f+=u[y];i.update(f,r,1)}this.setMode=a,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c}function Dy(e){let t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(s,n,o){switch(i.calls++,n){case e.TRIANGLES:i.triangles+=o*(s/3);break;case e.LINES:i.lines+=o*(s/2);break;case e.LINE_STRIP:i.lines+=o*(s-1);break;case e.LINE_LOOP:i.lines+=o*s;break;case e.POINTS:i.points+=o*s;break;default:Ke("WebGLInfo: Unknown draw mode:",n);break}}function a(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:a,update:r}}function Oy(e,t,i){let r=new WeakMap,a=new Pt;function s(n,o,l){let h=n.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=c!==void 0?c.length:0,u=r.get(o);if(u===void 0||u.count!==d){let p=function(){b.dispose(),r.delete(o),o.removeEventListener("dispose",p)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,y=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],M=0;f===!0&&(M=1),y===!0&&(M=2),g===!0&&(M=3);let S=o.attributes.position.count*M,w=1;S>t.maxTextureSize&&(w=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let v=new Float32Array(S*w*4*d),b=new od(v,S,w,d);b.type=Li,b.needsUpdate=!0;let A=M*4;for(let P=0;P<d;P++){let C=m[P],U=x[P],D=_[P],O=S*w*4*P;for(let k=0;k<C.count;k++){let Z=k*A;f===!0&&(a.fromBufferAttribute(C,k),v[O+Z+0]=a.x,v[O+Z+1]=a.y,v[O+Z+2]=a.z,v[O+Z+3]=0),y===!0&&(a.fromBufferAttribute(U,k),v[O+Z+4]=a.x,v[O+Z+5]=a.y,v[O+Z+6]=a.z,v[O+Z+7]=0),g===!0&&(a.fromBufferAttribute(D,k),v[O+Z+8]=a.x,v[O+Z+9]=a.y,v[O+Z+10]=a.z,v[O+Z+11]=D.itemSize===4?a.w:1)}}u={count:d,texture:b,size:new ae(S,w)},r.set(o,u),o.addEventListener("dispose",p)}if(n.isInstancedMesh===!0&&n.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",n.morphTexture,i);else{let p=0;for(let y=0;y<h.length;y++)p+=h[y];let f=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(e,"morphTargetBaseInfluence",f),l.getUniforms().setValue(e,"morphTargetInfluences",h)}l.getUniforms().setValue(e,"morphTargetsTexture",u.texture,i),l.getUniforms().setValue(e,"morphTargetsTextureSize",u.size)}return{update:s}}function ky(e,t,i,r,a){let s=new WeakMap;function n(h){let c=a.render.frame,d=h.geometry,u=t.get(h,d);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),s.get(h)!==c&&(i.update(h.instanceMatrix,e.ARRAY_BUFFER),h.instanceColor!==null&&i.update(h.instanceColor,e.ARRAY_BUFFER),s.set(h,c))),h.isSkinnedMesh){let p=h.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return u}function o(){s=new WeakMap}function l(h){let c=h.target;c.removeEventListener("dispose",l),r.releaseStatesOfObject(c),i.remove(c.instanceMatrix),c.instanceColor!==null&&i.remove(c.instanceColor)}return{update:n,dispose:o}}var Fy={[Hu]:"LINEAR_TONE_MAPPING",[Vu]:"REINHARD_TONE_MAPPING",[Wu]:"CINEON_TONE_MAPPING",[lo]:"ACES_FILMIC_TONE_MAPPING",[Xu]:"AGX_TONE_MAPPING",[qu]:"NEUTRAL_TONE_MAPPING",[ju]:"CUSTOM_TONE_MAPPING"};function By(e,t,i,r,a,s){let n=new rr(t,i,{type:e,depthBuffer:a,stencilBuffer:s,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,h=null,c=new At;c.setAttribute("position",new Ze([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Ze([0,2,0,0,2,0],2));let d=new a0({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new pt(c,d),p=new cp(-1,1,1,-1,0,1),f=null,y=null,g=!1,m,x=null,_=[],M=!1,S=performance.now();this.setSize=function(w,v){n.setSize(w,v),o!==null&&o.setSize(w,v),l!==null&&l.setSize(w,v);for(let b=0;b<_.length;b++){let A=_[b];A.setSize&&A.setSize(w,v)}},this.setEffects=function(w){_=w,M=_.length>0&&_[0].isRenderPass===!0;let v=n.width,b=n.height;_.length>0&&o===null&&(o=new rr(v,b,{type:sr,depthBuffer:!1,stencilBuffer:!1}),l=new rr(v,b,{type:sr,depthBuffer:!1,stencilBuffer:!1}));let A=a===!0&&_.some(P=>P.needsDepthTexture===!0);A!==(n.depthTexture!==null)&&(A===!0&&h===null&&(h=new Ha(v,b),s===!0&&(h.format=xr,h.type=Fa)),n.dispose(),n.depthTexture=A?h:null,n.resolveDepthBuffer=A,n.storeMultisampledDepthBuffer=A);for(let P=0;P<_.length;P++){let C=_[P];C.setSize&&C.setSize(v,b),A&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(h)}},this.begin=function(w,v){if(g||w.toneMapping===br&&_.length===0)return!1;if(x=v,v!==null){let b=v.width,A=v.height;(n.width!==b||n.height!==A)&&this.setSize(b,A)}return M===!1&&w.setRenderTarget(n),m=w.toneMapping,w.toneMapping=br,!0},this.hasRenderPass=function(){return M},this.end=function(w){w.toneMapping=m,g=!0;let v=performance.now(),b=(v-S)/1e3;S=v;let A=n,P=o;for(let C=0;C<_.length;C++){let U=_[C];U.enabled!==!1&&(U.render(w,P,A,b),U.needsSwap!==!1&&(A=P,P=P===o?l:o))}if(f!==w.outputColorSpace||y!==w.toneMapping){f=w.outputColorSpace,y=w.toneMapping,d.defines={},_t.getTransfer(f)===Ct&&(d.defines.SRGB_TRANSFER="");let C=Fy[y];C&&(d.defines[C]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=A.texture,w.setRenderTarget(x),w.render(u,p),x=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){n.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),c.dispose(),d.dispose()}}var vp=new Oi,xp=new Ha(1,1),_p=new Rd(1),Mp=new od,bp=new jf,wp=new Ad,Mu=[],bu=[],wu=new Float32Array(16),Su=new Float32Array(9),Eu=new Float32Array(4);function Xa(e,t,i){let r=e[0];if(r<=0||r>0)return e;let a=t*i,s=Mu[a];if(s===void 0&&(s=new Float32Array(a),Mu[a]=s),t!==0){r.toArray(s,0);for(let n=1,o=0;n!==t;++n)o+=i,e[n].toArray(s,o)}return s}function ei(e,t){if(e.length!==t.length)return!1;for(let i=0,r=e.length;i<r;i++)if(e[i]!==t[i])return!1;return!0}function ti(e,t){for(let i=0,r=t.length;i<r;i++)e[i]=t[i]}function mo(e,t){let i=bu[t];i===void 0&&(i=new Int32Array(t),bu[t]=i);for(let r=0;r!==t;++r)i[r]=e.allocateTextureUnit();return i}function Gy(e,t){let i=this.cache;i[0]!==t&&(e.uniform1f(this.addr,t),i[0]=t)}function Hy(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(ei(i,t))return;e.uniform2fv(this.addr,t),ti(i,t)}}function Vy(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(ei(i,t))return;e.uniform3fv(this.addr,t),ti(i,t)}}function Wy(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(ei(i,t))return;e.uniform4fv(this.addr,t),ti(i,t)}}function jy(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(ei(i,t))return;e.uniformMatrix2fv(this.addr,!1,t),ti(i,t)}else{if(ei(i,r))return;Eu.set(r),e.uniformMatrix2fv(this.addr,!1,Eu),ti(i,r)}}function Xy(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(ei(i,t))return;e.uniformMatrix3fv(this.addr,!1,t),ti(i,t)}else{if(ei(i,r))return;Su.set(r),e.uniformMatrix3fv(this.addr,!1,Su),ti(i,r)}}function qy(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(ei(i,t))return;e.uniformMatrix4fv(this.addr,!1,t),ti(i,t)}else{if(ei(i,r))return;wu.set(r),e.uniformMatrix4fv(this.addr,!1,wu),ti(i,r)}}function Yy(e,t){let i=this.cache;t=Number(t),i[0]!==t&&(e.uniform1i(this.addr,t),i[0]=t)}function Zy(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(ei(i,t))return;e.uniform2iv(this.addr,t),ti(i,t)}}function Jy(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(ei(i,t))return;e.uniform3iv(this.addr,t),ti(i,t)}}function Ky(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(ei(i,t))return;e.uniform4iv(this.addr,t),ti(i,t)}}function $y(e,t){let i=this.cache;i[0]!==t&&(e.uniform1ui(this.addr,t),i[0]=t)}function Qy(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(ei(i,t))return;e.uniform2uiv(this.addr,t),ti(i,t)}}function ev(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(ei(i,t))return;e.uniform3uiv(this.addr,t),ti(i,t)}}function tv(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(ei(i,t))return;e.uniform4uiv(this.addr,t),ti(i,t)}}function go(e){return e.version===0&&(e.compareFunction=id,e.needsUpdate=!0),e}function iv(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a);let s;this.type===e.SAMPLER_2D_SHADOW?s=go(xp):s=vp,i.setTexture2D(t||s,a)}function rv(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture3D(t||bp,a)}function av(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a);let s;this.type===e.SAMPLER_CUBE_SHADOW?s=go(_p):s=wp,i.setTextureCube(t||s,a)}function sv(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture2DArray(t||Mp,a)}function nv(e){switch(e){case 5126:return Gy;case 35664:return Hy;case 35665:return Vy;case 35666:return Wy;case 35674:return jy;case 35675:return Xy;case 35676:return qy;case 5124:case 35670:return Yy;case 35667:case 35671:return Zy;case 35668:case 35672:return Jy;case 35669:case 35673:return Ky;case 5125:return $y;case 36294:return Qy;case 36295:return ev;case 36296:return tv;case 35678:case 36198:case 36298:case 36306:case 35682:return iv;case 35679:case 36299:case 36307:return rv;case 35680:case 36300:case 36308:case 36293:return av;case 36289:case 36303:case 36311:case 36292:return sv}}function ov(e,t){e.uniform1fv(this.addr,t)}function lv(e,t){let i=Xa(t,this.size,2);e.uniform2fv(this.addr,i)}function hv(e,t){let i=Xa(t,this.size,3);e.uniform3fv(this.addr,i)}function cv(e,t){let i=Xa(t,this.size,4);e.uniform4fv(this.addr,i)}function uv(e,t){let i=Xa(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,i)}function dv(e,t){let i=Xa(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,i)}function pv(e,t){let i=Xa(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,i)}function fv(e,t){e.uniform1iv(this.addr,t)}function mv(e,t){e.uniform2iv(this.addr,t)}function gv(e,t){e.uniform3iv(this.addr,t)}function yv(e,t){e.uniform4iv(this.addr,t)}function vv(e,t){e.uniform1uiv(this.addr,t)}function xv(e,t){e.uniform2uiv(this.addr,t)}function _v(e,t){e.uniform3uiv(this.addr,t)}function Mv(e,t){e.uniform4uiv(this.addr,t)}function bv(e,t,i){let r=this.cache,a=t.length,s=mo(i,a);ei(r,s)||(e.uniform1iv(this.addr,s),ti(r,s));let n;this.type===e.SAMPLER_2D_SHADOW?n=go(xp):n=vp;for(let o=0;o!==a;++o)i.setTexture2D(t[o]||n,s[o])}function wv(e,t,i){let r=this.cache,a=t.length,s=mo(i,a);ei(r,s)||(e.uniform1iv(this.addr,s),ti(r,s));for(let n=0;n!==a;++n)i.setTexture3D(t[n]||bp,s[n])}function Sv(e,t,i){let r=this.cache,a=t.length,s=mo(i,a);ei(r,s)||(e.uniform1iv(this.addr,s),ti(r,s));let n;this.type===e.SAMPLER_CUBE_SHADOW?n=go(_p):n=wp;for(let o=0;o!==a;++o)i.setTextureCube(t[o]||n,s[o])}function Ev(e,t,i){let r=this.cache,a=t.length,s=mo(i,a);ei(r,s)||(e.uniform1iv(this.addr,s),ti(r,s));for(let n=0;n!==a;++n)i.setTexture2DArray(t[n]||Mp,s[n])}function Tv(e){switch(e){case 5126:return ov;case 35664:return lv;case 35665:return hv;case 35666:return cv;case 35674:return uv;case 35675:return dv;case 35676:return pv;case 5124:case 35670:return fv;case 35667:case 35671:return mv;case 35668:case 35672:return gv;case 35669:case 35673:return yv;case 5125:return vv;case 36294:return xv;case 36295:return _v;case 36296:return Mv;case 35678:case 36198:case 36298:case 36306:case 35682:return bv;case 35679:case 36299:case 36307:return wv;case 35680:case 36300:case 36308:case 36293:return Sv;case 36289:case 36303:case 36311:case 36292:return Ev}}var Av=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=nv(t.type)}},Rv=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Tv(t.type)}},Cv=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,s=r.length;a!==s;++a){let n=r[a];n.setValue(e,t[n.id],i)}}},_l=/(\w+)(\])?(\[|\.)?/g;function Tu(e,t){e.seq.push(t),e.map[t.id]=t}function Pv(e,t,i){let r=e.name,a=r.length;for(_l.lastIndex=0;;){let s=_l.exec(r),n=_l.lastIndex,o=s[1],l=s[2]==="]",h=s[3];if(l&&(o=o|0),h===void 0||h==="["&&n+2===a){Tu(i,h===void 0?new Av(o,e,t):new Rv(o,e,t));break}else{let c=i.map[o];c===void 0&&(c=new Cv(o),Tu(i,c)),i=c}}}var qn=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let n=e.getActiveUniform(t,s),o=e.getUniformLocation(t,n.name);Pv(n,o,this)}let r=[],a=[];for(let s of this.seq)s.type===e.SAMPLER_2D_SHADOW||s.type===e.SAMPLER_CUBE_SHADOW||s.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(s):a.push(s);r.length>0&&(this.seq=r.concat(a))}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,s=t.length;a!==s;++a){let n=t[a],o=i[n.id];o.needsUpdate!==!1&&n.setValue(e,o.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let s=e[r];s.id in t&&i.push(s)}return i}};function Au(e,t,i){let r=e.createShader(t);return e.shaderSource(r,i),e.compileShader(r),r}var Iv=37297,Lv=0;function Nv(e,t){let i=e.split(`
`),r=[],a=Math.max(t-6,0),s=Math.min(t+6,i.length);for(let n=a;n<s;n++){let o=n+1;r.push(`${o===t?">":" "} ${o}: ${i[n]}`)}return r.join(`
`)}var Ru=new rt;function zv(e){_t._getMatrix(Ru,_t.workingColorSpace,e);let t=`mat3( ${Ru.elements.map(i=>i.toFixed(4))} )`;switch(_t.getTransfer(e)){case $n:return[t,"LinearTransferOETF"];case Ct:return[t,"sRGBTransferOETF"];default:return $e("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Cu(e,t,i){let r=e.getShaderParameter(t,e.COMPILE_STATUS),a=(e.getShaderInfoLog(t)||"").trim();if(r&&a==="")return"";let s=/ERROR: 0:(\d+)/.exec(a);if(s){let n=parseInt(s[1]);return i.toUpperCase()+`

`+a+`

`+Nv(e.getShaderSource(t),n)}else return a}function Uv(e,t){let i=zv(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${i[1]}( vec4( ${i[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Dv={[Hu]:"Linear",[Vu]:"Reinhard",[Wu]:"Cineon",[lo]:"ACESFilmic",[Xu]:"AgX",[qu]:"Neutral",[ju]:"Custom"};function Ov(e,t){let i=Dv[t];return i===void 0?($e("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}var Fn=new I;function kv(){_t.getLuminanceCoefficients(Fn);let e=Fn.x.toFixed(4),t=Fn.y.toFixed(4),i=Fn.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Fv(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vs).join(`
`)}function Bv(e){let t=[];for(let i in e){let r=e[i];r!==!1&&t.push("#define "+i+" "+r)}return t.join(`
`)}function Gv(e,t){let i={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let a=0;a<r;a++){let s=e.getActiveAttrib(t,a),n=s.name,o=1;s.type===e.FLOAT_MAT2&&(o=2),s.type===e.FLOAT_MAT3&&(o=3),s.type===e.FLOAT_MAT4&&(o=4),i[n]={type:s.type,location:e.getAttribLocation(t,n),locationSize:o}}return i}function vs(e){return e!==""}function Pu(e,t){let i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Iu(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Hv=/^[ \t]*#include +<([\w\d./]+)>/gm;function dh(e){return e.replace(Hv,Vv)}function Vv(e,t){let i=ct[t];if(i===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return dh(i)}var Wv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lu(e){return e.replace(Wv,jv)}function jv(e,t,i,r){let a="";for(let s=parseInt(t);s<parseInt(i);s++)a+=r.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return a}function Nu(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Xv={[za]:"SHADOWMAP_TYPE_PCF",[gs]:"SHADOWMAP_TYPE_VSM"};function qv(e){return Xv[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Yv={[ra]:"ENVMAP_MODE_REFRACTION"};function Zv(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":Yv[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Jv={[Gu]:"ENVMAP_BLENDING_MULTIPLY",[bf]:"ENVMAP_BLENDING_MIX",[wf]:"ENVMAP_BLENDING_ADD"};function Kv(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":Jv[e.combine]||"ENVMAP_BLENDING_NONE"}function $v(e,t,i,r){let a=e.getContext(),s=i.defines,n=i.vertexShader,o=i.fragmentShader,l=qv(i),h=i.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=Zv(i),d=Kv(i),u=Fv(i),p=Bv(s),f=a.createProgram(),y,g,m=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(y=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,p].filter(vs).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,p].filter(vs).join(`
`),g.length>0&&(g+=`
`)):(y=[Nu(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,p,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+c:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+i.diffuseRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vs).join(`
`),g=[Nu(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,p,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+h:"",i.envMap?"#define "+c:"",i.envMap?"#define "+d:"",i.envMapPMREM?"#define ENVMAP_MAX_LOD "+i.envMapMaxLod+".0":"",i.envMapPMREM?"#define ENVMAP_SIZE "+i.envMapSize+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==br?"#define TONE_MAPPING":"",i.toneMapping!==br?ct.tonemapping_pars_fragment:"",i.toneMapping!==br?Ov("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,Uv("linearToOutputTexel",i.outputColorSpace),kv(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(vs).join(`
`)),n=dh(n),n=Pu(n,i),n=Iu(n,i),o=dh(o),o=Pu(o,i),o=Iu(o,i),n=Lu(n),o=Lu(o),i.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",i.glslVersion===bc?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===bc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=m+y+n,_=m+g+o,M=Au(a,a.VERTEX_SHADER,x),S=Au(a,a.FRAGMENT_SHADER,_);a.attachShader(f,M),a.attachShader(f,S),i.index0AttributeName!==void 0?a.bindAttribLocation(f,0,i.index0AttributeName):i.hasPositionAttribute===!0&&a.bindAttribLocation(f,0,"position"),a.linkProgram(f);function w(P){if(e.debug.checkShaderErrors){let C=a.getProgramInfoLog(f)||"",U=a.getShaderInfoLog(M)||"",D=a.getShaderInfoLog(S)||"",O=C.trim(),k=U.trim(),Z=D.trim(),H=!0,q=!0;if(a.getProgramParameter(f,a.LINK_STATUS)===!1)if(H=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,f,M,S);else{let z=Cu(a,M,"vertex"),X=Cu(a,S,"fragment");Ke("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(f,a.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+O+`
`+z+`
`+X)}else O!==""?$e("WebGLProgram: Program Info Log:",O):(k===""||Z==="")&&(q=!1);q&&(P.diagnostics={runnable:H,programLog:O,vertexShader:{log:k,prefix:y},fragmentShader:{log:Z,prefix:g}})}a.deleteShader(M),a.deleteShader(S),v=new qn(a,f),b=Gv(a,f)}let v;this.getUniforms=function(){return v===void 0&&w(this),v};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let A=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=a.getProgramParameter(f,Iv)),A},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(f),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=Lv++,this.cacheKey=t,this.usedTimes=1,this.program=f,this.vertexShader=M,this.fragmentShader=S,this}var Qv=0,ex=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new tx(e),t.set(e,i)),i}},tx=class{constructor(e){this.id=Qv++,this.code=e,this.usedTimes=0}};function ix(e){return e===aa||e===Yn||e===Zn}function rx(e,t,i,r,a,s){let n=new cd,o=new ex,l=new Set,h=[],c=new Map,d=r.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){return l.add(v),v===0?"uv":`uv${v}`}function f(v,b,A,P,C,U){let D=P.fog,O=C.geometry,k=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?P.environment:null,Z=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,H=t.get(v.envMap||k,Z),q=u[v.type],z=r.precision;v.precision!==null&&(z=r.getMaxPrecision(v.precision),z!==v.precision&&$e("WebGLProgram.getParameters:",v.precision,"not supported, using",z,"instead."));let X=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ne=X!==void 0?X.length:0,le=0;O.morphAttributes.position!==void 0&&(le=1),O.morphAttributes.normal!==void 0&&(le=2),O.morphAttributes.color!==void 0&&(le=3);let J,$,fe,Ne;if(q){let Te=er[q];J=Te.vertexShader,$=Te.fragmentShader}else{J=v.vertexShader,$=v.fragmentShader;let Te=o.getVertexShaderStage(v),Mt=o.getFragmentShaderStage(v);o.update(v,Te,Mt),fe=Te.id,Ne=Mt.id}let be=e.getRenderTarget(),Q=e.state.buffers.depth.getReversed(),Fe=C.isInstancedMesh===!0,vt=C.isBatchedMesh===!0,De=!!v.map,Nt=!!v.matcap,he=!!H,pe=he&&H.isPMREMTexture===!0,ce=!!v.aoMap,Re=!!v.lightMap,ze=!!v.bumpMap&&v.wireframe===!1,Be=!!v.normalMap,We=!!v.displacementMap,ft=!!v.emissiveMap,mt=!!v.metalnessMap,Et=!!v.roughnessMap,B=v.anisotropy>0,ni=v.clearcoat>0,nt=v.diffuseRoughness>0,Jt=v.dispersion>0,me=v.retroreflectivity>0,Rt=v.iridescence>0,Je=v.sheen>0,tt=v.transmission>0,Qt=B&&!!v.anisotropyMap,R=ni&&!!v.clearcoatMap,E=ni&&!!v.clearcoatNormalMap,W=ni&&!!v.clearcoatRoughnessMap,ie=nt&&!!v.diffuseRoughnessMap,K=Rt&&!!v.iridescenceMap,ve=Rt&&!!v.iridescenceThicknessMap,ye=Je&&!!v.sheenColorMap,G=Je&&!!v.sheenRoughnessMap,re=!!v.specularMap,Ee=!!v.specularColorMap,je=!!v.specularIntensityMap,N=tt&&!!v.transmissionMap,se=tt&&!!v.thicknessMap,ee=!!v.gradientMap,de=!!v.alphaMap,Ie=v.alphaTest>0,we=!!v.alphaHash,te=!!v.extensions,qe=br;v.toneMapped&&(be===null||be.isXRRenderTarget===!0)&&(qe=e.toneMapping);let gt=pe?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Ye={shaderID:q,shaderType:v.type,shaderName:v.name,vertexShader:J,fragmentShader:$,defines:v.defines,customVertexShaderID:fe,customFragmentShaderID:Ne,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:z,batching:vt,batchingColor:vt&&C._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&C.instanceColor!==null,instancingMorph:Fe&&C.morphTexture!==null,outputColorSpace:be===null?e.outputColorSpace:be.isXRRenderTarget===!0?be.texture.colorSpace:_t.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:De,matcap:Nt,envMap:he,envMapMode:he&&H.mapping,envMapPMREM:pe,envMapMaxLod:pe?gt.length-1:null,envMapSize:pe?gt[0].width:null,aoMap:ce,lightMap:Re,bumpMap:ze,normalMap:Be,displacementMap:We,emissiveMap:ft,normalMapObjectSpace:Be&&v.normalMapType===Tf,normalMapTangentSpace:Be&&v.normalMapType===oh,packedNormalMap:Be&&v.normalMapType===oh&&ix(v.normalMap.format),metalnessMap:mt,roughnessMap:Et,anisotropy:B,anisotropyMap:Qt,clearcoat:ni,clearcoatMap:R,clearcoatNormalMap:E,clearcoatRoughnessMap:W,diffuseRoughness:nt,diffuseRoughnessMap:ie,dispersion:Jt,retroreflection:me,iridescence:Rt,iridescenceMap:K,iridescenceThicknessMap:ve,sheen:Je,sheenColorMap:ye,sheenRoughnessMap:G,specularMap:re,specularColorMap:Ee,specularIntensityMap:je,transmission:tt,transmissionMap:N,thicknessMap:se,gradientMap:ee,opaque:v.transparent===!1&&v.blending===xs&&v.alphaToCoverage===!1,alphaMap:de,alphaTest:Ie,alphaHash:we,combine:v.combine,mapUv:De&&p(v.map.channel),aoMapUv:ce&&p(v.aoMap.channel),lightMapUv:Re&&p(v.lightMap.channel),bumpMapUv:ze&&p(v.bumpMap.channel),normalMapUv:Be&&p(v.normalMap.channel),displacementMapUv:We&&p(v.displacementMap.channel),emissiveMapUv:ft&&p(v.emissiveMap.channel),metalnessMapUv:mt&&p(v.metalnessMap.channel),roughnessMapUv:Et&&p(v.roughnessMap.channel),anisotropyMapUv:Qt&&p(v.anisotropyMap.channel),clearcoatMapUv:R&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:E&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&p(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ie&&p(v.diffuseRoughnessMap.channel),iridescenceMapUv:K&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:G&&p(v.sheenRoughnessMap.channel),specularMapUv:re&&p(v.specularMap.channel),specularColorMapUv:Ee&&p(v.specularColorMap.channel),specularIntensityMapUv:je&&p(v.specularIntensityMap.channel),transmissionMapUv:N&&p(v.transmissionMap.channel),thicknessMapUv:se&&p(v.thicknessMap.channel),alphaMapUv:de&&p(v.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Be||B),vertexNormals:!!O.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!O.attributes.uv&&(De||de),fog:!!D,useFog:v.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||O.attributes.normal===void 0&&Be===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Q,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:le,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(Te=>Te.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:e.shadowMap.enabled&&A.length>0,shadowMapType:e.shadowMap.type,toneMapping:qe,decodeVideoTexture:De&&v.map.isVideoTexture===!0&&_t.getTransfer(v.map.colorSpace)===Ct,decodeVideoTextureEmissive:ft&&v.emissiveMap.isVideoTexture===!0&&_t.getTransfer(v.emissiveMap.colorSpace)===Ct,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Mi,flipSided:v.side===di,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:te&&v.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(te&&v.extensions.multiDraw===!0||vt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ye.vertexUv1s=l.has(1),Ye.vertexUv2s=l.has(2),Ye.vertexUv3s=l.has(3),l.clear(),Ye}function y(v){let b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(let A in v.defines)b.push(A),b.push(v.defines[A]);return v.isRawShaderMaterial===!1&&(g(b,v),m(b,v)),b.push(v.customProgramCacheKey),b.join()}function g(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapPMREM),v.push(b.envMapMaxLod),v.push(b.envMapSize),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.diffuseRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.numSunLights),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numSunLightShadows),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbeGrids),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function m(v,b){n.disableAll(),b.instancing&&n.enable(0),b.instancingColor&&n.enable(1),b.instancingMorph&&n.enable(2),b.matcap&&n.enable(3),b.envMap&&n.enable(4),b.normalMapObjectSpace&&n.enable(5),b.normalMapTangentSpace&&n.enable(6),b.clearcoat&&n.enable(7),b.iridescence&&n.enable(8),b.alphaTest&&n.enable(9),b.vertexColors&&n.enable(10),b.vertexAlphas&&n.enable(11),b.vertexUv1s&&n.enable(12),b.vertexUv2s&&n.enable(13),b.vertexUv3s&&n.enable(14),b.vertexTangents&&n.enable(15),b.anisotropy&&n.enable(16),b.alphaHash&&n.enable(17),b.batching&&n.enable(18),b.dispersion&&n.enable(19),b.retroreflection&&n.enable(24),b.diffuseRoughness&&n.enable(25),b.batchingColor&&n.enable(20),b.gradientMap&&n.enable(21),b.packedNormalMap&&n.enable(22),b.vertexNormals&&n.enable(23),v.push(n.mask),n.disableAll(),b.fog&&n.enable(0),b.useFog&&n.enable(1),b.flatShading&&n.enable(2),b.logarithmicDepthBuffer&&n.enable(3),b.reversedDepthBuffer&&n.enable(4),b.skinning&&n.enable(5),b.morphTargets&&n.enable(6),b.morphNormals&&n.enable(7),b.morphColors&&n.enable(8),b.premultipliedAlpha&&n.enable(9),b.shadowMapEnabled&&n.enable(10),b.doubleSided&&n.enable(11),b.flipSided&&n.enable(12),b.useDepthPacking&&n.enable(13),b.dithering&&n.enable(14),b.transmission&&n.enable(15),b.sheen&&n.enable(16),b.opaque&&n.enable(17),b.pointsUvs&&n.enable(18),b.decodeVideoTexture&&n.enable(19),b.decodeVideoTextureEmissive&&n.enable(20),b.alphaToCoverage&&n.enable(21),b.numLightProbeGrids>0&&n.enable(22),b.hasPositionAttribute&&n.enable(23),v.push(n.mask)}function x(v){let b=u[v.type],A;if(b){let P=er[b];A=t0.clone(P.uniforms)}else A=v.uniforms;return A}function _(v,b){let A=c.get(b);return A!==void 0?++A.usedTimes:(A=new $v(e,b,v,a),h.push(A),c.set(b,A)),A}function M(v){if(--v.usedTimes===0){let b=h.indexOf(v);h[b]=h[h.length-1],h.pop(),c.delete(v.cacheKey),v.destroy()}}function S(v){o.remove(v)}function w(){o.dispose()}return{getParameters:f,getProgramCacheKey:y,getUniforms:x,acquireProgram:_,releaseProgram:M,releaseShaderCache:S,programs:h,dispose:w}}function ax(){let e=new WeakMap;function t(n){return e.has(n)}function i(n){let o=e.get(n);return o===void 0&&(o={},e.set(n,o)),o}function r(n){e.delete(n)}function a(n,o,l){e.get(n)[o]=l}function s(){e=new WeakMap}return{has:t,get:i,remove:r,update:a,dispose:s}}function sx(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.materialVariant!==t.materialVariant?e.materialVariant-t.materialVariant:e.z!==t.z?e.z-t.z:e.id-t.id}function zu(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function Uu(){let e=[],t=0,i=[],r=[],a=[];function s(){t=0,i.length=0,r.length=0,a.length=0}function n(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,f,y,g,m){let x=e[t];return x===void 0?(x={id:u.id,object:u,geometry:p,material:f,materialVariant:n(u),groupOrder:y,renderOrder:u.renderOrder,z:g,group:m},e[t]=x):(x.id=u.id,x.object=u,x.geometry=p,x.material=f,x.materialVariant=n(u),x.groupOrder=y,x.renderOrder=u.renderOrder,x.z=g,x.group=m),t++,x}function l(u,p,f,y,g,m,x){x.reversedDepth===!0&&(g=-g);let _=o(u,p,f,y,g,m);f.transmission>0?r.push(_):f.transparent===!0?a.push(_):i.push(_)}function h(u,p,f,y,g,m){let x=o(u,p,f,y,g,m);f.transmission>0?r.unshift(x):f.transparent===!0?a.unshift(x):i.unshift(x)}function c(u,p){i.length>1&&i.sort(u||sx),r.length>1&&r.sort(p||zu),a.length>1&&a.sort(p||zu)}function d(){for(let u=t,p=e.length;u<p;u++){let f=e[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:i,transmissive:r,transparent:a,init:s,push:l,unshift:h,finish:d,sort:c}}function nx(){let e=new WeakMap;function t(r,a){let s=e.get(r),n;return s===void 0?(n=new Uu,e.set(r,[n])):a>=s.length?(n=new Uu,s.push(n)):n=s[a],n}function i(){e=new WeakMap}return{get:t,dispose:i}}function ox(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={direction:new I,color:new Qe};break;case"SpotLight":i={position:new I,direction:new I,color:new Qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new I,color:new Qe,distance:0,decay:0};break;case"HemisphereLight":i={direction:new I,skyColor:new Qe,groundColor:new Qe};break;case"RectAreaLight":i={color:new Qe,position:new I,halfWidth:new I,halfHeight:new I};break}return e[t.id]=i,i}}}function lx(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=i,i}}}var hx=0;function cx(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function ux(e){let t=new ox,i=lx(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},a=new I,s=new lt,n=new lt;function o(h){let c=0,d=0,u=0,p=0,f=0,y=0,g=0,m=0,x=0,_=0,M=0,S=0,w=0,v=0,b=0,A=0;h.sort(cx);for(let C=0,U=h.length;C<U;C++){let D=h[C],O=D.color,k=D.intensity,Z=D.distance,H=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===aa?H=D.shadow.map.texture:H=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)c+=O.r*k,d+=O.g*k,u+=O.b*k;else if(D.isSunLight){let q=t.get(D);if(q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let z=D.shadow,X=i.get(D);X.shadowIntensity=z.intensity,X.shadowBias=z.bias,X.shadowNormalBias=z.normalBias,X.shadowRadius=z.radius,X.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),r.sunShadow[f]=X,r.sunShadowMap[f]=H;let ne=z.getViewportCount();for(let le=0;le<ne;le++)r.sunShadowMatrix[y+le]=z.getMatrix(le),r.sunShadowCascade[y+le]=z._cascadeData[le];y+=ne,f++}r.sun[p]=q,p++}else if(D.isDirectionalLight){let q=t.get(D);if(q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let z=D.shadow,X=i.get(D);X.shadowIntensity=z.intensity,X.shadowBias=z.bias,X.shadowNormalBias=z.normalBias,X.shadowRadius=z.radius,X.shadowMapSize=z.mapSize,r.directionalShadow[g]=X,r.directionalShadowMap[g]=H,r.directionalShadowMatrix[g]=D.shadow.matrix,S++}r.directional[g]=q,g++}else if(D.isSpotLight){let q=t.get(D);q.position.setFromMatrixPosition(D.matrixWorld),q.color.copy(O).multiplyScalar(k),q.distance=Z,q.coneCos=Math.cos(D.angle),q.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),q.decay=D.decay,r.spot[x]=q;let z=D.shadow;if(D.map&&(r.spotLightMap[b]=D.map,b++,z.updateMatrices(D),D.castShadow&&A++),r.spotLightMatrix[x]=z.matrix,D.castShadow){let X=i.get(D);X.shadowIntensity=z.intensity,X.shadowBias=z.bias,X.shadowNormalBias=z.normalBias,X.shadowRadius=z.radius,X.shadowMapSize=z.mapSize,r.spotShadow[x]=X,r.spotShadowMap[x]=H,v++}x++}else if(D.isRectAreaLight){let q=t.get(D);q.color.copy(O).multiplyScalar(k),q.halfWidth.set(D.width*.5,0,0),q.halfHeight.set(0,D.height*.5,0),r.rectArea[_]=q,_++}else if(D.isPointLight){let q=t.get(D);if(q.color.copy(D.color).multiplyScalar(D.intensity),q.distance=D.distance,q.decay=D.decay,D.castShadow){let z=D.shadow,X=i.get(D);X.shadowIntensity=z.intensity,X.shadowBias=z.bias,X.shadowNormalBias=z.normalBias,X.shadowRadius=z.radius,X.shadowMapSize=z.mapSize,X.shadowCameraNear=z.camera.near,X.shadowCameraFar=z.camera.far,r.pointShadow[m]=X,r.pointShadowMap[m]=H,r.pointShadowMatrix[m]=D.shadow.matrix,w++}r.point[m]=q,m++}else if(D.isHemisphereLight){let q=t.get(D);q.skyColor.copy(D.color).multiplyScalar(k),q.groundColor.copy(D.groundColor).multiplyScalar(k),r.hemi[M]=q,M++}}_>0&&(e.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Me.LTC_FLOAT_1,r.rectAreaLTC2=Me.LTC_FLOAT_2):(r.rectAreaLTC1=Me.LTC_HALF_1,r.rectAreaLTC2=Me.LTC_HALF_2)),r.ambient[0]=c,r.ambient[1]=d,r.ambient[2]=u;let P=r.hash;(P.sunLength!==p||P.directionalLength!==g||P.pointLength!==m||P.spotLength!==x||P.rectAreaLength!==_||P.hemiLength!==M||P.numSunShadows!==f||P.numDirectionalShadows!==S||P.numPointShadows!==w||P.numSpotShadows!==v||P.numSpotMaps!==b)&&(r.sun.length=p,r.directional.length=g,r.spot.length=x,r.rectArea.length=_,r.point.length=m,r.hemi.length=M,r.sunShadow.length=f,r.sunShadowMap.length=f,r.sunShadowMatrix.length=y,r.sunShadowCascade.length=y,r.directionalShadow.length=S,r.directionalShadowMap.length=S,r.directionalShadowMatrix.length=S,r.pointShadow.length=w,r.pointShadowMap.length=w,r.pointShadowMatrix.length=w,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+b-A,r.spotLightMap.length=b,r.numSpotLightShadowsWithMaps=A,P.sunLength=p,P.directionalLength=g,P.pointLength=m,P.spotLength=x,P.rectAreaLength=_,P.hemiLength=M,P.numSunShadows=f,P.numDirectionalShadows=S,P.numPointShadows=w,P.numSpotShadows=v,P.numSpotMaps=b,r.version=hx++)}function l(h,c){let d=0,u=0,p=0,f=0,y=0,g=0,m=c.matrixWorldInverse;for(let x=0,_=h.length;x<_;x++){let M=h[x];if(M.isSunLight){let S=r.sun[d];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(m),d++}else if(M.isDirectionalLight){let S=r.directional[u];S.direction.setFromMatrixPosition(M.matrixWorld),a.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(a),S.direction.transformDirection(m),u++}else if(M.isSpotLight){let S=r.spot[f];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(M.matrixWorld),a.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(a),S.direction.transformDirection(m),f++}else if(M.isRectAreaLight){let S=r.rectArea[y];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(m),n.identity(),s.copy(M.matrixWorld),s.premultiply(m),n.extractRotation(s),S.halfWidth.set(M.width*.5,0,0),S.halfHeight.set(0,M.height*.5,0),S.halfWidth.applyMatrix4(n),S.halfHeight.applyMatrix4(n),y++}else if(M.isPointLight){let S=r.point[p];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(m),p++}else if(M.isHemisphereLight){let S=r.hemi[g];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:r}}function Du(e){let t=new ux(e),i=[],r=[],a=[];function s(d){c.camera=d,i.length=0,r.length=0,a.length=0}function n(d){d.isLightProbeGrid?a.push(d):i.push(d)}function o(d){r.push(d)}function l(){t.setup(i),a.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function h(d){t.setupView(i,d)}let c={lightsArray:i,shadowsArray:r,lightProbeGridArray:a,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:c,setupLights:l,setupLightsView:h,pushLight:n,pushShadow:o}}function dx(e){let t=new WeakMap;function i(a,s=0){let n=t.get(a),o;return n===void 0?(o=new Du(e),t.set(a,[o])):s>=n.length?(o=new Du(e),n.push(o)):o=n[s],o}function r(){t=new WeakMap}return{get:i,dispose:r}}var px=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fx=`uniform sampler2D shadow_pass;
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
}`,mx=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],gx=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],Ou=new lt,fs=new I,Ml=new I;function yx(e,t,i){let r=new Ga,a=new ae,s=new ae,n=new Pt,o=new s0,l=new n0,h={},c=i.maxTextureSize,d={[ia]:di,[di]:ia,[Mi]:Mi},u=new Er({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:px,fragmentShader:fx}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let f=new At;f.setAttribute("position",new Wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new pt(f,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=za;let m=this.type;this.render=function(w,v,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===rf&&($e("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=za);let A=e.getRenderTarget(),P=e.getActiveCubeFace(),C=e.getActiveMipmapLevel(),U=e.state;U.setBlending(Ua),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let D=m!==this.type;D&&v.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(k=>k.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,k=w.length;O<k;O++){let Z=w[O],H=Z.shadow;if(H===void 0){$e("WebGLShadowMap:",Z,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;a.copy(H.mapSize);let q=H.getFrameExtents();a.multiply(q),s.copy(H.mapSize),(a.x>c||a.y>c)&&(a.x>c&&(s.x=Math.floor(c/q.x),a.x=s.x*q.x,H.mapSize.x=s.x),a.y>c&&(s.y=Math.floor(c/q.y),a.y=s.y*q.y,H.mapSize.y=s.y));let z=e.state.buffers.depth.getReversed();if(H.camera._reversedDepth=z,H.map===null||D===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===gs){if(Z.isPointLight){$e("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new rr(a.x,a.y,{format:aa,type:sr,minFilter:bi,magFilter:bi,generateMipmaps:!1}),H.map.texture.name=Z.name+".shadowMap",H.map.depthTexture=new Ha(a.x,a.y,Li),H.map.depthTexture.name=Z.name+".shadowMapDepth",H.map.depthTexture.format=Sr,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Zt,H.map.depthTexture.magFilter=Zt}else Z.isPointLight?(H.map=new Nh(a.x),H.map.depthTexture=new Rd(a.x,ar)):(H.map=new rr(a.x,a.y),H.map.depthTexture=new Ha(a.x,a.y,ar)),H.map.depthTexture.name=Z.name+".shadowMap",H.map.depthTexture.format=Sr,this.type===za?(H.map.depthTexture.compareFunction=z?td:ed,H.map.depthTexture.minFilter=bi,H.map.depthTexture.magFilter=bi):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Zt,H.map.depthTexture.magFilter=Zt);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==a.x||H.map.height!==a.y)&&H.map.setSize(a.x,a.y);let X=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();Z.isPointLight!==!0&&H.updateMatrices(Z,b);let ne=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:b.layers;for(let le=0;le<X;le++){let J=H.getCamera(le);if(Z.isPointLight){let $=H.camera,fe=H.matrix,Ne=Z.distance||$.far;Ne!==$.far&&($.far=Ne,$.updateProjectionMatrix()),fs.setFromMatrixPosition(Z.matrixWorld),$.position.copy(fs),Ml.copy($.position),Ml.add(mx[le]),$.up.copy(gx[le]),$.lookAt(Ml),$.updateMatrixWorld(),fe.makeTranslation(-fs.x,-fs.y,-fs.z),Ou.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Ou,$.coordinateSystem,$.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)e.setRenderTarget(H.map,le),e.clear();else{le===0&&(e.setRenderTarget(H.map),e.clear());let $=H.getViewport(le);n.set(s.x*$.x,s.y*$.y,s.x*$.z,s.y*$.w),U.viewport(n)}r=H.getFrustum(le),M(v,b,J,Z,ne,this.type)}H.isPointLightShadow!==!0&&this.type===gs&&x(H,b),H.needsUpdate=!1}m=this.type,g.needsUpdate=!1,e.setRenderTarget(A,P,C)};function x(w,v){let b=t.update(y);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null?w.mapPass=new rr(a.x,a.y,{format:aa,type:sr}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,e.setRenderTarget(w.mapPass),e.clear(),e.renderBufferDirect(v,null,b,u,y,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,e.setRenderTarget(w.map),e.clear(),e.renderBufferDirect(v,null,b,p,y,null)}function _(w,v,b,A){let P=null,C=b.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)P=C;else if(P=b.isPointLight===!0?l:o,e.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let U=P.uuid,D=v.uuid,O=h[U];O===void 0&&(O={},h[U]=O);let k=O[D];k===void 0&&(k=P.clone(),O[D]=k,v.addEventListener("dispose",S)),P=k}if(P.visible=v.visible,P.wireframe=v.wireframe,A===gs?P.side=v.shadowSide!==null?v.shadowSide:v.side:P.side=v.shadowSide!==null?v.shadowSide:d[v.side],P.alphaMap=v.alphaMap,P.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,P.map=v.map,P.clipShadows=v.clipShadows,P.clippingPlanes=v.clippingPlanes,P.clipIntersection=v.clipIntersection,P.displacementMap=v.displacementMap,P.displacementScale=v.displacementScale,P.displacementBias=v.displacementBias,P.wireframeLinewidth=v.wireframeLinewidth,P.linewidth=v.linewidth,b.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let U=e.properties.get(P);U.light=b}return P}function M(w,v,b,A,P,C){if(w.visible===!1)return;if(w.layers.test(P)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&C===gs)&&(!w.frustumCulled||w.intersectsFrustum(r))){w.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,w.matrixWorld);let D=t.update(w),O=w.material;if(Array.isArray(O)){let k=D.groups;for(let Z=0,H=k.length;Z<H;Z++){let q=k[Z],z=O[q.materialIndex];if(z&&z.visible){let X=_(w,z,A,C);w.onBeforeShadow(e,w,v,b,D,X,q),e.renderBufferDirect(b,null,D,X,w,q),w.onAfterShadow(e,w,v,b,D,X,q)}}}else if(O.visible){let k=_(w,O,A,C);w.onBeforeShadow(e,w,v,b,D,k,null),e.renderBufferDirect(b,null,D,k,w,null),w.onAfterShadow(e,w,v,b,D,k,null)}}let U=w.children;for(let D=0,O=U.length;D<O;D++)M(U[D],v,b,A,P,C)}function S(w){w.target.removeEventListener("dispose",S);for(let v in h){let b=h[v],A=w.target.uuid;A in b&&(b[A].dispose(),delete b[A])}}}function vx(e,t){function i(){let N=!1,se=new Pt,ee=null,de=new Pt(0,0,0,0);return{setMask:function(Ie){ee!==Ie&&!N&&(e.colorMask(Ie,Ie,Ie,Ie),ee=Ie)},setLocked:function(Ie){N=Ie},setClear:function(Ie,we,te,qe,gt){gt===!0&&(Ie*=qe,we*=qe,te*=qe),se.set(Ie,we,te,qe),de.equals(se)===!1&&(e.clearColor(Ie,we,te,qe),de.copy(se))},reset:function(){N=!1,ee=null,de.set(-1,0,0,0)}}}function r(){let N=!1,se=!1,ee=null,de=null,Ie=null;return{setReversed:function(we){if(se!==we){let te=t.get("EXT_clip_control");we?te.clipControlEXT(te.LOWER_LEFT_EXT,te.ZERO_TO_ONE_EXT):te.clipControlEXT(te.LOWER_LEFT_EXT,te.NEGATIVE_ONE_TO_ONE_EXT),se=we;let qe=Ie;Ie=null,this.setClear(qe)}},getReversed:function(){return se},setTest:function(we){we?Q(e.DEPTH_TEST):Fe(e.DEPTH_TEST)},setMask:function(we){ee!==we&&!N&&(e.depthMask(we),ee=we)},setFunc:function(we){if(se&&(we=kf[we]),de!==we){switch(we){case bl:e.depthFunc(e.NEVER);break;case wl:e.depthFunc(e.ALWAYS);break;case Sl:e.depthFunc(e.LESS);break;case bs:e.depthFunc(e.LEQUAL);break;case El:e.depthFunc(e.EQUAL);break;case Tl:e.depthFunc(e.GEQUAL);break;case Al:e.depthFunc(e.GREATER);break;case Rl:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}de=we}},setLocked:function(we){N=we},setClear:function(we){Ie!==we&&(Ie=we,se&&(we=1-we),e.clearDepth(we))},reset:function(){N=!1,ee=null,de=null,Ie=null,se=!1}}}function a(){let N=!1,se=null,ee=null,de=null,Ie=null,we=null,te=null,qe=null,gt=null;return{setTest:function(Ye){N||(Ye?Q(e.STENCIL_TEST):Fe(e.STENCIL_TEST))},setMask:function(Ye){se!==Ye&&!N&&(e.stencilMask(Ye),se=Ye)},setFunc:function(Ye,Te,Mt){(ee!==Ye||de!==Te||Ie!==Mt)&&(e.stencilFunc(Ye,Te,Mt),ee=Ye,de=Te,Ie=Mt)},setOp:function(Ye,Te,Mt){(we!==Ye||te!==Te||qe!==Mt)&&(e.stencilOp(Ye,Te,Mt),we=Ye,te=Te,qe=Mt)},setLocked:function(Ye){N=Ye},setClear:function(Ye){gt!==Ye&&(e.clearStencil(Ye),gt=Ye)},reset:function(){N=!1,se=null,ee=null,de=null,Ie=null,we=null,te=null,qe=null,gt=null}}}let s=new i,n=new r,o=new a,l={},h=new WeakMap,c={},d={},u={},p=new WeakMap,f=[],y=null,g=!1,m=null,x=null,_=null,M=null,S=null,w=null,v=null,b=new Qe(0,0,0),A=0,P=!1,C=null,U=null,D=null,O=null,k=null,Z=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,q=0,z=e.getParameter(e.VERSION);z.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(z)[1]),H=q>=1):z.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),H=q>=2);let X=null,ne={},le=e.getParameter(e.SCISSOR_BOX),J=e.getParameter(e.VIEWPORT),$=new Pt().fromArray(le),fe=new Pt().fromArray(J);function Ne(N,se,ee,de){let Ie=new Uint8Array(4),we=e.createTexture();e.bindTexture(N,we),e.texParameteri(N,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(N,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let te=0;te<ee;te++)N===e.TEXTURE_3D||N===e.TEXTURE_2D_ARRAY?e.texImage3D(se,0,e.RGBA,1,1,de,0,e.RGBA,e.UNSIGNED_BYTE,Ie):e.texImage2D(se+te,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Ie);return we}let be={};be[e.TEXTURE_2D]=Ne(e.TEXTURE_2D,e.TEXTURE_2D,1),be[e.TEXTURE_CUBE_MAP]=Ne(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),be[e.TEXTURE_2D_ARRAY]=Ne(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),be[e.TEXTURE_3D]=Ne(e.TEXTURE_3D,e.TEXTURE_3D,1,1),s.setClear(0,0,0,1),n.setClear(1),o.setClear(0),Q(e.DEPTH_TEST),n.setFunc(bs),Be(!1),We(pc),Q(e.CULL_FACE),Re(Ua);function Q(N){c[N]!==!0&&(e.enable(N),c[N]=!0)}function Fe(N){c[N]!==!1&&(e.disable(N),c[N]=!1)}function vt(N,se){return N===e.FRAMEBUFFER?u[e.DRAW_FRAMEBUFFER]===se&&u[e.READ_FRAMEBUFFER]===se?!1:(e.bindFramebuffer(e.FRAMEBUFFER,se),u[e.DRAW_FRAMEBUFFER]=se,u[e.READ_FRAMEBUFFER]=se,!0):u[N]===se?!1:(e.bindFramebuffer(N,se),u[N]=se,!0)}function De(N){return N===e.FRAMEBUFFER&&(N=e.DRAW_FRAMEBUFFER),u[N]||null}function Nt(N,se){let ee=f,de=!1;if(N){ee=p.get(se),ee===void 0&&(ee=[],p.set(se,ee));let Ie=N.textures;if(ee.length!==Ie.length||ee[0]!==e.COLOR_ATTACHMENT0){for(let we=0,te=Ie.length;we<te;we++)ee[we]=e.COLOR_ATTACHMENT0+we;ee.length=Ie.length,de=!0}}else ee[0]!==e.BACK&&(ee[0]=e.BACK,de=!0);de&&e.drawBuffers(ee)}function he(N){return y!==N?(e.useProgram(N),y=N,!0):!1}let pe={[Ia]:e.FUNC_ADD,[sf]:e.FUNC_SUBTRACT,[nf]:e.FUNC_REVERSE_SUBTRACT};pe[of]=e.MIN,pe[lf]=e.MAX;let ce={[hf]:e.ZERO,[cf]:e.ONE,[uf]:e.SRC_COLOR,[Fu]:e.SRC_ALPHA,[yf]:e.SRC_ALPHA_SATURATE,[mf]:e.DST_COLOR,[pf]:e.DST_ALPHA,[df]:e.ONE_MINUS_SRC_COLOR,[Bu]:e.ONE_MINUS_SRC_ALPHA,[gf]:e.ONE_MINUS_DST_COLOR,[ff]:e.ONE_MINUS_DST_ALPHA,[vf]:e.CONSTANT_COLOR,[xf]:e.ONE_MINUS_CONSTANT_COLOR,[_f]:e.CONSTANT_ALPHA,[Mf]:e.ONE_MINUS_CONSTANT_ALPHA};function Re(N,se,ee,de,Ie,we,te,qe,gt,Ye){if(N===Ua){g===!0&&(Fe(e.BLEND),g=!1);return}if(g===!1&&(Q(e.BLEND),g=!0),N!==af){if(N!==m||Ye!==P){if((x!==Ia||S!==Ia)&&(e.blendEquation(e.FUNC_ADD),x=Ia,S=Ia),Ye)switch(N){case xs:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case fc:e.blendFunc(e.ONE,e.ONE);break;case mc:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case gc:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Ke("WebGLState: Invalid blending: ",N);break}else switch(N){case xs:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case fc:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case mc:Ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gc:Ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ke("WebGLState: Invalid blending: ",N);break}_=null,M=null,w=null,v=null,b.set(0,0,0),A=0,m=N,P=Ye}return}Ie=Ie||se,we=we||ee,te=te||de,(se!==x||Ie!==S)&&(e.blendEquationSeparate(pe[se],pe[Ie]),x=se,S=Ie),(ee!==_||de!==M||we!==w||te!==v)&&(e.blendFuncSeparate(ce[ee],ce[de],ce[we],ce[te]),_=ee,M=de,w=we,v=te),(qe.equals(b)===!1||gt!==A)&&(e.blendColor(qe.r,qe.g,qe.b,gt),b.copy(qe),A=gt),m=N,P=!1}function ze(N,se){N.side===Mi?Fe(e.CULL_FACE):Q(e.CULL_FACE);let ee=N.side===di;se&&(ee=!ee),Be(ee),N.blending===xs&&N.transparent===!1?Re(Ua):Re(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),n.setFunc(N.depthFunc),n.setTest(N.depthTest),n.setMask(N.depthWrite),s.setMask(N.colorWrite);let de=N.stencilWrite;o.setTest(de),de&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),mt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Q(e.SAMPLE_ALPHA_TO_COVERAGE):Fe(e.SAMPLE_ALPHA_TO_COVERAGE)}function Be(N){C!==N&&(N?e.frontFace(e.CW):e.frontFace(e.CCW),C=N)}function We(N){N!==ef?(Q(e.CULL_FACE),N!==U&&(N===pc?e.cullFace(e.BACK):N===tf?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Fe(e.CULL_FACE),U=N}function ft(N){N!==D&&(H&&e.lineWidth(N),D=N)}function mt(N,se,ee){N?(Q(e.POLYGON_OFFSET_FILL),(O!==se||k!==ee)&&(O=se,k=ee,n.getReversed()&&(se=-se,ee=-ee),e.polygonOffset(se,ee))):Fe(e.POLYGON_OFFSET_FILL)}function Et(N){N?Q(e.SCISSOR_TEST):Fe(e.SCISSOR_TEST)}function B(N){N===void 0&&(N=e.TEXTURE0+Z-1),X!==N&&(e.activeTexture(N),X=N)}function ni(N,se,ee){ee===void 0&&(X===null?ee=e.TEXTURE0+Z-1:ee=X);let de=ne[ee];de===void 0&&(de={type:void 0,texture:void 0},ne[ee]=de),(de.type!==N||de.texture!==se)&&(X!==ee&&(e.activeTexture(ee),X=ee),e.bindTexture(N,se||be[N]),de.type=N,de.texture=se)}function nt(){let N=ne[X];N!==void 0&&N.type!==void 0&&(e.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Jt(){try{e.compressedTexImage2D(...arguments)}catch(N){Ke("WebGLState:",N)}}function me(){try{e.compressedTexImage3D(...arguments)}catch(N){Ke("WebGLState:",N)}}function Rt(){try{e.texSubImage2D(...arguments)}catch(N){Ke("WebGLState:",N)}}function Je(){try{e.texSubImage3D(...arguments)}catch(N){Ke("WebGLState:",N)}}function tt(){try{e.compressedTexSubImage2D(...arguments)}catch(N){Ke("WebGLState:",N)}}function Qt(){try{e.compressedTexSubImage3D(...arguments)}catch(N){Ke("WebGLState:",N)}}function R(){try{e.texStorage2D(...arguments)}catch(N){Ke("WebGLState:",N)}}function E(){try{e.texStorage3D(...arguments)}catch(N){Ke("WebGLState:",N)}}function W(){try{e.texImage2D(...arguments)}catch(N){Ke("WebGLState:",N)}}function ie(){try{e.texImage3D(...arguments)}catch(N){Ke("WebGLState:",N)}}function K(N){return d[N]!==void 0?d[N]:e.getParameter(N)}function ve(N,se){d[N]!==se&&(e.pixelStorei(N,se),d[N]=se)}function ye(N){$.equals(N)===!1&&(e.scissor(N.x,N.y,N.z,N.w),$.copy(N))}function G(N){fe.equals(N)===!1&&(e.viewport(N.x,N.y,N.z,N.w),fe.copy(N))}function re(N,se){let ee=h.get(se);ee===void 0&&(ee=new WeakMap,h.set(se,ee));let de=ee.get(N);de===void 0&&(de=e.getUniformBlockIndex(se,N.name),e.uniformBlockBinding(se,de,de),ee.set(N,de))}function Ee(N,se,ee){let de=h.get(se).get(N);l[de]!==ee&&(e.bindBufferBase(e.UNIFORM_BUFFER,de,ee),l[de]=ee)}function je(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),n.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),c={},d={},X=null,ne={},u={},l={},p=new WeakMap,f=[],y=null,g=!1,m=null,x=null,_=null,M=null,S=null,w=null,v=null,b=new Qe(0,0,0),A=0,P=!1,C=null,U=null,D=null,O=null,k=null,$.set(0,0,e.canvas.width,e.canvas.height),fe.set(0,0,e.canvas.width,e.canvas.height),s.reset(),n.reset(),o.reset()}return{buffers:{color:s,depth:n,stencil:o},enable:Q,disable:Fe,bindFramebuffer:vt,getBoundFramebuffer:De,drawBuffers:Nt,useProgram:he,setBlending:Re,setMaterial:ze,setFlipSided:Be,setCullFace:We,setLineWidth:ft,setPolygonOffset:mt,setScissorTest:Et,activeTexture:B,bindTexture:ni,unbindTexture:nt,compressedTexImage2D:Jt,compressedTexImage3D:me,texImage2D:W,texImage3D:ie,pixelStorei:ve,getParameter:K,updateUBOMapping:re,uniformBlockBinding:Ee,texStorage2D:R,texStorage3D:E,texSubImage2D:Rt,texSubImage3D:Je,compressedTexSubImage2D:tt,compressedTexSubImage3D:Qt,scissor:ye,viewport:G,reset:je}}function xx(e,t,i,r,a,s,n){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new ae,c=new WeakMap,d=new Set,u,p=new WeakMap,f=new Set,y=new FinalizationRegistry(R=>f.delete(R)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,E){return g?new OffscreenCanvas(R,E):Qn("canvas")}function x(R,E,W){let ie=1,K=Qt(R);if((K.width>W||K.height>W)&&(ie=W/Math.max(K.width,K.height)),ie<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ve=Math.floor(ie*K.width),ye=Math.floor(ie*K.height);u===void 0&&(u=m(ve,ye));let G=E?m(ve,ye):u;return G.width=ve,G.height=ye,G.getContext("2d").drawImage(R,0,0,ve,ye),$e("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+ve+"x"+ye+")."),G}else return"data"in R&&$e("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),R;return R}function _(R){return R.type===Li&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function M(R){e.generateMipmap(R)}function S(R){return R.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?e.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function w(R,E,W,ie,K,ve=!1){if(R!==null){if(e[R]!==void 0)return e[R];$e("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ye;ie&&(ye=t.get("EXT_texture_norm16"),ye||$e("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let G=E;if(E===e.RED&&(W===e.FLOAT&&(G=e.R32F),W===e.HALF_FLOAT&&(G=e.R16F),W===e.UNSIGNED_BYTE&&(G=e.R8),W===e.UNSIGNED_SHORT&&ye&&(G=ye.R16_EXT),W===e.SHORT&&ye&&(G=ye.R16_SNORM_EXT)),E===e.RED_INTEGER&&(W===e.UNSIGNED_BYTE&&(G=e.R8UI),W===e.UNSIGNED_SHORT&&(G=e.R16UI),W===e.UNSIGNED_INT&&(G=e.R32UI),W===e.BYTE&&(G=e.R8I),W===e.SHORT&&(G=e.R16I),W===e.INT&&(G=e.R32I)),E===e.RG&&(W===e.FLOAT&&(G=e.RG32F),W===e.HALF_FLOAT&&(G=e.RG16F),W===e.UNSIGNED_BYTE&&(G=e.RG8),W===e.UNSIGNED_SHORT&&ye&&(G=ye.RG16_EXT),W===e.SHORT&&ye&&(G=ye.RG16_SNORM_EXT)),E===e.RG_INTEGER&&(W===e.UNSIGNED_BYTE&&(G=e.RG8UI),W===e.UNSIGNED_SHORT&&(G=e.RG16UI),W===e.UNSIGNED_INT&&(G=e.RG32UI),W===e.BYTE&&(G=e.RG8I),W===e.SHORT&&(G=e.RG16I),W===e.INT&&(G=e.RG32I)),E===e.RGB_INTEGER&&(W===e.UNSIGNED_BYTE&&(G=e.RGB8UI),W===e.UNSIGNED_SHORT&&(G=e.RGB16UI),W===e.UNSIGNED_INT&&(G=e.RGB32UI),W===e.BYTE&&(G=e.RGB8I),W===e.SHORT&&(G=e.RGB16I),W===e.INT&&(G=e.RGB32I)),E===e.RGBA_INTEGER&&(W===e.UNSIGNED_BYTE&&(G=e.RGBA8UI),W===e.UNSIGNED_SHORT&&(G=e.RGBA16UI),W===e.UNSIGNED_INT&&(G=e.RGBA32UI),W===e.BYTE&&(G=e.RGBA8I),W===e.SHORT&&(G=e.RGBA16I),W===e.INT&&(G=e.RGBA32I)),E===e.RGB&&(W===e.UNSIGNED_SHORT&&ye&&(G=ye.RGB16_EXT),W===e.SHORT&&ye&&(G=ye.RGB16_SNORM_EXT),W===e.UNSIGNED_INT_5_9_9_9_REV&&(G=e.RGB9_E5),W===e.UNSIGNED_INT_10F_11F_11F_REV&&(G=e.R11F_G11F_B10F)),E===e.RGBA){let re=ve?$n:_t.getTransfer(K);W===e.FLOAT&&(G=e.RGBA32F),W===e.HALF_FLOAT&&(G=e.RGBA16F),W===e.UNSIGNED_BYTE&&(G=re===Ct?e.SRGB8_ALPHA8:e.RGBA8),W===e.UNSIGNED_SHORT&&ye&&(G=ye.RGBA16_EXT),W===e.SHORT&&ye&&(G=ye.RGBA16_SNORM_EXT),W===e.UNSIGNED_SHORT_4_4_4_4&&(G=e.RGBA4),W===e.UNSIGNED_SHORT_5_5_5_1&&(G=e.RGB5_A1)}return(G===e.R16F||G===e.R32F||G===e.RG16F||G===e.RG32F||G===e.RGBA16F||G===e.RGBA32F)&&t.get("EXT_color_buffer_float"),G}function v(R,E){let W;return R?E===null||E===ar||E===Fa?W=e.DEPTH24_STENCIL8:E===Li?W=e.DEPTH32F_STENCIL8:E===Ss&&(W=e.DEPTH24_STENCIL8,$e("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ar||E===Fa?W=e.DEPTH_COMPONENT24:E===Li?W=e.DEPTH_COMPONENT32F:E===Ss&&(W=e.DEPTH_COMPONENT16),W}function b(R,E){return _(R)===!0||R.isFramebufferTexture&&R.minFilter!==Zt&&R.minFilter!==bi?Math.log2(Math.max(E.width,E.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?E.mipmaps.length:1}function A(R){let E=new WeakRef(R);r.get(R).__ref=E,f.add(E),y.register(R,E,E)}function P(R){let E=r.get(R).__ref;E!==void 0&&(f.delete(E),y.unregister(E))}function C(R){D(R.target)}function U(R){O(R.target)}function D(R){R.removeEventListener("dispose",C),P(R),Z(R),R.isVideoTexture&&c.delete(R),R.isHTMLTexture&&d.delete(R)}function O(R){R.removeEventListener("dispose",U),P(R),q(R)}function k(){for(let R of f){let E=R.deref();E!==void 0&&(E.isRenderTarget===!0?O(E):D(E))}f.clear(),d.clear()}function Z(R){let E=r.get(R);if(E.__webglInit===void 0)return;let W=R.source,ie=p.get(W);if(ie){let K=ie[E.__cacheKey];K.usedTimes--,K.usedTimes===0&&H(R),Object.keys(ie).length===0&&p.delete(W)}r.remove(R)}function H(R){let E=r.get(R);e.deleteTexture(E.__webglTexture);let W=R.source,ie=p.get(W);delete ie[E.__cacheKey],n.memory.textures--}function q(R){let E=r.get(R);E.__depthDisposeCallback&&E.__depthDisposeCallback();let W=R.depthTexture;if(W&&W.renderTarget===R&&D(W),R.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(E.__webglFramebuffer[K]))for(let ve=0;ve<E.__webglFramebuffer[K].length;ve++)e.deleteFramebuffer(E.__webglFramebuffer[K][ve]);else e.deleteFramebuffer(E.__webglFramebuffer[K]);E.__webglDepthbuffer&&e.deleteRenderbuffer(E.__webglDepthbuffer[K])}else{if(Array.isArray(E.__webglFramebuffer))for(let K=0;K<E.__webglFramebuffer.length;K++)e.deleteFramebuffer(E.__webglFramebuffer[K]);else e.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&e.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&e.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let K=0;K<E.__webglColorRenderbuffer.length;K++)E.__webglColorRenderbuffer[K]&&e.deleteRenderbuffer(E.__webglColorRenderbuffer[K]);E.__webglDepthRenderbuffer&&e.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let ie=R.textures;for(let K=0,ve=ie.length;K<ve;K++){let ye=r.get(ie[K]);ye.__webglTexture&&(e.deleteTexture(ye.__webglTexture),n.memory.textures--),r.remove(ie[K])}r.remove(R)}let z=0;function X(){z=0}function ne(){return z}function le(R){z=R}function J(){let R=z;return R>=a.maxTextures&&$e("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+a.maxTextures),z+=1,R}function $(R){let E=[];return E.push(R.wrapS),E.push(R.wrapT),E.push(R.wrapR||0),E.push(R.magFilter),E.push(R.minFilter),E.push(R.anisotropy),E.push(R.internalFormat),E.push(R.format),E.push(R.type),E.push(R.generateMipmaps),E.push(R.mipmapsAutoUpdate),E.push(R.premultiplyAlpha),E.push(R.flipY),E.push(R.unpackAlignment),E.push(R.colorSpace),E.join()}function fe(R,E){let W=r.get(R);if(R.isVideoTexture&&Je(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&W.__version!==R.version){let ie=R.image;if(ie===null)$e("WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)$e("WebGLRenderer: Texture marked for update but image is incomplete");else{Re(W,R,E);return}}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);i.bindTexture(e.TEXTURE_2D,W.__webglTexture,e.TEXTURE0+E)}function Ne(R,E){let W=r.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){Re(W,R,E);return}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);i.bindTexture(e.TEXTURE_2D_ARRAY,W.__webglTexture,e.TEXTURE0+E)}function be(R,E){let W=r.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){Re(W,R,E);return}i.bindTexture(e.TEXTURE_3D,W.__webglTexture,e.TEXTURE0+E)}function Q(R,E){let W=r.get(R);if(R.version>0&&W.__version!==R.version){ze(W,R,E);return}i.bindTexture(e.TEXTURE_CUBE_MAP,W.__webglTexture,e.TEXTURE0+E)}let Fe={[ws]:e.REPEAT,[_r]:e.CLAMP_TO_EDGE,[Cl]:e.MIRRORED_REPEAT},vt={[Zt]:e.NEAREST,[Go]:e.NEAREST_MIPMAP_NEAREST,[yc]:e.NEAREST_MIPMAP_LINEAR,[bi]:e.LINEAR,[Sf]:e.LINEAR_MIPMAP_NEAREST,[ka]:e.LINEAR_MIPMAP_LINEAR},De={[Rf]:e.NEVER,[id]:e.ALWAYS,[Cf]:e.LESS,[ed]:e.LEQUAL,[Pf]:e.EQUAL,[td]:e.GEQUAL,[If]:e.GREATER,[Lf]:e.NOTEQUAL};function Nt(R,E){let W=E.magFilter,ie=E.minFilter;if(E.type===Li&&E.format!==Sr&&E.format!==xr&&t.has("OES_texture_float_linear")===!1&&((W!==Zt||ie!==Zt&&ie!==Go)&&Mr("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=Zt,ie=ie!==Zt&&ie!==bi&&E.mipmaps.length>0?Go:Zt),e.texParameteri(R,e.TEXTURE_WRAP_S,Fe[E.wrapS]),e.texParameteri(R,e.TEXTURE_WRAP_T,Fe[E.wrapT]),(R===e.TEXTURE_3D||R===e.TEXTURE_2D_ARRAY)&&e.texParameteri(R,e.TEXTURE_WRAP_R,Fe[E.wrapR]),e.texParameteri(R,e.TEXTURE_MAG_FILTER,vt[W]),e.texParameteri(R,e.TEXTURE_MIN_FILTER,vt[ie]),E.compareFunction&&(e.texParameteri(R,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(R,e.TEXTURE_COMPARE_FUNC,De[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Zt||E.minFilter!==yc&&E.minFilter!==ka||E.type===Li&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||r.get(E).__currentAnisotropy){let K=t.get("EXT_texture_filter_anisotropic");e.texParameterf(R,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,a.getMaxAnisotropy())),r.get(E).__currentAnisotropy=E.anisotropy}}}function he(R,E){let W=!1;R.__webglInit===void 0&&(R.__webglInit=!0,E.addEventListener("dispose",C),A(E));let ie=E.source,K=p.get(ie);K===void 0&&(K={},p.set(ie,K));let ve=$(E);if(ve!==R.__cacheKey){K[ve]===void 0&&(K[ve]={texture:e.createTexture(),usedTimes:0},n.memory.textures++,W=!0),K[ve].usedTimes++;let ye=K[R.__cacheKey];ye!==void 0&&(K[R.__cacheKey].usedTimes--,ye.usedTimes===0&&H(E)),R.__cacheKey=ve,R.__webglTexture=K[ve].texture}return W}function pe(R,E,W){return Math.floor(Math.floor(R/W)/E)}function ce(R,E,W,ie){let K=R.updateRanges;if(K.length===0)i.texSubImage2D(e.TEXTURE_2D,0,0,0,E.width,E.height,W,ie,E.data);else{K.sort((Ee,je)=>Ee.start-je.start);let ve=0;for(let Ee=1;Ee<K.length;Ee++){let je=K[ve],N=K[Ee],se=je.start+je.count,ee=pe(N.start,E.width,4),de=pe(je.start,E.width,4);N.start<=se+1&&ee===de&&pe(N.start+N.count-1,E.width,4)===ee?je.count=Math.max(je.count,N.start+N.count-je.start):(++ve,K[ve]=N)}K.length=ve+1;let ye=i.getParameter(e.UNPACK_ROW_LENGTH),G=i.getParameter(e.UNPACK_SKIP_PIXELS),re=i.getParameter(e.UNPACK_SKIP_ROWS);i.pixelStorei(e.UNPACK_ROW_LENGTH,E.width);for(let Ee=0,je=K.length;Ee<je;Ee++){let N=K[Ee],se=Math.floor(N.start/4),ee=Math.ceil(N.count/4),de=se%E.width,Ie=Math.floor(se/E.width),we=ee;i.pixelStorei(e.UNPACK_SKIP_PIXELS,de),i.pixelStorei(e.UNPACK_SKIP_ROWS,Ie),i.texSubImage2D(e.TEXTURE_2D,0,de,Ie,we,1,W,ie,E.data)}R.clearUpdateRanges(),i.pixelStorei(e.UNPACK_ROW_LENGTH,ye),i.pixelStorei(e.UNPACK_SKIP_PIXELS,G),i.pixelStorei(e.UNPACK_SKIP_ROWS,re)}}function Re(R,E,W){let ie=e.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ie=e.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ie=e.TEXTURE_3D);let K=he(R,E),ve=E.source;i.bindTexture(ie,R.__webglTexture,e.TEXTURE0+W);let ye=r.get(ve);if(ve.version!==ye.__version||K===!0){if(i.activeTexture(e.TEXTURE0+W),!(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)){let te=_t.getPrimaries(_t.workingColorSpace),qe=E.colorSpace===tr?null:_t.getPrimaries(E.colorSpace),gt=E.colorSpace===tr||te===qe?e.NONE:e.BROWSER_DEFAULT_WEBGL;i.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt)}i.pixelStorei(e.UNPACK_ALIGNMENT,E.unpackAlignment);let G=x(E.image,!1,a.maxTextureSize);G=tt(E,G);let re=s.convert(E.format,E.colorSpace),Ee=s.convert(E.type),je=w(E.internalFormat,re,Ee,E.normalized,E.colorSpace,E.isVideoTexture);Nt(ie,E);let N,se=E.mipmaps,ee=E.isVideoTexture!==!0,de=ye.__version===void 0||K===!0,Ie=ve.dataReady,we=b(E,G);if(E.isDepthTexture)je=v(E.format===xr,E.type),de&&(ee?i.texStorage2D(e.TEXTURE_2D,1,je,G.width,G.height):i.texImage2D(e.TEXTURE_2D,0,je,G.width,G.height,0,re,Ee,null));else if(E.isDataTexture)if(se.length>0){ee&&de&&i.texStorage2D(e.TEXTURE_2D,we,je,se[0].width,se[0].height);for(let te=0,qe=se.length;te<qe;te++)N=se[te],ee?Ie&&i.texSubImage2D(e.TEXTURE_2D,te,0,0,N.width,N.height,re,Ee,N.data):i.texImage2D(e.TEXTURE_2D,te,je,N.width,N.height,0,re,Ee,N.data);E.generateMipmaps=!1}else ee?(de&&i.texStorage2D(e.TEXTURE_2D,we,je,G.width,G.height),Ie&&ce(E,G,re,Ee)):i.texImage2D(e.TEXTURE_2D,0,je,G.width,G.height,0,re,Ee,G.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ee&&de&&i.texStorage3D(e.TEXTURE_2D_ARRAY,we,je,se[0].width,se[0].height,G.depth);for(let te=0,qe=se.length;te<qe;te++)if(N=se[te],E.format!==ir)if(re!==null)if(ee){if(Ie)if(E.layerUpdates.size>0){let gt=gu(N.width,N.height,E.format,E.type);for(let Ye of E.layerUpdates){let Te=N.data.subarray(Ye*gt/N.data.BYTES_PER_ELEMENT,(Ye+1)*gt/N.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,te,0,0,Ye,N.width,N.height,1,re,Te)}}else i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,te,0,0,0,N.width,N.height,G.depth,re,N.data)}else i.compressedTexImage3D(e.TEXTURE_2D_ARRAY,te,je,N.width,N.height,G.depth,0,N.data,0,0);else $e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ee?Ie&&i.texSubImage3D(e.TEXTURE_2D_ARRAY,te,0,0,0,N.width,N.height,G.depth,re,Ee,N.data):i.texImage3D(e.TEXTURE_2D_ARRAY,te,je,N.width,N.height,G.depth,0,re,Ee,N.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{ee&&de&&i.texStorage2D(e.TEXTURE_2D,we,je,se[0].width,se[0].height);for(let te=0,qe=se.length;te<qe;te++)N=se[te],E.format!==ir?re!==null?ee?Ie&&i.compressedTexSubImage2D(e.TEXTURE_2D,te,0,0,N.width,N.height,re,N.data):i.compressedTexImage2D(e.TEXTURE_2D,te,je,N.width,N.height,0,N.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ee?Ie&&i.texSubImage2D(e.TEXTURE_2D,te,0,0,N.width,N.height,re,Ee,N.data):i.texImage2D(e.TEXTURE_2D,te,je,N.width,N.height,0,re,Ee,N.data)}else if(E.isDataArrayTexture)if(ee){if(de&&i.texStorage3D(e.TEXTURE_2D_ARRAY,we,je,G.width,G.height,G.depth),Ie)if(E.layerUpdates.size>0){let te=gu(G.width,G.height,E.format,E.type);for(let qe of E.layerUpdates){let gt=G.data.subarray(qe*te/G.data.BYTES_PER_ELEMENT,(qe+1)*te/G.data.BYTES_PER_ELEMENT);i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,qe,G.width,G.height,1,re,Ee,gt)}E.clearLayerUpdates()}else i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,G.width,G.height,G.depth,re,Ee,G.data)}else i.texImage3D(e.TEXTURE_2D_ARRAY,0,je,G.width,G.height,G.depth,0,re,Ee,G.data);else if(E.isData3DTexture)ee?(de&&i.texStorage3D(e.TEXTURE_3D,we,je,G.width,G.height,G.depth),Ie&&i.texSubImage3D(e.TEXTURE_3D,0,0,0,0,G.width,G.height,G.depth,re,Ee,G.data)):i.texImage3D(e.TEXTURE_3D,0,je,G.width,G.height,G.depth,0,re,Ee,G.data);else if(E.isFramebufferTexture){if(de)if(ee)i.texStorage2D(e.TEXTURE_2D,we,je,G.width,G.height);else{let te=G.width,qe=G.height;for(let gt=0;gt<we;gt++)i.texImage2D(e.TEXTURE_2D,gt,je,te,qe,0,re,Ee,null),te>>=1,qe>>=1}}else if(E.isHTMLTexture){if(typeof e.texElementSubImage2D=="function"){let te=e.canvas;if(te.getAttribute("content")!=="drawable"&&te.setAttribute("content","drawable"),G.hasAttribute("drawable")||G.setAttribute("drawable",""),G.parentNode!==te){te.appendChild(G),d.add(E),te.onpaint=Te=>{let Mt=Te.changedElements;for(let zt of d)Mt.includes(zt.image)&&(zt.needsUpdate=!0)},te.requestPaint();return}let qe;try{qe=te.getElementImageDefaultSize(G)}catch(Te){if(Te.name!=="InvalidStateError")throw Te;te.requestPaint();return}let gt=Math.ceil(qe.width),Ye=Math.ceil(qe.height);if(gt===0||Ye===0)return;(de||R.__width!==gt||R.__height!==Ye)&&(i.texImage2D(e.TEXTURE_2D,0,e.RGBA8,gt,Ye,0,e.RGBA,e.UNSIGNED_BYTE,null),R.__width=gt,R.__height=Ye),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,G,{width:gt,height:Ye}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(se.length>0){if(ee&&de){let te=Qt(se[0]);i.texStorage2D(e.TEXTURE_2D,we,je,te.width,te.height)}for(let te=0,qe=se.length;te<qe;te++)N=se[te],ee?Ie&&i.texSubImage2D(e.TEXTURE_2D,te,0,0,re,Ee,N):i.texImage2D(e.TEXTURE_2D,te,je,re,Ee,N);E.generateMipmaps=!1}else if(ee){if(de){let te=Qt(G);i.texStorage2D(e.TEXTURE_2D,we,je,te.width,te.height)}Ie&&i.texSubImage2D(e.TEXTURE_2D,0,0,0,re,Ee,G)}else i.texImage2D(e.TEXTURE_2D,0,je,re,Ee,G);_(E)&&E.mipmapsAutoUpdate===!0&&M(ie),ye.__version=ve.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function ze(R,E,W){if(E.image.length!==6)return;let ie=he(R,E),K=E.source;i.bindTexture(e.TEXTURE_CUBE_MAP,R.__webglTexture,e.TEXTURE0+W);let ve=r.get(K);if(K.version!==ve.__version||ie===!0){i.activeTexture(e.TEXTURE0+W);let ye=_t.getPrimaries(_t.workingColorSpace),G=E.colorSpace===tr?null:_t.getPrimaries(E.colorSpace),re=E.colorSpace===tr||ye===G?e.NONE:e.BROWSER_DEFAULT_WEBGL;i.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(e.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let Ee=E.isCompressedTexture||E.image[0].isCompressedTexture,je=E.image[0]&&E.image[0].isDataTexture,N=[];for(let Te=0;Te<6;Te++)!Ee&&!je?N[Te]=x(E.image[Te],!0,a.maxCubemapSize):N[Te]=je?E.image[Te].image:E.image[Te],N[Te]=tt(E,N[Te]);let se=N[0],ee=s.convert(E.format,E.colorSpace),de=s.convert(E.type),Ie=w(E.internalFormat,ee,de,E.normalized,E.colorSpace),we=E.isVideoTexture!==!0,te=ve.__version===void 0||ie===!0,qe=K.dataReady,gt=b(E,se);Nt(e.TEXTURE_CUBE_MAP,E);let Ye;if(E.isDepthTexture){if(Ie=v(E.format===xr,E.type),te)if(we)i.texStorage2D(e.TEXTURE_CUBE_MAP,1,Ie,se.width,se.height);else for(let Te=0;Te<6;Te++)i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Ie,se.width,se.height,0,ee,de,null)}else if(Ee){we&&te&&i.texStorage2D(e.TEXTURE_CUBE_MAP,gt,Ie,se.width,se.height);for(let Te=0;Te<6;Te++){Ye=N[Te].mipmaps;for(let Mt=0;Mt<Ye.length;Mt++){let zt=Ye[Mt];E.format!==ir?ee!==null?we?qe&&i.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Mt,0,0,zt.width,zt.height,ee,zt.data):i.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Mt,Ie,zt.width,zt.height,0,zt.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):we?qe&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Mt,0,0,zt.width,zt.height,ee,de,zt.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Mt,Ie,zt.width,zt.height,0,ee,de,zt.data)}}}else{if(Ye=E.mipmaps,we&&te){Ye.length>0&&gt++;let Te=Qt(N[0]);i.texStorage2D(e.TEXTURE_CUBE_MAP,gt,Ie,Te.width,Te.height)}for(let Te=0;Te<6;Te++)if(je){we?qe&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,N[Te].width,N[Te].height,ee,de,N[Te].data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Ie,N[Te].width,N[Te].height,0,ee,de,N[Te].data);for(let Mt=0;Mt<Ye.length;Mt++){let zt=Ye[Mt].image[Te].image;we?qe&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Mt+1,0,0,zt.width,zt.height,ee,de,zt.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Mt+1,Ie,zt.width,zt.height,0,ee,de,zt.data)}}else{we?qe&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,ee,de,N[Te]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Ie,ee,de,N[Te]);for(let Mt=0;Mt<Ye.length;Mt++){let zt=Ye[Mt];we?qe&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Mt+1,0,0,ee,de,zt.image[Te]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Mt+1,Ie,ee,de,zt.image[Te])}}}_(E)&&E.mipmapsAutoUpdate===!0&&M(e.TEXTURE_CUBE_MAP),ve.__version=K.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function Be(R,E,W,ie,K,ve){let ye=s.convert(W.format,W.colorSpace),G=s.convert(W.type),re=w(W.internalFormat,ye,G,W.normalized,W.colorSpace),Ee=r.get(E),je=r.get(W);if(je.__renderTarget=E,!Ee.__hasExternalTextures){let N=Math.max(1,E.width>>ve),se=Math.max(1,E.height>>ve);K===e.TEXTURE_3D||K===e.TEXTURE_2D_ARRAY?i.texImage3D(K,ve,re,N,se,E.depth,0,ye,G,null):i.texImage2D(K,ve,re,N,se,0,ye,G,null)}i.bindFramebuffer(e.FRAMEBUFFER,R),Rt(E)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ie,K,je.__webglTexture,0,me(E)):(K===e.TEXTURE_2D||K>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,ie,K,je.__webglTexture,ve),i.bindFramebuffer(e.FRAMEBUFFER,null)}function We(R,E,W){if(e.bindRenderbuffer(e.RENDERBUFFER,R),E.depthBuffer){let ie=E.depthTexture,K=ie&&ie.isDepthTexture?ie.type:null,ve=v(E.stencilBuffer,K),ye=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Rt(E)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,me(E),ve,E.width,E.height):W?e.renderbufferStorageMultisample(e.RENDERBUFFER,me(E),ve,E.width,E.height):e.renderbufferStorage(e.RENDERBUFFER,ve,E.width,E.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,ye,e.RENDERBUFFER,R)}else{let ie=E.textures;for(let K=0;K<ie.length;K++){let ve=ie[K],ye=s.convert(ve.format,ve.colorSpace),G=s.convert(ve.type),re=w(ve.internalFormat,ye,G,ve.normalized,ve.colorSpace);Rt(E)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,me(E),re,E.width,E.height):W?e.renderbufferStorageMultisample(e.RENDERBUFFER,me(E),re,E.width,E.height):e.renderbufferStorage(e.RENDERBUFFER,re,E.width,E.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ft(R,E,W){let ie=E.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(e.FRAMEBUFFER,R),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=r.get(E.depthTexture);K.__renderTarget=E;let ve=ie?E.depthTexture.image[0]:E.depthTexture.image;(!K.__webglTexture||ve.width!==E.width||ve.height!==E.height)&&(ve.width=E.width,ve.height=E.height,E.depthTexture.needsUpdate=!0),ie?Q(E.depthTexture,0):fe(E.depthTexture,0);let ye=K.__webglTexture,G=me(E),re=ie?e.TEXTURE_CUBE_MAP_POSITIVE_X+W:e.TEXTURE_2D,Ee=E.depthTexture.format===xr?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(E.depthTexture.format===Sr)Rt(E)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Ee,re,ye,0,G):e.framebufferTexture2D(e.FRAMEBUFFER,Ee,re,ye,0);else if(E.depthTexture.format===xr)Rt(E)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Ee,re,ye,0,G):e.framebufferTexture2D(e.FRAMEBUFFER,Ee,re,ye,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function mt(R){let E=r.get(R),W=R.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==R.depthTexture){let ie=R.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ie){let K=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ie.removeEventListener("dispose",K)};ie.addEventListener("dispose",K),E.__depthDisposeCallback=K}E.__boundDepthTexture=ie}if(R.depthTexture&&!E.__autoAllocateDepthBuffer)if(W)for(let ie=0;ie<6;ie++)ft(E.__webglFramebuffer[ie],R,ie);else R.texture.mipmaps.length>0?ft(E.__webglFramebuffer[0],R,0):ft(E.__webglFramebuffer,R,0);else if(W){E.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(i.bindFramebuffer(e.FRAMEBUFFER,E.__webglFramebuffer[ie]),E.__webglDepthbuffer[ie]===void 0)E.__webglDepthbuffer[ie]=e.createRenderbuffer(),We(E.__webglDepthbuffer[ie],R,!1);else{let K=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ve=E.__webglDepthbuffer[ie];e.bindRenderbuffer(e.RENDERBUFFER,ve),e.framebufferRenderbuffer(e.FRAMEBUFFER,K,e.RENDERBUFFER,ve)}}else if(R.texture.mipmaps.length>0?i.bindFramebuffer(e.FRAMEBUFFER,E.__webglFramebuffer[0]):i.bindFramebuffer(e.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=e.createRenderbuffer(),We(E.__webglDepthbuffer,R,!1);else{let ie=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,K=E.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,K),e.framebufferRenderbuffer(e.FRAMEBUFFER,ie,e.RENDERBUFFER,K)}i.bindFramebuffer(e.FRAMEBUFFER,null)}function Et(R,E,W){let ie=r.get(R);E!==void 0&&Be(ie.__webglFramebuffer,R,R.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),W!==void 0&&mt(R)}function B(R){let E=R.texture,W=r.get(R),ie=r.get(E);R.addEventListener("dispose",U),A(R);let K=R.textures,ve=R.isWebGLCubeRenderTarget===!0,ye=K.length>1;if(ye||(ie.__webglTexture===void 0&&(ie.__webglTexture=e.createTexture()),ie.__version=E.version,n.memory.textures++),ve){W.__webglFramebuffer=[];for(let G=0;G<6;G++)if(E.mipmaps.length>0){W.__webglFramebuffer[G]=[];for(let re=0;re<E.mipmaps.length;re++)W.__webglFramebuffer[G][re]=e.createFramebuffer()}else W.__webglFramebuffer[G]=e.createFramebuffer()}else{if(E.mipmaps.length>0){W.__webglFramebuffer=[];for(let G=0;G<E.mipmaps.length;G++)W.__webglFramebuffer[G]=e.createFramebuffer()}else W.__webglFramebuffer=e.createFramebuffer();if(ye)for(let G=0,re=K.length;G<re;G++){let Ee=r.get(K[G]);Ee.__webglTexture===void 0&&(Ee.__webglTexture=e.createTexture(),n.memory.textures++)}if(R.samples>0&&Rt(R)===!1){W.__webglMultisampledFramebuffer=e.createFramebuffer(),W.__webglColorRenderbuffer=[],i.bindFramebuffer(e.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let G=0;G<K.length;G++){let re=K[G];W.__webglColorRenderbuffer[G]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,W.__webglColorRenderbuffer[G]);let Ee=s.convert(re.format,re.colorSpace),je=s.convert(re.type),N=w(re.internalFormat,Ee,je,re.normalized,re.colorSpace,R.isXRRenderTarget===!0),se=me(R);e.renderbufferStorageMultisample(e.RENDERBUFFER,se,N,R.width,R.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+G,e.RENDERBUFFER,W.__webglColorRenderbuffer[G])}e.bindRenderbuffer(e.RENDERBUFFER,null),R.depthBuffer&&(W.__webglDepthRenderbuffer=e.createRenderbuffer(),We(W.__webglDepthRenderbuffer,R,!0)),i.bindFramebuffer(e.FRAMEBUFFER,null)}}if(ve){i.bindTexture(e.TEXTURE_CUBE_MAP,ie.__webglTexture),Nt(e.TEXTURE_CUBE_MAP,E);for(let G=0;G<6;G++)if(E.mipmaps.length>0)for(let re=0;re<E.mipmaps.length;re++)Be(W.__webglFramebuffer[G][re],R,E,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+G,re);else Be(W.__webglFramebuffer[G],R,E,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+G,0);_(E)?M(e.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),i.unbindTexture()}else if(ye){for(let G=0,re=K.length;G<re;G++){let Ee=K[G],je=r.get(Ee),N=e.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(N=R.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(N,je.__webglTexture),Nt(N,Ee),Be(W.__webglFramebuffer,R,Ee,e.COLOR_ATTACHMENT0+G,N,0),_(Ee)&&M(N)}i.unbindTexture()}else{let G=e.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(G=R.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(G,ie.__webglTexture),Nt(G,E),E.mipmaps.length>0)for(let re=0;re<E.mipmaps.length;re++)Be(W.__webglFramebuffer[re],R,E,e.COLOR_ATTACHMENT0,G,re);else Be(W.__webglFramebuffer,R,E,e.COLOR_ATTACHMENT0,G,0);_(E)?M(G):E.mipmaps.length>0&&e.texParameteri(G,e.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),i.unbindTexture()}R.depthBuffer&&mt(R)}function ni(R){let E=R.textures;for(let W=0,ie=E.length;W<ie;W++){let K=E[W];if(_(K)&&K.mipmapsAutoUpdate===!0){let ve=S(R),ye=r.get(K).__webglTexture;i.bindTexture(ve,ye),M(ve),i.unbindTexture()}}}let nt=[];function Jt(R){if(R.samples>0){if(Rt(R)===!1){let E=R.textures,W=R.width,ie=R.height,K=e.COLOR_BUFFER_BIT,ve=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ye=r.get(R),G=E.length>1;if(G)for(let re=0;re<E.length;re++)i.bindFramebuffer(e.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+re,e.RENDERBUFFER,null),i.bindFramebuffer(e.FRAMEBUFFER,ye.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+re,e.TEXTURE_2D,null,0);i.bindFramebuffer(e.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?i.bindFramebuffer(e.DRAW_FRAMEBUFFER,ye.__webglFramebuffer[0]):i.bindFramebuffer(e.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let re=0;re<E.length;re++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(K|=e.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(K|=e.STENCIL_BUFFER_BIT)),G){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,ye.__webglColorRenderbuffer[re]);let Ee=r.get(E[re]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Ee,0)}e.blitFramebuffer(0,0,W,ie,0,0,W,ie,K,e.NEAREST),l===!0&&(nt.length=0,nt.push(e.COLOR_ATTACHMENT0+re),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&nt.push(ve),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,nt))}if(i.bindFramebuffer(e.READ_FRAMEBUFFER,null),i.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),G)for(let re=0;re<E.length;re++){i.bindFramebuffer(e.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+re,e.RENDERBUFFER,ye.__webglColorRenderbuffer[re]);let Ee=r.get(E[re]).__webglTexture;i.bindFramebuffer(e.FRAMEBUFFER,ye.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+re,e.TEXTURE_2D,Ee,0)}i.bindFramebuffer(e.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let E=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[E])}}}function me(R){return Math.min(a.maxSamples,R.samples)}function Rt(R){let E=r.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Je(R){let E=n.render.frame;c.get(R)!==E&&(c.set(R,E),R.update())}function tt(R,E){let W=R.colorSpace,ie=R.format,K=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||W!==Kn&&W!==tr&&(_t.getTransfer(W)===Ct?(ie!==ir||K!==Ii)&&$e("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ke("WebGLTextures: Unsupported texture color space:",W)),E}function Qt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(h.width=R.naturalWidth||R.width,h.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(h.width=R.displayWidth,h.height=R.displayHeight):(h.width=R.width,h.height=R.height),h}this.allocateTextureUnit=J,this.resetTextureUnits=X,this.getTextureUnits=ne,this.setTextureUnits=le,this.setTexture2D=fe,this.setTexture2DArray=Ne,this.setTexture3D=be,this.setTextureCube=Q,this.rebindTextures=Et,this.setupRenderTarget=B,this.updateRenderTargetMipmap=ni,this.updateMultisampleRenderTarget=Jt,this.setupDepthRenderbuffer=mt,this.setupFrameBufferTexture=Be,this.useMultisampledRTT=Rt,this.dispose=k}function _x(e,t){function i(r,a=tr){let s,n=_t.getTransfer(a);if(r===Ii)return e.UNSIGNED_BYTE;if(r===fh)return e.UNSIGNED_SHORT_4_4_4_4;if(r===mh)return e.UNSIGNED_SHORT_5_5_5_1;if(r===Ju)return e.UNSIGNED_INT_5_9_9_9_REV;if(r===Ku)return e.UNSIGNED_INT_10F_11F_11F_REV;if(r===Yu)return e.BYTE;if(r===Zu)return e.SHORT;if(r===Ss)return e.UNSIGNED_SHORT;if(r===ph)return e.INT;if(r===ar)return e.UNSIGNED_INT;if(r===Li)return e.FLOAT;if(r===sr)return e.HALF_FLOAT;if(r===$u)return e.ALPHA;if(r===Qu)return e.RGB;if(r===ir)return e.RGBA;if(r===Sr)return e.DEPTH_COMPONENT;if(r===xr)return e.DEPTH_STENCIL;if(r===gh)return e.RED;if(r===yh)return e.RED_INTEGER;if(r===aa)return e.RG;if(r===vh)return e.RG_INTEGER;if(r===xh)return e.RGBA_INTEGER;if(r===Gn||r===Hn||r===Vn||r===Wn)if(n===Ct)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(r===Gn)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Hn)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Vn)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Wn)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(r===Gn)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Hn)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Vn)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Wn)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Pl||r===Il||r===Ll||r===Nl)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(r===Pl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Il)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Ll)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Nl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===zl||r===Ul||r===Dl||r===Ol||r===kl||r===Yn||r===Fl)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(r===zl||r===Ul)return n===Ct?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(r===Dl)return n===Ct?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(r===Ol)return s.COMPRESSED_R11_EAC;if(r===kl)return s.COMPRESSED_SIGNED_R11_EAC;if(r===Yn)return s.COMPRESSED_RG11_EAC;if(r===Fl)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===Bl||r===Gl||r===Hl||r===Vl||r===Wl||r===jl||r===Xl||r===ql||r===Yl||r===Zl||r===Jl||r===Kl||r===$l||r===Ql)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(r===Bl)return n===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Gl)return n===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Hl)return n===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Vl)return n===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Wl)return n===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===jl)return n===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Xl)return n===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===ql)return n===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Yl)return n===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Zl)return n===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Jl)return n===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Kl)return n===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===$l)return n===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Ql)return n===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===eh||r===th||r===ih)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(r===eh)return n===Ct?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===th)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===ih)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===rh||r===ah||r===Zn||r===sh)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(r===rh)return s.COMPRESSED_RED_RGTC1_EXT;if(r===ah)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Zn)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===sh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Fa?e.UNSIGNED_INT_24_8:e[r]!==void 0?e[r]:null}return{convert:i}}var Mx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bx=`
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

}`,wx=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Cd(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Er({vertexShader:Mx,fragmentShader:bx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new pt(new vi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Sx=class extends na{constructor(e,t){super();let i=this,r=null,a=1,s=null,n="local-floor",o=1,l=null,h=null,c=null,d=null,u=null,p=null,f=typeof XRWebGLBinding<"u",y=new wx,g={},m=t.getContextAttributes(),x=null,_=null,M=[],S=[],w=new ae,v=null,b=null,A=new Pi;A.viewport=new Pt;let P=new Pi;P.viewport=new Pt;let C=[A,P],U=new b0,D=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let $=M[J];return $===void 0&&($=new $o,M[J]=$),$.getTargetRaySpace()},this.getControllerGrip=function(J){let $=M[J];return $===void 0&&($=new $o,M[J]=$),$.getGripSpace()},this.getHand=function(J){let $=M[J];return $===void 0&&($=new $o,M[J]=$),$.getHandSpace()};function k(J){let $=S.indexOf(J.inputSource);if($===-1)return;let fe=M[$];fe!==void 0&&(fe.update(J.inputSource,J.frame,l||s),fe.dispatchEvent({type:J.type,data:J.inputSource}))}function Z(){r.removeEventListener("select",k),r.removeEventListener("selectstart",k),r.removeEventListener("selectend",k),r.removeEventListener("squeeze",k),r.removeEventListener("squeezestart",k),r.removeEventListener("squeezeend",k),r.removeEventListener("end",Z),r.removeEventListener("inputsourceschange",H);for(let J=0;J<M.length;J++){let $=S[J];$!==null&&(S[J]=null,M[J].disconnect($))}D=null,O=null,y.reset();for(let J in g)delete g[J];if(e.setRenderTarget(x),u=null,d=null,c=null,r=null,_=null,le.stop(),i.isPresenting=!1,e.setPixelRatio(v),e.setSize(w.width,w.height,!1),b!==null){let J=b.camera;J.fov=b.fov,J.zoom=b.zoom,J.updateProjectionMatrix(),b=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){a=J,i.isPresenting===!0&&$e("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){n=J,i.isPresenting===!0&&$e("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||s},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return c===null&&f&&(c=new XRWebGLBinding(r,t)),c},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(J){if(r=J,r!==null){if(x=e.getRenderTarget(),r.addEventListener("select",k),r.addEventListener("selectstart",k),r.addEventListener("selectend",k),r.addEventListener("squeeze",k),r.addEventListener("squeezestart",k),r.addEventListener("squeezeend",k),r.addEventListener("end",Z),r.addEventListener("inputsourceschange",H),m.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(w),f&&"createProjectionLayer"in XRWebGLBinding.prototype){let $=null,fe=null,Ne=null;m.depth&&(Ne=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,$=m.stencil?xr:Sr,fe=m.stencil?Fa:ar);let be={colorFormat:t.RGBA8,depthFormat:Ne,scaleFactor:a};c=this.getBinding(),d=c.createProjectionLayer(be),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new rr(d.textureWidth,d.textureHeight,{format:ir,type:Ii,depthTexture:new Ha(d.textureWidth,d.textureHeight,fe,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let $={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:a};u=new XRWebGLLayer(r,t,$),r.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),_=new rr(u.framebufferWidth,u.framebufferHeight,{format:ir,type:Ii,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(o),l=null,s=await r.requestReferenceSpace(n),le.setContext(r),le.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function H(J){for(let $=0;$<J.removed.length;$++){let fe=J.removed[$],Ne=S.indexOf(fe);Ne>=0&&(S[Ne]=null,M[Ne].disconnect(fe))}for(let $=0;$<J.added.length;$++){let fe=J.added[$],Ne=S.indexOf(fe);if(Ne===-1){for(let Q=0;Q<M.length;Q++)if(Q>=S.length){S.push(fe),Ne=Q;break}else if(S[Q]===null){S[Q]=fe,Ne=Q;break}if(Ne===-1)break}let be=M[Ne];be&&be.connect(fe)}}function q(J,$){$===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices($.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(r===null)return;let $=J.near,fe=J.far;y.texture!==null&&(y.depthNear>0&&($=y.depthNear),y.depthFar>0&&(fe=y.depthFar)),U.near=P.near=A.near=$,U.far=P.far=A.far=fe,(D!==U.near||O!==U.far)&&(r.updateRenderState({depthNear:U.near,depthFar:U.far}),D=U.near,O=U.far),U.layers.mask=J.layers.mask|6,A.layers.mask=U.layers.mask&-5,P.layers.mask=U.layers.mask&-3;let Ne=J.parent,be=U.cameras;q(U,Ne);for(let Q=0;Q<be.length;Q++)q(be[Q],Ne);U.projectionMatrix.copy(A.projectionMatrix),U.projectionMatrixInverse.copy(A.projectionMatrixInverse),b===null&&J.isPerspectiveCamera&&(b={camera:J,fov:J.fov,zoom:J.zoom}),z(J,U,Ne)};function z(J,$,fe){fe===null?J.matrix.copy($.matrixWorld):(J.matrix.copy(fe.matrixWorld),J.matrix.invert(),J.matrix.multiply($.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy($.projectionMatrix),J.projectionMatrixInverse.copy($.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=to*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(d===null&&u===null))return o},this.setFoveation=function(J){o=J,d!==null&&(d.fixedFoveation=J),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=J)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(U)},this.getCameraTexture=function(J){return g[J]};let X=null;function ne(J,$){if(h=$.getViewerPose(l||s),p=$,h!==null){let fe=h.views;u!==null&&(e.setRenderTargetFramebuffer(_,u.framebuffer),e.setRenderTarget(_));let Ne=!1;fe.length!==U.cameras.length&&(U.cameras.length=0,Ne=!0);for(let Q=0;Q<fe.length;Q++){let Fe=fe[Q],vt=null;if(u!==null)vt=u.getViewport(Fe);else{let Nt=c.getViewSubImage(d,Fe);vt=Nt.viewport,Q===0&&(e.setRenderTargetTextures(_,Nt.colorTexture,Nt.depthStencilTexture),e.setRenderTarget(_))}let De=C[Q];De===void 0&&(De=new Pi,De.layers.enable(Q),De.viewport=new Pt,C[Q]=De),De.matrix.fromArray(Fe.transform.matrix),De.matrix.decompose(De.position,De.quaternion,De.scale),De.projectionMatrix.fromArray(Fe.projectionMatrix),De.projectionMatrixInverse.copy(De.projectionMatrix).invert(),De.viewport.set(vt.x,vt.y,vt.width,vt.height),Q===0&&(U.matrix.copy(De.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Ne===!0&&U.cameras.push(De)}let be=r.enabledFeatures;if(be&&be.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&f){c=i.getBinding();let Q=c.getDepthInformation(fe[0]);Q&&Q.isValid&&Q.texture&&y.init(Q,r.renderState)}if(be&&be.includes("camera-access")&&f){e.state.unbindTexture(),c=i.getBinding();for(let Q=0;Q<fe.length;Q++){let Fe=fe[Q].camera;if(Fe){let vt=g[Fe];vt||(vt=new Cd,g[Fe]=vt);let De=c.getCameraImage(Fe);vt.sourceTexture=De}}}}for(let fe=0;fe<M.length;fe++){let Ne=S[fe],be=M[fe];Ne!==null&&be!==void 0&&be.update(Ne,$,l||s)}X&&X(J,$),$.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:$}),p=null}let le=new dp;le.setAnimationLoop(ne),this.setAnimationLoop=function(J){X=J},this.dispose=function(){}}},Ex=new lt,Sp=new rt;Sp.set(-1,0,0,0,1,0,0,0,1);function Tx(e,t){function i(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function r(g,m){m.color.getRGB(g.fogColor.value,sp(e)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function a(g,m,x,_,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(g,m):m.isMeshLambertMaterial?(s(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(g,m),d(g,m)):m.isMeshPhongMaterial?(s(g,m),c(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(g,m),u(g,m),m.isMeshPhysicalMaterial&&p(g,m,M)):m.isMeshMatcapMaterial?(s(g,m),f(g,m)):m.isMeshDepthMaterial?s(g,m):m.isMeshDistanceMaterial?(s(g,m),y(g,m)):m.isMeshNormalMaterial?s(g,m):m.isLineBasicMaterial?(n(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,x,_):m.isSpriteMaterial?h(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,i(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,i(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,i(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===di&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,i(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===di&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,i(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,i(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,i(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let x=t.get(m),_=x.envMap,M=x.envMapRotation;_&&(g.envMap.value=_,g.envMapRotation.value.setFromMatrix4(Ex.makeRotationFromEuler(M)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Sp),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,i(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,i(m.aoMap,g.aoMapTransform))}function n(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,i(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,x,_){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*x,g.scale.value=_*.5,m.map&&(g.map.value=m.map,i(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,i(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,i(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,i(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,i(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,i(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,x){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,i(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,i(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,i(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,i(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,i(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,i(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===di&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,i(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,i(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,i(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,i(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,i(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,i(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,i(m.specularIntensityMap,g.specularIntensityMapTransform))}function f(g,m){m.matcap&&(g.matcap.value=m.matcap)}function y(g,m){let x=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:a}}function Ax(e,t,i,r){let a={},s={};function n(x,_){let M=_.program;r.uniformBlockBinding(x,M,a[x.id])}function o(x,_){let M=a[x.id];M===void 0&&(f(x),M=l(x),a[x.id]=M,x.addEventListener("dispose",g));let S=_.program;r.updateUBOMapping(x,S);let w=t.render.frame;s[x.id]!==w&&(h(x),s[x.id]=w)}function l(x){let _=e.createBuffer(),M=x.__size,S=x.usage;return e.bindBuffer(e.UNIFORM_BUFFER,_),e.bufferData(e.UNIFORM_BUFFER,M,S),e.bindBuffer(e.UNIFORM_BUFFER,null),_}function h(x){let _=a[x.id],M=x.uniforms,S=x.__cache;e.bindBuffer(e.UNIFORM_BUFFER,_);for(let w=0,v=M.length;w<v;w++){let b=M[w];if(Array.isArray(b))for(let A=0,P=b.length;A<P;A++)c(b[A],w,A,S);else c(b,w,0,S)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function c(x,_,M,S){if(u(x,_,M,S)===!0){let w=x.__offset,v=x.value;if(Array.isArray(v)){let b=0;for(let A=0;A<v.length;A++){let P=v[A],C=y(P,!0);d(P,x.__data,b),b+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else d(v,x.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,w,x.__data)}}function d(x,_,M){typeof x=="number"||typeof x=="boolean"?_[M]=x:x.isMatrix3?(_[M]=x.elements[0],_[M+1]=x.elements[1],_[M+2]=x.elements[2],_[M+3]=0,_[M+4]=x.elements[3],_[M+5]=x.elements[4],_[M+6]=x.elements[5],_[M+7]=0,_[M+8]=x.elements[6],_[M+9]=x.elements[7],_[M+10]=x.elements[8],_[M+11]=0):ArrayBuffer.isView(x)?_.set(x.subarray(0,_.length-M),M):x.toArray(_,M)}function u(x,_,M,S){let w=x.value,v=_+"_"+M;if(Array.isArray(w)){S[v]===void 0&&(S[v]=[]);let b=S[v],A=!1;for(let P=0;P<w.length;P++)p(w[P],b,P)===!0&&(A=!0);return A}return p(w,S,v)}function p(x,_,M){if(_[M]===void 0)return typeof x=="number"||typeof x=="boolean"?_[M]=x:ArrayBuffer.isView(x)?_[M]=x.slice():_[M]=x.clone(),!0;{let S=_[M];if(typeof x=="number"||typeof x=="boolean"){if(S!==x)return _[M]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(S.equals(x)===!1)return S.copy(x),!0}}return!1}function f(x){let _=x.uniforms,M=0,S=16;for(let v=0,b=_.length;v<b;v++){let A=Array.isArray(_[v])?_[v]:[_[v]];for(let P=0,C=A.length;P<C;P++){let U=A[P],D=Array.isArray(U.value)?U.value:[U.value],O=Array.isArray(_[v])||Array.isArray(U.value),k=M;for(let H=0,q=D.length;H<q;H++){let z=D[H],X=y(z,O),ne=M%S,le=ne%X.boundary,J=ne+le;M+=le,J!==0&&S-J<X.storage&&(M+=S-J),H===0&&(k=M),M+=X.storage}let Z=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new Z((M-k)/Float32Array.BYTES_PER_ELEMENT),U.__offset=k}}let w=M%S;return w>0&&(M+=S-w),x.__size=M,x.__cache={},this}function y(x,_){let M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=16,M.storage=48):x.isMatrix4?(M.boundary=16,M.storage=64):x.isTexture?$e("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(M.boundary=16,M.storage=x.byteLength):$e("WebGLRenderer: Unsupported uniform value type.",x),_===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(x){let _=x.target;_.removeEventListener("dispose",g),e.deleteBuffer(a[_.id]),delete a[_.id],delete s[_.id]}function m(){for(let x in a)e.deleteBuffer(a[x]);a={},s={}}return{bind:n,update:o,dispose:m}}var Rx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Qi=null;function Cx(){return Qi===null&&(Qi=new bd(Rx,16,16,aa,sr),Qi.name="DFG_LUT",Qi.minFilter=bi,Qi.magFilter=bi,Qi.wrapS=_r,Qi.wrapT=_r,Qi.generateMipmaps=!1,Qi.needsUpdate=!0),Qi}var Ep=class{constructor(e={}){let{canvas:t=Df(),context:i=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:n=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:c=!1,reversedDepthBuffer:d=!1,outputBufferType:u=Ii}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=s;let f=u,y=new Set([xh,vh,yh]),g=new Set([Ii,ar,Ss,Fa,fh,mh]),m=new Uint32Array(4),x=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},M=null,S=null,w=[],v=[],b=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=br,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,P=!1,C=null,U=null,D=null,O=null;this._outputColorSpace=Ht;let k=0,Z=0,H=null,q=-1,z=null,X=new Pt,ne=new Pt,le=null,J=new Qe(0),$=0,fe=t.width,Ne=t.height,be=1,Q=null,Fe=null,vt=new Pt(0,0,fe,Ne),De=new Pt(0,0,fe,Ne),Nt=!1,he=new Ga,pe=new wd,ce=!1,Re=!1,ze=new lt,Be=new I,We=new Pt,ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},mt=!1;function Et(){return H===null?be:1}let B=i;function ni(T,F){return t.getContext(T,F)}let nt,Jt,me,Rt,Je,tt,Qt,R,E,W,ie,K,ve,ye,G,re,Ee,je,N,se,ee,de,Ie;try{let T={alpha:!0,depth:r,stencil:a,antialias:n,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:c};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r188"),t.addEventListener("webglcontextlost",qe,!1),t.addEventListener("webglcontextrestored",gt,!1),t.addEventListener("webglcontextcreationerror",Ye,!1),B===null){let F="webgl2";if(B=ni(F,T),B===null)throw ni(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}we()}catch(T){throw t.removeEventListener("webglcontextlost",qe,!1),t.removeEventListener("webglcontextrestored",gt,!1),t.removeEventListener("webglcontextcreationerror",Ye,!1),Ke("WebGLRenderer: "+T.message),T}function we(){nt=new Ny(B),nt.init(),ee=new _x(B,nt),Jt=new by(B,nt,e,ee),me=new vx(B,nt),Jt.reversedDepthBuffer&&d&&me.buffers.depth.setReversed(!0),U=B.createFramebuffer(),D=B.createFramebuffer(),O=B.createFramebuffer(),Rt=new Dy(B),Je=new ax,tt=new xx(B,nt,me,Je,Jt,ee,Rt),Qt=new Ly(A),R=new z0(B),de=new _y(B,R),E=new zy(B,R,Rt,de),W=new ky(B,E,R,de,Rt),je=new Oy(B,Jt,tt),G=new wy(Je),ie=new rx(A,Qt,nt,Jt,de,G),K=new Tx(A,Je),ve=new nx,ye=new dx(nt),Ee=new xy(A,Qt,me,W,p,o),re=new yx(A,W,Jt),Ie=new Ax(B,Rt,Jt,me),N=new My(B,nt,Rt),se=new Uy(B,nt,Rt),Rt.programs=ie.programs,A.capabilities=Jt,A.extensions=nt,A.properties=Je,A.renderLists=ve,A.shadowMap=re,A.state=me,A.info=Rt}f!==Ii&&(b=new By(f,t.width,t.height,n,r,a));let te=new Sx(A,B);this.xr=te,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let T=nt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=nt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return be},this.setPixelRatio=function(T){T===void 0||T===be||(be=T,this.setSize(fe,Ne,!1))},this.getSize=function(T){return T.set(fe,Ne)},this.setSize=function(T,F,Y=!0){if(te.isPresenting){$e("WebGLRenderer: Can't change size while VR device is presenting.");return}fe=T,Ne=F,t.width=Math.floor(T*be),t.height=Math.floor(F*be),Y===!0&&(t.style.width=T+"px",t.style.height=F+"px"),b!==null&&b.setSize(t.width,t.height),this.setViewport(0,0,T,F)},this.getDrawingBufferSize=function(T){return T.set(fe*be,Ne*be).floor()},this.setDrawingBufferSize=function(T,F,Y){fe=T,Ne=F,be=Y,t.width=Math.floor(T*Y),t.height=Math.floor(F*Y),b!==null&&b.setSize(t.width,t.height),this.setViewport(0,0,T,F)},this.setEffects=function(T){if(f===Ii){Ke("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let F=0;F<T.length;F++)if(T[F].isOutputPass===!0){$e("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}b.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(X)},this.getViewport=function(T){return T.copy(vt)},this.setViewport=function(T,F,Y,j){T.isVector4?vt.set(T.x,T.y,T.z,T.w):vt.set(T,F,Y,j),me.viewport(X.copy(vt).multiplyScalar(Et()).round())},this.getScissor=function(T){return T.copy(De)},this.setScissor=function(T,F,Y,j){T.isVector4?De.set(T.x,T.y,T.z,T.w):De.set(T,F,Y,j),me.scissor(ne.copy(De).multiplyScalar(Et()).round())},this.getScissorTest=function(){return Nt},this.setScissorTest=function(T){me.setScissorTest(Nt=T)},this.setOpaqueSort=function(T){Q=T},this.setTransparentSort=function(T){Fe=T},this.getClearColor=function(T){return T.copy(Ee.getClearColor())},this.setClearColor=function(){Ee.setClearColor(...arguments)},this.getClearAlpha=function(){return Ee.getClearAlpha()},this.setClearAlpha=function(){Ee.setClearAlpha(...arguments)},this.clear=function(T=!0,F=!0,Y=!0){let j=0;if(T){let V=!1;if(H!==null){let ue=H.texture.format;V=y.has(ue)}if(V){let ue=H.texture.type,_e=g.has(ue),xe=Ee.getClearColor(),Le=Ee.getClearAlpha(),et=xe.r,ot=xe.g,bt=xe.b;_e?(m[0]=et,m[1]=ot,m[2]=bt,m[3]=Le,B.clearBufferuiv(B.COLOR,0,m)):(x[0]=et,x[1]=ot,x[2]=bt,x[3]=Le,B.clearBufferiv(B.COLOR,0,x))}else j|=B.COLOR_BUFFER_BIT}F&&(j|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(j|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&B.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),C=T},this.dispose=function(){t.removeEventListener("webglcontextlost",qe,!1),t.removeEventListener("webglcontextrestored",gt,!1),t.removeEventListener("webglcontextcreationerror",Ye,!1),b!==null&&b.dispose(),Ee.dispose(),ve.dispose(),ye.dispose(),tt.dispose(),Je.dispose(),Qt.dispose(),W.dispose(),E.dispose(),de.dispose(),Ie.dispose(),ie.dispose(),te.dispose(),te.removeEventListener("sessionstart",rc),te.removeEventListener("sessionend",ac),Xr.stop()};function qe(T){T.preventDefault(),eo("WebGLRenderer: Context Lost."),P=!0}function gt(){eo("WebGLRenderer: Context Restored."),P=!1;let T=Rt.autoReset,F=re.enabled,Y=re.autoUpdate,j=re.needsUpdate,V=re.type;we(),Rt.autoReset=T,re.enabled=F,re.autoUpdate=Y,re.needsUpdate=j,re.type=V}function Ye(T){Ke("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Te(T){let F=T.target;F.removeEventListener("dispose",Te),Mt(F)}function Mt(T){zt(T),Je.remove(T)}function zt(T){let F=Je.get(T).programs;F!==void 0&&(F.forEach(function(Y){ie.releaseProgram(Y)}),(T.isShaderMaterial||T.isNodeMaterial)&&ie.releaseShaderCache(T))}this.renderBufferDirect=function(T,F,Y,j,V,ue){F===null&&(F=ft);let _e=V.isMesh&&V.matrixWorld.determinantAffine()<0,xe=Kp(T,F,Y,j,V);me.setMaterial(j,_e);let Le=Y.index,et=1;if(j.wireframe===!0){if(Le=E.getWireframeAttribute(Y),Le===void 0)return;et=2}let ot=Y.drawRange,bt=Y.attributes.position,Oe=ot.start*et,Tt=(ot.start+ot.count)*et;ue!==null&&(Oe=Math.max(Oe,ue.start*et),Tt=Math.min(Tt,(ue.start+ue.count)*et)),Le!==null?(Oe=Math.max(Oe,0),Tt=Math.min(Tt,Le.count)):bt!=null&&(Oe=Math.max(Oe,0),Tt=Math.min(Tt,bt.count));let Xt=Tt-Oe;if(Xt<0||Xt===1/0)return;de.setup(V,j,xe,Y,Le);let Ut,Ot=N;if(Le!==null&&(Ut=R.get(Le),Ot=se,Ot.setIndex(Ut)),V.isMesh)j.wireframe===!0?(me.setLineWidth(j.wireframeLinewidth*Et()),Ot.setMode(B.LINES)):Ot.setMode(B.TRIANGLES);else if(V.isLine){let qt=j.linewidth;qt===void 0&&(qt=1),me.setLineWidth(qt*Et()),V.isLineSegments?Ot.setMode(B.LINES):V.isLineLoop?Ot.setMode(B.LINE_LOOP):Ot.setMode(B.LINE_STRIP)}else V.isPoints?Ot.setMode(B.POINTS):V.isSprite&&Ot.setMode(B.TRIANGLES);if(V.isBatchedMesh)if(nt.get("WEBGL_multi_draw"))Ot.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let qt=V._multiDrawStarts,Ge=V._multiDrawCounts,mi=V._multiDrawCount,qr=Le?R.get(Le).bytesPerElement:1,Yr=Je.get(j).currentProgram.getUniforms();for(let li=0;li<mi;li++)Yr.setValue(B,"_gl_DrawID",li),Ot.render(qt[li]/qr,Ge[li])}else if(V.isInstancedMesh)Ot.renderInstances(Oe,Xt,V.count);else if(Y.isInstancedBufferGeometry){let qt=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ge=Math.min(Y.instanceCount,qt);Ot.renderInstances(Oe,Xt,Ge)}else Ot.render(Oe,Xt)};function ic(T,F,Y,j){C!==null&&T.isNodeMaterial&&C.setObject(j,T),ce===!0&&G.setState(T,Y,!1),T.transparent===!0&&T.side===Mi&&T.forceSinglePass===!1?(T.side=di,T.needsUpdate=!0,rs(T,F,j),T.side=ia,T.needsUpdate=!0,rs(T,F,j),T.side=Mi):rs(T,F,j)}this.compile=function(T,F,Y=null){Y===null&&(Y=T),C!==null&&C.renderStart(T,F,Y),S=ye.get(Y),S.init(F),v.push(S),Y.traverseVisible(function(V){V.isLight&&V.layers.test(F.layers)&&(S.pushLight(V),V.castShadow&&S.pushShadow(V))}),T!==Y&&T.traverseVisible(function(V){V.isLight&&V.layers.test(F.layers)&&(S.pushLight(V),V.castShadow&&S.pushShadow(V))}),S.setupLights(),C!==null&&C.updateLights(S.state.lightsArray),Re=this.localClippingEnabled,ce=G.init(this.clippingPlanes,Re),ce===!0&&G.setGlobalState(this.clippingPlanes,F),C!==null&&re.render(S.state.shadowsArray,Y,F);let j=new Set;return T.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let ue=V.material;if(ue)if(Array.isArray(ue))for(let _e=0;_e<ue.length;_e++){let xe=ue[_e];ic(xe,Y,F,V),j.add(xe)}else ic(ue,Y,F,V),j.add(ue)}),S=v.pop(),C!==null&&C.renderEnd(),j},this.compileAsync=function(T,F,Y=null){let j=this.compile(T,F,Y);return new Promise(V=>{function ue(){if(j.forEach(function(_e){let xe=Je.get(_e).currentProgram;(xe===void 0||xe.isReady())&&j.delete(_e)}),j.size===0){V(T);return}setTimeout(ue,10)}nt.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let Fo=null;function Zp(T){Fo&&Fo(T)}function rc(){Xr.stop()}function ac(){Xr.start()}let Xr=new dp;Xr.setAnimationLoop(Zp),typeof self<"u"&&Xr.setContext(self),this.setAnimationLoop=function(T){Fo=T,te.setAnimationLoop(T),T===null?Xr.stop():Xr.start()},te.addEventListener("sessionstart",rc),te.addEventListener("sessionend",ac),this.render=function(T,F){if(F!==void 0&&F.isCamera!==!0){Ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;C!==null&&C.renderStart(T,F);let Y=te.enabled===!0&&te.isPresenting===!0,j=b!==null&&(H===null||Y)&&b.begin(A,H);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(b===null||b.isCompositing()===!1)&&(te.cameraAutoUpdate===!0&&te.updateCamera(F),F=te.getCamera()),T.isScene===!0&&T.onBeforeRender(A,T,F,H),S=ye.get(T,v.length),S.init(F),S.state.textureUnits=tt.getTextureUnits(),v.push(S),ze.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?pe.setFromArrayCamera(F):he.setFromProjectionMatrix(ze,ji,F.reversedDepth),Re=this.localClippingEnabled,ce=G.init(this.clippingPlanes,Re),M=ve.get(T,w.length),M.init(),w.push(M),this.info.render.frame++,te.enabled===!0&&te.isPresenting===!0){let ue=A.xr.getDepthSensingMesh();ue!==null&&Bo(ue,F,-1/0,A.sortObjects)}Bo(T,F,0,A.sortObjects),M.finish(),C!==null&&C.updateLights(S.state.lightsArray),A.sortObjects===!0&&M.sort(Q,Fe),mt=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,mt&&Ee.addToRenderList(M,T),this.info.autoReset===!0&&this.info.reset(),ce===!0&&G.beginShadows();let V=S.state.shadowsArray;if(re.render(V,T,F),ce===!0&&G.endShadows(),(j&&b.hasRenderPass())===!1){let ue=M.opaque,_e=M.transmissive;if(S.setupLights(),F.isArrayCamera){let xe=F.cameras;if(_e.length>0)for(let Le=0,et=xe.length;Le<et;Le++){let ot=xe[Le];nc(ue,_e,T,ot)}mt&&Ee.render(T);for(let Le=0,et=xe.length;Le<et;Le++){let ot=xe[Le];sc(M,T,ot,ot.viewport)}}else _e.length>0&&nc(ue,_e,T,F),mt&&Ee.render(T),sc(M,T,F)}H!==null&&Z===0&&(tt.updateMultisampleRenderTarget(H),tt.updateRenderTargetMipmap(H)),j&&b.end(A),T.isScene===!0&&T.onAfterRender(A,T,F),de.resetDefaultState(),q=-1,z=null,v.pop(),v.length>0?(S=v[v.length-1],tt.setTextureUnits(S.state.textureUnits),ce===!0&&G.setGlobalState(A.clippingPlanes,S.state.camera)):S=null,w.pop(),w.length>0?M=w[w.length-1]:M=null,C!==null&&C.renderEnd()};function Bo(T,F,Y,j){if(T.visible===!1)return;if(T.layers.test(F.layers)){if(T.isGroup)Y=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(F);else if(T.isLight)S.pushLight(T),T.castShadow&&S.pushShadow(T);else if(T.isSprite){let ue=F.isArrayCamera?pe:he;if(!T.frustumCulled||T.intersectsFrustum(ue)){j&&We.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ze);let _e=W.update(T),xe=T.material;xe.visible&&M.push(T,_e,xe,Y,We.z,null,F)}}else if(T.isMesh||T.isLine||T.isPoints){let ue=F.isArrayCamera?pe:he;if(!T.frustumCulled||T.intersectsFrustum(ue)){let _e=W.update(T),xe=T.material;if(j&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),We.copy(T.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),We.copy(_e.boundingSphere.center)),We.applyMatrix4(T.matrixWorld).applyMatrix4(ze)),Array.isArray(xe)){let Le=_e.groups;for(let et=0,ot=Le.length;et<ot;et++){let bt=Le[et],Oe=xe[bt.materialIndex];Oe&&Oe.visible&&M.push(T,_e,Oe,Y,We.z,bt,F)}}else xe.visible&&M.push(T,_e,xe,Y,We.z,null,F)}}}let V=T.children;for(let ue=0,_e=V.length;ue<_e;ue++)Bo(V[ue],F,Y,j)}function sc(T,F,Y,j){let{opaque:V,transmissive:ue,transparent:_e}=T;S.setupLightsView(Y),ce===!0&&G.setGlobalState(A.clippingPlanes,Y),j&&me.viewport(X.copy(j)),V.length>0&&Ks(V,F,Y),ue.length>0&&Ks(ue,F,Y),_e.length>0&&Ks(_e,F,Y),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function nc(T,F,Y,j){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[j.id]===void 0){let bt=nt.has("EXT_color_buffer_half_float")||nt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[j.id]=new rr(1,1,{generateMipmaps:!0,type:bt?sr:Ii,minFilter:ka,samples:Math.max(4,Jt.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_t.workingColorSpace})}let V=S.state.transmissionRenderTarget[j.id],ue=j.viewport||X;V.setSize(ue.z*A.transmissionResolutionScale,ue.w*A.transmissionResolutionScale);let _e=A.getRenderTarget(),xe=A.getActiveCubeFace(),Le=A.getActiveMipmapLevel();A.setRenderTarget(V),A.getClearColor(J),$=A.getClearAlpha(),$<1&&A.setClearColor(16777215,.5),A.clear(),mt&&Ee.render(Y);let et=A.toneMapping;A.toneMapping=br;let ot=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),S.setupLightsView(j),ce===!0&&G.setGlobalState(A.clippingPlanes,j),Ks(T,Y,j),tt.updateMultisampleRenderTarget(V),tt.updateRenderTargetMipmap(V),nt.has("WEBGL_multisampled_render_to_texture")===!1){let bt=!1;for(let Oe=0,Tt=F.length;Oe<Tt;Oe++){let Xt=F[Oe],{object:Ut,geometry:Ot,material:qt,group:Ge}=Xt;if(qt.side===Mi&&Ut.layers.test(j.layers)){let mi=qt.side;qt.side=di,qt.needsUpdate=!0,oc(Ut,Y,j,Ot,qt,Ge),qt.side=mi,qt.needsUpdate=!0,bt=!0}}bt===!0&&(tt.updateMultisampleRenderTarget(V),tt.updateRenderTargetMipmap(V))}A.setRenderTarget(_e,xe,Le),A.setClearColor(J,$),ot!==void 0&&(j.viewport=ot),A.toneMapping=et}function Ks(T,F,Y){let j=F.isScene===!0?F.overrideMaterial:null;for(let V=0,ue=T.length;V<ue;V++){let _e=T[V],{object:xe,geometry:Le,group:et}=_e,ot=_e.material;ot.allowOverride===!0&&j!==null&&(ot=j),xe.layers.test(Y.layers)&&oc(xe,F,Y,Le,ot,et)}}function oc(T,F,Y,j,V,ue){C!==null&&V.isNodeMaterial&&C.setObject(T,V),T.onBeforeRender(A,F,Y,j,V,ue),T.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),V.onBeforeRender(A,F,Y,j,T,ue),V.transparent===!0&&V.side===Mi&&V.forceSinglePass===!1?(V.side=di,V.needsUpdate=!0,A.renderBufferDirect(Y,F,j,V,T,ue),V.side=ia,V.needsUpdate=!0,A.renderBufferDirect(Y,F,j,V,T,ue),V.side=Mi):A.renderBufferDirect(Y,F,j,V,T,ue),T.onAfterRender(A,F,Y,j,V,ue)}function lc(T){let F=0;for(let Y of T)Y.texture!==null&&F++;return F}function rs(T,F,Y){F.isScene!==!0&&(F=ft);let j=Je.get(T),V=S.state.lights,ue=S.state.shadowsArray,_e=V.state.version,xe=ie.getParameters(T,V.state,ue,F,Y,S.state.lightProbeGridArray),Le=ie.getProgramCacheKey(xe),et=j.programs;j.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?F.environment:null,j.fog=F.fog;let ot=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;j.envMap=Qt.get(T.envMap||j.environment,ot),j.envMapRotation=j.environment!==null&&T.envMap===null?F.environmentRotation:T.envMapRotation,et===void 0&&(T.addEventListener("dispose",Te),et=new Map,j.programs=et,j.programVariants=new Map);let bt=et.get(Le);if(bt!==void 0){if(j.currentProgram===bt&&j.lightsStateVersion===_e)return cc(T,xe),bt}else xe.uniforms=ie.getUniforms(T),C!==null&&T.isNodeMaterial&&C.build(T,Y,xe),T.onBeforeCompile(xe,A),bt=ie.acquireProgram(xe,Le),et.set(Le,bt),j.uniforms=xe.uniforms;let Oe=j.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Oe.clippingPlanes=G.uniform),cc(T,xe),j.needsLights=Qp(T),j.lightsStateVersion=_e,j.needsLights&&(Oe.ambientLightColor.value=V.state.ambient,Oe.sunLights.value=V.state.sun,Oe.sunLightShadows.value=V.state.sunShadow,Oe.directionalLights.value=V.state.directional,Oe.directionalLightShadows.value=V.state.directionalShadow,Oe.spotLights.value=V.state.spot,Oe.spotLightShadows.value=V.state.spotShadow,Oe.rectAreaLights.value=V.state.rectArea,Oe.ltc_1.value=V.state.rectAreaLTC1,Oe.ltc_2.value=V.state.rectAreaLTC2,Oe.pointLights.value=V.state.point,Oe.pointLightShadows.value=V.state.pointShadow,Oe.hemisphereLights.value=V.state.hemi,Oe.sunShadowMatrix.value=V.state.sunShadowMatrix,Oe.sunShadowCascade.value=V.state.sunShadowCascade,Oe.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Oe.spotLightMatrix.value=V.state.spotLightMatrix,Oe.spotLightMap.value=V.state.spotLightMap,Oe.pointShadowMatrix.value=V.state.pointShadowMatrix),j.numLightProbeGrids=lc(S.state.lightProbeGridArray),j.currentProgram=bt,j.uniformsList=null,bt}function Jp(T,F,Y,j,V){let ue=Je.get(T),_e=ue.currentProgram.id+","+j+","+V,xe=ue.programVariants.get(_e);return xe===void 0?(xe=rs(T,F,Y),ue.programVariants.set(_e,xe)):(ue.currentProgram=xe,ue.uniformsList=null,ue.outputColorSpace=j,ue.toneMapping=V),xe}function hc(T){if(T.uniformsList===null){let F=T.currentProgram.getUniforms();T.uniformsList=qn.seqWithValue(F.seq,T.uniforms)}return T.uniformsList}function cc(T,F){let Y=Je.get(T);Y.outputColorSpace=F.outputColorSpace,Y.batching=F.batching,Y.batchingColor=F.batchingColor,Y.instancing=F.instancing,Y.instancingColor=F.instancingColor,Y.instancingMorph=F.instancingMorph,Y.skinning=F.skinning,Y.morphTargets=F.morphTargets,Y.morphNormals=F.morphNormals,Y.morphColors=F.morphColors,Y.morphTargetsCount=F.morphTargetsCount,Y.numClippingPlanes=F.numClippingPlanes,Y.numIntersection=F.numClipIntersection,Y.vertexAlphas=F.vertexAlphas,Y.vertexTangents=F.vertexTangents,Y.toneMapping=F.toneMapping}function Kp(T,F,Y,j,V){F.isScene!==!0&&(F=ft),tt.resetTextureUnits();let ue=F.fog,_e=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?F.environment:null,xe=H===null?A.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:_t.workingColorSpace,Le=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,et=Qt.get(j.envMap||_e,Le),ot=j.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,bt=!!Y.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Oe=!!Y.morphAttributes.position,Tt=!!Y.morphAttributes.normal,Xt=!!Y.morphAttributes.color,Ut=br;j.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Ut=A.toneMapping);let Ot=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,qt=Ot!==void 0?Ot.length:0,Ge=Je.get(j),mi=S.state.lights;if(ce===!0&&(Re===!0||T!==z)){let Dt=T===z&&j.id===q;G.setState(j,T,Dt)}let qr=!1,Yr=!1;j.version===Ge.__version?Ge.needsLights&&Ge.lightsStateVersion!==mi.state.version||V.isBatchedMesh&&Ge.batching===!1||!V.isBatchedMesh&&Ge.batching===!0||V.isBatchedMesh&&Ge.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Ge.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Ge.instancing===!1||!V.isInstancedMesh&&Ge.instancing===!0||V.isSkinnedMesh&&Ge.skinning===!1||!V.isSkinnedMesh&&Ge.skinning===!0||V.isInstancedMesh&&Ge.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Ge.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Ge.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Ge.instancingMorph===!1&&V.morphTexture!==null||Ge.envMap!==et||j.fog===!0&&Ge.fog!==ue||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==G.numPlanes||Ge.numIntersection!==G.numIntersection)||Ge.vertexAlphas!==ot||Ge.vertexTangents!==bt||Ge.morphTargets!==Oe||Ge.morphNormals!==Tt||Ge.morphColors!==Xt||Ge.morphTargetsCount!==qt||Ge.numLightProbeGrids!==lc(S.state.lightProbeGridArray)?qr=!0:(Ge.outputColorSpace!==xe||Ge.toneMapping!==Ut)&&(Yr=!0):(qr=!0,Ge.__version=j.version);let li=Ge.currentProgram;(qr===!0||Yr===!0)&&(li=Yr===!0?Jp(j,F,V,xe,Ut):rs(j,F,V),C&&j.isNodeMaterial&&C.onUpdateProgram(j,li,Ge));let $s=!1,Pr=!1,Zr=!1,wt=li.getUniforms(),ai=Ge.uniforms;if(me.useProgram(li.program)&&($s=!0,Pr=!0,Zr=!0),j.id!==q&&(q=j.id,Pr=!0),$s||z!==T){me.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),wt.setValue(B,"projectionMatrix",T.projectionMatrix),wt.setValue(B,"viewMatrix",T.matrixWorldInverse);let Dt=wt.map.cameraPosition;Dt!==void 0&&Dt.setValue(B,Be.setFromMatrixPosition(T.matrixWorld)),Jt.logarithmicDepthBuffer&&wt.setValue(B,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&wt.setValue(B,"isOrthographic",T.isOrthographicCamera===!0),z!==T&&(z=T,Pr=!0,Zr=!0)}if(Ge.needsLights&&(mi.state.sunShadowMap.length>0&&wt.setValue(B,"sunShadowMap",mi.state.sunShadowMap,tt),mi.state.directionalShadowMap.length>0&&wt.setValue(B,"directionalShadowMap",mi.state.directionalShadowMap,tt),mi.state.spotShadowMap.length>0&&wt.setValue(B,"spotShadowMap",mi.state.spotShadowMap,tt),mi.state.pointShadowMap.length>0&&wt.setValue(B,"pointShadowMap",mi.state.pointShadowMap,tt)),V.isSkinnedMesh){wt.setOptional(B,V,"bindMatrix"),wt.setOptional(B,V,"bindMatrixInverse");let Dt=V.skeleton;Dt&&(Dt.boneTexture===null&&Dt.computeBoneTexture(),wt.setValue(B,"boneTexture",Dt.boneTexture,tt))}V.isBatchedMesh&&(wt.setOptional(B,V,"batchingTexture"),wt.setValue(B,"batchingTexture",V._matricesTexture,tt),wt.setOptional(B,V,"batchingIdTexture"),wt.setValue(B,"batchingIdTexture",V._indirectTexture,tt),wt.setOptional(B,V,"batchingColorTexture"),V._colorsTexture!==null&&wt.setValue(B,"batchingColorTexture",V._colorsTexture,tt));let Bi=Y.morphAttributes;if((Bi.position!==void 0||Bi.normal!==void 0||Bi.color!==void 0)&&je.update(V,Y,li),(Pr||Ge.receiveShadow!==V.receiveShadow)&&(Ge.receiveShadow=V.receiveShadow,wt.setValue(B,"receiveShadow",V.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&F.environment!==null&&(ai.envMapIntensity.value=F.environmentIntensity),ai.dfgLUT!==void 0&&(ai.dfgLUT.value=Cx()),Pr){if(wt.setValue(B,"toneMappingExposure",A.toneMappingExposure),Ge.needsLights&&$p(ai,Zr),ue&&j.fog===!0&&K.refreshFogUniforms(ai,ue),K.refreshMaterialUniforms(ai,j,be,Ne,S.state.transmissionRenderTarget[T.id]),Ge.needsLights&&Ge.numLightProbeGrids>0){let Dt=_,hi=0;for(let Ji of S.state.lightProbeGridArray)Ji.texture!==null&&(Dt.textures[hi]=Ji.texture,Dt.min[hi]=Ji.boundingBox.min,Dt.max[hi]=Ji.boundingBox.max,Dt.resolution[hi]=Ji.resolution,Dt.intensity[hi]=Ji.intensity,hi++);for(let Ji in Dt)Dt[Ji].length=hi;ai.probesSH.value=Dt.textures,ai.probesMin.value=Dt.min,ai.probesMax.value=Dt.max,ai.probesResolution.value=Dt.resolution,ai.probesIntensity.value=Dt.intensity}qn.upload(B,hc(Ge),ai,tt)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(qn.upload(B,hc(Ge),ai,tt),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&wt.setValue(B,"center",V.center),wt.setValue(B,"modelViewMatrix",V.modelViewMatrix),wt.setValue(B,"normalMatrix",V.normalMatrix),wt.setValue(B,"modelMatrix",V.matrixWorld),j.uniformsGroups!==void 0){let Dt=j.uniformsGroups;for(let hi=0,Ji=Dt.length;hi<Ji;hi++){let dc=Dt[hi];Ie.update(dc,li),Ie.bind(dc,li)}}return li}function $p(T,F){T.ambientLightColor.needsUpdate=F,T.sunLights.needsUpdate=F,T.sunLightShadows.needsUpdate=F,T.directionalLights.needsUpdate=F,T.directionalLightShadows.needsUpdate=F,T.pointLights.needsUpdate=F,T.pointLightShadows.needsUpdate=F,T.spotLights.needsUpdate=F,T.spotLightShadows.needsUpdate=F,T.rectAreaLights.needsUpdate=F,T.hemisphereLights.needsUpdate=F}function Qp(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return Z},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(T,F,Y){let j=Je.get(T);j.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),Je.get(T.texture).__webglTexture=F,Je.get(T.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:Y,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,F){let Y=Je.get(T);Y.__webglFramebuffer=F,Y.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(T,F=0,Y=0){H=T,k=F,Z=Y;let j=null,V=!1,ue=!1;if(T){let _e=Je.get(T);if(_e.__useDefaultFramebuffer!==void 0){me.bindFramebuffer(B.FRAMEBUFFER,_e.__webglFramebuffer),X.copy(T.viewport),ne.copy(T.scissor),le=T.scissorTest,me.viewport(X),me.scissor(ne),me.setScissorTest(le),q=-1;return}else if(_e.__webglFramebuffer===void 0)tt.setupRenderTarget(T);else if(_e.__hasExternalTextures)tt.rebindTextures(T,Je.get(T.texture).__webglTexture,Je.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let et=T.depthTexture;if(_e.__boundDepthTexture!==et){if(et!==null&&Je.has(et)&&(T.width!==et.image.width||T.height!==et.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");tt.setupDepthRenderbuffer(T)}}let xe=T.texture;(xe.isData3DTexture||xe.isDataArrayTexture||xe.isCompressedArrayTexture)&&(ue=!0);let Le=Je.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Le[F])?j=Le[F][Y]:j=Le[F],V=!0):T.samples>0&&tt.useMultisampledRTT(T)===!1?j=Je.get(T).__webglMultisampledFramebuffer:Array.isArray(Le)?j=Le[Y]:j=Le,X.copy(T.viewport),ne.copy(T.scissor),le=T.scissorTest}else X.copy(vt).multiplyScalar(be).round(),ne.copy(De).multiplyScalar(be).round(),le=Nt;if(Y!==0&&(j=U),me.bindFramebuffer(B.FRAMEBUFFER,j)&&me.drawBuffers(T,j),me.viewport(X),me.scissor(ne),me.setScissorTest(le),V){let _e=Je.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+F,_e.__webglTexture,Y)}else if(ue){let _e=F;for(let xe=0;xe<T.textures.length;xe++){let Le=Je.get(T.textures[xe]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+xe,Le.__webglTexture,Y,_e)}}else if(T!==null&&Y!==0){let _e=Je.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,_e.__webglTexture,Y)}q=-1};function uc(T){let F=Je.get(T);return(F.__readFormat!==T.format||F.__readType!==T.type)&&(F.__readFormat=T.format,F.__readType=T.type,F.__formatReadable=Jt.textureFormatReadable(T.format),F.__typeReadable=Jt.textureTypeReadable(T.type)),F}this.readRenderTargetPixels=function(T,F,Y,j,V,ue,_e,xe=0){if(!(T&&T.isWebGLRenderTarget)){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=Je.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&_e!==void 0&&(Le=Le[_e]),Array.isArray(Le)&&(Le=Le[0]),Le){let et=me.getBoundFramebuffer(B.READ_FRAMEBUFFER);me.bindFramebuffer(B.READ_FRAMEBUFFER,Le);try{let ot=T.textures[xe],bt=ot.format,Oe=ot.type;T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+xe);let Tt=uc(ot);if(Tt.__formatReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Tt.__typeReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=T.width-j&&Y>=0&&Y<=T.height-V&&B.readPixels(F,Y,j,V,ee.convert(bt),ee.convert(Oe),ue)}finally{me.bindFramebuffer(B.READ_FRAMEBUFFER,et)}}},this.readRenderTargetPixelsAsync=async function(T,F,Y,j,V,ue,_e,xe=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=Je.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&_e!==void 0&&(Le=Le[_e]),Array.isArray(Le)&&(Le=Le[0]),Le)if(F>=0&&F<=T.width-j&&Y>=0&&Y<=T.height-V){let et=me.getBoundFramebuffer(B.READ_FRAMEBUFFER);me.bindFramebuffer(B.READ_FRAMEBUFFER,Le);let ot=T.textures[xe],bt=ot.format,Oe=ot.type;T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+xe);let Tt=uc(ot);if(Tt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Tt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Xt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Xt),B.bufferData(B.PIXEL_PACK_BUFFER,ue.byteLength,B.STREAM_READ),B.readPixels(F,Y,j,V,ee.convert(bt),ee.convert(Oe),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),me.bindFramebuffer(B.READ_FRAMEBUFFER,et);let Ut=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Of(B,Ut,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Xt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,ue),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Xt),B.deleteSync(Ut),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,F=null,Y=0){let j=Math.pow(2,-Y),V=Math.floor(T.image.width*j),ue=Math.floor(T.image.height*j),_e=F!==null?F.x:0,xe=F!==null?F.y:0;tt.setTexture2D(T,0),me.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,Y,0,0,_e,xe,V,ue),me.unbindTexture()},this.copyTextureToTexture=function(T,F,Y=null,j=null,V=0,ue=0){let _e,xe,Le,et,ot,bt,Oe,Tt,Xt,Ut=T.isCompressedTexture?T.mipmaps[ue]:T.image;if(Y!==null)_e=Y.max.x-Y.min.x,xe=Y.max.y-Y.min.y,Le=Y.isBox3?Y.max.z-Y.min.z:1,et=Y.min.x,ot=Y.min.y,bt=Y.isBox3?Y.min.z:0;else{let wt=Math.pow(2,-V);_e=Math.floor(T.width*wt),xe=Math.floor(T.height*wt),T.isDataArrayTexture?Le=Ut.depth:T.isData3DTexture?Le=Math.floor(Ut.depth*wt):Le=1,et=0,ot=0,bt=0}j!==null?(Oe=j.x,Tt=j.y,Xt=j.z):(Oe=0,Tt=0,Xt=0);let Ot=ee.convert(F.format),qt=ee.convert(F.type),Ge;F.isData3DTexture?(tt.setTexture3D(F,0),Ge=B.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(tt.setTexture2DArray(F,0),Ge=B.TEXTURE_2D_ARRAY):(tt.setTexture2D(F,0),Ge=B.TEXTURE_2D),me.activeTexture(B.TEXTURE0),me.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,F.flipY),me.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),me.pixelStorei(B.UNPACK_ALIGNMENT,F.unpackAlignment);let mi=me.getParameter(B.UNPACK_ROW_LENGTH),qr=me.getParameter(B.UNPACK_IMAGE_HEIGHT),Yr=me.getParameter(B.UNPACK_SKIP_PIXELS),li=me.getParameter(B.UNPACK_SKIP_ROWS),$s=me.getParameter(B.UNPACK_SKIP_IMAGES);me.pixelStorei(B.UNPACK_ROW_LENGTH,Ut.width),me.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ut.height),me.pixelStorei(B.UNPACK_SKIP_PIXELS,et),me.pixelStorei(B.UNPACK_SKIP_ROWS,ot),me.pixelStorei(B.UNPACK_SKIP_IMAGES,bt);let Pr=T.isDataArrayTexture||T.isData3DTexture,Zr=F.isDataArrayTexture||F.isData3DTexture;if(T.isDepthTexture){let wt=Je.get(T),ai=Je.get(F),Bi=Je.get(wt.__renderTarget),Dt=Je.get(ai.__renderTarget);me.bindFramebuffer(B.READ_FRAMEBUFFER,Bi.__webglFramebuffer),me.bindFramebuffer(B.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let hi=0;hi<Le;hi++)Pr&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Je.get(T).__webglTexture,V,bt+hi),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Je.get(F).__webglTexture,ue,Xt+hi)),B.blitFramebuffer(et,ot,et+_e,ot+xe,Oe,Tt,Oe+_e,Tt+xe,B.DEPTH_BUFFER_BIT,B.NEAREST);me.bindFramebuffer(B.READ_FRAMEBUFFER,null),me.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(V!==0||T.isRenderTargetTexture||Je.has(T)){let wt=Je.get(T),ai=Je.get(F);me.bindFramebuffer(B.READ_FRAMEBUFFER,D),me.bindFramebuffer(B.DRAW_FRAMEBUFFER,O);for(let Bi=0;Bi<Le;Bi++)Pr?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,wt.__webglTexture,V,bt+Bi):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,wt.__webglTexture,V),Zr?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ai.__webglTexture,ue,Xt+Bi):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ai.__webglTexture,ue),V!==0?B.blitFramebuffer(et,ot,et+_e,ot+xe,Oe,Tt,Oe+_e,Tt+xe,B.COLOR_BUFFER_BIT,B.NEAREST):Zr?B.copyTexSubImage3D(Ge,ue,Oe,Tt,Xt+Bi,et,ot,_e,xe):B.copyTexSubImage2D(Ge,ue,Oe,Tt,et,ot,_e,xe);me.bindFramebuffer(B.READ_FRAMEBUFFER,null),me.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Zr?T.isDataTexture||T.isData3DTexture?B.texSubImage3D(Ge,ue,Oe,Tt,Xt,_e,xe,Le,Ot,qt,Ut.data):F.isCompressedArrayTexture?B.compressedTexSubImage3D(Ge,ue,Oe,Tt,Xt,Ut.width,Ut.height,Le,Ot,Ut.data):B.texSubImage3D(Ge,ue,Oe,Tt,Xt,_e,xe,Le,Ot,qt,Ut):T.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,ue,Oe,Tt,_e,xe,Ot,qt,Ut.data):T.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,ue,Oe,Tt,Ut.width,Ut.height,Ot,Ut.data):B.texSubImage2D(B.TEXTURE_2D,ue,Oe,Tt,_e,xe,Ot,qt,Ut);me.pixelStorei(B.UNPACK_ROW_LENGTH,mi),me.pixelStorei(B.UNPACK_IMAGE_HEIGHT,qr),me.pixelStorei(B.UNPACK_SKIP_PIXELS,Yr),me.pixelStorei(B.UNPACK_SKIP_ROWS,li),me.pixelStorei(B.UNPACK_SKIP_IMAGES,$s),ue===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&B.generateMipmap(Ge),me.unbindTexture()},this.initRenderTarget=function(T){Je.get(T).__webglFramebuffer===void 0&&tt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?tt.setTextureCube(T,0):T.isData3DTexture?tt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?tt.setTexture2DArray(T,0):tt.setTexture2D(T,0),me.unbindTexture()},this.resetState=function(){k=0,Z=0,H=null,me.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ji}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=_t._getDrawingBufferColorSpace(e),t.unpackColorSpace=_t._getUnpackColorSpace()}},ms=new I;function Ui(e,t,i,r,a,s){let n=2*Math.PI*a/4,o=Math.max(s-2*a,0),l=Math.PI/4;ms.copy(t),ms[r]=0,ms.normalize();let h=.5*n/(n+o),c=1-ms.angleTo(e)/l;return Math.sign(ms[i])===1?c*h:o/(n+o)+h+h*(1-c)}var Tp=class Ap extends oa{constructor(t=1,i=1,r=1,a=2,s=.1){let n=a*2+1;if(s=Math.min(t/2,i/2,r/2,s),super(1,1,1,n,n,n),this.type="RoundedBoxGeometry",this.parameters={width:t,height:i,depth:r,segments:a,radius:s},n===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new I,h=new I,c=new I(t,i,r).divideScalar(2).subScalar(s),d=this.attributes.position.array,u=this.attributes.normal.array,p=this.attributes.uv.array,f=d.length/6,y=new I,g=.5/n;for(let m=0,x=0;m<d.length;m+=3,x+=2)switch(l.fromArray(d,m),h.copy(l),h.x-=Math.sign(h.x)*g,h.y-=Math.sign(h.y)*g,h.z-=Math.sign(h.z)*g,h.normalize(),d[m+0]=c.x*Math.sign(l.x)+h.x*s,d[m+1]=c.y*Math.sign(l.y)+h.y*s,d[m+2]=c.z*Math.sign(l.z)+h.z*s,u[m+0]=h.x,u[m+1]=h.y,u[m+2]=h.z,Math.floor(m/f)){case 0:y.set(1,0,0),p[x+0]=Ui(y,h,"z","y",s,r),p[x+1]=1-Ui(y,h,"y","z",s,i);break;case 1:y.set(-1,0,0),p[x+0]=1-Ui(y,h,"z","y",s,r),p[x+1]=1-Ui(y,h,"y","z",s,i);break;case 2:y.set(0,1,0),p[x+0]=1-Ui(y,h,"x","z",s,t),p[x+1]=Ui(y,h,"z","x",s,r);break;case 3:y.set(0,-1,0),p[x+0]=1-Ui(y,h,"x","z",s,t),p[x+1]=1-Ui(y,h,"z","x",s,r);break;case 4:y.set(0,0,1),p[x+0]=1-Ui(y,h,"x","y",s,t),p[x+1]=1-Ui(y,h,"y","x",s,i);break;case 5:y.set(0,0,-1),p[x+0]=Ui(y,h,"x","y",s,t),p[x+1]=1-Ui(y,h,"y","x",s,i);break}}static fromJSON(t){return new Ap(t.width,t.height,t.depth,t.segments,t.radius)}};function zh(e,t=!1){let i=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),a=new Set(Object.keys(e[0].morphAttributes)),s={},n={},o=e[0].morphTargetsRelative,l=new At;l.morphTargetsRelative=o;let h=0;for(let c=0;c<e.length;++c){let d=e[c],u=0,p=0;if(i!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in d.attributes){if(!r.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(d.attributes[f]),u++}if(u!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in d.morphAttributes){if(!a.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[f].length!==e[0].morphAttributes[f].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+f+'" morph attribute.'),null;n[f]===void 0&&(n[f]=[]),n[f].push(d.morphAttributes[f]),p++}if(p!==a.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(t){let f;if(i)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,f,c),h+=f}}if(i){let c=0,d=[];for(let u=0;u<e.length;++u){let p=e[u].index;for(let f=0;f<p.count;++f)d.push(p.getX(f)+c);c+=e[u].attributes.position.count}l.setIndex(d)}for(let c in s){let d=ku(s[c]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,d)}for(let c in n){let d=n[c][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let u=0;u<d;++u){let p=[];for(let y=0;y<n[c].length;++y)p.push(n[c][y][u]);let f=ku(p);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(f)}}}return l}function ku(e){let t,i,r,a=-1,s=0;for(let h=0;h<e.length;++h){let c=e[h];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(i===void 0&&(i=c.itemSize),i!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(r===void 0&&(r=c.normalized),r!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=c.isInterleavedBufferAttribute?Li:c.gpuType;if(a===-1&&(a=d),a!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=c.count*i}let n=new t(s),o=new Wt(n,i,r),l=0;for(let h=0;h<e.length;++h){let c=e[h];if(c.isInterleavedBufferAttribute){let d=l/i;for(let u=0,p=c.count;u<p;u++)for(let f=0;f<i;f++){let y=c.getComponent(u,f);o.setComponent(u+d,f,y)}}else n.set(c.array,l);l+=c.count*i}return a!==void 0&&(o.gpuType=a),o}var Px=new Float64Array(1),fM=new Int32Array(Px.buffer);var Ue=Math.PI/180,oe=(e,t,i)=>e<t?t:e>i?i:e,It=(e,t,i)=>e+(t-e)*i,xt=(e,t,i,r)=>e+(t-e)*(1-Math.exp(-i*r)),Si=(e,t,i)=>{let r=oe((i-e)/(t-e),0,1);return r*r*(3-2*r)},St=e=>(e=(e+Math.PI)%(2*Math.PI),e<0&&(e+=2*Math.PI),e-Math.PI),Ni=(e,t,i)=>e<t?Math.min(t,e+i):Math.max(t,e-i);function Ei(e){let t=e>>>0||1;return()=>{t=t+1831565813|0;let i=Math.imul(t^t>>>15,1|t);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296}}var Rp=new Float32Array(65536);{let e=Ei(77);for(let t=0;t<65536;t++)Rp[t]=e()}var yo=(e,t)=>Rp[Math.imul(e,73)+Math.imul(t,6151)+Math.imul(e^t,31)&65535];function xi(e,t,i=0){let r=Math.floor(e),a=Math.floor(t),s=e-r,n=t-a;s=s*s*(3-2*s),n=n*n*(3-2*n);let o=r,l=r+1,h=a,c=a+1;i&&(o=(o%i+i)%i,l=(l%i+i)%i,h=(h%i+i)%i,c=(c%i+i)%i);let d=yo(o,h),u=yo(l,h),p=yo(o,c),f=yo(l,c);return d+(u-d)*s+(p-d)*n+(d-u-p+f)*s*n}function _i(e,t,i=4,r=0){let a=0,s=.5,n=0;for(let o=0;o<i;o++)a+=s*xi(e,t,r),n+=s,s*=.5,e*=2,t*=2,r*=2;return a/n}function qa(e,t,i,r={}){let a=document.createElement("canvas");a.width=e,a.height=t;let s=a.getContext("2d");i(s,e,t);let n=new Ar(a);return n.colorSpace=r.data?tr:Ht,r.rep&&(n.wrapS=n.wrapT=ws),n.anisotropy=r.aniso||4,n}function Ds(e,t,i={}){return qa(e,e,r=>{let a=r.createImageData(e,e),s=[0,0,0];for(let n=0,o=0;n<e;n++)for(let l=0;l<e;l++,o+=4)t(l/e,n/e,s),a.data[o]=s[0],a.data[o+1]=s[1],a.data[o+2]=s[2],a.data[o+3]=255;r.putImageData(a,0,0)},{rep:!0,...i})}function Cp(){let e=Ds(256,(n,o,l)=>{let h=_i(n*8,o*8,4,8),c=xi(n*128,o*40,128),d=xi(n*50,o*128,50),u=70+h*70+c*55+d*40;l[0]=u*.98,l[1]=u*1.04,l[2]=u*.82}),t=Ds(256,(n,o,l)=>{let h=_i(n*6,o*6,5,6),c=xi(n*64,o*64,64),d=xi(n*28+9,o*28,28),u=62+h*105+c*30;d>.8&&(u+=(d-.8)*240),d<.16&&(u-=(.16-d)*260),l[0]=u,l[1]=u*.985,l[2]=u*.96}),i=[],r=Ei(5);for(let n=0;n<420;n++)i.push([r(),r(),.55+r()*.6,r()]);let a=Ds(256,(n,o,l)=>{let h=9,c=9,d=0;for(let f of i){let y=Math.abs(n-f[0]),g=Math.abs(o-f[1]);if(y>.5&&(y=1-y),g>.5&&(g=1-g),y>.12||g>.12)continue;let m=Math.sqrt(y*y+g*g);m<h?(c=h,h=m,d=f[2]):m<c&&(c=m)}let p=45+oe((c-h)*70,0,1)*95*d+xi(n*128,o*128,128)*28;l[0]=p,l[1]=p,l[2]=p*1.02}),s=Ds(256,(n,o,l)=>{let h=105+_i(n*5,o*5,4,5)*36+xi(n*128,o*128,128)*14-(xi(n*70,o*70,70)<.05?34:0);l[0]=l[1]=l[2]=h});return{grass:e,soil:t,gravel:a,smooth:s}}var jt={};function Pp(){let e=Ds(128,(r,a,s)=>{s[0]=_i(r*4,a*4,5,4)*255,s[1]=xi(r*64,a*64,64)*255,s[2]=0},{data:!0}),t=r=>a=>{a.uniforms.uNz={value:e},a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vOP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vOP=position;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vOP;uniform sampler2D uNz;float gGr;`).replace("#include <color_fragment>",`#include <color_fragment>
      vec2 gn=texture2D(uNz,vOP.zy*.45+vOP.x*.21).rg; vec2 gm=texture2D(uNz,vOP.xz*.9).rg;
      gGr=smoothstep(.42,.78,gn.r*.75+gm.r*.25+gm.g*.06)*${r.toFixed(2)};
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.16,.115,.075)*(.7+gm.g*.6),gGr); diffuseColor.rgb*=.93+gm.g*.12;`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(roughnessFactor,.95,gGr);`)},i=(r,a)=>{let s=new si({vertexColors:!0,...r});return a&&(s.onBeforeCompile=t(a),s.customProgramCacheKey=()=>"gr"+a),s};jt.paint=i({roughness:.42,metalness:.1},.5),jt.clean=i({roughness:.6,metalness:.02}),jt.matte=i({roughness:.92,metalness:0},.25),jt.metal=i({roughness:.36,metalness:.85},.35),jt.glass=new si({color:10470604,transparent:!0,opacity:.16,roughness:.06,metalness:.4,side:Mi,depthWrite:!1}),jt.lamp=new $t({vertexColors:!0}),jt.conc=i({roughness:.93,metalness:0},.22),jt.ghost=new $t({color:3526783,transparent:!0,opacity:.32,depthWrite:!1}),jt.ghostW=new $t({color:3526783,wireframe:!0,transparent:!0,opacity:.35})}var Uh=new lt,Ix=new ii,Lx=new Di,Nx=new I,zx=new I,vo=new Qe,Ae=class{constructor(){this.g={}}add(t,i,r="paint",a=[0,0,0],s=[0,0,0],n=[1,1,1]){let o=t.index?t.toNonIndexed():t.clone();for(let c of Object.keys(o.attributes))c!=="position"&&c!=="normal"&&o.deleteAttribute(c);if(Uh.compose(Nx.set(...a),Ix.setFromEuler(Lx.set(...s)),zx.set(...n)),o.applyMatrix4(Uh),Uh.determinant()<0){let c=o.attributes;for(let d in c){let u=c[d].array;for(let p=0;p<u.length;p+=9)for(let f=0;f<3;f++){let y=u[p+3+f];u[p+3+f]=u[p+6+f],u[p+6+f]=y}}}let l=o.attributes.position.count,h=new Float32Array(l*3);vo.set(i);for(let c=0;c<l;c++)h[c*3]=vo.r,h[c*3+1]=vo.g,h[c*3+2]=vo.b;return o.setAttribute("color",new Wt(h,3)),o.morphAttributes={},(this.g[r]||=[]).push(o),this}box(t,i,r,a,s,n,o,l,h,c){return this.add(h===0?new oa(i,r,a):new Tp(i,r,a,1,h||Math.min(.04,i*.25,r*.25,a*.25)),t,l,[s,n,o],c)}cyl(t,i,r,a,s,n,o="y",l,h=14,c){return this.add(new oi(c??i,i,r,h),t,l,[a,s,n],o==="x"?[0,0,Math.PI/2]:o==="z"?[Math.PI/2,0,0]:[0,0,0])}prof(t,i,r,a=0,s,n=.015,o=0,l=0){return this.add(Ux(i,r,n),t,s,[a,o,l])}geo(t){return zh(this.g[t])}build(t,i=!0){for(let r in this.g){let a=new pt(zh(this.g[r]),jt[r]);a.castShadow=i&&r!=="glass"&&r!=="lamp",a.receiveShadow=r!=="glass"&&r!=="lamp",r==="glass"&&(a.renderOrder=5),t.add(a)}return this.g={},t}};function Ux(e,t,i=.015){let r=new po(e.map(s=>new ae(s[0],s[1]))),a=new Th(r,{depth:Math.max(.001,t-2*i),bevelEnabled:i>0,bevelSize:i,bevelThickness:i,bevelSegments:1,bevelOffset:-i,curveSegments:6});return a.translate(0,0,i),a.rotateY(-Math.PI/2),a.translate(t/2,0,0),a}var Se=(e=0,t=0,i=0)=>new I(e,t,i),He={h:{},on(e,t){(this.h[e]||=[]).push(t)},emit(e,...t){(this.h[e]||[]).forEach(i=>i(...t))}};var Ve={GRASS:0,SUB:1,SOIL:2,SAND:3,GRAVEL:4,CONC:5,ASPH:6};var Pe=385,ht=.25,at=48,Ya=ht*ht,Ti=48,cr=8,Dx={glina:{name:"Glina",top:[.2,.135,.085],sub:[.4,.235,.125],deep:[.44,.29,.17],wall:12,rep:.72,hard:1.25},piasek:{name:"Piasek",top:[.25,.18,.11],sub:[.56,.43,.26],deep:[.6,.48,.31],wall:1.6,rep:.56,hard:.8},less:{name:"Less / py\u0142",top:[.22,.15,.09],sub:[.47,.34,.19],deep:[.5,.38,.23],wall:6.5,rep:.64,hard:1},zwir:{name:"\u017Bwir gliniasty",top:[.21,.15,.1],sub:[.36,.28,.2],deep:[.39,.33,.26],wall:5,rep:.7,hard:1.45}};var xo=class{constructor(t,i=!0){let r=Pe*Pe;this.H=new Float32Array(r),this.L=new Float32Array(r),this.T=new Uint8Array(r),this.C=new Float32Array(r),this.B=new Float32Array(r),this.O=new Uint8Array(r),this.q=new Int32Array(r),this.inq=new Uint8Array(r),this.qh=0,this.qn=0,this.changed=new Set,this.record=!1,this.group=new Ce,t.add(this.group),this.tint=new Float32Array(r);for(let n=0;n<Pe;n++)for(let o=0;o<Pe;o++)this.tint[n*Pe+o]=_i(o*.035,n*.035,4)*.7+xi(o*.4,n*.4)*.3;let a=Cp();this.tx=a;let s=this.mat=new si({roughness:.97,metalness:0,vertexColors:!0});this.uOv={value:1},this.uT={value:0},this.uS=[0,1,2].map(()=>({value:new I})),s.onBeforeCompile=n=>{Object.assign(n.uniforms,{tG:{value:a.grass},tS:{value:a.soil},tK:{value:a.gravel},tF:{value:a.smooth},uOv:this.uOv,uT:this.uT,uS0:this.uS[0],uS1:this.uS[1],uS2:this.uS[2]}),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 splat;attribute vec4 ov;varying vec4 vSp;varying vec4 vOv;varying vec3 vWP;varying vec3 vWN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vSp=splat;vOv=ov;vWP=position;vWN=normal;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
        varying vec4 vSp;varying vec4 vOv;varying vec3 vWP;varying vec3 vWN;uniform sampler2D tG,tS,tK,tF;uniform float uOv,uT;uniform vec3 uS0,uS1,uS2;float gLum;`).replace("#include <color_fragment>",`
        vec3 an=abs(normalize(vWN)); float sd=smoothstep(.72,.45,an.y); vec2 us=mix(vWP.zy,vWP.xy,step(an.x,an.z));
        vec3 so=mix(texture2D(tS,vWP.xz*.42).rgb,texture2D(tS,us*.42).rgb,sd); so=so*.65+texture2D(tS,vWP.xz*.09).rgb*.35;
        vec3 gr=texture2D(tG,vWP.xz*.55).rgb*.6+texture2D(tG,vWP.zx*.13).rgb*.4;
        vec3 gv=texture2D(tK,vWP.xz*.62).rgb; vec3 fl=texture2D(tF,vWP.xz*.3).rgb;
        vec3 fnn=normalize(cross(dFdx(vWP),dFdy(vWP))); float stp=smoothstep(.62,.42,abs(fnn.y))*(1.-step(.5,vSp.y+vSp.z)); float de=-vWP.y+(texture2D(tS,us*.11).g-.4)*.35;
        vec3 wc=mix(mix(uS0,uS1,smoothstep(.2,.38,de)),uS2,smoothstep(.9,2.2,de)); vec4 sq=mix(vSp,vec4(0.),stp); vec3 bc=mix(vColor.rgb,wc,stp);
        float ws=max(0.,1.-sq.x-sq.y-sq.z); vec3 dt=so*ws+gr*sq.x+gv*sq.y+fl*sq.z;
        gLum=dt.g; diffuseColor.rgb*=bc*dt*3.6;
        #ifdef USE_FOGX
        #endif
        if(uOv>0.&&vOv.a>.02){ float st=step(.5,fract((vWP.x+vWP.z)*1.5)); diffuseColor.rgb=mix(diffuseColor.rgb,vOv.rgb,vOv.a*uOv*(.5+.2*st)); }`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        { vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition); vec3 r1=cross(sy,normal),r2=cross(normal,sx); float dt2=dot(sx,r1);
          float fd=clamp(1.-length(vViewPosition)/38.,0.,1.); vec2 dh=vec2(dFdx(gLum),dFdy(gLum))*.05*fd*(1.-vSp.z*.8);
          vec3 gd=sign(dt2)*(dh.x*r1+dh.y*r2); normal=normalize(abs(dt2)*normal-gd); }`)},this.mkIdx(),this.chunks=[];for(let n=0;n<cr;n++)for(let o=0;o<cr;o++){let l=new pt(new At,s);l.receiveShadow=!0,l.castShadow=!0,l.matrixAutoUpdate=!1,l.userData={ci:o,cj:n,fine:!1,dirty:!0},this.group.add(l),this.chunks.push(l)}}mkIdx(){let t=i=>{let r=Ti/i,a=r+1,s=[];for(let n=0;n<r;n++)for(let o=0;o<r;o++){let l=n*a+o;o+n&1?s.push(l,l+a,l+1,l+1,l+a,l+a+1):s.push(l,l+a,l+a+1,l,l+a+1,l+1)}return new Wt(new Uint16Array(s),1)};this.idxF=t(1),this.idxC=t(4)}reset({soil:t="glina",seed:i=1,bumps:r=.05,feature:a}={}){this.soil=Dx[t],this.soilKey=t,["top","sub","deep"].forEach((c,d)=>this.uS[d].value.set(...this.soil[c]));let s=Ei(i),n=s()*99,o=s()*99,l=97,h=new Float32Array(l*l);for(let c=0;c<l;c++)for(let d=0;d<l;d++){let u=d-48,p=c-48,f=Si(48,38,Math.max(Math.abs(u),Math.abs(p))),y=(_i(d*.11+n,c*.11+o,3)-.5)*2*r;a&&(y=a(u,p,y)),h[c*l+d]=y*f}for(let c=0;c<Pe;c++)for(let d=0;d<Pe;d++){let u=d/4,p=c/4,f=Math.min(95,u|0),y=Math.min(95,p|0),g=u-f,m=p-y,x=c*Pe+d;this.H[x]=this.B[x]=It(It(h[y*l+f],h[y*l+f+1],g),It(h[y*l+l+f],h[y*l+l+f+1],g),m)}this.L.fill(0),this.C.fill(.15),this.T.fill(0),this.O.fill(0),this.inq.fill(0),this.qn=this.qh=0,this.changed.clear(),this.touched=new Uint8Array(Pe*Pe);for(let c of this.chunks)c.userData.fine=!1,c.userData.dirty=!0}idx(t,i){let r=oe(Math.round((t+at)/ht),0,Pe-1);return oe(Math.round((i+at)/ht),0,Pe-1)*Pe+r}px(t){return t%Pe*ht-at}pz(t){return(t/Pe|0)*ht-at}top(t){return this.H[t]+this.L[t]}height(t,i){let r=(t+at)/ht,a=(i+at)/ht;if(r<0||a<0||r>=Pe-1||a>=Pe-1)return this.outside?this.outside(t,i):0;let s=r|0,n=a|0,o=r-s,l=a-n,h=n*Pe+s,c=this.H,d=this.L;return(c[h]+d[h])*(1-o)*(1-l)+(c[h+1]+d[h+1])*o*(1-l)+(c[h+Pe]+d[h+Pe])*(1-o)*l+(c[h+Pe+1]+d[h+Pe+1])*o*l}type(t,i){return this.T[this.idx(t,i)]}touch(t){let i=t%Pe,r=t/Pe|0,a=i/Ti,s=r/Ti,n=Math.min(cr-1,a|0),o=Math.min(cr-1,s|0);this.touched[t]=1,this.record&&this.changed.add(t);let l=i%Ti<=1?-1:0,h=i%Ti>=Ti-1?1:0,c=r%Ti<=1?-1:0,d=r%Ti>=Ti-1?1:0;for(let u=o+c;u<=o+d;u++)for(let p=n+l;p<=n+h;p++)if(p>=0&&u>=0&&p<cr&&u<cr){let f=this.chunks[u*cr+p].userData;f.fine=!0,f.dirty=!0}}wake(t){!this.inq[t]&&this.qn<this.q.length&&(this.inq[t]=1,this.q[(this.qh+this.qn++)%this.q.length]=t)}wake4(t){this.wake(t),this.wake(t+1),this.wake(t-1),this.wake(t+Pe),this.wake(t-Pe)}ok(t){let i=t%Pe,r=t/Pe|0;return i>2&&r>2&&i<Pe-3&&r<Pe-3}cut(t,i,r){if(!this.ok(t))return 0;let a=this.H[t]+this.L[t];if(a<=i||this.T[t]===Ve.CONC&&this.L[t]<.02)return 0;let s=0,n=Math.min(this.L[t],a-i),o=this.T[t];if(n>0&&(this.L[t]-=n,s+=n*Ya,r&&(r[o>=Ve.SOIL?o:Ve.SOIL]+=n*Ya)),this.H[t]>i){let l=this.H[t]-i;this.H[t]=i;let h=l*Ya*1.2;s+=h,r&&(r[Ve.SOIL]+=h)}return this.L[t]<.015&&(this.T[t]=Ve.SUB),this.C[t]=Math.min(this.C[t],.3),this.touch(t),this.wake4(t),s}setTop(t,i,r){this.H[t]=i,this.L[t]=0,r!==void 0&&(this.T[t]=r),this.touch(t),this.wake4(t)}add(t,i,r){this.ok(t)&&(this.L[t]+=i,this.T[t]=r,this.C[t]*=.7,this.touch(t),this.wake4(t))}deposit(t,i,r,a,s=.5){if(r<=0)return;let n=Math.max(1,Math.ceil(s/ht)),o=this.idx(t,i),l=o%Pe,h=o/Pe|0,c=0,d=[];for(let u=-n;u<=n;u++)for(let p=-n;p<=n;p++){let f=Math.hypot(p,u)*ht;if(f>s+.01)continue;let y=l+p,g=h+u;if(y<3||g<3||y>Pe-4||g>Pe-4)continue;let m=1-f/(s+.2);c+=m,d.push(g*Pe+y,m)}for(let u=0;u<d.length;u+=2)this.add(d[u],r*d[u+1]/c/Ya,a)}rep(t){return t===Ve.CONC?.02:t===Ve.SAND?.6:t===Ve.GRAVEL?.7:this.soil.rep}relax(t=5e3){let i=this.H,r=this.L,a=this.T,s=[1,-1,Pe,-Pe],n=this.soil.wall*ht*2,o=Math.min(t,this.qn);for(;o-- >0;){let l=this.q[this.qh];if(this.qh=(this.qh+1)%this.q.length,this.qn--,this.inq[l]=0,!this.ok(l))continue;let h=i[l]+r[l],c=!1;if(r[l]>.002){let d=this.rep(a[l])*ht,u=a[l]===Ve.CONC;for(let p of s){let f=l+p;if(!this.ok(f))continue;let y=i[l]+r[l]-i[f]-r[f];if(y>d){let g=Math.min(r[l],(y-d)*(u?.4:.3));if(g<.0015)continue;if(u&&a[f]!==Ve.CONC){if(r[l]<.02)continue;this.C[f]=.3}r[l]-=g,r[f]+=g,r[f]>.012&&(a[f]=a[l]),this.touch(f),this.wake(f),this.wake4(f),c=!0}}r[l]<.004&&r[l]>0&&!u&&(i[l]+=r[l],r[l]=0,a[l]>=2&&(a[l]=Ve.SUB))}if(a[l]!==Ve.CONC)for(let d of s){let u=l+d,p=i[l]-i[u]-r[u];if(p>n&&this.ok(u)){let f=Math.min(.12,(p-n)*.3);f>.01&&(i[l]-=f,r[l]+=f*1.15,a[l]<2&&(a[l]=Ve.SOIL),this.wake4(l),c=!0)}}c&&(this.touch(l),this.wake(l))}}compact(t,i){if(!this.ok(t))return;let r=this.C[t];if(r>=1||this.T[t]===Ve.CONC)return;let a=Math.min(1,r+i),s=(a-r)/Math.max(.05,1-r);if(this.L[t]>0){let n=this.L[t]*s;this.L[t]-=n,this.H[t]+=n*.92}this.C[t]=a,this.T[t]===Ve.GRASS&&a>.6&&(this.T[t]=Ve.SUB),this.touch(t)}cellsIn(t,i,r,a,s,n){let o=Math.sin(r),l=Math.cos(r),h=Math.hypot(a,s),c=Math.ceil((t-h+at)/ht),d=(t+h+at)/ht,u=Math.ceil((i-h+at)/ht),p=(i+h+at)/ht;for(let f=Math.max(0,u);f<=p&&f<Pe;f++)for(let y=Math.max(0,c);y<=d&&y<Pe;y++){let g=y*ht-at-t,m=f*ht-at-i,x=g*l-m*o,_=-g*o-m*l;Math.abs(x)<=a&&Math.abs(_)<=s&&n(f*Pe+y,x,_)}}overlay(t){if(this.ovm=t,this.ovk)for(let i of this.ovk)this.touchVis(i);if(this.ovk=t?[...t.keys()]:null,t)for(let i of t.keys())this.touchVis(i)}touchVis(t){let i=t%Pe,r=t/Pe|0,a=this.chunks[Math.min(cr-1,r/Ti|0)*cr+Math.min(cr-1,i/Ti|0)].userData;a.fine=a.dirty=!0}flush(t=99){let i=0;for(let r of this.chunks)if(r.userData.dirty&&(this.mesh(r),r.userData.dirty=!1,++i>=t))break;return i}color(t,i,r){let a=this.T[t],s=this.tint[t],n=this.soil,o=this.B[t]-this.H[t]-this.L[t],l=this.C[t],h,c,d;if(r[0]=r[1]=r[2]=0,a===Ve.GRASS){if(h=.115+s*.1,c=.185+s*.075,d=.05+s*.03,r[0]=1,s>.66){let u=(s-.66)*2.2;h=It(h,.3,u),c=It(c,.25,u)}}else if(a===Ve.SUB||a===Ve.SOIL){let u=Si(.22,.42,o+s*.12),p=Si(1,2.4,o);h=It(It(n.top[0],n.sub[0],u),n.deep[0],p),c=It(It(n.top[1],n.sub[1],u),n.deep[1],p),d=It(It(n.top[2],n.sub[2],u),n.deep[2],p),a===Ve.SOIL&&(h=It(n.sub[0],n.top[0],.35)*(.8+s*.4),c=It(n.sub[1],n.top[1],.35)*(.8+s*.4),d=It(n.sub[2],n.top[2],.35)*(.8+s*.4));let f=1-l*.22;h*=f,c*=f,d*=f,r[2]=l*.3}else a===Ve.SAND?(h=.66+s*.1,c=.53+s*.08,d=.33+s*.05,r[2]=l*.3):a===Ve.GRAVEL?(h=c=d=.38+s*.12,d*=1.02,r[1]=1-l*.35,r[2]=l*.3):a===Ve.CONC?(h=c=d=.43+s*.06,d*=.97,r[2]=1):(h=c=d=.07+s*.02,r[1]=.35,r[2]=.5);i[0]=h,i[1]=c,i[2]=d}mesh(t){let i=t.userData,r=i.fine?1:4,a=Ti/r+1,s=a*a,n=t.geometry;if(i.st!==r){n.dispose(),n=t.geometry=new At;let S=(w,v,b=Float32Array,A=!1)=>n.setAttribute(w,new Wt(new b(s*v),v,A));S("position",3),S("normal",3),S("color",3),S("splat",4,Uint8Array,!0),S("ov",4,Uint8Array,!0),n.setIndex(r===1?this.idxF:this.idxC),i.st=r,n.boundingSphere=new Xi}let o=n.attributes.position.array,l=n.attributes.normal.array,h=n.attributes.color.array,c=n.attributes.splat.array,d=n.attributes.ov.array,u=this.H,p=this.L,f=[0,0,0],y=[0,0,0],g=this.ovm,m=9,x=-9;for(let S=0,w=0;S<a;S++)for(let v=0;v<a;v++,w++){let b=i.ci*Ti+v*r,A=i.cj*Ti+S*r,P=A*Pe+b,C=u[P]+p[P];o[w*3]=b*ht-at,o[w*3+1]=C,o[w*3+2]=A*ht-at,C<m&&(m=C),C>x&&(x=C);let U=b>0?P-1:P,D=b<Pe-1?P+1:P,O=A>0?P-Pe:P,k=A<Pe-1?P+Pe:P,Z=(u[U]+p[U]-u[D]-p[D])/(2*ht),H=(u[O]+p[O]-u[k]-p[k])/(2*ht),q=1/Math.sqrt(Z*Z+1+H*H);l[w*3]=Z*q,l[w*3+1]=q,l[w*3+2]=H*q,this.color(P,f,y),h[w*3]=f[0],h[w*3+1]=f[1],h[w*3+2]=f[2],c[w*4]=y[0]*255,c[w*4+1]=y[1]*255,c[w*4+2]=y[2]*255;let z=g&&g.get(P);z?(d[w*4]=z[0]*255,d[w*4+1]=z[1]*255,d[w*4+2]=z[2]*255,d[w*4+3]=z[3]*255):d[w*4+3]=0}for(let S in n.attributes)n.attributes[S].needsUpdate=!0;let _=(i.ci+.5)*12-at,M=(i.cj+.5)*12-at;n.boundingSphere.center.set(_,(m+x)/2,M),n.boundingSphere.radius=Math.hypot(8.5,(x-m)/2),this.onMesh?.(i)}pack(t){let i=t.length,r=new ArrayBuffer(i*10),a=new DataView(r);return t.forEach((s,n)=>{let o=n*10;a.setUint32(o,s|this.T[s]<<24),a.setInt16(o+4,oe(this.H[s]*1e3,-32e3,32e3)),a.setInt16(o+6,oe(this.L[s]*1e3,0,32e3)),a.setUint8(o+8,this.C[s]*255)}),r}unpack(t){let i=t instanceof ArrayBuffer?new DataView(t):new DataView(t.buffer,t.byteOffset,t.byteLength),r=this.record;this.record=!1;for(let a=0;a+10<=i.byteLength;a+=10){let s=i.getUint32(a),n=s&16777215;n>=Pe*Pe||(this.T[n]=Math.min(6,s>>>24),this.H[n]=i.getInt16(a+4)/1e3,this.L[n]=i.getInt16(a+6)/1e3,this.C[n]=i.getUint8(a+8)/255,this.touch(n))}this.record=r}diff(){let t=[];for(let i=0;i<Pe*Pe;i++)this.touched[i]&&t.push(i);return t}};var _o={rano:{name:"Ranek",el:17,az:118,sun:16767400,si:3.1,top:[58,110,178],hor:[236,208,178],amb:.75},dzien:{name:"Po\u0142udnie",el:47,az:205,sun:16774112,si:3.6,top:[48,104,184],hor:[186,208,226],amb:.95},wieczor:{name:"Zach\xF3d s\u0142o\u0144ca",el:9,az:262,sun:16756848,si:2.8,top:[52,74,128],hor:[250,176,118],amb:.6},noc:{name:"Noc (reflektory)",el:38,az:60,sun:10336488,si:.32,top:[6,10,24],hor:[22,30,48],amb:.16}},Mo={slonce:{name:"Pogodnie",cl:.42,fog:420},chmury:{name:"Pochmurno",cl:.72,fog:260},deszcz:{name:"Deszcz",cl:.95,fog:130},mgla:{name:"Mg\u0142a",cl:.9,fog:62}},bo=class{constructor(t,i,r,a){this.scene=t,this.r=i,this.t=r,this.q=a,this.root=new Ce,t.add(this.root),this.sun=new up(16777215,3),this.sun.castShadow=!0;let s=this.sun.shadow;s.mapSize.set(a.shadow,a.shadow),s.camera.near=1,s.camera.far=140,s.bias=-4e-4,s.normalBias=.05;let n=a.low?22:30;Object.assign(s.camera,{left:-n,right:n,top:n,bottom:-n}),t.add(this.sun,this.sun.target),this.hemi=new lp(16777215,7035717,.5),t.add(this.hemi),this.dome=new pt(new wi(700,32,20),new $t({side:di,fog:!1,depthWrite:!1,toneMapped:!1})),this.dome.renderOrder=-10,t.add(this.dome),this.pm=new oo(i),this.outer(),this.props(),a.low||this.tufts(),this.lights=[]}sky(t,i){let r=this.time=_o[t]||_o.dzien,a=this.weather=Mo[i]||Mo.slonce,s=r.el*Ue,n=r.az*Ue,o=this.sd=Se(Math.sin(n)*Math.cos(s),Math.sin(s),-Math.cos(n)*Math.cos(s)),l=a.cl>.6?Si(.6,.95,a.cl):0,h=t==="noc",c=1024,d=512,u=(g,m,x)=>g+(m-g)*x,p=h?[20,24,34]:[168,176,184],f=qa(c,d,g=>{let m=g.createImageData(c,d),x=m.data,_=Ei(9);for(let M=0,S=0;M<d;M++){let w=(.5-(M+.5)/d)*Math.PI,v=Math.sin(w),b=Math.cos(w),A=oe(v,0,1),P=Math.pow(1-A,3.2);for(let C=0;C<c;C++,S+=4){let U=((C+.5)/c-.5)*Math.PI*2,D=Math.cos(U)*b,O=Math.sin(U)*b,k=u(r.top[0],r.hor[0],P),Z=u(r.top[1],r.hor[1],P),H=u(r.top[2],r.hor[2],P),q=D*o.x+v*o.y+O*o.z;if(v>.01){let z=1/(v+.12),X=_i(D*z*1.6+30,O*z*1.6+30,5),ne=Si(1-a.cl*.92,1-a.cl*.92+.26,X+.04)*Si(.01,.16,v),le=h?30:u(205,250,oe(q*.5+.5,0,1))-(X-.45)*170,J=u(le,p[0]*.9,l),$=u(le*.985,p[1]*.92,l),fe=u(le*.97,p[2]*.95,l);k=u(k,J,ne*.92),Z=u(Z,$,ne*.92),H=u(H,fe,ne*.92)}if(v<=.01){let z=oe(-v*5,0,1);k=u(k,h?8:92,z),Z=u(Z,h?9:86,z),H=u(H,h?8:62,z)}if(h)_()<6e-4&&v>.1&&(k=Z=H=190);else{let z=Math.pow(oe(q,0,1),28)*70*(1-l)+Math.pow(oe(q,0,1),900)*255*(1-l);k+=z,Z+=z*.86,H+=z*.62}x[S]=oe(k,0,255),x[S+1]=oe(Z,0,255),x[S+2]=oe(H,0,255),x[S+3]=255}}g.putImageData(m,0,0)});f.mapping=Da,this.env?.dispose(),this.env=this.pm.fromEquirectangular(f),this.scene.environment=this.env.texture,this.scene.environmentIntensity=r.amb*(h?1:.85),f.mapping=ho,this.dome.material.map?.dispose(),this.dome.material.map=f,f.needsUpdate=!0,this.dome.material.needsUpdate=!0,this.dome.scale.x=1,this.dome.rotation.y=0,this.sun.color.set(r.sun),this.sun.intensity=r.si*(1-l*.82),this.hemi.intensity=(h?.1:.35)+l*.35;let y=new Qe().setRGB(u(r.hor[0],p[0],l)/255,u(r.hor[1],p[1],l)/255,u(r.hor[2],p[2],l)/255,Ht);this.scene.fog=new pd(y,a.fog*.12,a.fog),this.night=h,this.lamps.visible=h;for(let g of this.floods)g.visible=h;this.rain(i==="deszcz")}outer(){let i=new vi(1e3,1e3,56,56);i.rotateX(-Math.PI/2);let r=i.attributes.position,a=new Float32Array(r.count*3),s=f=>{let y=Math.sign(f),g=Math.abs(f)/500,m=g*56/2;if(m<=8.0001)return y*at*m/8;let x=(m-8)/(56/2-8);return y*(at+Math.pow(x,1.9)*560)},n=this.ht=(f,y)=>{let g=Math.max(Math.abs(f),Math.abs(y));return Si(56,210,g)*(_i(f*.006+9,y*.006+5,4)-.32)*34};this.t.outside=n;for(let f=0;f<r.count;f++){let y=s(r.getX(f)),g=s(r.getZ(f));r.setXYZ(f,y,n(y,g),g);let m=_i(y*.03,g*.03,3),x=_i(y*.004+50,g*.004,2)>.52?1:0;a[f*3]=It(.115+m*.1,.3,x*.55),a[f*3+1]=It(.185+m*.07,.25,x*.55),a[f*3+2]=.055+m*.03}i.setAttribute("color",new Wt(a,3));let o=i.index.array,l=[];for(let f=0;f<o.length;f+=3){let y=0;for(let g=0;g<3;g++){let m=o[f+g];Math.max(Math.abs(r.getX(m)),Math.abs(r.getZ(m)))<=at+.01&&y++}y<3&&l.push(o[f],o[f+1],o[f+2])}i.setIndex(l),i.computeVertexNormals();let h=r.count,c=new Uint8Array(h*4),d=new Uint8Array(h*4);for(let f=0;f<h;f++)c[f*4]=255;i.setAttribute("splat",new Wt(c,4,!0)),i.setAttribute("ov",new Wt(d,4,!0));let u=new pt(i,this.t.mat);u.receiveShadow=!0,this.root.add(u);let p=new Ae;p.box("#3b3c3f",400,.06,7,0,.03,58,"matte",0);for(let f=-196;f<200;f+=8)p.box("#d9d9d4",3,.01,.12,f,.066,58,"clean",0);p.box("#8f8d88",400,.14,.2,0,.06,54.3,"conc",0),p.box("#8f8d88",400,.14,.2,0,.06,61.7,"conc",0),p.box("#3b3c3f",8,.05,8,-30,.025,51,"matte",0),p.build(this.root,!1),this.trees(n)}trees(t){let i=Ei(21),r=()=>{let l=new Ae;return l.cyl("#4a3626",.16,2,0,1,0,"y","matte",6,.1),[[1.7,3.2,2.6],[1.35,2.8,4.3],[.95,2.6,6],[.5,1.8,7.6]].forEach(([h,c,d],u)=>l.add(new nr(h,c,7,1),["#1f3320","#24392a","#294232","#2f4a38"][u],"matte",[0,d,0],[0,u,0])),l.geo("matte")},a=()=>{let l=new Ae;l.cyl("#5a4632",.2,3,0,1.5,0,"y","matte",6,.13);let h=Ei(3);for(let c=0;c<9;c++){let d=new Ah(1+h()*.7,this.q.high?1:0),u=d.attributes.position;for(let p=0;p<u.count;p++){let f=.82+xi(u.getX(p)*2+c*7,u.getY(p)*2+u.getZ(p)*3)*.4;u.setXYZ(p,u.getX(p)*f,u.getY(p)*f,u.getZ(p)*f)}d.computeVertexNormals(),l.add(d,["#3b5426","#46602c","#34491f","#506a33"][c%4],"matte",[(h()-.5)*2.8,3.6+h()*2.6,(h()-.5)*2.8])}return l.geo("matte")},s=this.q.low?220:520,n=new Bt,o=new Qe;for(let l of[r(),a()]){let h=new Fr(l,jt.matte,s),c=0;for(;c<s;){let d=i()*6.283,u=66+Math.pow(i(),1.5)*260,p=Math.cos(d)*u*1.05,f=Math.sin(d)*u;if(Math.abs(f-58)<9&&Math.abs(p)<210||Math.max(Math.abs(p),Math.abs(f))<58||_i(p*.013+3,f*.013+8,2)<.47&&i()<.85)continue;n.position.set(p,t(p,f)-.2,f),n.rotation.y=i()*6;let y=.75+i()*.75;n.scale.set(y,y*(.85+i()*.4),y),n.updateMatrix(),h.setMatrixAt(c,n.matrix),h.setColorAt(c,o.setHSL(.24+i()*.06,.1,.78+i()*.22)),c++}h.castShadow=!1,h.receiveShadow=!1,h.frustumCulled=!1,this.root.add(h)}}props(){let t=new Ae,i=this.root,r=(y,g,m,x,_=0)=>{let M=new Ae;y(M);let S=new Ce;return M.build(S),S.position.set(g,m,x),S.rotation.y=_,i.add(S),S},a=new Ae;a.cyl("#a9adb0",.02,3.4,0,1.98,0,"x","metal",5),a.cyl("#a9adb0",.02,3.4,0,.12,0,"x","metal",5);for(let y of[-1.7,1.7])a.cyl("#a9adb0",.021,2,y,1,0,"y","metal",5);let s=this.q.low?3:1;for(let y=-10;y<=10;y+=s)a.cyl("#b9bdc0",.005*s**.5,1.86,y*.165,1.05,0,"y","metal",3);for(let y=1;y<6;y++)a.cyl("#b9bdc0",.005,3.4,0,.12+y*.33,0,"x","metal",3);let n=a.geo("metal"),o=new Ae;o.box("#8b8a86",.7,.14,.24,1.75,.07,0,"conc");let l=o.geo("conc"),h=[];for(let y=0;y<27;y++){let g=-45.5+y*3.5;h.push([g,-47,0],[-47,g,1],[47,g,1]),(g<-35||g>-24)&&h.push([g,47,0])}let c=new Bt;for(let[y,g]of[[n,jt.metal],[l,jt.conc]]){let m=new Fr(y,g,h.length);h.forEach((x,_)=>{c.position.set(x[0],0,x[1]),c.rotation.y=x[2]?Math.PI/2:0,c.updateMatrix(),m.setMatrixAt(_,c.matrix)}),m.frustumCulled=!1,i.add(m)}let d=y=>g=>{g.box(y,6,2.5,2.4,0,1.4,0,"clean",.05),g.box("#d8dadb",6.1,.12,2.5,0,2.7,0,"clean"),g.box("#55595c",6.05,.14,2.45,0,.12,0,"matte");for(let m=-14;m<15;m++)g.box(y,.06,2.2,.03,m*.2,1.42,1.215,"clean",0);g.box("#e9ecee",.95,2.05,.06,-1.9,1.2,1.24,"clean"),g.box("#2b3a44",1.3,.95,.04,.6,1.6,1.25,"metal"),g.box("#e9ecee",1.42,.06,.08,.6,1.1,1.25,"clean"),g.box("#2b3a44",.05,.95,.06,.6,1.6,1.26,"clean"),g.box("#77797b",1,.16,.6,-1.9,.08,1.6,"conc")};r(d("#2f5f8f"),-8,0,43),r(d("#d9d5c8"),-1.4,0,43),r(d("#d9d5c8"),5.2,0,43),r(d("#2f5f8f"),5.2,2.78,43),r(y=>{y.box("#1e6fae",1.15,2.2,1.15,0,1.15,0,"clean",.06),y.box("#e8ecee",1.2,.2,1.2,0,2.33,0,"clean",.08),y.box("#e8ecee",.8,1.85,.03,0,1.1,.585,"clean")},10.6,0,43.4),r(y=>{y.box("#7a3b22",5.4,1.3,2.2,0,.95,0,"matte",.05),y.box("#191310",5.1,.05,1.95,0,1.58,0,"matte",0);for(let g=-4;g<5;g++)y.box("#6b321c",.09,1.25,2.3,g*.6,.95,0,"matte")},18,0,43),this.board=qa(512,384,y=>this.drawBoard(y,"PLAC BUDOWY",""));let u=new pt(new vi(3,2.25),new si({map:this.board,roughness:.7,side:Mi}));u.position.set(-20,2.1,46.4),u.rotation.y=Math.PI,i.add(u);let p=u.clone();p.position.z=46.7,p.rotation.y=0,i.add(p),t.cyl("#8c9094",.04,3.2,-21.2,1.6,46.55,"y","metal"),t.cyl("#8c9094",.04,3.2,-18.8,1.6,46.55,"y","metal");for(let[y,g]of[[-35,45],[-24.5,45],[-35,38],[-24.5,38],[27,31],[27,27]])t.box("#1c1c1c",.36,.04,.36,y,.02,g,"matte"),t.add(new nr(.14,.68,12),"#e4511e","clean",[y,.38,g]),t.cyl("#eee",.098,.12,y,.4,g,"y","clean",12,.075);for(let y=0;y<4;y++)for(let g=0;g<6;g++)t.box("#8a6a45",.1,.1,3,30+g*.16,.05+y*.11,43,"matte");let f=Ei(8);for(let y=0;y<9;y++){let g=-150+y*38+f()*10,m=76+f()*12,x=9+f()*3,_=8+f()*2,M=this.ht(g,m),S=["#e6e0d0","#d8c9a8","#eceae4","#c9d0d0"][y%4];t.box(S,x,4.4,_,g,M+1.8,m,"conc",0),t.prof(["#7c3325","#4a4d52","#8a4a2c"][y%3],[[-_/2-.6,0],[_/2+.6,0],[0,3.6]],x+1,g,"matte",0,M+4,m),t.box("#6b4a3a",.6,1.6,.6,g+2,M+6.9,m,"matte",0);for(let w=-1;w<2;w++)t.box("#24323c",1.2,1.3,.1,g+w*2.7,M+2,m-_/2,"metal",0)}for(let y=0;y<9;y++){let g=-170+y*42;t.cyl("#9a968c",.16,9,g,this.ht(g,66)+4.4,66,"y","conc",8,.11),t.box("#77736a",.1,.1,1.8,g,this.ht(g,66)+8.5,66,"conc",0)}t.build(i),this.lamps=new Ce,i.add(this.lamps),this.floods=[];for(let[y,g]of[[-26,-30],[28,-30],[-26,30],[30,30]]){r(_=>{_.box("#c9a21a",1.4,.7,1,0,.6,0),_.cyl("#b7babd",.07,7,0,4,0,"y","metal"),_.box("#3a3d40",1.5,.12,.12,0,7.4,0,"matte");for(let M of[-.5,.5])_.box("#2a2c2e",.5,.36,.16,M,7.7,0,"matte");_.cyl("#1b1b1b",.28,.16,-.75,.3,0,"x","matte"),_.cyl("#1b1b1b",.28,.16,.75,.3,0,"x","matte")},y,0,g,Math.atan2(-y,-g));let m=new Ae,x=-Math.sign(y)*.11;for(let _ of[-.5,.5])m.box("#fff6da",.42,.3,.2,y+_*.7,7.7,g+x*0,"lamp",0);m.build(this.lamps)}for(let[y,g]of[[-26,30],[28,-30]]){let m=new fo(16772300,900,90,.95,.6,1.6);m.position.set(y,8,g),m.target.position.set(0,0,-4),i.add(m,m.target),this.floods.push(m)}}drawBoard(t,i,r){t.fillStyle="#ffd400",t.fillRect(0,0,512,384),t.strokeStyle="#111",t.lineWidth=8,t.strokeRect(10,10,492,364),t.fillStyle="#111",t.textAlign="center",t.font="800 34px Arial",t.fillText("TABLICA INFORMACYJNA BUDOWY",256,62,470),t.fillRect(20,80,472,4),t.font="700 38px Arial";let a=i.split(" "),s="",n=140;for(let o of a)t.measureText(s+o).width>450&&(t.fillText(s,256,n),n+=44,s=""),s+=o+" ";t.fillText(s,256,n),t.font="500 25px Arial",t.fillText(r,256,270,460),t.fillText("Wst\u0119p tylko w kasku i kamizelce",256,332,460)}setBoard(t,i){this.drawBoard(this.board.image.getContext("2d"),t,i),this.board.needsUpdate=!0}tufts(){let t=new At,i=[],r=[],a=[],s=Ei(4);for(let c=0;c<5;c++){let d=s()*6.28,u=.1+s()*.14,p=.018,f=(s()-.5)*.16,y=(s()-.5)*.16,g=.07;i.push(f-Math.cos(d)*p,0,y-Math.sin(d)*p,f+Math.cos(d)*p,0,y+Math.sin(d)*p,f+Math.sin(d)*g,u,y+g*Math.cos(d)),r.push(.15,.23,.07,.15,.23,.07,.3,.42,.15);for(let m=0;m<3;m++)a.push(0,1,0)}t.setAttribute("position",new Ze(i,3)),t.setAttribute("color",new Ze(r,3)),t.setAttribute("normal",new Ze(a,3));let n=16e3,o=this.tf=new Fr(t,new si({vertexColors:!0,side:Mi,roughness:1}),n);o.frustumCulled=!1,o.receiveShadow=!0,this.root.add(o),this.tk=new Int32Array(n),this.th=new Uint8Array(n),this.byChunk=Array.from({length:64},()=>[]),this.tr=Ei(6);let l=this.tr;for(let c=0;c<n;c++){let d=4+(l()*(Pe-9)|0),u=4+(l()*(Pe-9)|0);this.tk[c]=u*Pe+d,this.byChunk[Math.min(7,u/48|0)*8+Math.min(7,d/48|0)].push(c)}let h=new Bt;this.tset=(c,d)=>{let u=this.tk[c];h.position.set(this.t.px(u),this.t.top(u)-.01,this.t.pz(u)),h.rotation.y=c;let p=d?.7+c%7*.13:0;h.scale.setScalar(p),h.updateMatrix(),o.setMatrixAt(c,h.matrix),this.th[c]=d?1:0},this.t.onMesh=c=>{let d=!1;for(let u of this.byChunk[c.cj*8+c.ci]){let p=this.t.T[this.tk[u]]===0&&this.t.C[this.tk[u]]<.5;p!==!!this.th[u]&&(this.tset(u,p),d=!0)}d&&(o.instanceMatrix.needsUpdate=!0)}}resetTufts(){if(this.tf){for(let t=0;t<this.tk.length;t++)this.tset(t,this.t.T[this.tk[t]]===0);this.tf.instanceMatrix.needsUpdate=!0}}rain(t){if(t&&!this.rn){let r=new Float32Array(8400),a=Ei(2);for(let n=0;n<1400;n++){let o=(a()-.5)*40,l=a()*18,h=(a()-.5)*40;r.set([o,l,h,o+.03,l+.45,h],n*6)}let s=new At;s.setAttribute("position",new Wt(r,3)),this.rn=new Ed(s,new bh({color:11451595,transparent:!0,opacity:.32})),this.rn.frustumCulled=!1,this.scene.add(this.rn)}this.rn&&(this.rn.visible=t),this.isRain=t}update(t,i){let r=this.sd;if(!r)return;let a=i.focus,s=2;if(this.sun.target.position.set(Math.round(a.x/s)*s,0,Math.round(a.z/s)*s),this.sun.position.copy(this.sun.target.position).addScaledVector(r,70),this.dome.position.set(i.eye.x,0,i.eye.z),this.isRain){this.rt=((this.rt||0)+t*13)%18;let n=this.rn.geometry.attributes.position.array;for(let o=0;o<n.length;o+=6)n[o+1]-=t*13,n[o+4]-=t*13,n[o+1]<-3&&(n[o+1]+=18,n[o+4]+=18);this.rn.geometry.attributes.position.needsUpdate=!0,this.rn.position.set(i.eye.x,Math.max(0,i.eye.y-6),i.eye.z)}}};var yt="#f0a30a",it="#2b2d30",Lp="#6e7276",Fi="#17181a",Fh="#e8eaec",ki=Se(),wo=Se(),Dh=Se(),Lw=new ii,kh=Se(0,0,1);function Ip(e,t,i,r){let a=new Ce;a.position.set(t,i,r),e.add(a);let s=new Ae;for(let n=0;n<4;n++)s.cyl(Fi,.05-n*.009,.022,0,.01+n*.02,0,"y","matte",12,.044-n*.009);return s.cyl("#8a8d90",.009,.1,0,.11,0,"y","metal",8),s.add(new wh(.021,.085,3,10),"#202225","matte",[0,.2,.004],[.16,0,0]),s.box("#2a2c2f",.05,.045,.046,0,.262,-.004,"matte",.012),s.cyl("#c8371f",.007,.01,-.012,.288,-.006,"y","clean",8),s.cyl("#d9b310",.007,.01,.012,.288,-.006,"y","clean",8),s.box("#111",.012,.035,.012,0,.22,-.026,"matte"),s.build(a,!1),a.grip=Se(0,.22,0),a}function Br(e,t){let{x:i,y:r,z:a,w:s=1,l:n=1.7,h:o=1.62,color:l=yt,wheel:h=!1,frame:c=it}=t,d=new Ae,u=s/2,p=n/2,f=new Ce;f.position.set(i,r,a),e.add(f),d.box(c,s,.09,n,0,.045,0,"paint"),d.box("#1b1c1e",s-.1,.02,n-.1,0,.1,0,"matte");let y=.07;for(let[A,P]of[[-1,-1],[1,-1],[-1,1],[1,1]])d.box(c,y,o,y+.02,A*(u-y/2),.09+o/2,P*(p-y/2),"paint",.015);d.box(c,.05,o,.06,-u+.03,.09+o/2,.12,"paint",.012),d.box(c,.05,o,.06,u-.03,.09+o/2,.22,"paint",.012),d.box(l,s+.04,.1,n+.06,0,o+.12,0,"paint",.035),d.box("#d5d0c5",s-.1,.02,n-.1,0,o+.06,0,"clean");for(let A of[-1,1])d.box(c,.05,.34,n-.1,A*(u-.025),.26,0,"paint"),d.box(c,.045,.05,n,A*(u-.025),o+.05,0,"paint");if(t.low){for(let A of[-1,1])d.box(l,.05,t.low,n-.04,A*(u-.02),.05+t.low/2,0,"paint",.02),d.box(it,.02,.03,.16,A*(u+.012),t.low-.08,.3,"matte");d.box(l,s,t.low,.06,0,.05+t.low/2,-p+.02,"paint",.02),d.box("#1a1c1e",s*.62,.34,.02,0,.34,-p-.016,"matte",.01);for(let A=0;A<4;A++)d.box("#55595d",s*.6,.02,.02,0,.24+A*.07,-p-.028,"metal",0);d.box(l,s,o,.06,0,.09+o/2,p-.02,"paint",.02)}d.box(c,s,.3,.05,0,.24,p-.03,"paint"),d.box(c,s,.05,.05,0,.8,-p+.03,"paint"),d.box(c,s,.12,.05,0,.15,-p+.03,"paint"),d.box("#fff2c8",.14,.08,.04,-u+.16,o+.2,-p+.02,"lamp"),d.box("#fff2c8",.14,.08,.04,u-.16,o+.2,-p+.02,"lamp"),d.box(Fi,.18,.11,.05,-u+.16,o+.2,-p+.05,"matte"),d.box(Fi,.18,.11,.05,u-.16,o+.2,-p+.05,"matte"),d.cyl("#e87d12",.06,.12,u-.15,o+.24,p-.2,"y","clean",12,.05);let g=t.seatX||0,m=t.seatZ??.22;d.box("#232527",.46,.2,.42,g,.3,m,"matte",.03),d.box("#303338",.5,.13,.52,g,.47,m,"matte",.05),d.box("#303338",.48,.66,.13,g,.84,m+.29,"matte",.05,[.12,0,0]),d.box("#26282c",.28,.19,.1,g,1.24,m+.35,"matte",.04,[.1,0,0]),d.box("#b3161b",.05,.5,.02,g-.19,.85,m+.212,"matte",0,[.12,0,-.1]);for(let A of[-1,1]){d.box("#1d1f21",.16,.32,.62,g+A*(h&&A<0?.37:.36),.42,m-.12,"matte",.03),d.box("#2c2f33",.12,.05,.3,g+A*.36,.73,m+.06,"matte",.02);for(let P=0;P<4;P++)d.box(["#444","#2f6d3a","#444","#8c2a1e"][P],.028,.012,.02,g+A*.36-.042+P*.028,.586,m+.1,"clean",0)}d.box(Fi,.015,Math.min(.62,s*.55),.015,-.05,.88,-p-.012,"matte",0,[0,0,1.38]),d.cyl(Fi,.012,.5,-u+.09,1.1,-p+.1,"y","matte",6),d.cyl("#b5121b",.045,.28,u-.1,.3,p-.13,"y","clean",10);let x={};if(t.pedals!==!1)for(let A of[-1,1])d.box("#3a3d41",.09,.02,.2,g+A*.085,.14,-p+.3,"metal",.005,[.35,0,0]),h||d.cyl("#7d8084",.008,.5,g+A*.06,.4,-p+.27,"y","metal",6),h||d.add(new wi(.024,8,6),Fi,"matte",[g+A*.06,.66,-p+.27]);if(h){d.box("#1c1e20",s-.16,.22,.22,0,.72,-p+.2,"matte",.05),d.cyl("#26282a",.035,.42,g,.72,-p+.42,"y","matte",10);let A=new Ce;A.position.set(g,.93,-p+.5),A.rotation.x=.5,f.add(A);let P=new Ce;A.add(P);let C=new Ae;C.add(new qi(.19,.016,8,28),"#141517","matte",[0,0,0],[Math.PI/2,0,0]),C.cyl("#26282b",.05,.03,0,0,0,"y","matte");for(let U=0;U<3;U++)C.box("#33363a",.17,.012,.03,Math.cos(U*2.094)*.1,0,Math.sin(U*2.094)*.1,"matte",0,[0,-U*2.094,0]);C.add(new wi(.022,8,6),"#141517","matte",[.12,.035,.13]),C.build(P,!1),x.W=P,x.wheelG=A}x.L=h?null:Ip(f,g-.36,.58,m-.3),x.R=Ip(f,g+.36,.58,m-.3);let _=document.createElement("canvas");_.width=320,_.height=200;let M=new Ar(_);M.colorSpace=Ht;let S=new pt(new vi(.27,.169),new $t({map:M,toneMapped:!1})),w=new Ce;w.position.set(u-.2,h?.98:.86,-p+.3),w.rotation.set(-.15,-.45,0,"YXZ"),f.add(w),S.position.z=.014,w.add(S);let v=new Ae;v.box("#101112",.31,.21,.025,0,0,0,"matte",.01),v.cyl("#222",.012,.3,0,-.24,-.01,"y","matte",6),v.build(w,!1);let b=(A,P,C,U,D,O)=>d.add(new vi(A,P),"#fff","glass",[C,U,D],[0,O,0]);b(s-.14,o-.76,0,.82+(o-.76)/2,-p+.02,0),b(s-.14,.56,0,.5,-p+.02,0);for(let A of[-1,1])b(n-.14,o-.4,A*(u-.02),.42+(o-.4)/2,0,Math.PI/2);return t.low||b(s-.14,o-.45,0,.42+(o-.45)/2,p-.02,0),d.build(f),{g:f,levers:x,screen:{c:_,tex:M},eye:Se(g,1.21,m-.06),size:[s,o,n]}}var Os=class{constructor(t,{gauge:i,shoe:r,len:a,h:s,y:n=0,color:o=it}){let l=this.r=s/2-.03;this.S=a-2*l-.06,this.P=2*this.S+2*Math.PI*l,this.n=Math.round(this.P/.19),this.y=s/2,this.g=i/2,this.ph=[0,0];let h=new Ae;h.box("#2a2723",r,.035,.17,0,0,0,"metal",0),h.box("#2a2723",r,.035,.025,0,.03,.05,"metal",0),h.box("#1d1b19",r*.35,.05,.15,0,-.035,0,"metal",0),this.m=new Fr(h.geo("metal"),jt.metal,this.n*2),this.m.castShadow=!0,this.m.receiveShadow=!0,this.m.frustumCulled=!1,t.add(this.m),this.o=new Bt;let c=new Ae;for(let d of[-1,1]){let u=d*this.g;c.box(o,r*.42,s*.42,this.S+l*.4,u,s*.5,0,"paint"),c.cyl("#4a4d50",l-.05,r*.3,u,s/2,-this.S/2,"x","metal",16),c.cyl("#4a4d50",l-.05,r*.3,u,s/2,this.S/2,"x","metal",12),c.cyl(o,l*.5,r*.62,u,s/2,this.S/2,"x","paint",12);for(let p=0;p<6;p++)c.cyl("#3c3e41",s*.15,r*.4,u,s*.2,(p/5-.5)*this.S*.84,"x","metal",10)}c.build(t),this.upd()}move(t,i){Math.abs(t)+Math.abs(i)<1e-5||(this.ph[0]+=t,this.ph[1]+=i,this.upd())}upd(){let{S:t,P:i,r,n:a,o:s}=this,n=t/2;for(let o=0;o<2;o++)for(let l=0;l<a;l++){let h=((l/a*i+this.ph[o])%i+i)%i,c,d,u;if(h<t)c=-n+h,d=-r,u=Math.PI;else if(h<t+Math.PI*r){let p=(h-t)/r;c=n+Math.sin(p)*r,d=-Math.cos(p)*r,u=Math.PI-p}else if(h<2*t+Math.PI*r)c=n-(h-t-Math.PI*r),d=r,u=0;else{let p=(h-2*t-Math.PI*r)/r;c=-n-Math.sin(p)*r,d=Math.cos(p)*r,u=-p}s.position.set((o?1:-1)*this.g,this.y+d,c),s.rotation.set(u,0,0),s.updateMatrix(),this.m.setMatrixAt(o*a+l,s.matrix)}this.m.instanceMatrix.needsUpdate=!0}},Oh={};function Fs(e,t,i="#d8d9da",r=!0){let a=[e,t,i,r].join();if(!Oh[a]){let n=new Ae,o=[[e*.56,-t/2],[e*.86,-t/2],[e*.97,-t*.42],[e,-t*.3],[e,t*.3],[e*.97,t*.42],[e*.86,t/2],[e*.56,t/2]].map(l=>new ae(l[0],l[1]));if(n.add(new Is(o,24),"#191a1b","matte",[0,0,0],[0,0,Math.PI/2]),r)for(let l=0;l<22;l++)for(let h of[-1,1]){let c=(l+(h>0?.5:0))/22*Math.PI*2;n.box("#141516",t*.46,e*.06,e*.1,h*t*.23,Math.cos(c)*e,Math.sin(c)*e,"matte",0,[c,h*.5,0])}n.cyl(i,e*.57,t*.5,0,0,0,"x","paint",20),n.cyl(i,e*.5,t*.7,0,0,0,"x","paint",16,e*.3),n.cyl("#5a5d60",e*.2,t*.84,0,0,0,"x","metal",10);for(let l=0;l<8;l++){let h=l/8*6.283;n.cyl("#404346",.018,t*.74,0,Math.cos(h)*e*.36,Math.sin(h)*e*.36,"x","metal",6)}Oh[a]=Object.keys(n.g).map(l=>[l,n.geo(l)])}let s=new Ce;for(let[n,o]of Oh[a]){let l=new pt(o,jt[n]);l.castShadow=l.receiveShadow=!0,s.add(l)}return s}var Ai=class{constructor(t,i,r,a,s,n){this.a=t,this.b=r,this.pa=Se(...i),this.pb=Se(...a);let o=new Ae;o.cyl(it,s,n,0,0,n/2+.08,"z","paint",12),o.cyl("#55585c",s*1.12,.07,0,0,n+.06,"z","metal",12),o.cyl("#4a4d50",s*1.1,s*2.4,0,0,0,"x","metal",10),this.bar=o.build(new Ce);let l=new Ae;l.cyl("#dfe3e6",s*.55,n,0,0,n/2,"z","metal",10),l.cyl("#4a4d50",s*1.05,s*2.2,0,0,0,"x","metal",10),this.rod=l.build(new Ce),this.bar.position.copy(this.pa),this.rod.position.copy(this.pb),t.add(this.bar),r.add(this.rod),this.len=0}upd(){ki.copy(this.pb),this.b.localToWorld(ki),this.a.worldToLocal(ki).sub(this.pa),this.len=ki.length(),this.bar.quaternion.setFromUnitVectors(kh,ki.normalize()),wo.copy(this.pa),this.a.localToWorld(wo),this.b.worldToLocal(wo).sub(this.pb).normalize(),this.rod.quaternion.setFromUnitVectors(kh,wo)}};function Bs(e,t,i){Dh.subVectors(i,t),e.position.copy(t),e.scale.z=Dh.length(),e.quaternion.setFromUnitVectors(kh,Dh.normalize())}function So(e,t,i=10){let r=new vi(e,t,i,i),a=r.attributes.position;for(let n=0;n<a.count;n++){let o=a.getX(n)/e*2,l=a.getY(n)/t*2,h=(1-Math.pow(Math.abs(o),2.2))*(1-Math.pow(Math.abs(l),2.2));a.setZ(n,h*.32*Math.min(e,t)*.55+(xi(a.getX(n)*6+9,a.getY(n)*6+4)-.5)*.1*Math.min(1,h*4))}r.computeVertexNormals();let s=new pt(r,new si({roughness:1}));return s.castShadow=s.receiveShadow=!0,s.visible=!1,s}var Eo={0:7031338,1:7031338,2:7622703,3:13084787,4:9145228,5:11052962,6:2829100},Za=class{constructor(t){this.cap=t,this.v=0,this.t=Ve.SOIL}add(t,i){let r=Math.max(0,Math.min(t,this.cap*1.12-this.v));return r>0&&((this.v<.05||r>this.v*.5||i!==this.t&&r>.02&&this.v<this.cap*.5)&&(this.t=i),this.v+=r),r}take(t){let i=Math.min(t,this.v);return this.v-=i,this.v<.004&&(this.v=0),i}},ks=class{constructor(t,i){this.g=t,Object.assign(this,i),this.load=new Za(i.cap),this.tip=Se(0,i.prof[0][1],i.prof[0][0]),this.pt=Se(),this.vel=Se(),this.first=!0,this.P=i.prof.map(()=>[0,0]),this.out=new Float32Array(8),this.mouth=Se(),this.tw=Se()}world(t,i){this.fx=t,this.fz=i;let r=0;for(let s of this.prof)ki.set(0,s[1],s[0]).applyMatrix4(this.g.matrixWorld),this.P[r][0]=ki.x*t+ki.z*i,this.P[r][1]=ki.y,r++;ki.setFromMatrixPosition(this.g.matrixWorld),this.cw=-ki.x*i+ki.z*t,this.tw.copy(this.tip).applyMatrix4(this.g.matrixWorld),this.mouth.set(0,this.mn[1],this.mn[0]).transformDirection(this.g.matrixWorld);let a=this.g.matrixWorld.elements;this.sc=Math.hypot(a[0],a[1],a[2])}yAt(t){let i=1e9,r=this.P;for(let a=0;a<r.length-1;a++){let s=r[a],n=r[a+1],o=Math.min(s[0],n[0]),l=Math.max(s[0],n[0]);if(t<o-.001||t>l+.001)continue;let h=l-o<1e-4?0:(t-s[0])/(n[0]-s[0]),c=l-o<1e-4?Math.min(s[1],n[1]):s[1]+(n[1]-s[1])*h;c<i&&(i=c)}return i}scan(t,i,r){let{fx:a,fz:s,cw:n}=this,o=this.hw*this.sc,l=1e9,h=-1e9,c=1e9;for(let w of this.P)l=Math.min(l,w[0]),h=Math.max(h,w[0]),c=Math.min(c,w[1]);l-=.06,h+=.06;let d=0,u=0,p=0;this.out.fill(0);let f=1e9,y=-1e9,g=1e9,m=-1e9;for(let w of[l,h])for(let v of[n-o,n+o]){let b=w*a-v*s,A=w*s+v*a;f=Math.min(f,b),y=Math.max(y,b),g=Math.min(g,A),m=Math.max(m,A)}let x=Math.max(3,Math.ceil((f+at)/ht)),_=Math.min(Pe-4,Math.floor((y+at)/ht)),M=Math.max(3,Math.ceil((g+at)/ht)),S=Math.min(Pe-4,Math.floor((m+at)/ht));for(let w=M;w<=S;w++)for(let v=x;v<=_;v++){let b=w*Pe+v,A=t.H[b]+t.L[b];if(A<=c)continue;let P=v*ht-at,C=w*ht-at,U=P*a+C*s,D=-P*s+C*a-n;if(U<l||U>h||D>o||D<-o)continue;let O=this.yAt(oe(U,l+.06,h-.06));if(!(O>1e8)){if(r){let k=r.get(b);k!==void 0&&O<k&&(p=Math.max(p,k-O),O=k)}A<=O||(u=Math.max(u,A-O),i?d+=t.cut(b,O,this.out):d+=(A-O)*Ya)}}return{vol:d,pen:u,deep:p}}};function Np(e,t){let i=e.cab?.screen;if(!i)return;let r=i.c.getContext("2d"),a=320,s=200;r.fillStyle="#0e1417",r.fillRect(0,0,a,s),r.fillStyle="#f5b800",r.fillRect(0,0,a,26),r.fillStyle="#111",r.font="700 17px Arial",r.textAlign="left",r.fillText(e.model,8,19),r.textAlign="right",r.fillText(t.clock,a-8,19),r.textAlign="left",r.font="13px Arial";let n=(l,h,c,d,u)=>{r.fillStyle="#9fb0b8",r.fillText(h,8,l+12),r.fillStyle="#25323a",r.fillRect(92,l,140,14),r.fillStyle=d,r.fillRect(92,l,140*oe(c,0,1),14),r.fillStyle="#e6eef2",r.fillText(u,240,l+12)};n(36,"Obroty",e.rpm/2300,"#59c36a",Math.round(e.rpm)+" /min"),n(56,"Paliwo",e.fuel,"#4aa3df",Math.round(e.fuel*100)+"%"),n(76,"Hydraulika",e.press,e.press>.85?"#e2553a":"#e0a52a",Math.round(e.press*350)+" bar");let o=112;r.font="700 21px Arial";for(let[l,h]of t.rows.slice(0,4))r.fillStyle="#8fa2ab",r.font="14px Arial",r.fillText(l,8,o),r.fillStyle="#fff",r.font="700 19px Arial",r.fillText(String(h).replace(/(\d)\.(\d)/g,"$1,$2"),150,o),o+=24;i.tex.needsUpdate=!0}var Ox=Se(),Rr=Se(),zp=Se(),Fw=Se(0,1,0),Ka={};function Dp(){for(let e in Ka){for(let t of Object.values(Ka[e]))t.dispose();delete Ka[e]}}function kx(e){if(!Ka[e.key]){let t=new Ae;e.make(t);let i={};for(let r in t.g)i[r]=t.geo(r);Ka[e.key]=i}return Ka[e.key]}function Hs(e,t){let i=new Ce,r=kx(e);for(let a in r){if(t&&a==="glass")continue;let s=new pt(r[a],t?jt.ghost:jt[a]);t?s.renderOrder=6:(s.castShadow=a!=="glass",s.receiveShadow=!0),i.add(s)}return i}var $a=class{constructor(t,i,r,a=0,s){this.def=t,this.id=L.items.length,L.items.push(this),this.mass=t.mass,this.g=new Ce,this.in=Hs(t),this.g.add(this.in),L.scene.add(this.g),this.pos=Se(i,s??0,r),this.yaw=a,this.pitch=0,this.tilt=0,this.lie=t.up?1:0,this.held=null,this.done=!1,this.vy=0,this.home=null,this.sync()}get l(){return this.lie>.5?this.def.h:this.def.l}get h(){return this.lie>.5?this.def.w:this.def.h}get w(){return this.def.w}sync(){if(this.g.position.copy(this.pos),this.g.rotation.set(this.tilt,this.yaw,this.pitch,"YXZ"),this.def.up){let t=this.lie;this.in.rotation.z=t*Math.PI/2,this.in.position.set(t*this.def.h/2,t*this.def.w/2,0)}}grab(t){this.held=t,this.own=1,this.vy=0,this.slotIn&&(this.slotIn.item=null,this.slotIn=null),He.emit("item",this)}drop(t){this.held=null;let i=L.findSlot(this);i?this.seat(i):(this.falling=!0,t||(this.vy=0)),He.emit("item",this)}seat(t,i){if(this.err=Math.hypot(this.pos.x-t.pos.x,this.pos.z-t.pos.z),t.item=this,this.slotIn=t,this.done=!0,this.falling=!1,t.zone)this.pos.y=t.pos.y,this.tilt=0,this.sync();else{this.seatT=0,this.from=[this.pos.clone(),this.yaw];let r=St(this.yaw-t.yaw),a=this.def.sym||2,s=2*Math.PI/a;r=r-Math.round(r/s)*s,this.to=[t.pos.clone(),St(t.yaw),t.pitch||0,r],this.lie=this.def.up&&!t.lay?0:this.lie}i||L.onSeat?.(this,t)}update(t){if(this.seatT!==void 0){this.seatT=Math.min(1,this.seatT+t*3);let i=this.seatT,r=i*i*(3-2*i);this.pos.lerpVectors(this.from[0],this.to[0],r),this.yaw=this.to[1]+this.to[3]*(1-r),this.pitch=this.to[2]*r,this.tilt=0,i>=1&&(this.seatT=void 0,this.yaw=this.to[1]),this.sync();return}if(this.falling){this.vy-=9.8*t,this.pos.y+=this.vy*t;let i=L.support(this,this.pos.x,this.pos.z,this.yaw);this.pos.y<=i&&(this.vy<-3.5&&!this.remote&&L.damage?.(5,"Upuszczony \u0142adunek"),this.vy<-.6&&He.emit("clank",this.pos),this.pos.y=i,this.falling=!1,this.vy=0,He.emit("item",this)),this.sync();return}this.tg&&(this.pos.lerp(this.tg.p,1-Math.exp(-10*t)),this.yaw=St(this.yaw+St(this.tg.y-this.yaw)*(1-Math.exp(-10*t))),this.def.up&&this.held&&(this.lie=Math.max(0,this.lie-t)),this.sync()),this.held&&!this.tg&&this.sync()}state(){return[this.id,this.held?1:this.done?2:0,+this.pos.x.toFixed(3),+this.pos.y.toFixed(3),+this.pos.z.toFixed(3),+this.yaw.toFixed(3),this.slotIn?this.slotIn.id:-1]}setState(t){if(t[1]===1)this.held=this.held&&this.held!==1?this.held:1,this.remote=!0,this.falling=!1,this.slotIn&&(this.slotIn.item=null,this.slotIn=null,this.done=!1),this.tg={p:Se(t[2],t[3],t[4]),y:t[5]};else{this.held=null,this.tg=null,this.remote=!1,this.pos.set(t[2],t[3],t[4]),this.yaw=t[5];let i=t[6]>=0&&L.slotById(t[6]);i&&i.item!==this&&this.seat(i,!0),this.sync()}}dispose(){this.g.removeFromParent()}};function To(e,t,i,r=0){let a=Math.cos(e.yaw),s=Math.sin(e.yaw),n=t-e.pos.x,o=i-e.pos.z;return Math.abs(n*a-o*s)<=e.l/2+r&&Math.abs(n*s+o*a)<=e.w/2+r}function Ja(e,t,i,r){let a=(e?e.l:.3)*.46,s=(e?e.w:.3)*.42,n=Math.cos(r),o=Math.sin(r),l=e?e.pos.y:1e3,h=-99,c=[];for(let u of[-1,-.5,0,.5,1])for(let p of e&&e.w>.7?[-1,0,1]:[0]){let f=u*a,y=p*s;c.push([t+f*n+y*o,i-f*o+y*n])}let d=[];for(let u of c)d.push(L.t.height(u[0],u[1]));d.sort((u,p)=>p-u),h=e&&e.l>2.2?d[Math.min(1,d.length-1)]:d[0];for(let u of L.solids.length?[...L.items,...L.solids]:L.items){if(u===e||u.held)continue;let p=(u.l+u.w)/2+a+s;if(Math.abs(u.pos.x-t)>p||Math.abs(u.pos.z-i)>p)continue;let f=u.pos.y+(u.def.top??u.h);if(!(f<=h||e&&u.pos.y>l+.3)){for(let y of c)if(To(u,y[0],y[1],-.02)){h=f;break}}}if(e){let u=L.nearSlot?.(e,t,i,.8);u&&e.pos.y>u.pos.y-.4&&(h=u.pos.y)}return h}var Gs=class{constructor(t,i,r){this.m=t,this.len=i,this.crane=r,this.q=Se(),this.v=Se(),this.p=Se(),this.item=null,this.off=.1,this.first=!0,this.spin=0;let a=new oi(r?.022:.013,r?.022:.013,1,5);a.rotateX(Math.PI/2),a.translate(0,0,.5),this.sl=[0,1,2,3].map(()=>{let s=new pt(a,r?new si({color:9409430,metalness:.7,roughness:.4}):new si({color:14255643,roughness:.8}));return s.visible=!1,s.castShadow=!0,L.scene.add(s),s})}get canHook(){return this.m.canHook!==!1}cand(){if(!this.canHook)return null;let t=null,i=this.crane?2.4:2.1;for(let r of L.items){if(r.held||r.done||r.def.nohook||r.seatT!==void 0)continue;let a=r.pos.x-this.p.x,s=r.pos.z-this.p.z,n=Math.hypot(a,s),o=this.p.y-r.pos.y-r.h;n>i||o<-.4||o>3.2||L.items.some(h=>h!==r&&!h.held&&Math.abs(h.pos.y-r.pos.y-r.h)<.15&&To(h,r.pos.x,r.pos.z))||(i=n+.001,t=r)}return t}toggle(){if(this.item){let i=this.item;if(i.pos.y-Ja(i,i.pos.x,i.pos.z,i.yaw)>.6)return L.toast("\u0141adunek wisi za wysoko. Opu\u015B\u0107 go na podparcie, potem odepnij.");this.item=null,i.drop(),this.off=.1,this.crane&&(this.q.copy(this.p),this.v.set(0,0,0)),He.emit("clank",i.pos);return}let t=this.cand();if(!t)return L.toast("Hak jest za daleko od elementu. Ustaw go nad \u015Brodkiem.");if(this.crane&&t.mass>this.m.lift()*1e3)return L.toast("Przekroczony ud\u017Awig na tym wysi\u0119gu. Podjed\u017A w\xF3zkiem bli\u017Cej.");this.item=t,this.sh=this.crane?oe(t.l*.4,.9,2.6):oe(t.l*.22,.5,1.1),t.def.up&&(this.sh=.5),this.ox=0,t.grab(this.m),this.q.copy(t.pos),this.v.set(0,0,0),this.yaw0=this.m.hookYaw,He.emit("clank",t.pos)}update(t){let i=this.m.anchor(Ox),r=this.item;if(this.first&&(this.q.copy(i),this.q.y-=this.len,this.first=!1),r&&r.held!==this.m&&(this.item=null),this.off=this.item?this.sh+(r.def.up?r.def.h:r.h):.1,r&&r.def.up&&(r.lie=Math.max(0,r.lie-t*.7)),this.m.remote&&!this.crane){for(let d of this.sl)d.visible=!1;this.p.copy(i);return}let a=this.len+this.off,s=this.q,n=this.v,o=Math.max(1,Math.ceil(t/.012)),l=t/o,h=!1;for(let d=0;d<o;d++){let u=s.x,p=s.y,f=s.z;n.y-=9.81*l;let y=Math.exp(-(this.crane?.55:2.2)*l);n.x*=y,n.z*=y,s.addScaledVector(n,l),Rr.subVectors(s,i);let g=Rr.length();g>a&&s.copy(i).addScaledVector(Rr,a/g);let m=r?Ja(r,s.x,s.z,r.yaw):this.crane?Math.max(L.t.height(s.x,s.z),Ja(null,s.x,s.z,0))+.25:-99;if(s.y<m)if(m-s.y>.22&&Math.hypot(s.x-u,s.z-f)>5e-4){s.x=u,s.z=f;let x=r?Ja(r,u,f,r.yaw):m;s.y<x&&(s.y=x,h=!0),r&&Math.hypot(n.x,n.z)>.5&&He.emit("clank",s),n.x*=-.2,n.z*=-.2}else s.y=m,h=!0;if(h&&g<a-.015)s.x=u,s.z=f,n.set(0,0,0);else{n.set((s.x-u)/l,(s.y-p)/l,(s.z-f)/l),h&&n.multiplyScalar(.6);let x=n.length();x>14&&n.multiplyScalar(14/x)}}Rr.subVectors(s,i);let c=Rr.length();if(this.slack=c<a-.06,this.slack?(this.p.copy(s),this.p.y=Math.min(s.y+this.off,i.y-.1),this.crane||this.p.copy(i)):this.p.copy(i).addScaledVector(Rr,this.len/Math.max(c,.01)),r){r.pos.copy(s);let d=this.m===L.me?.m?L.inp.aux:0;this.spin=xt(this.spin,d*38*Ue,3,t),r.yaw=St(r.yaw+this.spin*t),this.crane||(r.yaw=St(r.yaw+St(this.m.hookYaw-this.yaw0)),this.yaw0=this.m.hookYaw);let u=L.nearSlot(r,s.x,s.z,4);if(r.near=u,u&&!L.set.hard&&Math.abs(d)<.1){let x=2*Math.PI/(r.def.sym||2),_=St(u.yaw-r.yaw);_-=Math.round(_/x)*x,r.yaw=St(r.yaw+_*(1-Math.exp(-1.6*t)))}r.tilt=this.slack?0:oe((s.z-i.z)/a,-.2,.2)*0,r.sync();let p=Math.cos(r.yaw),f=Math.sin(r.yaw),y=r.pos.y+(r.def.up?r.def.h:r.h),g=r.def.up?.1:r.l*(r.def.sl||.32),m=r.def.up?.1:r.w*.4;this.sl.forEach((x,_)=>{let M=(_&1?1:-1)*g,S=(_&2?1:-1)*m;zp.set(r.pos.x+M*p+S*f,y,r.pos.z-M*f+S*p),Rr.copy(this.p),this.crane&&(Rr.y-=.15),Bs(x,Rr,zp),x.visible=!0})}else for(let d of this.sl)d.visible=!1}dispose(){this.sl.forEach(t=>t.removeFromParent())}},Fx=(e,t,i,r,a,s="matte",n=20)=>{e.add(new oi(t,t,r,n,1,!0),a,s,[0,t,0],[0,0,Math.PI/2]);let o=new oi(t-i,t-i,r,n,1,!0);e.add(o,"#26211d",s,[0,t,0],[0,0,Math.PI/2],[-1,1,1]);for(let l of[-1,1])e.add(new Ls(t-i,t,n),a,s,[l*r/2,t,0],[0,l*Math.PI/2,0])},Lt={pipe(e,t,i){let r=Math.max(.04,e/2e3),a={wod:["#1f5fa8","#0f3d74"],kan:["#c65a1e","#a84511"],desz:["#9a9893","#7f7d78"],gaz:["#e3b80e","#b58f00"],el:["#b32a20","#8c1d15"],tele:["#d87a1a","#a85a0c"],cie:["#1d1e20","#c9ccd0"]}[i];return{key:`p${e}_${t}_${i}`,name:`Rura DN${e} L=${t} m`,l:t,h:r*2,w:r*2,sym:2,sl:.22,mass:i==="desz"?e*t*1.1:e*t*.12,make(s){let n=i==="desz"?"conc":"matte";if(Fx(s,r,r*.12+.004,t,a[0],n),s.add(new oi(r*1.13,r*1.13,Math.min(.3,t*.06),20),a[1],n,[t/2-.16,r,0],[0,0,Math.PI/2]),i==="wod")for(let o of[0,2,4])s.box("#8fc1ea",t,.006,r*.16,0,r+Math.cos(o)*r,Math.sin(o)*r,n,0,[o,0,0])}}},mbase(e){let t=e/2+.12;return{key:"mb"+e,name:`Dennica DN${e*1e3}`,l:t*2,w:t*2,h:.6,sym:72,mass:1500,make(i){i.cyl("#a9a7a1",t,.12,0,.06,0,"y","conc",28),Up(i,t,.12,.6,0)}}},mring(e,t){let i=e/2+.12;return{key:"mr"+e+t,name:`Kr\u0105g DN${e*1e3} h=${t*100} cm`,l:i*2,w:i*2,h:t,sym:72,mass:900*t*2,make(r){Up(r,i,.12,t,0);for(let a=0;a<t/.25;a++)r.box("#d8a81a",.3,.02,.14,0,.12+a*.25,i-.2,"metal")}}},mcover(e){let t=e/2+.12;return{key:"mc"+e,name:"P\u0142yta pokrywowa z w\u0142azem",l:t*2,w:t*2,h:.28,sym:72,mass:800,make(i){i.cyl("#a9a7a1",t+.04,.16,0,.08,0,"y","conc",28),i.cyl("#8f8d88",.42,.1,0,.2,0,"y","conc",24),i.cyl("#3a3b3c",.34,.05,0,.255,0,"y","metal",24);for(let r=-2;r<3;r++)i.box("#55575a",.5-Math.abs(r)*.08,.012,.04,0,.284,r*.1,"metal",0)}}},footing(e,t){return{key:`ft${e}_${t}`,name:"Stopa kielichowa",l:e,w:e,h:t,sym:4,top:t,mass:2400*e*e*t*.6,make(i){i.box("#a9a7a1",e,t*.45,e,0,t*.225,0,"conc"),i.box("#b0aea8",e*.62,t*.55,e*.62,0,t*.725,0,"conc"),i.box("#4a4945",e*.4,.02,e*.4,0,t+.002,0,"conc",0);for(let r of[-1,1])for(let a of[-1,1])i.cyl("#7e8286",.014,.1,r*e*.16,t+.04,a*e*.16,"y","metal",6)}}},column(e,t,i){return{key:`co${e}_${t}_${i}`,name:i?"S\u0142up stalowy HEB":"S\u0142up \u017Celbetowy",l:e,w:e,h:t,sym:4,up:!0,mass:i?90*t:2500*e*e*t,make(r){if(i)Bx(r,e,e,t,"#7c2f22","y"),r.box("#7c2f22",e*1.7,.03,e*1.7,0,.015,0,"paint",0),r.box("#7c2f22",e*1.2,.02,e*1.2,0,t-.01,0,"paint",0);else{r.box("#b3b1ab",e,t,e,0,t/2,0,"conc",.015);for(let a of[-1,1])for(let s of[-1,1])r.cyl("#7a4a35",.012,.16,a*e*.3,t+.07,s*e*.3,"y","metal",5)}}}},beam(e,t,i){return{key:`be${e}_${t}_${i}`,name:"Belka \u017Celbetowa",l:e,h:t,w:i,sym:2,mass:2500*e*t*i,make(r){r.box("#aeaca6",e,t,i,0,t/2,0,"conc",.012);for(let a of[-.3,.3])r.add(new qi(.07,.012,6,12),"#7a4a35","metal",[a*e,t+.02,0])}}},plank(e,t,i){return{key:`pl${e}_${t}_${i}`,name:"P\u0142yta kana\u0142owa",l:e,w:t,h:i,sym:2,mass:1250*e*t*i,make(r){r.box("#b0aea8",e,i,t-.015,0,i/2,0,"conc",.01);let a=Math.max(2,Math.round(t/.2));for(let s=0;s<a;s++)for(let n of[-1,1])r.cyl("#2b2a28",i*.28,.006,n*(e/2+.001),i/2,((s+.5)/a-.5)*(t-.06),"x","conc",10)}}},wall(e,t,i,r=[],a="#c9c5bb"){return{key:`wa${e}_${t}_${r.map(s=>s.join()).join(";")}`,name:"Prefabrykat \u015Bcienny",l:e,h:t,w:i,op:r,sym:r.some(s=>Math.abs(s[0])>.01)?1:2,mass:1700*e*t*i*(1-r.length*.13),make(s){let n=[-e/2,...r.flatMap(o=>[o[0]-o[2]/2,o[0]+o[2]/2]),e/2];for(let o=0;o<n.length;o+=2){let l=n[o+1]-n[o];l>.02&&s.box(a,l,t,i,(n[o]+n[o+1])/2,t/2,0,"conc",.008)}for(let[o,l,h,c]of r){l>.02&&s.box(a,h,l,i,o,l/2,0,"conc",0),l+c<t-.02&&s.box(a,h,t-l-c,i,o,(l+c+t)/2,0,"conc",0);let d=l>.02?"#f0f1f1":"#6b4b33";for(let u of[-1,1])s.box(d,.06,c,.1,o+u*(h/2-.03),l+c/2,0,"clean",0);s.box(d,h,.06,.1,o,l+c-.03,0,"clean",0),l>.02&&(s.box(d,h,.06,.1,o,l+.03,0,"clean",0),s.box(d,.05,c,.08,o,l+c/2,0,"clean",0),s.add(new vi(h-.1,c-.1),"#fff","glass",[o,l+c/2,0]))}for(let o of[-.28,.28])s.add(new qi(.06,.01,6,10),"#7a4a35","metal",[o*e,t,0])}}},truss(e,t,i=.4){let r=e+2*i;return{key:`tr${e}_${t}`,name:"Wi\u0105zar dachowy",l:r,h:t,w:.1,sym:2,top:.1,mass:14*e,make(a){let s="#c49a5e",n=(l,h,c,d,u=.12)=>{let p=Math.hypot(c-l,d-h);a.box(s,p,u,.05,(l+c)/2,(h+d)/2,0,"matte",0,[0,0,Math.atan2(d-h,c-l)])};n(-e/2,.06,e/2,.06,.14);let o=t/(e/2)*i;n(-r/2,.08-o,0,t-.06,.15),n(r/2,.08-o,0,t-.06,.15),n(0,.1,0,t-.1);for(let l of[-1,1])n(l*e/4,.08,l*e/4,t/2,.1),n(0,.1,l*e/4,t/2,.1)}}},roofp(e,t,i="#7a2f22"){return{key:`rp${e}_${t}_${i}`,name:"Po\u0142a\u0107 dachowa",l:e,h:.12,w:t,sym:1,nosl:1,mass:45*e*t,make(r){r.box("#c49a5e",e,.04,t,0,.02,0,"matte",0);for(let a=0;a<t/.32;a++)r.prof(i,[[-.16,.04],[.17,.055],[.17,.085],[-.16,.07]],e,0,"matte",0,0,-t/2+.16+a*.32)}}},rafter(e,t=.45,i=.9){return{key:`ra${e}`,name:"Rygiel stalowy",l:e,h:t+i,w:.22,top:t,sym:2,mass:75*e,make(r){let a=Math.atan2(i,e/2),s=Math.hypot(i,e/2);for(let n of[-1,1]){let o=n*e/4,l=t/2+i/2,h=[0,0,-n*a];r.box("#7c2f22",s,.02,.22,o+Math.sin(-n*a)*-t/2*1,l+t/2,0,"paint",0,h),r.box("#7c2f22",s,.02,.22,o,l-t/2,0,"paint",0,h),r.box("#7c2f22",s,t,.014,o,l,0,"paint",0,h),r.box("#7c2f22",.02,t,.22,n*(e/2-.01),t/2,0,"paint",0)}}}},sheet(e,t,i=.1,r="#c7cdd2"){return{key:`sh${e}_${t}_${r}`,name:"P\u0142yta warstwowa",l:e,w:t,h:i,sym:2,mass:14*e*t,make(a){a.box(r,e,i,t,0,i/2,0,"clean",.005);for(let s=0;s<t/.25;s++)a.box(r,e,.02,.05,0,i+.008,-t/2+.12+s*.25,"clean",0)}}},clad(e,t,i="#c7cdd2",r){return{key:`cl${e}_${t}_${i}`,name:"P\u0142yta \u015Bcienna warstwowa",l:e,w:.12,h:t,sym:2,mass:14*e*t,make(a){a.box(i,e,t,.12,0,t/2,0,"clean",.005);for(let s=1;s<t/.25;s++)a.box("#aeb5bb",e-.01,.015,.126,0,s*.25,0,"clean",0)}}},curb(){return{key:"curb",name:"Kraw\u0119\u017Cnik drogowy (paczka 3 m)",l:3,h:.3,w:.15,sym:2,mass:330,make(e){for(let t=-1;t<2;t++)e.prof("#a9a7a1",[[-.075,0],[.075,0],[.075,.3],[-.045,.3],[-.075,.24]],.985,t,"conc",.006)}}},pallet(e){let t={cegla:["Paleta pustak\xF3w ceramicznych",1100],cement:["Paleta cementu",1200],welna:["Paleta we\u0142ny mineralnej",250],blocz:["Paleta bloczk\xF3w betonowych",1400],okna:["Stojak ze stolark\u0105",420]}[e];return{key:"pa"+e,name:t[0],l:1.2,w:1,h:e==="okna"?1.7:1.15,fork:!0,sym:2,mass:t[1],make(i){let r="#b18a57";for(let a=0;a<7;a++)i.box(r,1.2,.022,.1,0,.134,-.45+a*.15,"matte",0);for(let a of[-.53,0,.53])for(let s of[-.43,0,.43])i.box(r,.12,.09,.12,a,.066,s,"matte",0);for(let a of[-.53,0,.53])i.box(r,.12,.02,1,a,.01,0,"matte",0);if(e==="cegla")for(let a=0;a<4;a++)for(let s=0;s<3;s++)for(let n=0;n<4;n++)i.box(["#b4532d","#a94a27","#bd5c36"][(s+n+a)%3],.375,.238,.24,(s-1)*.385,.27+a*.245,(n-1.5)*.247,"matte",.008);if(e==="blocz")for(let a=0;a<4;a++)for(let s=0;s<3;s++)for(let n=0;n<4;n++)i.box("#a3a19b",.38,.238,.24,(s-1)*.39,.27+a*.243,(n-1.5)*.246,"conc",.006);if(e==="cement")for(let a=0;a<8;a++)for(let s=0;s<2;s++)for(let n=0;n<3;n++)i.box(a%2?"#d9d3c4":"#cfc9ba",.56,.115,.32,(s-.5)*.58,.21+a*.118,(n-1)*.325,"matte",.035);if(e==="welna"){i.box("#d8c24a",1.16,.98,.98,0,.64,0,"matte",.05);for(let a of[.4,.65,.9])i.box("#2b2b2b",1.17,.02,.99,0,a,0,"matte",0)}if(e==="okna"){for(let a=0;a<5;a++){let s=-.3+a*.15;i.box("#eef0f0",1.1,.07,.08,0,.2,s,"clean",0),i.box("#eef0f0",1.1,.07,.08,0,1.6,s,"clean",0);for(let n of[-.52,.52])i.box("#eef0f0",.07,1.4,.08,n,.9,s,"clean",0);i.box("#5d7480",1,1.36,.02,0,.9,s,"metal",0)}i.box(r,.08,1.5,.08,.56,.9,-.42,"matte",0),i.box(r,.08,1.5,.08,-.56,.9,-.42,"matte",0)}}}},rebar(e){return{key:"rb"+e,name:"Wi\u0105zka pr\u0119t\xF3w zbrojeniowych",l:e,h:.16,w:.34,sym:2,mass:900,make(t){for(let i=0;i<16;i++)t.cyl(i%3?"#7a4a35":"#6a3f2d",.016,e,0,.03+(i>>2)*.036,-.12+i%4*.08,"x","metal",5);for(let i of[-.3,.3])t.box("#8b8d90",.02,.17,.33,i*e,.08,0,"metal",0)}}},jersey(){return{key:"jersey",name:"Bariera betonowa",l:3,h:.85,w:.6,sym:2,mass:2200,make(e){e.prof("#b7b5ae",[[-.3,0],[.3,0],[.3,.1],[.12,.35],[.08,.85],[-.08,.85],[-.12,.35],[-.3,.1]],3,0,"conc",.01);for(let t=0;t<4;t++)e.box(t%2?"#e8e8e4":"#c22a1e",.5,.12,.17,-1.1+t*.73,.72,0,"clean",0)}}},tank(){return{key:"tank",name:"Zbiornik retencyjny 5 m\xB3",l:3.4,h:1.7,w:1.7,sym:2,mass:480,make(e){e.cyl("#2f6b46",.8,2.7,0,.84,0,"x","matte",28);for(let t of[-1,1])e.add(new wi(.8,24,12),"#2f6b46","matte",[t*1.35,.84,0],[0,0,0],[.42,1,1]);for(let t=-3;t<4;t++)e.cyl("#285c3c",.84,.1,t*.4,.84,0,"x","matte",28);e.cyl("#1c1d1e",.3,.22,.3,1.64,0,"y","matte",20)}}}};function Up(e,t,i,r,a){e.add(new oi(t,t,r,28,1,!0),"#a9a7a1","conc",[0,a+r/2,0]),e.add(new oi(t-i,t-i,r,28,1,!0),"#8c8a85","conc",[0,a+r/2,0],[0,0,0],[-1,1,1]),e.add(new Ls(t-i,t,28),"#b0aea8","conc",[0,a+r,0],[-Math.PI/2,0,0]),e.add(new Ls(t-i,t,28),"#b0aea8","conc",[0,a,0],[Math.PI/2,0,0])}function Bx(e,t,i,r,a,s){e.box(a,t,r,.018,0,r/2,i/2-.01,"paint",0),e.box(a,t,r,.018,0,r/2,-i/2+.01,"paint",0),e.box(a,.012,r,i-.03,0,r/2,0,"paint",0)}var ke=Se(),kt=Se(),pi=Se(),Op=new ii,$w=new ii,Bh=Se(0,1,0),Gr=new Di,L={mach:[],items:[]},kp=0,ur=class{constructor(t,i){this.type=t,this.id=kp++,this.root=new Ce,this.root.rotation.order="YXZ",L.scene.add(this.root),this.x=i.x,this.z=i.z,this.yaw=i.yaw||0,this.y=L.t.height(i.x,i.z),this.home=[this.x,this.z,this.yaw],this.v=this.w=this.pi=this.ro=this.vp=this.vr=this.vy=0,this.rpm=0,this.on=0,this.press=.1,this.fuel=.86,this.keys=["x","z","yaw"],this.ang={yaw:1},this.tgt={},this.owner=null,this.remote=!1,this.R=1.8,this.rad=2,this.ld=0,this.jack=0,this.shake=0,this.used=!1,this.dig=0,this.st=0}spec(){return[]}help(){return[]}fwd(t=ke){return t.set(-Math.sin(this.yaw),0,-Math.cos(this.yaw))}loc(t,i){let r=Math.sin(this.yaw),a=Math.cos(this.yaw);return[this.x+t*a+i*r,this.z-t*r+i*a]}h(t,i){let r=this.loc(t,i);return L.t.height(r[0],r[1])}settle(t,i){let r,a,s;if(i.track){let{L:l,g:h}=i,c=p=>{let f=[l/2,l/4,0,-l/4,-l/2],y=f.map(x=>this.h(p,-x)),g=-1e9,m=0;for(let x of[0,1])for(let _ of[3,4]){let M=f[x]-f[_],S=(y[x]*-f[_]+y[_]*f[x])/M;S>g&&(g=S,m=(y[x]-y[_])/M)}return y[2]>g+.01&&(g=y[2]),[g,m]},d=c(-h/2),u=c(h/2);r=(d[0]+u[0])/2,a=Math.atan((d[1]+u[1])/2),s=Math.atan((u[0]-d[0])/h)}else{let{f:l,b:h,w:c}=i,d=this.h(-c/2,-l),u=this.h(c/2,-l),p=this.h(-c/2,h),f=this.h(c/2,h),y=(d+u)/2,g=(p+f)/2;a=Math.atan((y-g)/(l+h)),r=g+(y-g)*h/(l+h),s=Math.atan((u+f-(d+p))/2/c)}let n=90,o=13;this.init?(this.vy+=((r-this.y)*160-this.vy*20)*t,this.y+=this.vy*t,this.vp+=((a+this.jack-this.pi)*n-this.vp*o)*t,this.pi+=this.vp*t,this.vr+=((s-this.ro)*n-this.vr*o)*t,this.ro+=this.vr*t,Math.abs(this.y-r)>1.2&&(this.y=r)):(this.y=r,this.pi=a,this.ro=s,this.init=1),this.grade=a,this.root.position.set(this.x,this.y,this.z),this.root.rotation.set(this.pi,this.yaw,this.ro)}move(t){let i=this.fwd(),r=this.v*t,a=this.x+i.x*r,s=this.z+i.z*r,n=this.free?90:45.5;if(a=oe(a,-n,n),s=oe(s,-45.5,45.5),Math.abs(r)>1e-5){let o=Math.sign(r)*(this.rad*.8),l=this.h(0,-o*.7);if(this.h(0,-o-Math.sign(r)*.5)-l>this.step0()){this.bump();return}if(L.hit(a,s,this.rad,this)){this.bump();return}}this.x=a,this.z=s,this.odo=(this.odo||0)+r}step0(){return 1}bump(){Math.abs(this.v)>.6&&(He.emit("hit",this,Math.abs(this.v)),Math.abs(this.v)>1.6&&L.damage?.(3,"Zderzenie maszyny")),this.v*=-.15}tracks(t,i,r,a){let s=2.4*t*r;this.tl=Ni(this.tl||0,i.tl*r,s),this.tr=Ni(this.tr||0,i.tr*r,s);let n=oe(1-Math.max(0,Math.sin(this.grade||0)*Math.sign(this.v))*1.3,.15,1.2),o=(this.tl+this.tr)/2*n;this.v=xt(this.v,o,8,t),this.w=(this.tr-this.tl)/a*.8,this.yaw=St(this.yaw+this.w*t),this.move(t),this.trk.move(this.tl*t,this.tr*t),Math.abs(this.v)>.1&&this.isActive&&this.rut(t,a)}rut(t,i){if(this.rt=(this.rt||0)+Math.abs(this.v)*t,!(this.rt<.3)){this.rt=0;for(let r of[-1,1]){let a=this.loc(r*i/2,0),s=L.t.idx(a[0],a[1]);for(let n of[s,s+1,s-1])L.t.compact(n,.05)}}}drive(t,i,r){let a=i.thr,s=a>0?r.vmax:r.vrev||r.vmax*.45,n=-Math.sin(this.grade||0)*3;if(i.brake)this.v=Ni(this.v,0,7*t);else if(a){let l=Math.sign(a)!==Math.sign(this.v)&&Math.abs(this.v)>.2;this.v=Ni(this.v,a*s,(l?5:r.acc||1.5)*t)}else this.v=Ni(this.v,0,1.3*t);a&&(this.v+=n*t),this.ld=Math.abs(a)*.5;let o=(r.srate||1.1)/(1+Math.abs(this.v)*.12);this.st=Ni(this.st||0,-i.steer*r.smax,o*t*(Math.abs(i.steer)>.02?1:.9)),this.w=this.v*Math.tan(this.st)*(r.k||1)/r.wb,this.yaw=St(this.yaw+this.w*t),this.move(t);for(let l of this.wheels||[])l.r.rotation.x-=this.v*t/l.rad}engine(t,i){let r=this.isActive||this.owner||this.auto;this.on=xt(this.on,r?1:0,3,t);let a=this.on*(820+1150*oe(i,0,1));this.rpm=xt(this.rpm,a,4,t),this.press=xt(this.press,.12+oe(i,0,1)*.7*this.on+this.shake*.3,6,t),this.shake=xt(this.shake,0,6,t),this.fuel=Math.max(.05,this.fuel-t*2e-5*(1+i*3)*this.on)}state(){let t=this.keys.map(i=>+this[i].toFixed(4));if(this.lds)for(let i of this.lds)t.push(+i.v.toFixed(3),i.t);return t}setState(t,i){this.keys.forEach((a,s)=>{this.tgt[a]=t[s],i&&(this[a]=t[s])});let r=this.keys.length;if(this.lds)for(let a of this.lds)a.v=t[r++]||0,a.t=t[r++]||2;this.hasT=!0}follow(t){if(!this.hasT)return;let i=this.x,r=this.z,a=this.yaw;for(let l of this.keys){let h=this.tgt[l];this[l]=this.ang[l]?St(this[l]+St(h-this[l])*(1-Math.exp(-10*t))):xt(this[l],h,10,t)}let s=this.fwd(),n=(this.x-i)*s.x+(this.z-r)*s.z;this.v=xt(this.v,n/Math.max(t,.001),6,t);let o=St(this.yaw-a);this.trk&&this.trk.move(n-o*1.2,n+o*1.2);for(let l of this.wheels||[])l.r.rotation.x-=n/l.rad}sticks(t,i,r){let a=this.cab?.levers;if(!a)return;let s=(n,o,l)=>{n&&(n.rotation.x=xt(n.rotation.x,-l*.36,16,r),n.rotation.z=xt(n.rotation.z,-o*.36,16,r))};s(a.L,t[0],t[1]),s(a.R,i[0],i[1]),a.W&&(a.W.rotation.y=(this.st||0)*7)}eyeWorld(t=ke){return this.cab.g.localToWorld(t.copy(this.cab.eye))}reset(){[this.x,this.z,this.yaw]=this.home,this.v=this.w=0,this.init=0}heap(t,i,r,a){let s=i.load||i;t.visible=s.v>.03,t.visible&&(t.material.color.setHex(Eo[s.t]),t.position.y=It(r,a,Math.pow(oe(s.v/s.cap,0,1.1),.7)))}pour(t,i,r,a,s=.4){let n=t.take(i*r);n&&L.drop(a,n,t.t,s,this)}dispose(){this.root.removeFromParent(),this.root.traverse(t=>{t.isInstancedMesh&&t.dispose()}),this.hang?.dispose?.()}},Ao=class extends ur{constructor(t,i=!1){super(i?"mini":"koparka",t),this.mini=i,this.model=i?"Minikoparka MK-35":"Koparka KG-210",this.mass=i?"3,5 t":"21,5 t",this.keys.push("sl","b","s","k"),this.ang.sl=1,this.sl=t.sl||0,this.b=38*Ue,this.s=-112*Ue,this.k=-70*Ue,this.vj=[0,0,0,0],this.assist=!1;let r=i?{gauge:1.42,shoe:.3,len:2.1,h:.56,hy:.62,px:.02,py:1.02,pz:-.72,sc:.46,tr:.92,cab:{x:-.3,y:.72,z:.12,w:.98,l:1.34,h:1.52}}:{gauge:2.38,shoe:.6,len:4.35,h:.94,hy:1.06,px:.1,py:1.86,pz:-.42,sc:1,tr:2.85,cab:{x:-.93,y:1.26,z:-.62,w:1.02,l:1.8,h:1.66}};this.P=r,this.rad=i?1.1:1.9,this.trk=new Os(this.root,r);let a=new Ae;a.box(it,r.gauge-r.shoe*.5,r.h*.34,r.len*.3,0,r.h*.62,0),a.box(it,r.gauge*.55,r.h*.3,r.len*.62,0,r.h*.6,0),a.cyl("#3b3e42",r.gauge*.27,.16,0,r.hy-.06,0,"y","metal",24),i&&(a.box(yt,1.72,.36,.07,0,.24,-1.42,"paint"),a.box(it,.1,.12,.6,-.4,.32,-1.12),a.box(it,.1,.12,.6,.4,.32,-1.12)),a.build(this.root);let s=this.house=new Ce;s.position.y=r.hy,this.root.add(s);let n=new Ae,o=-r.hy;if(i)n.cyl(it,.84,.12,0,.06,.12,"y","paint",28),n.prof(yt,[[.38,.12],[.86,.12],[.95,.3],[.92,.86],[.8,.98],[.38,.98]],1.36,0,"paint",.05),n.box(yt,.5,.5,.9,.44,.38,0,"paint",.05),n.box(it,.28,.6,.4,.12,.25,-.62),n.cyl("#3d3f42",.035,.3,.5,1.06,.55,"y","metal"),n.box("#111",.7,.12,.012,0,.62,.965,"clean",0);else{n.box(it,2.62,.16,3.9,0,.1,.55),n.prof(yt,[[1.3,.18],[2.75,.18],[2.86,.5],[2.82,1.2],[2.6,1.42],[1.3,1.42]],2.62,0,"paint",.07),n.box(yt,1,1.02,1.55,.8,.72,.58,"paint",.05),n.box(yt,1.05,1.05,1,-.76,.74,.86,"paint",.05),n.box("#d98f05",.98,.06,1.5,.8,1.26,.58),n.box(yt,.82,.62,1.3,.86,.5,-.86,"paint",.05),n.box(it,.8,.04,1.25,.86,.83,-.86,"matte");for(let m=0;m<7;m++)n.box("#26282b",.02,.04,1.2,1.31,.5+m*.09,.62,"matte",0);for(let m=0;m<6;m++)n.box("#26282b",1.4,.03,.02,.1,.5+m*.11,2.87,"matte",0);n.cyl("#3d3f42",.06,.62,.75,1.6,1,"y","metal"),n.cyl("#3d3f42",.15,.4,.3,1.5,.8,"y","paint");for(let m of[-1,1])n.box(it,.07,.9,.9,.1+m*.3,.55,-.38);for(let[m,x,_,M]of[[1.28,-.86,1.3,"z"],[1.28,.6,1.6,"z"]])n.cyl("#f3b52c",.02,_,m,1.55,x,M,"paint",6);for(let m of[-1.5,-.2,1.35])n.cyl("#f3b52c",.02,m<-1?.75:.3,1.28,m<-1?1.2:1.4,m,"y","paint",6);n.box(Fi,.3,.04,.5,-1.5,.1,-.5,"matte"),n.box("#222",.24,.42,.05,1.5,1.3,-1.35,"matte",.02),n.cyl("#222",.015,.3,1.38,1.2,-1.4,"x","matte",6),n.box("#111",1.5,.2,.012,0,.85,2.885,"clean",0);for(let m=0;m<6;m++)n.box(m%2?"#111":"#f5c400",.24,.14,.014,-.6+m*.24,.3,2.862,"clean",0);n.box("#c21f1f",.2,.08,.03,-1.1,1,2.84,"lamp",0),n.box("#c21f1f",.2,.08,.03,1.1,1,2.84,"lamp",0)}n.build(s),this.cab=Br(s,{...r.cab,y:r.cab.y-r.hy});let l=this.boom=new Ce;l.position.set(r.px,r.py-r.hy,r.pz),l.scale.setScalar(r.sc),s.add(l);let h=new Ae;h.prof(yt,[[.22,-.18],[.18,.24],[-.6,.7],[-1.9,1.24],[-2.75,1.26],[-3.6,.98],[-5.74,.2],[-5.86,-.02],[-5.72,-.18],[-3.5,.4],[-2.6,.58],[-1.9,.52],[-.7,.02],[-.1,-.24]],.42,0,"paint",.03);for(let m of[-1,1])h.box("#fff2c8",.1,.1,.03,m*.3,.86,-2.24,"lamp",0),h.box(Fi,.13,.13,.08,m*.3,.86,-2.19,"matte"),h.box(yt,.05,.5,.5,m*.2,1.2,-2.35),h.cyl("#26282a",.028,3,m*.16,.72,-4.4,"z","matte",6);h.cyl("#4a4d50",.1,.62,0,0,0,"x","metal"),h.cyl("#4a4d50",.09,.56,0,0,-5.7,"x","metal"),h.cyl("#4a4d50",.07,.6,0,.72,-2.15,"x","metal"),h.build(l);let c=this.stick=new Ce;c.position.set(0,0,-5.7),l.add(c),h=new Ae,h.prof(yt,[[.82,.02],[.8,.22],[.1,.42],[-.5,.4],[-2.78,.17],[-3,.06],[-2.98,-.1],[-2.7,-.13],[-.3,-.22],[.2,-.16]],.34,0,"paint",.025),h.cyl("#4a4d50",.07,.46,0,0,-2.9,"x","metal"),h.cyl("#4a4d50",.06,.42,0,.05,-2.48,"x","metal"),h.cyl("#26282a",.026,2,.19,.2,-1.3,"z","matte",6),h.box(yt,.06,.3,.3,.1,.45,-.25),h.box(yt,.06,.3,.3,-.1,.45,-.25),h.build(c);let d=i?1.3:1.2,u=this.buck=new Ce;u.position.set(0,0,-2.9),c.add(u),h=new Ae;let p=[[-1.5,0],[-1.24,.4],[-.84,.7],[-.38,.74],[-.02,.52],[.1,.22]],f="#3a3b3d";for(let m of[-1,1])h.prof(f,[...p,[.06,.02],[-.14,-.02],[-.6,.08],[-1.2,-.02]],.035,m*(d/2-.018),"metal",.004);for(let m=0;m<p.length-1;m++){let x=p[m],_=p[m+1],M=Math.hypot(_[0]-x[0],_[1]-x[1]);h.box(f,d,.035,M+.02,0,(x[1]+_[1])/2,(x[0]+_[0])/2,"metal",0,[Math.atan2(-(_[1]-x[1]),_[0]-x[0]),0,0])}for(let m=0;m<5;m++)h.add(new nr(.055,.26,4),"#8d9094","metal",[(m/4-.5)*(d-.12),-.03,-1.58],[-Math.PI/2-.2,Math.PI/4,0]);for(let m of[-1,1])h.prof("#444649",[[.12,-.1],[.2,.3],[.05,.48],[-.3,.72],[-.35,.5],[-.12,-.08]],.05,m*.2,"metal",.004);if(h.cyl("#4a4d50",.06,.5,0,.38,.1,"x","metal"),h.add(new qi(.07,.02,6,12),"#c8371f","paint",[0,.66,.02]),h.build(u),this.fill=So(d*.95,1.36),this.fill.rotation.x=Math.PI/2,this.fill.position.set(0,.4,-.78),u.add(this.fill),this.tool=new ks(u,{prof:p,hw:d/2+(i?.18:.1),mn:[0,-1],cap:(i?.15:1.05)*L.set.tempo}),this.lds=[this.tool.load],this.cyls=[new Ai(s,[r.px-.33*r.sc,r.py-r.hy-.52*r.sc,r.pz-.5*r.sc],l,[-.33,.72,-2.15],.085,2),new Ai(s,[r.px+.33*r.sc,r.py-r.hy-.52*r.sc,r.pz-.5*r.sc],l,[.33,.72,-2.15],.085,2),new Ai(l,[0,1.38,-2.5],c,[0,.16,.74],.09,2.15)],r.sc!==1)for(let m of[0,1])this.cyls[m].bar.scale.setScalar(r.sc);this.rock=new Ce,c.add(this.rock),this.link=new Ce,c.add(this.link);let y=new Ae;for(let m of[-1,1])y.box("#55585c",.05,.1,1,m*.2,0,.5,"metal");y.build(this.rock);let g=new Ae;g.box("#55585c",.16,.12,1,0,0,.5,"metal"),g.build(this.link),this.lp=new Ce,c.add(this.lp),this.cyls.push(new Ai(c,[0,.5,-.25],this.lp,[0,0,0],.075,1.35)),this.hang=new Gs(this,.25),this.R=i?4.6:9.9}get canHook(){return this.tool.load.v<.08}help(){return[["A / D","obr\xF3t nadwozia","lx"],["W / S","rami\u0119: od siebie / do siebie","ly"],["\u2191 / \u2193","wysi\u0119gnik: w d\xF3\u0142 / w g\xF3r\u0119","ry"],["\u2190 / \u2192","\u0142y\u017Cka: zbieranie / wysyp","rx"],["Shift + WSAD","jazda g\u0105sienicami"],["F","zawiesie: podepnij / odepnij"],["Q / Z","obr\xF3t \u0142adunku"],["X","asystent g\u0142\u0119boko\u015Bci 2D"]]}control(t,i){let r=L.set.iso,a=r?t.ly:t.ry,s=r?t.ry:t.ly;this.inp=[t.lx,t.ly,t.rx,t.ry];let n=this.mini?1.15:1,o=1/(1+this.dig*1.3)*(this.hang.item?.55:1),l=[-t.lx*64*Ue*(this.mini?.85:1),-s*(s>0?27:23)*Ue*n*o,a*36*Ue*n*o,t.rx*62*Ue*n*o],h=[2.6,6,6,8];for(let c=0;c<4;c++)this.vj[c]=xt(this.vj[c],l[c],h[c],i);this.tracks(i,t,this.mini?1.2:1.45,this.P.gauge),this.dig=xt(this.dig||0,0,5,i)}pose(){this.house.rotation.y=this.sl,this.boom.rotation.x=this.b,this.stick.rotation.x=this.s,this.buck.rotation.x=this.k}act(t){t==="mode"&&(this.assist=!this.assist,L.toast(this.assist?"Asystent g\u0142\u0119boko\u015Bci w\u0142\u0105czony: \u0142y\u017Cka nie zejdzie poni\u017Cej projektu":"Asystent g\u0142\u0119boko\u015Bci wy\u0142\u0105czony")),t==="hook"&&this.hang.toggle()}update(t){if(this.remote&&this.follow(t),this.settle(t,{track:1,L:this.P.len*.82,g:this.P.gauge}),this.remote)this.pose(),this.root.updateMatrixWorld(!0);else{let r=[this.b,this.s,this.k],a=[[-48,62],[-154,-32],[-132,40]];this.sl=St(this.sl+this.vj[0]*t);let s=["b","s","k"];for(let n=0;n<3;n++){let[o,l]=a[n],h=this.vj[n+1],c=this[s[n]],d=Math.min(c-o*Ue,l*Ue-c);(h<0&&c-o*Ue<.12||h>0&&l*Ue-c<.12)&&(h*=oe(d/.12,.08,1)),this[s[n]]=oe(c+h*t,o*Ue,l*Ue)}this.pose(),this.root.updateMatrixWorld(!0),this.work_(t,r)}this.heap(this.fill,this.tool,.52,-.04),this.anim(t),this.hang.update(t);let i=Math.max(...this.vj.map((r,a)=>Math.abs(r)/[1.1,.45,.6,1][a]));this.engine(t,i*.45+(this.dig||0)*.8+Math.abs(this.v)*.35),this.inp&&this.sticks([this.inp[0],this.inp[1]],[this.inp[2],this.inp[3]],t),this.jack=xt(this.jack,0,4,t)}work_(t,i){let r=this.tool,a=-Math.sin(this.yaw+this.sl),s=-Math.cos(this.yaw+this.sl);r.world(a,s),r.first&&(r.pt.copy(r.tw),r.first=!1),r.vel.subVectors(r.tw,r.pt).divideScalar(Math.max(t,.004)),r.pt.copy(r.tw);let n=this.assist?L.limit:null,o=r.scan(L.t,!1,n),l=r.vel.dot(r.mouth)>-.03*r.vel.length()-.002,h=r.load,c=h.v>=h.cap*1.1;if(o.pen>0||o.deep>0){o.deep>.015&&n&&([this.b,this.s,this.k]=i,this.b+=Math.min(.5*t*2,o.deep*.5),this.pose(),this.root.updateMatrixWorld(!0),r.world(a,s),o=r.scan(L.t,!1,n));let p=L.t.soil.hard,f=this.vj[1]>.03&&r.vel.y>0;if(!f&&(!l&&o.pen>.05||o.vol>.16*r.sc*r.sc)){let y=this.vj[1]<-.02;[this.b,this.s,this.k]=i,this.vj[1]*=.5,this.vj[2]*=.6,this.vj[3]*=.7,y&&(this.jack=Math.min(.05,this.jack+t*.12)),this.shake=Math.min(1,this.shake+t*5),this.dig=1,this.pose(),this.root.updateMatrixWorld(!0),r.world(a,s),o.vol>.16*r.sc*r.sc&&l&&(r.scan(L.t,!0,n),this.take(r))}else{let y=r.scan(L.t,!0,n);y.vol>0&&(this.dig=oe((this.dig||0)+y.vol*22/(r.sc*r.sc)*p*(c?2:1),0,c&&!f?1.8:1),this.take(r),y.vol>.002&&He.emit("dig",this,r.tw,y.vol),L.strike?.(r.tw,this))}}let d=r.mouth.y,u=h.cap*1.12*Si(-.12,.5,d);h.v>u&&(kt.set(0,r.prof[0][1],r.prof[0][0]+.25).applyMatrix4(r.g.matrixWorld),this.pour(h,h.cap*(.5+1.5*Si(.4,-.6,d)),t,kt,.28*Math.sqrt(r.sc)+.1))}take(t){let i=t.out;for(let r=2;r<7;r++)if(i[r]>0){let a=t.load.add(i[r],r),s=i[r]-a;s>1e-5&&(pi.copy(t.tw).addScaledVector(t.mouth,.5*t.sc),L.t.deposit(pi.x,pi.z,s,r,.4))}}anim(t){let i=this.stick,r=Math.cos(this.k),a=Math.sin(this.k),s=.38*r-.1*a,n=-2.9+.38*a+.1*r,o=.05,l=-2.48,h=s-o,c=n-l,d=oe(Math.hypot(h,c),.06,.95),u=.48,p=.5,f=(u*u-p*p+d*d)/(2*d),y=Math.sqrt(Math.max(0,u*u-f*f)),g=o+h*f/d,m=l+c*f/d,x=g+y*-c/d,_=m+y*h/d,M=g-y*-c/d,S=m-y*h/d,[w,v]=x>M?[x,_]:[M,S];ke.set(0,o,l),kt.set(0,w,v),Bs(this.rock,ke,kt),pi.set(0,s,n),Bs(this.link,kt,pi),this.lp.position.set(0,w,v),this.lp.updateMatrixWorld(!0),this.root.updateMatrixWorld(!0);for(let b of this.cyls)b.upd()}anchor(t){return t.setFromMatrixPosition(this.buck.matrixWorld)}get hookYaw(){return this.yaw+this.sl}info(){let t=this.tool,i=[],r=L.goalAt?.(t.tw.x,t.tw.z);return i.push(["Z\u0119by \u0142y\u017Cki",t.tw.y.toFixed(2)+" m"]),i.push(["Projekt",r===void 0?"\u2014":r.toFixed(2)+" m"]),i.push(["Odchy\u0142ka",r===void 0?"\u2014":((t.tw.y-r)*100).toFixed(0)+" cm"]),i.push(["\u0141y\u017Cka",t.load.v?(t.load.v/t.load.cap*100).toFixed(0)+"%":"pusta"]),i}},Gh=class extends ur{constructor(t){super("ladowarka",t),this.model="\u0141adowarka \u0141K-120",this.mass="12 t",this.keys.push("st","a","k"),this.a=-36*Ue,this.k=0,this.vj=[0,0],this.rad=2,this.R=4;let i=this.front=new Ce,r=this.back=new Ce;this.root.add(i,r);let a=new Ae;a.box(it,.9,.5,2.2,0,.95,1.1),a.prof(yt,[[.95,1.15],[3.05,1.15],[3.2,1.35],[3.15,1.95],[2.9,2.15],[.95,2.3]],1.5,0,"paint",.06),a.box(it,1.6,.9,.3,0,1.15,3.1,"paint",.06);for(let c of[-1,1]){a.prof(yt,[[.75,1.35],[.95,1.62],[2.2,1.62],[2.5,1.3],[2.5,1.18],[2.2,1.46],[.95,1.46]],.55,c*1.05,"paint",.02),a.box("#c21f1f",.2,.14,.03,c*.6,1.75,3.2,"lamp",0);for(let d=0;d<6;d++)a.box("#26282b",.015,.035,1.2,c*.762,1.5+d*.09,2.1,"matte",0);a.box(it,.3,.05,.3,c*.98,.7,.5,"matte"),a.box(it,.3,.05,.3,c*.98,1.05,.55,"matte")}a.cyl("#3d3f42",.06,.7,.4,2.5,1.6,"y","metal"),a.box(it,1.3,.2,1.5,0,1.32,.2),a.box("#111",.02,.16,1,.765,2.05,2,"clean",0),a.box("#111",.02,.16,1,-.765,2.05,2,"clean",0),a.build(r),this.cab=Br(r,{x:0,y:1.4,z:.15,w:1.35,l:1.6,h:1.62,wheel:!0}),a=new Ae,a.box(it,.8,.6,1.4,0,.95,-.9),a.box(it,.5,.9,.5,0,1.55,-.95);for(let c of[-1,1])a.box(yt,.12,1.2,.5,c*.34,1.5,-.75),a.box(yt,.6,.06,1.2,c*1.05,1.52,-1.35,"paint",.02),a.cyl("#fff2c8",.09,.04,c*.75,1.95,-.95,"z","lamp"),a.cyl(Fi,.11,.14,c*.75,1.95,-.86,"z","matte");a.build(i),this.wheels=[];for(let[c,d]of[[i,-1.5],[r,1.5]])for(let u of[-1,1]){let p=new Ce;p.position.set(u*1.02,.74,d),c.add(p);let f=Fs(.74,.56,"#e8d9b0");p.add(f),this.wheels.push({r:f,rad:.74})}let s=this.arm=new Ce;s.position.set(0,1.9,-.75),i.add(s),a=new Ae;for(let c of[-1,1])a.prof(yt,[[.12,-.12],[.1,.12],[-1.3,.3],[-2.45,.14],[-2.55,-.05],[-2.4,-.16],[-1.3,.02]],.13,c*.5,"paint",.015);a.cyl(it,.1,1,0,.1,-1.35,"x"),a.box(yt,.2,.5,.3,0,.18,-1.35),a.build(s);let n=this.buck=new Ce;n.position.set(0,0,-2.45),s.add(n);let o=2.55,l="#d9930b",h=[[-1.18,-.32],[-.2,-.36],[.05,-.26],[.17,0],[.16,.5],[.02,.78]];a=new Ae;for(let c of[-1,1])a.prof(l,[...h,[-.12,.74],[-.8,.1]],.05,c*(o/2-.025),"paint",.005);for(let c=0;c<h.length-1;c++){let d=h[c],u=h[c+1],p=Math.hypot(u[0]-d[0],u[1]-d[1]);a.box(c?l:"#6f7174",o,.04,p+.02,0,(d[1]+u[1])/2,(d[0]+u[0])/2,c?"paint":"metal",0,[Math.atan2(-(u[1]-d[1]),u[0]-d[0]),0,0])}for(let c=0;c<8;c++)a.box("#8d9094",.09,.05,.24,(c/7-.5)*(o-.16),-.31,-1.22,"metal");for(let c of[-1,1])a.box(l,.1,.5,.25,c*.5,0,.26,"paint");a.build(n),this.fill=So(o*.95,1.15),this.fill.rotation.x=-Math.PI/2+.42,this.fill.position.set(0,0,-.45),n.add(this.fill),this.tool=new ks(n,{prof:h,hw:o/2,mn:[-.72,.69],cap:2.1*L.set.tempo}),this.lds=[this.tool.load],this.cyls=[new Ai(i,[-.5,1.15,-.85],s,[-.5,.02,-1.5],.075,1.05),new Ai(i,[.5,1.15,-.85],s,[.5,.02,-1.5],.075,1.05),new Ai(i,[0,2,-1],n,[0,.5,.26],.07,1.1)]}help(){return[["W / S","gaz / hamulec i wstecz"],["A / D","skr\u0119t przegubem"],["\u2191 / \u2193","rami\u0119: w d\xF3\u0142 / w g\xF3r\u0119","ry"],["\u2190 / \u2192","\u0142y\u017Cka: zamknij / wysyp","rx"],["Spacja","hamulec"]]}control(t,i){this.inp=t;let r=1/(1+(this.dig||0)*2);this.drive(i,{...t,thr:t.thr*r},{vmax:5.5,vrev:4,acc:2.2,smax:.66,srate:.8,wb:3}),this.v*=1-oe((this.dig||0)*i*3,0,.5),this.vj[0]=xt(this.vj[0],-t.ry*(t.ry>0?26:20)*Ue,6,i),this.vj[1]=xt(this.vj[1],-t.rx*55*Ue,8,i),this.dig=xt(this.dig||0,0,5,i)}pose(){this.front.rotation.y=this.st/2||0,this.back.rotation.y=-(this.st||0)/2,this.arm.rotation.x=this.a,this.buck.rotation.x=-this.a*.92+this.k}update(t){if(this.remote&&this.follow(t),this.settle(t,{f:1.5,b:1.5,w:2.04}),this.remote)this.pose(),this.root.updateMatrixWorld(!0);else{let i=this.a,r=this.k;this.a=oe(this.a+this.vj[0]*t,-44*Ue,47*Ue),this.k=oe(this.k+this.vj[1]*t,-58*Ue,48*Ue),this.pose(),this.root.updateMatrixWorld(!0);let a=this.tool,s=this.yaw+(this.st||0)/2;a.world(-Math.sin(s),-Math.cos(s));let n=a.scan(L.t,!1),o=a.load,l=this.v>.05||this.vj[1]>.05;if(n.pen>0)if(!l&&n.pen>.04)this.vj[0]<0&&(this.a=i,this.vj[0]=0,this.jack=Math.min(.03,this.jack+t*.1)),this.vj[1]<0&&(this.k=r),this.v<0&&(a.scan(L.t,!0),this.spillF(a)),this.shake=.4;else if(o.v<o.cap*1.1){let c=a.scan(L.t,!0);this.dig=oe(this.dig+c.vol*9*L.t.soil.hard,0,1.2),this.take(a),c.vol>.002&&He.emit("dig",this,a.tw,c.vol),L.strike?.(a.tw,this)}else a.scan(L.t,!0),this.dig=1,this.spillF(a);let h=o.cap*1.12*Si(-.35,.28,a.mouth.y);o.v>h&&(kt.set((Math.random()-.5)*1.6,-.3,-1.1).applyMatrix4(a.g.matrixWorld),this.pour(o,2.4*Si(.3,-.6,a.mouth.y)+.3,t,kt,.55))}this.heap(this.fill,this.tool,-.3,.2),this.root.updateMatrixWorld(!0);for(let i of this.cyls)i.upd();this.engine(t,Math.abs(this.v)*.08+(this.dig||0)*.8+Math.abs(this.vj[0])*.8+(this.inp?Math.abs(this.inp.thr)*.35:0)),this.inp&&this.sticks([0,0],[this.inp.rx,this.inp.ry],t),this.jack=xt(this.jack,0,4,t)}take(t){for(let i=2;i<7;i++)if(t.out[i]>0){let r=t.out[i]-t.load.add(t.out[i],i);r>1e-5&&this.front_(t,r,i)}}spillF(t){for(let i=2;i<7;i++)t.out[i]>0&&this.front_(t,t.out[i],i)}front_(t,i,r){pi.set((Math.random()-.5)*2.2,0,-1.75).applyMatrix4(t.g.matrixWorld),L.t.deposit(pi.x,pi.z,i,r,.5)}info(){let t=this.tool;return[["Pr\u0119dko\u015B\u0107",Math.abs(this.v*3.6).toFixed(0)+" km/h"],["Kraw\u0119d\u017A",t.tw.y.toFixed(2)+" m"],["\u0141adunek",t.load.v.toFixed(1)+" m\xB3"],["Masa",(t.load.v*1.7).toFixed(1)+" t"]]}},Hh=class extends ur{constructor(t){super("spycharka",t),this.model="Spycharka SG-140",this.mass="14 t",this.keys.push("bh","bt"),this.bh=.35,this.bt=0,this.vj=[0,0],this.P={gauge:1.95,shoe:.56,len:3.3,h:.98},this.rad=1.9,this.R=3,this.assist=!1,this.trk=new Os(this.root,this.P);let i=new Ae;i.box(it,1.5,.6,2.9,0,.8,.1),i.prof(yt,[[-1.75,.8],[-1.8,1.42],[-1.66,1.6],[-.25,1.78],[-.25,.8]],1,0,"paint",.05);for(let o=0;o<8;o++)i.box("#26282b",.8,.035,.02,0,.86+o*.072,-1.82,"matte",0);for(let o of[-1,1])for(let l=0;l<5;l++)i.box("#26282b",.012,.04,.9,o*.505,1+l*.1,-1,"matte",0);i.box(yt,1.9,.35,1,0,1.2,.95,"paint",.05),i.prof(yt,[[1.3,.9],[1.75,.9],[1.75,1.55],[1.5,1.95],[1.3,1.95]],1.7,0,"paint",.05),i.cyl("#3d3f42",.05,.6,.3,1.95,-.7,"y","metal"),i.cyl("#3d3f42",.09,.2,-.3,1.75,-.6,"y","paint");for(let o of[-1,0,1])i.box("#4b4e52",.1,.9,.16,o*.55,.75,2.15,"metal");i.box(it,1.5,.2,.22,0,1.1,2.1),i.box("#111",.02,.12,.9,.505,1.56,-.95,"clean",0),i.build(this.root),this.cab=Br(this.root,{x:0,y:1.5,z:.55,w:1.3,l:1.5,h:1.6});let r=this.bl=new Ce;this.root.add(r);let a=this.bw=3.2,s=new Ae,n=[[-.12,0],[.05,.22],[.1,.5],[.05,.8],[-.1,1.05]];for(let o=0;o<4;o++){let l=n[o],h=n[o+1],c=Math.hypot(h[0]-l[0],h[1]-l[1]);s.box(o?yt:"#85888c",a,c+.02,.05,0,(l[1]+h[1])/2,(l[0]+h[0])/2,o?"paint":"metal",0,[Math.atan2(h[0]-l[0],h[1]-l[1]),0,0])}for(let o of[-1,1])s.box(yt,.06,1.05,.32,o*(a/2-.03),.52,.06),s.box(it,.12,.16,2.4,o*1.36,.42,1.3),s.box(yt,.1,.7,.1,o*.5,.6,.18);s.box(it,2.6,.14,.14,0,.35,.2),s.build(r),this.cyls=[new Ai(this.root,[-.42,1.3,-1.8],r,[-.42,.6,.2],.055,.75),new Ai(this.root,[.42,1.3,-1.8],r,[.42,.6,.2],.055,.75)],this.eOff=2.28}help(){return[["W / S","jazda prz\xF3d / ty\u0142"],["A / D","skr\u0119t g\u0105sienicami"],["\u2191 / \u2193","lemiesz: w d\xF3\u0142 / w g\xF3r\u0119","ry"],["\u2190 / \u2192","przechy\u0142 lemiesza","rx"],["X","asystent niwelacji 2D"]]}act(t){t==="mode"&&(this.assist=!this.assist,L.toast(this.assist?"Niwelacja 2D w\u0142\u0105czona: lemiesz trzyma rz\u0119dn\u0105 projektu":"Niwelacja 2D wy\u0142\u0105czona"))}control(t,i){this.inp=t;let r=oe(t.thr+0,-1,1),a=t.tl||t.tr?t.tl:oe(r+t.steer*.8,-1,1),s=t.tl||t.tr?t.tr:oe(r-t.steer*.8,-1,1),n=1/(1+(this.dig||0)*1.6);this.tracks(i,{tl:a*n,tr:s*n},2.3,this.P.gauge),this.vj[0]=xt(this.vj[0],-t.ry*.5,7,i),this.vj[1]=xt(this.vj[1],-t.rx*12*Ue,7,i),this.dig=xt(this.dig||0,0,4,i)}update(t){this.remote&&this.follow(t),this.settle(t,{track:1,L:2.7,g:this.P.gauge}),this.remote||(this.bh=oe(this.bh+this.vj[0]*t,-.45,1.05),this.bt=oe(this.bt+this.vj[1]*t,-8*Ue,8*Ue)),!this.vj[0]&&this.bh<.02&&Math.abs(this.v)<.02&&this.bh<-.3&&(this.bh=-.3),this.bl.position.set(0,this.bh,-this.eOff),this.bl.rotation.z=this.bt,this.root.updateMatrixWorld(!0),!this.remote&&(Math.abs(this.v)>.02||Math.abs(this.w)>.02||this.vj[0]<-.02)&&this.push(t);for(let r of this.cyls)r.upd();let i=Math.abs(this.tl||0)+Math.abs(this.tr||0);this.engine(t,i*.13+(this.dig||0)*.8+Math.abs(this.vj[0])*.5),this.inp&&this.sticks([this.inp.steer,this.inp.thr],[this.inp.rx,this.inp.ry],t)}push(t){let i=L.t,r=this.bl,a=this.bw/2;ke.set(0,0,-.12).applyMatrix4(r.matrixWorld),kt.set(1,0,0).transformDirection(r.matrixWorld);let s=this.fwd(pi),n=s.x,o=s.z,l=-o,h=n,c=ke.x,d=ke.z,u=kt.y,p=this.v>=0,f=0,y=new Float32Array(8),g=new Float32Array(16),m=this.assist?L.limit:null,x=.42;if(i.cellsIn(c+n*.1,d+o*.1,this.yaw,a,.34,(_,M)=>{let S=ke.y+M*u;if(m){let v=m.get(_);v!==void 0&&(S=Math.max(S,v))}if(S<i.top(_)-.45&&(S=i.top(_)-.45),i.top(_)<=S)return;!p&&i.top(_)-S>.06&&(S=i.top(_)-.02);let w=i.cut(_,S,y);f+=w,g[oe((M/a+1)*8|0,0,15)]+=w}),f>0){let _=2,M=0;for(let w=2;w<7;w++)y[w]>M&&(M=y[w],_=w);let S=p?.72:-.3;for(let w=0;w<16;w++)if(g[w]>0){let v=(w+.5)/8*a-a,b=v*1.02;i.deposit(c+l*b+n*S,d+h*b+o*S,g[w],_,.36)}this.dig=oe(this.dig+f*1.7,0,1.3),f>.01&&He.emit("dig",this,ke,f*.4),L.strike?.(ke,this)}p&&this.bh<.15&&i.cellsIn(c-n*.5,d-o*.5,this.yaw,a,.2,_=>{i.L[_]>0&&i.L[_]<.05&&(i.H[_]+=i.L[_],i.L[_]=0,i.touch(_))})}info(){ke.set(0,0,-.12).applyMatrix4(this.bl.matrixWorld);let t=L.goalAt?.(ke.x,ke.z);return[["Ostrze",ke.y.toFixed(2)+" m"],["Projekt",t===void 0?"\u2014":t.toFixed(2)+" m"],["Odchy\u0142ka",t===void 0?"\u2014":((ke.y-t)*100).toFixed(0)+" cm"],["Pr\u0119dko\u015B\u0107",Math.abs(this.v*3.6).toFixed(1)+" km/h"]]}};function Fp(e,t,i){let r=new Ae,a=-t/2;for(let s of[-1,1])r.box(it,.1,.26,t-1,s*.42,.95,.3,"paint",0);r.box(it,2.3,.3,.3,0,.55,a-.02,"paint",.06),r.box(i,2.42,.5,1.9,0,1,a+.95,"paint",.06),r.box(Fh,2.3,.1,.04,0,.85,a-.02,"clean",0);for(let s of[-1,1])r.box("#fff6da",.34,.16,.05,s*.92,.86,a-.03,"lamp",.02),r.box("#e07a10",.1,.16,.05,s*1.14,.86,a-.02,"lamp",0),r.box("#c21f1f",.3,.12,.04,s*.95,.85,t/2-.1,"lamp",0),r.box(Fi,.06,.5,.24,s*1.42,2,a+.1,"matte",.03),r.cyl(Fi,.02,.3,s*1.3,2.2,a+.1,"x","matte",6),r.box(it,.5,.5,.9,s*.98,.75,-.35*0+a+2.75,"paint",.06);r.build(e.root),e.cab=Br(e.root,{x:0,y:1.22,z:a+.95,w:2.4,l:1.86,h:1.5,wheel:!0,seatX:-.58,seatZ:.1,color:i,frame:i,pedals:!0,low:.72}),e.wheels=[],e.steerG=[]}function Qa(e,t,i,r){for(let a of[-1,1]){let s=new Ce;s.position.set(a*(r?.92:1.02),.52,t),e.root.add(s);let n=Fs(.52,r?.58:.32,"#c9ccce",!1);s.add(n),e.wheels.push({r:n,rad:.52}),i&&e.steerG.push(s)}}var Vh=class extends ur{constructor(t){super("wywrotka",t),this.model="Wywrotka W-6x4",this.mass="26 t DMC",this.keys.push("st","bd"),this.bd=0,this.rad=1.6,this.R=5,this.vb=0,this.load=new Za(12),this.lds=[this.load],t.load&&(this.load.v=t.load[0],this.load.t=t.load[1]),this.supply=t.supply,Fp(this,8.2,"#d65a12"),Qa(this,-3,1),Qa(this,1.6,0,1),Qa(this,2.95,0,1);let i=this.bed=new Ce;i.position.set(0,1.18,3.75),this.root.add(i);let r=new Ae,a="#8f9498",s=2.46,n=5.5,o=1.35;r.box(a,s,.08,n,0,.1,-n/2,"paint");for(let c of[-1,1]){r.box(a,.07,o,n,c*(s/2-.03),.1+o/2,-n/2,"paint",.015);for(let d=0;d<6;d++)r.box(a,.1,o,.09,c*(s/2+.02),.1+o/2,-.35-d*.96,"paint");r.box(a,.13,.1,n,c*(s/2),.1+o,-n/2,"paint")}r.box(a,s,o+.3,.08,0,.25+o/2,-n,"paint"),r.box(a,s,.08,1,0,.4+o,-n-.45,"paint"),r.build(i);let l=this.gate=new Ce;l.position.set(0,.1+o,0),i.add(l);let h=new Ae;h.box(a,s-.12,o,.07,0,-o/2,0,"paint");for(let c of[-.8,0,.8])h.box(a,.08,o,.1,c,-o/2,.04,"paint");h.build(l),this.fill=So(s-.16,n-.16,14),this.fill.rotation.x=-Math.PI/2,this.fill.position.set(0,.2,-n/2),i.add(this.fill),this.cyls=[new Ai(this.root,[0,1,-1.7],i,[0,.1,-5.2],.09,.5)],this.cyls[0].rod.scale.z=5,this.wl=[s,n,o]}help(){return[["W / S","gaz / hamulec i wstecz"],["A / D","kierownica"],["\u2193 / \u2191","skrzynia: podnie\u015B / opu\u015B\u0107","ry"],["X",this.supply?"wy\u015Blij kierowc\u0119 po materia\u0142":"wy\u015Blij kierowc\u0119 na sk\u0142adowisko"],["Spacja","hamulec"]]}act(t){t==="mode"&&this.send()}send(){if(!(this.auto||this.remote)){if(!this.supply&&this.load.v<.3)return L.toast("Skrzynia jest pusta. Najpierw za\u0142aduj urobek.");if(this.supply&&this.load.v>1)return L.toast("Najpierw roz\u0142aduj obecny materia\u0142.");this.auto={s:0,out:this.load.v,t:this.load.t},L.exitIf(this),L.toast("Kierowca rusza. Wr\xF3ci za chwil\u0119 na miejsce postoju.")}}auton(t){let i=this.auto,r=34;this.free=!0;let a=(s,n,o)=>{let l=this.fwd(),h=s-this.x,c=n-this.z,d=Math.hypot(h,c),u=St(Math.atan2(-h,-c)-this.yaw);this.st=Ni(this.st||0,oe(u*1.6,-.6,.6),t*1.2),this.v=Ni(this.v,Math.min(o,Math.max(.8,d*.5))*(Math.abs(u)>1.2?.4:1),1.6*t),this.yaw=St(this.yaw+this.v*Math.tan(this.st)/5.3*t),this.x+=l.x*this.v*t,this.z+=l.z*this.v*t;for(let p of this.wheels)p.r.rotation.x-=this.v*t/p.rad;return d};if(this.bd=Ni(this.bd,0,t*.3),i.s===0&&(this.x<28&&Math.abs(this.z-r)>3?a(Math.min(28,this.x+9),r,3.5)<3&&(i.s=1):i.s=1),i.s===1&&(a(this.x+10,r,7),this.x>72&&(i.s=2,i.w=7,this.supply||L.hauled?.(this.load.v,this.load.t),this.load.v=0,this.supply&&(this.load.v=this.supply[0],this.load.t=this.supply[1]))),i.s===2&&(this.root.visible=!1,i.w-=t,i.w<=0&&(this.x=-72,this.z=r,this.yaw=-Math.PI/2,this.v=6,this.init=0,this.root.visible=!0,i.s=3)),i.s===3){let s=this.home[0];a(this.x+8,r,oe((s-this.x)*.5,.7,6)),this.x>s-.5&&(this.v=0,this.auto=null,this.free=!1,this.st=0,L.toast(this.supply?"Wywrotka wr\xF3ci\u0142a z materia\u0142em.":"Wywrotka wr\xF3ci\u0142a pusta."))}}control(t,i){this.inp=t,!this.auto&&(this.drive(i,t,{vmax:7,vrev:3,acc:1.3/(1+this.load.v*.05),smax:.62,srate:.9,wb:5.3}),this.vb=xt(this.vb,-t.ry*9*Ue,5,i))}contains(t){return ke.copy(t),this.bed.worldToLocal(ke),Math.abs(ke.x)<this.wl[0]/2&&ke.z<.1&&ke.z>-this.wl[1]&&ke.y>0}update(t){this.remote?this.follow(t):this.auto&&this.auton(t),this.settle(t,{f:3,b:2.3,w:2}),!this.remote&&!this.auto&&(this.bd=oe(this.bd+(this.vb||0)*t,0,52*Ue)),this.bed.rotation.x=this.bd,this.gate.rotation.x=-this.bd*1-(this.bd>.3&&this.load.v>.1?.35:0);for(let i of this.steerG)i.rotation.y=this.st||0;this.root.updateMatrixWorld(!0);for(let i of this.cyls)i.upd();if(this.cyls[0].rod.visible=this.cyls[0].bar.visible=this.bd>.02,!this.remote&&this.bd>24*Ue&&this.load.v>0){let i=this.wl[1];kt.set((Math.random()-.5)*1.7,.2,.35).applyMatrix4(this.bed.matrixWorld),this.pour(this.load,(this.bd/Ue-22)*.075,t,kt,.75)}this.heap(this.fill,this.load,.1,1.12),this.engine(t,(this.inp?Math.abs(this.inp.thr)*.6:0)+(this.auto?.4:0)+Math.abs(this.vb||0)*2.5),this.inp&&this.sticks([0,0],[0,this.inp.ry],t)}info(){return[["Pr\u0119dko\u015B\u0107",Math.abs(this.v*3.6).toFixed(0)+" km/h"],["\u0141adunek",this.load.v.toFixed(1)+" m\xB3"],["Masa \u0142ad.",(this.load.v*1.7).toFixed(1)+" t"],["Skrzynia",(this.bd/Ue).toFixed(0)+"\xB0"]]}},Wh=class extends ur{constructor(t){super("pompa",t),this.model="Pompobetonow\xF3z PB-24",this.mass="32 t DMC",this.keys.push("st","og","sl","j1","j2","j3","fl"),this.ang.sl=1,Object.assign(this,{og:0,sl:Math.PI,j1:3*Ue,j2:-176*Ue,j3:176*Ue,fl:0,dep:!1,pump:!1}),this.vj=[0,0,0,0],this.rad=1.7,this.R=5,this.load=new Za(9),this.load.v=9,this.load.t=Ve.CONC,this.lds=[this.load],Fp(this,9.4,"#e9ebec"),Qa(this,-3.6,1),Qa(this,1.9,0,1),Qa(this,3.25,0,1);let i=new Ae;i.box(it,2.2,.3,1.2,0,1.25,-2),i.cyl(Lp,.42,1.1,0,1.9,-2.05,"y","paint",20),i.box("#d65a12",2.3,.5,.9,0,1.4,-1),i.prof(it,[[3.6,1.1],[4.6,1.1],[4.75,1.9],[3.9,1.7]],1.3,0,"paint",.03);for(let o of[-1,1])i.cyl("#5a5d60",.06,5,o*1.1,1.25,1.2,"z","metal",8);i.build(this.root),this.drum=new Ce,this.drum.position.set(0,2.05,1.5),this.drum.rotation.x=.16,this.root.add(this.drum);let r=this.dr=new Ce;this.drum.add(r),i=new Ae;let a=[[.05,-2.3],[.7,-2.2],[1.12,-1.1],[1.14,.3],[.75,1.9],[.45,2.2],[.4,2.2]].map(o=>new ae(o[0],o[1]));i.add(new Is(a,28),"#e9ebec","paint",[0,0,0],[Math.PI/2,0,0]);for(let o=0;o<26;o++){let l=-1+o*.1,h=o*.42,c=l<.3?1.13:1.14-(l-.3)*.24;i.box("#d65a12",.34,.02,.12,Math.cos(h)*c,Math.sin(h)*c,l,"paint",0,[0,0,h+Math.PI/2])}i.build(r),this.legs=[];for(let[o,l]of[[-1,-1.4],[1,-1.4],[-1,3.9],[1,3.9]]){let h=new Ce;h.position.set(o*.9,.95,l),this.root.add(h),i=new Ae,i.box("#d65a12",1.9,.2,.22,o*.3,0,0),i.build(h);let c=new Ce;c.position.set(o*1.15,0,0),h.add(c),i=new Ae,i.cyl("#c9ccd0",.06,.9,0,-.4,0,"y","metal"),i.cyl("#d65a12",.09,.5,0,.1,0,"y","paint"),i.cyl(it,.2,.05,0,-.86,0,"y","metal"),i.build(c),this.legs.push([h,c,o])}let s=this.tur=new Ce;s.position.set(0,2.45,-2.05),this.root.add(s),i=new Ae,i.box("#d65a12",.7,.7,.7,0,.25,0),i.build(s);let n=(o,l,h,c,d,u,p)=>{let f=new Ce;f.position.set(l,h,c),o.add(f);let y=new Ae;return y.prof(p,[[.12,-u*.5],[.12,u*.5],[-d*.5,u*.42],[-d,u*.3],[-d-.1,0],[-d,-u*.3]],.26,0,"paint",.02),y.cyl("#4a4d50",.09,.5,0,0,0,"x","metal"),y.cyl("#7c8084",.062,d,.2,u*.1,-d/2,"z","metal",8),y.build(f),f};this.L=[8,7.6,7],this.a1=n(s,0,.55,0,8,.46,"#d65a12"),this.a2=n(this.a1,.34,0,-8,7.6,.36,"#d65a12"),this.a3=n(this.a2,-.34,0,-7.6,7,.28,"#d65a12"),this.hose=new Ce,L.scene.add(this.hose),i=new Ae,i.cyl("#1d1e20",.075,2.6,0,-1.3,0,"y","matte",10),i.build(this.hose)}help(){return this.dep?[["A / D","obr\xF3t wysi\u0119gnika","lx"],["W / S","1. rami\u0119: w d\xF3\u0142 / w g\xF3r\u0119","ly"],["\u2191 / \u2193","2. rami\u0119","ry"],["\u2190 / \u2192","3. rami\u0119","rx"],["F",this.pump?"zatrzymaj pomp\u0119":"w\u0142\u0105cz pomp\u0119"],["X","z\u0142\xF3\u017C wysi\u0119gnik i podpory"]]:[["W / S","gaz / wstecz"],["A / D","kierownica"],["X","roz\u0142\xF3\u017C podpory i wysi\u0119gnik"]]}act(t){if(t==="mode"){if(Math.abs(this.v)>.1)return;this.dep=!this.dep,this.pump=!1,this.fold=this.dep?"open":"close",L.toast(this.dep?"Podpory w d\xF3\u0142, wysi\u0119gnik si\u0119 rozk\u0142ada":"Wysi\u0119gnik sk\u0142ada si\u0119 do transportu"),L.helpDirty=1}t==="hook"&&this.dep&&(this.pump=!this.pump,L.helpDirty=1)}control(t,i){if(this.inp=t,!this.dep&&!this.fold&&this.og<.05?this.drive(i,t,{vmax:6,vrev:2.5,acc:1.1,smax:.6,srate:.9,wb:6}):this.v=Ni(this.v,0,4*i),this.dep&&!this.fold){let r=[-t.lx*13*Ue,-t.ly*7*Ue,-t.ry*11*Ue,t.rx*-13*Ue];for(let a=0;a<4;a++)this.vj[a]=xt(this.vj[a],r[a],3,i)}else this.vj.fill(0)}outlet(t){return t.set(0,0,-7).applyMatrix4(this.a3.matrixWorld)}update(t){if(this.remote&&this.follow(t),this.settle(t,{f:3.6,b:2.6,w:2}),!this.remote){if(this.og=Ni(this.og,this.dep||this.fold==="close"&&this.j1>6*Ue?1:0,t*.5),this.fold){let i=this.fold==="open",[r,a,s]=i?[58,-62,-58]:[3,-176,176];if(!i||this.og>.95){let n=0,o=(l,h,c)=>{this[l]=Ni(this[l],h*Ue,c*Ue*t),n+=Math.abs(this[l]-h*Ue)};i?(o("j1",r,16),this.j1>30*Ue?(o("j2",a,26),o("j3",s,50)):n=1):Math.abs(St(this.sl-Math.PI))>.02?(this.sl=St(this.sl+oe(St(Math.PI-this.sl),-t*.4,t*.4)),n=1):(o("j2",a,26),o("j3",s,50),this.j2<-165*Ue?o("j1",r,16):n=1),n<.02&&(this.fold=null)}}else this.sl=St(this.sl+this.vj[0]*t),this.j1=oe(this.j1+this.vj[1]*t,0,86*Ue),this.j2=oe(this.j2+this.vj[2]*t,-178*Ue,5*Ue),this.j3=oe(this.j3+this.vj[3]*t,-178*Ue,178*Ue);this.fl=xt(this.fl,this.pump&&this.load.v>0?1:0,3,t),(!this.pump&&this.load.v<8.9&&!this.dep||this.load.v<=0)&&(this.rf=(this.rf||0)+t,this.load.v<=0&&this.pump&&(this.pump=!1,L.toast("B\u0119ben pusty. Kolejna gruszka podjedzie za 6 sekund."),this.rf=0),this.rf>6&&(this.load.v=9,this.rf=0,L.toast("Beton uzupe\u0142niony: 9 m\xB3 C25/30")))}for(let i of this.steerG)i.rotation.y=this.st||0;if(this.tur.rotation.y=this.sl,this.a1.rotation.x=this.j1,this.a2.rotation.x=this.j2,this.a3.rotation.x=this.j3,this.legs.forEach(([i,r,a])=>{i.position.x=a*It(.35,1.5,this.og),r.position.y=It(.55,0,this.og)}),this.dr.rotation.z+=t*(.25+this.fl*.9)*this.on,this.root.updateMatrixWorld(!0),this.outlet(kt),this.hv||=Se(),this.hp||=kt.clone(),this.hv.addScaledVector(ke.subVectors(kt,this.hp),40*t).multiplyScalar(1-3*t),this.hp.addScaledVector(this.hv,t),this.hp.distanceTo(kt)>.8&&this.hp.copy(kt),this.hose.position.copy(kt),this.hose.rotation.set(oe((kt.z-this.hp.z)*.5,-.4,.4),0,oe((this.hp.x-kt.x)*.5,-.4,.4)),this.hose.visible=this.og>.5&&this.j1>.3,this.mouthY=kt.y-2.6,!this.remote&&this.fl>.2){pi.set(0,-2.6,0).applyEuler(this.hose.rotation).add(kt);let i=this.load.take(.17*this.fl*t);i&&L.drop(pi,i,Ve.CONC,.3,this)}this.engine(t,(this.inp?Math.abs(this.inp.thr)*.4:0)+this.fl*.7+Math.max(...this.vj.map(Math.abs))*2),this.inp&&this.sticks([0,0],[this.inp.rx,this.inp.ry],t)}dispose(){super.dispose(),this.hose.removeFromParent()}info(){return this.outlet(ke),this.dep?[["Beton",this.load.v.toFixed(1)+" m\xB3"],["Pompa",this.pump?"pracuje":"stop"],["Wylot w\u0119\u017Ca",this.mouthY.toFixed(1)+" m"],["Zasi\u0119g",Math.hypot(ke.x-this.x,ke.z-this.z).toFixed(1)+" m"]]:[["Pr\u0119dko\u015B\u0107",Math.abs(this.v*3.6).toFixed(0)+" km/h"],["Beton",this.load.v.toFixed(1)+" m\xB3"],["Podpory",this.og>.5?"w dole":"z\u0142o\u017Cone"]]}},jh=class extends ur{constructor(t){super("walec",t),this.model="Walec WG-130",this.mass="13 t",this.keys.push("st","vib"),this.vib=1,this.rad=1.8,this.R=3;let i=this.front=new Ce,r=this.back=new Ce;this.root.add(i,r);let a=new Ae,s=this.dw=2.1;for(let n of[-1,1])a.box(yt,.14,.34,1.9,n*(s/2+.14),.78,-1.55);a.box(yt,s+.4,.34,.2,0,.8,-2.46),a.box(yt,s+.4,.4,.3,0,.8,-.62),a.box(it,.6,.4,.7,0,.7,-.3),a.build(i),this.drum=new Ce,this.drum.position.set(0,.75,-1.55),i.add(this.drum),a=new Ae,a.cyl("#9a9da0",.75,s,0,0,0,"x","metal",40);for(let n of[-1,1])for(let o=0;o<6;o++){let l=o*1.047;a.cyl("#3a3c3f",.08,.03,n*(s/2+.01),Math.cos(l)*.4,Math.sin(l)*.4,"x","metal",10)}a.build(this.drum),a=new Ae,a.box(it,1.5,.5,2.4,0,.95,1.5),a.prof(yt,[[1.3,1.15],[2.95,1],[3.02,1.5],[2.8,1.8],[1.3,1.98]],1.6,0,"paint",.06);for(let n=0;n<6;n++)a.box("#26282b",1.1,.035,.02,0,1.15+n*.09,3,"matte",0);a.box(yt,1.7,.2,1.3,0,1.25,.5),a.cyl("#3d3f42",.05,.4,.5,2.05,1.9,"y","metal"),a.build(r),this.cab=Br(r,{x:0,y:1.35,z:.55,w:1.45,l:1.5,h:1.58,wheel:!0}),this.wheels=[];for(let n of[-1,1]){let o=new Ce;o.position.set(n*.82,.74,1.65),r.add(o);let l=Fs(.74,.52,"#e8d9b0");o.add(l),this.wheels.push({r:l,rad:.74})}}help(){return[["W / S","jazda prz\xF3d / ty\u0142"],["A / D","skr\u0119t przegubem"],["X",this.vib?"wy\u0142\u0105cz wibracj\u0119":"w\u0142\u0105cz wibracj\u0119"]]}act(t){t==="mode"&&(this.vib=this.vib?0:1,L.toast("Wibracja "+(this.vib?"w\u0142\u0105czona":"wy\u0142\u0105czona")),L.helpDirty=1)}control(t,i){this.inp=t,this.drive(i,t,{vmax:2.6,vrev:2.6,acc:1.4,smax:.6,srate:.7,wb:3.1})}update(t){this.remote&&this.follow(t),this.settle(t,{f:1.55,b:1.65,w:1.7});let i=this.st||0;if(this.front.rotation.y=i/2,this.back.rotation.y=-i/2,this.drum.rotation.x-=this.v*t/.75,this.vib&&Math.abs(this.v)>.1&&this.on>.5&&(this.root.position.y+=Math.random()*.006),this.root.updateMatrixWorld(!0),!this.remote&&Math.abs(this.v)>.1){ke.setFromMatrixPosition(this.drum.matrixWorld);let r=t*(this.vib?1.75:.5);L.t.cellsIn(ke.x,ke.z,this.yaw+i/2,this.dw/2,.3,a=>L.t.compact(a,r))}this.engine(t,Math.abs(this.v)*.15+(this.vib&&Math.abs(this.v)>.1?.55:0)),this.inp&&this.sticks([0,0],[0,this.inp.thr],t)}info(){ke.setFromMatrixPosition(this.drum.matrixWorld);let t=L.t.C[L.t.idx(ke.x,ke.z)];return[["Pr\u0119dko\u015B\u0107",Math.abs(this.v*3.6).toFixed(1)+" km/h"],["Wibracja",this.vib?"30 Hz":"wy\u0142."],["Zag\u0119szczenie","Is "+(.85+t*.15).toFixed(2)],["Cel","Is \u2265 0.97"]]}},Xh=class extends ur{constructor(t){super("tele",t),this.model="Teleskopowa \u0141T-1442",this.mass="10 t",this.keys.push("st","a","ex","ti"),this.a=0,this.ex=0,this.ti=0,this.vj=[0,0,0],this.rad=1.8,this.R=5;let i=new Ae;i.box(it,1.1,.5,5,0,.85,0,"paint",.05),i.box(yt,.8,.85,2.3,.82,1.15,.1,"paint",.06);for(let n=0;n<6;n++)i.box("#26282b",.015,.04,1.4,1.225,1+n*.09,.1,"matte",0);i.box(it,2.2,.4,.3,0,.85,2.55,"paint",.06),i.box(yt,.5,.9,.7,.1,1.3,1.95,"paint");for(let n of[-1,1])i.box(yt,.5,.05,1.1,n*.95,1.22,-1.75,"paint",.015),i.box(yt,.5,.05,1.1,n*.95,1.22,1.75,"paint",.015),i.box("#fff6da",.16,.12,.04,n*.8,1,-2.52,"lamp",0),i.box("#c21f1f",.2,.1,.03,n*.8,.95,2.71,"lamp",0);i.build(this.root),this.cab=Br(this.root,{x:-.72,y:.95,z:.1,w:.98,l:1.65,h:1.62,wheel:!0,seatZ:.25}),this.wheels=[],this.sg=[];for(let n of[-1.6,1.6])for(let o of[-1,1]){let l=new Ce;l.position.set(o*.98,.6,n),this.root.add(l);let h=Fs(.6,.42,"#d8d9da");l.add(h),this.wheels.push({r:h,rad:.6}),this.sg.push([l,n<0?1:-1])}let r=this.boom=new Ce;r.position.set(.18,1.78,2.1),this.root.add(r),i=new Ae,i.box(yt,.36,.42,4.5,0,0,-2.1,"paint",.02),i.cyl("#4a4d50",.09,.55,0,0,0,"x","metal"),i.build(r),this.in1=new Ce,r.add(this.in1),i=new Ae,i.box("#d8d9da",.29,.34,4.4,0,0,-2.25,"paint",.015),i.build(this.in1),this.in2=new Ce,r.add(this.in2),i=new Ae,i.box("#c5c7c8",.23,.27,4.4,0,0,-2.4,"paint",.015),i.box(yt,.2,.5,.24,0,-.18,-4.62,"paint"),i.build(this.in2);let a=this.car=new Ce;this.in2.add(a),a.position.set(0,-.3,-4.75),i=new Ae;let s=-.82;i.box(it,1.2,.1,.08,0,s+.55,-.1),i.box(it,1.2,.1,.08,0,s+.12,-.1);for(let n of[-.55,0,.55])i.box(it,.06,.9,.06,n,s+.6,-.08);i.box(it,.26,.5,.2,0,s+.5,.02);for(let n of[-1,1])i.box("#3b3d40",.12,.62,.05,n*.3,s+.3,-.17,"metal"),i.box("#3b3d40",.12,.045,1.2,n*.3,s,-.75,"metal",.008);i.build(a),this.fk=Se(0,s+.023,-.75),this.cyls=[new Ai(this.root,[.18,1,.6],r,[0,-.2,-2.4],.08,1.1)],this.item=null}help(){return[["W / S","gaz / hamulec i wstecz"],["A / D","skr\u0119t czterema ko\u0142ami"],["\u2191 / \u2193","wysi\u0119gnik: w d\xF3\u0142 / w g\xF3r\u0119","ry"],["\u2190 / \u2192","teleskop: wsu\u0144 / wysu\u0144","rx"],["Q / Z","pochylenie wide\u0142"],["","Wjed\u017A wid\u0142ami w palet\u0119 i unie\u015B; opu\u015B\u0107, aby odstawi\u0107"]]}control(t,i){this.inp=t,this.drive(i,t,{vmax:this.a>.4?2:5,vrev:3,acc:1.7,smax:.55,srate:1,wb:3.2,k:2});let r=this.item?.7:1;this.vj[0]=xt(this.vj[0],-t.ry*15*Ue*r,5,i),this.vj[1]=xt(this.vj[1],t.rx*.9*r,5,i),this.vj[2]=xt(this.vj[2],t.aux*16*Ue,6,i)}pose(){this.boom.rotation.x=this.a,this.in1.position.z=-this.ex*.5,this.in2.position.z=-this.ex,this.car.rotation.x=-this.a+this.ti;for(let[t,i]of this.sg)t.rotation.y=(this.st||0)*i}update(t){if(this.remote&&this.follow(t),this.settle(t,{f:1.6,b:1.6,w:1.96}),this.remote)this.pose(),this.root.updateMatrixWorld(!0);else{let i=this.a,r=this.ex;this.a=oe(this.a+this.vj[0]*t,-9*Ue,66*Ue),this.ex=oe(this.ex+this.vj[1]*t,0,5.2),this.ti=oe(this.ti+this.vj[2]*t,-14*Ue,18*Ue),this.pose(),this.root.updateMatrixWorld(!0),ke.copy(this.fk).applyMatrix4(this.car.matrixWorld);let a=this.item?0:Math.max(L.t.height(ke.x,ke.z),0);!this.item&&ke.y<L.t.height(ke.x,ke.z)+.02&&this.vj[0]<0&&(this.a=i,this.vj[0]=0,this.pose(),this.root.updateMatrixWorld(!0)),this.forks(t)}this.cyls[0].upd(),this.engine(t,Math.abs(this.v)*.06+(this.inp?Math.abs(this.inp.thr)*.4:0)+Math.abs(this.vj[0])*1.6+Math.abs(this.vj[1])*.4),this.inp&&this.sticks([0,0],[this.inp.rx,this.inp.ry],t)}forks(t){ke.copy(this.fk).applyMatrix4(this.car.matrixWorld);let i=(ke.y-(this.fy??ke.y))/Math.max(t,.004);this.fy=ke.y;let r=Math.cos(this.yaw),a=Math.sin(this.yaw);if(this.item){let s=this.item,[n,o,l]=this.off;s.pos.set(ke.x+n*r+o*a,ke.y-.115,ke.z-n*a+o*r),s.yaw=St(this.yaw+l),s.tilt=this.ti*.8;let h=L.support(s,s.pos.x,s.pos.z,s.yaw);s.pos.y<=h+.005&&(s.pos.y=h,(this.vj[0]<0||ke.y-.115<h-.03)&&(s.tilt=0,this.item=null,s.drop(!0),He.emit("clank",ke)))}else{this.near=null;for(let s of L.items){if(!s.def.fork||s.held||s.done)continue;let n=s.pos.x-ke.x,o=s.pos.z-ke.z,l=n*r-o*a,h=n*a+o*r;if(Math.abs(l)>.4||h>.42||h<-.75)continue;let c=Math.abs(St(s.yaw-this.yaw))%(Math.PI/2);if(c=Math.min(c,Math.PI/2-c),c>.32)continue;let d=ke.y-s.pos.y;d>-.05&&d<.3&&(this.near=s,d>.115&&i>0&&(this.item=s,s.grab(this),this.off=[l,h,St(s.yaw-this.yaw)],He.emit("clank",ke),s.slotIn&&(s.slotIn=null)))}}}info(){return ke.copy(this.fk).applyMatrix4(this.car.matrixWorld),[["Pr\u0119dko\u015B\u0107",Math.abs(this.v*3.6).toFixed(0)+" km/h"],["Wid\u0142y",(ke.y-L.t.height(ke.x,ke.z)).toFixed(2)+" m"],["Wysuw",this.ex.toFixed(1)+" m"],["\u0141adunek",this.item?(this.item.mass/1e3).toFixed(1)+" t":"brak"]]}dispose(){super.dispose()}},qh=class extends ur{constructor(t){super("zuraw",t),this.fixed=!0,this.model="\u017Buraw wie\u017Cowy \u017BW-300",this.mass="12 t",this.keys.push("sl","tr","ho"),this.ang.sl=1,this.H=t.h||22,this.J=t.j||40,this.sl=t.sl||0,this.tr=14,this.ho=9,this.vj=[0,0,0],this.rad=1.6,this.R=this.J;let i=this.H,r="#f0b400",a=(l,h,c,d,u,p)=>{let f=c/2,y=h/p,g=(_,M,S)=>d==="y"?[u[0]+_,u[1]+S,u[2]+M]:[u[0]+_,u[1]+M,u[2]+S],m=(_,M,S)=>{let w=new oi(S,S,1,4),v=ke.set(M[0]-_[0],M[1]-_[1],M[2]-_[2]),b=v.length();Gr.setFromQuaternion(Op.setFromUnitVectors(Bh,v.normalize())),l.add(w,r,"paint",[(_[0]+M[0])/2,(_[1]+M[1])/2,(_[2]+M[2])/2],[Gr.x,Gr.y,Gr.z],[1,b,1])},x=[[-f,-f],[f,-f],[f,f],[-f,f]];for(let[_,M]of x)m(g(_,M,0),g(_,M,h),c*.045);for(let _=0;_<p;_++)for(let M=0;M<4;M++){let S=x[M],w=x[(M+1)%4],v=(_+M)%2;m(g(S[0],S[1],(_+v)*y),g(w[0],w[1],(_+1-v)*y),c*.024),_%2===0&&m(g(S[0],S[1],_*y),g(w[0],w[1],_*y),c*.024)}},s=new Ae;s.box("#a3a19b",4.4,.5,4.4,0,.2,0,"conc");for(let[l,h]of[[-1.5,0],[1.5,0],[0,-1.5],[0,1.5]])s.box("#b0aea8",l?.8:2.4,.9,l?2.4:.8,l,.9,h,"conc");a(s,i,1.5,"y",[0,.4,0],Math.round(i/1.5));for(let l=0;l<i/.35;l++)s.cyl("#c9ccd0",.012,.4,0,.7+l*.35,.6,"x","metal",4);s.build(this.root);let n=this.top=new Ce;n.position.y=i+.4,this.root.add(n),s=new Ae,s.cyl(it,1,.5,0,.2,0,"y","paint",20),s.box(r,1.5,.5,1.5,0,.65,0),a(s,4.6,.9,"y",[0,.9,0],4),a(s,-this.J,1.05,"z",[0,1.45,-.6],Math.round(this.J/1.3)),a(s,11,1.05,"z",[0,1.45,.6],8);for(let l=0;l<4;l++)s.box("#a3a19b",1.5,2.2,.7,0,.9,9+l*.75,"conc");s.box(it,1.1,.9,1.6,0,2.4,6.5);for(let[l,h]of[[-this.J*.62,1.95],[-this.J*.3,1.95],[10.5,1.95]]){let c=[0,5.4,0],d=ke.set(0,h-5.4,l),u=d.length();Gr.setFromQuaternion(Op.setFromUnitVectors(Bh,d.normalize())),s.add(new oi(.03,.03,1,5),"#77797c","metal",[0,(5.4+h)/2,l/2],[Gr.x,Gr.y,Gr.z],[1,u,1])}s.build(n),this.cab=Br(n,{x:-1.35,y:.1,z:-.7,w:1.15,l:1.7,h:1.7,color:Fh,frame:"#d9dbdc"}),this.trol=new Ce,n.add(this.trol),s=new Ae,s.box("#c8371f",1.3,.16,1.3,0,.8,0);for(let l of[-1,1])for(let h of[-.5,.5])s.cyl(it,.13,.1,l*.6,.92,h,"x","metal",10);s.build(this.trol),this.hk=new Ce,L.scene.add(this.hk),s=new Ae,s.box("#f0b400",.34,.5,.3,0,.3,0),s.cyl(it,.2,.12,0,.4,0,"x","metal",16),s.add(new qi(.12,.035,8,14,4.4),"#c8371f","metal",[0,-.1,0],[0,0,2.5]),s.box("#111",.345,.08,.01,0,.36,.151,"clean",0),s.build(this.hk);let o=new oi(.014,.014,1,5);o.translate(0,-.5,0),this.ropes=[-1,1].map(()=>{let l=new pt(o,new $t({color:2763306}));return L.scene.add(l),l}),this.hang=new Gs(this,0,!0)}help(){return[["A / D","obr\xF3t \u017Curawia","lx"],["W / S","w\xF3zek: dalej / bli\u017Cej","ly"],["\u2191 / \u2193","hak: w d\xF3\u0142 / w g\xF3r\u0119","ry"],["F","podepnij / odepnij \u0142adunek"],["Q / Z","obr\xF3t \u0142adunku"],["C","kamera kabiny / na haku / z zewn\u0105trz"]]}act(t){t==="hook"&&this.hang.toggle()}control(t,i){this.inp=[t.lx,t.ly,t.rx,t.ry];let r=this.hang.item?.7:1,a=[-t.lx*9*Ue*r,t.ly*1.7*r,t.ry*2.6*(this.hang.item?.55:1)],s=[1.4,2.2,3.5];for(let n=0;n<3;n++)this.vj[n]=xt(this.vj[n],a[n],s[n],i)}anchor(t){return t.set(0,.7,0).applyMatrix4(this.trol.matrixWorld)}lift(t=this.tr){return Math.min(12,300/Math.max(t,4))}get hookYaw(){return this.yaw+this.sl}update(t){if(this.remote&&this.follow(t),this.root.position.set(this.x,0,this.z),this.root.rotation.y=this.yaw,this.y=0,!this.remote){this.sl=St(this.sl+this.vj[0]*t),this.tr=oe(this.tr+this.vj[1]*t,3,this.J-1);let r=this.ho;this.ho=oe(this.ho+this.vj[2]*t,1.4,this.H+6),this.hang.slack&&this.vj[2]>0&&(this.ho=r)}this.top.rotation.y=this.sl,this.trol.position.z=-this.tr-.6,this.root.updateMatrixWorld(!0),this.hang.len=this.ho,this.hang.update(t);let i=this.hang.p;this.hk.position.copy(i),this.hk.rotation.y=this.hookYaw,this.anchor(ke),this.ropes.forEach((r,a)=>{kt.set((a-.5)*.3,0,0).applyAxisAngle(Bh,this.hookYaw),r.position.copy(ke).add(kt),pi.copy(i).add(kt),pi.y+=.5,pi.sub(r.position),r.scale.y=pi.length(),r.quaternion.setFromUnitVectors(kt.set(0,-1,0),pi.normalize())}),this.engine(t,Math.abs(this.vj[0])*2+Math.abs(this.vj[1])*.25+Math.abs(this.vj[2])*.3),this.inp&&this.sticks([this.inp[0],this.inp[1]],[this.inp[2],this.inp[3]],t)}dispose(){super.dispose(),this.hk.removeFromParent(),this.ropes.forEach(t=>t.removeFromParent())}reset(){}info(){let t=this.hang.p,i=this.hang.item;return[["Wysi\u0119g",this.tr.toFixed(1)+" m"],["Hak",(t.y-L.t.height(t.x,t.z)).toFixed(1)+" m"],["\u0141adunek",i?(i.mass/1e3).toFixed(2)+" t":"brak"],["Ud\u017Awig",this.lift().toFixed(1)+" t"]]}},Ro={koparka:{n:"Koparka g\u0105sienicowa",mk:e=>new Ao(e)},mini:{n:"Minikoparka",mk:e=>new Ao(e,!0)},ladowarka:{n:"\u0141adowarka ko\u0142owa",mk:e=>new Gh(e)},spycharka:{n:"Spycharka",mk:e=>new Hh(e)},wywrotka:{n:"Wywrotka",mk:e=>new Vh(e)},walec:{n:"Walec",mk:e=>new jh(e)},tele:{n:"\u0141adowarka teleskopowa",mk:e=>new Xh(e)},zuraw:{n:"\u017Buraw wie\u017Cowy",mk:e=>new qh(e)},pompa:{n:"Pompobetonow\xF3z",mk:e=>new Wh(e)}};function Bp(){kp=0}var Gx=[1,.07,.02,1],Hx=[.03,.8,.2,.8],Vx=[.03,.25,1,1];function Vs(e,t,i,r,a,s=new Map,n=0){let o=t[0]-e[0],l=t[1]-e[1],h=Math.hypot(o,l),c=o/h,d=l/h,u=Math.min(e[0],t[0])-i-n,p=Math.max(e[0],t[0])+i+n,f=Math.min(e[1],t[1])-i-n,y=Math.max(e[1],t[1])+i+n;for(let g=Math.ceil((f+at)/ht);g<=(y+at)/ht;g++)for(let m=Math.ceil((u+at)/ht);m<=(p+at)/ht;m++){let x=m*ht-at-e[0],_=g*ht-at-e[1],M=x*c+_*d,S=Math.abs(-x*d+_*c);if(M<-n-.01||M>h+n+.01||S>i/2+.01)continue;let w=g*Pe+m,v=It(r,a,oe(M/h,0,1)),b=s.get(w);(b===void 0||b>v)&&s.set(w,v)}return s}function fi(e,t,i,r,a,s=new Map,n=0){let o=Math.cos(n),l=Math.sin(n),h=Math.hypot(i,r)/2;for(let c=Math.ceil((t-h+at)/ht);c<=(t+h+at)/ht;c++)for(let d=Math.ceil((e-h+at)/ht);d<=(e+h+at)/ht;d++){let u=d*ht-at-e,p=c*ht-at-t;if(Math.abs(u*o-p*l)<=i/2+.01&&Math.abs(u*l+p*o)<=r/2+.01){let f=c*Pe+d,y=s.get(f);(y===void 0||y>a)&&s.set(f,a)}}return s}var ts=class{constructor(t,i){this.m=t,this.ks=[...t.keys()],this.p=0,Object.assign(this,i),this.need=i.need||.94;let r=0,a=0;for(let s of this.ks)r+=L.t.px(s),a+=L.t.pz(s);this.c=[r/this.ks.length,a/this.ks.length],this.st=new Uint8Array(this.ks.length)}start(){this.s0=this.ks.map(t=>L.t.top(t)),this.ov=new Map,this.ks.forEach((t,i)=>{this.st[i]=9}),this.eval(),L.t.overlay(this.ov)}eval(){let t=0,i=L.t;return this.ks.forEach((r,a)=>{let s=this.test(r,this.m.get(r),i);s===1&&t++,s!==this.st[a]&&(this.st[a]=s,this.ov?.set(r,s===1?Hx:s===2?Vx:Gx),this.ov&&i.ovm===this.ov&&i.touchVis(r))}),this.raw=t/this.ks.length,this.done=this.raw>=this.need,this.prog(),this.p}prog(){if(this.done){this.p=1;return}if(!this.s0||this.kind==="compact"){this.p=oe(this.raw/this.need,0,1)*.98;return}let t=0,i=0;this.ks.forEach((r,a)=>{let s=this.m.get(r),n=Math.abs(this.s0[a]-s);n<.02||(i+=n,t+=Math.max(0,n-Math.abs(L.t.top(r)-s)))}),this.p=i?oe(t/i*.6+this.raw/this.need*.4,0,.98):this.raw}stop(){L.t.overlay(null)}where(){let t=null,i=1e9,r=L.eye;return this.ks.forEach((a,s)=>{if(this.st[s]===1||s%3)return;let n=L.t.px(a),o=L.t.pz(a),l=Math.hypot(n-r.x,o-r.z);l<i&&(i=l,t=[n,o])}),t||this.c}},ha=class extends ts{constructor(t,i={}){super(t,{tol:.07,over:.16,kind:"dig",...i})}test(t,i,r){let a=r.top(t);return a>i+this.tol?0:a<i-this.over?2:1}auto(){for(let t of this.ks)L.t.setTop(t,this.m.get(t),Ve.SUB)}eval(){let t=super.eval(),i=0;for(let r of this.st)r===2&&i++;return this.overdug=i/this.ks.length,this.overdug>.02&&(this.raw+=this.overdug*.7,this.done=this.raw>=this.need,this.prog()),t}},dr=class extends ts{constructor(t,i={}){super(t,{tol:.06,hi:.16,kind:"fill",...i})}test(t,i,r){let a=r.top(t);return a<i-this.tol?0:a>i+this.hi?2:this.mat&&r.T[t]!==this.mat?0:1}auto(){for(let t of this.ks){let i=this.m.get(t),r=L.t;r.top(t)>i&&r.setTop(t,i-.02,this.mat||Ve.SUB),r.L[t]+=Math.max(0,i-r.top(t)),r.T[t]=this.mat||Ve.SOIL,r.C[t]=.2,r.touch(t)}}eval(){return super.eval()}},Ws=class extends ts{constructor(t,i={}){super(t,{tol:.07,kind:"level",need:.93,...i})}test(t,i,r){let a=r.top(t)-i;return a>this.tol?0:a<-this.tol?2:1}auto(){for(let t of this.ks)L.t.setTop(t,this.m.get(t),this.mat??Ve.SUB)}},ua=class extends ts{constructor(t,i={}){super(t,{kind:"compact",lim:.8,...i})}test(t,i,r){return r.C[t]>=this.lim?1:0}auto(){for(let t of this.ks)L.t.compact(t,1)}},Hp=0,pr=class{constructor(t,i={}){this.slots=t;for(let r of t)r.id=Hp++,r.item=null;this.kind="place",Object.assign(this,i),this.c=t.length?[t[0].pos.x,t[0].pos.z]:[0,0]}start(){this.gh=this.slots.map(t=>{if(t.zone){let r=new Ae,a=new Ce;for(let[s,n,o,l]of[[0,-.6,1.5,0],[0,.6,1.5,0],[-.7,0,1.2,1],[.7,0,1.2,1]])r.box("#ffd400",l?.07:o,.02,l?o:.07,s,.02,n,"lamp",0);return r.build(a,!1),a.position.copy(t.pos),a.rotation.y=t.yaw,L.scene.add(a),a}let i=Hs(t.def,!0);return i.position.copy(t.pos),i.rotation.set(0,t.yaw,t.pitch||0,"YXZ"),t.lay&&t.def.up&&i.children.forEach(r=>{r.rotation.z=Math.PI/2,r.position.set(t.def.h/2,t.def.w/2,0)}),L.scene.add(i),i})}eval(){let t=0,i=this.next();return this.slots.forEach((r,a)=>{if(r.item&&!r.item.held&&t++,this.gh){let s=L.ghostFor(r);this.gh[a].visible=!r.item&&(s||r===i||this.slots.length<5)}}),this.n=t,this.p=t/this.slots.length,this.done=t===this.slots.length,this.p}next(){return this.slots.find(t=>!t.item)}where(){let t=this.next();return t?[t.pos.x,t.pos.z]:this.c}stop(){this.gh?.forEach(t=>t.removeFromParent()),this.gh=null}auto(){for(let t of this.slots)if(!t.item){let i=L.items.find(r=>!r.done&&!r.held&&!r.slotIn&&(r.def.key===t.def?.key||t.zone&&r.def.fork));i&&(i.pos.copy(t.pos),i.yaw=t.yaw,i.lie=i.def.up&&!t.lay?0:i.lie,i.seat(t))}}},Hr=class{constructor(t,i={}){this.pts=t,this.kind="act",Object.assign(this,i),this.d=t.map(()=>0),this.c=[t[0].x,t[0].z]}start(){this.mk=this.pts.map((t,i)=>{let r=new Ce,a=new pt(new qi(.22,.025,8,28),new $t({color:16765952,depthTest:!1,transparent:!0}));a.rotation.x=Math.PI/2,a.renderOrder=9;let s=new pt(new nr(.09,.22,12),a.material);return s.rotation.x=Math.PI,s.position.y=.55,s.renderOrder=9,r.add(a,s),r.position.set(t.x,t.y+.05,t.z),L.scene.add(r),r.visible=!this.d[i],r})}eval(){let t=0;for(let i of this.d)i&&t++;return this.n=t,this.p=t/this.d.length,this.done=t===this.d.length,this.p}finish(t,i){if(this.d[t])return;this.d[t]=1,this.mk&&(this.mk[t].visible=!1),this.pts[t].on?.(),i||He.emit("actdone",this,t)}where(){let t=L.eye,i=this.c,r=1e9;return this.pts.forEach((a,s)=>{if(!this.d[s]){let n=Math.hypot(a.x-t.x,a.z-t.z);n<r&&(r=n,i=[a.x,a.z])}}),i}stop(){this.mk?.forEach(t=>t.removeFromParent()),this.mk=null}auto(){this.pts.forEach((t,i)=>this.finish(i,!0))}},Yh=class{constructor(t,i={}){this.v=t,this.kind="haul",this.q=0,this.c=[0,34],Object.assign(this,i)}start(){}stop(){}eval(){return this.p=oe(this.q/this.v,0,1),this.done=this.q>=this.v,this.p}where(){return this.c}auto(){this.q=this.v}},Yi={wod:{n:"Wodoci\u0105g",dn:[110,160,225,315],dep:1.6,u:6,j:"Zgrzej doczo\u0142owo",jd:3.5,bed:1,test:"Pr\xF3ba ci\u015Bnieniowa 1,0 MPa",tape:"#1d62b5"},kan:{n:"Kanalizacja sanitarna",dn:[160,200,250,315,400],dep:2,u:3,j:"Nasu\u0144 kielich i uszczelk\u0119",jd:1.6,bed:1,test:"Pr\xF3ba szczelno\u015Bci i inspekcja kamer\u0105"},desz:{n:"Kanalizacja deszczowa",dn:[300,400,500,600,800],dep:2,u:3,j:"Uszczelnij z\u0142\u0105cze",jd:1.8,bed:1,test:"Inspekcja kamer\u0105"},gaz:{n:"Gazoci\u0105g",dn:[63,110,160,225],dep:1.1,u:6,j:"Zgrzej elektrooporowo",jd:3.5,bed:1,test:"Pr\xF3ba szczelno\u015Bci powietrzem",tape:"#f2c500"},el:{n:"Kanalizacja kablowa SN",dn:[110,160],dep:.9,u:6,j:"Po\u0142\u0105cz z\u0142\u0105czk\u0105",jd:1.2,bed:1,test:"Kalibracja i wci\u0105gni\u0119cie kabla",tape:"#d02a1e"},cie:{n:"Ciep\u0142oci\u0105g preizolowany",dn:[110,160,225,315],dep:1.3,u:6,j:"Zespawaj i zaizoluj muf\u0119",jd:4,bed:1,test:"Pr\xF3ba na zimno i prze\u015Bwietlenie spoin"}},Jh=(e,t)=>Math.atan2(-t,e);function is(e={}){let t={x:e.x??-22,z:e.z??11,x0:e.x??-22,x1:e.x1??24,row:0};return(i,r,a=1,s=.5)=>{let n=i.up,o=n?i.h:i.l,l=n?i.w:i.h,h=0;for(;h<r;){t.x+o>t.x1&&(t.x=t.x0,t.z+=t.row+1.1,t.row=0);let c=t.x+o/2,d=t.z+i.w/2,u=L.t.height(c,d);for(let p=0;p<a&&h<r;p++,h++){let f=new $a(i,c,d,0,u+.1+p*(l+.06));f.home=[c,d]}t.x+=o+s,t.row=Math.max(t.row,i.w)}}}function js(e,t,i,r,a){let s=[],n=Math.cbrt(i*3/Math.PI*.4),o=a||n*1.65;for(let[l]of fi(e,t,o*2,o*2,0)){let h=Math.hypot(L.t.px(l)-e,L.t.pz(l)-t),c=(o-h)/o*n;c>.02&&(L.t.L[l]+=c,L.t.T[l]=r,L.t.C[l]=0,L.t.touch(l))}}function Wx(){let e=L.t;for(let t=0;t<Pe*Pe;t++){let i=e.px(t),r=e.pz(t),a=Math.max(Math.abs(i),Math.abs(r));if(a>43)continue;_i(i*.09+40,r*.09+12,4)+.16*oe((r-8)/16,0,1)-.2*oe((a-30)/12,0,1)>.56&&(e.T[t]=Ve.SUB,e.C[t]=.5)}for(let[t]of fi(0,34,95,7,0))L.t.T[t]=Ve.GRAVEL,L.t.C[t]=.75;for(let[t]of fi(-30,41,8,12,0))L.t.T[t]=Ve.GRAVEL,L.t.C[t]=.75}function Zh(e,t,i="#e4511e"){let r=new Ae;r.box("#c9a36a",.045,.9,.045,e,L.t.height(e,t)+.4,t,"matte",0),r.box(i,.05,.14,.05,e,L.t.height(e,t)+.78,t,"clean",0),L.deco(r)}function jx(e,t,i,r,a){let s=new Ae,n=t[0]-e[0],o=t[1]-e[1],l=Math.hypot(n,o);return s.box(r,l,.01,i,(e[0]+t[0])/2,a,(e[1]+t[1])/2,"clean",0,[0,Jh(n,o),0]),()=>L.deco(s)}var la=(e,t,i,r,a,s,n)=>({x:e,y:t,z:i,label:r,dur:a,tool:s,on:n});function Xx(e,t,i,r,a,s,n){e.haz.push({a:Se(t[0],r,t[1]),b:Se(i[0],r,i[1]),r:a/2e3+.05,name:n,hit:0});let o=Math.hypot(i[0]-t[0],i[1]-t[1]),l=Hs(Lt.pipe(a,+o.toFixed(1),s));l.position.set((t[0]+i[0])/2,r-a/2e3,(t[1]+i[1])/2),l.rotation.y=Jh(i[0]-t[0],i[1]-t[1]),L.decoG.add(l);let h=Yi[s].tape||"#f2c500";for(let c=0;c<=6;c++)Zh(It(t[0],i[0],c/6),It(t[1],i[1],c/6),h)}function qx(e){let t=Vr(e),i=Yi[e.media],r=Math.min(e.unit||i.u,e.len),a=Math.max(2,Math.round(e.len/r)),s=a*r,n=e.dn,o=e.dep,l=e.man?e.bend||s>24?3:2:0,h=n<=225&&o<=1.9&&!e.big,c=h?.6:Math.max(1.3,n/1e3+.8),d=e.z??-7,u=(e.slope??5)/1e3;t.soil=e.soil;let p=e.bend?Math.ceil(a/2):a,f=[-s/2,d],y=[f[0]+p*r,d],g=e.bend?-.6:0,m=[y[0]+Math.cos(g)*(a-p)*r,y[1]+Math.sin(g)*(a-p)*r],x=e.bend?[[f,y,0,p],[y,m,p,a-p]]:[[f,y,0,a]],_=v=>-o-u*v,M=e.st.pods?.15:0,S=Lt.pipe(n,r,e.media);t.setup=()=>{let v=is({x:-20,z:d+(h?11:14),x1:22}),b=new Map,A=new Map,P=new Map,C=[],U=[],D=[f];e.bend&&D.push(y),D.push(e.bend?m:y),l===3&&!e.bend&&D.splice(1,0,[f[0]+Math.floor(a/2)*r,d]);for(let[z,X,ne,le]of x){let J=_(ne*r),$=_((ne+le)*r);Vs(z,X,c-.1,J-M,$-M,b,.1),Vs(z,X,c-.1,J,$,A,.1),Vs(z,X,c+.3,0,0,P,.3);let fe=(X[0]-z[0])/(le*r),Ne=(X[1]-z[1])/(le*r),be=Jh(fe,Ne);for(let Q=0;Q<le;Q++){let Fe=(Q+.5)*r,vt=It(J,$,Fe/(le*r));C.push({def:S,pos:Se(z[0]+fe*Fe,vt-n/2e3*0+.005,z[1]+Ne*Fe),yaw:be,pitch:-Math.atan(u),tol:.5}),Q&&U.push(la(z[0]+fe*Q*r,It(J,$,Q/le)+n/1e3+.1,z[1]+Ne*Q*r,i.j,i.jd,"weld"))}}let O=[];if(e.man)for(let z of D){let X=Math.min(s,Math.hypot(z[0]-f[0],z[1]-f[1])),ne=_(X)-.2;fi(z[0],z[1],2.1,2.1,ne,b);for(let be of fi(z[0],z[1],2.6,2.6,0).keys())A.delete(be);fi(z[0],z[1],2.5,2.5,0,P);let le=ne+.02,J=Lt.mbase(1);O.push({def:J,pos:Se(z[0],le,z[1]),yaw:0,tol:.5}),le+=J.h;let $=-le-.24,fe=[],Ne=$;for(;Ne>.45;)fe.push(.5),Ne-=.5;Ne>.2&&fe.push(.25);for(let be of fe)O.push({def:Lt.mring(1,be),pos:Se(z[0],le,z[1]),yaw:0,tol:.5,up:1}),le+=be;O.push({def:Lt.mcover(1),pos:Se(z[0],le,z[1]),yaw:0,tol:.5,up:1})}let k=O.filter(z=>!z.up),Z=O.filter(z=>z.up),H={tol:.08,over:.18};if(e.st.tycz?t.stages.push({t:"Wytycz tras\u0119",d:"Pieszo wbij paliki geodezyjne w osi wykopu.",rec:"pieszo",goals:[new Hr(D.map(z=>la(z[0],0,z[1],"Wbij palik",1.2,"hammer",()=>Zh(z[0]+.9,z[1]+.9))))]}):D.forEach(z=>Zh(z[0]+.9,z[1]+.9)),e.st.wykop&&t.stages.push({t:`Wykop pod ruroci\u0105g: ${o.toFixed(1)} m`,d:`Szeroko\u015B\u0107 ${c.toFixed(1)} m, spadek ${(u*1e3).toFixed(0)}\u2030. `+(e.soil==="piasek"?"Piasek si\u0119 osypuje: poszerz wykop u g\xF3ry.":"Urobek odk\u0142adaj wzd\u0142u\u017C kraw\u0119dzi."),rec:h?"mini":"koparka",goals:[new ha(b,H)]}),e.st.pods&&t.stages.push({t:"Podsypka piaskowa 15 cm",d:"Nabierz piasek z pryzmy i roz\u0142\xF3\u017C r\xF3wno na dnie.",rec:h?"mini":"koparka",goals:[new dr(A,{mat:Ve.SAND,tol:.08,hi:.14,need:.85})]}),e.man&&t.stages.push({t:"Ustaw dennice studni",d:"Podepnij dennic\u0119 zawiesiem i opu\u015B\u0107 j\u0105 w wykop.",rec:"koparka",goals:[new pr(k)]}),t.stages.push({t:`U\u0142\xF3\u017C rury DN${n}`,d:"Podepnij rur\u0119 klawiszem F, wyceluj w zielony obrys i odepnij.",rec:h?"mini":"koparka",goals:[new pr(C)],onDone:()=>{C.forEach(z=>{let X=Math.cos(z.yaw)*r/2,ne=-Math.sin(z.yaw)*r/2;t.haz.push({a:Se(z.pos.x-X,z.pos.y+n/2e3,z.pos.z-ne),b:Se(z.pos.x+X,z.pos.y+n/2e3,z.pos.z+ne),r:n/2e3*.8,name:"u\u0142o\u017Cona rura",hit:0})})}}),U.length&&t.stages.push({t:"Wykonaj po\u0142\u0105czenia",d:"Zejd\u017A do wykopu i wykonaj ka\u017Cde z\u0142\u0105cze.",rec:"pieszo",goals:[new Hr(U)]}),Z.length&&t.stages.push({t:"Zamontuj kr\u0119gi i w\u0142azy",d:"Stawiaj elementy po kolei, od do\u0142u.",rec:"koparka",goals:[new pr(Z)]}),e.st.proba&&t.stages.push({t:i.test,d:"Pod\u0142\u0105cz sprz\u0119t pomiarowy przy pocz\u0105tku odcinka.",rec:"pieszo",goals:[new Hr([la(f[0]-1.4,0,f[1],i.test,5,"test")])]}),i.tape&&e.st.zasyp&&t.stages.push({t:"Rozwi\u0144 ta\u015Bm\u0119 ostrzegawcz\u0105",d:"Ta\u015Bma le\u017Cy nad rur\u0105 przed zasypaniem.",rec:"pieszo",goals:[new Hr(x.map(([z,X,ne,le])=>la((z[0]+X[0])/2,0,(z[1]+X[1])/2+c,"Rozwi\u0144 ta\u015Bm\u0119",2,"hand",jx(z,X,.2,i.tape,_((ne+le)*r)+n/1e3+.3))))]}),e.st.zasyp&&t.stages.push({t:"Zasyp wykop",d:"Zepchnij urobek z powrotem, r\xF3wno z terenem.",rec:"spycharka",goals:[new dr(P,{tol:.14,hi:.3,need:.92})]}),e.st.zag&&t.stages.push({t:"Zag\u0119\u015B\u0107 zasypk\u0119",d:"Przejed\u017A walcem z wibracj\u0105, a\u017C pas zrobi si\u0119 zielony.",rec:"walec",goals:[new ua(P,{need:.93})]}),v(S,a,Math.min(3,Math.ceil(a/3))),e.man){let z=new Map;for(let X of O)z.set(X.def.key,[X.def,(z.get(X.def.key)?.[1]||0)+1]);for(let[X,ne]of z.values())v(X,ne,X.h<.4?2:1,.6)}let q=s*c*M*1.6+6;if(M&&js(h?-s/2+2:-s/2+1,d+(h?5.2:6.2),q,Ve.SAND),e.haz){let z=1.5+e.seed%5*.6;Xx(t,[z,d-6],[z,d+6],-.75,110,e.media==="gaz"?"wod":"gaz",e.media==="gaz"?"istniej\u0105cy wodoci\u0105g":"istniej\u0105cy gazoci\u0105g")}};let w=d+3.4;return t.fleet=[{type:h?"mini":"koparka",x:-s/2+(h?3.2:7),z:d,yaw:Math.PI/2},...e.man&&h||h?[{type:"koparka",x:4,z:d+6,yaw:Math.PI/2}]:[],{type:"ladowarka",x:26,z:4,yaw:0},{type:"spycharka",x:26,z:-6,yaw:Math.PI/2},{type:"walec",x:31,z:4,yaw:0}],t.spawn=[-s/2-3,d+5,-.7],t.par=6+s*(h?.5:.8)+(e.man?6:0),t}function Yx(e){let t=Vr(e),{L:i,W:r,fl:a}=e,s=0,n=-14,o=.24,l=2.8,h=.22;t.soil=e.soil;let c=e.type==="hala"?6:a*(l+h)+(e.roof==="dwu"?r*.32:0),d=[[s-i/2+o/2,n-r/2+o/2],[s+i/2-o/2,n-r/2+o/2],[s+i/2-o/2,n+r/2-o/2],[s-i/2+o/2,n+r/2-o/2]];t.setup=()=>{let p=is({x:-24,z:4,x1:25}),f=[],y=(m,x,_,M="zuraw")=>{t.stages.push({t:m,d:x,rec:M,goals:[new pr(_)]}),f.push(..._)};if(e.st.humus){let m=fi(s,n,i+3,r+3,-.2);t.stages.push({t:"Zdejmij humus 20 cm",d:"Zepchnij warstw\u0119 ziemi ro\u015Blinnej poza obrys budynku.",rec:"spycharka",goals:[new Ws(m,{tol:.07,need:.9})],onDone:()=>{}})}let g=e.st.humus?-.2:0;if(e.type==="dom"||e.type==="garaz"){if(e.found==="plyta"){let U=fi(s,n,i+.5,r+.5,-.45),D=fi(s,n,i+.5,r+.5,-.45+.2),O=fi(s,n,i+.3,r+.3,0);e.st.fund?(t.stages.push({t:"Wykop pod p\u0142yt\u0119 fundamentow\u0105",d:"Koryto g\u0142\u0119boko\u015Bci 45 cm.",rec:"koparka",goals:[new ha(U,{tol:.06,over:.14})]},{t:"Podbudowa z kruszywa 20 cm",d:"Roz\u0142\xF3\u017C kruszywo i wyr\xF3wnaj.",rec:"ladowarka",goals:[new dr(D,{mat:Ve.GRAVEL,tol:.07,hi:.1,need:.88})]},{t:"Zag\u0119\u015B\u0107 podbudow\u0119",d:"Walec z wibracj\u0105.",rec:"walec",goals:[new ua(D,{need:.9})]},{t:"Zabetonuj p\u0142yt\u0119",d:"Rozstaw pomp\u0119 (X), prowad\u017A w\u0105\u017C nad p\u0142yt\u0105 i w\u0142\u0105cz pomp\u0119 (F).",rec:"pompa",goals:[new dr(O,{mat:Ve.CONC,tol:.09,hi:.2,need:.93})],onDone:()=>Gp(O)}),js(-16,0,i*r*.2*1.3+5,Ve.GRAVEL)):t.pre.push(()=>{for(let[k]of O)L.t.H[k]=0,L.t.L[k]=0,L.t.T[k]=Ve.CONC,L.t.C[k]=1,L.t.touch(k)})}else{let C=-(e.fd||.8),U=new Map,D=.6;for(let k=0;k<4;k++)Vs(d[k],d[(k+1)%4],D-.1,C,C,U,.25);i>8.5&&Vs([s,n-r/2],[s,n+r/2],D-.1,C,C,U);let O=new Map([...U].map(([k])=>[k,0]));e.st.fund?t.stages.push({t:`Wykop pod \u0142awy ${(-C).toFixed(1)} m`,d:"Szeroko\u015B\u0107 \u0142aw 60 cm. Pracuj minikopark\u0105 po obrysie.",rec:"mini",goals:[new ha(U,{tol:.08,over:.2,need:.92})]},{t:"Zabetonuj \u0142awy fundamentowe",d:"Rozstaw pomp\u0119 (X), prowad\u017A w\u0105\u017C nad wykopem i w\u0142\u0105cz pomp\u0119 (F).",rec:"pompa",goals:[new dr(O,{mat:Ve.CONC,tol:.1,hi:.25,need:.94})],onDone:()=>{Gp(O);for(let k of fi(s,n,i-.5,r-.5,0).keys())O.has(k)||(L.t.setTop(k,-.02,Ve.GRAVEL),L.t.C[k]=.8)}}):t.pre.push(()=>{for(let[k]of O)L.t.H[k]=0,L.t.L[k]=0,L.t.T[k]=Ve.CONC,L.t.C[k]=1,L.t.touch(k)})}let m=Math.max(1,Math.round(i/4.5)),x=+(i/m-.02).toFixed(2),_=r-2*o,M=Math.max(1,Math.round(_/4.5)),S=+(_/M-.02).toFixed(2),w=+(i/Math.round(i/1.2)).toFixed(3),v=Math.round(i/1.2),b=.01,A=new Map,P=C=>{let U=A.get(C.key);return A.set(C.key,[C,(U?.[1]||0)+1]),C};for(let C=0;C<a;C++){let U=[];for(let O of[1,-1])for(let k=0;k<m;k++){let Z=s-i/2+(k+.5)*i/m,H;e.type==="garaz"?H=O>0?[[0,0,Math.min(2.6,x-.5),2.2]]:[]:O>0&&C===0&&k===(m>1?1:0)?H=x>3.2?[[-x/4,0,1,2.1],[x/4,.9,1.2,1.4]]:[[0,0,1,2.1]]:H=[[0,.9,Math.min(1.8,x*.5),1.4]],U.push({def:P(Lt.wall(x,l,o,H)),pos:Se(Z,b,n+O*(r/2-o/2)),yaw:0,tol:.55})}for(let O of[1,-1])for(let k=0;k<M;k++)U.push({def:P(Lt.wall(S,l,o,e.type==="garaz"||(k+C)%2?[]:[[0,.9,1.2,1.4]])),pos:Se(s+O*(i/2-o/2),b,n-_/2+(k+.5)*_/M),yaw:Math.PI/2,tol:.55});y(a>1?`\u015Aciany, kondygnacja ${C+1}`:"Zmontuj \u015Bciany prefabrykowane","Podepnij \u015Bcian\u0119 \u017Curawiem, ustaw w obrysie i odepnij.",U),e.st.spaw&&t.stages.push({t:"Zespawaj z\u0142\u0105cza \u015Bcian",d:"Zespawaj marki stalowe w naro\u017Cach.",rec:"pieszo",goals:[new Hr(d.map(O=>la(O[0]+(O[0]>s?.5:-.5),(b>1,0),O[1]+(O[1]>n?.5:-.5),"Zespawaj naro\u017Ce",3,"weld")))]}),b+=l;let D=[];for(let O=0;O<v;O++)D.push({def:P(Lt.plank(+(r-.04).toFixed(2),w,h)),pos:Se(s-i/2+(O+.5)*w,b+.005,n),yaw:Math.PI/2,tol:.5});y(a>1?`Strop nad kondygnacj\u0105 ${C+1}`:"U\u0142\xF3\u017C strop z p\u0142yt kana\u0142owych","Uk\u0142adaj p\u0142yty jedna przy drugiej.",D),b+=h+.01}if(e.roof==="dwu"){let C=+(r*.32).toFixed(2),U=Math.max(3,Math.round(i/1.6)+1),D=[];for(let z=0;z<U;z++)D.push({def:P(Lt.truss(r,C)),pos:Se(s-i/2+.1+z*(i-.2)/(U-1),b,n),yaw:Math.PI/2,tol:.5});y("Ustaw wi\u0105zary dachowe","Wi\u0105zary co ok. 1,6 m, prostopadle do kalenicy.",D);let O=Math.atan2(C,r/2),k=+(Math.hypot(C,r/2)+.55).toFixed(2),Z=Math.max(2,Math.round(i/3)),H=+((i+.5)/Z).toFixed(2),q=[];for(let z=0;z<Z;z++)for(let X of[1,-1]){let ne=k/2-.02;q.push({def:P(Lt.roofp(k,H,e.rc)),pos:Se(s-(i+.5)/2+(z+.5)*H,b+C+.06-Math.sin(O)*ne,n+X*Math.cos(O)*ne),yaw:X>0?-Math.PI/2:Math.PI/2,pitch:-O,tol:.6})}y("Zamontuj po\u0142acie dachu","Gotowe elementy po\u0142aci, od szczytu do szczytu.",q)}for(let[C,U]of A.values())p(C,U,C.key[0]==="p"?4:C.key[0]==="r"?3:1,C.w<.3?.7:.5)}if(e.type==="hala"||e.type==="szkielet"){let m=e.type==="hala",x=Math.max(2,Math.round(i/5)),_=i/x,M=m?.3:.4,S=m?5:3.2,w=-1+g,v=.9,b=new Map,A=[],P=m?[-1,1]:r>9?[-1,0,1]:[-1,1],C=new Map,U=q=>{let z=C.get(q.key);return C.set(q.key,[q,(z?.[1]||0)+1]),q},D=[...Array(x+1)].map((q,z)=>s-i/2+z*_),O=P.map(q=>n+q*(r/2-M/2));for(let q of D)for(let z of O)fi(q,z,1.6,1.6,w,b),A.push({def:U(Lt.footing(1.3,v)),pos:Se(q,w+.02,z),yaw:0,tol:.45});e.st.fund?(t.stages.push({t:"Wykopy pod stopy fundamentowe",d:`${A.length} wykop\xF3w 1,6 \xD7 1,6 m, g\u0142\u0119boko\u015B\u0107 1,0 m.`,rec:"koparka",goals:[new ha(b,{tol:.08,over:.2,need:.92})]}),y("Ustaw stopy kielichowe","\u017Burawiem albo kopark\u0105 z zawiesiem.",A),t.stages.push({t:"Obsyp stopy gruntem",d:"Zasyp wykopy wok\xF3\u0142 st\xF3p.",rec:"koparka",goals:[new dr(new Map([...b].filter(([q])=>!A.some(z=>Math.abs(L.t.px(q)-z.pos.x)<.7&&Math.abs(L.t.pz(q)-z.pos.z)<.7)).map(([q])=>[q,g-.1])),{tol:.2,hi:.45,need:.85})]})):t.pre.push(()=>A.forEach(q=>{let z=Hs(q.def);z.position.copy(q.pos),L.decoG.add(z),C.delete(q.def.key)}));let k=w+v+.03,Z=m?1:a,H=.5;for(let q=0;q<Z;q++){let z=[],X=q?S:S+(g-k)*1;for(let ne of D)for(let le of O)z.push({def:U(Lt.column(M,+X.toFixed(2),m)),pos:Se(ne,k,le),yaw:0,tol:.45});if(y(Z>1?`S\u0142upy, kondygnacja ${q+1}`:"Ustaw s\u0142upy","S\u0142up podnosi si\u0119 do pionu po podpi\u0119ciu za g\u0142owic\u0119.",z),e.st.spaw&&t.stages.push({t:m?"Skr\u0119\u0107 \u015Bruby kotwi\u0105ce":"Zaklinuj i zalej kielichy",d:"Ka\u017Cdy s\u0142up osobno, od do\u0142u.",rec:"pieszo",goals:[new Hr(q?[la(D[0]-1.4,0,O[0],"Odbierz pion s\u0142up\xF3w",3,"test")]:z.map(ne=>la(ne.pos.x+.45,g,ne.pos.z+.45,m?"Dokr\u0119\u0107 kotwy":"Zaklinuj s\u0142up",2,m?"wrench":"hammer")))]}),k+=+X.toFixed(2),m){let ne=D.map(le=>({def:U(Lt.rafter(r)),pos:Se(le,k+.01,n),yaw:Math.PI/2,tol:.5}));if(y("Zamontuj rygle dachowe","Rygiel oprzyj na g\u0142owicach obu s\u0142up\xF3w.",ne),e.st.obud){let J=Math.atan2(.9,r/2),$=+(Math.hypot(.9,r/2)+.3).toFixed(2),fe=[];for(let be=0;be<x;be++)for(let Q of[1,-1]){let Fe=$/2-.01;fe.push({def:U(Lt.sheet($,+(_-.02).toFixed(2),.1,e.rc2)),pos:Se(D[be]+_/2,k+.45+.9+.04-Math.sin(J)*Fe,n+Q*Math.cos(J)*Fe),yaw:Q>0?-Math.PI/2:Math.PI/2,pitch:-J,tol:.6})}y("Pokryj dach p\u0142ytami","P\u0142yty warstwowe opieraj na s\u0105siednich ryglach.",fe);let Ne=[];for(let be=0;be<2;be++)for(let Q=0;Q<x;Q++)for(let Fe of[1,-1])Fe>0&&Q===x>>1&&be===0||Ne.push({def:U(Lt.clad(+(_-.02).toFixed(2),2.6,e.rc2)),pos:Se(D[Q]+_/2,g+.05+be*2.61,n+Fe*(r/2+.1)),yaw:0,tol:.5});y("Obuduj \u015Bciany pod\u0142u\u017Cne","P\u0142yty \u015Bcienne od do\u0142u do g\xF3ry. Zostaw otw\xF3r na bram\u0119.",Ne)}}else{let ne=[];for(let be of O)for(let Q=0;Q<x;Q++)ne.push({def:U(Lt.beam(+(_-.02).toFixed(2),H,.4)),pos:Se(D[Q]+_/2,k+.01,be),yaw:0,tol:.5});y(Z>1?`Belki, kondygnacja ${q+1}`:"U\u0142\xF3\u017C belki","Belka opiera si\u0119 na dw\xF3ch s\u0142upach.",ne),k+=H+.02;let le=2.4,J=Math.round((i+.4)/le),$=+((i+.4)/J).toFixed(3),fe=[],Ne=P.length===3?[[-1,.5],[1,.5]]:[[0,1]];for(let[be,Q]of Ne)for(let Fe=0;Fe<J;Fe++)fe.push({def:U(Lt.plank(+(r*Q-.04).toFixed(2),$,.25)),pos:Se(s-(i+.4)/2+(Fe+.5)*$,k,n+be*r/4),yaw:Math.PI/2,tol:.5});y(Z>1?`Strop nad kondygnacj\u0105 ${q+1}`:"U\u0142\xF3\u017C p\u0142yty stropowe","P\u0142yty na belkach, bez szczelin.",fe),k+=.26}}for(let[q,z]of C.values())p(q,z,q.key[0]==="p"?4:q.key.startsWith("co")?2:q.key.startsWith("sh")?4:1,.6)}};let u=Math.max(16,c+9);return t.fleet=[{type:"zuraw",x:i/2+5.5,z:n+r/2+4.5,h:u,j:46,sl:1.2}],e.st.humus&&t.fleet.push({type:"spycharka",x:-i/2-6,z:n,yaw:-Math.PI/2}),e.st.fund&&(e.type==="dom"||e.type==="garaz"?(e.found==="plyta"?t.fleet.push({type:"koparka",x:-i/2-3,z:n+2,yaw:-Math.PI/2},{type:"ladowarka",x:-20,z:-5,yaw:-Math.PI/2},{type:"walec",x:-20,z:-10,yaw:-Math.PI/2}):t.fleet.push({type:"mini",x:-i/2+1.4,z:n+r/2-.1,yaw:Math.PI/2}),t.fleet.push({type:"pompa",x:-i/2-9,z:n+r/2+3,yaw:Math.PI/2})):t.fleet.push({type:"koparka",x:-i/2-5,z:n,yaw:-Math.PI/2})),t.spawn=[-i/2-2,n+r/2+6,-.5],t.par=14+a*14+i,t}function Gp(e){for(let[t]of e){let i=L.t;i.T[t]===Ve.CONC&&(i.H[t]+=i.L[t],i.L[t]=0,i.C[t]=1,i.touch(t))}}function Zx(e){let t=Vr(e),{len:i,w:r}=e,a=-10,s=e.dep||.4;t.soil=e.soil,t.setup=()=>{let o=fi(0,a,i,r,-s),l=fi(0,a,i,r,-.12);if(e.st.kor&&t.stages.push({t:`Koryto drogi ${(s*100).toFixed(0)} cm`,d:"Zepchnij grunt poza obrys. Asystent 2D (X) trzyma rz\u0119dn\u0105.",rec:"spycharka",goals:[new Ws(o,{tol:.08,need:.9})]}),t.stages.push({t:"Zag\u0119\u015B\u0107 pod\u0142o\u017Ce",d:"Walec z wibracj\u0105.",rec:"walec",goals:[new ua(o,{need:.92})]},{t:"Roz\u0142\xF3\u017C kruszywo",d:"Wysyp kruszywo z wywrotki i rozgarnij spychark\u0105.",rec:"wywrotka",goals:[new dr(l,{mat:Ve.GRAVEL,tol:.09,hi:.16,need:.88})]},{t:"Zag\u0119\u015B\u0107 podbudow\u0119",d:"Uzyskaj wska\u017Anik Is \u2265 0,97.",rec:"walec",goals:[new ua(l,{need:.93,lim:.82})]}),e.curb){let h=Lt.curb(),c=Math.floor(i/3),d=[];for(let u of[-1,1])for(let p=0;p<c;p++)d.push({def:h,pos:Se(-i/2+1.5+p*3+(i-c*3)/2,-.17,a+u*(r/2-.1)),yaw:u>0?0:Math.PI,tol:.45});t.stages.push({t:"Ustaw kraw\u0119\u017Cniki",d:"Paczki po 3 m, minikopark\u0105 z zawiesiem.",rec:"mini",goals:[new pr(d)]}),is({x:-16,z:4,x1:20})(h,d.length,2,.4)}};let n=i*r*(s-.12)*1.25;return t.fleet=[{type:"spycharka",x:-i/2-4,z:a,yaw:-Math.PI/2},{type:"walec",x:-i/2-6,z:0,yaw:-Math.PI/2},{type:"wywrotka",x:6,z:34,yaw:-Math.PI/2,load:[11,Ve.GRAVEL],supply:[11,Ve.GRAVEL]},{type:"wywrotka",x:-8,z:34,yaw:-Math.PI/2,load:[11,Ve.GRAVEL],supply:[11,Ve.GRAVEL]},{type:"ladowarka",x:24,z:6,yaw:0}],e.curb&&t.fleet.push({type:"mini",x:14,z:-2,yaw:Math.PI/2}),t.spawn=[-i/2-6,a+6,-.8],t.par=12+i*r*.06,t}function Jx(e){let t=Vr(e),{l:i,w:r,dep:a}=e;t.soil=e.soil;let s=20;return t.setup=()=>{let n=fi(0,s,i,r,-a),o=i*r*a*1.2;if(t.stages.push({t:`Wykop ${i} \xD7 ${r} m, g\u0142\u0119boko\u015B\u0107 ${a.toFixed(1)} m`,d:"\u0141aduj urobek na wywrotk\u0119 od ty\u0142u skrzyni.",rec:"koparka",goals:[new ha(n,{tol:.09,over:.22,need:.93}),new Yh(Math.min(o*.75,11*Math.max(1,Math.round(o*.75/11))))]}),e.tank){let l=Lt.tank(),h=[],c=Math.max(1,Math.floor((i-.6)/3.9));for(let d=0;d<c;d++)h.push({def:l,pos:Se((d-(c-1)/2)*3.9,-a+.02,s),yaw:0,tol:.6});t.stages.push({t:"Posad\u017A zbiornik",d:"Opu\u015B\u0107 zbiornik na dno wykopu.",rec:"koparka",goals:[new pr(h)]}),is({x:-24,z:s-3,x1:-8})(l,c),t.stages.push({t:"Obsyp zbiornik",d:"Zasyp do poziomu terenu, zostaw ods\u0142oni\u0119ty w\u0142az.",rec:"ladowarka",goals:[new dr(new Map([...n].map(([d])=>[d,-.1])),{tol:.2,hi:.5,need:.88})]}),js(13,13,o*.9-c*5,Ve.SAND)}},t.fleet=[{type:"koparka",x:-i/2+.5,z:s+r/2+3.2,yaw:0,sl:0},{type:"wywrotka",x:-i/2+4.5,z:34,yaw:-Math.PI/2},{type:"wywrotka",x:-i/2-9,z:34,yaw:-Math.PI/2},{type:"ladowarka",x:20,z:24,yaw:Math.PI/2}],t.fleet[0].yaw=-Math.PI/2,t.spawn=[-i/2-4,s+r/2+3,-1.2],t.par=8+i*r*a*.28,t}function Kx(e){let t=Vr(e),{l:i,w:r}=e;return t.soil=e.soil,t.bumps=e.bump||.45,t.setup=()=>{let a=fi(0,-8,i,r,0),s=0;for(let[n]of a)s+=L.t.top(n);s=Math.round((s/a.size-.015)*100)/100;for(let n of a.keys())a.set(n,s);t.stages.push({t:`Zniweluj plac ${i} \xD7 ${r} m`,d:`Rz\u0119dna projektu ${s>=0?"+":""}${s.toFixed(2)} m. Czerwone: nadmiar. Niebieskie: ubytek.`,rec:"spycharka",goals:[new Ws(a,{tol:.08,need:.9})]}),e.st?.zag!==0&&t.stages.push({t:"Zag\u0119\u015B\u0107 nawierzchni\u0119",d:"Przejed\u017A walcem ca\u0142y plac.",rec:"walec",goals:[new ua(a,{need:.9,lim:.75})]})},t.fleet=[{type:"spycharka",x:-i/2-3,z:-8,yaw:-Math.PI/2},{type:"ladowarka",x:-i/2-5,z:9,yaw:-Math.PI/2},{type:"walec",x:-i/2-5,z:0,yaw:-Math.PI/2}],t.spawn=[-i/2-5,5,-1],t.par=6+i*r*.035,t}function $x(e){let t=Vr(e);return t.soil=e.soil,t.setup=()=>{let i=Ei(e.seed),r=["cegla","blocz","cement","welna","okna"],a=e.n,s=10,n=-14,o=[];if(e.up){let l=new Ae,h=3.1;for(let c=0;c<4;c++)for(let d of[0,1])l.box("#aeaca6",.35,h-.22,.35,s-6+c*4,(h-.22)/2,n-4+d*7,"conc");l.box("#b0aea8",13,.22,8.4,s,h-.11,n-.5,"conc",.01);for(let c of[n-4.6])for(let d=0;d<7;d++)l.cyl("#d9a01a",.025,1.1,s-6.3+d*2.1,h+.55,c,"y","paint",6);for(let c of[.5,1.05])l.box("#d9a01a",12.8,.1,.03,s,h+c,n-4.6,"paint",0);L.deco(l),L.solids.push({pos:Se(s,h-.22,n-.5),yaw:0,l:13,w:8.4,h:.22,def:{},fixed:1});for(let c=0;c<4;c++)for(let d of[0,1])L.solids.push({pos:Se(s-6+c*4,0,n-4+d*7),yaw:0,l:.35,w:.35,h:h-.22,def:{},fixed:1});for(let c=0;c<a;c++)o.push({zone:1,pos:Se(s-5+c*(10/Math.max(1,a-1)),h,n+2.6),yaw:0,tol:.9})}else for(let l=0;l<a;l++)o.push({zone:1,pos:Se(s-6+l%4*3.4,0,n+2-(l/4|0)*3),yaw:0,tol:.8});for(let l=0;l<a;l++)new $a(Lt.pallet(r[l%5]),-14+l%4*2.6,8+(l/4|0)*3,0,.01);t.stages.push({t:e.up?"Podaj palety na strop":"Rozwie\u017A palety",d:"Wjed\u017A wid\u0142ami w palet\u0119, unie\u015B, odstaw na \u017C\xF3\u0142tym polu.",rec:"tele",goals:[new pr(o)]})},t.fleet=[{type:"tele",x:-8,z:17,yaw:0}],t.spawn=[-11,18,0],t.par=3+e.n*(e.up?1.8:1.1),t}function Qx(e){let t=Vr(e);return t.soil=e.soil,t.setup=()=>{let i=Lt.jersey(),r=e.n,a=[];for(let s=0;s<r;s++)a.push({def:i,pos:Se(-r*1.55+1.55+s*3.1,0,-12),yaw:0,tol:.5});t.stages.push({t:"Ustaw bariery betonowe",d:"Zbuduj ci\u0105g barier w jednej linii.",rec:"koparka",goals:[new pr(a)]}),is({x:-12,z:2,x1:12})(i,r,1,.6)},t.fleet=[{type:"koparka",x:-8,z:-5,yaw:-Math.PI/2},{type:"mini",x:16,z:0,yaw:0}],t.spawn=[-12,0,-.6],t.par=3+e.n*1.2,t}function e_(e){let t=Vr(e);return t.soil=e.soil,t.free=!0,t.bumps=.25,t.setup=()=>{js(-18,0,30,Ve.SAND),js(-26,0,30,Ve.GRAVEL);let i=is({x:-20,z:9,x1:16});i(Lt.pipe(400,3,"desz"),6,2),i(Lt.mring(1,.5),4,1),i(Lt.plank(6,1.2,.22),4,2),i(Lt.jersey(),4,1),i(Lt.pipe(160,6,"wod"),4,2);for(let r=0;r<4;r++)new $a(Lt.pallet(["cegla","blocz","cement","welna"][r]),6+r*2.4,24,0,.01)},t.fleet=[{type:"koparka",x:0,z:-4,yaw:0},{type:"mini",x:-8,z:-4,yaw:0},{type:"ladowarka",x:-14,z:5,yaw:0},{type:"spycharka",x:10,z:-4,yaw:0},{type:"walec",x:16,z:-4,yaw:0},{type:"wywrotka",x:4,z:34,yaw:-Math.PI/2},{type:"tele",x:20,z:27,yaw:0},{type:"pompa",x:26,z:-8,yaw:0},{type:"zuraw",x:22,z:8,h:22,j:40,sl:.8}],t.spawn=[-3,4,0],t.par=999,t}function Vr(e){return{o:e,name:e.name||"Zlecenie",stages:[],fleet:[],haz:[],pre:[],soil:e.soil||"glina",bumps:.05,time:e.time||"dzien",weather:e.weather||"slonce",seed:e.seed||1,spawn:[0,5,0],par:10}}var t_={network:qx,building:Yx,road:Zx,pit:Jx,level:Kx,logistics:$x,jersey:Qx,sandbox:e_};function Vp(e){Hp=0;let t={soil:"glina",time:"dzien",weather:"slonce",seed:7,...e,st:{tycz:1,wykop:1,pods:1,proba:1,zasyp:1,zag:1,humus:0,fund:1,spaw:1,obud:1,kor:1,...e.st||{}}},i=t_[t.k](t),r=i.setup;return i.setup=()=>{Wx(),r(),i.pre.forEach(a=>a())},i}var Wp=[["ziem","Roboty ziemne"],["sieci","Sieci i ruroci\u0105gi"],["bud","Budynki i konstrukcje"],["drog","Drogi"],["log","Transport i monta\u017C"]],Xs=[{id:"z1",cat:"ziem",name:"Pierwszy r\xF3w",desc:"Kr\xF3tki wykop minikopark\u0105 pod kabel. Dobre na start.",d:1,k:"network",media:"el",len:6,unit:3,dn:110,dep:.7,soil:"less",slope:0,st:{tycz:0,pods:0,proba:0,zag:0}},{id:"z2",cat:"ziem",name:"Wykop pod zbiornik",desc:"Wykop z wywozem urobku i posadowienie zbiornika.",d:2,k:"pit",l:5.5,w:3.5,dep:2,tank:1,soil:"less"},{id:"z3",cat:"ziem",name:"Wykop szerokoprzestrzenny",desc:"Gara\u017C podziemny 12 \xD7 7 m, praca z dwiema wywrotkami.",d:3,k:"pit",l:12,w:7,dep:2.2,soil:"glina"},{id:"z4",cat:"ziem",name:"Niwelacja placu",desc:"Wyr\xF3wnanie i zag\u0119szczenie terenu spychark\u0105 i walcem.",d:2,k:"level",l:22,w:14,bump:.45,soil:"piasek"},{id:"s1",cat:"sieci",name:"Przy\u0142\u0105cze wodoci\u0105gowe",desc:"PE100 DN110, zgrzewanie, pr\xF3ba ci\u015Bnieniowa.",d:2,k:"network",media:"wod",len:18,dn:110,dep:1.5,soil:"less",slope:3},{id:"s2",cat:"sieci",name:"Kolektor sanitarny ze studniami",desc:"PVC DN315 ze spadkiem i dwiema studniami DN1000.",d:3,k:"network",media:"kan",len:15,dn:315,dep:2,man:1,slope:6,soil:"glina"},{id:"s3",cat:"sieci",name:"Gazoci\u0105g pod kolizj\u0105",desc:"Uwaga na istniej\u0105cy wodoci\u0105g w poprzek trasy.",d:3,k:"network",media:"gaz",len:24,dn:160,dep:1.2,haz:1,soil:"less",slope:2,time:"rano"},{id:"s4",cat:"sieci",name:"Kana\u0142 deszczowy z za\u0142amaniem",desc:"Rury betonowe DN600, trzy studnie, trasa pod k\u0105tem.",d:4,k:"network",media:"desz",len:24,dn:600,dep:2.2,man:1,bend:1,slope:8,soil:"zwir",weather:"chmury"},{id:"s5",cat:"sieci",name:"Awaria ciep\u0142oci\u0105gu, noc",desc:"Wymiana odcinka preizolowanego przy reflektorach.",d:3,k:"network",media:"cie",len:12,dn:225,dep:1.3,soil:"piasek",slope:0,time:"noc",big:1},{id:"b1",cat:"bud",name:"Gara\u017C z prefabrykat\xF3w",desc:"Cztery \u015Bciany i strop. Pierwszy monta\u017C \u017Curawiem.",d:1,k:"building",type:"garaz",L:6,W:4,fl:1,roof:"plaski",found:"plyta",st:{fund:0,spaw:0}},{id:"b2",cat:"bud",name:"Dom jednorodzinny",desc:"Od \u0142aw fundamentowych po dach dwuspadowy.",d:4,k:"building",type:"dom",L:9.6,W:7,fl:1,roof:"dwu",found:"lawy",rc:"#7a2f22",time:"rano",soil:"less"},{id:"b3",cat:"bud",name:"Hala stalowa",desc:"Stopy, s\u0142upy HEB, rygle i obudowa z p\u0142yt.",d:4,k:"building",type:"hala",L:15,W:10,fl:1},{id:"b4",cat:"bud",name:"Biurowiec szkieletowy",desc:"\u017Belbetowy szkielet, trzy kondygnacje.",d:5,k:"building",type:"szkielet",L:12,W:8,fl:3,st:{fund:0},time:"wieczor"},{id:"d1",cat:"drog",name:"Droga dojazdowa",desc:"Koryto, kruszywo, zag\u0119szczenie, kraw\u0119\u017Cniki.",d:3,k:"road",len:24,w:5,curb:1,dep:.4,soil:"less"},{id:"l1",cat:"log",name:"Roz\u0142adunek palet",desc:"Rozwie\u017A materia\u0142y \u0142adowark\u0105 teleskopow\u0105.",d:1,k:"logistics",n:5},{id:"l2",cat:"log",name:"Palety na strop",desc:"Precyzyjne podawanie na wysoko\u015B\u0107 3 m.",d:3,k:"logistics",n:4,up:1,time:"wieczor"},{id:"l3",cat:"log",name:"Bariery betonowe",desc:"Koparka jako d\u017Awig: ustaw ci\u0105g barier.",d:2,k:"jersey",n:6,weather:"deszcz"}];var es=["soil","Rodzaj gruntu",{glina:"Glina (stabilna)",less:"Less / py\u0142",zwir:"\u017Bwir gliniasty",piasek:"Piasek (osypuje si\u0119)"}],ca={network:{n:"Sie\u0107 uzbrojenia",f:[["media","Rodzaj sieci",Object.fromEntries(Object.entries(Yi).map(([e,t])=>[e,t.n]))],["dn","\u015Arednica","dn"],["len","D\u0142ugo\u015B\u0107 odcinka",[6,36,3,"m"],18],["dep","G\u0142\u0119boko\u015B\u0107 posadowienia",[.6,3,.1,"m"],1.6],["slope","Spadek dna",[0,20,1,"\u2030"],5],["man","Studnie","b",0],["bend","Za\u0142amanie trasy","b",0],["haz","Kolizja z istniej\u0105c\u0105 sieci\u0105","b",0],es],st:[["tycz","Tyczenie"],["wykop","Wykop"],["pods","Podsypka"],["proba","Pr\xF3ba"],["zasyp","Zasypka"],["zag","Zag\u0119szczenie"]]},building:{n:"Budynek",f:[["type","Typ obiektu",{dom:"Dom prefabrykowany",garaz:"Gara\u017C",hala:"Hala stalowa",szkielet:"Szkielet \u017Celbetowy"}],["L","D\u0142ugo\u015B\u0107",[5,25,1,"m"],10],["W","Szeroko\u015B\u0107",[4,14,1,"m"],7],["fl","Kondygnacje",[1,5,1,""],1],["found","Fundament (dom, gara\u017C)",{lawy:"\u0141awy",plyta:"P\u0142yta"}],["fd","G\u0142\u0119boko\u015B\u0107 \u0142aw",[.5,1.4,.1,"m"],.8],["roof","Dach (dom, gara\u017C)",{dwu:"Dwuspadowy",plaski:"P\u0142aski"}],["rc","Kolor pokrycia",{"#7a2f22":"Czerwie\u0144","#3c4146":"Grafit","#5b4632":"Br\u0105z"}],es],st:[["humus","Zdj\u0119cie humusu"],["fund","Fundamenty"],["spaw","Z\u0142\u0105cza i kotwy"],["obud","Obudowa hali"]]},road:{n:"Droga",f:[["len","D\u0142ugo\u015B\u0107",[9,45,3,"m"],24],["w","Szeroko\u015B\u0107",[3,10,1,"m"],5],["dep","G\u0142\u0119boko\u015B\u0107 koryta",[.3,.8,.05,"m"],.4],["curb","Kraw\u0119\u017Cniki","b",1],es],st:[["kor","Korytowanie"]]},pit:{n:"Wykop z wywozem",f:[["l","D\u0142ugo\u015B\u0107",[4,20,.5,"m"],8],["w","Szeroko\u015B\u0107",[3,8,.5,"m"],5],["dep","G\u0142\u0119boko\u015B\u0107",[1,4,.1,"m"],2],["tank","Zbiorniki do posadowienia","b",0],es],st:[]},level:{n:"Niwelacja terenu",f:[["l","D\u0142ugo\u015B\u0107 placu",[10,40,2,"m"],22],["w","Szeroko\u015B\u0107 placu",[8,24,2,"m"],14],["bump","Nier\xF3wno\u015Bci terenu",[.2,1,.1,"m"],.5],es],st:[["zag","Zag\u0119szczenie"]]},logistics:{n:"Transport palet",f:[["n","Liczba palet",[2,8,1,""],5],["up","Podawanie na strop","b",0],es],st:[]}};function qs(e=Math.random){let t=Object.keys(ca),i=t[e()*t.length|0],r={k:i,st:{},seed:e()*9999|0};for(let[a,,s,n]of ca[i].f)if(s==="dn"){let o=Yi[r.media].dn;r.dn=o[e()*o.length|0]}else if(s==="b")r[a]=e()<.5?1:0;else if(Array.isArray(s)){let o=s[0]+(Math.min(s[1],s[0]+(s[1]-s[0])*.6)-s[0])*e();r[a]=+(Math.round(o/s[2])*s[2]).toFixed(2)}else{let o=Object.keys(s);r[a]=o[e()*o.length|0]}for(let[a]of ca[i].st)r.st[a]=e()<.7?1:0;return r.time=["rano","dzien","wieczor","noc"][e()*4|0],r.weather=["slonce","slonce","chmury","deszcz","mgla"][e()*5|0],Ys(r)}function Ys(e){if(e.k==="building"&&(e.type==="garaz"&&(e.L=Math.min(e.L,9),e.W=Math.min(e.W,7),e.fl=1),e.type==="dom"&&(e.L=oe(e.L,6,16),e.W=oe(e.W,5,10),e.fl=Math.min(e.fl,3)),e.type==="hala"&&(e.fl=1,e.L=Math.max(10,e.L),e.W=Math.max(7,e.W)),e.type==="szkielet"&&(e.L=oe(e.L,8,20),e.W=Math.max(5,e.W))),e.k==="network"){let t=Yi[e.media];t.dn.includes(+e.dn)||(e.dn=t.dn[1]||t.dn[0]),e.man&&(e.dep=Math.max(1.5,e.dep)),e.haz&&(e.dep=Math.max(1.2,e.dep)),e.len=Math.max(t.u*2,Math.round(e.len/t.u)*t.u)}return e.k==="pit"&&e.tank&&(e.dep=Math.max(1.9,e.dep),e.l=Math.max(4.5,e.l)),e.name=i_(e),e}function i_(e){switch(e.k){case"network":return`${Yi[e.media].n} DN${e.dn}, ${e.len} m`;case"building":return`${{dom:"Dom",garaz:"Gara\u017C",hala:"Hala stalowa",szkielet:"Szkielet \u017Celbetowy"}[e.type]} ${e.L} \xD7 ${e.W} m`;case"road":return`Droga ${e.len} \xD7 ${e.w} m`;case"pit":return`Wykop ${e.l} \xD7 ${e.w} \xD7 ${e.dep} m`;case"level":return`Niwelacja ${e.l} \xD7 ${e.w} m`;case"logistics":return`Transport ${e.n} palet`}return e.name||"Zlecenie"}var Co=class{constructor(t,i){this.n=i?140:320;let r=new Ps(1,0);this.m=new Fr(r,new si({roughness:1}),this.n),this.m.frustumCulled=!1,this.m.castShadow=!i,t.add(this.m),this.p=Array.from({length:this.n},()=>({l:0})),this.i=0,this.o=new Bt,this.o.scale.setScalar(0),this.o.updateMatrix();for(let o=0;o<this.n;o++)this.m.setMatrixAt(o,this.o.matrix),this.m.setColorAt(o,new Qe(1,1,1));this.c=new Qe,this.dn=i?60:140;let a=new At;this.dp=new Float32Array(this.dn*3).fill(-99),this.da=new Float32Array(this.dn*4),a.setAttribute("position",new Wt(this.dp,3)),a.setAttribute("dat",new Wt(this.da,4));let s=qa(64,64,o=>{let l=o.createRadialGradient(32,32,2,32,32,31);l.addColorStop(0,"rgba(255,255,255,.8)"),l.addColorStop(.5,"rgba(255,255,255,.28)"),l.addColorStop(1,"rgba(255,255,255,0)"),o.fillStyle=l,o.fillRect(0,0,64,64)});this.dm=new Er({transparent:!0,depthWrite:!1,uniforms:{t:{value:s},k:{value:1}},vertexShader:"attribute vec4 dat;varying vec4 vD;uniform float k;void main(){vD=dat;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=min(260.,dat.x*k*projectionMatrix[1][1]/max(.3,-p.z));}",fragmentShader:"varying vec4 vD;uniform sampler2D t;void main(){float a=texture2D(t,gl_PointCoord).a*vD.y;vec3 c=vD.z>1.5?vec3(1.,.75,.35):vD.z>.5?vec3(.2):vec3(.62,.52,.4)*vD.w;gl_FragColor=vec4(c,a);if(a<.01)discard;}"}),this.dd=Array.from({length:this.dn},()=>({l:0})),this.di=0;let n=new Td(a,this.dm);n.frustumCulled=!1,n.renderOrder=8,t.add(n),this.pts=n,this.light=1}clod(t,i,r=1,a=.3,s=1){for(let n=0;n<r;n++){let o=this.p[this.i],l=()=>Math.random()-.5;this.i=(this.i+1)%this.n,Object.assign(o,{x:t.x+l()*a,y:t.y+l()*.15,z:t.z+l()*a,vx:l()*.8,vy:-Math.random()*.8,vz:l()*.8,l:1.6,s:(i===5?.035:.025+Math.random()*.055)*s,r:Math.random()*6}),this.c.setHex(Eo[i]).multiplyScalar(.7+Math.random()*.5),this.m.setColorAt((this.i+this.n-1)%this.n,this.c),this.m.instanceColor.needsUpdate=!0}}dust(t,i=0,r=1,a=.3,s=.3){let n=this.dd[this.di];this.di=(this.di+1)%this.dn,Object.assign(n,{x:t.x+(Math.random()-.5)*.5,y:t.y,z:t.z+(Math.random()-.5)*.5,vx:(Math.random()-.5)*.5+.25,vy:s,vz:(Math.random()-.5)*.5,l:1,k:i,s:r,a,d:i===2?2.5:.6})}spark(t){for(let i=0;i<2;i++){this.dust(t,2,.05,.95,1.5+Math.random());let r=this.dd[(this.di+this.dn-1)%this.dn];r.vx=(Math.random()-.5)*3,r.vz=(Math.random()-.5)*3}}update(t,i,r){let a=!1,s=this.o;for(let n=0;n<this.n;n++){let o=this.p[n];o.l<=0||(o.l-=t,o.vy-=9.8*t,o.x+=o.vx*t,o.y+=o.vy*t,o.z+=o.vz*t,o.y<i(o.x,o.z)&&(o.l=0),s.position.set(o.x,o.y,o.z),s.rotation.set(o.r,o.r*2,0),s.scale.setScalar(o.l>0?o.s:0),s.updateMatrix(),this.m.setMatrixAt(n,s.matrix),a=!0)}a&&(this.m.instanceMatrix.needsUpdate=!0),this.dm.uniforms.k.value=r;for(let n=0;n<this.dn;n++){let o=this.dd[n];if(o.l<=0){this.da[n*4+1]=0;continue}o.l-=t*o.d,o.k===2&&(o.vy-=7*t),o.x+=o.vx*t,o.y+=o.vy*t,o.z+=o.vz*t,this.dp[n*3]=o.x,this.dp[n*3+1]=o.y,this.dp[n*3+2]=o.z;let l=n*4;this.da[l]=o.s*(o.k===2?1:1.8-o.l),this.da[l+1]=Math.max(0,o.l)*o.a,this.da[l+2]=o.k,this.da[l+3]=this.light}this.pts.geometry.attributes.position.needsUpdate=this.pts.geometry.attributes.dat.needsUpdate=!0}},Po=class{constructor(){this.vol=.6,this.eng=new Map}start(){if(this.c){this.c.resume?.();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let i=this.c=new t;this.out=i.createGain(),this.out.gain.value=this.vol;let r=i.createDynamicsCompressor();this.out.connect(r).connect(i.destination);let a=this.nb=i.createBuffer(1,i.sampleRate*2,i.sampleRate),s=a.getChannelData(0),n=0;for(let l=0;l<s.length;l++){let h=Math.random()*2-1;n=n*.96+h*.04,s[l]=h*.5+n*2}this.wind=this.noise(260,.5,.02),this.digN=this.noise(520,.7,0),this.hyd=i.createOscillator(),this.hyd.type="triangle",this.hg=i.createGain(),this.hg.gain.value=0,this.hyd.connect(this.hg).connect(this.out),this.hyd.start(),this.bp=i.createOscillator(),this.bp.type="square",this.bp.frequency.value=1180,this.bg=i.createGain(),this.bg.gain.value=0;let o=i.createBiquadFilter();o.type="lowpass",o.frequency.value=2600,this.bp.connect(o).connect(this.bg).connect(this.out),this.bp.start(),this.weld=this.noise(3800,2,0),this.dig=0}noise(t,i,r){let a=this.c,s=a.createBufferSource();s.buffer=this.nb,s.loop=!0;let n=a.createBiquadFilter();n.type="bandpass",n.frequency.value=t,n.Q.value=i;let o=a.createGain();return o.gain.value=r,s.connect(n).connect(o).connect(this.out),s.start(),{g:o.gain,f:n.frequency}}engine(t,i){let r=this.c,a=r.createGain(),s=r.createBiquadFilter();a.gain.value=0,s.type="lowpass";let n=[.5,1,1.505].map((d,u)=>{let p=r.createOscillator();return p.type=u?"sawtooth":"square",p.connect(s),p.start(),p.k=d,p}),o=r.createOscillator(),l=r.createGain();o.type="sawtooth",l.gain.value=.25;let h=r.createGain();h.gain.value=.75,o.connect(l).connect(h.gain),o.start(),s.connect(h).connect(a).connect(this.out);let c={g:a,f:s,o:n,am:o,elec:i};return this.eng.set(t,c),c}frame(t,i,r,a,s){if(!this.c)return;let n=this.c.currentTime,o=(d,u)=>d.setTargetAtTime(Number.isFinite(u)?u:0,n,.06);for(let d of i){let u=this.eng.get(d.id),p=d.on>.05;if(!p&&!u)continue;u||(u=this.engine(d.id,d.type==="zuraw"));let f=Math.hypot(d.x-a.x,d.z-a.z),y=d===r&&s.cab,g=p?d===r?.17:.17/(1+f*f*.012):0,m=u.elec?40+d.press*60:(d.type==="mini"?1.35:1)*d.rpm/60*2;u.o.forEach(x=>o(x.frequency,Math.max(20,m*x.k))),o(u.am.frequency,Math.max(6,m/2)),o(u.f.frequency,(y?230:480)+d.press*420),o(u.g.gain,g*(u.elec?.3:1)*d.on)}let l=r?r.press:0,h=r&&r.type!=="walec"?oe((l-.2)*1.3,0,1):0;o(this.hyd.frequency,340+l*520),o(this.hg.gain,h*.022),this.dig=xt(this.dig,0,7,t),o(this.digN.g,Math.min(.3,this.dig)),o(this.weld.g,s.weld?.09:0);let c=r&&r.v<-.15&&!r.fixed;o(this.bg.gain,c&&n%1<.5?.035:0),o(this.wind.g,s.cab?.01:.03)}hit(t=180,i=.18,r=.4,a="triangle"){if(!this.c)return;let s=this.c,n=s.createOscillator(),o=s.createGain(),l=s.currentTime;n.type=a,n.frequency.setValueAtTime(t,l),n.frequency.exponentialRampToValueAtTime(t*.4,l+i),o.gain.setValueAtTime(r,l),o.gain.exponentialRampToValueAtTime(.001,l+i),n.connect(o).connect(this.out),n.start(),n.stop(l+i)}clank(){this.hit(520,.22,.16,"square"),this.hit(1330,.3,.07),this.hit(110,.12,.3)}chime(t=1){(t?[523,659,784]:[300,220]).forEach((i,r)=>setTimeout(()=>this.tone(i,.25,.1),r*110))}tone(t,i,r){if(!this.c)return;let a=this.c,s=a.createOscillator(),n=a.createGain(),o=a.currentTime;s.frequency.value=t,n.gain.setValueAtTime(r,o),n.gain.exponentialRampToValueAtTime(.001,o+i),s.connect(n).connect(this.out),s.start(),s.stop(o+i)}horn(){this.tone(370,.5,.16),this.tone(466,.5,.13)}setVol(t){this.vol=t,this.out&&(this.out.gain.value=t)}reset(){for(let t of this.eng.values())t.g.gain.value=0,t.o.forEach(i=>i.stop()),t.am.stop();this.eng.clear()}};var Io=e=>Math.abs(e)<.12?0:(e-Math.sign(e)*.12)/.88,Wr=e=>Math.sign(e)*Math.pow(Math.abs(e),1.35),Lo=class{constructor(t){this.k={},this.L=[0,0],this.R=[0,0],this.look=[0,0],this.zoom=0,this.touch={L:[0,0],R:[0,0],trav:!1,aux:0,use:!1,brake:!1},this.vr=null,this.use=!1,this.lock=!1,this.el=t;let i={KeyE:"enter",KeyF:"hook",KeyC:"cam",KeyX:"mode",KeyH:"ov",KeyM:"fleet",KeyR:"reset",KeyB:"horn",KeyL:"light",Escape:"menu",KeyP:"menu",Digit1:"t1",Digit2:"t2",Digit3:"t3",KeyG:"rec"};addEventListener("keydown",s=>{s.target.closest?.("input,select,textarea")||(this.on&&["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space","Tab"].includes(s.code)&&s.preventDefault(),!s.repeat&&(this.k[s.code]=1,i[s.code]&&He.emit("btn",i[s.code]),s.code==="Tab"&&this.on&&He.emit("btn","next")))}),addEventListener("keyup",s=>{this.k[s.code]=0}),addEventListener("blur",()=>{this.k={}});let r=new Map;t.addEventListener("pointerdown",s=>{if(this.on){if(r.set(s.pointerId,[s.clientX,s.clientY]),s.pointerType==="mouse"){if(this.wantLock&&this.canLock&&!document.pointerLockElement)try{t.requestPointerLock?.()?.catch?.(()=>{})}catch{}s.button===0&&(document.pointerLockElement||!this.canLock)&&(this.mUse=!0),s.button===2&&He.emit("btn","alt")}try{t.setPointerCapture(s.pointerId)}catch{}}}),t.addEventListener("pointermove",s=>{if(document.pointerLockElement===t){this.look[0]+=s.movementX,this.look[1]+=s.movementY;return}let n=r.get(s.pointerId);if(!n)return;if(r.size===2){let[l,h]=[...r.values()],c=Math.hypot(l[0]-h[0],l[1]-h[1]),d=[...n];n[0]=s.clientX,n[1]=s.clientY;let u=Math.hypot(l[0]-h[0],l[1]-h[1]);this.zoom+=(c-u)*4;return}let o=s.pointerType==="mouse"?1.2:1.9;this.look[0]+=(s.clientX-n[0])*o,this.look[1]+=(s.clientY-n[1])*o,n[0]=s.clientX,n[1]=s.clientY});let a=s=>{r.delete(s.pointerId),this.mUse=!1};t.addEventListener("pointerup",a),t.addEventListener("pointercancel",a),t.addEventListener("contextmenu",s=>s.preventDefault()),t.addEventListener("wheel",s=>{this.zoom+=s.deltaY,s.preventDefault()},{passive:!1}),this.canLock=!!t.requestPointerLock&&matchMedia("(pointer:fine)").matches,this.pb=[],document.addEventListener("pointerlockerror",()=>{this.canLock=!1})}read(){let t=this.k,i=(x,_)=>(t[x]?1:0)-(t[_]?1:0),r=i("KeyD","KeyA"),a=i("KeyW","KeyS"),s=i("ArrowRight","ArrowLeft"),n=i("ArrowUp","ArrowDown"),o=i("KeyQ","KeyZ"),l=!!(t.ShiftLeft||t.ShiftRight),h=!!t.Space,c=0,d=!!t.KeyF||this.mUse,u=null,p=null,f=this.touch;r+=Wr(f.L[0]),a+=Wr(f.L[1]),s+=Wr(f.R[0]),n+=Wr(f.R[1]),o+=f.aux,l=l||f.trav,d=d||f.use,h=h||f.brake;for(let x of navigator.getGamepads?.()||[]){if(!x||x.mapping!=="standard")continue;r+=Wr(Io(x.axes[0])),a-=Wr(Io(x.axes[1])),s+=Wr(Io(x.axes[2])),n-=Wr(Io(x.axes[3]));let _=S=>x.buttons[S]?.pressed;_(4)&&(l=!0),c+=(x.buttons[7]?.value||0)-(x.buttons[6]?.value||0),o+=(_(14)?1:0)-(_(15)?1:0),_(5)&&(h=!0);let M={0:"hook",1:"enter",2:"mode",3:"cam",8:"fleet",9:"menu",12:"ov",10:"horn"};for(let S in M)_(S)&&!this.pb[S]&&He.emit("btn",M[S]),this.pb[S]=_(S);_(0)&&(d=!0),this.pad=!0;break}let y=this.vr;y&&(r+=y.L[0],a+=y.L[1],s+=y.R[0],n+=y.R[1],c+=y.thr,o+=y.aux,d=d||y.use,y.trav&&(l=!0,u=y.L[1],p=y.R[1]),y.steer!==null&&(r=y.steer));let g=x=>oe(x,-1,1);r=g(r),a=g(a),s=g(s),n=g(n);let m={lx:r,ly:a,rx:s,ry:n,aux:g(o),brake:h,use:d,trav:l,thr:g(a+c),steer:r,tl:0,tr:0,mx:r,my:a};return l&&(m.tl=u??g(a+r*.9),m.tr=p??g(a-r*.9),m.lx=m.ly=0,u!==null&&(m.rx=m.ry=0)),m}};function Kh(e,t){let i=e.querySelector("i"),r=null,a=1,s=0,n=0,o=(c,d)=>{t[0]=c,t[1]=-d,i.style.transform=`translate(${c*a*.62}px,${d*a*.62}px)`};e.addEventListener("pointerdown",c=>{r=c.pointerId;let d=e.getBoundingClientRect();a=d.width/2,s=d.left+a,n=d.top+a,e.setPointerCapture(r),l(c),c.preventDefault()});let l=c=>{if(c.pointerId!==r)return;let d=(c.clientX-s)/(a*.8),u=(c.clientY-n)/(a*.8),p=Math.hypot(d,u);p>1&&(d/=p,u/=p),Math.abs(d)<.1&&(d=0),Math.abs(u)<.1&&(u=0),o(d,u)};e.addEventListener("pointermove",l);let h=c=>{c.pointerId===r&&(r=null,o(0,0))};e.addEventListener("pointerup",h),e.addEventListener("pointercancel",h)}var Zi=Se(),Gt=Se(),_S=Se(),$h=new lt,Qh=e=>Math.abs(e)<.14?0:(e-Math.sign(e)*.14)/.86,ec=e=>Math.sign(e)*Math.pow(Math.abs(e),1.4),No=class{constructor(t,i,r){this.r=t,this.rig=i,this.G=r,this.on=!1,this.h={},this.pv={},this.st={L:[0,0],R:[0,0],thr:0,aux:0,use:!1,trav:!1,steer:null},this.grab={};for(let a=0;a<2;a++){let s=t.xr.getControllerGrip(a),n=t.xr.getController(a);i.add(s,n);let o=new Ae;o.box("#e2a21a",.075,.035,.1,0,0,.02,"matte",.014);for(let h=0;h<4;h++)o.box("#2a2c2f",.016,.02,.06,-.027+h*.018,-.012,-.05,"matte",.007,[-.35,0,0]);o.box("#2a2c2f",.018,.02,.05,.042,.004,-.012,"matte",.007,[0,-.6,0]),o.cyl("#e45a12",.036,.07,0,0,.1,"z","matte",12),o.build(s,!1);let l=new pt(new oi(.002,.001,2,6),new $t({color:16765952,transparent:!0,opacity:.6}));l.rotation.x=-Math.PI/2,l.position.z=-1,l.visible=!1,n.add(l),n.addEventListener("connected",h=>{let c=h.data.handedness||(a?"right":"left");this.h[c]={g:s,t:n,l,s:h.data}}),n.addEventListener("disconnected",()=>{for(let h in this.h)this.h[h].t===n&&delete this.h[h]})}this.pc=document.createElement("canvas"),this.pc.width=512,this.pc.height=320,this.pt=new Ar(this.pc),this.pt.colorSpace=Ht,this.panel=new pt(new vi(.24,.15),new $t({map:this.pt,toneMapped:!1})),this.panel.visible=!1,this.mc=document.createElement("canvas"),this.mc.width=1024,this.mc.height=768,this.mt=new Ar(this.mc),this.mt.colorSpace=Ht,this.menu=new pt(new vi(1.1,.825),new $t({map:this.mt,toneMapped:!1,depthTest:!1,transparent:!0})),this.menu.renderOrder=50,this.menu.visible=!1,i.add(this.menu),this.dot=new pt(new wi(.008,8,8),new $t({color:1118481,depthTest:!1})),this.dot.renderOrder=51,this.menu.add(this.dot),t.xr.addEventListener("sessionstart",()=>{this.on=!0,this.needCal=12,He.emit("vr",!0)}),t.xr.addEventListener("sessionend",()=>{this.on=!1,this.menu.visible=!1,this.panel.visible=!1,He.emit("vr",!1)})}async enter(){let t=await navigator.xr.requestSession("immersive-vr",{optionalFeatures:["local-floor","bounded-floor","hand-tracking"]});this.r.xr.setReferenceSpaceType("local-floor"),this.r.xr.setFoveation?.(1),await this.r.xr.setSession(t)}exit(){this.r.xr.getSession()?.end()}pulse(t,i){for(let r in this.h)this.h[r].s.gamepad?.hapticActuators?.[0]?.pulse?.(oe(t,0,1),i)}hand(t,i){let r=this.h[t];return r?r.g.getWorldPosition(i):null}poll(t){let i=this.st;Object.assign(i,{thr:0,aux:0,use:!1,trav:!1,steer:null}),i.L=[0,0],i.R=[0,0];let r={};for(let l of["left","right"]){let h=this.h[l]?.s.gamepad;if(!h)continue;let c=h.axes.length>3?[h.axes[2],h.axes[3]]:[h.axes[0]||0,h.axes[1]||0],d=[ec(Qh(c[0])),-ec(Qh(c[1]))],u=f=>!!h.buttons[f]?.pressed,p=h.buttons[0]?.value||0;l==="left"?i.L=d:i.R=d,r[l]={tr:p,grip:u(1),st:u(3),a:u(4),b:u(5)}}let a=r.left||{},s=r.right||{},n=this.pv,o=(l,h)=>{let c=h&&!n[l];return n[l]=h,c};if(o("x",a.a)&&this.toggleMenu(),this.menu.visible)return this.point(o("tr",(s.tr||0)>.5)||o("tl",(a.tr||0)>.5)),i.L=[0,0],i.R=[0,0],i;if(o("A",s.a)&&He.emit("btn","hook"),o("B",s.b)&&He.emit("btn","enter"),o("Y",a.b)&&He.emit("btn","mode"),o("rs",s.st)&&He.emit("btn","ov"),o("ls",a.st)&&(this.needCal=1),i.use=!!s.a||!t&&(s.tr||0)>.5,!t&&o("ut",(s.tr||0)>.5)&&He.emit("btn","tool"),t)t.type==="koparka"||t.type==="mini"?i.trav=(a.tr||0)>.4:!t.fixed&&!t.dep&&(i.thr=(s.tr||0)-(a.tr||0)),this.levers(t,a,s,i),s.grip&&!this.grab.right&&!(a.tr>.4)&&(i.aux=-i.R[0],i.R=[0,i.R[1]]);else{this.grab={};let l=i.R[0];Math.abs(l)>.6&&!n.turn?(n.turn=1,He.emit("snap",-Math.sign(l)*30*Ue)):Math.abs(l)<.3&&(n.turn=0),i.R=[0,0]}return i}levers(t,i,r,a){let s=t.cab.levers,n=t.cab.g;for(let[o,l]of[["left",i],["right",r]]){let h=this.hand(o,Zi);if(!h)continue;if(!l.grip){delete this.grab[o];continue}let c=this.grab[o];if(!c){for(let d of["L","R"]){let u=s[d];if(u&&(Gt.copy(u.grip),u.localToWorld(Gt),Gt.distanceTo(h)<.15)){c={n:d,o:n.worldToLocal(h.clone())};break}}if(!c&&s.wheelG&&(Gt.copy(h),s.wheelG.worldToLocal(Gt),Gt.length()<.3&&(c={n:"W",a:Math.atan2(Gt.x,-Gt.z),t:this.ws||0})),c)this.grab[o]=c,this.pulse(.5,40);else continue}if(c.n==="W"){Gt.copy(h),s.wheelG.worldToLocal(Gt);let d=Math.atan2(Gt.x,-Gt.z),u=d-c.a;u>Math.PI&&(u-=2*Math.PI),u<-Math.PI&&(u+=2*Math.PI),c.a=d,c.t=oe(c.t+u/2.4,-1,1),this.ws=c.t,a.steer=c.t}else{Gt.copy(h),n.worldToLocal(Gt).sub(c.o);let d=[oe(Gt.x/.085,-1,1),oe(-Gt.z/.085,-1,1)].map(u=>ec(Qh(u)));c.n==="L"?a.L=d:a.R=d}}a.steer===null&&(this.ws=0)}toggleMenu(t){let i=t??!this.menu.visible;this.menu.visible=i;for(let r in this.h)this.h[r].l.visible=i;if(i){this.page("main");let r=this.G.eyePos(),a=r.y;Zi.copy(r.p),Gt.set(-Math.sin(a),0,-Math.cos(a)),Zi.addScaledVector(Gt,.95),Zi.y-=.08,this.rig.updateMatrixWorld(!0),this.rig.worldToLocal(Zi),this.menu.position.copy(Zi),this.menu.lookAt(r.p)}}page(t){let i=this.G.vrPage(t);this.title=i.t,this.it=i.i,this.hov=-1,this.draw()}draw(){let t=this.mc.getContext("2d");t.fillStyle="#ffd400",t.fillRect(0,0,1024,768),t.strokeStyle="#111",t.lineWidth=10,t.strokeRect(14,14,996,740),t.fillStyle="#111",t.font='800 46px "Barlow Condensed",Arial',t.textAlign="left",t.fillText(this.title,48,78,930),t.fillRect(48,96,928,4);let i=this.it.length,r=i>7,a=r?Math.ceil(i/2):i,s=Math.min(r?124:96,620/a);this.rc=this.it.map((n,o)=>[r?48+o%2*470:48,118+(r?o/2|0:o)*s,r?458:928,s-10]),this.it.forEach((n,o)=>{let l=this.rc[o];t.fillStyle=o===this.hov?"#111":"#fff3a8",t.fillRect(...l),t.fillStyle=o===this.hov?"#ffd400":"#111",t.font=`600 ${Math.min(34,s*.44)}px "Barlow",Arial`,t.fillText(n.t,l[0]+20,l[1]+l[3]*.65,l[2]-40)}),this.mt.needsUpdate=!0}point(t){let i=null;for(let a of["right","left"]){let s=this.h[a];if(!s||(s.t.getWorldPosition(Zi),s.t.getWorldDirection(Gt).negate(),$h.copy(this.menu.matrixWorld).invert(),Zi.applyMatrix4($h),Gt.transformDirection($h),Math.abs(Gt.z)<.01))continue;let n=-Zi.z/Gt.z;if(n<0)continue;let o=Zi.x+Gt.x*n,l=Zi.y+Gt.y*n;if(Math.abs(o)<.56&&Math.abs(l)<.43){i=[o,l];break}}this.dot.visible=!!i;let r=-1;if(i){this.dot.position.set(i[0],i[1],.001);let a=(i[0]/1.1+.5)*1024,s=(.5-i[1]/.825)*768;r=this.rc.findIndex(n=>a>n[0]&&a<n[0]+n[2]&&s>n[1]&&s<n[1]+n[3])}r!==this.hov&&(this.hov=r,this.draw(),r>=0&&this.pulse(.2,15)),t&&r>=0&&(this.pulse(.6,30),this.it[r].f())}hud(t){let i=this.h.left;i&&this.panel.parent!==i.g&&(i.g.add(this.panel),this.panel.position.set(0,.09,.03),this.panel.rotation.x=-.75),this.panel.visible=!!i&&!this.menu.visible;let r=this.pc.getContext("2d");r.fillStyle="#14181b",r.fillRect(0,0,512,320),r.fillStyle="#ffd400",r.fillRect(0,0,512,52),r.fillStyle="#111",r.font='700 28px "Barlow Condensed",Arial',r.fillText(t.t,14,36,484),r.fillStyle="#fff",r.font="600 24px Arial";let a=86,s="";for(let n of t.d.split(" "))r.measureText(s+n).width>480&&(r.fillText(s,14,a),a+=29,s=""),s+=n+" ";r.fillText(s,14,a),r.fillStyle="#39444b",r.fillRect(14,160,484,18),r.fillStyle="#59c36a",r.fillRect(14,160,484*t.p,18),a=212,t.rows.slice(0,4).forEach(([n,o],l)=>{let h=14+l%2*246,c=208+(l/2|0)*58;r.fillStyle="#93a4ad",r.font="19px Arial",r.fillText(n,h,c),r.fillStyle="#fff",r.font="700 26px Arial",r.fillText(o,h,c+27)}),this.pt.needsUpdate=!0}};var jp="placbudowy-pl-",Xp="ABCDEFGHJKLMNPRSTUWXYZ23456789",zo=class{constructor(t={}){this.cfg=t,this.conns=new Map,this.role=null,this.id=0,this.voice=!1}async lib(){window.Peer||await new Promise((t,i)=>{let r=document.createElement("script");r.src=new URL("../vendor/peerjs.min.js",import.meta.url),r.onload=t,r.onerror=()=>i(new Error("Nie uda\u0142o si\u0119 wczyta\u0107 modu\u0142u online.")),document.head.append(r)})}peer(t){return new Promise((i,r)=>{let a=new window.Peer(t,{debug:0,...this.cfg}),s=setTimeout(()=>{a.destroy(),r(new Error("Serwer \u0142\u0105cz\u0105cy nie odpowiada. Sprawd\u017A internet i spr\xF3buj ponownie."))},15e3);a.on("open",()=>{clearTimeout(s),i(a)}),a.on("error",n=>{clearTimeout(s),a.open?this.perr?.(n):r(new Error(n.type==="unavailable-id"?"zajete":"B\u0142\u0105d po\u0142\u0105czenia: "+n.type))}),a.on("disconnected",()=>{a.destroyed||setTimeout(()=>{try{a.reconnect()}catch{}},1500)}),a.on("call",n=>{n.answer(this.mic||void 0),this.audio(n)})})}async host(){await this.lib();for(let t=0;t<4;t++){this.code=Array.from({length:5},()=>Xp[Math.random()*Xp.length|0]).join("");try{this.p=await this.peer(jp+this.code);break}catch(i){if(i.message!=="zajete"||t===3)throw i}}return this.role="host",this.id=0,this.nx=1,this.p.on("connection",t=>{t.on("open",()=>{if(this.conns.size>=3){t.send({t:"full"}),setTimeout(()=>t.close(),500);return}let i=this.nx++;t.pid=i,this.conns.set(i,t),t.send({t:"you",id:i}),this.wire(t)})}),this.code}async join(t){await this.lib(),this.code=t.trim().toUpperCase(),this.p=await this.peer(void 0),await new Promise((i,r)=>{let a=setTimeout(()=>r(new Error("Brak odpowiedzi pokoju. Sprawd\u017A kod albo sie\u0107.")),15e3);this.perr=n=>{n.type==="peer-unavailable"&&(clearTimeout(a),r(new Error("Nie ma pokoju o kodzie "+this.code+".")))};let s=this.p.connect(jp+this.code,{reliable:!0,serialization:"binary"});s.on("open",()=>{let n=o=>{o?.t==="you"&&(clearTimeout(a),s.off("data",n),this.id=o.id,s.pid=0,this.conns.set(0,s),this.role="guest",this.wire(s),i()),o?.t==="full"&&(clearTimeout(a),r(new Error("Pok\xF3j jest pe\u0142ny (4 osoby).")))};s.on("data",n)})}).catch(i=>{throw this.leave(),i})}wire(t){t.on("data",r=>{if(!r||typeof r!="object")return;let a=this.role==="host"?t.pid:r.from??0;if(this.role==="host"&&!r.to&&(r.from=t.pid,r.t!=="own"))for(let[s,n]of this.conns)s!==t.pid&&n.open&&n.send(r);He.emit("net",r,a)});let i=()=>{this.conns.has(t.pid)&&(this.conns.delete(t.pid),He.emit("netleft",t.pid),this.role==="host"?this.send({t:"left",id:t.pid}):this.leave())};t.on("close",i),t.on("error",i),t.on("iceStateChanged",r=>{(r==="failed"||r==="closed")&&i()}),this.role==="host"&&He.emit("netjoin",t.pid)}get on(){return this.role&&this.conns.size>0}send(t,i){if(this.role){if(i!==void 0){let r=this.conns.get(i);r?.open&&r.send(t);return}for(let r of this.conns.values())r.open&&r.send(t)}}busy(){for(let t of this.conns.values())if((t.dataChannel?.bufferedAmount||0)>4e5)return!0;return!1}audio(t){t.on("stream",i=>{let r=this.au||={},a=r[t.peer];a||(a=r[t.peer]=document.createElement("audio"),a.autoplay=!0,document.body.append(a)),a.srcObject=i,a.play?.().catch(()=>{})}),(this.calls||=[]).push(t)}async talk(t){if(!t){this.mic?.getTracks().forEach(i=>i.enabled=!1),this.voice=!1;return}this.mic||(this.mic=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0}})),this.mic.getTracks().forEach(i=>i.enabled=!0),this.voice=!0;for(let i of this.conns.values())if(!i.called){i.called=1;let r=this.p.call(i.peer,this.mic);r&&this.audio(r)}}leave(){let t=this.role;this.role=null,this.mic?.getTracks().forEach(i=>i.stop()),this.mic=null,this.voice=!1;for(let i of this.conns.values())i.close();this.conns.clear(),this.p?.destroy(),this.p=null,Object.values(this.au||{}).forEach(i=>i.remove()),this.au={},t&&He.emit("netend")}};var Zs=e=>String(e).replace(/(\d)\.(\d)/g,"$1,$2"),Xe=e=>document.getElementById(e),ge=(e,t,i)=>{let r=document.createElement(e);return t&&(r.className=t),i!==void 0&&(r.textContent=i),r},ri=(()=>{let e={};try{e=JSON.parse(localStorage.getItem("placbudowy")||"{}")}catch{}return e.stars||={},e.set||={},{d:e,put(){try{localStorage.setItem("placbudowy",JSON.stringify(e))}catch{}}}})(),Uo=class{constructor(t){this.app=t,this.tab="jobs",this.gen=ri.d.gen||Ys({k:"network",media:"wod",dn:160,len:18,dep:1.6,slope:5,man:0,bend:0,haz:0,soil:"less",time:"dzien",weather:"slonce",st:{tycz:1,wykop:1,pods:1,proba:1,zasyp:1,zag:1}}),Xe("tabs").onclick=i=>{let r=i.target.dataset.t;r&&(this.tab=r,this.show())},document.querySelectorAll("[data-b]").forEach(i=>i.onclick=()=>{He.emit("btn",i.dataset.b),Xe("c").focus({preventScroll:!0})}),this.map=Xe("map").getContext("2d"),this.mi=this.map.createImageData(96,96),this.mc=document.createElement("canvas"),this.mc.width=this.mc.height=96,He.on("ui",()=>{Xe("board").hidden||this.show()})}board(t){Xe("board").hidden=!t,Xe("hud").hidden=t,t&&this.show()}show(){let t=Xe("pane"),i=Xe("foot"),r=this.app,a=this.last===this.tab,s=t.scrollTop;this.last=this.tab,t.textContent="",i.textContent="";for(let l of Xe("tabs").children)l.setAttribute("aria-selected",l.dataset.t===this.tab);let n=(l,h,c)=>{let d=ge("button","btn"+(c?" o":""),l);return d.onclick=h,i.append(d),d},o=r.net.role==="guest";if(r.playing&&n("Wr\xF3\u0107 na budow\u0119",()=>r.resume()),this.tab==="jobs"){o&&t.append(ge("div","note","Zlecenie wybiera gospodarz pokoju. Gdy je uruchomi, do\u0142\u0105czysz automatycznie."));for(let[l,h]of Wp){t.append(ge("h2","",h));for(let c of Xs.filter(d=>d.cat===l)){let d=ge("button","job"),u=ri.d.stars[c.id]||0;d.append(ge("b","",c.name));let p=ge("i"),f=ge("div","dif");f.title="Trudno\u015B\u0107 "+c.d+" z 5";for(let y=0;y<5;y++)f.append(ge("s",y<c.d?"f":""));p.append(f,u?`Ocena ${u}/3`:"Nowe"),d.append(p,ge("span","",c.desc)),d.disabled=o,d.onclick=()=>r.play(c),t.append(d)}}o||(n("Losowe zlecenie",()=>r.play(qs())),n("Swobodna budowa",()=>r.play({k:"sandbox",name:"Swobodna budowa"}),1))}if(this.tab==="gen"){let l=this.gen,h=ca[l.k],c=(u,p,f,y)=>{let g=ge("div","row"),m=ge("label","",p);if(m.htmlFor="g_"+u,g.append(m),f==="dn"&&(f=Object.fromEntries(Yi[l.media].dn.map(x=>[x,"DN"+x+" mm"]))),f==="b"&&(f={1:"Tak",0:"Nie"}),l[u]===void 0&&(l[u]=y??(Array.isArray(f)?f[0]:isNaN(Object.keys(f)[0])?Object.keys(f)[0]:+Object.keys(f)[0])),Array.isArray(f)){let x=ge("div","rng"),_=ge("input"),M=ge("output");_.type="range",[_.min,_.max,_.step]=f,_.value=l[u],_.id="g_"+u;let S=()=>{M.textContent=(+_.value).toLocaleString("pl")+" "+f[3]};S(),_.oninput=()=>{l[u]=+_.value,S(),this.sum()},x.append(_,M),g.append(x)}else{let x=ge("select");x.id="g_"+u;for(let _ in f){let M=ge("option","",f[_]);M.value=_,x.append(M)}u==="found"||u==="roof"||u==="soil"||u==="type"||u==="media"||u==="k"||u==="time"||u==="weather"||u==="rc"?x.value=l[u]:x.value=String(+l[u]),x.onchange=()=>{let _=x.value;if(l[u]=isNaN(_)?_:+_,u==="k"){this.gen={k:_,st:{},time:l.time,weather:l.weather};for(let[M]of ca[_].st)this.gen.st[M]=M==="humus"?0:1}u==="media"&&(l.dep=Yi[_].dep,l.dn=Yi[_].dn[1]||Yi[_].dn[0]),(u==="k"||u==="media"||u==="type")&&this.show(),this.sum()},g.append(x)}t.append(g)};t.append(ge("h2","","Parametry obiektu")),c("k","Rodzaj rob\xF3t",Object.fromEntries(Object.entries(ca).map(([u,p])=>[u,p.n])));for(let[u,p,f,y]of h.f)c(u,p,f,y);if(h.st.length){t.append(ge("h2","","Zakres prac"));let u=ge("div","chk");for(let[p,f]of h.st){let y=ge("label"),g=ge("input");g.type="checkbox",g.id="gs_"+p,l.st[p]??=1,g.checked=!!l.st[p],g.onchange=()=>{l.st[p]=g.checked?1:0,this.sum()},y.append(g,f),u.append(y)}t.append(u)}t.append(ge("h2","","Warunki")),c("time","Pora dnia",Object.fromEntries(Object.entries(_o).map(([u,p])=>[u,p.name]))),c("weather","Pogoda",Object.fromEntries(Object.entries(Mo).map(([u,p])=>[u,p.name])));let d=ge("div","note");d.id="gsum",t.append(d),this.sum(),n("Rozpocznij zlecenie",()=>{let u=Ys({...l,st:{...l.st},seed:Math.random()*9999|0});ri.d.gen=u,ri.put(),r.play(u)}).disabled=o,n("Wylosuj parametry",()=>{this.gen=qs(),this.show()},1)}if(this.tab==="net"&&this.netPane(t,n),this.tab==="set"){let l=L.set,h=(u,p)=>{let f=ge("div","row");f.append(ge("label","",u),p),t.append(f)},c=(u,p,f)=>{let y=ge("select");for(let g in u){let m=ge("option","",u[g]);m.value=g,y.append(m)}return y.value=p,y.onchange=()=>{f(y.value),ri.d.set={...L.set},ri.put()},y},d=(u,p,f,y,g)=>{let m=ge("div","rng"),x=ge("input");return x.type="range",x.min=u,x.max=p,x.step=f,x.value=y,x.oninput=()=>{g(+x.value),ri.d.set={...L.set},ri.put()},m.append(x),m};t.append(ge("h2","","Obs\u0142uga")),h("Uk\u0142ad dr\u0105\u017Ck\xF3w koparki",c({1:"ISO (europejski)",0:"SAE (ameryka\u0144ski)"},l.iso?1:0,u=>l.iso=+u)),h("Tempo rob\xF3t ziemnych",c({1:"Realistyczne",1.5:"Wywa\u017Cone",2.5:"Szybkie (wi\u0119kszy urobek)"},l.tempo,u=>{l.tempo=+u,r.toast("Tempo zmieni si\u0119 od nast\u0119pnego zlecenia.")})),h("Pomoc przy monta\u017Cu",c({0:"Linka naprowadzaj\u0105ca",1:"Brak, pe\u0142ny realizm"},l.hard?1:0,u=>l.hard=+u)),h("Czu\u0142o\u015B\u0107 widoku",d(.3,2.5,.1,l.sens,u=>l.sens=u)),t.append(ge("h2","","Obraz i d\u017Awi\u0119k")),h("Jako\u015B\u0107 grafiki",c({auto:"Automatyczna",low:"Niska",mid:"\u015Arednia",high:"Wysoka"},l.q,u=>{l.q=u,r.toast("Jako\u015B\u0107 zmieni si\u0119 po ponownym wczytaniu strony.")})),h("G\u0142o\u015Bno\u015B\u0107",d(0,1,.05,l.vol,u=>{l.vol=u,r.snd.setVol(u)}))}this.tab==="keys"&&this.keysPane(t),this.app.vrOk&&n("Wejd\u017A do VR",()=>r.enterVR()),a?t.scrollTop=s:t.scrollTop=0}sum(){let t=Xe("gsum");if(!t)return;let i=Ys({...this.gen,st:{...this.gen.st}}),r="";i.k==="network"&&(r=` Wykop: ok. ${(i.len*(i.dn>225||i.dep>1.9?1.4:.6)*i.dep).toFixed(0)} m\xB3 gruntu.`),i.k==="pit"&&(r=` Wykop: ok. ${(i.l*i.w*i.dep).toFixed(0)} m\xB3 gruntu.`),i.k==="building"&&i.type!==this.gen.type&&(r=""),t.textContent=Zs(i.name)+"."+r+(i.k==="building"?` Wymiary dopasuj\u0119 do typu obiektu: ${i.L} \xD7 ${i.W} m, kondygnacje: ${i.fl}.`:"")}netPane(t,i){let{net:r,app:a}={net:this.app.net,app:this.app};if(!a.hosted){t.append(ge("h2","","Gra ze znajomym"),ge("div","note","Ten podgl\u0105d dzia\u0142a w ramce, kt\xF3ra blokuje po\u0142\u0105czenia mi\u0119dzy graczami. Tryb online i gogle VR dzia\u0142aj\u0105 w wersji gry otwartej pod w\u0142asnym adresem."));return}let s=ge("div","row"),n=ge("input");n.type="text",n.maxLength=16,n.value=ri.d.name||"",n.placeholder="np. Majster",n.id="nname",n.oninput=()=>{ri.d.name=n.value,ri.put()};let o=ge("label","","Twoje imi\u0119 w grze");if(o.htmlFor="nname",s.append(o,n),t.append(ge("h2","","Gra ze znajomym"),s),r.role){if(r.role==="host"){t.append(ge("h2","","Kod pokoju"),ge("div","code",r.code));let h=ge("button","btn","Kopiuj link dla znajomego");h.style.width="100%",h.onclick=async()=>{let c=location.origin+location.pathname+"?pokoj="+r.code;try{await navigator.clipboard.writeText(c),h.textContent="Skopiowano"}catch{h.textContent=c}},t.append(h)}else t.append(ge("div","note","Jeste\u015B w pokoju "+r.code+". Czekaj, a\u017C gospodarz uruchomi zlecenie."));t.append(ge("h2","","Na budowie"));let l=ge("table","keys");for(let h of[{n:(ri.d.name||"Ja")+" (Ty)"},...a.others.values()]){let c=ge("tr");c.append(ge("td","",h.n||"Gracz"),ge("td","",h.m>=0&&L.mach[h.m]?L.mach[h.m].model:h.n?.endsWith("(Ty)")?"":"pieszo")),l.append(c)}t.append(l),i(r.voice?"Wycisz mikrofon":"W\u0142\u0105cz rozmow\u0119 g\u0142osow\u0105",()=>a.voice(),1),i("Opu\u015B\u0107 pok\xF3j",()=>{r.leave(),this.show()},1)}else{t.append(ge("h2","","Mam kod pokoju"));let l=ge("div","row"),h=ge("input");h.type="text",h.maxLength=5,h.id="ncode",h.style.textTransform="uppercase",h.placeholder="np. K7RTB",h.value=this.pre||"",h.setAttribute("aria-label","Kod pokoju");let c=ge("button","btn","Do\u0142\u0105cz");c.onclick=()=>a.netJoin(h.value,c),l.append(h,c),t.append(l,ge("div","note","Utw\xF3rz pok\xF3j i wy\u015Blij znajomemu kod albo link. Do pokoju wejd\u0105 maksymalnie 4 osoby, ka\u017Cda na dowolnym urz\u0105dzeniu."));let d=i("Utw\xF3rz pok\xF3j",()=>a.netHost(d))}}keysPane(t){let i=(a,s)=>{t.append(ge("h2","",a));let n=ge("table","keys");for(let[o,l]of s){let h=ge("tr");h.append(ge("td","",o),ge("td","",l)),n.append(h)}t.append(n)};i("Komputer",[["Mysz","rozgl\u0105danie, k\xF3\u0142ko: odleg\u0142o\u015B\u0107 kamery"],["E","wsi\u0105d\u017A / wysi\u0105d\u017A"],["G","przejd\u017A do zalecanej maszyny lub zadania"],["Tab lub M","nast\u0119pna maszyna / lista maszyn"],["C","kamera: kabina, zewn\u0119trzna, hak"],["H","kolorowy pomiar geodezyjny"],["F (przytrzymaj pieszo)","wykonaj czynno\u015B\u0107: zgrzew, palik, pr\xF3ba"],["1, 2, 3 pieszo","r\u0119ce, \u0142opata, zag\u0119szczarka p\u0142ytowa"],["R","postaw maszyn\u0119 na miejscu startu"],["P","menu i pauza"],["Pad","oba dr\u0105\u017Cki dzia\u0142aj\u0105 jak w kabinie, LB: jazda kopark\u0105"]]);let r=L.me?.m;for(let a of[r,...L.mach.filter(s=>s!==r)].filter(Boolean).filter((s,n,o)=>o.findIndex(l=>l.type===s.type)===n))i(a.model,a.help().map(s=>[s[0]||"Wskaz\xF3wka",s[1]]));i("Telefon",[["Lewy i prawy dr\u0105\u017Cek","jak dr\u0105\u017Cki w kabinie"],["Jazda","lewy dr\u0105\u017Cek steruje g\u0105sienicami"],["Palec na ekranie","rozgl\u0105danie, dwa palce: odleg\u0142o\u015B\u0107 kamery"]]),i("Gogle VR (Pico 4, Quest)",[["Ga\u0142ki","lewy i prawy joystick maszyny"],["Boczny przycisk przy dr\u0105\u017Cku","chwy\u0107 prawdziwy dr\u0105\u017Cek lub kierownic\u0119"],["Lewy spust + ga\u0142ki","jazda kopark\u0105, ka\u017Cda ga\u0142ka to jedna g\u0105sienica"],["Spusty","pojazdy ko\u0142owe: prawy gaz, lewy wstecz"],["A","zawiesie, pompa, czynno\u015B\u0107 pieszo"],["B","wsi\u0105d\u017A / wysi\u0105d\u017A"],["X","menu w goglach"],["Y","funkcja maszyny"],["Prawy uchwyt + ga\u0142ka","obr\xF3t \u0142adunku, pochylenie wide\u0142"],["Wci\u015Bnij lew\u0105 ga\u0142k\u0119","wy\u015Brodkuj pozycj\u0119 w kabinie"]])}help(t){let i=Xe("help");i.textContent="";let r=t?t.help():[["WSAD","chodzenie"],["E","wsi\u0105d\u017A do maszyny obok"],["F","przytrzymaj: czynno\u015B\u0107"],["1 2 3","r\u0119ce / \u0142opata / zag\u0119szczarka"]];for(let[s,n]of r){let o=ge("div");s&&o.append(ge("kbd","",s)),o.append(n),i.append(o)}let a=ge("div");a.append(ge("kbd","","E"),t?"wysi\u0105d\u017A":""," "),t&&i.append(a)}dash(t,i){let r=Xe("dash");if(!t){this.dm!==i&&(r.textContent="",r.append(ge("h3","",i)),this.dm=i);return}let a=t.info();this.dm!==t&&(r.textContent="",r.append(ge("h3","",t.model)),this.dv=a.map(()=>{let s=ge("div"),n=ge("b"),o=ge("span");return s.append(n,o),r.append(s),[n,o]}),this.dm=t),a.forEach(([s,n],o)=>{n=Zs(n),this.dv[o][0].textContent!==n&&(this.dv[o][0].textContent=n),this.dv[o][1].textContent!==s&&(this.dv[o][1].textContent=s)})}task(t,i,r,a,s,n,o){let l=(h,c)=>{c=Zs(c),Xe(h).textContent!==c&&(Xe(h).textContent=c)};l("tn",r?`Etap ${i+1} z ${r}`:a?"Po odbiorze":"Tryb swobodny"),l("tt",n+(o?`, szkody ${o}`:"")),l("th",t?t.t:a?"Zlecenie odebrane":"Buduj, co chcesz"),l("td",t?t.d:a?"Nast\u0119pne zlecenie wybierzesz w menu.":"Wszystkie maszyny s\u0105 do dyspozycji."),Xe("tb").style.width=(s*100).toFixed(1)+"%"}fleet(t){let i=Xe("fleet");i.textContent="";let r=t.stage,a=(s,n,o)=>{let l=ge("button");l.append(ge("span","",s)),n&&l.append(ge("small","",n)),l.onclick=o,i.append(l)};L.me.m&&a("Wysi\u0105d\u017A","",()=>{t.exit(),i.hidden=!0});for(let s of L.mach){if(s===L.me.m)continue;let n=s.owner!==null&&s.owner!==t.net.id&&t.others.get(s.owner);a(s.model,n?n.n:s.auto?"w trasie":r?.rec===s.type?"zalecana":"",()=>{if(n)return t.toast("W tej maszynie siedzi "+n.n+".");s.auto||(t.enter(s),i.hidden=!0)})}t.M&&!t.M.free&&t.net.role!=="guest"&&a("Pomi\u0144 ten etap","\u221210 pkt",()=>{t.skip(),i.hidden=!0})}minimap(t,i,r,a){let s=this.mi.data;for(let u=0;u<96;u++)for(let p=0;p<96;p++){let f=(u*4+2)*Pe+p*4+2,y=t.top(f),g=(u*96+p)*4,m=t.T[f],x=oe(1+(y-t.top(f+4))*.9+y*.16,.45,1.6),_=[[92,118,58],[134,92,56],[122,84,52],[214,186,128],[150,150,152],[200,200,196],[60,60,62]][m];s[g]=_[0]*x,s[g+1]=_[1]*x,s[g+2]=_[2]*x,s[g+3]=255}this.mc.getContext("2d").putImageData(this.mi,0,0);let o=this.map;o.imageSmoothingEnabled=!1,o.drawImage(this.mc,0,0,192,192);let l=(u,p)=>[(u+at)*2,(p+at)*2];o.fillStyle="#e8e8e4";for(let u of L.items){let[p,f]=l(u.pos.x,u.pos.z);o.save(),o.translate(p,f),o.rotate(-u.yaw),o.fillStyle=u.done?"#ffffff":"#c9d3da",o.fillRect(-u.l,-Math.max(1,u.w),u.l*2,Math.max(2,u.w*2)),o.restore()}for(let u of L.mach){let[p,f]=l(u.x,u.z);o.fillStyle=u===i.m?"#fff":"#ffd400",o.beginPath(),o.arc(p,f,5,0,7),o.fill(),o.lineWidth=1.5,o.strokeStyle="#111",o.stroke()}for(let u of a.values())if(u.p){let[p,f]=l(u.p[0],u.p[2]);o.fillStyle="#3aa0ff",o.beginPath(),o.arc(p,f,5,0,7),o.fill(),o.stroke()}let h=r?.goals.find(u=>!u.done)?.where?.();if(h){let[u,p]=l(h[0],h[1]);o.strokeStyle="#d8371f",o.lineWidth=3,o.strokeRect(u-6,p-6,12,12)}let[c,d]=l(L.eye.x,L.eye.z);o.save(),o.translate(c,d),o.rotate(-L.eyeYaw),o.fillStyle="#111",o.beginPath(),o.moveTo(0,-11),o.lineTo(6,6),o.lineTo(-6,6),o.fill(),o.fillStyle="#fff",o.beginPath(),o.moveTo(0,-7),o.lineTo(3.4,4),o.lineTo(-3.4,4),o.fill(),o.restore()}toast(t,i){t=Zs(t);let r=Xe("toast"),a=ge("div",i?"bad":"",t);if(![...r.children].some(s=>s.textContent===t)){for(r.append(a);r.children.length>3;)r.firstChild.remove();setTimeout(()=>a.remove(),3600)}}end(t,i){let r=Xe("ends");r.textContent="",r.hidden=!1;let a=ge("div","tab"),s=ge("div","in");a.append(s),r.append(a),s.append(ge("h2","","Odbi\xF3r rob\xF3t"),ge("div","",Zs(t.name)));let n=ge("div","stars");n.setAttribute("aria-label",`Ocena ${t.stars} z 3`),n.innerHTML=[0,1,2].map(d=>`<svg viewBox="0 0 24 24"><path d="M12 2l3 6.6 7 .8-5.2 4.8 1.5 7L12 17.6 5.700 21.200l1.500-7L2 9.400l7-.8z" fill="${d<t.stars?"#141414":"none"}" stroke="#141414" stroke-width="1.6"/></svg>`).join(""),s.append(n);let o=ge("table","keys");for(let[d,u]of t.rows){let p=ge("tr");p.append(ge("td","",d),ge("td","",u)),o.append(p)}s.append(o);let l=ge("div","foot");l.style.margin="14px 0 0",l.style.padding="14px 0 0";let h=ge("button","btn","Wybierz nast\u0119pne zlecenie"),c=ge("button","btn o","Zosta\u0144 na budowie");h.onclick=()=>{r.hidden=!0,i.toMenu()},c.onclick=()=>{r.hidden=!0},l.append(h,c),s.append(l),h.focus()}};var st=Se(),ut=Se(),Ft=Se(),Cr=new ii,Do=new ii,da=new Di(0,0,0,"YXZ"),Oo=Se(0,1,0),ko=new URLSearchParams(location.search),qp=navigator.userAgent,jr=matchMedia("(pointer:coarse)").matches||ko.has("touch"),r_=/Pico|Quest|OculusBrowser/i.test(qp),Js=async(e,t)=>{Xe("lt").textContent=e,Xe("lb").style.width=t+"%",await new Promise(i=>setTimeout(i,16))},tc=class{async init(){L.set={iso:1,hard:0,sens:1,q:"auto",vol:.6,tempo:1.5,...ri.d.set};let t=L.set.q;ko.get("q")&&(t=ko.get("q")),t==="auto"&&(t=r_||/Android|iPhone|iPad/i.test(qp)?"low":(navigator.hardwareConcurrency||4)>=6?"high":"mid"),this.q={low:t==="low",high:t==="high",shadow:t==="low"?1024:t==="mid"?1536:2048,pr:t==="low"||t==="mid"?1.25:1.75},this.hosted=self===top;let i=this.r=new Ep({canvas:Xe("c"),antialias:!0,powerPreference:"high-performance"});i.shadowMap.enabled=!0,i.shadowMap.type=za,i.toneMapping=lo,i.toneMappingExposure=1.02,i.xr.enabled=!0,this.pr=Math.min(devicePixelRatio||1,this.q.pr),i.setPixelRatio(this.pr),i.info.autoReset=!0;let r=L.scene=this.scene=new md;this.cam=new Pi(70,1,.08,1100),this.rig=new Ce,this.rig.add(this.cam),r.add(this.rig),await Js("Przygotowuj\u0119 materia\u0142y\u2026",20),Pp(),await Js("Usypuj\u0119 grunt\u2026",38),L.t=this.t=new xo(r),this.t.reset({}),await Js("Buduj\u0119 otoczenie\u2026",58),this.w=new bo(r,i,this.t,this.q),await Js("Uruchamiam maszyny\u2026",78),this.fx=new Co(r,this.q.low),this.snd=new Po,this.snd.setVol(L.set.vol),this.inp=new Lo(Xe("c")),L.inp=this.inp.read(),this.net=new zo(window.__peerCfg||{}),this.others=new Map,this.me=L.me={m:null,x:0,y:0,z:5,yaw:0,pitch:0,cam:0,ly:0,lp:-.1,dist:1,tool:1,load:0,lt:2},L.eye=Se(0,2,0),L.eyeYaw=0,this.focus=Se(),this.clock=0,this.head=new fo(16773328,0,45,.62,.55,1.3),this.head.visible=!1,r.add(this.head,this.head.target),L.decoG=new Ce,r.add(L.decoG),L.solids=[],this.globals(),this.events(),this.tools(),this.touchUI(),this.ui=new Uo(this),Xe("trec").onclick=()=>{this.toRec(),Xe("c").focus({preventScroll:!0})},this.vr=new No(i,this.rig,this),this.ui.board(!0),this.resize(),addEventListener("resize",()=>this.resize()),this.beacon=new pt(new nr(.35,.9,4),new $t({color:16765952,transparent:!0,opacity:.85})),this.beacon.rotation.x=Math.PI,this.beacon.visible=!1,r.add(this.beacon),this.load({k:"sandbox",name:"Swobodna budowa",time:"rano",seed:3}),this.playing=!1,await Js("Gotowe",100);try{this.vrOk=await navigator.xr?.isSessionSupported("immersive-vr")}catch{}Xe("load").hidden=!0,i.setAnimationLoop((s,n)=>this.loop(s,n));let a=ko.get("pokoj");a&&(this.ui.tab="net",this.ui.pre=a),this.ui.show()}resize(){let t=innerWidth,i=innerHeight;this.r.xr.isPresenting||(this.r.setSize(t,i,!1),this.cam.aspect=t/i,this.cam.updateProjectionMatrix(),this.px=this.r.domElement.height*.5)}globals(){let t=this.t;L.support=Ja,L.toast=(s,n)=>this.toast(s,n),L.deco=s=>s.build(L.decoG),L.damage=(s,n)=>{!this.playing||this.over||(this.dmg+=s,this.toast(n+": \u2212"+s+" pkt",1),this.snd.chime(0),this.send({t:"dmg",v:this.dmg}))};let i=()=>this.stage?.goals.filter(s=>s.kind==="place")||[],r=(s,n,o,l)=>{let h=null,c=l;for(let d of i())for(let u of d.slots){if(u.item||(u.zone?!s.def.fork:u.def.key!==s.def.key))continue;let p=Math.hypot(u.pos.x-n,u.pos.z-o);(p<c-.3||p<c+.3&&p<l&&(!h||u.pos.y<h.pos.y-.05||Math.abs(u.pos.y-h.pos.y)<=.05&&p<c))&&(h=u,c=Math.min(c,p))}return h};L.nearSlot=r,L.findSlot=s=>{let n=r(s,s.pos.x,s.pos.z,1);if(!n||Math.hypot(n.pos.x-s.pos.x,n.pos.z-s.pos.z)>n.tol||Math.abs(s.pos.y-n.pos.y)>.45)return null;if(!n.zone){let o=2*Math.PI/(s.def.sym||2),l=St(n.yaw-s.yaw);if(l-=Math.round(l/o)*o,Math.abs(l)>.3)return null}return n},L.slotById=s=>{for(let n of this.M.stages)for(let o of n.goals)if(o.slots){for(let l of o.slots)if(l.id===s)return l}return null},L.ghostFor=s=>{let n=this.held;return!!n&&(s.zone?!!n.def.fork:n.def.key===s.def.key)},L.onSeat=(s,n)=>{let o=Math.round(s.err*100);this.toast(n.zone?"Paleta odstawiona":o<12?`Monta\u017C idealny, odchy\u0142ka ${o} cm`:`Element osadzony, odchy\u0142ka ${o} cm`),this.errs.push(s.err),this.snd.hit(150,.2,.35)},L.goalAt=(s,n)=>{let o=t.idx(s,n);return this.lim?.get(o)},Object.defineProperty(L,"limit",{get:()=>this.lim}),L.hauled=(s,n)=>{this.haul(s),this.send({t:"haul",v:s})},L.exitIf=s=>{this.me.m===s&&this.exit(),s.owner=this.net.id,s.remote=!1},L.drop=(s,n,o,l,h)=>{this.pf=(this.pf||0)+n*(o===Ve.CONC?500:70);let c=Math.floor(this.pf);this.pf-=c,c&&this.fx.clod(s,o,Math.min(c,5),l*1.2,h?.mini?.7:1.25);for(let d of L.mach)if(d.type==="wywrotka"&&d!==h&&d.contains(s)){let u=n-d.load.add(n,o);u<n&&(this.bed={id:d.id,v:(this.bed?.id===d.id?this.bed.v:0)+n-u,ty:o}),u>0&&t.deposit(s.x+1.8,s.z+1.4,u,o,.5),d.shake=Math.min(1,d.shake+n);return}t.deposit(s.x,s.z,n,o,l)},L.strike=(s,n)=>{for(let o of this.M?.haz||[]){if(o.hit)continue;let l=st.subVectors(o.b,o.a),h=oe(ut.subVectors(s,o.a).dot(l)/l.lengthSq(),0,1);if(ut.copy(o.a).addScaledVector(l,h).distanceTo(s)<o.r+.1){o.hit=1,L.damage(20,"Uszkodzenie: "+o.name),this.snd.clank();for(let d=0;d<12;d++)this.fx.spark(s)}}};let a=(s,n,o)=>{let l=Math.cos(s.yaw),h=Math.sin(s.yaw),c=n-s.pos.x,d=o-s.pos.z,u=Math.abs(c*l-d*h)-s.l/2,p=Math.abs(c*h+d*l)-s.w/2;return Math.hypot(Math.max(u,0),Math.max(p,0))+Math.min(0,Math.max(u,p))};L.hit=(s,n,o,l)=>{for(let h of[L.items,L.solids])for(let c of h){if(c.held||c.pos.y>l.y+2.4||c.pos.y+c.h<l.y+.42||l.type==="tele"&&c.def.fork||Math.abs(c.pos.x-s)+Math.abs(c.pos.z-n)>14+o)continue;let d=a(c,s,n);if(d<o*.85&&d<a(c,l.x,l.z)-1e-5)return c}for(let h of L.mach){if(h===l||h.auto)continue;let c=Math.hypot(h.x-s,h.z-n),d=o+h.rad*.95;if(c<d&&c<Math.hypot(h.x-l.x,h.z-l.z)-1e-5)return h}return null},this.blocked=(s,n,o)=>{for(let l of[L.items,L.solids])for(let h of l){if(h.held||h.pos.y>o+1.7||h.pos.y+h.h<o+.55)continue;let c=a(h,s,n);if(c<.28&&c<a(h,this.me.x,this.me.z)){if(h.def.op?.some(d=>{if(d[1]>.1)return!1;let u=Math.cos(h.yaw),p=Math.sin(h.yaw),f=(s-h.pos.x)*u-(n-h.pos.z)*p;return Math.abs(f-d[0])<d[2]/2-.1}))continue;return!0}}for(let l of L.mach){let h=Math.cos(l.yaw),c=Math.sin(l.yaw),d=s-l.x,u=n-l.z,p=Math.abs(d*h-u*c),f=Math.abs(d*c+u*h),y=l.fixed?1.3:l.mini?.9:1.4,g=l.fixed?1.3:l.type==="wywrotka"||l.type==="pompa"?4.3:l.mini?1.2:2.3;if(p<y&&f<g){let m=this.me.x-l.x,x=this.me.z-l.z;if(Math.hypot(d,u)<Math.hypot(m,x))return!0}}return!1},this.ground=(s,n,o)=>{let l=t.height(s,n);for(let h of[L.items,L.solids])for(let c of h){if(c.held)continue;let d=c.pos.y+(c.def.top??c.h);d>l&&d<=o+.55&&Math.abs(c.pos.x-s)<12&&Math.abs(c.pos.z-n)<12&&To(c,s,n)&&(l=d)}return l}}toast(t,i){this.ui?.toast(t,i),this.vmsg=[t,4]}load(t){if(this.stage)for(let o of this.stage.goals)o.stop?.();this.stage=null,this.me.m&&(this.me.m=null),L.mach.forEach(o=>o.dispose()),L.items.forEach(o=>o.dispose()),L.mach.length=0,L.items.length=0,L.solids.length=0,Bp(),Dp(),this.snd.reset(),L.decoG.traverse(o=>o.geometry?.dispose()),L.decoG.clear();let i=this.M=Vp(t);this.spec=t;let r=this.t;r.overlay(null),r.reset({soil:i.soil,seed:i.seed,bumps:i.bumps}),this.w.sky(i.time,i.weather),this.fx.light=this.w.night?.25:1,i.setup(),r.relax(2e5);for(let o of i.fleet)L.mach.push(Ro[o.type].mk(o));this.w.setBoard(i.name,"Inwestor: Ty. Wykonawca: Twoja brygada"),r.flush(),this.w.resetTufts(),this.dmg=0,this.time=0,this.errs=[],this.skips=0,this.over=!1,this.si=-1,this.lim=null,this.ex=0,L.items.forEach(o=>{o.pos.y=Math.max(o.pos.y,r.height(o.pos.x,o.pos.z)),o.sync()});let[a,s,n]=i.spawn;Object.assign(this.me,{x:a,z:s,yaw:n,y:r.height(a,s),pitch:-.1,ly:0,lp:-.12,cam:0,tool:1,load:0}),r.changed.clear(),this.setTool(1),this.r.shadowMap.needsUpdate=!0}play(t,i){this.snd.start(),this.load(t),this.playing=!0,this.ui.board(!1),this.inp.on=!0,this.mpt=4,this.ht=1,i||(this.go(0),this.seatRec(),this.net.on&&this.send(this.snapshot())),this.ui.help(this.me.m),this.tbtns(),Xe("c").focus({preventScroll:!0}),jr&&this.hosted&&document.documentElement.requestFullscreen?.().then(()=>screen.orientation?.lock?.("landscape")).catch(()=>{})}seatRec(){let t=this.stage?.rec||this.M.fleet[0].type,i=L.mach.find(r=>r.type===t&&r.owner===null);i&&this.enter(i,1)}recM(){let t=this.stage?.rec;if(!t||t==="pieszo")return null;let i=L.mach.filter(r=>r.type===t&&!r.auto&&(r.owner===null||r===this.me.m));return i.find(r=>r===this.me.m)||i.sort((r,a)=>Math.hypot(r.x-L.eye.x,r.z-L.eye.z)-Math.hypot(a.x-L.eye.x,a.z-L.eye.z))[0]}toRec(){let t=this.stage?.rec;if(t)if(t==="pieszo"){this.me.m&&this.exit();let i=this.stage.goals.find(r=>!r.done)?.where?.();if(i&&Math.hypot(i[0]-this.me.x,i[1]-this.me.z)>9){let r=Math.atan2(this.me.x-i[0],this.me.z-i[1]);this.me.x=i[0]+Math.sin(r)*4,this.me.z=i[1]+Math.cos(r)*4,this.me.y=this.ground(this.me.x,this.me.z,9),this.me.yaw=r}}else{let i=this.recM();i&&i!==this.me.m&&this.enter(i)}}resume(){this.ui.board(!1),this.inp.on=!0,this.snd.start()}toMenu(){this.ui.board(!0),this.inp.on=!1,document.pointerLockElement&&document.exitPointerLock()}go(t){let i=this.M.stages;if(this.stage){for(let r of this.stage.goals)r.stop?.();this.stage.onDone?.()}if(this.si=t,this.stage=i[t]||null,this.lim=null,!this.stage){this.M.free||this.finish();return}for(let r of this.stage.goals)if(r.start(),r.kind==="dig"||r.kind==="level"||r.kind==="fill"){this.lim||=new Map;for(let[a,s]of r.m)this.lim.set(a,s)}t>0&&(this.toast("Nast\u0119pny etap: "+this.stage.t),this.snd.chime()),this.ovSet(this.ovOn!==!1),this.net.role==="host"&&this.send({t:"st",i:t})}skip(){if(this.stage){for(let t of this.stage.goals)t.auto();this.skips++,this.dmg+=10,this.t.relax(1e5),this.go(this.si+1)}}haul(t){let i=this.stage?.goals.find(r=>r.kind==="haul");i&&(i.q+=t),this.toast(`Wywieziono ${t.toFixed(1)} m\xB3`)}finish(){if(this.over)return;this.over=!0;let t=this.time/60,i=Math.max(0,t-this.M.par*1.5),r=this.errs.length?this.errs.reduce((n,o)=>n+o,0)/this.errs.length:0,a=oe(Math.round(100-this.dmg-i*1.5-r*25),0,100),s=a>=85?3:a>=60?2:1;this.spec.id&&(ri.d.stars[this.spec.id]=Math.max(ri.d.stars[this.spec.id]||0,s),ri.put()),document.pointerLockElement&&document.exitPointerLock(),this.snd.chime(),this.ui.end({name:this.M.name,stars:s,rows:[["Wynik",a+" / 100 pkt"],["Czas pracy",this.fmt(this.time)],["Czas wzorcowy",this.fmt(this.M.par*90)],["\u015Arednia odchy\u0142ka monta\u017Cu",this.errs.length?(r*100).toFixed(0)+" cm":"nie dotyczy"],["Szkody i pomini\u0119cia",this.dmg?"\u2212"+this.dmg+" pkt":"brak"]]},this),this.vmsg=[`Odbi\xF3r rob\xF3t: ${a} pkt`,20]}fmt(t){return(t/60|0)+":"+String(t%60|0).padStart(2,"0")}ovSet(t){this.ovOn=t,this.t.uOv.value=t?1:0,document.querySelector("[data-b=ov]").classList.toggle("on",t)}enter(t,i){!t||t===this.me.m||t.auto||t.owner!==null&&t.owner!==this.net.id&&this.others.has(t.owner)||(this.me.m&&this.exit(1),this.me.m=t,t.isActive=!0,t.owner=this.net.id,t.remote=!1,t.hasT=!1,t.used=!0,this.me.ly=0,this.me.lp=t.fixed?0:t.house?-.3:-.16,this.me.cam>2&&(this.me.cam=0),this.vr.needCal=3,this.send({t:"own",m:t.id,on:1}),this.ui.help(t),this.tbtns(),this.setTool(0),i||this.snd.hit(90,.2,.3))}exit(t){let i=this.me.m;if(!i||(i.isActive=!1,i.owner=null,i.inp=null,i.vj&&i.vj.fill(0),i.pump=!1,this.send({t:"m",a:[[i.id,...i.state()]]}),this.send({t:"own",m:i.id,on:0}),this.me.m=null,t))return;let r=i.loc(-(i.fixed?2.4:i.rad+.7),i.fixed?1.5:0);Object.assign(this.me,{x:r[0],z:r[1],y:this.t.height(r[0],r[1]),yaw:i.fixed?i.yaw:i.yaw+(this.me.ly||0),pitch:-.1}),this.ui.help(null),this.tbtns(),this.setTool(1),this.vr.needCal=3}nearest(){let t=null,i=1e9;for(let r of L.mach){if(r.auto||r.owner!==null&&this.others.has(r.owner))continue;let a=Math.hypot(r.x-this.me.x,r.z-this.me.z)-r.rad;a<2.6&&a<i&&(i=a,t=r)}return t}tools(){let t=this.hand=new Ce;this.cam.add(t);let i=this.shov=new Ce,r=new Ae;r.cyl("#a9814c",.016,1.15,0,0,.3,"z","matte",8),r.box("#6d7175",.22,.02,.3,0,0,-.42,"metal",.006),r.box("#6d7175",.22,.06,.02,0,.02,-.28,"metal",.004),r.box("#a9814c",.12,.03,.03,0,0,.88,"matte"),r.build(i,!1),i.position.set(.28,-.42,-.75),i.rotation.set(-.5,.25,0),t.add(i),this.clodM=new pt(new Ps(.11,1),new si({color:7031338,roughness:1})),this.clodM.scale.y=.5,this.clodM.position.set(0,.05,-.43),this.clodM.visible=!1,i.add(this.clodM);let a=this.plate=new Ce,s=new Ae;s.box("#d9930b",.5,.05,.62,0,.04,0,"paint"),s.box("#2b2d30",.36,.22,.34,0,.24,0,"paint"),s.box("#c8371f",.24,.14,.2,0,.41,0,"clean",.03);for(let n of[-.17,.17])s.cyl("#2b2d30",.014,.95,n,.55,.55,"z","metal",6);s.cyl("#17181a",.018,.4,0,.55,1.02,"x","matte",8),s.build(a),a.visible=!1,this.scene.add(a),i.visible=!1}setTool(t){this.me.tool=t,this.shov.visible=t===2,this.plate.visible=t===3,t>1&&this.toast(t===2?"\u0141opata: kliknij, aby nabra\u0107, i jeszcze raz, aby odrzuci\u0107":"Zag\u0119szczarka: id\u017A po gruncie, kt\xF3ry chcesz zag\u0119\u015Bci\u0107")}useTool(){if(!(this.me.m||!this.playing||this.me.tool!==2)){this.r.xr.isPresenting&&this.vr.h.right?(this.vr.h.right.t.getWorldPosition(st),this.vr.h.right.t.getWorldDirection(ut).negate()):(st.copy(L.eye),ut.set(0,0,-1).applyEuler(da.set(this.eyePitch||0,L.eyeYaw,0,"YXZ")));for(let t=.5;t<3.4;t+=.08)if(Ft.copy(st).addScaledVector(ut,t),Ft.y<this.t.height(Ft.x,Ft.z)){if(this.me.load)this.t.deposit(Ft.x,Ft.z,this.me.load,this.me.lt,.3),this.fx.clod(Ft.setY(Ft.y+.3),this.me.lt,6),this.me.load=0;else{let i=new Float32Array(8),r=0,a=this.t.idx(Ft.x,Ft.z);for(let[s,n]of[[a,.14],[a+1,.07],[a-1,.07],[a+Pe,.07],[a-Pe,.07]])r+=this.t.cut(s,this.t.top(s)-n,i);r&&(this.me.load=r,this.me.lt=i[3]>r/2?3:i[4]>r/2?4:2,L.strike(Ft,null),this.snd.hit(240,.12,.2))}this.clodM.visible=!!this.me.load;return}this.me.load&&(this.t.deposit(Ft.x,Ft.z,this.me.load,this.me.lt,.3),this.me.load=0,this.clodM.visible=!1)}}walk(t,i){let r=this.me,a=r.yaw;this.r.xr.isPresenting&&(a=L.eyeYaw);let s=Math.min(1,Math.hypot(i.mx,i.my)),n=(this.inp.k.ShiftLeft?4.6:2.6)*(r.tool===3?.55:1),o=i.mx||(i.trav?(i.tl-i.tr)/1.8:0),l=i.my||(i.trav?(i.tl+i.tr)/2:0),h=Math.sin(a),c=Math.cos(a),d=(o*c-l*h)*n*t,u=(-o*h-l*c)*n*t,p=this.ground(r.x,r.z,r.y);(this.ground(r.x+d*6,r.z+u*6,r.y+.3)-p)/Math.max(.02,Math.hypot(d,u)*6)>.9&&(d*=.3,u*=.3),this.blocked(r.x+d,r.z,r.y)||(r.x=oe(r.x+d,-46,46)),this.blocked(r.x,r.z+u,r.y)||(r.z=oe(r.z+u,-46,46));let g=this.ground(r.x,r.z,r.y);if(r.y>g+.05?(r.vy=(r.vy||0)-9.8*t,r.y=Math.max(g,r.y+r.vy*t)):(r.y=xt(r.y,g,14,t),r.vy=0),r.bob=(r.bob||0)+Math.hypot(d,u)*4.6,r.tool===3){let _=-Math.sin(a),M=-Math.cos(a),S=r.x+_*1.25,w=r.z+M*1.25;this.plate.position.set(S,this.t.height(S,w)+Math.random()*.012,w),this.plate.rotation.y=a,this.t.cellsIn(S,w,a,.28,.32,v=>this.t.compact(v,t*1.5)),this.plateOn=1}else this.plateOn=0;this.near=this.nearest();let m=null;for(let _ of this.stage?.goals||[])_.kind==="act"&&_.pts.forEach((M,S)=>{if(_.d[S])return;let w=Math.hypot(M.x-r.x,M.z-r.z);w<1.9&&Math.abs(M.y-r.y)<2.9&&(!m||w<m[2])&&(m=[_,S,w])});this.act=m;let x=this.working=m&&i.use;if(m){let _=m[0].pts[m[1]];this.ap!==_&&(this.ap=_,this.apt=0),x&&(this.apt+=t,_.tool==="weld"?(st.set(_.x,_.y,_.z),this.fx.spark(st)):_.tool==="hammer"&&this.apt%.4<t?this.snd.hit(300,.08,.3):_.tool==="wrench"&&this.apt%.25<t&&this.snd.hit(900,.05,.08),this.apt>=_.dur&&m[0].finish(m[1]))}else this.ap=null}events(){He.on("btn",i=>{if(i==="menu"){if(!Xe("ends").hidden)return;this.playing&&Xe("board").hidden?this.toMenu():this.playing&&this.resume();return}if(!this.playing||!Xe("board").hidden)return;let r=this.me.m;if(i==="enter")if(r){if(Math.abs(r.v)>.6)return this.toast("Najpierw zatrzymaj maszyn\u0119.");this.exit()}else this.near?this.enter(this.near):this.toast("Podejd\u017A bli\u017Cej maszyny.");if(r&&(i==="hook"||i==="mode")&&(r.act?.(i),this.tbtns()),i==="cam"&&r&&(this.me.cam=(this.me.cam+1)%3,this.me.ly=0,this.me.lp=this.me.cam?-.42:r.fixed?0:r.house?-.3:-.16,this.me.cam&&(this.me.dist=1)),i==="rec"&&this.toRec(),i==="ov"&&this.ovSet(this.ovOn===!1),i==="fleet"){let a=Xe("fleet");a.hidden=!a.hidden,a.hidden||(this.ui.fleet(this),document.pointerLockElement&&document.exitPointerLock())}if(i==="next"){let a=L.mach.filter(n=>!n.auto&&(n.owner===null||n===r)),s=a.indexOf(r);this.enter(a[(s+1)%a.length])}i==="reset"&&r&&(r.reset(),this.toast("Maszyna wr\xF3ci\u0142a na miejsce startu.")),i==="horn"&&(this.snd.horn(),this.send({t:"horn"})),i==="light"&&(this.lightOn=!this.lightOn),!r&&i[0]==="t"&&i.length===2&&this.setTool(+i[1]),i==="tool"&&this.useTool(),i==="alt"&&this.useTool()}),Xe("c").addEventListener("pointerdown",i=>{i.button===0&&!this.me.m&&this.me.tool===2&&(document.pointerLockElement||!this.inp.canLock)&&this.useTool()}),He.on("snap",i=>{this.me.yaw+=i,this.snapA=i}),He.on("dig",(i,r,a)=>{this.snd.dig=Math.min(.35,(this.snd.dig||0)+a*(i.mini?9:2)),Math.random()<.35&&this.fx.dust(r,0,1.2,.16),Math.random()<a*60&&this.fx.clod(r,this.t.type(r.x,r.z)||2,1,.5),i===this.me.m&&this.vr.pulse(.15+a*4,20)}),He.on("hit",i=>{this.snd.clank(),i===this.me.m&&this.vr.pulse(1,90)}),He.on("clank",i=>{this.snd.clank(),this.fx.dust(i,0,1.4,.2),this.vr.pulse(.6,40)}),He.on("item",i=>{(this.dirty||=new Set).add(i)}),He.on("actdone",(i,r)=>{this.snd.chime(),this.send({t:"act",s:this.si,g:this.stage.goals.indexOf(i),i:r})}),He.on("vr",i=>{i||(this.rig.position.set(0,0,0),this.rig.quaternion.identity(),this.cam.fov=70,this.resize()),this.snd.start(),i&&!this.playing&&(this.vr.auto=1)}),He.on("netjoin",i=>{this.others.set(i,{n:"Gracz "+(i+1),m:-1}),this.send({t:"hi",n:ri.d.name||"Gospodarz",to:1},i),this.toast("Gracz do\u0142\u0105czy\u0142 do pokoju."),this.playing&&this.send({...this.snapshot(),to:1},i);for(let[r,a]of this.others)r!==i&&this.send({t:"hi",n:a.n,from:r,to:1},i);He.emit("ui")});let t=i=>{let r=this.others.get(i);if(r){r.g?.removeFromParent(),this.others.delete(i);for(let a of L.mach)a.owner===i&&(a.owner=null,a.remote=!1,a.hasT=!1,a.auto&&(a.auto=null),a.root.visible=!0);for(let a of L.items)a.held===1&&(a.held=null,a.tg=null,a.drop());this.toast((r.n||"Gracz")+" opu\u015Bci\u0142 budow\u0119."),He.emit("ui")}};He.on("netleft",t),He.on("netend",()=>{for(let i of[...this.others.keys()])t(i);for(let i of L.mach)i===this.me.m&&(i.owner=0);He.emit("ui")}),He.on("net",(i,r)=>this.recv(i,r)),this.gone=t}async netHost(t){t.disabled=!0,t.textContent="Tworz\u0119 pok\xF3j\u2026";try{await this.net.host(),this.me.m&&(this.me.m.owner=0)}catch(i){this.toast(i.message,1)}this.ui.show()}async netJoin(t,i){if(t.trim().length!==5)return this.toast("Kod ma 5 znak\xF3w.",1);i.disabled=!0,i.textContent="\u0141\u0105cz\u0119\u2026",this.snd.start();try{await this.net.join(t),this.others.set(0,{n:"Gospodarz",m:-1}),this.send({t:"hi",n:ri.d.name||"Znajomy"}),this.toast("Po\u0142\u0105czono z pokojem "+this.net.code)}catch(r){this.toast(r.message,1)}this.ui.show()}async voice(){try{await this.net.talk(!this.net.voice)}catch{this.toast("Przegl\u0105darka nie da\u0142a dost\u0119pu do mikrofonu.",1)}this.ui.show()}send(t,i){this.net.role&&this.net.send(t,i)}snapshot(){return{t:"wel",spec:this.spec,si:this.si,time:this.time,dmg:this.dmg,ter:this.t.pack(this.t.diff()),it:L.items.map(t=>t.state()),ma:L.mach.map(t=>[t.id,t.owner,...t.state()]),ac:this.stage?.goals.map(t=>t.d||(t.kind==="haul"?t.q:0))||[]}}recv(t,i){let r=this.others.get(i);if(!(!this.playing&&!["hi","left","wel"].includes(t.t)))switch(t.t){case"hi":this.others.set(i,{...r||{m:-1},n:String(t.n).slice(0,16)}),this.net.role==="guest"&&!r&&i&&this.toast(String(t.n).slice(0,16)+" jest na budowie."),He.emit("ui");break;case"left":this.gone(t.id);break;case"wel":this.play(t.spec,1);for(let a=0;a<t.si;a++)this.M.stages[a].onDone?.();this.si=Math.max(-1,t.si-1),this.stage=null,this.t.unpack(t.ter),this.t.flush();for(let a of t.it)L.items[a[0]]?.setState(a);this.go(t.si),this.stage?.goals.forEach((a,s)=>{let n=t.ac[s];a.kind==="act"&&n.forEach((o,l)=>o&&a.finish(l,!0)),a.kind==="haul"&&(a.q=n)});for(let[a,s,...n]of t.ma){let o=L.mach[a];o.setState(n,!0),o.owner=s,o.remote=s!==null&&s!==this.net.id}this.time=t.time,this.dmg=t.dmg;for(let a of this.others.values())a.g=null;{let a=L.mach.find(s=>s.owner===null&&s.type===this.stage?.rec)||L.mach.find(s=>s.owner===null);a&&this.enter(a,1)}this.toast("Do\u0142\u0105czasz do budowy: "+this.M.name);break;case"p":r&&(r.p=t.a,r.m=t.a[5]);break;case"m":for(let[a,...s]of t.a){let n=L.mach[a];n&&n!==this.me.m&&(n.setState(s),n.owner===null&&n.follow(1),t.h&&(n.auto=t.h[a]?n.auto||{ghost:1,s:9}:null))}break;case"own":{let a=L.mach[t.m];if(!a)break;let s=this.net.role==="host",n=()=>{s&&this.send({t:"own",m:a.id,on:t.on,from:i})};if(t.on||n(),t.on){if(this.net.role==="host"&&a.owner!==null&&a.owner!==i&&(a.owner===0||this.others.has(a.owner))){this.send({t:"own",m:a.id,on:1,from:a.owner},i);break}if(a===this.me.m){if(i===this.net.id)break;this.me.m=null,a.isActive=!1,Object.assign(this.me,{x:a.x-3,z:a.z,y:this.t.height(a.x-3,a.z)}),this.ui.help(null),this.tbtns(),this.setTool(1),this.toast("T\u0119 maszyn\u0119 zaj\u0105\u0142 kto\u015B inny. Wybierz drug\u0105.")}if(i===this.net.id)break;a.owner=i,a.remote=!0,n()}else a.owner===i&&i!==this.net.id&&(a.owner=null,a.remote=!1,a.hasT=!1);break}case"t":this.t.unpack(t.b);break;case"i":for(let a of t.a){let s=L.items[a[0]];s&&!(s.held&&s.held===this.me.m)&&s.setState(a)}break;case"act":this.stage&&this.si===t.s&&this.stage.goals[t.g]?.finish?.(t.i,!0);break;case"st":if(t.i===this.si+1)this.go(t.i);else if(t.i>this.si)for(;this.si<t.i;)this.go(this.si+1);break;case"haul":this.haul(t.v);break;case"bed":{L.mach[t.id]?.load?.add(t.v,t.ty);break}case"dmg":this.dmg=Math.max(this.dmg,t.v);break;case"horn":this.snd.horn();break}}sync(t){if(!this.net.on||!this.playing){this.t.record=!1;return}if(this.t.record=!0,this.nt=(this.nt||0)+t,this.n2=(this.n2||0)+t,this.nt>.07){if(this.nt=0,this.net.busy())return;let i=L.eye,r=o=>+o.toFixed(3),a=[r(i.x),r(i.y),r(i.z),r(L.eyeYaw),r(this.eyePitch||0),this.me.m?this.me.m.id:-1];if(this.vr.on)for(let o of["left","right"])this.vr.hand(o,st)&&a.push(r(st.x),r(st.y),r(st.z));this.send({t:"p",a});let s=L.mach.filter(o=>o.owner===this.net.id&&(o.isActive||o.auto));s.length&&this.send({t:"m",a:s.map(o=>[o.id,...o.state()]),h:Object.fromEntries(s.map(o=>[o.id,o.auto?1:0]))});let n=L.items.filter(o=>o.held&&o.held!==1);for(let o of this.dirty||[])!n.includes(o)&&!o.remote&&o.held!==1&&n.push(o);this.dirty=null,n.length&&this.send({t:"i",a:n.map(o=>o.state())}),this.bed&&(this.send({t:"bed",...this.bed}),this.bed=null)}if(this.n2>.2&&this.t.changed.size){this.n2=0;let i=[...this.t.changed],r=i.slice(0,4e3);this.t.changed=new Set(i.slice(4e3)),this.send({t:"t",b:this.t.pack(r)})}}avatar(t){let i=new Ce,r=new Ae;for(let n of[-1,1])r.box("#2b3340",.16,.8,.19,n*.1,.46,0,"matte",.04),r.box("#3a2a1c",.15,.11,.29,n*.1,.06,-.05,"matte",.03),r.box(t,.12,.58,.14,n*.28,1.17,0,"matte",.04),r.box("#e8b48f",.09,.1,.1,n*.28,.85,0,"matte",.03);r.box(t,.42,.62,.25,0,1.18,0,"matte",.07);for(let n of[1.02,1.22])r.box("#e9edf0",.43,.05,.26,0,n,0,"clean",.01);r.build(i);let a=new Ce,s=new Ae;return s.add(new wi(.115,16,12),"#e8b48f","matte",[0,0,0],[0,0,0],[1,1.15,1]),s.add(new wi(.15,18,10,0,6.3,0,1.6),"#f4f4f2","clean",[0,.05,0],[0,0,0],[1,.9,1.12]),s.box("#f4f4f2",.2,.015,.1,0,.06,-.17,"clean"),s.box("#222",.16,.04,.02,0,.02,-.112,"matte"),s.build(a),a.position.y=1.63,i.add(a),i.h=a,i.hs=[0,1].map(()=>{let n=new pt(new wi(.05,10,8),new si({color:14852634}));return n.visible=!1,this.scene.add(n),n}),i}avatars(t){let i=0;for(let r of this.others.values()){if(i++,!r.p||!this.playing)continue;if(!r.g){r.g=this.avatar(["#e4611e","#c9e02a","#2a8be0","#e02a6a"][i%4]),this.scene.add(r.g);let o=document.createElement("canvas");o.width=256,o.height=64;let l=o.getContext("2d");l.fillStyle="#ffd400",l.fillRect(0,0,256,64),l.fillStyle="#111",l.font="700 34px Arial",l.textAlign="center",l.fillText(r.n||"Gracz",128,44,244);let h=new Md(new Mh({map:Object.assign(new Ar(o),{colorSpace:Ht})}));h.scale.set(.9,.22,1),h.position.y=2.1,r.g.add(h)}let a=r.p,s=r.g,n=a[5]>=0?L.mach[a[5]]:null;n?(n.eyeWorld(st),s.position.copy(st),s.position.y-=1.6,s.rotation.y=a[3]):(st.set(a[0],a[1]-1.66,a[2]),s.position.distanceTo(st)>5&&s.position.copy(st),s.position.lerp(st,1-Math.exp(-10*t)),s.rotation.y=St(s.rotation.y+St(a[3]-s.rotation.y)*Math.min(1,t*10))),s.h.rotation.x=a[4],s.hs.forEach((o,l)=>{let h=6+l*3;o.visible=a.length>h+2,o.visible&&o.position.set(a[h],a[h+1],a[h+2])})}}touchUI(){jr&&(document.body.classList.add("touch"),Xe("tpad").hidden=!1,Kh(Xe("sl"),this.inp.touch.L),Kh(Xe("sr"),this.inp.touch.R))}tbtns(){if(!jr)return;let t=this.me.m,i=Xe("tbl"),r=Xe("tbr"),a=this.inp.touch;i.textContent=r.textContent="",a.trav=!1,a.aux=0;let s=(h,c,d,u)=>{let p=document.createElement("button");return p.className="tb",p.textContent=c,p.addEventListener("pointerdown",f=>{f.preventDefault(),d(p)}),u&&(p.addEventListener("pointerup",u),p.addEventListener("pointercancel",u),p.addEventListener("pointerleave",u)),h.append(p),p},n=h=>()=>He.emit("btn",h);if(Xe("sr").hidden=!1,!t){Xe("sl").dataset.l="Chodzenie",Xe("sr").hidden=!0,s(r,"Wsi\u0105d\u017A",n("enter")),s(r,"Wykonaj",()=>{a.use=!0,this.useTool()},()=>{a.use=!1}),s(i,"Narz\u0119dzie",()=>this.setTool(this.me.tool%3+1));return}s(i,"Wysi\u0105d\u017A",n("enter"));let o=t.type==="koparka"||t.type==="mini";if((o||t.type==="zuraw")&&(s(r,t.hang.item?"Odepnij":"Podepnij",n("hook")),s(r,"\u27F2 \u0141adunek",()=>{a.aux=1},()=>{a.aux=0}),s(r,"\u27F3 \u0141adunek",()=>{a.aux=-1},()=>{a.aux=0})),Xe("sl").dataset.l=o?"Obr\xF3t / rami\u0119":t.fixed?"Obr\xF3t / w\xF3zek":t.dep?"Obr\xF3t / rami\u0119 1":"Jazda",Xe("sr").dataset.l=o?"\u0141y\u017Cka / wysi\u0119gnik":t.fixed?"Hak":t.type==="tele"?"Teleskop / wysi\u0119gnik":t.type==="wywrotka"?"Skrzynia":t.dep?"Rami\u0119 3 / 2":t.type==="spycharka"?"Lemiesz":"\u0141y\u017Cka / rami\u0119",Xe("sr").hidden=t.type==="walec"||t.type==="pompa"&&!t.dep,o){let h=s(i,"Jazda",()=>{a.trav=!a.trav,h.classList.toggle("on",a.trav),Xe("sl").dataset.l=a.trav?"G\u0105sienice":"Obr\xF3t / rami\u0119"})}let l={koparka:"Asystent 2D",mini:"Asystent 2D",spycharka:"Niwelacja 2D",wywrotka:"Wy\u015Blij",walec:"Wibracja",pompa:t.dep?"Z\u0142\xF3\u017C":"Roz\u0142\xF3\u017C"}[t.type];l&&s(i,l,n("mode")),t.type==="pompa"&&t.dep&&s(r,t.pump?"Stop pompy":"Pompuj",n("hook")),t.type==="tele"&&(s(r,"Wid\u0142y \u2191",()=>{a.aux=1},()=>{a.aux=0}),s(r,"Wid\u0142y \u2193",()=>{a.aux=-1},()=>{a.aux=0}))}async enterVR(){try{this.playing?this.resume():this.play(Xs[0]),await this.vr.enter()}catch(t){this.toast("Nie uda\u0142o si\u0119 uruchomi\u0107 VR: "+(t.message||t.name),1)}}eyePos(){return{p:L.eye.clone(),y:L.eyeYaw}}vrPage(t){let i=a=>()=>this.vr.page(a),r=a=>()=>{this.vr.toggleMenu(!1),a()};return t==="main"?{t:this.M.name,i:[{t:"Wr\xF3\u0107 do pracy",f:r(()=>{})},...this.stage?.rec?[{t:this.stage.rec==="pieszo"?"Id\u017A pieszo do zadania":"Zalecana maszyna: "+Ro[this.stage.rec].n,f:r(()=>this.toRec())}]:[],{t:"Przesi\u0105d\u017A si\u0119 do maszyny",f:i("fleet")},...this.net.role==="guest"?[]:[{t:"Zlecenia",f:i("jobs")},{t:"Losowe zlecenie z generatora",f:r(()=>this.play(qs()))},...this.M.free?[]:[{t:"Pomi\u0144 ten etap (\u221210 pkt)",f:r(()=>this.skip())}]],{t:"Wy\u015Brodkuj widok",f:r(()=>{this.vr.needCal=2})},{t:"Zako\u0144cz VR",f:()=>this.vr.exit()}]}:t==="fleet"?{t:"Maszyny na placu",i:[{t:"Wysi\u0105d\u017A / id\u017A pieszo",f:r(()=>this.exit())},...L.mach.filter(a=>!a.auto&&(a.owner===null||a===this.me.m)).map(a=>({t:a.model,f:r(()=>this.enter(a))}))]}:{t:"Zlecenia",i:Xs.map(a=>({t:a.name,f:r(()=>this.play(a))}))}}camera(t){let i=this.me,r=i.m,a=this.inp.look,s=.0026*L.set.sens,n=this.r.xr.isPresenting,o=a[0]*s,l=a[1]*s;if(a[0]=a[1]=0,!this.playing){this.mt=(this.mt||0)+t*.05;let h=innerWidth>900?1:0,c=this.mt+2.4;st.set(2,0,2),this.cam.position.set(st.x+Math.sin(c)*25,8.5,st.z+Math.cos(c)*25),ut.set(st.x,2.2,st.z),h&&(Ft.subVectors(ut,this.cam.position).cross(Oo).normalize(),ut.addScaledVector(Ft,-7.5)),this.cam.lookAt(ut),this.focus.set(2,0,2),L.eye.copy(this.cam.position),this.cam.fov=50,this.cam.updateProjectionMatrix(),n&&this.rig.position.set(0,0,14);return}if(!r)i.yaw=St(i.yaw-o),i.pitch=oe(i.pitch-l,-1.45,1.4),st.set(i.x,i.y+1.68+Math.sin(i.bob||0)*.018,i.z),Cr.setFromEuler(da.set(i.pitch,i.yaw,0,"YXZ"));else if(i.cam===0||n){if(i.ly=oe(i.ly-o,-2.7,2.7),i.lp=oe(i.lp-l,-1.35,1.1),r.eyeWorld(st),r.cab.g.getWorldQuaternion(Cr),r.fixed){let h=r.hang.p;ut.copy(h),r.cab.g.worldToLocal(ut).sub(r.cab.eye);let c=Math.atan2(ut.y,Math.hypot(ut.x,ut.z)),d=Math.atan2(-ut.x,-ut.z);this.hp=xt(this.hp??c,oe(c,-.95,.2),3,t),this.hy=xt(this.hy??d,d,3,t)}n||Cr.multiply(Do.setFromEuler(da.set(i.lp+(r.fixed?this.hp+.1:0),i.ly+(r.fixed?this.hy:0),0,"YXZ"))),r.shake>.02&&!n&&(st.y+=(Math.random()-.5)*r.shake*.02,st.x+=(Math.random()-.5)*r.shake*.012)}else{i.ly=St(i.ly-o),i.lp=oe(i.lp-l,-1.5,.25),i.dist=oe(i.dist*(1+this.inp.zoom*.0011),.3,3.2);let h,c=r.yaw+(r.sl||0)*(r.type==="pompa"||!r.house&&!r.fixed?0:1);if(r.fixed)ut.copy(r.hang.p),h=i.cam===2?0:17;else if(i.cam===2){let d=r.tool?r.tool.tw:r.outlet?r.outlet(Ft):r.fk?Ft.copy(r.fk).applyMatrix4(r.car.matrixWorld):Ft.set(r.x,r.y+1,r.z);ut.copy(d),ut.y+=.3,h=r.mini?4:7}else ut.set(r.x,r.y+(r.mini?1.2:2),r.z),h=r.mini?6.5:r.type==="pompa"?17:12;if(h*=i.dist,i.cam===2&&r.fixed)r.anchor(st),st.y-=1,st.x+=Math.cos(r.hookYaw)*1.1,st.z-=Math.sin(r.hookYaw)*1.1,Cr.setFromEuler(da.set(-Math.PI/2+1e-4,r.hookYaw+i.ly,0,"YXZ"));else{let d=this.cf||=Se();d.distanceTo(ut)>25&&d.copy(ut),d.lerp(ut,1-Math.exp(-9*t));let u=c+i.ly+(i.cam===2?.9:.28),p=i.lp;st.set(d.x+Math.sin(u)*Math.cos(p)*h,d.y-Math.sin(p)*h,d.z+Math.cos(u)*Math.cos(p)*h),st.y=Math.max(st.y,this.t.height(st.x,st.z)+.5),Cr.setFromEuler(da.set(p,u,0,"YXZ")),Ft.subVectors(d,st),da.set(Math.atan2(Ft.y,Math.hypot(Ft.x,Ft.z)),u,0,"YXZ"),Cr.setFromEuler(da)}}if(this.inp.zoom=0,n)this.xrRig(st,r,t);else{this.cam.position.copy(st),this.cam.quaternion.copy(Cr);let h=r&&i.cam===0?74:r?58:72,c=innerWidth<innerHeight?h+12:h;Math.abs(this.cam.fov-c)>.1&&(this.cam.fov=c,this.cam.updateProjectionMatrix()),this.cam.updateMatrixWorld(),L.eye.copy(st),ut.set(0,0,-1).applyQuaternion(Cr),L.eyeYaw=Math.atan2(-ut.x,-ut.z),this.eyePitch=Math.asin(oe(ut.y,-1,1)),i.cam===2&&r?.fixed&&(L.eyeYaw=r.hookYaw)}this.focus.set(r?r.fixed?r.hang.p.x:r.x:i.x,0,r?r.fixed?r.hang.p.z:r.z:i.z),r&&!r.fixed&&(this.focus.x-=Math.sin(r.yaw+(r.sl||0))*4,this.focus.z-=Math.cos(r.yaw+(r.sl||0))*4)}xrRig(t,i,r){let a=this.vr,s=this.cam,n=this.rig;a.needCal>0&&(a.needCal--,(a.needCal===0||!this.cal)&&(ut.set(0,0,-1).applyQuaternion(s.quaternion),this.cal={p:s.position.clone(),y:Math.atan2(-ut.x,-ut.z)}));let o=this.cal;if(!o)return;if(i)Do.setFromAxisAngle(Oo,-o.y+(i.fixed,0)),n.quaternion.copy(Cr).multiply(Do),Ft.copy(o.p).applyQuaternion(n.quaternion),n.position.copy(t).sub(Ft);else{this.snapA?(ut.copy(s.position).applyQuaternion(n.quaternion),n.quaternion.premultiply(Do.setFromAxisAngle(Oo,this.snapA)),this.snapA=0):this.wasM&&n.quaternion.setFromAxisAngle(Oo,this.me.yaw-o.y),ut.copy(s.position).applyQuaternion(n.quaternion);let h=o.p.y<1.35?1.66-o.p.y:0;n.position.set(this.me.x-ut.x,this.me.y+h,this.me.z-ut.z)}this.wasM=!!i,n.updateMatrixWorld(!0);let l=this.r.xr.getCamera();L.eye.copy(s.position).applyMatrix4(n.matrixWorld),ut.set(0,0,-1).applyQuaternion(s.quaternion).applyQuaternion(n.quaternion),L.eyeYaw=Math.atan2(-ut.x,-ut.z),this.eyePitch=Math.asin(oe(ut.y,-1,1))}loop(t,i){let r=t/1e3,a=Math.min(.1,r-(this.lt||r));this.lt=r,!this.manual&&this.frame(a)}frame(t){this.rs&&!this.r.xr.isPresenting&&(this.rs=0,this.r.setPixelRatio(this.pr),this.resize()),this.clock+=t;let i=this.me,r=this.r.xr.isPresenting;r?this.inp.vr=this.vr.poll(i.m):this.inp.vr=null;let a=L.inp=this.inp.read(),s=this.playing&&(Xe("board").hidden||r)&&!this.vr.menu.visible;this.inp.wantLock=s&&Xe("fleet").hidden&&Xe("ends").hidden;let n=this.playing&&!s&&!this.net.on&&!r,o={lx:0,ly:0,rx:0,ry:0,aux:0,thr:0,steer:0,tl:0,tr:0,mx:0,my:0},l=n?0:t;if(l){let y=Math.max(1,Math.ceil(l/.026)),g=l/y;for(let m=0;m<y;m++){for(let x of L.mach)x===i.m?s?x.control(a,g):x.control(o,g):!x.remote&&x.vj&&(x.vj.fill(0),x.tl!==void 0&&x.trk&&(x.tl=x.tr=0),x.auto||(x.v=0)),x.update(g);for(let x of L.items)x.update(g);this.t.relax(this.q.low?1800:3500)}!i.m&&this.playing&&this.walk(l,s?a:o),this.playing&&!this.over&&(this.time+=l)}this.fx.update(l,(y,g)=>this.t.height(y,g),this.px||400);let h=this.t.flush(this.q.low?4:10);if(this.et=(this.et||0)+t,this.et>.3&&this.playing){this.et=0;let y=i.m;if(this.held=y?.hang?.item||y?.item||y?.hang?.cand()||null,this.stage){let g=0,m=!0;for(let x of this.stage.goals)g+=x.eval(),x.done||(m=!1);this.sp=g/this.stage.goals.length,m&&this.net.role!=="guest"&&!n&&this.go(this.si+1)}L.helpDirty&&(L.helpDirty=0,this.ui.help(i.m),this.tbtns())}jt.ghost.opacity=.26+Math.sin(this.clock*4)*.1;let c=i.m?.hang?.item,d=c&&L.findSlot(c);jt.ghost.color.setHex(d?3997578:16761856),this.camera(t),this.avatars(t),this.sync(t),this.w.update(t,{eye:L.eye,focus:this.focus});let u=i.m,p=this.w.night||this.lightOn;if(this.head.visible=!!(p&&u&&this.playing),this.head.visible&&(u.eyeWorld(st),ut.set(0,u.fixed?-.4:.55,-1.2),this.head.position.copy(u.cab.g.localToWorld(ut.add(u.cab.eye))),this.head.target.position.copy(u.cab.g.localToWorld(Ft.set(0,-1.2,-10))),this.head.intensity=420),u&&u.on>.4&&Math.random()<t*9*(.3+u.press)&&!u.fixed){let y=u.loc((u.mini,.5),u.type==="spycharka"?-.8:1);st.set(y[0],u.y+(u.mini?1.9:3.1),y[1]),this.fx.dust(st,1,.7,.05+u.press*.1,.9)}u&&!u.fixed&&Math.abs(u.v)>1&&!this.w.isRain&&Math.random()<t*9&&(st.set(u.x,u.y+.2,u.z),this.fx.dust(st,0,2,.09));let f=this.stage?.goals.find(y=>!y.done)?.where?.();if(this.beacon.visible=!!f&&this.playing&&this.ovOn!==!1,f){let y=this.t.height(f[0],f[1]);this.beacon.position.set(f[0],y+3+Math.sin(this.clock*2.5)*.2,f[1]),this.beacon.rotation.y=this.clock,Math.hypot(f[0]-L.eye.x,f[1]-L.eye.z)<5&&(this.beacon.visible=!1)}this.snd.frame(t,L.mach,this.playing?u:null,L.eye,{cab:u&&i.cam===0,weld:this.working&&this.ap?.tool==="weld"}),this.ht=(this.ht||0)+t,this.ht>.12&&this.playing&&(this.ht=0,this.hudUpd(r,a)),this.sc=(this.sc||0)+1,this.r.shadowMap.autoUpdate=!this.q.low||this.sc%2===0,this.r.render(this.scene,this.cam),r||this.perf(t)}hudUpd(t,i){let r=this.me,a=r.m,s=this.stage;if(this.ui.task(s,this.si,this.M.free||this.over?0:this.M.stages.length,this.over,s?this.sp||0:this.over?1:0,this.fmt(this.time),this.dmg),this.ui.dash(a,["","Pieszo, puste r\u0119ce",r.load?"\u0141opata, pe\u0142na":"\u0141opata","Zag\u0119szczarka p\u0142ytowa"][r.tool]),a&&(r.cam===0||t)){let h=new Date;Np(a,{clock:h.getHours()+":"+String(h.getMinutes()).padStart(2,"0"),rows:a.info()})}{let h=s?.rec,c=h==="pieszo"?!!a:h&&a?.type!==h&&this.recM(),d=Xe("trec"),u=c?h==="pieszo"?"Id\u017A pieszo do zadania":"Przesi\u0105d\u017A si\u0119: "+Ro[h].n:"";if(d.hidden=!u,u){let p=u+(jr?"":" (G)");d.textContent!==p&&(d.textContent=p)}}Xe("x").hidden=!!a;let n=Xe("use"),o="",l=0;if(this.act&&!a){let h=this.act[0].pts[this.act[1]];o=(jr?"Przytrzymaj \u201EWykonaj\u201D: ":"Przytrzymaj F: ")+h.label,l=this.ap===h?this.apt/h.dur:0}else!a&&this.near?o=(jr?"Wsi\u0105d\u017A: ":"E: wsi\u0105d\u017A, ")+this.near.model:a?.hang&&!a.hang.item&&a.hang.cand()?o=(jr?"Podepnij: ":"F: podepnij, ")+a.hang.cand().def.name:a?.hang?.item&&L.findSlot(a.hang.item)?o=jr?"W obrysie. Odepnij.":"W obrysie. F: odepnij":a?.near&&!a.item&&(o="Wid\u0142y w palecie. Unie\u015B wysi\u0119gnik.");n.hidden=!o,o&&(Xe("ul").textContent=o,Xe("ub").parentElement.hidden=!l,Xe("ub").style.width=l*100+"%"),this.mpt=(this.mpt||0)+1,this.mpt%5===0&&this.ui.minimap(this.t,r,s,this.others),t&&this.mpt%2===0&&(this.vmsg&&(this.vmsg[1]-=.25,this.vmsg[1]<0&&(this.vmsg=null)),this.vr.hud({t:s?s.t:"Swobodna budowa",d:this.vmsg?this.vmsg[0]:o.replace("F:","A:").replace("E:","B:").replace("Przytrzymaj F","Przytrzymaj A")||s?.d||"",p:l||this.sp||0,rows:a?a.info():[["Czas",this.fmt(this.time)]]}))}perf(t){if(this.fa=xt(this.fa||1/60,t,1,t),this.ft=(this.ft||0)+t,this.ft<2.5||document.hidden)return;this.ft=0;let i=1/this.fa,r=this.pr;i<34&&r>.65?r*=.85:i>56&&r<Math.min(devicePixelRatio||1,this.q.pr)&&(r=Math.min(r*1.08,this.q.pr)),Math.abs(r-this.pr)>.02&&(this.pr=r,this.rs=1)}},Yp=new tc;window.app=Yp;window.G=L;Yp.init().catch(e=>{console.error(e),Xe("lt").textContent="Nie uda\u0142o si\u0119 uruchomi\u0107 gry: "+e.message+". Sprawd\u017A, czy przegl\u0105darka obs\u0142uguje WebGL 2."});

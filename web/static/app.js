var fg=Object.defineProperty;var pg=(r,e,t)=>e in r?fg(r,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[e]=t;var Kd=(r,e,t)=>pg(r,typeof e!="symbol"?e+"":e,t);var Xf=0,qh=1,Yf=2;var Ns=1,Kf=2,Rr=3,On=0,nn=1,xt=2,Gi=0,Cr=1,Jn=2,Xh=3,Yh=4,Al=5;var Us=100,Zf=101,jf=102,$f=103,Jf=104,Ua=200,Fa=201,Qf=202,ep=203,Kh=204,Zh=205,tp=206,np=207,ip=208,sp=209,rp=210,ap=211,op=212,lp=213,cp=214,Jo=0,Qo=1,el=2,ar=3,tl=4,nl=5,il=6,sl=7,jh=0,hp=1,up=2,ln=0,ka=1,Oa=2,Ba=3,Fs=4,za=5,Ha=6,Va=7,Lh="attached",dp="detached",$h=300,Wi=301,ls=302,Ga=303,Wa=304,ci=1e3,Un=1001,or=1002,_t=1003,Pr=1004;var qa=1005;var yt=1006,Rl=1007;var gi=1008;var Sn=1009,Jh=1010,Qh=1011,Ir=1012,Cl=1013,Qn=1014,vn=1015,Ut=1016,Pl=1017,Il=1018,ks=1020,eu=35902,tu=35899,nu=1021,iu=1022,Bn=1023,hi=1026,xi=1027,Ll=1028,Dl=1029,cs=1030,Nl=1031;var Ul=1033,Xa=33776,Ya=33777,Ka=33778,Za=33779,Fl=35840,kl=35841,Ol=35842,Bl=35843,zl=36196,Hl=37492,Vl=37496,Gl=37488,Wl=37489,ja=37490,ql=37491,Xl=37808,Yl=37809,Kl=37810,Zl=37811,jl=37812,$l=37813,Jl=37814,Ql=37815,ec=37816,tc=37817,nc=37818,ic=37819,sc=37820,rc=37821,ac=36492,oc=36494,lc=36495,cc=36283,hc=36284,$a=36285,uc=36286;var ws=2300,Es=2301,jo=2302,Dh=2303,Nh=2400,Uh=2401,Fh=2402,fp=2500;var su=0,Ja=1,Lr=2,pp=3200;var dc=0,mp=1,An="",bt="srgb",pn="srgb-linear",da="linear",ct="srgb";var $o=7680;var gp=519,xp=512,vp=513,_p=514,ru=515,yp=516,Mp=517,au=518,ou=519,lu=35044;var cu="300 es",Fn=2e3,lr=2001;function mg(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}var gg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(gg.Float16Array=Float16Array);function xg(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function cr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Sp(){let r=cr("canvas");return r.style.display="block",r}var Zd={},hr=null;function fa(...r){let e="THREE."+r.shift();hr?hr("log",e,...r):console.log(e,...r)}function bp(r){let e=r[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=r[1];t&&t.isStackTrace?r[0]+=" "+t.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function Ie(...r){r=bp(r);let e="THREE."+r.shift();if(hr)hr("warn",e,...r);else{let t=r[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...r)}}function Ue(...r){r=bp(r);let e="THREE."+r.shift();if(hr)hr("error",e,...r);else{let t=r[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...r)}}function kn(...r){let e=r.join(" ");e in Zd||(Zd[e]=!0,Ie(...r))}function Tp(r,e,t){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var wp={[Jo]:Jo,[el]:il,[tl]:tl,[ar]:nl,[Qo]:Qo,[il]:el,[sl]:sl,[nl]:ar},ui=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,e);e.target=null}}},an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],jd=1234567,la=Math.PI/180,As=180/Math.PI;function vi(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(an[r&255]+an[r>>8&255]+an[r>>16&255]+an[r>>24&255]+"-"+an[e&255]+an[e>>8&255]+"-"+an[e>>16&15|64]+an[e>>24&255]+"-"+an[t&63|128]+an[t>>8&255]+"-"+an[t>>16&255]+an[t>>24&255]+an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]).toLowerCase()}function je(r,e,t){return Math.max(e,Math.min(t,r))}function hu(r,e){return(r%e+e)%e}function vg(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)}function _g(r,e,t){return r!==e?(t-r)/(e-r):0}function ca(r,e,t){return(1-t)*r+t*e}function yg(r,e,t,n){return ca(r,e,1-Math.exp(-t*n))}function Mg(r,e=1){return e-Math.abs(hu(r,e*2)-e)}function Sg(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function bg(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function Tg(r,e){return r+Math.floor(Math.random()*(e-r+1))}function wg(r,e){return r+Math.random()*(e-r)}function Eg(r){return r*(.5-Math.random())}function Ag(r){r!==void 0&&(jd=r);let e=jd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Rg(r){return r*la}function Cg(r){return r*As}function Pg(r){return r>0&&Number.isInteger(r)&&2**Math.round(Math.log2(r))===r}function Ig(r){return Math.pow(2,Math.ceil(Math.log2(r)))}function Qa(r){return Math.pow(2,Math.floor(Math.log2(r)))}function Lg(r,e,t,n,i){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+n)/2),h=a((e+n)/2),u=s((e-n)/2),d=a((e-n)/2),f=s((n-e)/2),p=a((n-e)/2);switch(i){case"XYX":r.set(o*h,l*u,l*d,o*c);break;case"YZY":r.set(l*d,o*h,l*u,o*c);break;case"ZXZ":r.set(l*u,l*d,o*h,o*c);break;case"XZX":r.set(o*h,l*p,l*f,o*c);break;case"YXY":r.set(l*f,o*h,l*p,o*c);break;case"ZYZ":r.set(l*p,l*f,o*h,o*c);break;default:Ie("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function fc(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function uu(r,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return r;let t=fc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/t,-1)}function du(r,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return r;let t=fc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*t)}var Dr={DEG2RAD:la,RAD2DEG:As,generateUUID:vi,clamp:je,euclideanModulo:hu,mapLinear:vg,inverseLerp:_g,lerp:ca,damp:yg,pingpong:Mg,smoothstep:Sg,smootherstep:bg,randInt:Tg,randFloat:wg,randFloatSpread:Eg,seededRandom:Ag,degToRad:Rg,radToDeg:Cg,isPowerOfTwo:Pg,ceilPowerOfTwo:Ig,floorPowerOfTwo:Qa,setQuaternionFromProperEuler:Lg,normalize:du,denormalize:uu},vu=class vu{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*i+e.x,this.y=s*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};vu.prototype.isVector2=!0;var ie=vu,mn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=s[a+0],f=s[a+1],p=s[a+2],v=s[a+3];if(u!==v||l!==d||c!==f||h!==p){let g=l*d+c*f+h*p+u*v;g<0&&(d=-d,f=-f,p=-p,v=-v,g=-g);let m=1-o;if(g<.9995){let _=Math.acos(g),w=Math.sin(_);m=Math.sin(m*_)/w,o=Math.sin(o*_)/w,l=l*m+d*o,c=c*m+f*o,h=h*m+p*o,u=u*m+v*o}else{l=l*m+d*o,c=c*m+f*o,h=h*m+p*o,u=u*m+v*o;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[a],d=s[a+1],f=s[a+2],p=s[a+3];return e[t]=o*p+h*u+l*f-c*d,e[t+1]=l*p+h*d+c*u-o*f,e[t+2]=c*p+h*f+o*d-l*u,e[t+3]=h*p-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(s/2),d=l(n/2),f=l(i/2),p=l(s/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:Ie("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(a-i)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(s+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(s-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-i)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+i*c-s*l,this._y=i*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},_u=class _u{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion($d.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion($d.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),h=2*(o*t-s*i),u=2*(s*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-s*u,this.z=i+l*u+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-s*o,this.y=s*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return nh.copy(this).projectOnVector(e),this.sub(nh)}reflect(e){return this.sub(nh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};_u.prototype.isVector3=!0;var P=_u,nh=new P,$d=new mn,yu=class yu{constructor(e,t,n,i,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c)}set(e,t,n,i,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],v=i[0],g=i[3],m=i[6],_=i[1],w=i[4],T=i[7],E=i[2],M=i[5],x=i[8];return s[0]=a*v+o*_+l*E,s[3]=a*g+o*w+l*M,s[6]=a*m+o*T+l*x,s[1]=c*v+h*_+u*E,s[4]=c*g+h*w+u*M,s[7]=c*m+h*T+u*x,s[2]=d*v+f*_+p*E,s[5]=d*g+f*w+p*M,s[8]=d*m+f*T+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*s*h+n*o*l+i*s*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*s,f=c*s-a*l,p=t*u+n*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return e[0]=u*v,e[1]=(i*c-h*n)*v,e[2]=(o*n-i*a)*v,e[3]=d*v,e[4]=(h*t-i*l)*v,e[5]=(i*s-o*t)*v,e[6]=f*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return kn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ih.makeScale(e,t)),this}rotate(e){return kn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ih.makeRotation(-e)),this}translate(e,t){return kn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ih.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};yu.prototype.isMatrix3=!0;var He=yu,ih=new He,Jd=new He().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qd=new He().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Dg(){let r={enabled:!0,workingColorSpace:pn,spaces:{},convert:function(i,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===ct&&(i.r=Pi(i.r),i.g=Pi(i.g),i.b=Pi(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ct&&(i.r=rr(i.r),i.g=rr(i.g),i.b=rr(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===An?da:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[pn]:{primaries:e,whitePoint:n,transfer:da,toXYZ:Jd,fromXYZ:Qd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:bt},outputColorSpaceConfig:{drawingBufferColorSpace:bt}},[bt]:{primaries:e,whitePoint:n,transfer:ct,toXYZ:Jd,fromXYZ:Qd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:bt}}}),r}var Ke=Dg();function Pi(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function rr(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Hs,rl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Hs===void 0&&(Hs=cr("canvas")),Hs.width=e.width,Hs.height=e.height;let i=Hs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Hs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=cr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=Pi(s[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Pi(t[n]/255)*255):t[n]=Pi(t[n]);return{data:t,width:e.width,height:e.height}}else return Ie("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ng=0,ur=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ng++}),this.uuid=vi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(sh(i[a].image)):s.push(sh(i[a]))}else s=sh(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function sh(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?rl.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(Ie("Texture: Unable to serialize Texture."),{})}var Ug=0,rh=new P,zt=class r extends ui{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=Un,i=Un,s=yt,a=gi,o=Bn,l=Sn,c=r.DEFAULT_ANISOTROPY,h=An){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ug++}),this.uuid=vi(),this.name="",this.source=new ur(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ie(0,0),this.repeat=new ie(1,1),this.center=new ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(rh).x}get height(){return this.source.getSize(rh).y}get depth(){return this.source.getSize(rh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ie(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ie(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$h)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ci:e.x=e.x-Math.floor(e.x);break;case Un:e.x=e.x<0?0:1;break;case or:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ci:e.y=e.y-Math.floor(e.y);break;case Un:e.y=e.y<0?0:1;break;case or:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};zt.DEFAULT_IMAGE=null;zt.DEFAULT_MAPPING=$h;zt.DEFAULT_ANISOTROPY=1;var Mu=class Mu{constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=je(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,T=(f+1)/2,E=(m+1)/2,M=(h+d)/4,x=(u+v)/4,b=(p+g)/4;return w>T&&w>E?w<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(w),i=M/n,s=x/n):T>E?T<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(T),n=M/i,s=b/i):E<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(E),n=x/s,i=b/s),this.set(n,i,s,t),this}let _=Math.sqrt((g-p)*(g-p)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(u-v)/_,this.z=(d-h)/_,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this.w=je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this.w=je(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Mu.prototype.isVector4=!0;var Xe=Mu,al=class extends ui{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Xe(0,0,e,t),this.scissorTest=!1,this.viewport=new Xe(0,0,e,t),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new zt({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:yt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++){let o=this.textures[s],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=e,i.image.height=t,i.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new ur(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tt=class extends al{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},pa=class extends zt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=_t,this.minFilter=_t,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ol=class extends zt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=_t,this.minFilter=_t,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var El=class El{constructor(e,t,n,i,s,a,o,l,c,h,u,d,f,p,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c,h,u,d,f,p,v,g)}set(e,t,n,i,s,a,o,l,c,h,u,d,f,p,v,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=s,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new El().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/Vs.setFromMatrixColumn(e,0).length(),s=1/Vs.setFromMatrixColumn(e,1).length(),a=1/Vs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=a*h,f=a*u,p=o*h,v=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+p*c,t[5]=d-v*c,t[9]=-o*l,t[2]=v-d*c,t[6]=p+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,p=c*h,v=c*u;t[0]=d+v*o,t[4]=p*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-p,t[6]=v+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,p=c*h,v=c*u;t[0]=d-v*o,t[4]=-a*u,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*h,t[9]=v-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,p=o*h,v=o*u;t[0]=l*h,t[4]=p*c-f,t[8]=d*c+v,t[1]=l*u,t[5]=v*c+d,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,p=o*l,v=o*c;t[0]=l*h,t[4]=v-d*u,t[8]=p*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+p,t[10]=d-v*u}else if(e.order==="XZY"){let d=a*l,f=a*c,p=o*l,v=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+v,t[5]=a*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=o*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Fg,e,kg)}lookAt(e,t,n){let i=this.elements;return Tn.subVectors(e,t),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),$i.crossVectors(n,Tn),$i.lengthSq()===0&&(Math.abs(n.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),$i.crossVectors(n,Tn)),$i.normalize(),xo.crossVectors(Tn,$i),i[0]=$i.x,i[4]=xo.x,i[8]=Tn.x,i[1]=$i.y,i[5]=xo.y,i[9]=Tn.y,i[2]=$i.z,i[6]=xo.z,i[10]=Tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],v=n[6],g=n[10],m=n[14],_=n[3],w=n[7],T=n[11],E=n[15],M=i[0],x=i[4],b=i[8],L=i[12],C=i[1],U=i[5],k=i[9],N=i[13],z=i[2],W=i[6],j=i[10],G=i[14],J=i[3],q=i[7],Q=i[11],ye=i[15];return s[0]=a*M+o*C+l*z+c*J,s[4]=a*x+o*U+l*W+c*q,s[8]=a*b+o*k+l*j+c*Q,s[12]=a*L+o*N+l*G+c*ye,s[1]=h*M+u*C+d*z+f*J,s[5]=h*x+u*U+d*W+f*q,s[9]=h*b+u*k+d*j+f*Q,s[13]=h*L+u*N+d*G+f*ye,s[2]=p*M+v*C+g*z+m*J,s[6]=p*x+v*U+g*W+m*q,s[10]=p*b+v*k+g*j+m*Q,s[14]=p*L+v*N+g*G+m*ye,s[3]=_*M+w*C+T*z+E*J,s[7]=_*x+w*U+T*W+E*q,s[11]=_*b+w*k+T*j+E*Q,s[15]=_*L+w*N+T*G+E*ye,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],v=e[7],g=e[11],m=e[15],_=l*f-c*d,w=o*f-c*u,T=o*d-l*u,E=a*f-c*h,M=a*d-l*h,x=a*u-o*h;return t*(v*_-g*w+m*T)-n*(p*_-g*E+m*M)+i*(p*w-v*E+m*x)-s*(p*T-v*M+g*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(s*h-o*l)+i*(s*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],v=e[13],g=e[14],m=e[15],_=t*o-n*a,w=t*l-i*a,T=t*c-s*a,E=n*l-i*o,M=n*c-s*o,x=i*c-s*l,b=h*v-u*p,L=h*g-d*p,C=h*m-f*p,U=u*g-d*v,k=u*m-f*v,N=d*m-f*g,z=_*N-w*k+T*U+E*C-M*L+x*b;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/z;return e[0]=(o*N-l*k+c*U)*W,e[1]=(i*k-n*N-s*U)*W,e[2]=(v*x-g*M+m*E)*W,e[3]=(d*M-u*x-f*E)*W,e[4]=(l*C-a*N-c*L)*W,e[5]=(t*N-i*C+s*L)*W,e[6]=(g*T-p*x-m*w)*W,e[7]=(h*x-d*T+f*w)*W,e[8]=(a*k-o*C+c*b)*W,e[9]=(n*C-t*k-s*b)*W,e[10]=(p*M-v*T+m*_)*W,e[11]=(u*T-h*M-f*_)*W,e[12]=(o*L-a*U-l*b)*W,e[13]=(t*U-n*L+i*b)*W,e[14]=(v*w-p*E-g*_)*W,e[15]=(h*E-u*w+d*_)*W,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,a){return this.set(1,n,s,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,u=o+o,d=s*c,f=s*h,p=s*u,v=a*h,g=a*u,m=o*u,_=l*c,w=l*h,T=l*u,E=n.x,M=n.y,x=n.z;return i[0]=(1-(v+m))*E,i[1]=(f+T)*E,i[2]=(p-w)*E,i[3]=0,i[4]=(f-T)*M,i[5]=(1-(d+m))*M,i[6]=(g+_)*M,i[7]=0,i[8]=(p+w)*x,i[9]=(g-_)*x,i[10]=(1-(d+v))*x,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let a=Vs.set(i[0],i[1],i[2]).length(),o=Vs.set(i[4],i[5],i[6]).length(),l=Vs.set(i[8],i[9],i[10]).length();s<0&&(a=-a),Xn.copy(this);let c=1/a,h=1/o,u=1/l;return Xn.elements[0]*=c,Xn.elements[1]*=c,Xn.elements[2]*=c,Xn.elements[4]*=h,Xn.elements[5]*=h,Xn.elements[6]*=h,Xn.elements[8]*=u,Xn.elements[9]*=u,Xn.elements[10]*=u,t.setFromRotationMatrix(Xn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,i,s,a,o=Fn,l=!1){let c=this.elements,h=2*s/(t-e),u=2*s/(n-i),d=(t+e)/(t-e),f=(n+i)/(n-i),p,v;if(l)p=s/(a-s),v=a*s/(a-s);else if(o===Fn)p=-(a+s)/(a-s),v=-2*a*s/(a-s);else if(o===lr)p=-a/(a-s),v=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,s,a,o=Fn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-i),d=-(t+e)/(t-e),f=-(n+i)/(n-i),p,v;if(l)p=1/(a-s),v=a/(a-s);else if(o===Fn)p=-2/(a-s),v=-(a+s)/(a-s);else if(o===lr)p=-1/(a-s),v=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};El.prototype.isMatrix4=!0;var Ge=El,Vs=new P,Xn=new Ge,Fg=new P(0,0,0),kg=new P(1,1,1),$i=new P,xo=new P,Tn=new P,ef=new Ge,tf=new mn,Ii=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(je(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-je(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ie("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ef.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ef,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return tf.setFromEuler(this),this.setFromQuaternion(tf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ii.DEFAULT_ORDER="XYZ";var dr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Og=0,nf=new P,Gs=new mn,Ti=new Ge,vo=new P,Zr=new P,Bg=new P,zg=new mn,sf=new P(1,0,0),rf=new P(0,1,0),af=new P(0,0,1),of={type:"added"},Hg={type:"removed"},Ws={type:"childadded",child:null},ah={type:"childremoved",child:null},oh=!0,lh=!0,Nt=class r extends ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Og++}),this.uuid=vi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new P,t=new Ii,n=new mn,i=new P(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ge},normalMatrix:{value:new He}}),this.matrix=new Ge,this.matrixWorld=new Ge,this.matrixAutoUpdate=oh,this.matrixWorldAutoUpdate=lh,this.matrixWorldNeedsUpdate=!1,this.layers=new dr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Gs.setFromAxisAngle(e,t),this.quaternion.multiply(Gs),this}rotateOnWorldAxis(e,t){return Gs.setFromAxisAngle(e,t),this.quaternion.premultiply(Gs),this}rotateX(e){return this.rotateOnAxis(sf,e)}rotateY(e){return this.rotateOnAxis(rf,e)}rotateZ(e){return this.rotateOnAxis(af,e)}translateOnAxis(e,t){return nf.copy(e).applyQuaternion(this.quaternion),this.position.add(nf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(sf,e)}translateY(e){return this.translateOnAxis(rf,e)}translateZ(e){return this.translateOnAxis(af,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ti.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?vo.copy(e):vo.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ti.lookAt(Zr,vo,this.up):Ti.lookAt(vo,Zr,this.up),this.quaternion.setFromRotationMatrix(Ti),i&&(Ti.extractRotation(i.matrixWorld),Gs.setFromRotationMatrix(Ti),this.quaternion.premultiply(Gs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ue("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(of),Ws.child=e,this.dispatchEvent(Ws),Ws.child=null):Ue("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Hg),ah.child=e,this.dispatchEvent(ah),ah.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ti.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ti.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ti),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(of),Ws.child=e,this.dispatchEvent(Ws),Ws.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,e,Bg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,zg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return kn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),oh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){kn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),oh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return kn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),lh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){kn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),lh=e}};Nt.DEFAULT_UP=new P(0,1,0);var dt=class extends Nt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Vg={type:"move"},fr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,n),m=this._getHandJoint(c,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Vg)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new dt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ep={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yn={h:0,s:0,l:0},ys={h:0,s:0,l:0};function ch(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var fe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ke.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Ke.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ke.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Ke.workingColorSpace){if(e=hu(e,1),t=je(t,0,1),n=je(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=ch(a,s,e+1/3),this.g=ch(a,s,e),this.b=ch(a,s,e-1/3)}return Ke.colorSpaceToWorking(this,i),this}setStyle(e,t=bt){function n(s){s!==void 0&&parseFloat(s)<1&&Ie("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ie("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);Ie("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=bt){let n=Ep[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ie("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Pi(e.r),this.g=Pi(e.g),this.b=Pi(e.b),this}copyLinearToSRGB(e){return this.r=rr(e.r),this.g=rr(e.g),this.b=rr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=bt){return Ke.workingToColorSpace(on.copy(this),e),Math.round(je(on.r*255,0,255))*65536+Math.round(je(on.g*255,0,255))*256+Math.round(je(on.b*255,0,255))}getHexString(e=bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ke.workingColorSpace){Ke.workingToColorSpace(on.copy(this),t);let n=on.r,i=on.g,s=on.b,a=Math.max(n,i,s),o=Math.min(n,i,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ke.workingColorSpace){return Ke.workingToColorSpace(on.copy(this),t),e.r=on.r,e.g=on.g,e.b=on.b,e}getStyle(e=bt){Ke.workingToColorSpace(on.copy(this),e);let t=on.r,n=on.g,i=on.b;return e!==bt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Yn),this.setHSL(Yn.h+e,Yn.s+t,Yn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Yn),e.getHSL(ys),Yn.s===0&&(Yn.h=ys.h),ys.s===0&&(ys.h=Yn.h);let n=ca(Yn.h,ys.h,t),i=ca(Yn.s,ys.s,t),s=ca(Yn.l,ys.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new fe;fe.NAMES=Ep;var Li=class r{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new fe(e),this.near=t,this.far=n}clone(){return new r(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ns=class extends Nt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ii,this.environmentIntensity=1,this.environmentRotation=new Ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Kn=new P,wi=new P,hh=new P,Ei=new P,qs=new P,Xs=new P,lf=new P,uh=new P,dh=new P,fh=new P,ph=new Xe,mh=new Xe,gh=new Xe,pr=class r{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Kn.subVectors(e,t),i.cross(Kn);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Kn.subVectors(i,t),wi.subVectors(n,t),hh.subVectors(e,t);let a=Kn.dot(Kn),o=Kn.dot(wi),l=Kn.dot(hh),c=wi.dot(wi),h=wi.dot(hh),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return s.set(1-f-p,p,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Ei)===null?!1:Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getInterpolation(e,t,n,i,s,a,o,l){return this.getBarycoord(e,t,n,i,Ei)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ei.x),l.addScaledVector(a,Ei.y),l.addScaledVector(o,Ei.z),l)}static getInterpolatedAttribute(e,t,n,i,s,a){return ph.setScalar(0),mh.setScalar(0),gh.setScalar(0),ph.fromBufferAttribute(e,t),mh.fromBufferAttribute(e,n),gh.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(ph,s.x),a.addScaledVector(mh,s.y),a.addScaledVector(gh,s.z),a}static isFrontFacing(e,t,n,i){return Kn.subVectors(n,t),wi.subVectors(e,t),Kn.cross(wi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Kn.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),Kn.cross(wi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,a,o;qs.subVectors(i,n),Xs.subVectors(s,n),uh.subVectors(e,n);let l=qs.dot(uh),c=Xs.dot(uh);if(l<=0&&c<=0)return t.copy(n);dh.subVectors(e,i);let h=qs.dot(dh),u=Xs.dot(dh);if(h>=0&&u<=h)return t.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(qs,a);fh.subVectors(e,s);let f=qs.dot(fh),p=Xs.dot(fh);if(p>=0&&f<=p)return t.copy(s);let v=f*c-l*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Xs,o);let g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return lf.subVectors(s,i),o=(u-h)/(u-h+(f-p)),t.copy(i).addScaledVector(lf,o);let m=1/(g+v+d);return a=v*m,o=d*m,t.copy(n).addScaledVector(qs,a).addScaledVector(Xs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},En=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Zn):Zn.fromBufferAttribute(s,a),Zn.applyMatrix4(e.matrixWorld),this.expandByPoint(Zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),_o.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),_o.copy(n.boundingBox)),_o.applyMatrix4(e.matrixWorld),this.union(_o)}let i=e.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Zn),Zn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(jr),yo.subVectors(this.max,jr),Ys.subVectors(e.a,jr),Ks.subVectors(e.b,jr),Zs.subVectors(e.c,jr),!xh(Gg,Ys,Ks,Zs,yo)))return!1;Ji.subVectors(Ks,Ys),Qi.subVectors(Zs,Ks),Ms.subVectors(Ys,Zs);let t=[0,-Ji.z,Ji.y,0,-Qi.z,Qi.y,0,-Ms.z,Ms.y,Ji.z,0,-Ji.x,Qi.z,0,-Qi.x,Ms.z,0,-Ms.x,-Ji.y,Ji.x,0,-Qi.y,Qi.x,0,-Ms.y,Ms.x,0];return xh(t,Ys,Ks,Zs,yo)?(Mo.crossVectors(Ji,Qi),t=[Mo.x,Mo.y,Mo.z],xh(t,Ys,Ks,Zs,yo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ai),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ai=[new P,new P,new P,new P,new P,new P,new P,new P],Zn=new P,_o=new En,Ys=new P,Ks=new P,Zs=new P,Ji=new P,Qi=new P,Ms=new P,jr=new P,yo=new P,Mo=new P,Ss=new P,Gg=[1,0,0,0,1,0,0,0,1];function xh(r,e,t,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){Ss.fromArray(r,s);let o=i.x*Math.abs(Ss.x)+i.y*Math.abs(Ss.y)+i.z*Math.abs(Ss.z),l=e.dot(Ss),c=t.dot(Ss),h=n.dot(Ss);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Bt=new P,So=new ie,Wg=0,at=class extends ui{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=lu,this.updateRanges=[],this.gpuType=vn,this.version=0,this._normalizationScale=e!==void 0?fc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)So.fromBufferAttribute(this,t),So.applyMatrix3(e),this.setXY(t,So.x,So.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix3(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):uu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):du(e,this.array)}};var mr=class extends at{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var gr=class extends at{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var tt=class extends at{constructor(e,t,n){super(new Float32Array(e),t,n)}},qg=new En,$r=new P,vh=new P,_n=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):qg.setFromPoints(e).getCenter(n);let i=0;for(let s=0,a=e.length;s<a;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;$r.subVectors(e,this.center);let t=$r.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector($r,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint($r.copy(e.center).add(vh)),this.expandByPoint($r.copy(e.center).sub(vh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Xg=0,Nn=new Ge,_h=new Nt,js=new P,wn=new En,Jr=new En,ai=new P,bo=new P,To=new P,ot=class r extends ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xg++}),this.uuid=vi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(mg(e)?gr:mr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new He().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Nn.makeRotationFromQuaternion(e),this.applyMatrix4(Nn),this}rotateX(e){return Nn.makeRotationX(e),this.applyMatrix4(Nn),this}rotateY(e){return Nn.makeRotationY(e),this.applyMatrix4(Nn),this}rotateZ(e){return Nn.makeRotationZ(e),this.applyMatrix4(Nn),this}translate(e,t,n){return Nn.makeTranslation(e,t,n),this.applyMatrix4(Nn),this}scale(e,t,n){return Nn.makeScale(e,t,n),this.applyMatrix4(Nn),this}lookAt(e){return _h.lookAt(e),_h.updateMatrix(),this.applyMatrix4(_h.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(js).negate(),this.translate(js.x,js.y,js.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new tt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&Ie("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new En);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ue("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];wn.setFromBufferAttribute(s),this.morphTargetsRelative?(bo.addVectors(this.boundingBox.min,wn.min),To.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(bo),this.boundingBox.expandByPoint(To)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ue('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _n);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ue("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(wn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Jr.setFromBufferAttribute(o),this.morphTargetsRelative?(bo.addVectors(wn.min,Jr.min),To.addVectors(wn.max,Jr.max),wn.expandByPoint(bo),wn.expandByPoint(To)):(wn.expandByPoint(Jr.min),wn.expandByPoint(Jr.max))}wn.getCenter(n);let i=0;for(let s=0,a=e.count;s<a;s++)ai.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(ai));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ai.fromBufferAttribute(o,c),l&&(js.fromBufferAttribute(e,c),ai.add(js)),i=Math.max(i,n.distanceToSquared(ai))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Ue('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ue("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,s=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new at(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)o[L]=new P,l[L]=new P;let h=new P,u=new P,d=new P,f=new ie,p=new ie,v=new ie,g=new P,m=new P;function _(L,C,U){c[L]=c[C]=c[U]=1,h.fromBufferAttribute(n,L),u.fromBufferAttribute(n,C),d.fromBufferAttribute(n,U),f.fromBufferAttribute(s,L),p.fromBufferAttribute(s,C),v.fromBufferAttribute(s,U),u.sub(h),d.sub(h),p.sub(f),v.sub(f);let k=1/(p.x*v.y-v.x*p.y);isFinite(k)&&(g.copy(u).multiplyScalar(v.y).addScaledVector(d,-p.y).multiplyScalar(k),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-v.x).multiplyScalar(k),o[L].add(g),o[C].add(g),o[U].add(g),l[L].add(m),l[C].add(m),l[U].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let L=0,C=w.length;L<C;++L){let U=w[L],k=U.start,N=U.count;for(let z=k,W=Math.min(e.count,k+N);z<W;z+=3)_(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let T=new P,E=new P,M=new P,x=new P;function b(L){M.fromBufferAttribute(i,L),x.copy(M);let C=o[L];T.copy(C),T.sub(M.multiplyScalar(M.dot(C))).normalize(),T.lengthSq()===0&&(Math.abs(x.x)<.9?T.set(1,0,0):T.set(0,1,0),T.crossVectors(x,T).normalize()),E.crossVectors(x,C);let k=E.dot(l[L])<0?-1:1;a.setXYZW(L,T.x,T.y,T.z,k)}for(let L=0,C=n.count;L<C;++L)c[L]&&b(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new at(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new P,s=new P,a=new P,o=new P,l=new P,c=new P,h=new P,u=new P;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),v=e.getX(d+1),g=e.getX(d+2);i.fromBufferAttribute(t,p),s.fromBufferAttribute(t,v),a.fromBufferAttribute(t,g),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ai.fromBufferAttribute(e,t),ai.normalize(),e.setXYZ(t,ai.x,ai.y,ai.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*h;for(let m=0;m<h;m++)d[p++]=c[f++]}return new at(d,h,u)}if(this.index===null)return Ie("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=e(l,n);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=lu,this.updateRanges=[],this.version=0,this.uuid=vi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=cf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=cf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function cf(r){return r.buffer._uuid===void 0&&(r.buffer._uuid=vi()),r.byteOffset===0&&r.byteLength===r.buffer.byteLength?r.buffer._uuid:r.buffer._uuid+":"+r.byteOffset+":"+r.byteLength}var fn=new P,is=class r{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?fc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix4(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyNormalMatrix(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.transformDirection(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){fa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new at(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){fa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):uu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):du(e,this.data.array)}},yh=new P,Yg=new P,Kg=new He,tn=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=yh.subVectors(n,t).cross(Yg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(yh),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Kg.getNormalMatrix(e),i=this.coplanarPoint(yh).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Zg=0,gn=class extends ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zg++}),this.uuid=vi(),this.name="",this.type="Material",this.blending=Cr,this.side=On,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Kh,this.blendDst=Zh,this.blendEquation=Us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new fe(0,0,0),this.blendAlpha=0,this.depthFunc=ar,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$o,this.stencilZFail=$o,this.stencilZPass=$o,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ie(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ie(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=i(e.textures),a=i(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new fe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new tn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ie().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ie().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Di=class extends gn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new fe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},$s,Qr=new P,Js=new P,Qs=new P,er=new ie,ea=new ie,Ap=new Ge,wo=new P,ta=new P,Eo=new P,hf=new ie,Mh=new ie,uf=new ie,ss=class extends Nt{constructor(e=new Di){if(super(),this.isSprite=!0,this.type="Sprite",$s===void 0){$s=new ot;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Rs(t,5);$s.setIndex([0,1,2,0,2,3]),$s.setAttribute("position",new is(n,3,0,!1)),$s.setAttribute("uv",new is(n,2,3,!1))}this.geometry=$s,this.material=e,this.center=new ie(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ue('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Js.setFromMatrixScale(this.matrixWorld),Ap.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Qs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Js.multiplyScalar(-Qs.z);let n=this.material.rotation,i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));let a=this.center;Ao(wo.set(-.5,-.5,0),Qs,a,Js,i,s),Ao(ta.set(.5,-.5,0),Qs,a,Js,i,s),Ao(Eo.set(.5,.5,0),Qs,a,Js,i,s),hf.set(0,0),Mh.set(1,0),uf.set(1,1);let o=e.ray.intersectTriangle(wo,ta,Eo,!1,Qr);if(o===null&&(Ao(ta.set(-.5,.5,0),Qs,a,Js,i,s),Mh.set(0,1),o=e.ray.intersectTriangle(wo,Eo,ta,!1,Qr),o===null))return;let l=e.ray.origin.distanceTo(Qr);l<e.near||l>e.far||t.push({distance:l,point:Qr.clone(),uv:pr.getInterpolation(Qr,wo,ta,Eo,hf,Mh,uf,new ie),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Ao(r,e,t,n,i,s){er.subVectors(r,t).addScalar(.5).multiply(n),i!==void 0?(ea.x=s*er.x-i*er.y,ea.y=i*er.x+s*er.y):ea.copy(er),r.copy(e),r.x+=ea.x,r.y+=ea.y,r.applyMatrix4(Ap)}var Ri=new P,Sh=new P,Ro=new P,Co=new P,rs=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ri)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ri.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ri.copy(this.origin).addScaledVector(this.direction,t),Ri.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Sh.copy(e).add(t).multiplyScalar(.5),Ro.copy(t).sub(e).normalize(),Co.copy(this.origin).sub(Sh);let s=e.distanceTo(t)*.5,a=-this.direction.dot(Ro),o=Co.dot(this.direction),l=-Co.dot(Ro),c=Co.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=s*h,u>=0)if(d>=-p)if(d<=p){let v=1/h;u*=v,d*=v,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Sh).addScaledVector(Ro,d),f}intersectSphere(e,t){if(e.radius<0)return null;Ri.subVectors(e.center,this.origin);let n=Ri.dot(this.direction),i=Ri.dot(Ri)-n*n,s=e.radius*e.radius;if(i>s)return null;let a=Math.sqrt(s-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Ri)!==null}intersectTriangle(e,t,n,i,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,v=t.y-a.y,g=t.z-a.z,m=n.x-a.x,_=n.y-a.y,w=n.z-a.z,T=Math.abs(l),E=Math.abs(c),M=Math.abs(h),x,b,L,C,U,k,N,z,W,j,G,J;if(T>=E&&T>=M?(L=l,k=u,W=p,J=m,l>=0?(x=c,b=h,C=d,U=f,N=v,z=g,j=_,G=w):(x=h,b=c,C=f,U=d,N=g,z=v,j=w,G=_)):E>=M?(L=c,k=d,W=v,J=_,c>=0?(x=h,b=l,C=f,U=u,N=g,z=p,j=w,G=m):(x=l,b=h,C=u,U=f,N=p,z=g,j=m,G=w)):(L=h,k=f,W=g,J=w,h>=0?(x=l,b=c,C=u,U=d,N=p,z=v,j=m,G=_):(x=c,b=l,C=d,U=u,N=v,z=p,j=_,G=m)),L===0)return null;let q=x/L,Q=b/L,ye=1/L,be=C-q*k,et=U-Q*k,Z=N-q*W,xe=z-Q*W,we=j-q*J,Ne=G-Q*J,ve=we*xe-Ne*Z,qe=be*Ne-et*we,kt=Z*et-xe*be;if(i){if(ve<0||qe<0||kt<0)return null}else if((ve<0||qe<0||kt<0)&&(ve>0||qe>0||kt>0))return null;let ke=ve+qe+kt;if(ke===0)return null;let ft=ye*(ve*k+qe*W+kt*J);return(ke>0?ft<0:ft>0)?null:this.at(ft/ke,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ht=class extends gn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.combine=jh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},df=new Ge,bs=new rs,Po=new _n,ff=new P,Io=new P,Lo=new P,Do=new P,pf=new P,mf=new P,gf=new P,No=new ie,Uo=new ie,Fo=new ie,bh=new Xe,ko=new Xe,xf=new P,Oo=new P,Re=class extends Nt{constructor(e=new ot,t=new Ht){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,s=i.attributes[e],a=i.morphAttributes[e],o=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(a&&l){ko.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(bh.fromBufferAttribute(a[c],t),o?ko.addScaledVector(bh,u):ko.addScaledVector(bh.sub(n),u))}n.add(ko)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Po.copy(n.boundingSphere),Po.applyMatrix4(s),bs.copy(e.ray).recast(e.near),!(Po.containsPoint(bs.origin)===!1&&(bs.intersectSphere(Po,ff)===null||bs.origin.distanceToSquared(ff)>(e.far-e.near)**2))&&(df.copy(s).invert(),bs.copy(e.ray).applyMatrix4(df),!(n.boundingBox!==null&&bs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,bs)))}_computeIntersections(e,t,n){let i,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=d.length;p<v;p++){let g=d[p],m=a[g.materialIndex],_=Math.max(g.start,f.start),w=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let T=_,E=w;T<E;T+=3){let M=o.getX(T),x=o.getX(T+1),b=o.getX(T+2);i=Bo(this,m,e,n,c,h,u,M,x,b),i&&(i.faceIndex=Math.floor(T/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let p=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let g=p,m=v;g<m;g+=3){let _=o.getX(g),w=o.getX(g+1),T=o.getX(g+2);i=Bo(this,a,e,n,c,h,u,_,w,T),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,v=d.length;p<v;p++){let g=d[p],m=a[g.materialIndex],_=Math.max(g.start,f.start),w=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let T=_,E=w;T<E;T+=3){let M=T,x=T+1,b=T+2;i=Bo(this,m,e,n,c,h,u,M,x,b),i&&(i.faceIndex=Math.floor(T/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let p=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let g=p,m=v;g<m;g+=3){let _=g,w=g+1,T=g+2;i=Bo(this,a,e,n,c,h,u,_,w,T),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}};function jg(r,e,t,n,i,s,a,o){let l;if(e.side===nn?l=n.intersectTriangle(a,s,i,!0,o):l=n.intersectTriangle(i,s,a,e.side===On,o),l===null)return null;Oo.copy(o),Oo.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo(Oo);return c<t.near||c>t.far?null:{distance:c,point:Oo.clone(),object:r}}function Bo(r,e,t,n,i,s,a,o,l,c){r.getVertexAttribute("position",o,Io),r.getVertexAttribute("position",l,Lo),r.getVertexAttribute("position",c,Do);let h=jg(r,e,t,n,Io,Lo,Do,xf);if(h){let u=new P;pr.getBarycoord(xf,Io,Lo,Do,u),i&&(r.getVertexAttribute("uv",o,No),r.getVertexAttribute("uv",l,Uo),r.getVertexAttribute("uv",c,Fo),h.uv=new ie().addScaledVector(No,u.x).addScaledVector(Uo,u.y).addScaledVector(Fo,u.z)),s&&(r.getVertexAttribute("uv1",o,No),r.getVertexAttribute("uv1",l,Uo),r.getVertexAttribute("uv1",c,Fo),h.uv1=new ie().addScaledVector(No,u.x).addScaledVector(Uo,u.y).addScaledVector(Fo,u.z)),a&&(r.getVertexAttribute("normal",o,pf),r.getVertexAttribute("normal",l,mf),r.getVertexAttribute("normal",c,gf),h.normal=new P().addScaledVector(pf,u.x).addScaledVector(mf,u.y).addScaledVector(gf,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new P,materialIndex:0};pr.getNormal(Io,Lo,Do,d.normal),h.face=d,h.barycoord=u}return h}var na=new Xe,vf=new Xe,_f=new Xe,yf=new Xe,ia=new Xe,zo=new P,Th=new _n,Mf=new Ge,wh=new rs,ma=class extends Re{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Lh,this.bindMatrix=new Ge,this.bindMatrixInverse=new Ge,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new En),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,zo),this.boundingBox.expandByPoint(zo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new _n),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,zo),this.boundingSphere.expandByPoint(zo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Th.copy(this.boundingSphere),Th.applyMatrix4(i),e.ray.intersectsSphere(Th)!==!1&&(Mf.copy(i).invert(),wh.copy(e.ray).applyMatrix4(Mf),!(this.boundingBox!==null&&wh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,wh)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(ia.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,ia),n.x=ia.x,n.y=ia.y,n.z=ia.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Xe,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Lh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===dp?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ie("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;vf.fromBufferAttribute(i.attributes.skinIndex,e),_f.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(na.copy(t),t.set(0,0,0,0)):(na.set(t.x,t.y,t.z,1),t.set(0,0,0)),na.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let a=_f.getComponent(s);if(a!==0){let o=vf.getComponent(s);yf.copy(na).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(yf,a)}}return t.isVector4&&(t.w=na.w),t.applyMatrix4(this.bindMatrixInverse)}},xr=class extends Nt{constructor(){super(),this.isBone=!0,this.type="Bone"}},vr=class extends zt{constructor(e=null,t=1,n=1,i,s,a,o,l,c=_t,h=_t,u,d){super(null,a,o,l,c,h,i,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Sf=new Ge,$g=new Ge,ga=class r{constructor(e=[],t=[]){this.uuid=vi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ie("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ge)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ge;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,a=e.length;s<a;s++){let o=e[s]?e[s].matrixWorld:$g;Sf.multiplyMatrices(o,t[s]),Sf.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new vr(t,e,e,Bn,vn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let s=e.bones[n],a=t[s];a===void 0&&(Ie("Skeleton: No bone found with UUID:",s),a=new xr),this.bones.push(a),this.boneInverses.push(new Ge().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},jn=class extends at{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},tr=new Ge,bf=new Ge,Ho=[],Tf=new En,Jg=new Ge,sa=new Re,ra=new _n,xa=class extends Re{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new jn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Jg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new En),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,tr),Tf.copy(e.boundingBox).applyMatrix4(tr),this.boundingBox.union(Tf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new _n),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,tr),ra.copy(e.boundingSphere).applyMatrix4(tr),this.boundingSphere.union(ra)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(sa.geometry=this.geometry,sa.material=this.material,sa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ra.copy(this.boundingSphere),ra.applyMatrix4(n),e.ray.intersectsSphere(ra)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,tr),bf.multiplyMatrices(n,tr),sa.matrixWorld=bf,sa.raycast(e,Ho);for(let a=0,o=Ho.length;a<o;a++){let l=Ho[a];l.instanceId=s,l.object=this,t.push(l)}Ho.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new jn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new vr(new Float32Array(i*this.count),i,this.count,Ll,vn));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;return s[l]=o,s.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ts=new _n,Qg=new ie(.5,.5),Vo=new P,as=class{constructor(e=new tn,t=new tn,n=new tn,i=new tn,s=new tn,a=new tn){this.planes=[e,t,n,i,s,a]}set(e,t,n,i,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Fn,n=!1){let i=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],u=s[5],d=s[6],f=s[7],p=s[8],v=s[9],g=s[10],m=s[11],_=s[12],w=s[13],T=s[14],E=s[15];if(i[0].setComponents(c-a,f-h,m-p,E-_).normalize(),i[1].setComponents(c+a,f+h,m+p,E+_).normalize(),i[2].setComponents(c+o,f+u,m+v,E+w).normalize(),i[3].setComponents(c-o,f-u,m-v,E-w).normalize(),n)i[4].setComponents(l,d,g,T).normalize(),i[5].setComponents(c-l,f-d,m-g,E-T).normalize();else if(i[4].setComponents(c-l,f-d,m-g,E-T).normalize(),t===Fn)i[5].setComponents(c+l,f+d,m+g,E+T).normalize();else if(t===lr)i[5].setComponents(l,d,g,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ts.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ts.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ts)}intersectsSprite(e){Ts.center.set(0,0,0);let t=Qg.distanceTo(e.center);return Ts.radius=.7071067811865476+t,Ts.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ts)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Vo.x=i.normal.x>0?e.max.x:e.min.x,Vo.y=i.normal.y>0?e.max.y:e.min.y,Vo.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Vo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},wf=new Ge,ll=class r{constructor(){this.coordinateSystem=Fn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let s=t[i];wf.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0&&(n[i]=new as),n[i].setFromProjectionMatrix(wf,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new as),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new r().copy(this)}};var di=class extends gn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new fe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},cl=new P,hl=new P,Ef=new Ge,aa=new rs,Go=new _n,Eh=new P,Af=new P,Cs=class extends Nt{constructor(e=new ot,t=new di){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)cl.fromBufferAttribute(t,i-1),hl.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=cl.distanceTo(hl);e.setAttribute("lineDistance",new tt(n,1))}else Ie("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Go.copy(n.boundingSphere),Go.applyMatrix4(i),Go.radius+=s,e.ray.intersectsSphere(Go)===!1)return;Ef.copy(i).invert(),aa.copy(e.ray).applyMatrix4(Ef);let o=s/i.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let v=f,g=p-1;v<g;v+=c){let m=h.getX(v),_=h.getX(v+1),w=Wo(this,e,aa,l,m,_,v);w&&t.push(w)}if(this.isLineLoop){let v=h.getX(p-1),g=h.getX(f),m=Wo(this,e,aa,l,v,g,p-1);m&&t.push(m)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let v=f,g=p-1;v<g;v+=c){let m=Wo(this,e,aa,l,v,v+1,v);m&&t.push(m)}if(this.isLineLoop){let v=Wo(this,e,aa,l,p-1,f,p-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Wo(r,e,t,n,i,s,a){let o=r.geometry.attributes.position;if(cl.fromBufferAttribute(o,i),hl.fromBufferAttribute(o,s),t.distanceSqToSegment(cl,hl,Eh,Af)>n)return;Eh.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(Eh);if(!(c<e.near||c>e.far))return{distance:c,point:Af.clone().applyMatrix4(r.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:r}}var Rf=new P,Cf=new P,Ni=class extends Cs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)Rf.fromBufferAttribute(t,i),Cf.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Rf.distanceTo(Cf);e.setAttribute("lineDistance",new tt(n,1))}else Ie("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},va=class extends Cs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},_r=class extends gn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new fe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Pf=new Ge,kh=new rs,qo=new _n,Xo=new P,Ui=class extends Nt{constructor(e=new ot,t=new _r){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qo.copy(n.boundingSphere),qo.applyMatrix4(i),qo.radius+=s,e.ray.intersectsSphere(qo)===!1)return;Pf.copy(i).invert(),kh.copy(e.ray).applyMatrix4(Pf);let o=s/i.getMaxScaleOnAxis(),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=d,v=f;p<v;p++){let g=c.getX(p);Xo.fromBufferAttribute(u,g),If(Xo,g,l,i,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let p=d,v=f;p<v;p++)Xo.fromBufferAttribute(u,p),If(Xo,p,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function If(r,e,t,n,i,s,a){let o=kh.distanceSqToPoint(r);if(o<t){let l=new P;kh.closestPointToPoint(r,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var _a=class extends zt{constructor(e,t,n,i,s=yt,a=yt,o,l,c){super(e,t,n,i,s,a,o,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let h=this;function u(){h.needsUpdate=!0,h._requestVideoFrameCallbackId=e.requestVideoFrameCallback(u)}"requestVideoFrameCallback"in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(u))}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}};var ya=class extends zt{constructor(e=[],t=Wi,n,i,s,a,o,l,c,h){super(e,t,n,i,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ps=class extends zt{constructor(e,t,n,i,s,a,o,l,c){super(e,t,n,i,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Fi=class extends zt{constructor(e,t,n=Qn,i,s,a,o=_t,l=_t,c,h=hi,u=1){if(h!==hi&&h!==xi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,i,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ur(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ma=class extends Fi{constructor(e,t=Qn,n=Wi,i,s,a=_t,o=_t,l,c=hi){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,i,s,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Sa=class extends zt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},yr=class r extends ot{constructor(e=1,t=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};let o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,t,e,a,s,0),p("z","y","x",1,-1,n,t,-e,a,s,1),p("x","z","y",1,1,e,n,t,i,a,2),p("x","z","y",1,-1,e,n,-t,i,a,3),p("x","y","z",1,-1,e,t,n,i,s,4),p("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new tt(c,3)),this.setAttribute("normal",new tt(h,3)),this.setAttribute("uv",new tt(u,2));function p(v,g,m,_,w,T,E,M,x,b,L){let C=T/x,U=E/b,k=T/2,N=E/2,z=M/2,W=x+1,j=b+1,G=0,J=0,q=new P;for(let Q=0;Q<j;Q++){let ye=Q*U-N;for(let be=0;be<W;be++){let et=be*C-k;q[v]=et*_,q[g]=ye*w,q[m]=z,c.push(q.x,q.y,q.z),q[v]=0,q[g]=0,q[m]=M>0?1:-1,h.push(q.x,q.y,q.z),u.push(be/x),u.push(1-Q/b),G+=1}}for(let Q=0;Q<b;Q++)for(let ye=0;ye<x;ye++){let be=d+ye+W*Q,et=d+ye+W*(Q+1),Z=d+(ye+1)+W*(Q+1),xe=d+(ye+1)+W*Q;l.push(be,et,xe),l.push(et,Z,xe),J+=6}o.addGroup(f,J,L),f+=J,d+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},ba=class r extends ot{constructor(e=1,t=1,n=4,i=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:s},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),s=Math.max(1,Math.floor(s));let a=[],o=[],l=[],c=[],h=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+s,v=i+1,g=new P,m=new P;for(let _=0;_<=p;_++){let w=0,T=0,E=0,M=0;if(_<=n){let L=_/n,C=L*Math.PI/2;T=-h-e*Math.cos(C),E=e*Math.sin(C),M=-e*Math.cos(C),w=L*u}else if(_<=n+s){let L=(_-n)/s;T=-h+L*t,E=e,M=0,w=u+L*d}else{let L=(_-n-s)/n,C=L*Math.PI/2;T=h+e*Math.sin(C),E=e*Math.cos(C),M=e*Math.sin(C),w=u+d+L*u}let x=Math.max(0,Math.min(1,w/f)),b=0;_===0?b=-.5/i:_===p&&(b=.5/i);for(let L=0;L<=i;L++){let C=L/i,U=C*Math.PI*2,k=Math.sin(U),N=Math.cos(U);m.x=-E*N,m.y=T,m.z=E*k,o.push(m.x,m.y,m.z),g.set(-E*N,M,E*k),g.normalize(),l.push(g.x,g.y,g.z),c.push(C+b,x)}if(_>0){let L=(_-1)*v;for(let C=0;C<i;C++){let U=L+C,k=L+C+1,N=_*v+C,z=_*v+C+1;a.push(U,k,N),a.push(k,z,N)}}}this.setIndex(a),this.setAttribute("position",new tt(o,3)),this.setAttribute("normal",new tt(l,3)),this.setAttribute("uv",new tt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Ta=class r extends ot{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],a=[],o=[],l=[],c=new P,h=new ie;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new tt(a,3)),this.setAttribute("normal",new tt(o,3)),this.setAttribute("uv",new tt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},wa=class r extends ot{constructor(e=1,t=1,n=1,i=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let h=[],u=[],d=[],f=[],p=0,v=[],g=n/2,m=0;_(),a===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new tt(u,3)),this.setAttribute("normal",new tt(d,3)),this.setAttribute("uv",new tt(f,2));function _(){let T=new P,E=new P,M=0,x=(t-e)/n;for(let b=0;b<=s;b++){let L=[],C=b/s,U=C*(t-e)+e;for(let k=0;k<=i;k++){let N=k/i,z=N*l+o,W=Math.sin(z),j=Math.cos(z);E.x=U*W,E.y=-C*n+g,E.z=U*j,u.push(E.x,E.y,E.z),T.set(W,x,j).normalize(),d.push(T.x,T.y,T.z),f.push(N,1-C),L.push(p++)}v.push(L)}for(let b=0;b<i;b++)for(let L=0;L<s;L++){let C=v[L][b],U=v[L+1][b],k=v[L+1][b+1],N=v[L][b+1];(e>0||L!==0)&&(h.push(C,U,N),M+=3),(t>0||L!==s-1)&&(h.push(U,k,N),M+=3)}c.addGroup(m,M,0),m+=M}function w(T){let E=p,M=new ie,x=new P,b=0,L=T===!0?e:t,C=T===!0?1:-1;for(let k=1;k<=i;k++)u.push(0,g*C,0),d.push(0,C,0),f.push(.5,.5),p++;let U=p;for(let k=0;k<=i;k++){let z=k/i*l+o,W=Math.cos(z),j=Math.sin(z);x.x=L*j,x.y=g*C,x.z=L*W,u.push(x.x,x.y,x.z),d.push(0,C,0),M.x=W*.5+.5,M.y=j*.5*C+.5,f.push(M.x,M.y),p++}for(let k=0;k<i;k++){let N=E+k,z=U+k;T===!0?h.push(z,z+1,N):h.push(z+1,z,N),b+=3}c.addGroup(m,b,T===!0?1:2),m+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ie("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,s=n.length,a;t?a=t:a=e*n[s-1];let o=0,l=s-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(s-1);let h=n[i],d=n[i+1]-h,f=(a-h)/d;return(i+f)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let a=this.getPoint(i),o=this.getPoint(s),l=t||(a.isVector2?new ie:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new P,i=[],s=[],a=[],o=new P,l=new Ge;for(let f=0;f<=e;f++){let p=f/e;i[f]=this.getTangentAt(p,new P)}s[0]=new P,a[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),a[0].crossVectors(i[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(je(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(i[f],s[f])}if(t===!0){let f=Math.acos(je(s[0].dot(s[e]),-1,1));f/=e,i[0].dot(o.crossVectors(s[0],s[e]))>0&&(f=-f);for(let p=1;p<=e;p++)s[p].applyMatrix4(l.makeRotationAxis(i[p],f*p)),a[p].crossVectors(i[p],s[p])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ea=class extends yn{constructor(e=0,t=0,n=1,i=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ie){let n=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(a?s=0:s=i),this.aClockwise===!0&&!a&&(s===i?s=-i:s=s-i);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ul=class extends Ea{constructor(e,t,n,i,s,a){super(e,t,n,n,i,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function fu(){let r=0,e=0,t=0,n=0;function i(s,a,o,l){r=s,e=o,t=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){i(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,u){let d=(a-s)/c-(o-s)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,i(a,o,d,f)},calc:function(s){let a=s*s,o=a*s;return r+e*s+t*a+n*o}}}var Lf=new P,Df=new P,Ah=new fu,Rh=new fu,Ch=new fu,Mr=class extends yn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new P){let n=t,i=this.points,s=i.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%s]:(Df.subVectors(i[0],i[1]).add(i[0]),c=Df);let u=i[o%s],d=i[(o+1)%s];if(this.closed||o+2<s?h=i[(o+2)%s]:(Lf.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=Lf),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),Ah.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,v,g),Rh.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,v,g),Ch.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,v,g)}else this.curveType==="catmullrom"&&(Ah.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Rh.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Ch.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Ah.calc(l),Rh.calc(l),Ch.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new P().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Nf(r,e,t,n,i){let s=(n-e)*.5,a=(i-t)*.5,o=r*r,l=r*o;return(2*t-2*n+s+a)*l+(-3*t+3*n-2*s-a)*o+s*r+t}function e0(r,e){let t=1-r;return t*t*e}function t0(r,e){return 2*(1-r)*r*e}function n0(r,e){return r*r*e}function ha(r,e,t,n){return e0(r,e)+t0(r,t)+n0(r,n)}function i0(r,e){let t=1-r;return t*t*t*e}function s0(r,e){let t=1-r;return 3*t*t*r*e}function r0(r,e){return 3*(1-r)*r*r*e}function a0(r,e){return r*r*r*e}function ua(r,e,t,n,i){return i0(r,e)+s0(r,t)+r0(r,n)+a0(r,i)}var dl=class extends yn{constructor(e=new ie,t=new ie,n=new ie,i=new ie){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ie){let n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(ua(e,i.x,s.x,a.x,o.x),ua(e,i.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Sr=class extends yn{constructor(e=new P,t=new P,n=new P,i=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new P){let n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(ua(e,i.x,s.x,a.x,o.x),ua(e,i.y,s.y,a.y,o.y),ua(e,i.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},fl=class extends yn{constructor(e=new ie,t=new ie){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ie){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ie){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pl=class extends yn{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ml=class extends yn{constructor(e=new ie,t=new ie,n=new ie){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ie){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(ha(e,i.x,s.x,a.x),ha(e,i.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Aa=class extends yn{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(ha(e,i.x,s.x,a.x),ha(e,i.y,s.y,a.y),ha(e,i.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gl=class extends yn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ie){let n=t,i=this.points,s=(i.length-1)*e,a=Math.floor(s),o=s-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(Nf(o,l.x,c.x,h.x,u.x),Nf(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new ie().fromArray(i))}return this}},o0=Object.freeze({__proto__:null,ArcCurve:ul,CatmullRomCurve3:Mr,CubicBezierCurve:dl,CubicBezierCurve3:Sr,EllipseCurve:Ea,LineCurve:fl,LineCurve3:pl,QuadraticBezierCurve:ml,QuadraticBezierCurve3:Aa,SplineCurve:gl});var Mt=class r extends ot{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=e/o,d=t/l,f=[],p=[],v=[],g=[];for(let m=0;m<h;m++){let _=m*d-a;for(let w=0;w<c;w++){let T=w*u-s;p.push(T,-_,0),v.push(0,0,1),g.push(w/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){let w=_+c*m,T=_+c*(m+1),E=_+1+c*(m+1),M=_+1+c*m;f.push(w,T,M),f.push(T,E,M)}this.setIndex(f),this.setAttribute("position",new tt(p,3)),this.setAttribute("normal",new tt(v,3)),this.setAttribute("uv",new tt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}};var $n=class r extends ot{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new P,d=new P,f=[],p=[],v=[],g=[];for(let m=0;m<=n;m++){let _=[],w=m/n,T=a+w*o,E=e*Math.cos(T),M=Math.sqrt(e*e-E*E),x=0;m===0&&a===0?x=.5/t:m===n&&l===Math.PI&&(x=-.5/t);for(let b=0;b<=t;b++){let L=b/t,C=i+L*s;u.x=-M*Math.cos(C),u.y=E,u.z=M*Math.sin(C),p.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),g.push(L+x,1-w),_.push(c++)}h.push(_)}for(let m=0;m<n;m++)for(let _=0;_<t;_++){let w=h[m][_+1],T=h[m][_],E=h[m+1][_],M=h[m+1][_+1];(m!==0||a>0)&&f.push(w,T,M),(m!==n-1||l<Math.PI)&&f.push(T,E,M)}this.setIndex(f),this.setAttribute("position",new tt(p,3)),this.setAttribute("normal",new tt(v,3)),this.setAttribute("uv",new tt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Is=class r extends ot{constructor(e=new Aa(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new P,l=new P,c=new ie,h=new P,u=[],d=[],f=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new tt(u,3)),this.setAttribute("normal",new tt(d,3)),this.setAttribute("uv",new tt(f,2));function v(){for(let w=0;w<t;w++)g(w);g(s===!1?t:0),_(),m()}function g(w){h=e.getPointAt(w/t,h);let T=a.normals[w],E=a.binormals[w];for(let M=0;M<=i;M++){let x=M/i*Math.PI*2,b=Math.sin(x),L=-Math.cos(x);l.x=L*T.x+b*E.x,l.y=L*T.y+b*E.y,l.z=L*T.z+b*E.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function m(){for(let w=1;w<=t;w++)for(let T=1;T<=i;T++){let E=(i+1)*(w-1)+(T-1),M=(i+1)*w+(T-1),x=(i+1)*w+T,b=(i+1)*(w-1)+T;p.push(E,M,b),p.push(M,x,b)}}function _(){for(let w=0;w<=t;w++)for(let T=0;T<=i;T++)c.x=w/t,c.y=T/i,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new o0[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Os(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];if(Uf(i))i.isRenderTargetTexture?(Ie("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(Uf(i[0])){let s=[];for(let a=0,o=i.length;a<o;a++)s[a]=i[a].clone();e[t][n]=s}else e[t][n]=i.slice();else e[t][n]=i}}return e}function cn(r){let e={};for(let t=0;t<r.length;t++){let n=Os(r[t]);for(let i in n)e[i]=n[i]}return e}function Uf(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function l0(r){let e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function pu(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ke.workingColorSpace}var qi={clone:Os,merge:cn},c0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,h0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ut=class extends gn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=c0,this.fragmentShader=h0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Os(e.uniforms),this.uniformsGroups=l0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new fe().setHex(i.value);break;case"v2":this.uniforms[n].value=new ie().fromArray(i.value);break;case"v3":this.uniforms[n].value=new P().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Xe().fromArray(i.value);break;case"m3":this.uniforms[n].value=new He().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Ge().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},br=class extends ut{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},gt=class extends gn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dc,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Jt=class extends gt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ie(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new fe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new fe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new fe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return je(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return kn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){kn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var fi=class extends gn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=pp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},xl=class extends gn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ts(r,e){return!r||r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function oa(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}function u0(r){function e(i,s){return r[i]-r[s]}let t=r.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Ff(r,e,t){let n=r.length,i=new r.constructor(n);for(let s=0,a=0;a!==n;++s){let o=t[s]*e;for(let l=0;l!==e;++l)i[a++]=r[o+l]}return i}function d0(r,e,t,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(e.push(s.time),t.push(...a)),s=r[i++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=r[i++];while(s!==void 0);else do a=s[n],a!==void 0&&(e.push(s.time),t.push(a)),s=r[i++];while(s!==void 0)}var pi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let a=0;a!==i;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},vl=class extends pi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nh,endingEnd:Nh}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,a=e+1,o=i[s],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Uh:s=e,o=2*t-n;break;case Fh:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Uh:a=e,l=2*n-t;break;case Fh:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(i-t),v=p*p,g=v*p,m=-d*g+2*d*v-d*p,_=(1+d)*g+(-1.5-2*d)*v+(-.5+d)*p+1,w=(-1-f)*g+(1.5+f)*v+.5*p,T=f*g-f*v;for(let E=0;E!==o;++E)s[E]=m*a[h+E]+_*a[c+E]+w*a[l+E]+T*a[u+E];return s}},_l=class extends pi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==o;++d)s[d]=a[c+d]*u+a[l+d]*h;return s}},yl=class extends pi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Ml=class extends pi{interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-t)/(i-t),v=1-p;for(let g=0;g!==o;++g)s[g]=a[c+g]*v+a[l+g]*p;return s}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let v=a[c+p],g=a[l+p],m=f*d+p*2,_=u[m],w=u[m+1],T=e*d+p*2,E=h[T],M=h[T+1],x=p0(n,t,_,E,i);s[p]=Rp(x,v,w,M,g)}return s}};function Rp(r,e,t,n,i){let s=1-r;return s*s*s*e+3*s*s*r*t+3*s*r*r*n+r*r*r*i}function f0(r,e,t,n,i){let s=1-r;return 3*s*s*(t-e)+6*s*r*(n-t)+3*r*r*(i-n)}function p0(r,e,t,n,i){let s=(r-e)/(i-e);for(let a=0;a<8;a++){let o=Rp(s,e,t,n,i)-r;if(Math.abs(o)<1e-10)break;let l=f0(s,e,t,n,i);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var Mn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ts(t,this.TimeBufferType),this.values=ts(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ts(e.times,Array),values:ts(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),oa(e.settings)&&(n.settings={inTangents:ts(e.settings.inTangents,Array),outTangents:ts(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new yl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new _l(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new vl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ml(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ws:t=this.InterpolantFactoryMethodDiscrete;break;case Es:t=this.InterpolantFactoryMethodLinear;break;case jo:t=this.InterpolantFactoryMethodSmooth;break;case Dh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ie("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ws;case this.InterpolantFactoryMethodLinear:return Es;case this.InterpolantFactoryMethodSmooth:return jo;case this.InterpolantFactoryMethodBezier:return Dh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;oa(this.settings)&&(kf(this.settings.inTangents,e),kf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;oa(this.settings)&&(Of(this.settings.inTangents,e),Of(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,s=0,a=i-1;for(;s!==i&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ue("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(Ue("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ue("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ue("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&xg(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){Ue("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===jo,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(i)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let v=t[u+p];if(v!==t[d+p]||v!==t[f+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,oa(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function kf(r,e){for(let t=0,n=r.length;t!==n;t+=2)r[t]+=e}function Of(r,e){for(let t=0,n=r.length;t!==n;t+=2)r[t]*=e}Mn.prototype.ValueTypeName="";Mn.prototype.TimeBufferType=Float32Array;Mn.prototype.ValueBufferType=Float32Array;Mn.prototype.DefaultInterpolation=Es;var ki=class extends Mn{constructor(e,t,n){super(e,t,n)}};ki.prototype.ValueTypeName="bool";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=ws;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Ra=class extends Mn{constructor(e,t,n,i){super(e,t,n,i)}};Ra.prototype.ValueTypeName="color";var Oi=class extends Mn{constructor(e,t,n,i){super(e,t,n,i)}};Oi.prototype.ValueTypeName="number";var Sl=class extends pi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let h=c+o;c!==h;c+=4)mn.slerpFlat(s,0,a,c-o,a,c,l);return s}},Bi=class extends Mn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Sl(this.times,this.values,this.getValueSize(),e)}};Bi.prototype.ValueTypeName="quaternion";Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var zi=class extends Mn{constructor(e,t,n){super(e,t,n)}};zi.prototype.ValueTypeName="string";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=ws;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var os=class extends Mn{constructor(e,t,n,i){super(e,t,n,i)}};os.prototype.ValueTypeName="vector";var Ca=class{constructor(e="",t=-1,n=[],i=fp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=vi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(g0(n[a]).scale(i));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,a=n.length;s!==a;++s)t.push(Mn.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let s=t.length,a=[];for(let o=0;o<s;o++){let l=[],c=[];l.push((o+s-1)%s,o,(o+1)%s),c.push(0,1,0);let h=u0(l);l=Ff(l,1,h),c=Ff(c,1,h),!i&&l[0]===0&&(l.push(s),c.push(c[0])),a.push(new Oi(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(s);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(c)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function m0(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Oi;case"vector":case"vector2":case"vector3":case"vector4":return os;case"color":return Ra;case"quaternion":return Bi;case"bool":case"boolean":return ki;case"string":return zi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function g0(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=m0(r.type);if(r.times===void 0){let n=[],i=[];d0(r.keys,n,i,"value"),r.times=n,r.values=i}let t;return e.parse!==void 0?t=e.parse(r):t=new e(r.name,r.times,r.values,r.interpolation),oa(r.settings)&&(t.settings={inTangents:ts(r.settings.inTangents,Float32Array),outTangents:ts(r.settings.outTangents,Float32Array)}),t}var li={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(Bf(r)||(this.files[r]=e))},get:function(r){if(this.enabled!==!1&&!Bf(r))return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};function Bf(r){try{let e=r.slice(r.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var bl=class{constructor(e,t,n){let i=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,s===!1&&i.onStart!==void 0&&i.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Cp=new bl,mi=class{constructor(e){this.manager=e!==void 0?e:Cp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};mi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ci={},Oh=class extends Error{constructor(e,t){super(e),this.response=t}},Tr=class extends mi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=li.get(`file:${e}`);if(s!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0);return}if(Ci[e]!==void 0){Ci[e].push({onLoad:t,onProgress:n,onError:i});return}Ci[e]=[],Ci[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ie("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Ci[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0,v=0,g=new ReadableStream({start(m){_();function _(){u.read().then(({done:w,value:T})=>{if(w)m.close();else{v+=T.byteLength;let E=new ProgressEvent("progress",{lengthComputable:p,loaded:v,total:f});for(let M=0,x=h.length;M<x;M++){let b=h[M];b.onProgress&&b.onProgress(E)}m.enqueue(T),_()}},w=>{m.error(w)})}}});return new Response(g)}else throw new Oh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{li.add(`file:${e}`,c);let h=Ci[e];delete Ci[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=Ci[e];if(h===void 0)throw this.manager.itemError(e),c;delete Ci[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var nr=new WeakMap,Tl=class extends mi{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=li.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let u=nr.get(a);u===void 0&&(u=[],nr.set(a,u)),u.push({onLoad:t,onError:i})}return a}let o=cr("img");function l(){h(),t&&t(this);let u=nr.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}nr.delete(this),s.manager.itemEnd(e)}function c(u){h(),i&&i(u),li.remove(`image:${e}`);let d=nr.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(u)}nr.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),li.add(`image:${e}`,o),s.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Hi=class extends mi{constructor(e){super(e)}load(e,t,n,i){let s=new zt,a=new Tl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}},wr=class extends Nt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new fe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Ph=new Ge,zf=new P,Hf=new P,Er=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ie(512,512),this.mapType=Sn,this.map=null,this.mapPass=null,this.matrix=new Ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new as,this._frameExtents=new ie(1,1),this._viewportCount=1,this._viewports=[new Xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;zf.setFromMatrixPosition(e.matrixWorld),t.position.copy(zf),Hf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Hf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){Ph.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Ph,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,a=i?i.z/s.x:1,o=i?i.w/s.y:1,l=i?i.x/s.x:0,c=i?i.y/s.y:0;e.coordinateSystem===lr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Ph)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Yo=new P,Ko=new mn,oi=new P,Pa=class extends Nt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ge,this.projectionMatrix=new Ge,this.projectionMatrixInverse=new Ge,this.coordinateSystem=Fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Yo,Ko,oi),oi.x===1&&oi.y===1&&oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yo,Ko,oi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Yo,Ko,oi),oi.x===1&&oi.y===1&&oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yo,Ko,oi.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},es=new P,Vf=new ie,Gf=new ie,qt=class extends Pa{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=As*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(la*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return As*2*Math.atan(Math.tan(la*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(es.x,es.y).multiplyScalar(-e/es.z),es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(es.x,es.y).multiplyScalar(-e/es.z)}getViewSize(e,t){return this.getViewBounds(e,Vf,Gf),t.subVectors(Gf,Vf)}setViewOffset(e,t,n,i,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(la*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Bh=class extends Er{constructor(){super(new qt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=As*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||i!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Ia=class extends wr{constructor(e,t,n=0,i=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.target=new Nt,this.distance=n,this.angle=i,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new Bh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},zh=class extends Er{constructor(){super(new qt(90,1,.5,500)),this.isPointLightShadow=!0}},Ls=class extends wr{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new zh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},xn=class extends Pa{constructor(e=-1,t=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Hh=class extends Er{constructor(){super(new xn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xt=class extends wr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.target=new Nt,this.shadow=new Hh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Vi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},La=class extends ot{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Ih=new WeakMap,Da=class extends mi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ie("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ie("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=li.get(`image-bitmap:${e}`);if(a!==void 0){if(s.manager.itemStart(e),a.then){a.then(c=>{Ih.has(a)===!0?(i&&i(Ih.get(a)),s.manager.itemError(e),s.manager.itemEnd(e)):(t&&t(c),s.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},s.options,{colorSpaceConversion:"none"}))}).then(function(c){return li.add(`image-bitmap:${e}`,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){i&&i(c),Ih.set(l,c),li.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});li.add(`image-bitmap:${e}`,l),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ir=-90,sr=1,Ar=class extends Nt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new qt(ir,sr,e,t);i.layers=this.layers,this.add(i);let s=new qt(ir,sr,e,t);s.layers=this.layers,this.add(s);let a=new qt(ir,sr,e,t);a.layers=this.layers,this.add(a);let o=new qt(ir,sr,e,t);o.layers=this.layers,this.add(o);let l=new qt(ir,sr,e,t);l.layers=this.layers,this.add(l);let c=new qt(ir,sr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===Fn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===lr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},wl=class extends qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Na=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=x0.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function x0(){this._document.hidden===!1&&this.reset()}var mu="\\[\\]\\.:\\/",v0=new RegExp("["+mu+"]","g"),gu="[^"+mu+"]",_0="[^"+mu.replace("\\.","")+"]",y0=/((?:WC+[\/:])*)/.source.replace("WC",gu),M0=/(WCOD+)?/.source.replace("WCOD",_0),S0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gu),b0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gu),T0=new RegExp("^"+y0+M0+S0+b0+"$"),w0=["material","materials","bones","map"],Zo=["__proto__","constructor","prototype"],Vh=class{constructor(e,t,n){let i=n||mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},mt=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(v0,"")}static parseTrackName(e){let t=T0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);w0.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ie("PropertyBinding: No target node found for track: "+this.path+".");return}if(Zo.includes(n)||Zo.includes(t.objectIndex)||Zo.includes(i)||Zo.includes(s)){Ue("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ue("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ue("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ue("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ue("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ue("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;Ue("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(a[s]===void 0){Ue("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};mt.Composite=Vh;mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};mt.prototype.GetterByBindingType=[mt.prototype._getValue_direct,mt.prototype._getValue_array,mt.prototype._getValue_arrayElement,mt.prototype._getValue_toArray];mt.prototype.SetterByBindingTypeAndVersioning=[[mt.prototype._setValue_direct,mt.prototype._setValue_direct_setNeedsUpdate,mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_array,mt.prototype._setValue_array_setNeedsUpdate,mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_arrayElement,mt.prototype._setValue_arrayElement_setNeedsUpdate,mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_fromArray,mt.prototype._setValue_fromArray_setNeedsUpdate,mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var uS=new Float32Array(1);var Wf=new Ge,Ds=class{constructor(e,t,n=0,i=1/0){this.ray=new rs(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new dr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ue("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Wf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Wf),this}intersectObject(e,t=!0,n=[]){return Gh(e,this,n,t),n.sort(qf),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)Gh(e[i],this,n,t);return n.sort(qf),n}};function qf(r,e){return r.distance-e.distance}function Gh(r,e,t,n){let i=!0;if(r.layers.test(e.layers)&&r.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let s=r.children;for(let a=0,o=s.length;a<o;a++)Gh(s[a],e,t,!0)}}var Su=class Su{constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}};Su.prototype.isMatrix2=!0;var Wh=Su;function xu(r,e,t,n){let i=E0(n);switch(t){case nu:return r*e;case Ll:return r*e/i.components*i.byteLength;case Dl:return r*e/i.components*i.byteLength;case cs:return r*e*2/i.components*i.byteLength;case Nl:return r*e*2/i.components*i.byteLength;case iu:return r*e*3/i.components*i.byteLength;case Bn:return r*e*4/i.components*i.byteLength;case Ul:return r*e*4/i.components*i.byteLength;case Xa:case Ya:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Ka:case Za:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case kl:case Bl:return Math.max(r,16)*Math.max(e,8)/4;case Fl:case Ol:return Math.max(r,8)*Math.max(e,8)/2;case zl:case Hl:case Gl:case Wl:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Vl:case ja:case ql:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Xl:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Yl:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case Kl:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Zl:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case jl:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case $l:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case Jl:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case Ql:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case ec:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case tc:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case nc:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case ic:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case sc:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case rc:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case ac:case oc:case lc:return Math.ceil(r/4)*Math.ceil(e/4)*16;case cc:case hc:return Math.ceil(r/4)*Math.ceil(e/4)*8;case $a:case uc:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function E0(r){switch(r){case Sn:case Jh:return{byteLength:1,components:1};case Ir:case Qh:case Ut:return{byteLength:2,components:1};case Pl:case Il:return{byteLength:2,components:4};case Qn:case Cl:case vn:return{byteLength:4,components:1};case eu:case tu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ie("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function $p(){let r=null,e=!1,t=null,n=null;function i(s,a){n=r.requestAnimationFrame(i),t(s,a)}return{start:function(){e!==!0&&t!==null&&r!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function R0(r){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=r.createBuffer();r.bindBuffer(c,f),r.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=r.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=r.HALF_FLOAT;else if(h instanceof Uint16Array)p=r.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=r.SHORT;else if(h instanceof Uint32Array)p=r.UNSIGNED_INT;else if(h instanceof Int32Array)p=r.INT;else if(h instanceof Int8Array)p=r.BYTE;else if(h instanceof Uint8Array)p=r.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(r.bindBuffer(h,l),d.length===0)r.bufferSubData(h,0,u);else{d.sort(i);let f=0;for(let p=1;p<d.length;p++){let v=d[f],g=d[p];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++f,d[f]=g)}d.length=f+1;for(let p=0,v=d.length;p<v;p++){let g=d[p];r.bufferSubData(h,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(r.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:s,remove:a,update:o}}var C0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,P0=`#ifdef USE_ALPHAHASH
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
#endif`,I0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,L0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,D0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,N0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,U0=`#ifdef USE_AOMAP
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
#endif`,F0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,k0=`#ifdef USE_BATCHING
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
#endif`,O0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,B0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,z0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,H0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,V0=`#ifdef USE_IRIDESCENCE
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
#endif`,G0=`#ifdef USE_BUMPMAP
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
#endif`,W0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,q0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,X0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Y0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,K0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Z0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,j0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,$0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,J0=`#define PI 3.141592653589793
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
} // validated`,Q0=`vec3 transformedNormal = objectNormal;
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
#endif`,ex=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,nx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ix=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sx="gl_FragColor = linearToOutputTexel( gl_FragColor );",rx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ax=`#ifdef USE_ENVMAP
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
#endif`,ox=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,lx=`#ifdef USE_ENVMAP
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
#endif`,cx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hx=`#ifdef USE_ENVMAP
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
#endif`,ux=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,dx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,px=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,mx=`#ifdef USE_GRADIENTMAP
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
}`,gx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_x=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,yx=`#ifdef USE_ANISOTROPY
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
#endif`,Mx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Tx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wx=`PhysicalMaterial material;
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
#endif`,Ex=`uniform sampler2D dfgLUT;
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
}`,Ax=`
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
#endif`,Rx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Cx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Px=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ix=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Lx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ux=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Fx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ox=`#if defined( USE_POINTS_UV )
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
#endif`,Bx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Hx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Vx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Gx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wx=`#ifdef USE_MORPHTARGETS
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
#endif`,qx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Yx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Kx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,$x=`#ifdef USE_NORMALMAP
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
#endif`,Jx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Qx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ev=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,nv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,iv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,sv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,rv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,av=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ov=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,lv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,hv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,uv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,fv=`float getShadowMask() {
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
}`,pv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mv=`#ifdef USE_SKINNING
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
#endif`,gv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xv=`#ifdef USE_SKINNING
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
#endif`,vv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_v=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Mv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Sv=`#ifdef USE_TRANSMISSION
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
#endif`,bv=`#ifdef USE_TRANSMISSION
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
#endif`,Tv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ev=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Av=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Rv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cv=`uniform sampler2D t2D;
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
}`,Pv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Iv=`uniform float backgroundBlurriness;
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
}`,Lv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nv=`#include <common>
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
}`,Uv=`#if DEPTH_PACKING == 3200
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
}`,Fv=`#define DISTANCE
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
}`,kv=`#define DISTANCE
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
}`,Ov=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Bv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zv=`uniform float scale;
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
}`,Hv=`uniform vec3 diffuse;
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
}`,Vv=`#include <common>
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
}`,Gv=`uniform vec3 diffuse;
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
}`,Wv=`#define LAMBERT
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
}`,qv=`#define LAMBERT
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
}`,Xv=`#define MATCAP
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
}`,Yv=`#define MATCAP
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
}`,Kv=`#define NORMAL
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
}`,Zv=`#define NORMAL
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
}`,jv=`#define PHONG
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
}`,$v=`#define PHONG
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
}`,Jv=`#define STANDARD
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
}`,Qv=`#define STANDARD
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
}`,e_=`#define TOON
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
}`,t_=`#define TOON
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
}`,n_=`uniform float size;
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
}`,i_=`uniform vec3 diffuse;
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
}`,s_=`#include <common>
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
}`,r_=`uniform vec3 color;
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
}`,a_=`uniform float rotation;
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
}`,o_=`uniform vec3 diffuse;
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
}`,$e={alphahash_fragment:C0,alphahash_pars_fragment:P0,alphamap_fragment:I0,alphamap_pars_fragment:L0,alphatest_fragment:D0,alphatest_pars_fragment:N0,aomap_fragment:U0,aomap_pars_fragment:F0,batching_pars_vertex:k0,batching_vertex:O0,begin_vertex:B0,beginnormal_vertex:z0,bsdfs:H0,iridescence_fragment:V0,bumpmap_pars_fragment:G0,clipping_planes_fragment:W0,clipping_planes_pars_fragment:q0,clipping_planes_pars_vertex:X0,clipping_planes_vertex:Y0,color_fragment:K0,color_pars_fragment:Z0,color_pars_vertex:j0,color_vertex:$0,common:J0,defaultnormal_vertex:Q0,displacementmap_pars_vertex:ex,displacementmap_vertex:tx,emissivemap_fragment:nx,emissivemap_pars_fragment:ix,colorspace_fragment:sx,colorspace_pars_fragment:rx,envmap_fragment:ax,envmap_common_pars_fragment:ox,envmap_pars_fragment:lx,envmap_pars_vertex:cx,envmap_physical_pars_fragment:yx,envmap_vertex:hx,fog_vertex:ux,fog_pars_vertex:dx,fog_fragment:fx,fog_pars_fragment:px,gradientmap_pars_fragment:mx,lightmap_pars_fragment:gx,lights_lambert_fragment:xx,lights_lambert_pars_fragment:vx,lights_pars_begin:_x,lights_toon_fragment:Mx,lights_toon_pars_fragment:Sx,lights_phong_fragment:bx,lights_phong_pars_fragment:Tx,lights_physical_fragment:wx,lights_physical_pars_fragment:Ex,lights_fragment_begin:Ax,lights_fragment_maps:Rx,lights_fragment_end:Cx,lightprobes_pars_fragment:Px,logdepthbuf_fragment:Ix,logdepthbuf_pars_fragment:Lx,logdepthbuf_pars_vertex:Dx,logdepthbuf_vertex:Nx,map_fragment:Ux,map_pars_fragment:Fx,map_particle_fragment:kx,map_particle_pars_fragment:Ox,metalnessmap_fragment:Bx,metalnessmap_pars_fragment:zx,morphinstance_vertex:Hx,morphcolor_vertex:Vx,morphnormal_vertex:Gx,morphtarget_pars_vertex:Wx,morphtarget_vertex:qx,normal_fragment_begin:Xx,normal_fragment_maps:Yx,normal_pars_fragment:Kx,normal_pars_vertex:Zx,normal_vertex:jx,normalmap_pars_fragment:$x,clearcoat_normal_fragment_begin:Jx,clearcoat_normal_fragment_maps:Qx,clearcoat_pars_fragment:ev,iridescence_pars_fragment:tv,opaque_fragment:nv,packing:iv,premultiplied_alpha_fragment:sv,project_vertex:rv,dithering_fragment:av,dithering_pars_fragment:ov,roughnessmap_fragment:lv,roughnessmap_pars_fragment:cv,shadowmap_pars_fragment:hv,shadowmap_pars_vertex:uv,shadowmap_vertex:dv,shadowmask_pars_fragment:fv,skinbase_vertex:pv,skinning_pars_vertex:mv,skinning_vertex:gv,skinnormal_vertex:xv,specularmap_fragment:vv,specularmap_pars_fragment:_v,tonemapping_fragment:yv,tonemapping_pars_fragment:Mv,transmission_fragment:Sv,transmission_pars_fragment:bv,uv_pars_fragment:Tv,uv_pars_vertex:wv,uv_vertex:Ev,worldpos_vertex:Av,background_vert:Rv,background_frag:Cv,backgroundCube_vert:Pv,backgroundCube_frag:Iv,cube_vert:Lv,cube_frag:Dv,depth_vert:Nv,depth_frag:Uv,distance_vert:Fv,distance_frag:kv,equirect_vert:Ov,equirect_frag:Bv,linedashed_vert:zv,linedashed_frag:Hv,meshbasic_vert:Vv,meshbasic_frag:Gv,meshlambert_vert:Wv,meshlambert_frag:qv,meshmatcap_vert:Xv,meshmatcap_frag:Yv,meshnormal_vert:Kv,meshnormal_frag:Zv,meshphong_vert:jv,meshphong_frag:$v,meshphysical_vert:Jv,meshphysical_frag:Qv,meshtoon_vert:e_,meshtoon_frag:t_,points_vert:n_,points_frag:i_,shadow_vert:s_,shadow_frag:r_,sprite_vert:a_,sprite_frag:o_},no=class extends Tt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new ya(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new yr(5,5,5),s=new ut({name:"CubemapFromEquirect",uniforms:Os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:nn,blending:Gi});s.uniforms.tEquirect.value=t;let a=new Re(i,s),o=t.minFilter;return t.minFilter===gi&&(t.minFilter=yt),new Ar(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(s)}},gc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Ar(1,10,null),this._boxMesh=new Re(new yr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Wi||e.mapping===ls?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ip(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Pp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ip(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function xc(r,e,t){return new no(r,{minFilter:gi,generateMipmaps:e,type:Ut,colorSpace:pn,depthBuffer:t})}function Fr(r,e,t){return new ut({name:r,uniforms:e,vertexShader:$e.cube_vert,fragmentShader:t,side:nn,blending:Gi,depthTest:!1,depthWrite:!1})}function Pp(r){return Fr(r+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ip(r){return Fr(r+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var l_=256,Lp=256,c_=512,wu=class{constructor(e){this._cubeMapGenerator=new gc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(Qa(6/s),16),l_),o=Math.min(2*a,Lp),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=xc(a,!1,!1),n.texture.minFilter=yt);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=h_());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===Wi||e.mapping===ls?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(Qa(i),Lp),c_);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=xc(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function h_(){return Fr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var ge={common:{diffuse:{value:new fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new fe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new fe(16777215)},opacity:{value:1},center:{value:new ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},yi={basic:{uniforms:cn([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:cn([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new fe(0)},envMapIntensity:{value:1}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:cn([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new fe(0)},specular:{value:new fe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:cn([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:cn([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new fe(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:cn([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:cn([ge.points,ge.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:cn([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:cn([ge.common,ge.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:cn([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:cn([ge.sprite,ge.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distance:{uniforms:cn([ge.common,ge.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distance_vert,fragmentShader:$e.distance_frag},shadow:{uniforms:cn([ge.lights,ge.fog,{color:{value:new fe(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};yi.physical={uniforms:cn([yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new He},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new fe(0)},specularColor:{value:new fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};var pc={r:0,b:0,g:0},u_=new Ge,Jp=new He;Jp.set(-1,0,0,0,1,0,0,0,1);function d_(r,e,t,n,i,s){let a=new fe(0),o=i===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,p=null;function v(E){let M=E.isScene===!0?E.background:null;if(M&&M.isTexture){let x=M.mapping;(x===Wi||x===ls||x===Ga||x===Wa)&&E.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=g(E):M=e.get(M)}return M}function g(E){let M=E.background,x=f.get(E);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(E,x));let b=E.backgroundBlurriness;if(x.texture!==M||x.version!==M.pmremVersion||x.blurriness!==b){let L=M.image;if(!(L&&(M.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;p===null&&(p=new wu(r)),x.renderTarget=p.fromTexture(M,b,x.renderTarget),x.texture!==M&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),M.addEventListener("dispose",x.onTextureDispose),x.texture=M),x.version=M.pmremVersion,x.blurriness=b}return x.renderTarget.texture}function m(E){let M=!1,x=v(E);x===null?w(a,o):x&&x.isColor&&(w(x,1),M=!0);let b=r.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,s):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(r.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function _(E,M){let x=v(M);x&&x.isCubeTexture?(c===void 0&&(c=new Re(new yr(1,1,1),new ut({name:"BackgroundCubeMaterial",uniforms:Os(yi.backgroundCube.uniforms),vertexShader:yi.backgroundCube.vertexShader,fragmentShader:yi.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,L,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(u_.makeRotationFromEuler(M.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Jp),c.material.toneMapped=Ke.getTransfer(x.colorSpace)!==ct,(h!==x||u!==x.version||d!==r.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,d=r.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Re(new Mt(2,2),new ut({name:"BackgroundMaterial",uniforms:Os(yi.background.uniforms),vertexShader:yi.background.vertexShader,fragmentShader:yi.background.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Ke.getTransfer(x.colorSpace)!==ct,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||d!==r.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,d=r.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function w(E,M){E.getRGB(pc,pu(r)),t.buffers.color.setClear(pc.r,pc.g,pc.b,M,s)}function T(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(E,M=1){a.set(E),o=M,w(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,w(a,o)},render:m,addToRenderList:_,dispose:T}}function f_(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=d(null),s=i,a=!1;function o(U,k,N,z,W){let j=!1,G=u(U,z,N,k);s!==G&&(s=G,c(s.object)),j=f(U,z,N,W),j&&p(U,z,N,W),W!==null&&e.update(W,r.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,T(U,k,N,z),W!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return r.createVertexArray()}function c(U){return r.bindVertexArray(U)}function h(U){return r.deleteVertexArray(U)}function u(U,k,N,z){let W=z.wireframe===!0,j=n[k.id];j===void 0&&(j={},n[k.id]=j);let G=U.isInstancedMesh===!0?U.id:0,J=j[G];J===void 0&&(J={},j[G]=J);let q=J[N.id];q===void 0&&(q={},J[N.id]=q);let Q=q[W];return Q===void 0&&(Q=d(l()),q[W]=Q),Q}function d(U){let k=[],N=[],z=[];for(let W=0;W<t;W++)k[W]=0,N[W]=0,z[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:N,attributeDivisors:z,object:U,attributes:{},index:null}}function f(U,k,N,z){let W=s.attributes,j=k.attributes,G=0,J=N.getAttributes();for(let q in J)if(J[q].location>=0){let ye=W[q],be=j[q];if(be===void 0&&(q==="instanceMatrix"&&U.instanceMatrix&&(be=U.instanceMatrix),q==="instanceColor"&&U.instanceColor&&(be=U.instanceColor)),ye===void 0||ye.attribute!==be||be&&ye.data!==be.data)return!0;G++}return s.attributesNum!==G||s.index!==z}function p(U,k,N,z){let W={},j=k.attributes,G=0,J=N.getAttributes();for(let q in J)if(J[q].location>=0){let ye=j[q];ye===void 0&&(q==="instanceMatrix"&&U.instanceMatrix&&(ye=U.instanceMatrix),q==="instanceColor"&&U.instanceColor&&(ye=U.instanceColor));let be={};be.attribute=ye,ye&&ye.data&&(be.data=ye.data),W[q]=be,G++}s.attributes=W,s.attributesNum=G,s.index=z}function v(){let U=s.newAttributes;for(let k=0,N=U.length;k<N;k++)U[k]=0}function g(U){m(U,0)}function m(U,k){let N=s.newAttributes,z=s.enabledAttributes,W=s.attributeDivisors;N[U]=1,z[U]===0&&(r.enableVertexAttribArray(U),z[U]=1),W[U]!==k&&(r.vertexAttribDivisor(U,k),W[U]=k)}function _(){let U=s.newAttributes,k=s.enabledAttributes;for(let N=0,z=k.length;N<z;N++)k[N]!==U[N]&&(r.disableVertexAttribArray(N),k[N]=0)}function w(U,k,N,z,W,j,G){G===!0?r.vertexAttribIPointer(U,k,N,W,j):r.vertexAttribPointer(U,k,N,z,W,j)}function T(U,k,N,z){v();let W=z.attributes,j=N.getAttributes(),G=k.defaultAttributeValues;for(let J in j){let q=j[J];if(q.location>=0){let Q=W[J];if(Q===void 0&&(J==="instanceMatrix"&&U.instanceMatrix&&(Q=U.instanceMatrix),J==="instanceColor"&&U.instanceColor&&(Q=U.instanceColor)),Q!==void 0){let ye=Q.normalized,be=Q.itemSize,et=e.get(Q);if(et===void 0)continue;let Z=et.buffer,xe=et.type,we=et.bytesPerElement,Ne=xe===r.INT||xe===r.UNSIGNED_INT||Q.gpuType===Cl;if(Q.isInterleavedBufferAttribute){let ve=Q.data,qe=ve.isInterleavedBuffer===!0?ve.stride:ve.itemSize,kt=Q.offset;if(ve.isInstancedInterleavedBuffer||ve.isInstancedBufferAttribute){for(let ke=0;ke<q.locationSize;ke++)m(q.location+ke,ve.meshPerAttribute);U.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let ke=0;ke<q.locationSize;ke++)g(q.location+ke);r.bindBuffer(r.ARRAY_BUFFER,Z);for(let ke=0;ke<q.locationSize;ke++)w(q.location+ke,be/q.locationSize,xe,ye,qe*we,(kt+be/q.locationSize*ke)*we,Ne)}else{if(Q.isInstancedBufferAttribute){for(let ve=0;ve<q.locationSize;ve++)m(q.location+ve,Q.meshPerAttribute);U.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let ve=0;ve<q.locationSize;ve++)g(q.location+ve);r.bindBuffer(r.ARRAY_BUFFER,Z);for(let ve=0;ve<q.locationSize;ve++)w(q.location+ve,be/q.locationSize,xe,ye,be*we,be/q.locationSize*ve*we,Ne)}}else if(G!==void 0){let ye=G[J];if(ye!==void 0)switch(ye.length){case 2:r.vertexAttrib2fv(q.location,ye);break;case 3:r.vertexAttrib3fv(q.location,ye);break;case 4:r.vertexAttrib4fv(q.location,ye);break;default:r.vertexAttrib1fv(q.location,ye)}}}}_()}function E(){L();for(let U in n){let k=n[U];for(let N in k){let z=k[N];for(let W in z){let j=z[W];for(let G in j)h(j[G].object),delete j[G];delete z[W]}}delete n[U]}}function M(U){if(n[U.id]===void 0)return;let k=n[U.id];for(let N in k){let z=k[N];for(let W in z){let j=z[W];for(let G in j)h(j[G].object),delete j[G];delete z[W]}}delete n[U.id]}function x(U){for(let k in n){let N=n[k];for(let z in N){let W=N[z];if(W[U.id]===void 0)continue;let j=W[U.id];for(let G in j)h(j[G].object),delete j[G];delete W[U.id]}}}function b(U){for(let k in n){let N=n[k],z=U.isInstancedMesh===!0?U.id:0,W=N[z];if(W!==void 0){for(let j in W){let G=W[j];for(let J in G)h(G[J].object),delete G[J];delete W[j]}delete N[z],Object.keys(N).length===0&&delete n[k]}}}function L(){C(),a=!0,s!==i&&(s=i,c(s.object))}function C(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:L,resetDefaultState:C,dispose:E,releaseStatesOfGeometry:M,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:g,disableUnusedAttributes:_}}function p_(r,e,t){let n;function i(l){n=l}function s(l,c){r.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(r.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,n,1)}this.setMode=i,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function m_(r,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(x){return!(x!==Bn&&n.convert(x)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let b=x===Ut&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Sn&&x!==vn&&!b&&n.convert(x)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ie("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Ie("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Ie("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),p=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=r.getParameter(r.MAX_TEXTURE_SIZE),g=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),m=r.getParameter(r.MAX_VERTEX_ATTRIBS),_=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),w=r.getParameter(r.MAX_VARYING_VECTORS),T=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),E=r.getParameter(r.MAX_SAMPLES),M=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:w,maxFragmentUniforms:T,maxSamples:E,samples:M}}function g_(r){let e=this,t=null,n=0,i=!1,s=!1,a=new tn,o=new He,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,m=r.get(u);if(!i||p===null||p.length===0||s&&!g)s?h(null):c();else{let _=s?0:n,w=_*4,T=m.clippingState||null;l.value=T,T=h(p,d,w,f);for(let E=0;E!==w;++E)T[E]=t[E];m.clippingState=T,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,p){let v=u!==null?u.length:0,g=null;if(v!==0){if(g=l.value,p!==!0||g===null){let m=f+v*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let w=0,T=f;w!==v;++w,T+=4)a.copy(u[w]).applyMatrix4(_,o),a.normal.toArray(g,T),g[T+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}var Dp=256,x_=3,v_=20,Qp=256,em=16,__=3,y_=new P,M_=new fe,Ur=class r{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new gc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,s={}){let{size:a=256,position:o=y_}=s,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(M_));let g=new Ar(n,i,h);return g.position.copy(o),g.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Dp,Qa(e))}_fromTexture(e,t){e.mapping===Wi||e.mapping===ls?this._setSize(e.image.length===0?Dp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=xc(e,!1,!1),n=Math.log2(e)-x_;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=xc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=S_(),this._integrationMaterial=b_());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/em);for(let a=0;a<=n;a++){let o=r.lodToRoughness(a,n);if(a>n-__)s.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Qp*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=T_());let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}};function S_(){return Fr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Qp}u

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
	`)}function b_(){return Fr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:em}},`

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
	`)}function T_(){return Fr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${v_}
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
	`)}function w_(r){let e=new WeakMap,t=new WeakMap,n=null;function i(d,f=!1){return d==null?null:f?a(d):s(d)}function s(d){if(d&&d.isTexture){let f=d.mapping;if(f===Ga||f===Wa)if(e.has(d)){let p=e.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let v=new no(p.height);return v.fromEquirectangularTexture(r,d),e.set(d,v),d.addEventListener("dispose",c),o(v.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===Ga||f===Wa,v=f===Wi||f===ls;if(p||v){let g=t.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new Ur(r)),g=p?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let _=d.image;return p&&_&&_.height>0||v&&_&&l(_)?(n===null&&(n=new Ur(r)),g=p?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function o(d,f){return f===Ga?d.mapping=Wi:f===Wa&&(d.mapping=ls),d}function l(d){let f=0,p=6;for(let v=0;v<p;v++)d[v]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function E_(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=r.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&kn("WebGLRenderer: "+n+" extension not supported."),i}}}function A_(r,e,t,n){let i={},s=new WeakMap,a=new FinalizationRegistry(p=>delete i[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete i[p.id],a.unregister(p);let v=s.get(p);v&&(e.remove(v),s.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,v){return i[v.id]!==void 0||(v.addEventListener("dispose",o),i[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function h(p){let v=p.attributes;for(let g in v)e.update(v[g],r.ARRAY_BUFFER)}function u(p){let v=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let _=v!==null?v.count:g.count-1,w=g.count>=65535?gr:mr,T=new w(Math.ceil(_/3)*6,1),E=T.array;if(v!==null){let x=v.array;m=v.version;for(let b=0,L=0;b<_;b+=3){let C=x[b+0],U=x[b+1],k=x[b+2];E[L++]=C,E[L++]=U,E[L++]=U,E[L++]=k,E[L++]=k,E[L++]=C}}else{m=g.version;for(let x=0,b=0;x<_;x+=3){let L=x+0,C=x+1,U=x+2;E[b++]=L,E[b++]=C,E[b++]=C,E[b++]=U,E[b++]=U,E[b++]=L}}T.version=m;let M=s.get(p);M&&e.remove(M),s.set(p,T)}function d(p){let v=s.get(p);if(v){let g=p.index;g!==null&&v.version<g.version&&u(p)}else u(p);return s.get(p)}function f(){for(let p in i){let v=i[p].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function R_(r,e,t){let n;function i(u){n=u}let s,a;function o(u){s=u.type,a=u.bytesPerElement}function l(u,d){r.drawElements(n,d,s,u*a),t.update(d,n,1)}function c(u,d,f){f!==0&&(r.drawElementsInstanced(n,d,s,u*a,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,u,0,f);let v=0;for(let g=0;g<f;g++)v+=d[g];t.update(v,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function C_(r){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case r.TRIANGLES:t.triangles+=o*(s/3);break;case r.LINES:t.lines+=o*(s/2);break;case r.LINE_STRIP:t.lines+=o*(s-1);break;case r.LINE_LOOP:t.lines+=o*s;break;case r.POINTS:t.points+=o*s;break;default:Ue("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function P_(r,e,t){let n=new WeakMap,i=new Xe;function s(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let L=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",L)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],w=0;f===!0&&(w=1),p===!0&&(w=2),v===!0&&(w=3);let T=o.attributes.position.count*w,E=1;T>e.maxTextureSize&&(E=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);let M=new Float32Array(T*E*4*u),x=new pa(M,T,E,u);x.type=vn,x.needsUpdate=!0;let b=w*4;for(let C=0;C<u;C++){let U=g[C],k=m[C],N=_[C],z=T*E*4*C;for(let W=0;W<U.count;W++){let j=W*b;f===!0&&(i.fromBufferAttribute(U,W),M[z+j+0]=i.x,M[z+j+1]=i.y,M[z+j+2]=i.z,M[z+j+3]=0),p===!0&&(i.fromBufferAttribute(k,W),M[z+j+4]=i.x,M[z+j+5]=i.y,M[z+j+6]=i.z,M[z+j+7]=0),v===!0&&(i.fromBufferAttribute(N,W),M[z+j+8]=i.x,M[z+j+9]=i.y,M[z+j+10]=i.z,M[z+j+11]=N.itemSize===4?i.w:1)}}d={count:u,texture:x,size:new ie(T,E)},n.set(o,d),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,t);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(r,"morphTargetBaseInfluence",p),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function I_(r,e,t,n,i){let s=new WeakMap;function a(c){let h=i.render.frame,u=c.geometry,d=e.get(c,u);if(s.get(d)!==h&&(e.update(d),s.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(t.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,r.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return d}function o(){s=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var L_={[ka]:"LINEAR_TONE_MAPPING",[Oa]:"REINHARD_TONE_MAPPING",[Ba]:"CINEON_TONE_MAPPING",[Fs]:"ACES_FILMIC_TONE_MAPPING",[Ha]:"AGX_TONE_MAPPING",[Va]:"NEUTRAL_TONE_MAPPING",[za]:"CUSTOM_TONE_MAPPING"};function D_(r,e,t,n,i,s){let a=new Tt(e,t,{type:r,depthBuffer:i,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ot;h.setAttribute("position",new tt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new tt([0,2,0,0,2,0],2));let u=new br({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Re(h,u),f=new xn(-1,1,1,-1,0,1),p=null,v=null,g=!1,m,_=null,w=[],T=!1,E=performance.now();this.setSize=function(M,x){a.setSize(M,x),o!==null&&o.setSize(M,x),l!==null&&l.setSize(M,x);for(let b=0;b<w.length;b++){let L=w[b];L.setSize&&L.setSize(M,x)}},this.setEffects=function(M){w=M,T=w.length>0&&w[0].isRenderPass===!0;let x=a.width,b=a.height;w.length>0&&o===null&&(o=new Tt(x,b,{type:Ut,depthBuffer:!1,stencilBuffer:!1}),l=new Tt(x,b,{type:Ut,depthBuffer:!1,stencilBuffer:!1}));let L=i===!0&&w.some(C=>C.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&c===null&&(c=new Fi(x,b),s===!0&&(c.format=xi,c.type=ks)),a.dispose(),a.depthTexture=L?c:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let C=0;C<w.length;C++){let U=w[C];U.setSize&&U.setSize(x,b),L&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(M,x){if(g||M.toneMapping===ln&&w.length===0)return!1;if(_=x,x!==null){let b=x.width,L=x.height;(a.width!==b||a.height!==L)&&this.setSize(b,L)}return T===!1&&M.setRenderTarget(a),m=M.toneMapping,M.toneMapping=ln,!0},this.hasRenderPass=function(){return T},this.end=function(M){M.toneMapping=m,g=!0;let x=performance.now(),b=(x-E)/1e3;E=x;let L=a,C=o;for(let U=0;U<w.length;U++){let k=w[U];k.enabled!==!1&&(k.render(M,C,L,b),k.needsSwap!==!1&&(L=C,C=C===o?l:o))}if(p!==M.outputColorSpace||v!==M.toneMapping){p=M.outputColorSpace,v=M.toneMapping,u.defines={},Ke.getTransfer(p)===ct&&(u.defines.SRGB_TRANSFER="");let U=L_[v];U&&(u.defines[U]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=L.texture,M.setRenderTarget(_),M.render(d,f),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var tm=new zt,nm=new Fi(1,1),im=new Ma(1),sm=new pa,rm=new ol,am=new ya,Np=[],Up=[],Fp=new Float32Array(16),kp=new Float32Array(9),Op=new Float32Array(4);function kr(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=Np[i];if(s===void 0&&(s=new Float32Array(i),Np[i]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function Yt(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function Kt(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function _c(r,e){let t=Up[e];t===void 0&&(t=new Int32Array(e),Up[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function N_(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function U_(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;r.uniform2fv(this.addr,e),Kt(t,e)}}function F_(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Yt(t,e))return;r.uniform3fv(this.addr,e),Kt(t,e)}}function k_(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;r.uniform4fv(this.addr,e),Kt(t,e)}}function O_(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),Kt(t,e)}else{if(Yt(t,n))return;Op.set(n),r.uniformMatrix2fv(this.addr,!1,Op),Kt(t,n)}}function B_(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),Kt(t,e)}else{if(Yt(t,n))return;kp.set(n),r.uniformMatrix3fv(this.addr,!1,kp),Kt(t,n)}}function z_(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),Kt(t,e)}else{if(Yt(t,n))return;Fp.set(n),r.uniformMatrix4fv(this.addr,!1,Fp),Kt(t,n)}}function H_(r,e){let t=this.cache;e=Number(e),t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function V_(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;r.uniform2iv(this.addr,e),Kt(t,e)}}function G_(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;r.uniform3iv(this.addr,e),Kt(t,e)}}function W_(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;r.uniform4iv(this.addr,e),Kt(t,e)}}function q_(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function X_(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;r.uniform2uiv(this.addr,e),Kt(t,e)}}function Y_(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;r.uniform3uiv(this.addr,e),Kt(t,e)}}function K_(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;r.uniform4uiv(this.addr,e),Kt(t,e)}}function yc(r){return r.version===0&&(r.compareFunction=ou,r.needsUpdate=!0),r}function Z_(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?s=yc(nm):s=tm,t.setTexture2D(e||s,i)}function j_(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||rm,i)}function $_(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_CUBE_SHADOW?s=yc(im):s=am,t.setTextureCube(e||s,i)}function J_(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||sm,i)}function Q_(r){switch(r){case 5126:return N_;case 35664:return U_;case 35665:return F_;case 35666:return k_;case 35674:return O_;case 35675:return B_;case 35676:return z_;case 5124:case 35670:return H_;case 35667:case 35671:return V_;case 35668:case 35672:return G_;case 35669:case 35673:return W_;case 5125:return q_;case 36294:return X_;case 36295:return Y_;case 36296:return K_;case 35678:case 36198:case 36298:case 36306:case 35682:return Z_;case 35679:case 36299:case 36307:return j_;case 35680:case 36300:case 36308:case 36293:return $_;case 36289:case 36303:case 36311:case 36292:return J_}}function ey(r,e){r.uniform1fv(this.addr,e)}function ty(r,e){let t=kr(e,this.size,2);r.uniform2fv(this.addr,t)}function ny(r,e){let t=kr(e,this.size,3);r.uniform3fv(this.addr,t)}function iy(r,e){let t=kr(e,this.size,4);r.uniform4fv(this.addr,t)}function sy(r,e){let t=kr(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function ry(r,e){let t=kr(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function ay(r,e){let t=kr(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function oy(r,e){r.uniform1iv(this.addr,e)}function ly(r,e){r.uniform2iv(this.addr,e)}function cy(r,e){r.uniform3iv(this.addr,e)}function hy(r,e){r.uniform4iv(this.addr,e)}function uy(r,e){r.uniform1uiv(this.addr,e)}function dy(r,e){r.uniform2uiv(this.addr,e)}function fy(r,e){r.uniform3uiv(this.addr,e)}function py(r,e){r.uniform4uiv(this.addr,e)}function my(r,e,t){let n=this.cache,i=e.length,s=_c(t,i);Yt(n,s)||(r.uniform1iv(this.addr,s),Kt(n,s));let a;this.type===r.SAMPLER_2D_SHADOW?a=yc(nm):a=tm;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||a,s[o])}function gy(r,e,t){let n=this.cache,i=e.length,s=_c(t,i);Yt(n,s)||(r.uniform1iv(this.addr,s),Kt(n,s));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||rm,s[a])}function xy(r,e,t){let n=this.cache,i=e.length,s=_c(t,i);Yt(n,s)||(r.uniform1iv(this.addr,s),Kt(n,s));let a;this.type===r.SAMPLER_CUBE_SHADOW?a=yc(im):a=am;for(let o=0;o!==i;++o)t.setTextureCube(e[o]||a,s[o])}function vy(r,e,t){let n=this.cache,i=e.length,s=_c(t,i);Yt(n,s)||(r.uniform1iv(this.addr,s),Kt(n,s));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||sm,s[a])}function _y(r){switch(r){case 5126:return ey;case 35664:return ty;case 35665:return ny;case 35666:return iy;case 35674:return sy;case 35675:return ry;case 35676:return ay;case 5124:case 35670:return oy;case 35667:case 35671:return ly;case 35668:case 35672:return cy;case 35669:case 35673:return hy;case 5125:return uy;case 36294:return dy;case 36295:return fy;case 36296:return py;case 35678:case 36198:case 36298:case 36306:case 35682:return my;case 35679:case 36299:case 36307:return gy;case 35680:case 36300:case 36308:case 36293:return xy;case 36289:case 36303:case 36311:case 36292:return vy}}var Eu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Q_(t.type)}},Au=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=_y(t.type)}},Ru=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,a=i.length;s!==a;++s){let o=i[s];o.setValue(e,t[o.id],n)}}},bu=/(\w+)(\])?(\[|\.)?/g;function Bp(r,e){r.seq.push(e),r.map[e.id]=e}function yy(r,e,t){let n=r.name,i=n.length;for(bu.lastIndex=0;;){let s=bu.exec(n),a=bu.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Bp(t,c===void 0?new Eu(o,r,e):new Au(o,r,e));break}else{let u=t.map[o];u===void 0&&(u=new Ru(o),Bp(t,u)),t=u}}}var Nr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);yy(o,l,this)}let i=[],s=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):s.push(a);i.length>0&&(this.seq=i.concat(s))}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function zp(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var My=37297,Sy=0;function by(r,e){let t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=i;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Hp=new He;function Ty(r){Ke._getMatrix(Hp,Ke.workingColorSpace,r);let e=`mat3( ${Hp.elements.map(t=>t.toFixed(4))} )`;switch(Ke.getTransfer(r)){case da:return[e,"LinearTransferOETF"];case ct:return[e,"sRGBTransferOETF"];default:return Ie("WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function Vp(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),s=(r.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+by(r.getShaderSource(e),o)}else return s}function wy(r,e){let t=Ty(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ey={[ka]:"Linear",[Oa]:"Reinhard",[Ba]:"Cineon",[Fs]:"ACESFilmic",[Ha]:"AgX",[Va]:"Neutral",[za]:"Custom"};function Ay(r,e){let t=Ey[e];return t===void 0?(Ie("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var mc=new P;function Ry(){Ke.getLuminanceCoefficients(mc);let r=mc.x.toFixed(4),e=mc.y.toFixed(4),t=mc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Cy(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(to).join(`
`)}function Py(r){let e=[];for(let t in r){let n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Iy(r,e){let t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(e,i),a=s.name,o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:r.getAttribLocation(e,a),locationSize:o}}return t}function to(r){return r!==""}function Gp(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Wp(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ly=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cu(r){return r.replace(Ly,Dy)}function Dy(r,e){let t=$e[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Cu(t)}var Ny=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qp(r){return r.replace(Ny,Uy)}function Uy(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Xp(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Fy={[Ns]:"SHADOWMAP_TYPE_PCF",[Rr]:"SHADOWMAP_TYPE_VSM"};function ky(r){return Fy[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Oy={[ls]:"ENVMAP_MODE_REFRACTION"};function By(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":Oy[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}var zy={[jh]:"ENVMAP_BLENDING_MULTIPLY",[hp]:"ENVMAP_BLENDING_MIX",[up]:"ENVMAP_BLENDING_ADD"};function Hy(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":zy[r.combine]||"ENVMAP_BLENDING_NONE"}function Vy(r,e,t,n){let i=r.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=ky(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=By(t),u=Hy(t),d=Cy(t),f=Py(s),p=i.createProgram(),v,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(to).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(to).join(`
`),g.length>0&&(g+=`
`)):(v=[Xp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(to).join(`
`),g=[Xp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ln?"#define TONE_MAPPING":"",t.toneMapping!==ln?$e.tonemapping_pars_fragment:"",t.toneMapping!==ln?Ay("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,wy("linearToOutputTexel",t.outputColorSpace),Ry(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(to).join(`
`)),a=Cu(a),a=Gp(a,t),a=Wp(a,t),o=Cu(o),o=Gp(o,t),o=Wp(o,t),a=qp(a),o=qp(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",t.glslVersion===cu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===cu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=m+v+a,w=m+g+o,T=zp(i,i.VERTEX_SHADER,_),E=zp(i,i.FRAGMENT_SHADER,w);i.attachShader(p,T),i.attachShader(p,E),t.index0AttributeName!==void 0?i.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function M(C){if(r.debug.checkShaderErrors){let U=i.getProgramInfoLog(p)||"",k=i.getShaderInfoLog(T)||"",N=i.getShaderInfoLog(E)||"",z=U.trim(),W=k.trim(),j=N.trim(),G=!0,J=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(G=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,p,T,E);else{let q=Vp(i,T,"vertex"),Q=Vp(i,E,"fragment");Ue("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+z+`
`+q+`
`+Q)}else z!==""?Ie("WebGLProgram: Program Info Log:",z):(W===""||j==="")&&(J=!1);J&&(C.diagnostics={runnable:G,programLog:z,vertexShader:{log:W,prefix:v},fragmentShader:{log:j,prefix:g}})}i.deleteShader(T),i.deleteShader(E),x=new Nr(i,p),b=Iy(i,p)}let x;this.getUniforms=function(){return x===void 0&&M(this),x};let b;this.getAttributes=function(){return b===void 0&&M(this),b};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=i.getProgramParameter(p,My)),L},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Sy++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=T,this.fragmentShader=E,this}var Gy=0,Pu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Iu(e),t.set(e,n)),n}},Iu=class{constructor(e){this.id=Gy++,this.code=e,this.usedTimes=0}};function Wy(r){return r===cs||r===ja||r===$a}function qy(r,e,t,n,i,s){let a=new dr,o=new Pu,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,b,L,C,U,k){let N=C.fog,z=U.geometry,W=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,j=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,G=e.get(x.envMap||W,j),J=d[x.type],q=n.precision;x.precision!==null&&(q=n.getMaxPrecision(x.precision),q!==x.precision&&Ie("WebGLProgram.getParameters:",x.precision,"not supported, using",q,"instead."));let Q=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,ye=Q!==void 0?Q.length:0,be=0;z.morphAttributes.position!==void 0&&(be=1),z.morphAttributes.normal!==void 0&&(be=2),z.morphAttributes.color!==void 0&&(be=3);let et,Z,xe,we;if(J){let me=yi[J];et=me.vertexShader,Z=me.fragmentShader}else{et=x.vertexShader,Z=x.fragmentShader;let me=o.getVertexShaderStage(x),Ze=o.getFragmentShaderStage(x);o.update(x,me,Ze),xe=me.id,we=Ze.id}let Ne=r.getRenderTarget(),ve=r.state.buffers.depth.getReversed(),qe=U.isInstancedMesh===!0,kt=U.isBatchedMesh===!0,ke=!!x.map,ft=!!x.matcap,Et=!!G,nt=Et&&G.isPMREMTexture===!0,Qt=!!x.aoMap,Lt=!!x.lightMap,Pn=!!x.bumpMap&&x.wireframe===!1,At=!!x.normalMap,Gn=!!x.displacementMap,en=!!x.emissiveMap,bn=!!x.metalnessMap,In=!!x.roughnessMap,Ln=x.anisotropy>0,F=x.clearcoat>0,Dn=x.diffuseRoughness>0,Rt=x.dispersion>0,Ct=x.retroreflectivity>0,le=x.iridescence>0,Gt=x.sheen>0,Oe=x.transmission>0,Ve=Ln&&!!x.anisotropyMap,A=F&&!!x.clearcoatMap,y=F&&!!x.clearcoatNormalMap,O=F&&!!x.clearcoatRoughnessMap,ee=Dn&&!!x.diffuseRoughnessMap,$=le&&!!x.iridescenceMap,re=le&&!!x.iridescenceThicknessMap,ce=Gt&&!!x.sheenColorMap,Y=Gt&&!!x.sheenRoughnessMap,K=!!x.specularMap,oe=!!x.specularColorMap,Te=!!x.specularIntensityMap,I=Oe&&!!x.transmissionMap,X=Oe&&!!x.thicknessMap,te=!!x.gradientMap,se=!!x.alphaMap,de=x.alphaTest>0,pe=!!x.alphaHash,Be=!!x.extensions,ne=ln;x.toneMapped&&(Ne===null||Ne.isXRRenderTarget===!0)&&(ne=r.toneMapping);let Ye=nt?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Pe={shaderID:J,shaderType:x.type,shaderName:x.name,vertexShader:et,fragmentShader:Z,defines:x.defines,customVertexShaderID:xe,customFragmentShaderID:we,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:q,batching:kt,batchingColor:kt&&U._colorsTexture!==null,instancing:qe,instancingColor:qe&&U.instanceColor!==null,instancingMorph:qe&&U.morphTexture!==null,outputColorSpace:Ne===null?r.outputColorSpace:Ne.isXRRenderTarget===!0?Ne.texture.colorSpace:Ke.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:ke,matcap:ft,envMap:Et,envMapMode:Et&&G.mapping,envMapPMREM:nt,envMapMaxLod:nt?Ye.length-1:null,envMapSize:nt?Ye[0].width:null,aoMap:Qt,lightMap:Lt,bumpMap:Pn,normalMap:At,displacementMap:Gn,emissiveMap:en,normalMapObjectSpace:At&&x.normalMapType===mp,normalMapTangentSpace:At&&x.normalMapType===dc,packedNormalMap:At&&x.normalMapType===dc&&Wy(x.normalMap.format),metalnessMap:bn,roughnessMap:In,anisotropy:Ln,anisotropyMap:Ve,clearcoat:F,clearcoatMap:A,clearcoatNormalMap:y,clearcoatRoughnessMap:O,diffuseRoughness:Dn,diffuseRoughnessMap:ee,dispersion:Rt,retroreflection:Ct,iridescence:le,iridescenceMap:$,iridescenceThicknessMap:re,sheen:Gt,sheenColorMap:ce,sheenRoughnessMap:Y,specularMap:K,specularColorMap:oe,specularIntensityMap:Te,transmission:Oe,transmissionMap:I,thicknessMap:X,gradientMap:te,opaque:x.transparent===!1&&x.blending===Cr&&x.alphaToCoverage===!1,alphaMap:se,alphaTest:de,alphaHash:pe,combine:x.combine,mapUv:ke&&f(x.map.channel),aoMapUv:Qt&&f(x.aoMap.channel),lightMapUv:Lt&&f(x.lightMap.channel),bumpMapUv:Pn&&f(x.bumpMap.channel),normalMapUv:At&&f(x.normalMap.channel),displacementMapUv:Gn&&f(x.displacementMap.channel),emissiveMapUv:en&&f(x.emissiveMap.channel),metalnessMapUv:bn&&f(x.metalnessMap.channel),roughnessMapUv:In&&f(x.roughnessMap.channel),anisotropyMapUv:Ve&&f(x.anisotropyMap.channel),clearcoatMapUv:A&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:y&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ee&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:$&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:re&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:ce&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:Y&&f(x.sheenRoughnessMap.channel),specularMapUv:K&&f(x.specularMap.channel),specularColorMapUv:oe&&f(x.specularColorMap.channel),specularIntensityMapUv:Te&&f(x.specularIntensityMap.channel),transmissionMapUv:I&&f(x.transmissionMap.channel),thicknessMapUv:X&&f(x.thicknessMap.channel),alphaMapUv:se&&f(x.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(At||Ln),vertexNormals:!!z.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!z.attributes.uv&&(ke||se),fog:!!N,useFog:x.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||z.attributes.normal===void 0&&At===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ve,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:ye,morphTextureStride:be,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:k.filter(me=>me.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:r.shadowMap.enabled&&L.length>0,shadowMapType:r.shadowMap.type,toneMapping:ne,decodeVideoTexture:ke&&x.map.isVideoTexture===!0&&Ke.getTransfer(x.map.colorSpace)===ct,decodeVideoTextureEmissive:en&&x.emissiveMap.isVideoTexture===!0&&Ke.getTransfer(x.emissiveMap.colorSpace)===ct,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===xt,flipSided:x.side===nn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Be&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&x.extensions.multiDraw===!0||kt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Pe.vertexUv1s=l.has(1),Pe.vertexUv2s=l.has(2),Pe.vertexUv3s=l.has(3),l.clear(),Pe}function v(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let L in x.defines)b.push(L),b.push(x.defines[L]);return x.isRawShaderMaterial===!1&&(g(b,x),m(b,x)),b.push(x.customProgramCacheKey),b.join()}function g(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function m(x,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let b=d[x.type],L;if(b){let C=yi[b];L=qi.clone(C.uniforms)}else L=x.uniforms;return L}function w(x,b){let L=h.get(b);return L!==void 0?++L.usedTimes:(L=new Vy(r,b,x,i),c.push(L),h.set(b,L)),L}function T(x){if(--x.usedTimes===0){let b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function E(x){o.remove(x)}function M(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:_,acquireProgram:w,releaseProgram:T,releaseShaderCache:E,programs:c,dispose:M}}function Xy(){let r=new WeakMap;function e(a){return r.has(a)}function t(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function n(a){r.delete(a)}function i(a,o,l){r.get(a)[o]=l}function s(){r=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function Yy(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.materialVariant!==e.materialVariant?r.materialVariant-e.materialVariant:r.z!==e.z?r.z-e.z:r.id-e.id}function Yp(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Kp(){let r=[],e=0,t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,v,g,m){let _=r[e];return _===void 0?(_={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:v,renderOrder:d.renderOrder,z:g,group:m},r[e]=_):(_.id=d.id,_.object=d,_.geometry=f,_.material=p,_.materialVariant=a(d),_.groupOrder=v,_.renderOrder=d.renderOrder,_.z=g,_.group=m),e++,_}function l(d,f,p,v,g,m,_){_.reversedDepth===!0&&(g=-g);let w=o(d,f,p,v,g,m);p.transmission>0?n.push(w):p.transparent===!0?i.push(w):t.push(w)}function c(d,f,p,v,g,m){let _=o(d,f,p,v,g,m);p.transmission>0?n.unshift(_):p.transparent===!0?i.unshift(_):t.unshift(_)}function h(d,f){t.length>1&&t.sort(d||Yy),n.length>1&&n.sort(f||Yp),i.length>1&&i.sort(f||Yp)}function u(){for(let d=e,f=r.length;d<f;d++){let p=r[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:l,unshift:c,finish:u,sort:h}}function Ky(){let r=new WeakMap;function e(n,i){let s=r.get(n),a;return s===void 0?(a=new Kp,r.set(n,[a])):i>=s.length?(a=new Kp,s.push(a)):a=s[i],a}function t(){r=new WeakMap}return{get:e,dispose:t}}function Zy(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new P,color:new fe};break;case"SpotLight":t={position:new P,direction:new P,color:new fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new fe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new fe,groundColor:new fe};break;case"RectAreaLight":t={color:new fe,position:new P,halfWidth:new P,halfHeight:new P};break}return r[e.id]=t,t}}}function jy(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}var $y=0;function Jy(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function Qy(r){let e=new Zy,t=jy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new P,s=new Ge,a=new Ge;function o(c){let h=0,u=0,d=0,f=0,p=0,v=0,g=0,m=0,_=0,w=0,T=0,E=0,M=0,x=0,b=0,L=0;c.sort(Jy);for(let U=0,k=c.length;U<k;U++){let N=c[U],z=N.color,W=N.intensity,j=N.distance,G=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===cs?G=N.shadow.map.texture:G=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=z.r*W,u+=z.g*W,d+=z.b*W;else if(N.isSunLight){let J=e.get(N);if(J.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let q=N.shadow,Q=t.get(N);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[p]=Q,n.sunShadowMap[p]=G;let ye=q.getViewportCount();for(let be=0;be<ye;be++)n.sunShadowMatrix[v+be]=q.getMatrix(be),n.sunShadowCascade[v+be]=q._cascadeData[be];v+=ye,p++}n.sun[f]=J,f++}else if(N.isDirectionalLight){let J=e.get(N);if(J.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let q=N.shadow,Q=t.get(N);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,n.directionalShadow[g]=Q,n.directionalShadowMap[g]=G,n.directionalShadowMatrix[g]=N.shadow.matrix,E++}n.directional[g]=J,g++}else if(N.isSpotLight){let J=e.get(N);J.position.setFromMatrixPosition(N.matrixWorld),J.color.copy(z).multiplyScalar(W),J.distance=j,J.coneCos=Math.cos(N.angle),J.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),J.decay=N.decay,n.spot[_]=J;let q=N.shadow;if(N.map&&(n.spotLightMap[b]=N.map,b++,q.updateMatrices(N),N.castShadow&&L++),n.spotLightMatrix[_]=q.matrix,N.castShadow){let Q=t.get(N);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,n.spotShadow[_]=Q,n.spotShadowMap[_]=G,x++}_++}else if(N.isRectAreaLight){let J=e.get(N);J.color.copy(z).multiplyScalar(W),J.halfWidth.set(N.width*.5,0,0),J.halfHeight.set(0,N.height*.5,0),n.rectArea[w]=J,w++}else if(N.isPointLight){let J=e.get(N);if(J.color.copy(N.color).multiplyScalar(N.intensity),J.distance=N.distance,J.decay=N.decay,N.castShadow){let q=N.shadow,Q=t.get(N);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,Q.shadowCameraNear=q.camera.near,Q.shadowCameraFar=q.camera.far,n.pointShadow[m]=Q,n.pointShadowMap[m]=G,n.pointShadowMatrix[m]=N.shadow.matrix,M++}n.point[m]=J,m++}else if(N.isHemisphereLight){let J=e.get(N);J.skyColor.copy(N.color).multiplyScalar(W),J.groundColor.copy(N.groundColor).multiplyScalar(W),n.hemi[T]=J,T++}}w>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ge.LTC_FLOAT_1,n.rectAreaLTC2=ge.LTC_FLOAT_2):(n.rectAreaLTC1=ge.LTC_HALF_1,n.rectAreaLTC2=ge.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let C=n.hash;(C.sunLength!==f||C.directionalLength!==g||C.pointLength!==m||C.spotLength!==_||C.rectAreaLength!==w||C.hemiLength!==T||C.numSunShadows!==p||C.numDirectionalShadows!==E||C.numPointShadows!==M||C.numSpotShadows!==x||C.numSpotMaps!==b)&&(n.sun.length=f,n.directional.length=g,n.spot.length=_,n.rectArea.length=w,n.point.length=m,n.hemi.length=T,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+b-L,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=L,C.sunLength=f,C.directionalLength=g,C.pointLength=m,C.spotLength=_,C.rectAreaLength=w,C.hemiLength=T,C.numSunShadows=p,C.numDirectionalShadows=E,C.numPointShadows=M,C.numSpotShadows=x,C.numSpotMaps=b,n.version=$y++)}function l(c,h){let u=0,d=0,f=0,p=0,v=0,g=0,m=h.matrixWorldInverse;for(let _=0,w=c.length;_<w;_++){let T=c[_];if(T.isSunLight){let E=n.sun[u];E.direction.setFromMatrixPosition(T.matrixWorld),E.direction.transformDirection(m),u++}else if(T.isDirectionalLight){let E=n.directional[d];E.direction.setFromMatrixPosition(T.matrixWorld),i.setFromMatrixPosition(T.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(m),d++}else if(T.isSpotLight){let E=n.spot[p];E.position.setFromMatrixPosition(T.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(T.matrixWorld),i.setFromMatrixPosition(T.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(m),p++}else if(T.isRectAreaLight){let E=n.rectArea[v];E.position.setFromMatrixPosition(T.matrixWorld),E.position.applyMatrix4(m),a.identity(),s.copy(T.matrixWorld),s.premultiply(m),a.extractRotation(s),E.halfWidth.set(T.width*.5,0,0),E.halfHeight.set(0,T.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),v++}else if(T.isPointLight){let E=n.point[f];E.position.setFromMatrixPosition(T.matrixWorld),E.position.applyMatrix4(m),f++}else if(T.isHemisphereLight){let E=n.hemi[g];E.direction.setFromMatrixPosition(T.matrixWorld),E.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function Zp(r){let e=new Qy(r),t=[],n=[],i=[];function s(u){h.camera=u,t.length=0,n.length=0,i.length=0}function a(u){u.isLightProbeGrid?i.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),i.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function eM(r){let e=new WeakMap;function t(i,s=0){let a=e.get(i),o;return a===void 0?(o=new Zp(r),e.set(i,[o])):s>=a.length?(o=new Zp(r),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var tM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,nM=`uniform sampler2D shadow_pass;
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
}`,iM=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],sM=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],jp=new Ge,eo=new P,Tu=new P;function rM(r,e,t){let n=new as,i=new ie,s=new ie,a=new Xe,o=new fi,l=new xl,c={},h=t.maxTextureSize,u={[On]:nn,[nn]:On,[xt]:xt},d=new ut({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ie},radius:{value:4}},vertexShader:tM,fragmentShader:nM}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new ot;p.setAttribute("position",new at(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Re(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ns;let m=this.type;this.render=function(M,x,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===Kf&&(Ie("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ns);let L=r.getRenderTarget(),C=r.getActiveCubeFace(),U=r.getActiveMipmapLevel(),k=r.state;k.setBlending(Gi),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let N=m!==this.type;N&&x.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(W=>W.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,W=M.length;z<W;z++){let j=M[z],G=j.shadow;if(G===void 0){Ie("WebGLShadowMap:",j,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);let J=G.getFrameExtents();i.multiply(J),s.copy(G.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/J.x),i.x=s.x*J.x,G.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/J.y),i.y=s.y*J.y,G.mapSize.y=s.y));let q=r.state.buffers.depth.getReversed();if(G.camera._reversedDepth=q,G.map===null||N===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Rr){if(j.isPointLight){Ie("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Tt(i.x,i.y,{format:cs,type:Ut,minFilter:yt,magFilter:yt,generateMipmaps:!1}),G.map.texture.name=j.name+".shadowMap",G.map.depthTexture=new Fi(i.x,i.y,vn),G.map.depthTexture.name=j.name+".shadowMapDepth",G.map.depthTexture.format=hi,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=_t,G.map.depthTexture.magFilter=_t}else j.isPointLight?(G.map=new no(i.x),G.map.depthTexture=new Ma(i.x,Qn)):(G.map=new Tt(i.x,i.y),G.map.depthTexture=new Fi(i.x,i.y,Qn)),G.map.depthTexture.name=j.name+".shadowMap",G.map.depthTexture.format=hi,this.type===Ns?(G.map.depthTexture.compareFunction=q?au:ru,G.map.depthTexture.minFilter=yt,G.map.depthTexture.magFilter=yt):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=_t,G.map.depthTexture.magFilter=_t);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==i.x||G.map.height!==i.y)&&G.map.setSize(i.x,i.y);let Q=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();j.isPointLight!==!0&&G.updateMatrices(j,b);let ye=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:b.layers;for(let be=0;be<Q;be++){let et=G.getCamera(be);if(j.isPointLight){let Z=G.camera,xe=G.matrix,we=j.distance||Z.far;we!==Z.far&&(Z.far=we,Z.updateProjectionMatrix()),eo.setFromMatrixPosition(j.matrixWorld),Z.position.copy(eo),Tu.copy(Z.position),Tu.add(iM[be]),Z.up.copy(sM[be]),Z.lookAt(Tu),Z.updateMatrixWorld(),xe.makeTranslation(-eo.x,-eo.y,-eo.z),jp.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),G._frustum.setFromProjectionMatrix(jp,Z.coordinateSystem,Z.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)r.setRenderTarget(G.map,be),r.clear();else{be===0&&(r.setRenderTarget(G.map),r.clear());let Z=G.getViewport(be);a.set(s.x*Z.x,s.y*Z.y,s.x*Z.z,s.y*Z.w),k.viewport(a)}n=G.getFrustum(be),T(x,b,et,j,ye,this.type)}G.isPointLightShadow!==!0&&this.type===Rr&&_(G,b),G.needsUpdate=!1}m=this.type,g.needsUpdate=!1,r.setRenderTarget(L,C,U)};function _(M,x){let b=e.update(v);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new Tt(i.x,i.y,{format:cs,type:Ut}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,r.setRenderTarget(M.mapPass),r.clear(),r.renderBufferDirect(x,null,b,d,v,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,r.setRenderTarget(M.map),r.clear(),r.renderBufferDirect(x,null,b,f,v,null)}function w(M,x,b,L){let C=null,U=b.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(U!==void 0)C=U;else if(C=b.isPointLight===!0?l:o,r.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let k=C.uuid,N=x.uuid,z=c[k];z===void 0&&(z={},c[k]=z);let W=z[N];W===void 0&&(W=C.clone(),z[N]=W,x.addEventListener("dispose",E)),C=W}if(C.visible=x.visible,C.wireframe=x.wireframe,L===Rr?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:u[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,b.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let k=r.properties.get(C);k.light=b}return C}function T(M,x,b,L,C,U){if(M.visible===!1)return;if(M.layers.test(C)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&U===Rr)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,M.matrixWorld);let z=e.update(M),W=M.material;if(Array.isArray(W)){let j=z.groups;for(let G=0,J=j.length;G<J;G++){let q=j[G],Q=W[q.materialIndex];if(Q&&Q.visible){let ye=w(M,Q,L,U);M.onBeforeShadow(r,M,x,b,z,ye,q),r.renderBufferDirect(b,null,z,ye,M,q),M.onAfterShadow(r,M,x,b,z,ye,q)}}}else if(W.visible){let j=w(M,W,L,U);M.onBeforeShadow(r,M,x,b,z,j,null),r.renderBufferDirect(b,null,z,j,M,null),M.onAfterShadow(r,M,x,b,z,j,null)}}let N=M.children;for(let z=0,W=N.length;z<W;z++)T(N[z],x,b,L,C,U)}function E(M){M.target.removeEventListener("dispose",E);for(let b in c){let L=c[b],C=M.target.uuid;C in L&&(L[C].dispose(),delete L[C])}}}function aM(r,e){function t(){let I=!1,X=new Xe,te=null,se=new Xe(0,0,0,0);return{setMask:function(de){te!==de&&!I&&(r.colorMask(de,de,de,de),te=de)},setLocked:function(de){I=de},setClear:function(de,pe,Be,ne,Ye){Ye===!0&&(de*=ne,pe*=ne,Be*=ne),X.set(de,pe,Be,ne),se.equals(X)===!1&&(r.clearColor(de,pe,Be,ne),se.copy(X))},reset:function(){I=!1,te=null,se.set(-1,0,0,0)}}}function n(){let I=!1,X=!1,te=null,se=null,de=null;return{setReversed:function(pe){if(X!==pe){let Be=e.get("EXT_clip_control");pe?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),X=pe;let ne=de;de=null,this.setClear(ne)}},getReversed:function(){return X},setTest:function(pe){pe?ve(r.DEPTH_TEST):qe(r.DEPTH_TEST)},setMask:function(pe){te!==pe&&!I&&(r.depthMask(pe),te=pe)},setFunc:function(pe){if(X&&(pe=wp[pe]),se!==pe){switch(pe){case Jo:r.depthFunc(r.NEVER);break;case Qo:r.depthFunc(r.ALWAYS);break;case el:r.depthFunc(r.LESS);break;case ar:r.depthFunc(r.LEQUAL);break;case tl:r.depthFunc(r.EQUAL);break;case nl:r.depthFunc(r.GEQUAL);break;case il:r.depthFunc(r.GREATER);break;case sl:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}se=pe}},setLocked:function(pe){I=pe},setClear:function(pe){de!==pe&&(de=pe,X&&(pe=1-pe),r.clearDepth(pe))},reset:function(){I=!1,te=null,se=null,de=null,X=!1}}}function i(){let I=!1,X=null,te=null,se=null,de=null,pe=null,Be=null,ne=null,Ye=null;return{setTest:function(Pe){I||(Pe?ve(r.STENCIL_TEST):qe(r.STENCIL_TEST))},setMask:function(Pe){X!==Pe&&!I&&(r.stencilMask(Pe),X=Pe)},setFunc:function(Pe,me,Ze){(te!==Pe||se!==me||de!==Ze)&&(r.stencilFunc(Pe,me,Ze),te=Pe,se=me,de=Ze)},setOp:function(Pe,me,Ze){(pe!==Pe||Be!==me||ne!==Ze)&&(r.stencilOp(Pe,me,Ze),pe=Pe,Be=me,ne=Ze)},setLocked:function(Pe){I=Pe},setClear:function(Pe){Ye!==Pe&&(r.clearStencil(Pe),Ye=Pe)},reset:function(){I=!1,X=null,te=null,se=null,de=null,pe=null,Be=null,ne=null,Ye=null}}}let s=new t,a=new n,o=new i,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],v=null,g=!1,m=null,_=null,w=null,T=null,E=null,M=null,x=null,b=new fe(0,0,0),L=0,C=!1,U=null,k=null,N=null,z=null,W=null,j=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,J=0,q=r.getParameter(r.VERSION);q.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(q)[1]),G=J>=1):q.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),G=J>=2);let Q=null,ye={},be=r.getParameter(r.SCISSOR_BOX),et=r.getParameter(r.VIEWPORT),Z=new Xe().fromArray(be),xe=new Xe().fromArray(et);function we(I,X,te,se){let de=new Uint8Array(4),pe=r.createTexture();r.bindTexture(I,pe),r.texParameteri(I,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(I,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Be=0;Be<te;Be++)I===r.TEXTURE_3D||I===r.TEXTURE_2D_ARRAY?r.texImage3D(X,0,r.RGBA,1,1,se,0,r.RGBA,r.UNSIGNED_BYTE,de):r.texImage2D(X+Be,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,de);return pe}let Ne={};Ne[r.TEXTURE_2D]=we(r.TEXTURE_2D,r.TEXTURE_2D,1),Ne[r.TEXTURE_CUBE_MAP]=we(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ne[r.TEXTURE_2D_ARRAY]=we(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Ne[r.TEXTURE_3D]=we(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ve(r.DEPTH_TEST),a.setFunc(ar),At(!1),Gn(qh),ve(r.CULL_FACE),Lt(Gi);function ve(I){h[I]!==!0&&(r.enable(I),h[I]=!0)}function qe(I){h[I]!==!1&&(r.disable(I),h[I]=!1)}function kt(I,X){return I===r.FRAMEBUFFER?d[r.DRAW_FRAMEBUFFER]===X&&d[r.READ_FRAMEBUFFER]===X?!1:(r.bindFramebuffer(r.FRAMEBUFFER,X),d[r.DRAW_FRAMEBUFFER]=X,d[r.READ_FRAMEBUFFER]=X,!0):d[I]===X?!1:(r.bindFramebuffer(I,X),d[I]=X,!0)}function ke(I){return I===r.FRAMEBUFFER&&(I=r.DRAW_FRAMEBUFFER),d[I]||null}function ft(I,X){let te=p,se=!1;if(I){te=f.get(X),te===void 0&&(te=[],f.set(X,te));let de=I.textures;if(te.length!==de.length||te[0]!==r.COLOR_ATTACHMENT0){for(let pe=0,Be=de.length;pe<Be;pe++)te[pe]=r.COLOR_ATTACHMENT0+pe;te.length=de.length,se=!0}}else te[0]!==r.BACK&&(te[0]=r.BACK,se=!0);se&&r.drawBuffers(te)}function Et(I){return v!==I?(r.useProgram(I),v=I,!0):!1}let nt={[Us]:r.FUNC_ADD,[Zf]:r.FUNC_SUBTRACT,[jf]:r.FUNC_REVERSE_SUBTRACT};nt[$f]=r.MIN,nt[Jf]=r.MAX;let Qt={[Ua]:r.ZERO,[Fa]:r.ONE,[Qf]:r.SRC_COLOR,[Kh]:r.SRC_ALPHA,[rp]:r.SRC_ALPHA_SATURATE,[ip]:r.DST_COLOR,[tp]:r.DST_ALPHA,[ep]:r.ONE_MINUS_SRC_COLOR,[Zh]:r.ONE_MINUS_SRC_ALPHA,[sp]:r.ONE_MINUS_DST_COLOR,[np]:r.ONE_MINUS_DST_ALPHA,[ap]:r.CONSTANT_COLOR,[op]:r.ONE_MINUS_CONSTANT_COLOR,[lp]:r.CONSTANT_ALPHA,[cp]:r.ONE_MINUS_CONSTANT_ALPHA};function Lt(I,X,te,se,de,pe,Be,ne,Ye,Pe){if(I===Gi){g===!0&&(qe(r.BLEND),g=!1);return}if(g===!1&&(ve(r.BLEND),g=!0),I!==Al){if(I!==m||Pe!==C){if((_!==Us||E!==Us)&&(r.blendEquation(r.FUNC_ADD),_=Us,E=Us),Pe)switch(I){case Cr:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Jn:r.blendFunc(r.ONE,r.ONE);break;case Xh:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Yh:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:Ue("WebGLState: Invalid blending: ",I);break}else switch(I){case Cr:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Jn:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Xh:Ue("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Yh:Ue("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ue("WebGLState: Invalid blending: ",I);break}w=null,T=null,M=null,x=null,b.set(0,0,0),L=0,m=I,C=Pe}return}de=de||X,pe=pe||te,Be=Be||se,(X!==_||de!==E)&&(r.blendEquationSeparate(nt[X],nt[de]),_=X,E=de),(te!==w||se!==T||pe!==M||Be!==x)&&(r.blendFuncSeparate(Qt[te],Qt[se],Qt[pe],Qt[Be]),w=te,T=se,M=pe,x=Be),(ne.equals(b)===!1||Ye!==L)&&(r.blendColor(ne.r,ne.g,ne.b,Ye),b.copy(ne),L=Ye),m=I,C=!1}function Pn(I,X){I.side===xt?qe(r.CULL_FACE):ve(r.CULL_FACE);let te=I.side===nn;X&&(te=!te),At(te),I.blending===Cr&&I.transparent===!1?Lt(Gi):Lt(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),s.setMask(I.colorWrite);let se=I.stencilWrite;o.setTest(se),se&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),bn(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ve(r.SAMPLE_ALPHA_TO_COVERAGE):qe(r.SAMPLE_ALPHA_TO_COVERAGE)}function At(I){U!==I&&(I?r.frontFace(r.CW):r.frontFace(r.CCW),U=I)}function Gn(I){I!==Xf?(ve(r.CULL_FACE),I!==k&&(I===qh?r.cullFace(r.BACK):I===Yf?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):qe(r.CULL_FACE),k=I}function en(I){I!==N&&(G&&r.lineWidth(I),N=I)}function bn(I,X,te){I?(ve(r.POLYGON_OFFSET_FILL),(z!==X||W!==te)&&(z=X,W=te,a.getReversed()&&(X=-X,te=-te),r.polygonOffset(X,te))):qe(r.POLYGON_OFFSET_FILL)}function In(I){I?ve(r.SCISSOR_TEST):qe(r.SCISSOR_TEST)}function Ln(I){I===void 0&&(I=r.TEXTURE0+j-1),Q!==I&&(r.activeTexture(I),Q=I)}function F(I,X,te){te===void 0&&(Q===null?te=r.TEXTURE0+j-1:te=Q);let se=ye[te];se===void 0&&(se={type:void 0,texture:void 0},ye[te]=se),(se.type!==I||se.texture!==X)&&(Q!==te&&(r.activeTexture(te),Q=te),r.bindTexture(I,X||Ne[I]),se.type=I,se.texture=X)}function Dn(){let I=ye[Q];I!==void 0&&I.type!==void 0&&(r.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Rt(){try{r.compressedTexImage2D(...arguments)}catch(I){Ue("WebGLState:",I)}}function Ct(){try{r.compressedTexImage3D(...arguments)}catch(I){Ue("WebGLState:",I)}}function le(){try{r.texSubImage2D(...arguments)}catch(I){Ue("WebGLState:",I)}}function Gt(){try{r.texSubImage3D(...arguments)}catch(I){Ue("WebGLState:",I)}}function Oe(){try{r.compressedTexSubImage2D(...arguments)}catch(I){Ue("WebGLState:",I)}}function Ve(){try{r.compressedTexSubImage3D(...arguments)}catch(I){Ue("WebGLState:",I)}}function A(){try{r.texStorage2D(...arguments)}catch(I){Ue("WebGLState:",I)}}function y(){try{r.texStorage3D(...arguments)}catch(I){Ue("WebGLState:",I)}}function O(){try{r.texImage2D(...arguments)}catch(I){Ue("WebGLState:",I)}}function ee(){try{r.texImage3D(...arguments)}catch(I){Ue("WebGLState:",I)}}function $(I){return u[I]!==void 0?u[I]:r.getParameter(I)}function re(I,X){u[I]!==X&&(r.pixelStorei(I,X),u[I]=X)}function ce(I){Z.equals(I)===!1&&(r.scissor(I.x,I.y,I.z,I.w),Z.copy(I))}function Y(I){xe.equals(I)===!1&&(r.viewport(I.x,I.y,I.z,I.w),xe.copy(I))}function K(I,X){let te=c.get(X);te===void 0&&(te=new WeakMap,c.set(X,te));let se=te.get(I);se===void 0&&(se=r.getUniformBlockIndex(X,I.name),r.uniformBlockBinding(X,se,se),te.set(I,se))}function oe(I,X,te){let de=c.get(X).get(I);l[de]!==te&&(r.bindBufferBase(r.UNIFORM_BUFFER,de,te),l[de]=te)}function Te(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),h={},u={},Q=null,ye={},d={},l={},f=new WeakMap,p=[],v=null,g=!1,m=null,_=null,w=null,T=null,E=null,M=null,x=null,b=new fe(0,0,0),L=0,C=!1,U=null,k=null,N=null,z=null,W=null,Z.set(0,0,r.canvas.width,r.canvas.height),xe.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ve,disable:qe,bindFramebuffer:kt,getBoundFramebuffer:ke,drawBuffers:ft,useProgram:Et,setBlending:Lt,setMaterial:Pn,setFlipSided:At,setCullFace:Gn,setLineWidth:en,setPolygonOffset:bn,setScissorTest:In,activeTexture:Ln,bindTexture:F,unbindTexture:Dn,compressedTexImage2D:Rt,compressedTexImage3D:Ct,texImage2D:O,texImage3D:ee,pixelStorei:re,getParameter:$,updateUBOMapping:K,uniformBlockBinding:oe,texStorage2D:A,texStorage3D:y,texSubImage2D:le,texSubImage3D:Gt,compressedTexSubImage2D:Oe,compressedTexSubImage3D:Ve,scissor:ce,viewport:Y,reset:Te}}function oM(r,e,t,n,i,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ie,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,v=new FinalizationRegistry(A=>p.delete(A)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,y){return g?new OffscreenCanvas(A,y):cr("canvas")}function _(A,y,O){let ee=1,$=Ve(A);if(($.width>O||$.height>O)&&(ee=O/Math.max($.width,$.height)),ee<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let re=Math.floor(ee*$.width),ce=Math.floor(ee*$.height);d===void 0&&(d=m(re,ce));let Y=y?m(re,ce):d;return Y.width=re,Y.height=ce,Y.getContext("2d").drawImage(A,0,0,re,ce),Ie("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+re+"x"+ce+")."),Y}else return"data"in A&&Ie("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),A;return A}function w(A){return A.type===vn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function T(A){r.generateMipmap(A)}function E(A){return A.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?r.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function M(A,y,O,ee,$,re=!1){if(A!==null){if(r[A]!==void 0)return r[A];Ie("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ce;ee&&(ce=e.get("EXT_texture_norm16"),ce||Ie("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=y;if(y===r.RED&&(O===r.FLOAT&&(Y=r.R32F),O===r.HALF_FLOAT&&(Y=r.R16F),O===r.UNSIGNED_BYTE&&(Y=r.R8),O===r.UNSIGNED_SHORT&&ce&&(Y=ce.R16_EXT),O===r.SHORT&&ce&&(Y=ce.R16_SNORM_EXT)),y===r.RED_INTEGER&&(O===r.UNSIGNED_BYTE&&(Y=r.R8UI),O===r.UNSIGNED_SHORT&&(Y=r.R16UI),O===r.UNSIGNED_INT&&(Y=r.R32UI),O===r.BYTE&&(Y=r.R8I),O===r.SHORT&&(Y=r.R16I),O===r.INT&&(Y=r.R32I)),y===r.RG&&(O===r.FLOAT&&(Y=r.RG32F),O===r.HALF_FLOAT&&(Y=r.RG16F),O===r.UNSIGNED_BYTE&&(Y=r.RG8),O===r.UNSIGNED_SHORT&&ce&&(Y=ce.RG16_EXT),O===r.SHORT&&ce&&(Y=ce.RG16_SNORM_EXT)),y===r.RG_INTEGER&&(O===r.UNSIGNED_BYTE&&(Y=r.RG8UI),O===r.UNSIGNED_SHORT&&(Y=r.RG16UI),O===r.UNSIGNED_INT&&(Y=r.RG32UI),O===r.BYTE&&(Y=r.RG8I),O===r.SHORT&&(Y=r.RG16I),O===r.INT&&(Y=r.RG32I)),y===r.RGB_INTEGER&&(O===r.UNSIGNED_BYTE&&(Y=r.RGB8UI),O===r.UNSIGNED_SHORT&&(Y=r.RGB16UI),O===r.UNSIGNED_INT&&(Y=r.RGB32UI),O===r.BYTE&&(Y=r.RGB8I),O===r.SHORT&&(Y=r.RGB16I),O===r.INT&&(Y=r.RGB32I)),y===r.RGBA_INTEGER&&(O===r.UNSIGNED_BYTE&&(Y=r.RGBA8UI),O===r.UNSIGNED_SHORT&&(Y=r.RGBA16UI),O===r.UNSIGNED_INT&&(Y=r.RGBA32UI),O===r.BYTE&&(Y=r.RGBA8I),O===r.SHORT&&(Y=r.RGBA16I),O===r.INT&&(Y=r.RGBA32I)),y===r.RGB&&(O===r.UNSIGNED_SHORT&&ce&&(Y=ce.RGB16_EXT),O===r.SHORT&&ce&&(Y=ce.RGB16_SNORM_EXT),O===r.UNSIGNED_INT_5_9_9_9_REV&&(Y=r.RGB9_E5),O===r.UNSIGNED_INT_10F_11F_11F_REV&&(Y=r.R11F_G11F_B10F)),y===r.RGBA){let K=re?da:Ke.getTransfer($);O===r.FLOAT&&(Y=r.RGBA32F),O===r.HALF_FLOAT&&(Y=r.RGBA16F),O===r.UNSIGNED_BYTE&&(Y=K===ct?r.SRGB8_ALPHA8:r.RGBA8),O===r.UNSIGNED_SHORT&&ce&&(Y=ce.RGBA16_EXT),O===r.SHORT&&ce&&(Y=ce.RGBA16_SNORM_EXT),O===r.UNSIGNED_SHORT_4_4_4_4&&(Y=r.RGBA4),O===r.UNSIGNED_SHORT_5_5_5_1&&(Y=r.RGB5_A1)}return(Y===r.R16F||Y===r.R32F||Y===r.RG16F||Y===r.RG32F||Y===r.RGBA16F||Y===r.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function x(A,y){let O;return A?y===null||y===Qn||y===ks?O=r.DEPTH24_STENCIL8:y===vn?O=r.DEPTH32F_STENCIL8:y===Ir&&(O=r.DEPTH24_STENCIL8,Ie("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Qn||y===ks?O=r.DEPTH_COMPONENT24:y===vn?O=r.DEPTH_COMPONENT32F:y===Ir&&(O=r.DEPTH_COMPONENT16),O}function b(A,y){return w(A)===!0||A.isFramebufferTexture&&A.minFilter!==_t&&A.minFilter!==yt?Math.log2(Math.max(y.width,y.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?y.mipmaps.length:1}function L(A){let y=new WeakRef(A);n.get(A).__ref=y,p.add(y),v.register(A,y,y)}function C(A){let y=n.get(A).__ref;y!==void 0&&(p.delete(y),v.unregister(y))}function U(A){N(A.target)}function k(A){z(A.target)}function N(A){A.removeEventListener("dispose",U),C(A),j(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&u.delete(A)}function z(A){A.removeEventListener("dispose",k),C(A),J(A)}function W(){for(let A of p){let y=A.deref();y!==void 0&&(y.isRenderTarget===!0?z(y):N(y))}p.clear(),u.clear()}function j(A){let y=n.get(A);if(y.__webglInit===void 0)return;let O=A.source,ee=f.get(O);if(ee){let $=ee[y.__cacheKey];$.usedTimes--,$.usedTimes===0&&G(A),Object.keys(ee).length===0&&f.delete(O)}n.remove(A)}function G(A){let y=n.get(A);r.deleteTexture(y.__webglTexture);let O=A.source,ee=f.get(O);delete ee[y.__cacheKey],a.memory.textures--}function J(A){let y=n.get(A);y.__depthDisposeCallback&&y.__depthDisposeCallback();let O=A.depthTexture;if(O&&O.renderTarget===A&&N(O),A.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(y.__webglFramebuffer[$]))for(let re=0;re<y.__webglFramebuffer[$].length;re++)r.deleteFramebuffer(y.__webglFramebuffer[$][re]);else r.deleteFramebuffer(y.__webglFramebuffer[$]);y.__webglDepthbuffer&&r.deleteRenderbuffer(y.__webglDepthbuffer[$])}else{if(Array.isArray(y.__webglFramebuffer))for(let $=0;$<y.__webglFramebuffer.length;$++)r.deleteFramebuffer(y.__webglFramebuffer[$]);else r.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&r.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&r.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let $=0;$<y.__webglColorRenderbuffer.length;$++)y.__webglColorRenderbuffer[$]&&r.deleteRenderbuffer(y.__webglColorRenderbuffer[$]);y.__webglDepthRenderbuffer&&r.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let ee=A.textures;for(let $=0,re=ee.length;$<re;$++){let ce=n.get(ee[$]);ce.__webglTexture&&(r.deleteTexture(ce.__webglTexture),a.memory.textures--),n.remove(ee[$])}n.remove(A)}let q=0;function Q(){q=0}function ye(){return q}function be(A){q=A}function et(){let A=q;return A>=i.maxTextures&&Ie("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+i.maxTextures),q+=1,A}function Z(A){let y=[];return y.push(A.wrapS),y.push(A.wrapT),y.push(A.wrapR||0),y.push(A.magFilter),y.push(A.minFilter),y.push(A.anisotropy),y.push(A.internalFormat),y.push(A.format),y.push(A.type),y.push(A.generateMipmaps),y.push(A.mipmapsAutoUpdate),y.push(A.premultiplyAlpha),y.push(A.flipY),y.push(A.unpackAlignment),y.push(A.colorSpace),y.join()}function xe(A,y){let O=n.get(A);if(A.isVideoTexture&&Gt(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&O.__version!==A.version){let ee=A.image;if(ee===null)Ie("WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)Ie("WebGLRenderer: Texture marked for update but image is incomplete");else{Lt(O,A,y);return}}else A.isExternalTexture&&(O.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,O.__webglTexture,r.TEXTURE0+y)}function we(A,y){let O=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&O.__version!==A.version){Lt(O,A,y);return}else A.isExternalTexture&&(O.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(r.TEXTURE_2D_ARRAY,O.__webglTexture,r.TEXTURE0+y)}function Ne(A,y){let O=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&O.__version!==A.version){Lt(O,A,y);return}t.bindTexture(r.TEXTURE_3D,O.__webglTexture,r.TEXTURE0+y)}function ve(A,y){let O=n.get(A);if(A.version>0&&O.__version!==A.version){Pn(O,A,y);return}t.bindTexture(r.TEXTURE_CUBE_MAP,O.__webglTexture,r.TEXTURE0+y)}let qe={[ci]:r.REPEAT,[Un]:r.CLAMP_TO_EDGE,[or]:r.MIRRORED_REPEAT},kt={[_t]:r.NEAREST,[Pr]:r.NEAREST_MIPMAP_NEAREST,[qa]:r.NEAREST_MIPMAP_LINEAR,[yt]:r.LINEAR,[Rl]:r.LINEAR_MIPMAP_NEAREST,[gi]:r.LINEAR_MIPMAP_LINEAR},ke={[xp]:r.NEVER,[ou]:r.ALWAYS,[vp]:r.LESS,[ru]:r.LEQUAL,[_p]:r.EQUAL,[au]:r.GEQUAL,[yp]:r.GREATER,[Mp]:r.NOTEQUAL};function ft(A,y){let O=y.magFilter,ee=y.minFilter;if(y.type===vn&&y.format!==hi&&y.format!==xi&&e.has("OES_texture_float_linear")===!1&&((O!==_t||ee!==_t&&ee!==Pr)&&kn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),O=_t,ee=ee!==_t&&ee!==yt&&y.mipmaps.length>0?Pr:_t),r.texParameteri(A,r.TEXTURE_WRAP_S,qe[y.wrapS]),r.texParameteri(A,r.TEXTURE_WRAP_T,qe[y.wrapT]),(A===r.TEXTURE_3D||A===r.TEXTURE_2D_ARRAY)&&r.texParameteri(A,r.TEXTURE_WRAP_R,qe[y.wrapR]),r.texParameteri(A,r.TEXTURE_MAG_FILTER,kt[O]),r.texParameteri(A,r.TEXTURE_MIN_FILTER,kt[ee]),y.compareFunction&&(r.texParameteri(A,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(A,r.TEXTURE_COMPARE_FUNC,ke[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===_t||y.minFilter!==qa&&y.minFilter!==gi||y.type===vn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let $=e.get("EXT_texture_filter_anisotropic");r.texParameterf(A,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,i.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Et(A,y){let O=!1;A.__webglInit===void 0&&(A.__webglInit=!0,y.addEventListener("dispose",U),L(y));let ee=y.source,$=f.get(ee);$===void 0&&($={},f.set(ee,$));let re=Z(y);if(re!==A.__cacheKey){$[re]===void 0&&($[re]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,O=!0),$[re].usedTimes++;let ce=$[A.__cacheKey];ce!==void 0&&($[A.__cacheKey].usedTimes--,ce.usedTimes===0&&G(y)),A.__cacheKey=re,A.__webglTexture=$[re].texture}return O}function nt(A,y,O){return Math.floor(Math.floor(A/O)/y)}function Qt(A,y,O,ee){let re=A.updateRanges;if(re.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,y.width,y.height,O,ee,y.data);else{re.sort((Te,I)=>Te.start-I.start);let ce=0;for(let Te=1;Te<re.length;Te++){let I=re[ce],X=re[Te],te=I.start+I.count,se=nt(X.start,y.width,4),de=nt(I.start,y.width,4);X.start<=te+1&&se===de&&nt(X.start+X.count-1,y.width,4)===se?I.count=Math.max(I.count,X.start+X.count-I.start):(++ce,re[ce]=X)}re.length=ce+1;let Y=t.getParameter(r.UNPACK_ROW_LENGTH),K=t.getParameter(r.UNPACK_SKIP_PIXELS),oe=t.getParameter(r.UNPACK_SKIP_ROWS);t.pixelStorei(r.UNPACK_ROW_LENGTH,y.width);for(let Te=0,I=re.length;Te<I;Te++){let X=re[Te],te=Math.floor(X.start/4),se=Math.ceil(X.count/4),de=te%y.width,pe=Math.floor(te/y.width),Be=se,ne=1;t.pixelStorei(r.UNPACK_SKIP_PIXELS,de),t.pixelStorei(r.UNPACK_SKIP_ROWS,pe),t.texSubImage2D(r.TEXTURE_2D,0,de,pe,Be,ne,O,ee,y.data)}A.clearUpdateRanges(),t.pixelStorei(r.UNPACK_ROW_LENGTH,Y),t.pixelStorei(r.UNPACK_SKIP_PIXELS,K),t.pixelStorei(r.UNPACK_SKIP_ROWS,oe)}}function Lt(A,y,O){let ee=r.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(ee=r.TEXTURE_2D_ARRAY),y.isData3DTexture&&(ee=r.TEXTURE_3D);let $=Et(A,y),re=y.source;t.bindTexture(ee,A.__webglTexture,r.TEXTURE0+O);let ce=n.get(re);if(re.version!==ce.__version||$===!0){if(t.activeTexture(r.TEXTURE0+O),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let ne=Ke.getPrimaries(Ke.workingColorSpace),Ye=y.colorSpace===An?null:Ke.getPrimaries(y.colorSpace),Pe=y.colorSpace===An||ne===Ye?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe)}t.pixelStorei(r.UNPACK_ALIGNMENT,y.unpackAlignment);let K=_(y.image,!1,i.maxTextureSize);K=Oe(y,K);let oe=s.convert(y.format,y.colorSpace),Te=s.convert(y.type),I=M(y.internalFormat,oe,Te,y.normalized,y.colorSpace,y.isVideoTexture);ft(ee,y);let X,te=y.mipmaps,se=y.isVideoTexture!==!0,de=ce.__version===void 0||$===!0,pe=re.dataReady,Be=b(y,K);if(y.isDepthTexture)I=x(y.format===xi,y.type),de&&(se?t.texStorage2D(r.TEXTURE_2D,1,I,K.width,K.height):t.texImage2D(r.TEXTURE_2D,0,I,K.width,K.height,0,oe,Te,null));else if(y.isDataTexture)if(te.length>0){se&&de&&t.texStorage2D(r.TEXTURE_2D,Be,I,te[0].width,te[0].height);for(let ne=0,Ye=te.length;ne<Ye;ne++)X=te[ne],se?pe&&t.texSubImage2D(r.TEXTURE_2D,ne,0,0,X.width,X.height,oe,Te,X.data):t.texImage2D(r.TEXTURE_2D,ne,I,X.width,X.height,0,oe,Te,X.data);y.generateMipmaps=!1}else se?(de&&t.texStorage2D(r.TEXTURE_2D,Be,I,K.width,K.height),pe&&Qt(y,K,oe,Te)):t.texImage2D(r.TEXTURE_2D,0,I,K.width,K.height,0,oe,Te,K.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){se&&de&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Be,I,te[0].width,te[0].height,K.depth);for(let ne=0,Ye=te.length;ne<Ye;ne++)if(X=te[ne],y.format!==Bn)if(oe!==null)if(se){if(pe)if(y.layerUpdates.size>0){let Pe=xu(X.width,X.height,y.format,y.type);for(let me of y.layerUpdates){let Ze=X.data.subarray(me*Pe/X.data.BYTES_PER_ELEMENT,(me+1)*Pe/X.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ne,0,0,me,X.width,X.height,1,oe,Ze)}}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ne,0,0,0,X.width,X.height,K.depth,oe,X.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ne,I,X.width,X.height,K.depth,0,X.data,0,0);else Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else se?pe&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,ne,0,0,0,X.width,X.height,K.depth,oe,Te,X.data):t.texImage3D(r.TEXTURE_2D_ARRAY,ne,I,X.width,X.height,K.depth,0,oe,Te,X.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{se&&de&&t.texStorage2D(r.TEXTURE_2D,Be,I,te[0].width,te[0].height);for(let ne=0,Ye=te.length;ne<Ye;ne++)X=te[ne],y.format!==Bn?oe!==null?se?pe&&t.compressedTexSubImage2D(r.TEXTURE_2D,ne,0,0,X.width,X.height,oe,X.data):t.compressedTexImage2D(r.TEXTURE_2D,ne,I,X.width,X.height,0,X.data):Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):se?pe&&t.texSubImage2D(r.TEXTURE_2D,ne,0,0,X.width,X.height,oe,Te,X.data):t.texImage2D(r.TEXTURE_2D,ne,I,X.width,X.height,0,oe,Te,X.data)}else if(y.isDataArrayTexture)if(se){if(de&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Be,I,K.width,K.height,K.depth),pe)if(y.layerUpdates.size>0){let ne=xu(K.width,K.height,y.format,y.type);for(let Ye of y.layerUpdates){let Pe=K.data.subarray(Ye*ne/K.data.BYTES_PER_ELEMENT,(Ye+1)*ne/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Ye,K.width,K.height,1,oe,Te,Pe)}y.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,oe,Te,K.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,I,K.width,K.height,K.depth,0,oe,Te,K.data);else if(y.isData3DTexture)se?(de&&t.texStorage3D(r.TEXTURE_3D,Be,I,K.width,K.height,K.depth),pe&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,oe,Te,K.data)):t.texImage3D(r.TEXTURE_3D,0,I,K.width,K.height,K.depth,0,oe,Te,K.data);else if(y.isFramebufferTexture){if(de)if(se)t.texStorage2D(r.TEXTURE_2D,Be,I,K.width,K.height);else{let ne=K.width,Ye=K.height;for(let Pe=0;Pe<Be;Pe++)t.texImage2D(r.TEXTURE_2D,Pe,I,ne,Ye,0,oe,Te,null),ne>>=1,Ye>>=1}}else if(y.isHTMLTexture){if(typeof r.texElementSubImage2D=="function"){let ne=r.canvas;if(ne.getAttribute("content")!=="drawable"&&ne.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==ne){ne.appendChild(K),u.add(y),ne.onpaint=Ze=>{let Ot=Ze.changedElements;for(let Wn of u)Ot.includes(Wn.image)&&(Wn.needsUpdate=!0)},ne.requestPaint();return}let Ye;try{Ye=ne.getElementImageDefaultSize(K)}catch(Ze){if(Ze.name!=="InvalidStateError")throw Ze;ne.requestPaint();return}let Pe=Math.ceil(Ye.width),me=Math.ceil(Ye.height);if(Pe===0||me===0)return;(de||A.__width!==Pe||A.__height!==me)&&(t.texImage2D(r.TEXTURE_2D,0,r.RGBA8,Pe,me,0,r.RGBA,r.UNSIGNED_BYTE,null),A.__width=Pe,A.__height=me),r.texElementSubImage2D(r.TEXTURE_2D,0,0,0,K,{width:Pe,height:me}),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(te.length>0){if(se&&de){let ne=Ve(te[0]);t.texStorage2D(r.TEXTURE_2D,Be,I,ne.width,ne.height)}for(let ne=0,Ye=te.length;ne<Ye;ne++)X=te[ne],se?pe&&t.texSubImage2D(r.TEXTURE_2D,ne,0,0,oe,Te,X):t.texImage2D(r.TEXTURE_2D,ne,I,oe,Te,X);y.generateMipmaps=!1}else if(se){if(de){let ne=Ve(K);t.texStorage2D(r.TEXTURE_2D,Be,I,ne.width,ne.height)}pe&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,oe,Te,K)}else t.texImage2D(r.TEXTURE_2D,0,I,oe,Te,K);w(y)&&y.mipmapsAutoUpdate===!0&&T(ee),ce.__version=re.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function Pn(A,y,O){if(y.image.length!==6)return;let ee=Et(A,y),$=y.source;t.bindTexture(r.TEXTURE_CUBE_MAP,A.__webglTexture,r.TEXTURE0+O);let re=n.get($);if($.version!==re.__version||ee===!0){t.activeTexture(r.TEXTURE0+O);let ce=Ke.getPrimaries(Ke.workingColorSpace),Y=y.colorSpace===An?null:Ke.getPrimaries(y.colorSpace),K=y.colorSpace===An||ce===Y?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(r.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let oe=y.isCompressedTexture||y.image[0].isCompressedTexture,Te=y.image[0]&&y.image[0].isDataTexture,I=[];for(let me=0;me<6;me++)!oe&&!Te?I[me]=_(y.image[me],!0,i.maxCubemapSize):I[me]=Te?y.image[me].image:y.image[me],I[me]=Oe(y,I[me]);let X=I[0],te=s.convert(y.format,y.colorSpace),se=s.convert(y.type),de=M(y.internalFormat,te,se,y.normalized,y.colorSpace),pe=y.isVideoTexture!==!0,Be=re.__version===void 0||ee===!0,ne=$.dataReady,Ye=b(y,X);ft(r.TEXTURE_CUBE_MAP,y);let Pe;if(y.isDepthTexture){if(de=x(y.format===xi,y.type),Be)if(pe)t.texStorage2D(r.TEXTURE_CUBE_MAP,1,de,X.width,X.height);else for(let me=0;me<6;me++)t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,de,X.width,X.height,0,te,se,null)}else if(oe){pe&&Be&&t.texStorage2D(r.TEXTURE_CUBE_MAP,Ye,de,X.width,X.height);for(let me=0;me<6;me++){Pe=I[me].mipmaps;for(let Ze=0;Ze<Pe.length;Ze++){let Ot=Pe[Ze];y.format!==Bn?te!==null?pe?ne&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ze,0,0,Ot.width,Ot.height,te,Ot.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ze,de,Ot.width,Ot.height,0,Ot.data):Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):pe?ne&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ze,0,0,Ot.width,Ot.height,te,se,Ot.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ze,de,Ot.width,Ot.height,0,te,se,Ot.data)}}}else{if(Pe=y.mipmaps,pe&&Be){Pe.length>0&&Ye++;let me=Ve(I[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,Ye,de,me.width,me.height)}for(let me=0;me<6;me++)if(Te){pe?ne&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,I[me].width,I[me].height,te,se,I[me].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,de,I[me].width,I[me].height,0,te,se,I[me].data);for(let Ze=0;Ze<Pe.length;Ze++){let Wn=Pe[Ze].image[me].image;pe?ne&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ze+1,0,0,Wn.width,Wn.height,te,se,Wn.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ze+1,de,Wn.width,Wn.height,0,te,se,Wn.data)}}else{pe?ne&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,te,se,I[me]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,de,te,se,I[me]);for(let Ze=0;Ze<Pe.length;Ze++){let Ot=Pe[Ze];pe?ne&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ze+1,0,0,te,se,Ot.image[me]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ze+1,de,te,se,Ot.image[me])}}}w(y)&&y.mipmapsAutoUpdate===!0&&T(r.TEXTURE_CUBE_MAP),re.__version=$.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function At(A,y,O,ee,$,re){let ce=s.convert(O.format,O.colorSpace),Y=s.convert(O.type),K=M(O.internalFormat,ce,Y,O.normalized,O.colorSpace),oe=n.get(y),Te=n.get(O);if(Te.__renderTarget=y,!oe.__hasExternalTextures){let I=Math.max(1,y.width>>re),X=Math.max(1,y.height>>re);$===r.TEXTURE_3D||$===r.TEXTURE_2D_ARRAY?t.texImage3D($,re,K,I,X,y.depth,0,ce,Y,null):t.texImage2D($,re,K,I,X,0,ce,Y,null)}t.bindFramebuffer(r.FRAMEBUFFER,A),le(y)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ee,$,Te.__webglTexture,0,Ct(y)):($===r.TEXTURE_2D||$>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,ee,$,Te.__webglTexture,re),t.bindFramebuffer(r.FRAMEBUFFER,null)}function Gn(A,y,O){if(r.bindRenderbuffer(r.RENDERBUFFER,A),y.depthBuffer){let ee=y.depthTexture,$=ee&&ee.isDepthTexture?ee.type:null,re=x(y.stencilBuffer,$),ce=y.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;le(y)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ct(y),re,y.width,y.height):O?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ct(y),re,y.width,y.height):r.renderbufferStorage(r.RENDERBUFFER,re,y.width,y.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,ce,r.RENDERBUFFER,A)}else{let ee=y.textures;for(let $=0;$<ee.length;$++){let re=ee[$],ce=s.convert(re.format,re.colorSpace),Y=s.convert(re.type),K=M(re.internalFormat,ce,Y,re.normalized,re.colorSpace);le(y)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ct(y),K,y.width,y.height):O?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ct(y),K,y.width,y.height):r.renderbufferStorage(r.RENDERBUFFER,K,y.width,y.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function en(A,y,O){let ee=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(r.FRAMEBUFFER,A),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let $=n.get(y.depthTexture);$.__renderTarget=y;let re=ee?y.depthTexture.image[0]:y.depthTexture.image;(!$.__webglTexture||re.width!==y.width||re.height!==y.height)&&(re.width=y.width,re.height=y.height,y.depthTexture.needsUpdate=!0),ee?ve(y.depthTexture,0):xe(y.depthTexture,0);let ce=$.__webglTexture,Y=Ct(y),K=ee?r.TEXTURE_CUBE_MAP_POSITIVE_X+O:r.TEXTURE_2D,oe=y.depthTexture.format===xi?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(y.depthTexture.format===hi)le(y)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,oe,K,ce,0,Y):r.framebufferTexture2D(r.FRAMEBUFFER,oe,K,ce,0);else if(y.depthTexture.format===xi)le(y)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,oe,K,ce,0,Y):r.framebufferTexture2D(r.FRAMEBUFFER,oe,K,ce,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function bn(A){let y=n.get(A),O=A.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==A.depthTexture){let ee=A.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),ee){let $=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,ee.removeEventListener("dispose",$)};ee.addEventListener("dispose",$),y.__depthDisposeCallback=$}y.__boundDepthTexture=ee}if(A.depthTexture&&!y.__autoAllocateDepthBuffer)if(O)for(let ee=0;ee<6;ee++)en(y.__webglFramebuffer[ee],A,ee);else A.texture.mipmaps.length>0?en(y.__webglFramebuffer[0],A,0):en(y.__webglFramebuffer,A,0);else if(O){y.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(r.FRAMEBUFFER,y.__webglFramebuffer[ee]),y.__webglDepthbuffer[ee]===void 0)y.__webglDepthbuffer[ee]=r.createRenderbuffer(),Gn(y.__webglDepthbuffer[ee],A,!1);else{let $=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,re=y.__webglDepthbuffer[ee];r.bindRenderbuffer(r.RENDERBUFFER,re),r.framebufferRenderbuffer(r.FRAMEBUFFER,$,r.RENDERBUFFER,re)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(r.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=r.createRenderbuffer(),Gn(y.__webglDepthbuffer,A,!1);else{let $=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,re=y.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,re),r.framebufferRenderbuffer(r.FRAMEBUFFER,$,r.RENDERBUFFER,re)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function In(A,y,O){let ee=n.get(A);y!==void 0&&At(ee.__webglFramebuffer,A,A.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),O!==void 0&&bn(A)}function Ln(A){let y=A.texture,O=n.get(A),ee=n.get(y);A.addEventListener("dispose",k),L(A);let $=A.textures,re=A.isWebGLCubeRenderTarget===!0,ce=$.length>1;if(ce||(ee.__webglTexture===void 0&&(ee.__webglTexture=r.createTexture()),ee.__version=y.version,a.memory.textures++),re){O.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(y.mipmaps.length>0){O.__webglFramebuffer[Y]=[];for(let K=0;K<y.mipmaps.length;K++)O.__webglFramebuffer[Y][K]=r.createFramebuffer()}else O.__webglFramebuffer[Y]=r.createFramebuffer()}else{if(y.mipmaps.length>0){O.__webglFramebuffer=[];for(let Y=0;Y<y.mipmaps.length;Y++)O.__webglFramebuffer[Y]=r.createFramebuffer()}else O.__webglFramebuffer=r.createFramebuffer();if(ce)for(let Y=0,K=$.length;Y<K;Y++){let oe=n.get($[Y]);oe.__webglTexture===void 0&&(oe.__webglTexture=r.createTexture(),a.memory.textures++)}if(A.samples>0&&le(A)===!1){O.__webglMultisampledFramebuffer=r.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let Y=0;Y<$.length;Y++){let K=$[Y];O.__webglColorRenderbuffer[Y]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,O.__webglColorRenderbuffer[Y]);let oe=s.convert(K.format,K.colorSpace),Te=s.convert(K.type),I=M(K.internalFormat,oe,Te,K.normalized,K.colorSpace,A.isXRRenderTarget===!0),X=Ct(A);r.renderbufferStorageMultisample(r.RENDERBUFFER,X,I,A.width,A.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Y,r.RENDERBUFFER,O.__webglColorRenderbuffer[Y])}r.bindRenderbuffer(r.RENDERBUFFER,null),A.depthBuffer&&(O.__webglDepthRenderbuffer=r.createRenderbuffer(),Gn(O.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(re){t.bindTexture(r.TEXTURE_CUBE_MAP,ee.__webglTexture),ft(r.TEXTURE_CUBE_MAP,y);for(let Y=0;Y<6;Y++)if(y.mipmaps.length>0)for(let K=0;K<y.mipmaps.length;K++)At(O.__webglFramebuffer[Y][K],A,y,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,K);else At(O.__webglFramebuffer[Y],A,y,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);w(y)?T(r.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(ce){for(let Y=0,K=$.length;Y<K;Y++){let oe=$[Y],Te=n.get(oe),I=r.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(I=A.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(I,Te.__webglTexture),ft(I,oe),At(O.__webglFramebuffer,A,oe,r.COLOR_ATTACHMENT0+Y,I,0),w(oe)&&T(I)}t.unbindTexture()}else{let Y=r.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Y=A.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(Y,ee.__webglTexture),ft(Y,y),y.mipmaps.length>0)for(let K=0;K<y.mipmaps.length;K++)At(O.__webglFramebuffer[K],A,y,r.COLOR_ATTACHMENT0,Y,K);else At(O.__webglFramebuffer,A,y,r.COLOR_ATTACHMENT0,Y,0);w(y)?T(Y):y.mipmaps.length>0&&r.texParameteri(Y,r.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&bn(A)}function F(A){let y=A.textures;for(let O=0,ee=y.length;O<ee;O++){let $=y[O];if(w($)&&$.mipmapsAutoUpdate===!0){let re=E(A),ce=n.get($).__webglTexture;t.bindTexture(re,ce),T(re),t.unbindTexture()}}}let Dn=[];function Rt(A){if(A.samples>0){if(le(A)===!1){let y=A.textures,O=A.width,ee=A.height,$=r.COLOR_BUFFER_BIT,re=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ce=n.get(A),Y=y.length>1;if(Y)for(let oe=0;oe<y.length;oe++)t.bindFramebuffer(r.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+oe,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,ce.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+oe,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,ce.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,ce.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,ce.__webglFramebuffer);for(let oe=0;oe<y.length;oe++){if(A.resolveDepthBuffer&&(A.depthBuffer&&($|=r.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&($|=r.STENCIL_BUFFER_BIT)),Y){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,ce.__webglColorRenderbuffer[oe]);let Te=n.get(y[oe]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Te,0)}r.blitFramebuffer(0,0,O,ee,0,0,O,ee,$,r.NEAREST),l===!0&&(Dn.length=0,Dn.push(r.COLOR_ATTACHMENT0+oe),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Dn.push(re),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Dn))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),Y)for(let oe=0;oe<y.length;oe++){t.bindFramebuffer(r.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+oe,r.RENDERBUFFER,ce.__webglColorRenderbuffer[oe]);let Te=n.get(y[oe]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,ce.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+oe,r.TEXTURE_2D,Te,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,ce.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let y=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[y])}}}function Ct(A){return Math.min(i.maxSamples,A.samples)}function le(A){let y=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Gt(A){let y=a.render.frame;h.get(A)!==y&&(h.set(A,y),A.update())}function Oe(A,y){let O=A.colorSpace,ee=A.format,$=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||O!==pn&&O!==An&&(Ke.getTransfer(O)===ct?(ee!==Bn||$!==Sn)&&Ie("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ue("WebGLTextures: Unsupported texture color space:",O)),y}function Ve(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=et,this.resetTextureUnits=Q,this.getTextureUnits=ye,this.setTextureUnits=be,this.setTexture2D=xe,this.setTexture2DArray=we,this.setTexture3D=Ne,this.setTextureCube=ve,this.rebindTextures=In,this.setupRenderTarget=Ln,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=Rt,this.setupDepthRenderbuffer=bn,this.setupFrameBufferTexture=At,this.useMultisampledRTT=le,this.dispose=W}function lM(r,e){function t(n,i=An){let s,a=Ke.getTransfer(i);if(n===Sn)return r.UNSIGNED_BYTE;if(n===Pl)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Il)return r.UNSIGNED_SHORT_5_5_5_1;if(n===eu)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===tu)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===Jh)return r.BYTE;if(n===Qh)return r.SHORT;if(n===Ir)return r.UNSIGNED_SHORT;if(n===Cl)return r.INT;if(n===Qn)return r.UNSIGNED_INT;if(n===vn)return r.FLOAT;if(n===Ut)return r.HALF_FLOAT;if(n===nu)return r.ALPHA;if(n===iu)return r.RGB;if(n===Bn)return r.RGBA;if(n===hi)return r.DEPTH_COMPONENT;if(n===xi)return r.DEPTH_STENCIL;if(n===Ll)return r.RED;if(n===Dl)return r.RED_INTEGER;if(n===cs)return r.RG;if(n===Nl)return r.RG_INTEGER;if(n===Ul)return r.RGBA_INTEGER;if(n===Xa||n===Ya||n===Ka||n===Za)if(a===ct)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Xa)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ya)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ka)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Za)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Xa)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ya)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ka)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Za)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Fl||n===kl||n===Ol||n===Bl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Fl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===kl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ol)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Bl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===zl||n===Hl||n===Vl||n===Gl||n===Wl||n===ja||n===ql)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===zl||n===Hl)return a===ct?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Vl)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Gl)return s.COMPRESSED_R11_EAC;if(n===Wl)return s.COMPRESSED_SIGNED_R11_EAC;if(n===ja)return s.COMPRESSED_RG11_EAC;if(n===ql)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Xl||n===Yl||n===Kl||n===Zl||n===jl||n===$l||n===Jl||n===Ql||n===ec||n===tc||n===nc||n===ic||n===sc||n===rc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Xl)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Yl)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Kl)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Zl)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===jl)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===$l)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Jl)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ql)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ec)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===tc)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===nc)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ic)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===sc)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===rc)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ac||n===oc||n===lc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===ac)return a===ct?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===oc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===lc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===cc||n===hc||n===$a||n===uc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===cc)return s.COMPRESSED_RED_RGTC1_EXT;if(n===hc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===$a)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===uc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ks?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:t}}var cM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hM=`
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

}`,Lu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Sa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ut({vertexShader:cM,fragmentShader:hM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Re(new Mt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Du=class extends ui{constructor(e,t){super();let n=this,i=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,v=typeof XRWebGLBinding<"u",g=new Lu,m={},_=t.getContextAttributes(),w=null,T=null,E=[],M=[],x=new ie,b=null,L=null,C=new qt;C.viewport=new Xe;let U=new qt;U.viewport=new Xe;let k=[C,U],N=new wl,z=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let xe=E[Z];return xe===void 0&&(xe=new fr,E[Z]=xe),xe.getTargetRaySpace()},this.getControllerGrip=function(Z){let xe=E[Z];return xe===void 0&&(xe=new fr,E[Z]=xe),xe.getGripSpace()},this.getHand=function(Z){let xe=E[Z];return xe===void 0&&(xe=new fr,E[Z]=xe),xe.getHandSpace()};function j(Z){let xe=M.indexOf(Z.inputSource);if(xe===-1)return;let we=E[xe];we!==void 0&&(we.update(Z.inputSource,Z.frame,c||a),we.dispatchEvent({type:Z.type,data:Z.inputSource}))}function G(){i.removeEventListener("select",j),i.removeEventListener("selectstart",j),i.removeEventListener("selectend",j),i.removeEventListener("squeeze",j),i.removeEventListener("squeezestart",j),i.removeEventListener("squeezeend",j),i.removeEventListener("end",G),i.removeEventListener("inputsourceschange",J);for(let Z=0;Z<E.length;Z++){let xe=M[Z];xe!==null&&(M[Z]=null,E[Z].disconnect(xe))}z=null,W=null,g.reset();for(let Z in m)delete m[Z];if(e.setRenderTarget(w),f=null,d=null,u=null,i=null,T=null,et.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(x.width,x.height,!1),L!==null){let Z=L.camera;Z.fov=L.fov,Z.zoom=L.zoom,Z.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,n.isPresenting===!0&&Ie("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&Ie("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(w=e.getRenderTarget(),i.addEventListener("select",j),i.addEventListener("selectstart",j),i.addEventListener("selectend",j),i.addEventListener("squeeze",j),i.addEventListener("squeezestart",j),i.addEventListener("squeezeend",j),i.addEventListener("end",G),i.addEventListener("inputsourceschange",J),_.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let we=null,Ne=null,ve=null;_.depth&&(ve=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,we=_.stencil?xi:hi,Ne=_.stencil?ks:Qn);let qe={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(qe),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),T=new Tt(d.textureWidth,d.textureHeight,{format:Bn,type:Sn,depthTexture:new Fi(d.textureWidth,d.textureHeight,Ne,void 0,void 0,void 0,void 0,void 0,void 0,we),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let we={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,t,we),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),T=new Tt(f.framebufferWidth,f.framebufferHeight,{format:Bn,type:Sn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),et.setContext(i),et.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function J(Z){for(let xe=0;xe<Z.removed.length;xe++){let we=Z.removed[xe],Ne=M.indexOf(we);Ne>=0&&(M[Ne]=null,E[Ne].disconnect(we))}for(let xe=0;xe<Z.added.length;xe++){let we=Z.added[xe],Ne=M.indexOf(we);if(Ne===-1){for(let qe=0;qe<E.length;qe++)if(qe>=M.length){M.push(we),Ne=qe;break}else if(M[qe]===null){M[qe]=we,Ne=qe;break}if(Ne===-1)break}let ve=E[Ne];ve&&ve.connect(we)}}function q(Z,xe){xe===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(xe.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let xe=Z.near,we=Z.far;g.texture!==null&&(g.depthNear>0&&(xe=g.depthNear),g.depthFar>0&&(we=g.depthFar)),N.near=U.near=C.near=xe,N.far=U.far=C.far=we,(z!==N.near||W!==N.far)&&(i.updateRenderState({depthNear:N.near,depthFar:N.far}),z=N.near,W=N.far),N.layers.mask=Z.layers.mask|6,C.layers.mask=N.layers.mask&-5,U.layers.mask=N.layers.mask&-3;let Ne=Z.parent,ve=N.cameras;q(N,Ne);for(let qe=0;qe<ve.length;qe++)q(ve[qe],Ne);N.projectionMatrix.copy(C.projectionMatrix),N.projectionMatrixInverse.copy(C.projectionMatrixInverse),L===null&&Z.isPerspectiveCamera&&(L={camera:Z,fov:Z.fov,zoom:Z.zoom}),Q(Z,N,Ne)};function Q(Z,xe,we){we===null?Z.matrix.copy(xe.matrixWorld):(Z.matrix.copy(we.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(xe.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(xe.projectionMatrix),Z.projectionMatrixInverse.copy(xe.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=As*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function(Z){return m[Z]};let ye=null;function be(Z,xe){if(h=xe.getViewerPose(c||a),p=xe,h!==null){let we=h.views;f!==null&&(e.setRenderTargetFramebuffer(T,f.framebuffer),e.setRenderTarget(T));let Ne=!1;we.length!==N.cameras.length&&(N.cameras.length=0,Ne=!0);for(let ke=0;ke<we.length;ke++){let ft=we[ke],Et=null;if(f!==null)Et=f.getViewport(ft);else{let Qt=u.getViewSubImage(d,ft);Et=Qt.viewport,ke===0&&(e.setRenderTargetTextures(T,Qt.colorTexture,Qt.depthStencilTexture),e.setRenderTarget(T))}let nt=k[ke];nt===void 0&&(nt=new qt,nt.layers.enable(ke),nt.viewport=new Xe,k[ke]=nt),nt.matrix.fromArray(ft.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(ft.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(Et.x,Et.y,Et.width,Et.height),ke===0&&(N.matrix.copy(nt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Ne===!0&&N.cameras.push(nt)}let ve=i.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let ke=u.getDepthInformation(we[0]);ke&&ke.isValid&&ke.texture&&g.init(ke,i.renderState)}if(ve&&ve.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let ke=0;ke<we.length;ke++){let ft=we[ke].camera;if(ft){let Et=m[ft];Et||(Et=new Sa,m[ft]=Et);let nt=u.getCameraImage(ft);Et.sourceTexture=nt}}}}for(let we=0;we<E.length;we++){let Ne=M[we],ve=E[we];Ne!==null&&ve!==void 0&&ve.update(Ne,xe,c||a)}ye&&ye(Z,xe),xe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:xe}),p=null}let et=new $p;et.setAnimationLoop(be),this.setAnimationLoop=function(Z){ye=Z},this.dispose=function(){}}},uM=new Ge,om=new He;om.set(-1,0,0,0,1,0,0,0,1);function dM(r,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,pu(r)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,_,w,T){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(g,m):m.isMeshLambertMaterial?(s(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(g,m),u(g,m)):m.isMeshPhongMaterial?(s(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,T)):m.isMeshMatcapMaterial?(s(g,m),p(g,m)):m.isMeshDepthMaterial?s(g,m):m.isMeshDistanceMaterial?(s(g,m),v(g,m)):m.isMeshNormalMaterial?s(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,_,w):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===nn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===nn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let _=e.get(m),w=_.envMap,T=_.envMapRotation;w&&(g.envMap.value=w,g.envMapRotation.value.setFromMatrix4(uM.makeRotationFromEuler(T)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(om),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,_,w){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=w*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,_){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===nn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){let _=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function fM(r,e,t,n){let i={},s={};function a(_,w){let T=w.program;n.uniformBlockBinding(_,T,i[_.id])}function o(_,w){let T=i[_.id];T===void 0&&(p(_),T=l(_),i[_.id]=T,_.addEventListener("dispose",g));let E=w.program;n.updateUBOMapping(_,E);let M=e.render.frame;s[_.id]!==M&&(c(_),s[_.id]=M)}function l(_){let w=r.createBuffer(),T=_.__size,E=_.usage;return r.bindBuffer(r.UNIFORM_BUFFER,w),r.bufferData(r.UNIFORM_BUFFER,T,E),r.bindBuffer(r.UNIFORM_BUFFER,null),w}function c(_){let w=i[_.id],T=_.uniforms,E=_.__cache;r.bindBuffer(r.UNIFORM_BUFFER,w);for(let M=0,x=T.length;M<x;M++){let b=T[M];if(Array.isArray(b))for(let L=0,C=b.length;L<C;L++)h(b[L],M,L,E);else h(b,M,0,E)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function h(_,w,T,E){if(d(_,w,T,E)===!0){let M=_.__offset,x=_.value;if(Array.isArray(x)){let b=0;for(let L=0;L<x.length;L++){let C=x[L],U=v(C,!0);u(C,_.__data,b),b+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,_.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,M,_.__data)}}function u(_,w,T){typeof _=="number"||typeof _=="boolean"?w[T]=_:_.isMatrix3?(w[T]=_.elements[0],w[T+1]=_.elements[1],w[T+2]=_.elements[2],w[T+3]=0,w[T+4]=_.elements[3],w[T+5]=_.elements[4],w[T+6]=_.elements[5],w[T+7]=0,w[T+8]=_.elements[6],w[T+9]=_.elements[7],w[T+10]=_.elements[8],w[T+11]=0):ArrayBuffer.isView(_)?w.set(_.subarray(0,w.length-T),T):_.toArray(w,T)}function d(_,w,T,E){let M=_.value,x=w+"_"+T;if(Array.isArray(M)){E[x]===void 0&&(E[x]=[]);let b=E[x],L=!1;for(let C=0;C<M.length;C++)f(M[C],b,C)===!0&&(L=!0);return L}return f(M,E,x)}function f(_,w,T){if(w[T]===void 0)return typeof _=="number"||typeof _=="boolean"?w[T]=_:ArrayBuffer.isView(_)?w[T]=_.slice():w[T]=_.clone(),!0;{let E=w[T];if(typeof _=="number"||typeof _=="boolean"){if(E!==_)return w[T]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(E.equals(_)===!1)return E.copy(_),!0}}return!1}function p(_){let w=_.uniforms,T=0,E=16;for(let x=0,b=w.length;x<b;x++){let L=Array.isArray(w[x])?w[x]:[w[x]];for(let C=0,U=L.length;C<U;C++){let k=L[C],N=Array.isArray(k.value)?k.value:[k.value],z=Array.isArray(w[x])||Array.isArray(k.value),W=T;for(let G=0,J=N.length;G<J;G++){let q=N[G],Q=v(q,z),ye=T%E,be=ye%Q.boundary,et=ye+be;T+=be,et!==0&&E-et<Q.storage&&(T+=E-et),G===0&&(W=T),T+=Q.storage}let j=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new j((T-W)/Float32Array.BYTES_PER_ELEMENT),k.__offset=W}}let M=T%E;return M>0&&(T+=E-M),_.__size=T,_.__cache={},this}function v(_,w){let T={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(T.boundary=4,T.storage=4):_.isVector2?(T.boundary=8,T.storage=8):_.isVector3||_.isColor?(T.boundary=16,T.storage=12):_.isVector4?(T.boundary=16,T.storage=16):_.isMatrix3?(T.boundary=16,T.storage=48):_.isMatrix4?(T.boundary=16,T.storage=64):_.isTexture?Ie("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(T.boundary=16,T.storage=_.byteLength):Ie("WebGLRenderer: Unsupported uniform value type.",_),w===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function g(_){let w=_.target;w.removeEventListener("dispose",g),r.deleteBuffer(i[w.id]),delete i[w.id],delete s[w.id]}function m(){for(let _ in i)r.deleteBuffer(i[_]);i={},s={}}return{bind:a,update:o,dispose:m}}var pM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),_i=null;function mM(){return _i===null&&(_i=new vr(pM,16,16,cs,Ut),_i.name="DFG_LUT",_i.minFilter=yt,_i.magFilter=yt,_i.wrapS=Un,_i.wrapT=Un,_i.generateMipmaps=!1,_i.needsUpdate=!0),_i}var vc=class{constructor(e={}){let{canvas:t=Sp(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Sn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let v=f,g=new Set([Ul,Nl,Dl]),m=new Set([Sn,Qn,Ir,ks,Pl,Il]),_=new Uint32Array(4),w=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,M=null,x=[],b=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ln,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,U=!1,k=null,N=null,z=null,W=null;this._outputColorSpace=bt;let j=0,G=0,J=null,q=-1,Q=null,ye=new Xe,be=new Xe,et=null,Z=new fe(0),xe=0,we=t.width,Ne=t.height,ve=1,qe=null,kt=null,ke=new Xe(0,0,we,Ne),ft=new Xe(0,0,we,Ne),Et=!1,nt=new as,Qt=new ll,Lt=!1,Pn=!1,At=new Ge,Gn=new P,en=new Xe,bn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},In=!1;function Ln(){return J===null?ve:1}let F=n;function Dn(S,D){return t.getContext(S,D)}let Rt,Ct,le,Gt,Oe,Ve,A,y,O,ee,$,re,ce,Y,K,oe,Te,I,X,te,se,de,pe;try{let S={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ye,!1),t.addEventListener("webglcontextrestored",Pe,!1),t.addEventListener("webglcontextcreationerror",me,!1),F===null){let D="webgl2";if(F=Dn(D,S),F===null)throw Dn(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Be()}catch(S){throw t.removeEventListener("webglcontextlost",Ye,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",me,!1),Ue("WebGLRenderer: "+S.message),S}function Be(){Rt=new E_(F),Rt.init(),se=new lM(F,Rt),Ct=new m_(F,Rt,e,se),le=new aM(F,Rt),Ct.reversedDepthBuffer&&d&&le.buffers.depth.setReversed(!0),N=F.createFramebuffer(),z=F.createFramebuffer(),W=F.createFramebuffer(),Gt=new C_(F),Oe=new Xy,Ve=new oM(F,Rt,le,Oe,Ct,se,Gt),A=new w_(C),y=new R0(F),de=new f_(F,y),O=new A_(F,y,Gt,de),ee=new I_(F,O,y,de,Gt),I=new P_(F,Ct,Ve),K=new g_(Oe),$=new qy(C,A,Rt,Ct,de,K),re=new dM(C,Oe),ce=new Ky,Y=new eM(Rt),Te=new d_(C,A,le,ee,p,l),oe=new rM(C,ee,Ct),pe=new fM(F,Gt,Ct,le),X=new p_(F,Rt,Gt),te=new R_(F,Rt,Gt),Gt.programs=$.programs,C.capabilities=Ct,C.extensions=Rt,C.properties=Oe,C.renderLists=ce,C.shadowMap=oe,C.state=le,C.info=Gt}v!==Sn&&(L=new D_(v,t.width,t.height,o,i,s));let ne=new Du(C,F);this.xr=ne,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let S=Rt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Rt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(S){S===void 0||S===ve||(ve=S,this.setSize(we,Ne,!1))},this.getSize=function(S){return S.set(we,Ne)},this.setSize=function(S,D,V=!0){if(ne.isPresenting){Ie("WebGLRenderer: Can't change size while VR device is presenting.");return}we=S,Ne=D,t.width=Math.floor(S*ve),t.height=Math.floor(D*ve),V===!0&&(t.style.width=S+"px",t.style.height=D+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,S,D)},this.getDrawingBufferSize=function(S){return S.set(we*ve,Ne*ve).floor()},this.setDrawingBufferSize=function(S,D,V){we=S,Ne=D,ve=V,t.width=Math.floor(S*V),t.height=Math.floor(D*V),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,S,D)},this.setEffects=function(S){if(v===Sn){Ue("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let D=0;D<S.length;D++)if(S[D].isOutputPass===!0){Ie("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(ye)},this.getViewport=function(S){return S.copy(ke)},this.setViewport=function(S,D,V,B){S.isVector4?ke.set(S.x,S.y,S.z,S.w):ke.set(S,D,V,B),le.viewport(ye.copy(ke).multiplyScalar(Ln()).round())},this.getScissor=function(S){return S.copy(ft)},this.setScissor=function(S,D,V,B){S.isVector4?ft.set(S.x,S.y,S.z,S.w):ft.set(S,D,V,B),le.scissor(be.copy(ft).multiplyScalar(Ln()).round())},this.getScissorTest=function(){return Et},this.setScissorTest=function(S){le.setScissorTest(Et=S)},this.setOpaqueSort=function(S){qe=S},this.setTransparentSort=function(S){kt=S},this.getClearColor=function(S){return S.copy(Te.getClearColor())},this.setClearColor=function(){Te.setClearColor(...arguments)},this.getClearAlpha=function(){return Te.getClearAlpha()},this.setClearAlpha=function(){Te.setClearAlpha(...arguments)},this.clear=function(S=!0,D=!0,V=!0){let B=0;if(S){let H=!1;if(J!==null){let he=J.texture.format;H=g.has(he)}if(H){let he=J.texture.type,Ee=m.has(he),ue=Te.getClearColor(),_e=Te.getClearAlpha(),Le=ue.r,ze=ue.g,it=ue.b;Ee?(_[0]=Le,_[1]=ze,_[2]=it,_[3]=_e,F.clearBufferuiv(F.COLOR,0,_)):(w[0]=Le,w[1]=ze,w[2]=it,w[3]=_e,F.clearBufferiv(F.COLOR,0,w))}else B|=F.COLOR_BUFFER_BIT}D&&(B|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(B|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&F.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),k=S},this.dispose=function(){t.removeEventListener("webglcontextlost",Ye,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",me,!1),L!==null&&L.dispose(),Te.dispose(),ce.dispose(),Y.dispose(),Ve.dispose(),Oe.dispose(),A.dispose(),ee.dispose(),O.dispose(),de.dispose(),pe.dispose(),$.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",Od),ne.removeEventListener("sessionend",Bd),xs.stop()};function Ye(S){S.preventDefault(),fa("WebGLRenderer: Context Lost."),U=!0}function Pe(){fa("WebGLRenderer: Context Restored."),U=!1;let S=Gt.autoReset,D=oe.enabled,V=oe.autoUpdate,B=oe.needsUpdate,H=oe.type;Be(),Gt.autoReset=S,oe.enabled=D,oe.autoUpdate=V,oe.needsUpdate=B,oe.type=H}function me(S){Ue("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Ze(S){let D=S.target;D.removeEventListener("dispose",Ze),Ot(D)}function Ot(S){Wn(S),Oe.remove(S)}function Wn(S){let D=Oe.get(S).programs;D!==void 0&&(D.forEach(function(V){$.releaseProgram(V)}),(S.isShaderMaterial||S.isNodeMaterial)&&$.releaseShaderCache(S))}this.renderBufferDirect=function(S,D,V,B,H,he){D===null&&(D=bn);let Ee=H.isMesh&&H.matrixWorld.determinantAffine()<0,ue=hg(S,D,V,B,H);le.setMaterial(B,Ee);let _e=V.index,Le=1;if(B.wireframe===!0){if(_e=O.getWireframeAttribute(V),_e===void 0)return;Le=2}let ze=V.drawRange,it=V.attributes.position,Ce=ze.start*Le,Qe=(ze.start+ze.count)*Le;he!==null&&(Ce=Math.max(Ce,he.start*Le),Qe=Math.min(Qe,(he.start+he.count)*Le)),_e!==null?(Ce=Math.max(Ce,0),Qe=Math.min(Qe,_e.count)):it!=null&&(Ce=Math.max(Ce,0),Qe=Math.min(Qe,it.count));let Dt=Qe-Ce;if(Dt<0||Dt===1/0)return;de.setup(H,B,ue,V,_e);let vt,pt=X;if(_e!==null&&(vt=y.get(_e),pt=te,pt.setIndex(vt)),H.isMesh)B.wireframe===!0?(le.setLineWidth(B.wireframeLinewidth*Ln()),pt.setMode(F.LINES)):pt.setMode(F.TRIANGLES);else if(H.isLine){let sn=B.linewidth;sn===void 0&&(sn=1),le.setLineWidth(sn*Ln()),H.isLineSegments?pt.setMode(F.LINES):H.isLineLoop?pt.setMode(F.LINE_LOOP):pt.setMode(F.LINE_STRIP)}else H.isPoints?pt.setMode(F.POINTS):H.isSprite&&pt.setMode(F.TRIANGLES);if(H.isBatchedMesh)if(Rt.get("WEBGL_multi_draw"))pt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let sn=H._multiDrawStarts,Ae=H._multiDrawCounts,dn=H._multiDrawCount,ht=_e?y.get(_e).bytesPerElement:1,vs=Oe.get(B).currentProgram.getUniforms();for(let rn=0;rn<dn;rn++)vs.setValue(F,"_gl_DrawID",rn),pt.render(sn[rn]/ht,Ae[rn])}else if(H.isInstancedMesh)pt.renderInstances(Ce,Dt,H.count);else if(V.isInstancedBufferGeometry){let sn=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Ae=Math.min(V.instanceCount,sn);pt.renderInstances(Ce,Dt,Ae)}else pt.render(Ce,Dt)};function kd(S,D,V,B){k!==null&&S.isNodeMaterial&&k.setObject(B,S),Lt===!0&&K.setState(S,V,!1),S.transparent===!0&&S.side===xt&&S.forceSinglePass===!1?(S.side=nn,S.needsUpdate=!0,Kr(S,D,B),S.side=On,S.needsUpdate=!0,Kr(S,D,B),S.side=xt):Kr(S,D,B)}this.compile=function(S,D,V=null){V===null&&(V=S),k!==null&&k.renderStart(S,D,V),M=Y.get(V),M.init(D),b.push(M),V.traverseVisible(function(H){H.isLight&&H.layers.test(D.layers)&&(M.pushLight(H),H.castShadow&&M.pushShadow(H))}),S!==V&&S.traverseVisible(function(H){H.isLight&&H.layers.test(D.layers)&&(M.pushLight(H),H.castShadow&&M.pushShadow(H))}),M.setupLights(),k!==null&&k.updateLights(M.state.lightsArray),Pn=this.localClippingEnabled,Lt=K.init(this.clippingPlanes,Pn),Lt===!0&&K.setGlobalState(this.clippingPlanes,D),k!==null&&oe.render(M.state.shadowsArray,V,D);let B=new Set;return S.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let he=H.material;if(he)if(Array.isArray(he))for(let Ee=0;Ee<he.length;Ee++){let ue=he[Ee];kd(ue,V,D,H),B.add(ue)}else kd(he,V,D,H),B.add(he)}),M=b.pop(),k!==null&&k.renderEnd(),B},this.compileAsync=function(S,D,V=null){let B=this.compile(S,D,V);return new Promise(H=>{function he(){if(B.forEach(function(Ee){let _e=Oe.get(Ee).currentProgram;(_e===void 0||_e.isReady())&&B.delete(Ee)}),B.size===0){H(S);return}setTimeout(he,10)}Rt.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let eh=null;function lg(S){eh&&eh(S)}function Od(){xs.stop()}function Bd(){xs.start()}let xs=new $p;xs.setAnimationLoop(lg),typeof self<"u"&&xs.setContext(self),this.setAnimationLoop=function(S){eh=S,ne.setAnimationLoop(S),S===null?xs.stop():xs.start()},ne.addEventListener("sessionstart",Od),ne.addEventListener("sessionend",Bd),this.render=function(S,D){if(D!==void 0&&D.isCamera!==!0){Ue("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;k!==null&&k.renderStart(S,D);let V=ne.enabled===!0&&ne.isPresenting===!0,B=L!==null&&(J===null||V)&&L.begin(C,J);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(D),D=ne.getCamera()),S.isScene===!0&&S.onBeforeRender(C,S,D,J),M=Y.get(S,b.length),M.init(D),M.state.textureUnits=Ve.getTextureUnits(),b.push(M),At.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?Qt.setFromArrayCamera(D):nt.setFromProjectionMatrix(At,Fn,D.reversedDepth),Pn=this.localClippingEnabled,Lt=K.init(this.clippingPlanes,Pn),E=ce.get(S,x.length),E.init(),x.push(E),this.info.render.frame++,ne.enabled===!0&&ne.isPresenting===!0){let Ee=C.xr.getDepthSensingMesh();Ee!==null&&th(Ee,D,-1/0,C.sortObjects)}th(S,D,0,C.sortObjects),E.finish(),k!==null&&k.updateLights(M.state.lightsArray),C.sortObjects===!0&&E.sort(qe,kt),In=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,In&&Te.addToRenderList(E,S),this.info.autoReset===!0&&this.info.reset(),Lt===!0&&K.beginShadows();let H=M.state.shadowsArray;if(oe.render(H,S,D),Lt===!0&&K.endShadows(),(B&&L.hasRenderPass())===!1){let Ee=E.opaque,ue=E.transmissive;if(M.setupLights(),D.isArrayCamera){let _e=D.cameras;if(ue.length>0)for(let Le=0,ze=_e.length;Le<ze;Le++){let it=_e[Le];Hd(Ee,ue,S,it)}In&&Te.render(S);for(let Le=0,ze=_e.length;Le<ze;Le++){let it=_e[Le];zd(E,S,it,it.viewport)}}else ue.length>0&&Hd(Ee,ue,S,D),In&&Te.render(S),zd(E,S,D)}J!==null&&G===0&&(Ve.updateMultisampleRenderTarget(J),Ve.updateRenderTargetMipmap(J)),B&&L.end(C),S.isScene===!0&&S.onAfterRender(C,S,D),de.resetDefaultState(),q=-1,Q=null,b.pop(),b.length>0?(M=b[b.length-1],Ve.setTextureUnits(M.state.textureUnits),Lt===!0&&K.setGlobalState(C.clippingPlanes,M.state.camera)):M=null,x.pop(),x.length>0?E=x[x.length-1]:E=null,k!==null&&k.renderEnd()};function th(S,D,V,B){if(S.visible===!1)return;if(S.layers.test(D.layers)){if(S.isGroup)V=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(D);else if(S.isLight)M.pushLight(S),S.castShadow&&M.pushShadow(S);else if(S.isSprite){let Ee=D.isArrayCamera?Qt:nt;if(!S.frustumCulled||S.intersectsFrustum(Ee)){B&&en.setFromMatrixPosition(S.matrixWorld).applyMatrix4(At);let ue=ee.update(S),_e=S.material;_e.visible&&E.push(S,ue,_e,V,en.z,null,D)}}else if(S.isMesh||S.isLine||S.isPoints){let Ee=D.isArrayCamera?Qt:nt;if(!S.frustumCulled||S.intersectsFrustum(Ee)){let ue=ee.update(S),_e=S.material;if(B&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),en.copy(S.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),en.copy(ue.boundingSphere.center)),en.applyMatrix4(S.matrixWorld).applyMatrix4(At)),Array.isArray(_e)){let Le=ue.groups;for(let ze=0,it=Le.length;ze<it;ze++){let Ce=Le[ze],Qe=_e[Ce.materialIndex];Qe&&Qe.visible&&E.push(S,ue,Qe,V,en.z,Ce,D)}}else _e.visible&&E.push(S,ue,_e,V,en.z,null,D)}}}let he=S.children;for(let Ee=0,ue=he.length;Ee<ue;Ee++)th(he[Ee],D,V,B)}function zd(S,D,V,B){let{opaque:H,transmissive:he,transparent:Ee}=S;M.setupLightsView(V),Lt===!0&&K.setGlobalState(C.clippingPlanes,V),B&&le.viewport(ye.copy(B)),H.length>0&&mo(H,D,V),he.length>0&&mo(he,D,V),Ee.length>0&&mo(Ee,D,V),le.buffers.depth.setTest(!0),le.buffers.depth.setMask(!0),le.buffers.color.setMask(!0),le.setPolygonOffset(!1)}function Hd(S,D,V,B){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[B.id]===void 0){let Ce=Rt.has("EXT_color_buffer_half_float")||Rt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[B.id]=new Tt(1,1,{generateMipmaps:!0,type:Ce?Ut:Sn,minFilter:gi,samples:Math.max(4,Ct.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ke.workingColorSpace})}let he=M.state.transmissionRenderTarget[B.id],Ee=B.viewport||ye;he.setSize(Ee.z*C.transmissionResolutionScale,Ee.w*C.transmissionResolutionScale);let ue=C.getRenderTarget(),_e=C.getActiveCubeFace(),Le=C.getActiveMipmapLevel();C.setRenderTarget(he),C.getClearColor(Z),xe=C.getClearAlpha(),xe<1&&C.setClearColor(16777215,.5),C.clear(),In&&Te.render(V);let ze=C.toneMapping;C.toneMapping=ln;let it=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),M.setupLightsView(B),Lt===!0&&K.setGlobalState(C.clippingPlanes,B),mo(S,V,B),Ve.updateMultisampleRenderTarget(he),Ve.updateRenderTargetMipmap(he),Rt.has("WEBGL_multisampled_render_to_texture")===!1){let Ce=!1;for(let Qe=0,Dt=D.length;Qe<Dt;Qe++){let vt=D[Qe],{object:pt,geometry:sn,material:Ae,group:dn}=vt;if(Ae.side===xt&&pt.layers.test(B.layers)){let ht=Ae.side;Ae.side=nn,Ae.needsUpdate=!0,Vd(pt,V,B,sn,Ae,dn),Ae.side=ht,Ae.needsUpdate=!0,Ce=!0}}Ce===!0&&(Ve.updateMultisampleRenderTarget(he),Ve.updateRenderTargetMipmap(he))}C.setRenderTarget(ue,_e,Le),C.setClearColor(Z,xe),it!==void 0&&(B.viewport=it),C.toneMapping=ze}function mo(S,D,V){let B=D.isScene===!0?D.overrideMaterial:null;for(let H=0,he=S.length;H<he;H++){let Ee=S[H],{object:ue,geometry:_e,group:Le}=Ee,ze=Ee.material;ze.allowOverride===!0&&B!==null&&(ze=B),ue.layers.test(V.layers)&&Vd(ue,D,V,_e,ze,Le)}}function Vd(S,D,V,B,H,he){k!==null&&H.isNodeMaterial&&k.setObject(S,H),S.onBeforeRender(C,D,V,B,H,he),S.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),H.onBeforeRender(C,D,V,B,S,he),H.transparent===!0&&H.side===xt&&H.forceSinglePass===!1?(H.side=nn,H.needsUpdate=!0,C.renderBufferDirect(V,D,B,H,S,he),H.side=On,H.needsUpdate=!0,C.renderBufferDirect(V,D,B,H,S,he),H.side=xt):C.renderBufferDirect(V,D,B,H,S,he),S.onAfterRender(C,D,V,B,H,he)}function Gd(S){let D=0;for(let V of S)V.texture!==null&&D++;return D}function Kr(S,D,V){D.isScene!==!0&&(D=bn);let B=Oe.get(S),H=M.state.lights,he=M.state.shadowsArray,Ee=H.state.version,ue=$.getParameters(S,H.state,he,D,V,M.state.lightProbeGridArray),_e=$.getProgramCacheKey(ue),Le=B.programs;B.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?D.environment:null,B.fog=D.fog;let ze=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;B.envMap=A.get(S.envMap||B.environment,ze),B.envMapRotation=B.environment!==null&&S.envMap===null?D.environmentRotation:S.envMapRotation,Le===void 0&&(S.addEventListener("dispose",Ze),Le=new Map,B.programs=Le,B.programVariants=new Map);let it=Le.get(_e);if(it!==void 0){if(B.currentProgram===it&&B.lightsStateVersion===Ee)return qd(S,ue),it}else ue.uniforms=$.getUniforms(S),k!==null&&S.isNodeMaterial&&k.build(S,V,ue),S.onBeforeCompile(ue,C),it=$.acquireProgram(ue,_e),Le.set(_e,it),B.uniforms=ue.uniforms;let Ce=B.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ce.clippingPlanes=K.uniform),qd(S,ue),B.needsLights=dg(S),B.lightsStateVersion=Ee,B.needsLights&&(Ce.ambientLightColor.value=H.state.ambient,Ce.sunLights.value=H.state.sun,Ce.sunLightShadows.value=H.state.sunShadow,Ce.directionalLights.value=H.state.directional,Ce.directionalLightShadows.value=H.state.directionalShadow,Ce.spotLights.value=H.state.spot,Ce.spotLightShadows.value=H.state.spotShadow,Ce.rectAreaLights.value=H.state.rectArea,Ce.ltc_1.value=H.state.rectAreaLTC1,Ce.ltc_2.value=H.state.rectAreaLTC2,Ce.pointLights.value=H.state.point,Ce.pointLightShadows.value=H.state.pointShadow,Ce.hemisphereLights.value=H.state.hemi,Ce.sunShadowMatrix.value=H.state.sunShadowMatrix,Ce.sunShadowCascade.value=H.state.sunShadowCascade,Ce.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ce.spotLightMatrix.value=H.state.spotLightMatrix,Ce.spotLightMap.value=H.state.spotLightMap,Ce.pointShadowMatrix.value=H.state.pointShadowMatrix),B.numLightProbeGrids=Gd(M.state.lightProbeGridArray),B.currentProgram=it,B.uniformsList=null,it}function cg(S,D,V,B,H){let he=Oe.get(S),Ee=he.currentProgram.id+","+B+","+H,ue=he.programVariants.get(Ee);return ue===void 0?(ue=Kr(S,D,V),he.programVariants.set(Ee,ue)):(he.currentProgram=ue,he.uniformsList=null,he.outputColorSpace=B,he.toneMapping=H),ue}function Wd(S){if(S.uniformsList===null){let D=S.currentProgram.getUniforms();S.uniformsList=Nr.seqWithValue(D.seq,S.uniforms)}return S.uniformsList}function qd(S,D){let V=Oe.get(S);V.outputColorSpace=D.outputColorSpace,V.batching=D.batching,V.batchingColor=D.batchingColor,V.instancing=D.instancing,V.instancingColor=D.instancingColor,V.instancingMorph=D.instancingMorph,V.skinning=D.skinning,V.morphTargets=D.morphTargets,V.morphNormals=D.morphNormals,V.morphColors=D.morphColors,V.morphTargetsCount=D.morphTargetsCount,V.numClippingPlanes=D.numClippingPlanes,V.numIntersection=D.numClipIntersection,V.vertexAlphas=D.vertexAlphas,V.vertexTangents=D.vertexTangents,V.toneMapping=D.toneMapping}function hg(S,D,V,B,H){D.isScene!==!0&&(D=bn),Ve.resetTextureUnits();let he=D.fog,Ee=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?D.environment:null,ue=J===null?C.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Ke.workingColorSpace,_e=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,Le=A.get(B.envMap||Ee,_e),ze=B.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,it=!!V.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Ce=!!V.morphAttributes.position,Qe=!!V.morphAttributes.normal,Dt=!!V.morphAttributes.color,vt=ln;B.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(vt=C.toneMapping);let pt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,sn=pt!==void 0?pt.length:0,Ae=Oe.get(B),dn=M.state.lights;if(Lt===!0&&(Pn===!0||S!==Q)){let St=S===Q&&B.id===q;K.setState(B,S,St)}let ht=!1,vs=!1;B.version===Ae.__version?Ae.needsLights&&Ae.lightsStateVersion!==dn.state.version||H.isBatchedMesh&&Ae.batching===!1||!H.isBatchedMesh&&Ae.batching===!0||H.isBatchedMesh&&Ae.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Ae.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Ae.instancing===!1||!H.isInstancedMesh&&Ae.instancing===!0||H.isSkinnedMesh&&Ae.skinning===!1||!H.isSkinnedMesh&&Ae.skinning===!0||H.isInstancedMesh&&Ae.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ae.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ae.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ae.instancingMorph===!1&&H.morphTexture!==null||Ae.envMap!==Le||B.fog===!0&&Ae.fog!==he||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==K.numPlanes||Ae.numIntersection!==K.numIntersection)||Ae.vertexAlphas!==ze||Ae.vertexTangents!==it||Ae.morphTargets!==Ce||Ae.morphNormals!==Qe||Ae.morphColors!==Dt||Ae.morphTargetsCount!==sn||Ae.numLightProbeGrids!==Gd(M.state.lightProbeGridArray)?ht=!0:(Ae.outputColorSpace!==ue||Ae.toneMapping!==vt)&&(vs=!0):(ht=!0,Ae.__version=B.version);let rn=Ae.currentProgram;(ht===!0||vs===!0)&&(rn=vs===!0?cg(B,D,H,ue,vt):Kr(B,D,H),k&&B.isNodeMaterial&&k.onUpdateProgram(B,rn,Ae));let go=!1,ji=!1,_s=!1,lt=rn.getUniforms(),$t=Ae.uniforms;if(le.useProgram(rn.program)&&(go=!0,ji=!0,_s=!0),B.id!==q&&(q=B.id,ji=!0),go||Q!==S){le.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),lt.setValue(F,"projectionMatrix",S.projectionMatrix),lt.setValue(F,"viewMatrix",S.matrixWorldInverse);let Wt=lt.map.cameraPosition;Wt!==void 0&&Wt.setValue(F,Gn.setFromMatrixPosition(S.matrixWorld)),Ct.logarithmicDepthBuffer&&lt.setValue(F,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&lt.setValue(F,"isOrthographic",S.isOrthographicCamera===!0),Q!==S&&(Q=S,ji=!0,_s=!0)}if(Ae.needsLights&&(dn.state.sunShadowMap.length>0&&lt.setValue(F,"sunShadowMap",dn.state.sunShadowMap,Ve),dn.state.directionalShadowMap.length>0&&lt.setValue(F,"directionalShadowMap",dn.state.directionalShadowMap,Ve),dn.state.spotShadowMap.length>0&&lt.setValue(F,"spotShadowMap",dn.state.spotShadowMap,Ve),dn.state.pointShadowMap.length>0&&lt.setValue(F,"pointShadowMap",dn.state.pointShadowMap,Ve)),H.isSkinnedMesh){lt.setOptional(F,H,"bindMatrix"),lt.setOptional(F,H,"bindMatrixInverse");let St=H.skeleton;St&&(St.boneTexture===null&&St.computeBoneTexture(),lt.setValue(F,"boneTexture",St.boneTexture,Ve))}H.isBatchedMesh&&(lt.setOptional(F,H,"batchingTexture"),lt.setValue(F,"batchingTexture",H._matricesTexture,Ve),lt.setOptional(F,H,"batchingIdTexture"),lt.setValue(F,"batchingIdTexture",H._indirectTexture,Ve),lt.setOptional(F,H,"batchingColorTexture"),H._colorsTexture!==null&&lt.setValue(F,"batchingColorTexture",H._colorsTexture,Ve));let qn=V.morphAttributes;if((qn.position!==void 0||qn.normal!==void 0||qn.color!==void 0)&&I.update(H,V,rn),(ji||Ae.receiveShadow!==H.receiveShadow)&&(Ae.receiveShadow=H.receiveShadow,lt.setValue(F,"receiveShadow",H.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&D.environment!==null&&($t.envMapIntensity.value=D.environmentIntensity),$t.dfgLUT!==void 0&&($t.dfgLUT.value=mM()),ji){if(lt.setValue(F,"toneMappingExposure",C.toneMappingExposure),Ae.needsLights&&ug($t,_s),he&&B.fog===!0&&re.refreshFogUniforms($t,he),re.refreshMaterialUniforms($t,B,ve,Ne,M.state.transmissionRenderTarget[S.id]),Ae.needsLights&&Ae.numLightProbeGrids>0){let St=T,Wt=0;for(let ri of M.state.lightProbeGridArray)ri.texture!==null&&(St.textures[Wt]=ri.texture,St.min[Wt]=ri.boundingBox.min,St.max[Wt]=ri.boundingBox.max,St.resolution[Wt]=ri.resolution,St.intensity[Wt]=ri.intensity,Wt++);for(let ri in St)St[ri].length=Wt;$t.probesSH.value=St.textures,$t.probesMin.value=St.min,$t.probesMax.value=St.max,$t.probesResolution.value=St.resolution,$t.probesIntensity.value=St.intensity}Nr.upload(F,Wd(Ae),$t,Ve)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(Nr.upload(F,Wd(Ae),$t,Ve),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&lt.setValue(F,"center",H.center),lt.setValue(F,"modelViewMatrix",H.modelViewMatrix),lt.setValue(F,"normalMatrix",H.normalMatrix),lt.setValue(F,"modelMatrix",H.matrixWorld),B.uniformsGroups!==void 0){let St=B.uniformsGroups;for(let Wt=0,ri=St.length;Wt<ri;Wt++){let Yd=St[Wt];pe.update(Yd,rn),pe.bind(Yd,rn)}}return rn}function ug(S,D){S.ambientLightColor.needsUpdate=D,S.sunLights.needsUpdate=D,S.sunLightShadows.needsUpdate=D,S.directionalLights.needsUpdate=D,S.directionalLightShadows.needsUpdate=D,S.pointLights.needsUpdate=D,S.pointLightShadows.needsUpdate=D,S.spotLights.needsUpdate=D,S.spotLightShadows.needsUpdate=D,S.rectAreaLights.needsUpdate=D,S.hemisphereLights.needsUpdate=D}function dg(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(S,D,V){let B=Oe.get(S);B.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),Oe.get(S.texture).__webglTexture=D,Oe.get(S.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:V,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,D){let V=Oe.get(S);V.__webglFramebuffer=D,V.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(S,D=0,V=0){J=S,j=D,G=V;let B=null,H=!1,he=!1;if(S){let ue=Oe.get(S);if(ue.__useDefaultFramebuffer!==void 0){le.bindFramebuffer(F.FRAMEBUFFER,ue.__webglFramebuffer),ye.copy(S.viewport),be.copy(S.scissor),et=S.scissorTest,le.viewport(ye),le.scissor(be),le.setScissorTest(et),q=-1;return}else if(ue.__webglFramebuffer===void 0)Ve.setupRenderTarget(S);else if(ue.__hasExternalTextures)Ve.rebindTextures(S,Oe.get(S.texture).__webglTexture,Oe.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let ze=S.depthTexture;if(ue.__boundDepthTexture!==ze){if(ze!==null&&Oe.has(ze)&&(S.width!==ze.image.width||S.height!==ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(S)}}let _e=S.texture;(_e.isData3DTexture||_e.isDataArrayTexture||_e.isCompressedArrayTexture)&&(he=!0);let Le=Oe.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Le[D])?B=Le[D][V]:B=Le[D],H=!0):S.samples>0&&Ve.useMultisampledRTT(S)===!1?B=Oe.get(S).__webglMultisampledFramebuffer:Array.isArray(Le)?B=Le[V]:B=Le,ye.copy(S.viewport),be.copy(S.scissor),et=S.scissorTest}else ye.copy(ke).multiplyScalar(ve).round(),be.copy(ft).multiplyScalar(ve).round(),et=Et;if(V!==0&&(B=N),le.bindFramebuffer(F.FRAMEBUFFER,B)&&le.drawBuffers(S,B),le.viewport(ye),le.scissor(be),le.setScissorTest(et),H){let ue=Oe.get(S.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+D,ue.__webglTexture,V)}else if(he){let ue=D;for(let _e=0;_e<S.textures.length;_e++){let Le=Oe.get(S.textures[_e]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+_e,Le.__webglTexture,V,ue)}}else if(S!==null&&V!==0){let ue=Oe.get(S.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ue.__webglTexture,V)}q=-1};function Xd(S){let D=Oe.get(S);return(D.__readFormat!==S.format||D.__readType!==S.type)&&(D.__readFormat=S.format,D.__readType=S.type,D.__formatReadable=Ct.textureFormatReadable(S.format),D.__typeReadable=Ct.textureTypeReadable(S.type)),D}this.readRenderTargetPixels=function(S,D,V,B,H,he,Ee,ue=0){if(!(S&&S.isWebGLRenderTarget)){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=Oe.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ee!==void 0&&(_e=_e[Ee]),Array.isArray(_e)&&(_e=_e[0]),_e){let Le=le.getBoundFramebuffer(F.READ_FRAMEBUFFER);le.bindFramebuffer(F.READ_FRAMEBUFFER,_e);try{let ze=S.textures[ue],it=ze.format,Ce=ze.type;S.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ue);let Qe=Xd(ze);if(Qe.__formatReadable===!1){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Qe.__typeReadable===!1){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=S.width-B&&V>=0&&V<=S.height-H&&F.readPixels(D,V,B,H,se.convert(it),se.convert(Ce),he)}finally{le.bindFramebuffer(F.READ_FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(S,D,V,B,H,he,Ee,ue=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=Oe.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ee!==void 0&&(_e=_e[Ee]),Array.isArray(_e)&&(_e=_e[0]),_e)if(D>=0&&D<=S.width-B&&V>=0&&V<=S.height-H){let Le=le.getBoundFramebuffer(F.READ_FRAMEBUFFER);le.bindFramebuffer(F.READ_FRAMEBUFFER,_e);let ze=S.textures[ue],it=ze.format,Ce=ze.type;S.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ue);let Qe=Xd(ze);if(Qe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Qe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Dt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Dt),F.bufferData(F.PIXEL_PACK_BUFFER,he.byteLength,F.STREAM_READ),F.readPixels(D,V,B,H,se.convert(it),se.convert(Ce),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),le.bindFramebuffer(F.READ_FRAMEBUFFER,Le);let vt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Tp(F,vt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Dt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,he),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Dt),F.deleteSync(vt),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,D=null,V=0){let B=Math.pow(2,-V),H=Math.floor(S.image.width*B),he=Math.floor(S.image.height*B),Ee=D!==null?D.x:0,ue=D!==null?D.y:0;Ve.setTexture2D(S,0),le.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,V,0,0,Ee,ue,H,he),le.unbindTexture()},this.copyTextureToTexture=function(S,D,V=null,B=null,H=0,he=0){let Ee,ue,_e,Le,ze,it,Ce,Qe,Dt,vt=S.isCompressedTexture?S.mipmaps[he]:S.image;if(V!==null)Ee=V.max.x-V.min.x,ue=V.max.y-V.min.y,_e=V.isBox3?V.max.z-V.min.z:1,Le=V.min.x,ze=V.min.y,it=V.isBox3?V.min.z:0;else{let lt=Math.pow(2,-H);Ee=Math.floor(S.width*lt),ue=Math.floor(S.height*lt),S.isDataArrayTexture?_e=vt.depth:S.isData3DTexture?_e=Math.floor(vt.depth*lt):_e=1,Le=0,ze=0,it=0}B!==null?(Ce=B.x,Qe=B.y,Dt=B.z):(Ce=0,Qe=0,Dt=0);let pt=se.convert(D.format),sn=se.convert(D.type),Ae;D.isData3DTexture?(Ve.setTexture3D(D,0),Ae=F.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Ve.setTexture2DArray(D,0),Ae=F.TEXTURE_2D_ARRAY):(Ve.setTexture2D(D,0),Ae=F.TEXTURE_2D),le.activeTexture(F.TEXTURE0),le.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,D.flipY),le.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),le.pixelStorei(F.UNPACK_ALIGNMENT,D.unpackAlignment);let dn=le.getParameter(F.UNPACK_ROW_LENGTH),ht=le.getParameter(F.UNPACK_IMAGE_HEIGHT),vs=le.getParameter(F.UNPACK_SKIP_PIXELS),rn=le.getParameter(F.UNPACK_SKIP_ROWS),go=le.getParameter(F.UNPACK_SKIP_IMAGES);le.pixelStorei(F.UNPACK_ROW_LENGTH,vt.width),le.pixelStorei(F.UNPACK_IMAGE_HEIGHT,vt.height),le.pixelStorei(F.UNPACK_SKIP_PIXELS,Le),le.pixelStorei(F.UNPACK_SKIP_ROWS,ze),le.pixelStorei(F.UNPACK_SKIP_IMAGES,it);let ji=S.isDataArrayTexture||S.isData3DTexture,_s=D.isDataArrayTexture||D.isData3DTexture;if(S.isDepthTexture){let lt=Oe.get(S),$t=Oe.get(D),qn=Oe.get(lt.__renderTarget),St=Oe.get($t.__renderTarget);le.bindFramebuffer(F.READ_FRAMEBUFFER,qn.__webglFramebuffer),le.bindFramebuffer(F.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let Wt=0;Wt<_e;Wt++)ji&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Oe.get(S).__webglTexture,H,it+Wt),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Oe.get(D).__webglTexture,he,Dt+Wt)),F.blitFramebuffer(Le,ze,Le+Ee,ze+ue,Ce,Qe,Ce+Ee,Qe+ue,F.DEPTH_BUFFER_BIT,F.NEAREST);le.bindFramebuffer(F.READ_FRAMEBUFFER,null),le.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(H!==0||S.isRenderTargetTexture||Oe.has(S)){let lt=Oe.get(S),$t=Oe.get(D);le.bindFramebuffer(F.READ_FRAMEBUFFER,z),le.bindFramebuffer(F.DRAW_FRAMEBUFFER,W);for(let qn=0;qn<_e;qn++)ji?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,lt.__webglTexture,H,it+qn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,lt.__webglTexture,H),_s?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,$t.__webglTexture,he,Dt+qn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,$t.__webglTexture,he),H!==0?F.blitFramebuffer(Le,ze,Le+Ee,ze+ue,Ce,Qe,Ce+Ee,Qe+ue,F.COLOR_BUFFER_BIT,F.NEAREST):_s?F.copyTexSubImage3D(Ae,he,Ce,Qe,Dt+qn,Le,ze,Ee,ue):F.copyTexSubImage2D(Ae,he,Ce,Qe,Le,ze,Ee,ue);le.bindFramebuffer(F.READ_FRAMEBUFFER,null),le.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else _s?S.isDataTexture||S.isData3DTexture?F.texSubImage3D(Ae,he,Ce,Qe,Dt,Ee,ue,_e,pt,sn,vt.data):D.isCompressedArrayTexture?F.compressedTexSubImage3D(Ae,he,Ce,Qe,Dt,vt.width,vt.height,_e,pt,vt.data):F.texSubImage3D(Ae,he,Ce,Qe,Dt,Ee,ue,_e,pt,sn,vt):S.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,he,Ce,Qe,Ee,ue,pt,sn,vt.data):S.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,he,Ce,Qe,vt.width,vt.height,pt,vt.data):F.texSubImage2D(F.TEXTURE_2D,he,Ce,Qe,Ee,ue,pt,sn,vt);le.pixelStorei(F.UNPACK_ROW_LENGTH,dn),le.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ht),le.pixelStorei(F.UNPACK_SKIP_PIXELS,vs),le.pixelStorei(F.UNPACK_SKIP_ROWS,rn),le.pixelStorei(F.UNPACK_SKIP_IMAGES,go),he===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&F.generateMipmap(Ae),le.unbindTexture()},this.initRenderTarget=function(S){Oe.get(S).__webglFramebuffer===void 0&&Ve.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Ve.setTextureCube(S,0):S.isData3DTexture?Ve.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Ve.setTexture2DArray(S,0):Ve.setTexture2D(S,0),le.unbindTexture()},this.resetState=function(){j=0,G=0,J=null,le.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ke._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ke._getUnpackColorSpace()}};var Or={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Rn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},gM=new xn(-1,1,1,-1,0,1),Nu=class extends ot{constructor(){super(),this.setAttribute("position",new tt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new tt([0,2,0,0,2,0],2))}},xM=new Nu,Cn=class{constructor(e){this._mesh=new Re(xM,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,gM)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Mc=class extends Rn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof ut?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=qi.clone(e.uniforms),this.material=new ut({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Cn(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var io=class extends Rn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let i=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),s.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(i.EQUAL,1,4294967295),s.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),s.buffers.stencil.setLocked(!0)}},Sc=class extends Rn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var bc=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new ie);this._width=n.width,this._height=n.height,t=new Tt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ut}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Mc(Or),this.copyPass.material.blending=Gi,this.timer=new Na}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let i=0,s=this.passes.length;i<s;i++){let a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}io!==void 0&&(a instanceof io?n=!0:a instanceof Sc&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ie);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Tc=class extends Rn{constructor(e,t,n=null,i=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new fe}render(e,t,n){let i=e.autoClear;e.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=i}};var lm={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new fe(0)},defaultOpacity:{value:0}},vertexShader:`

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

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Br=class r extends Rn{constructor(e,t=1,n,i){super(),this.strength=t,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new ie(e.x,e.y):new ie(256,256),this.clearColor=new fe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Tt(s,a,{type:Ut,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new Tt(s,a,{type:Ut,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new Tt(s,a,{type:Ut,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),s=Math.round(s/2),a=Math.round(a/2)}let o=lm;this.highPassUniforms=qi.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ut({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ie(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=qi.clone(Or.uniforms),this.blendMaterial=new ut({uniforms:this.copyUniforms,vertexShader:Or.vertexShader,fragmentShader:Or.fragmentShader,premultipliedAlpha:!0,blending:Jn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new fe,this._oldClearAlpha=1,this._basic=new Ht,this._fsQuad=new Cn(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,i),this.renderTargetsVertical[s].setSize(n,i),this.separableBlurMaterials[s].uniforms.invSize.value=new ie(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=r.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=r.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let i=[],s=[];for(let a=1;a<e;a+=2){let o=t[a],l=a+1<e?t[a+1]:0,c=o+l;i.push((a*o+(a+1)*l)/c),s.push(c)}return new ut({defines:{KERNEL_PAIRS:i.length},uniforms:{colorTexture:{value:null},invSize:{value:new ie(.5,.5)},direction:{value:new ie(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:i},gaussianWeights:{value:s}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new ut({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};Br.BlurDirectionX=new ie(1,0);Br.BlurDirectionY=new ie(0,1);var so={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var wc=class extends Rn{constructor(){super(),this.isOutputPass=!0,this.uniforms=qi.clone(so.uniforms),this.material=new br({name:so.name,uniforms:this.uniforms,vertexShader:so.vertexShader,fragmentShader:so.fragmentShader}),this._fsQuad=new Cn(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Ke.getTransfer(this._outputColorSpace)===ct&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ka?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Oa?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ba?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Fs?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ha?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Va?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===za&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var vM=new Float64Array(1),ET=new Int32Array(vM.buffer);function Uu(r,e){if(e===su)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===Lr||e===Ja){let t=r.getIndex();if(t===null){let s=[],a=r.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)s.push(o);r.setIndex(s),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}let n=t.count-2,i=[];if(e===Lr)for(let s=1;s<=n;s++)i.push(t.getX(0)),i.push(t.getX(s)),i.push(t.getX(s+1));else for(let s=0;s<n;s++)s%2===0?(i.push(t.getX(s)),i.push(t.getX(s+1)),i.push(t.getX(s+2))):(i.push(t.getX(s+2)),i.push(t.getX(s+1)),i.push(t.getX(s)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}function cm(r){let e=new Map,t=new Map,n=r.clone();return hm(r,n,function(i,s){e.set(s,i),t.set(i,s)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let s=i,a=e.get(i),o=a.skeleton.bones;s.skeleton=a.skeleton.clone(),s.bindMatrix.copy(a.bindMatrix),s.skeleton.bones=o.map(function(l){return t.get(l)}),s.bind(s.skeleton,s.bindMatrix)}),n}function hm(r,e,t){t(r,e);for(let n=0;n<r.children.length;n++)hm(r.children[n],e.children[n],t)}var Ec=class extends mi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Vu(t)}),this.register(function(t){return new Gu(t)}),this.register(function(t){return new Wu(t)}),this.register(function(t){return new Qu(t)}),this.register(function(t){return new ed(t)}),this.register(function(t){return new td(t)}),this.register(function(t){return new Xu(t)}),this.register(function(t){return new Yu(t)}),this.register(function(t){return new Ku(t)}),this.register(function(t){return new Zu(t)}),this.register(function(t){return new Hu(t)}),this.register(function(t){return new ju(t)}),this.register(function(t){return new qu(t)}),this.register(function(t){return new Ju(t)}),this.register(function(t){return new $u(t)}),this.register(function(t){return new Bu(t)}),this.register(function(t){return new Ac(t,Je.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Ac(t,Je.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new nd(t)})}load(e,t,n,i){let s=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=Vi.extractUrlBase(e);a=Vi.resolveURL(c,this.path)}else a=Vi.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){i?i(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new Tr(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,a,function(h){t(h),s.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let s,a={},o={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===mm){try{a[Je.KHR_BINARY_GLTF]=new id(e)}catch(u){i&&i(u);return}s=JSON.parse(a[Je.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new hd(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){let u=s.extensionsUsed[h],d=s.extensionsRequired||[];switch(u){case Je.KHR_MATERIALS_UNLIT:a[u]=new zu;break;case Je.KHR_DRACO_MESH_COMPRESSION:a[u]=new sd(s,this.dracoLoader);break;case Je.KHR_TEXTURE_TRANSFORM:a[u]=new rd;break;case Je.KHR_MESH_QUANTIZATION:a[u]=new ad;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}};function _M(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}function It(r,e,t){let n=r.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var Je={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Bu=class{constructor(e){this.parser=e,this.name=Je.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],c,h=new fe(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],pn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Xt(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Ls(h),c.distance=u;break;case"spot":c=new Ia(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Mi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},zu=class{constructor(){this.name=Je.KHR_MATERIALS_UNLIT}getMaterialType(){return Ht}extendParams(e,t,n){let i=[];e.color=new fe(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let a=s.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],pn),e.opacity=a[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",s.baseColorTexture,bt))}return Promise.all(i)}},Hu=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=It(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Vu=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return It(this.parser,e,this.name)!==null?Jt:null}extendMaterialParams(e,t){let n=It(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let s=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ie(s,s)}return Promise.all(i)}},Gu=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return It(this.parser,e,this.name)!==null?Jt:null}extendMaterialParams(e,t){let n=It(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}},Wu=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_DISPERSION}getMaterialType(e){return It(this.parser,e,this.name)!==null?Jt:null}extendMaterialParams(e,t){let n=It(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},qu=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return It(this.parser,e,this.name)!==null?Jt:null}extendMaterialParams(e,t){let n=It(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}},Xu=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_SHEEN}getMaterialType(e){return It(this.parser,e,this.name)!==null?Jt:null}extendMaterialParams(e,t){let n=It(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.sheenColor=new fe(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let s=n.sheenColorFactor;t.sheenColor.setRGB(s[0],s[1],s[2],pn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,bt)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}},Yu=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return It(this.parser,e,this.name)!==null?Jt:null}extendMaterialParams(e,t){let n=It(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}},Ku=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_VOLUME}getMaterialType(e){return It(this.parser,e,this.name)!==null?Jt:null}extendMaterialParams(e,t){let n=It(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let s=n.attenuationColor||[1,1,1];return t.attenuationColor=new fe().setRGB(s[0],s[1],s[2],pn),Promise.all(i)}},Zu=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_IOR}getMaterialType(e){return It(this.parser,e,this.name)!==null?Jt:null}extendMaterialParams(e,t){let n=It(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},ju=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_SPECULAR}getMaterialType(e){return It(this.parser,e,this.name)!==null?Jt:null}extendMaterialParams(e,t){let n=It(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let s=n.specularColorFactor||[1,1,1];return t.specularColor=new fe().setRGB(s[0],s[1],s[2],pn),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,bt)),Promise.all(i)}},$u=class{constructor(e){this.parser=e,this.name=Je.EXT_MATERIALS_BUMP}getMaterialType(e){return It(this.parser,e,this.name)!==null?Jt:null}extendMaterialParams(e,t){let n=It(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}},Ju=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return It(this.parser,e,this.name)!==null?Jt:null}extendMaterialParams(e,t){let n=It(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}},Qu=class{constructor(e){this.parser=e,this.name=Je.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let s=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,a)}},ed=class{constructor(e){this.parser=e,this.name=Je.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},td=class{constructor(e){this.parser=e,this.name=Je.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},Ac=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){let l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}},nd=class{constructor(e){this.name=Je.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==zn.TRIANGLES&&c.mode!==zn.TRIANGLE_STRIP&&c.mode!==zn.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let p of u){let v=new Ge,g=new P,m=new mn,_=new P(1,1,1),w=new xa(p.geometry,p.material,d);for(let E=0;E<d;E++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,E),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,E),l.SCALE&&_.fromBufferAttribute(l.SCALE,E),w.setMatrixAt(E,v.compose(g,m,_));let T=null;for(let E in l)if(E==="_COLOR_0"){let M=l[E];w.instanceColor=new jn(M.array,M.itemSize,M.normalized)}else if(E!=="TRANSLATION"&&E!=="ROTATION"&&E!=="SCALE"){if(T===null){let x=w.geometry;T=new ot,T.name=x.name;for(let b in x.attributes)T.setAttribute(b,x.attributes[b]);for(let b in x.morphAttributes)T.morphAttributes[b]=x.morphAttributes[b];x.index!==null&&T.setIndex(x.index),T.morphTargetsRelative=x.morphTargetsRelative;for(let b of x.groups)T.addGroup(b.start,b.count,b.materialIndex);x.boundingBox!==null&&(T.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(T.boundingSphere=x.boundingSphere.clone()),T.drawRange.start=x.drawRange.start,T.drawRange.count=x.drawRange.count,T.userData=Object.assign({},x.userData),w.geometry=T}let M=l[E];T.setAttribute(E,new jn(M.array,M.itemSize,M.normalized))}Nt.prototype.copy.call(w,p),this.parser.assignFinalMaterial(w),f.push(w)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},mm="glTF",ro=12,um={JSON:1313821514,BIN:5130562},id=class{constructor(e){this.name=Je.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ro),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==mm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-ro,s=new DataView(e,ro),a=0;for(;a<i;){let o=s.getUint32(a,!0);a+=4;let l=s.getUint32(a,!0);if(a+=4,l===um.JSON){let c=new Uint8Array(e,ro+a,o);this.content=n.decode(c)}else if(l===um.BIN){let c=ro+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},sd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Je.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let u=ld[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=ld[h]||h.toLowerCase();if(a[h]!==void 0){let d=n.accessors[e.attributes[h]],f=zr[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(let p in f.attributes){let v=f.attributes[p],g=l[p];g!==void 0&&(v.normalized=g)}u(f)},o,c,pn,d)})})}},rd=class{constructor(){this.name=Je.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},ad=class{constructor(){this.name=Je.KHR_MESH_QUANTIZATION}},Rc=class extends pi{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[s+a];return t}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=i-t,u=(n-t)/h,d=u*u,f=d*u,p=e*c,v=p-c,g=-2*f+3*d,m=f-d,_=1-g,w=m-d+u;for(let T=0;T!==o;T++){let E=a[v+T+o],M=a[v+T+l]*h,x=a[p+T+o],b=a[p+T]*h;s[T]=_*E+w*M+g*x+m*b}return s}},yM=new mn,od=class extends Rc{interpolate_(e,t,n,i){let s=super.interpolate_(e,t,n,i);return yM.fromArray(s).normalize().toArray(s),s}},zn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},zr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},dm={9728:_t,9729:yt,9984:Pr,9985:Rl,9986:qa,9987:gi},fm={33071:Un,33648:or,10497:ci},Fu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ld={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},hs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},MM={CUBICSPLINE:void 0,LINEAR:Es,STEP:ws},ku={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function SM(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new gt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:On})),r.DefaultMaterial}function Bs(r,e,t){for(let n in t.extensions)r[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Mi(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function bM(r,e,t){let n=!1,i=!1,s=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):r.attributes.position;a.push(d)}if(i){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):r.attributes.normal;o.push(d)}if(s){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):r.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return n&&(r.morphAttributes.position=h),i&&(r.morphAttributes.normal=u),s&&(r.morphAttributes.color=d),r.morphTargetsRelative=!0,r})}function TM(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)r.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function wM(r){let e,t=r.extensions&&r.extensions[Je.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Ou(t.attributes):e=r.indices+":"+Ou(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)e+=":"+Ou(r.targets[n]);return e}function Ou(r){let e="",t=Object.keys(r).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+r[t[n]]+";";return e}function cd(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function EM(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var AM=new Ge,hd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new _M,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,i=-1,s=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,s=o.indexOf("Firefox")>-1,a=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&a<98?(this.textureLoader=new Hi(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Da(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Tr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return Bs(s,o,i),Mi(o,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){let a=t[i].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let i=0,s=e.length;i<s;i++){let a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),s=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())s(h,o.children[c])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let s=e(t[i]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Je.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(s,a){n.load(Vi.resolveURL(t.uri,i.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let a=Fu[i.type],o=zr[i.componentType],l=i.normalized===!0,c=new o(i.count*a);return Promise.resolve(new at(c,a,l))}let s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(a){let o=a[0],l=Fu[i.type],c=zr[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0,v,g;if(f&&f!==u){let m=Math.floor(d/f),_="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count,w=t.cache.get(_);w||(v=new c(o,m*f,i.count*f/h),w=new Rs(v,f/h),t.cache.add(_,w)),g=new is(w,l,d%f/h,p)}else o===null?v=new c(i.count*l):v=new c(o,d,i.count*l),g=new at(v,l,p);if(i.sparse!==void 0){let m=Fu.SCALAR,_=zr[i.sparse.indices.componentType],w=i.sparse.indices.byteOffset||0,T=i.sparse.values.byteOffset||0,E=new _(a[1],w,i.sparse.count*m),M=new c(a[2],T,i.sparse.count*l);o!==null&&(g=new at(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let x=0,b=E.length;x<b;x++){let L=E[x];if(g.setX(L,M[x*l]),l>=2&&g.setY(L,M[x*l+1]),l>=3&&g.setZ(L,M[x*l+2]),l>=4&&g.setW(L,M[x*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,a=t.images[s],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,n){let i=this,s=this.json,a=s.textures[e],o=s.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(s.samplers||{})[a.sampler]||{};return h.magFilter=dm[d.magFilter]||yt,h.minFilter=dm[d.minFilter]||gi,h.wrapS=fm[d.wrapS]||ci,h.wrapT=fm[d.wrapT]||ci,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==_t&&h.minFilter!==yt,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let a=i.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)h=n.getDependency("bufferView",a.bufferView).then(function(d){return new Promise(function(f,p){t.parse(d,f,p)})});else{if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(d){c=!0;let f=new Blob([d],{type:a.mimeType});return l=o.createObjectURL(f),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(d){return new Promise(function(f,p){let v=f;t.isImageBitmapLoader===!0&&(v=function(g){let m=new zt(g);m.needsUpdate=!0,f(m)}),t.load(Vi.resolveURL(d,s.path),v,void 0,p)})})}let u=h.then(function(d){return c===!0&&o.revokeObjectURL(l),Mi(d,a),d.userData.mimeType=a.mimeType||EM(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){let s=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),s.extensions[Je.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[Je.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=s.associations.get(a);a=s.extensions[Je.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),s.associations.set(a,l)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new _r,gn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new di,gn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(i||s||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),s&&(l.vertexColors=!0),a&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return gt}loadMaterial(e){let t=this,n=this.json,i=this.extensions,s=n.materials[e],a,o={},l=s.extensions||{},c=[];if(l[Je.KHR_MATERIALS_UNLIT]){let u=i[Je.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,s,t))}else{let u=s.pbrMetallicRoughness||{};if(o.color=new fe(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],pn),o.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,bt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=xt);let h=s.alphaMode||ku.OPAQUE;if(h===ku.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===ku.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==Ht&&(c.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new ie(1,1),s.normalTexture.scale!==void 0)){let u=s.normalTexture.scale;o.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&a!==Ht&&(c.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==Ht){let u=s.emissiveFactor;o.emissive=new fe().setRGB(u[0],u[1],u[2],pn)}return s.emissiveTexture!==void 0&&a!==Ht&&c.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,bt)),Promise.all(c).then(function(){let u=new a(o);return s.name&&(u.name=s.name),Mi(u,s),t.associations.set(u,{materials:e}),s.extensions&&Bs(i,u,s),u})}createUniqueName(e){let t=mt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function s(o){return n[Je.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return pm(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=wM(c),u=i[h];if(u)a.push(u.promise);else{let d;c.extensions&&c.extensions[Je.KHR_DRACO_MESH_COMPRESSION]?d=s(c):d=pm(new ot,c,t),c.mode===zn.TRIANGLE_STRIP?d=d.then(f=>Uu(f,Ja)):c.mode===zn.TRIANGLE_FAN&&(d=d.then(f=>Uu(f,Lr))),i[h]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,s=n.meshes[e],a=s.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?SM(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,p=h.length;f<p;f++){let v=h[f],g=a[f],m,_=c[f];if(g.mode===zn.TRIANGLES||g.mode===zn.TRIANGLE_STRIP||g.mode===zn.TRIANGLE_FAN||g.mode===void 0){let w=s.isSkinnedMesh===!0,T=v.hasAttribute("skinIndex")&&v.hasAttribute("skinWeight");w&&T===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=w&&T?new ma(v,_):new Re(v,_),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(g.mode===zn.LINES)m=new Ni(v,_);else if(g.mode===zn.LINE_STRIP)m=new Cs(v,_);else if(g.mode===zn.LINE_LOOP)m=new va(v,_);else if(g.mode===zn.POINTS)m=new Ui(v,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&TM(m,s),m.name=t.createUniqueName(s.name||"mesh_"+e),Mi(m,s),g.extensions&&Bs(i,m,g),t.assignFinalMaterial(m),u.push(m)}for(let f=0,p=u.length;f<p;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return s.extensions&&Bs(i,u[0],s),u[0];let d=new dt;s.extensions&&Bs(i,d,s),t.associations.set(d,{meshes:e});for(let f=0,p=u.length;f<p;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new qt(Dr.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new xn(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Mi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let s=i.pop(),a=i,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u){o.push(u);let d=new Ge;s!==null&&d.fromArray(s.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new ga(o,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){let f=i.channels[u],p=i.samplers[f.sampler],v=f.target,g=v.node,m=i.parameters!==void 0?i.parameters[p.input]:p.input,_=i.parameters!==void 0?i.parameters[p.output]:p.output;v.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",_)),c.push(p),h.push(v))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],p=u[2],v=u[3],g=u[4],m=[];for(let w=0,T=d.length;w<T;w++){let E=d[w],M=f[w],x=p[w],b=v[w],L=g[w];if(E===void 0)continue;E.updateMatrix&&E.updateMatrix();let C=n._createAnimationTracks(E,M,x,b,L);if(C)for(let U=0;U<C.length;U++)m.push(C[U])}let _=new Ca(s,void 0,m);return Mi(_,i),_})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){let a=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=i.weights.length;l<c;l++)o.morphTargetInfluences[l]=i.weights[l]}),a})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),a=[],o=i.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(a),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,AM)});for(let f=0,p=u.length;f<p;f++)h.add(u[f]);if(h.userData.pivot!==void 0&&u.length>0){let f=h.userData.pivot,p=u[0];h.pivot=new P().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],a=s.name?i.createUniqueName(s.name):"",o=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),s.camera!==void 0&&o.push(i.getDependency("camera",s.camera).then(function(c){return i._getNodeRef(i.cameraCache,s.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(s.isBone===!0?h=new xr:c.length>1?h=new dt:c.length===1?h=c[0]:h=new Nt,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(s.name&&(h.userData.name=s.name,h.name=a),Mi(h,s),s.extensions&&Bs(n,h,s),s.matrix!==void 0){let u=new Ge;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(s.mesh!==void 0&&i.meshCache.refs[s.mesh]>1){let u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,s=new dt;n.name&&(s.name=i.createUniqueName(n.name)),Mi(s,n),n.extensions&&Bs(t,s,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(i.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++){let d=l[h];d.parent!==null?s.add(cm(d)):s.add(d)}let c=h=>{let u=new Map;for(let[d,f]of i.associations)(d instanceof gn||d instanceof zt)&&u.set(d,f);return h.traverse(d=>{let f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=c(s),s})}_createAnimationTracks(e,t,n,i,s){let a=[],o=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}hs[s.path]===hs.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let h;switch(hs[s.path]){case hs.weights:h=Oi;break;case hs.rotation:h=Bi;break;case hs.translation:case hs.scale:h=os;break;default:n.itemSize===1?h=Oi:h=os;break}let u=i.interpolation!==void 0?MM[i.interpolation]:Es,d=this._getArrayFromAccessor(n);for(let f=0,p=l.length;f<p;f++){let v=new h(l[f]+"."+hs[s.path],t.array,d,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),a.push(v)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=cd(t.constructor),i=new Float32Array(t.length);for(let s=0,a=t.length;s<a;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Bi?od:Rc;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function RM(r,e,t){let n=e.attributes,i=new En;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(i.set(new P(l[0],l[1],l[2]),new P(c[0],c[1],c[2])),o.normalized){let h=cd(zr[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let o=new P,l=new P;for(let c=0,h=s.length;c<h;c++){let u=s[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){let v=cd(zr[d.componentType]);l.multiplyScalar(v)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}r.boundingBox=i;let a=new _n;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=a}function pm(r,e,t){let n=e.attributes,i=[];function s(a,o){return t.getDependency("accessor",a).then(function(l){r.setAttribute(o,l)})}for(let a in n){let o=ld[a]||a.toLowerCase();o in r.attributes||i.push(s(n[a],o))}if(e.indices!==void 0&&!r.index){let a=t.getDependency("accessor",e.indices).then(function(o){r.setIndex(o)});i.push(a)}return Ke.workingColorSpace!==pn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ke.workingColorSpace}" not supported.`),Mi(r,e),RM(r,e,t),Promise.all(i).then(function(){return e.targets!==void 0?bM(r,e.targets,t):r})}var CM=new Hi,PM=new Ec,Cc=new Map,gm=4,xm=r=>{gm=r},ao=(r,e)=>(Cc.has(r)||Cc.set(r,e().catch(t=>{throw Cc.delete(r),t})),Cc.get(r)),un=(r,{srgb:e=!0,repeat:t=0}={})=>ao(`${r}|${t}`,async()=>{let n=await CM.loadAsync(r);return n.colorSpace=e?bt:An,n.anisotropy=gm,t&&(n.wrapS=n.wrapT=ci,n.repeat.set(t,t)),n}),IM=r=>ao(`m:${r}`,async()=>(await PM.loadAsync(`/assets/models/${r}.glb`)).scene),Zt=r=>ao(`p:${r}`,async()=>{let e=await IM(r),t=[];return e.updateMatrixWorld(!0),e.traverse(n=>{if(!n.isMesh)return;let i=n.geometry.clone();for(let a of["position","normal"]){let o=i.attributes[a],l=new Float32Array(o.count*3);for(let c=0;c<o.count;c++)l[c*3]=o.getX(c),l[c*3+1]=o.getY(c),l[c*3+2]=o.getZ(c);i.setAttribute(a,new at(l,3))}i.applyMatrix4(n.matrixWorld),i.computeBoundingBox();let s=i.boundingBox.getCenter(new P);i.translate(-s.x,0,-s.z),i.computeBoundingBox(),i.computeBoundingSphere(),i.userData.shared=!0,t.push({name:n.name,geometry:i,material:n.material})}),t}),vm=()=>ao("catalogue",async()=>(await fetch("/assets/creatures/creatures.json")).json());async function Hn(r,e,t={}){let n=`/assets/textures/${r}`,[i,s,a]=await Promise.all([un(`${n}_diffuse.webp`,{repeat:e}),un(`${n}_nor_gl.webp`,{srgb:!1,repeat:e}),un(`${n}_rough.webp`,{srgb:!1,repeat:e})]);return new gt({map:i,normalMap:s,roughnessMap:a,...t})}function ud(r){r.traverse(e=>{if(e.isInstancedMesh&&e.dispose(),!e.userData.shared){e.geometry?.userData.shared||e.geometry?.dispose();for(let t of[].concat(e.material||[]))t.dispose();e.customDepthMaterial?.dispose()}})}var Xi=(r,e=16777215,t=1.5)=>ao(`g:${r}:${e}:${t}`,async()=>{let n=(await Zt(r)).filter(s=>!/tall|mid_[ab]/.test(s.name)),i;return n.map(s=>{i||(i=s.material.clone(),i.normalMap=null,i.roughnessMap=i.metalnessMap=null,i.metalness=0,i.roughness=.75,i.transparent=!1,i.alphaTest=.35,i.depthWrite=!0,i.side=xt,i.color.set(e).multiplyScalar(t),i.onBeforeCompile=l=>{l.fragmentShader=l.fragmentShader.replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal;")},i.customProgramCacheKey=()=>"grass",i.addEventListener("dispose",()=>{}));let a=s.geometry.clone(),o=a.attributes.normal;for(let l=0;l<o.count;l++){let c=o.getX(l)*.35,h=.8,u=o.getZ(l)*.35+.35,d=Math.hypot(c,h,u);o.setXYZ(l,c/d,h/d,u/d)}return a.userData.shared=!0,{name:s.name,geometry:a,material:i}})});var De=Math.PI*2,R=(r=1,e)=>e===void 0?Math.random()*r:r+Math.random()*(e-r),st=r=>r[Math.random()*r.length|0],ae=(r,e,t)=>Math.min(t,Math.max(e,r)),Pc=(r,e,t)=>r+(e-r)*t,_m=(r,e,t)=>{let n=ae((t-r)/(e-r),0,1);return n*n*(3-2*n)},We=(r,e,t,n)=>r+(e-r)*(1-Math.exp(-t*n)),ei=(r,e)=>{let t=(e-r)%De;return t>Math.PI&&(t-=De),t<-Math.PI&&(t+=De),t},Hr=r=>{r=[...r];for(let e=r.length-1;e>0;e--){let t=Math.random()*(e+1)|0;[r[e],r[t]]=[r[t],r[e]]}return r};var LM=[{id:1,count:.3,speed:.42,bold:.06,bpm:50},{id:2,count:.5,speed:.68,bold:.2,bpm:66},{id:3,count:.7,speed:1,bold:.42,bpm:84},{id:4,count:.85,speed:1.4,bold:.7,bpm:108},{id:5,count:1,speed:1.95,bold:1,bpm:132}],Vr=r=>LM[Math.min(5,Math.max(1,r|0))-1];var ym={low:{px:11e5,shadow:1024},high:{px:37e5,shadow:2048},ultra:{px:84e5,shadow:4096}},Ic=class{constructor(e,t){this.canvas=e,this.audio=t,this.renderer=new vc({canvas:e,antialias:!0,powerPreference:"high-performance"});let n=this.renderer;n.shadowMap.enabled=!0,n.shadowMap.type=Ns,n.toneMapping=Fs,xm(Math.min(8,n.capabilities.getMaxAnisotropy())),this.scale=1,this.quality="auto",this.levelN=3,this.time=0,this.running=!1,this.manual=!1,this.onPaw=null,this._slow=0,this._fast=0,this._last=0,this._frame=this._frame.bind(this),addEventListener("resize",()=>this.resize()),e.addEventListener("pointerdown",i=>this._pointer(i,!0)),e.addEventListener("pointermove",i=>{(i.pointerType!=="mouse"||i.buttons)&&this._pointer(i,!1)}),e.addEventListener("webglcontextlost",i=>i.preventDefault()),e.addEventListener("webglcontextrestored",()=>this.resize())}get q(){return this.quality!=="auto"?ym[this.quality]:matchMedia("(pointer: coarse)").matches&&Math.min(screen.width,screen.height)<700?{px:18e5,shadow:1024}:ym.high}async load(e){let t=this._token={},n=new e(this);if(await n.init(),this._token!==t)return n.destroy(),!1;if(this.unload(!0),this._token=t,this.current=n,n.setLevel(Vr(this.levelN)),this.composer=null,n.bloom){let i=new Tt(4,4,{type:Ut,samples:4}),s=this.composer=new bc(this.renderer,i);s.addPass(new Tc(n.scene,n.camera)),this.bloomPass=new Br(new ie(256,256),n.bloom.strength,n.bloom.radius,n.bloom.threshold),s.addPass(this.bloomPass),s.addPass(new wc)}return this.renderer.toneMappingExposure=n.exposure||1,this.scale=1,this.resize(),this.running||(this.running=!0,this._last=performance.now(),this.manual||requestAnimationFrame(this._frame)),!0}unload(e){this._token=null,this.composer?.dispose(),this.bloomPass?.dispose(),this.composer=this.bloomPass=null,this.current?.destroy(),this.current=null,e||(this.running=!1)}setLevel(e){this.levelN=e,this.current?.setLevel(Vr(e))}resize(){let e=this.canvas.clientWidth||innerWidth,t=this.canvas.clientHeight||innerHeight,n=Math.min(devicePixelRatio||1,Math.sqrt(this.q.px/(e*t)))*this.scale;this.renderer.setPixelRatio(n),this.renderer.setSize(e,t,!1),this.composer?.setPixelRatio(n),this.composer?.setSize(e,t),this.w=e,this.h=t,this.current?.resize(e/t)}_frame(e){if(!this.running)return;requestAnimationFrame(this._frame);let t=(e-this._last)/1e3;this._last=e,!(t>.5)&&(this.step(Math.min(t,.05)),this.quality==="auto"&&this._adapt(t))}_adapt(e){this._slow=e>1/38?this._slow+e:Math.max(0,this._slow-e*.5),this._fast=e<1/52?this._fast+e:0,this._slow>1.2&&this.scale>.45?(this.scale*=.85,this._slow=this._fast=0,this.resize()):this._fast>12&&this.scale<1&&(this.scale=Math.min(1,this.scale*1.1),this._fast=0,this.resize())}step(e){let t=this.current;t&&(this.time+=e,t.time+=e,t.update(e,t.time),t.render?t.render(this.renderer,e):this.composer?this.composer.render(e):this.renderer.render(t.scene,t.camera))}_pointer(e,t){let n=this.canvas.getBoundingClientRect();this.paw((e.clientX-n.left)/n.width,(e.clientY-n.top)/n.height,t)}paw(e,t,n=!0){let i=this.current;if(i){if(n)this.onPaw?.(e,t),i.paws++;else if(performance.now()-(this._mv||0)<40)return;this._mv=performance.now(),i.poke(ae(e,0,1)*2-1,1-ae(t,0,1)*2,n)}}},Ft=class{constructor(e){this.stage=e,this.audio=e.audio,this.scene=new ns,this.time=0,this.paws=0,this.lv=Vr(e.levelN),this.camera=new qt(35,1,.1,100),this._ray=new Ds,this._v2=new ie}async init(){}update(){}poke(){}setLevel(e){this.lv=e}resize(e){this.aspect=e,this.camera.isPerspectiveCamera&&(this.camera.aspect=e,this.camera.updateProjectionMatrix()),this.layout?.(e)}destroy(){ud(this.scene),this.scene.environment?.dispose?.(),this.dispose?.()}view(e){let t=2*e*Math.tan(Dr.degToRad(this.camera.fov/2));return{w:t*this.aspect,h:t}}ray(e,t){return this._ray.setFromCamera(this._v2.set(e,t),this.camera),this._ray}onPlane(e,t,n,i=new P){return this.ray(e,t).ray.intersectPlane(n,i)}ndc(e){return this._p=(this._p||new P).copy(e).project(this.camera)}pan(e){return ae(this.ndc(e).x,-1,1)}ambient(e,t,n=1){let i=new ns;i.add(new Re(new $n(10,24,16),new ut({side:nn,uniforms:{a:{value:new fe(e)},b:{value:new fe(t)}},vertexShader:"varying vec3 d; void main(){ d=normalize(position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"uniform vec3 a,b; varying vec3 d; void main(){ float k=smoothstep(-.35,.5,d.y); float win=smoothstep(.75,.95,dot(normalize(d),normalize(vec3(-.4,.7,.6))))*3.; gl_FragColor=vec4(mix(b,a,k)*(1.+win),1.); }"})));let s=new Ur(this.stage.renderer),a=this.stage.renderer.toneMapping;this.stage.renderer.toneMapping=ln,this.scene.environment=s.fromScene(i,.02).texture,this.stage.renderer.toneMapping=a,this.scene.environmentIntensity=n,s.dispose(),ud(i)}sun(e,t,n,i=6){let s=new Xt(e,t);s.position.set(...n),s.castShadow=!0;let a=s.shadow.camera;return a.left=a.bottom=-i,a.right=a.top=i,a.near=.5,a.far=40,s.shadow.mapSize.setScalar(this.stage.q.shadow),s.shadow.bias=-6e-4,s.shadow.normalBias=.02,s.shadow.radius=4,this.scene.add(s,s.target),s}};var dd=(r,e)=>{let t=document.createElement("canvas");t.width=t.height=r,e(t.getContext("2d"),r);let n=new Ps(t);return n.colorSpace=bt,n},fd=r=>{let e;return()=>e??=r()},pd=fd(()=>dd(128,(r,e)=>{let t=r.createRadialGradient(e/2,e/2,0,e/2,e/2,e/2);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.18,"rgba(255,255,255,.62)"),t.addColorStop(.45,"rgba(255,255,255,.16)"),t.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=t,r.fillRect(0,0,e,e)})),Mm=fd(()=>dd(128,(r,e)=>{let t=e/2,n=r.createRadialGradient(t,t,e*.28,t,t,e*.47);n.addColorStop(0,"rgba(180,225,255,.03)"),n.addColorStop(.75,"rgba(200,235,255,.28)"),n.addColorStop(.93,"rgba(235,250,255,.95)"),n.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=n,r.beginPath(),r.arc(t,t,e*.47,0,7),r.fill(),n=r.createRadialGradient(e*.35,e*.32,0,e*.35,e*.32,e*.13),n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=n,r.fillRect(0,0,e,e),r.strokeStyle="rgba(255,255,255,.55)",r.lineWidth=3,r.beginPath(),r.arc(t,t,e*.36,.5,1.3),r.stroke()})),Sm=fd(()=>dd(64,(r,e)=>{let t=r.createRadialGradient(e/2,e/2,0,e/2,e/2,e/2);t.addColorStop(0,"rgba(0,0,0,.75)"),t.addColorStop(.5,"rgba(0,0,0,.35)"),t.addColorStop(1,"rgba(0,0,0,0)"),r.fillStyle=t,r.fillRect(0,0,e,e)})),Yi=class{constructor(e,t,n){this.items=[];for(let i=0;i<t;i++){let s=n(i);s.visible=!1,s.userData.p={life:0},e.add(s),this.items.push(s)}this.i=0}spawn(e,t,n,i={}){let s=this.items[this.i++%this.items.length];return s.visible=!0,s.position.copy(e),s.userData.p={v:t,life:n,max:n,...i},s}update(e,t){for(let n of this.items){let i=n.userData.p;if(!(i.life<=0)){if(i.life-=e,i.life<=0){n.visible=!1;continue}n.position.addScaledVector(i.v,e),t(n,i,e)}}}};function Si(r,e,t,n,i){let s=new Float32Array(r*3),a=new Float32Array(r);for(let h=0;h<r;h++){for(let u=0;u<3;u++)s[h*3+u]=(Math.random()-.5)*e[u];a[h]=Math.random()}let o=new ot;o.setAttribute("position",new at(s,3)),o.setAttribute("aS",new at(a,1));let l={t:{value:0},m:{value:pd()},c:{value:new fe(n)},o:{value:i},sz:{value:t},b:{value:new P(...e)}},c=new Ui(o,new ut({uniforms:l,transparent:!0,depthWrite:!1,blending:Jn,vertexShader:`uniform float t,sz; uniform vec3 b; attribute float aS; varying float vA;
      void main(){ vec3 p=position; p+=vec3(sin(t*.13+aS*40.),t*(.02+.05*aS),cos(t*.11+aS*70.))*vec3(.6,1.,.6);
      p=mod(p+b*.5,b)-b*.5; vA=.35+.65*sin(t*(.4+aS)+aS*50.)*.5+.3; vec4 mv=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*mv; gl_PointSize=sz*(.4+aS)*300./-mv.z*projectionMatrix[1][1]*.35; }`,fragmentShader:"uniform sampler2D m; uniform vec3 c; uniform float o; varying float vA; void main(){ gl_FragColor=vec4(c,texture2D(m,gl_PointCoord).a*o*vA); }"}));return c.frustumCulled=!1,c.tick=h=>{l.t.value=h},c}function Gr(r,e,t,n=1){let i=new Re(new Mt(1,1),new Ht({map:r,toneMapped:!1,fog:!1,depthWrite:!1}));return i.material.color.setScalar(n),i.renderOrder=-10,i.fit=(s,a=1.08)=>{let o=1.7777777777777777,l=s.w/s.h,c=(l>o?s.w/o:s.h)*a;i.scale.set(c*o,c,1)},i.place=(s,a=.15)=>{i.position.set(Math.sin(s*.07)*a,Math.cos(s*.05)*a*.4,0).add(e.position),i.position.z=e.position.z-t},i}var md=new Map;function DM(r,e,t,n,i){let s=`${r}|${t}|${n}`;if(md.has(s))return md.get(s);let{cols:a,rows:o}=e,l=Uint8Array.from(atob(e.depth),b=>b.charCodeAt(0)),c=i?e.w/e.h:1,h=i?1:e.h/e.w,u=(b,L)=>b<0||L<0||b>=o||L>=a?0:Math.max(0,l[b*a+L]-1)/254,d=e.thick*t*c,f=a*o,p=n?2:1,v=new Float32Array(f*3*p),g=new Float32Array(f*3*p),m=new Float32Array(f*2*p),_=new Float32Array(f*p),w=[],T=c/(a-1),E=h/(o-1),M=new P;for(let b=0;b<p;b++){let L=b?-1:1;for(let C=0;C<o;C++)for(let U=0;U<a;U++){let k=b*f+C*a+U,N=u(C,U);v.set([(U/(a-1)-.5)*c,(.5-C/(o-1))*h,L*N*d],k*3),m.set([U/(a-1),1-C/(o-1)],k*2),_[k]=N,M.set(-(u(C,U+1)-u(C,U-1))*d/(2*T),(u(C+1,U)-u(C-1,U))*d/(2*E),1).normalize(),g.set([M.x,M.y,M.z*L],k*3)}for(let C=0;C<o-1;C++)for(let U=0;U<a-1;U++){let k=C*a+U;if(!(l[k]|l[k+1]|l[k+a]|l[k+a+1]))continue;let N=[k,k+a,k+1,k+1,k+a,k+a+1].map(z=>z+b*f);b&&N.reverse(),w.push(...N)}}let x=new ot;return x.setAttribute("position",new at(v,3)),x.setAttribute("normal",new at(g,3)),x.setAttribute("uv",new at(m,2)),x.setAttribute("aThick",new at(_,1)),x.setIndex(w),x.computeBoundingSphere(),x.boundingSphere.radius*=1.5,md.set(s,x),x}var NM={fish:{decl:"uniform float uPhase,uAmp,uTurn;",body:`
      float s = .5 - p.x;
      float env = .04 + s*s*.95;
      float w = uAmp*env*sin(s*5.2 - uPhase) + uTurn*(s-.35)*abs(s-.35)*1.3;
      float dw = -(uAmp*(1.9*s*sin(s*5.2-uPhase) + env*5.2*cos(s*5.2-uPhase)) + uTurn*2.6*abs(s-.35));
      float fin = smoothstep(.42,.02,aThick)*smoothstep(.05,.2,abs(p.y)+s*.12);
      p.z += w + fin*.016*sin(uPhase*1.6 + p.x*16. + p.y*11.);
      float ca = 1./sqrt(1.+dw*dw), sa = dw*ca;
      nrm = vec3(ca*nrm.x - sa*nrm.z, nrm.y, sa*nrm.x + ca*nrm.z);`},koi:{decl:"uniform float uPhase,uAmp,uTurn;",body:`
      float s = .5 - p.x, env = .03 + s*s*.95;
      float fin = smoothstep(.10,.17,abs(p.y))*smoothstep(.55,.35,s);
      p.x -= fin*(.5+.5*sin(uPhase*.45))*(abs(p.y)-.10)*.7;
      float w = uAmp*env*sin(s*5.2 - uPhase) + uTurn*(s-.35)*abs(s-.35)*1.5;
      float dw = -(uAmp*(1.9*s*sin(s*5.2-uPhase) + env*5.2*cos(s*5.2-uPhase)) + uTurn*3.*abs(s-.35));
      p.x -= dw*p.y; p.y += w; p.z += smoothstep(.3,.0,aThick)*.02*sin(uPhase*1.3+p.x*14.);`},bird:{decl:`uniform vec3 uHead; uniform vec2 uNeck,uNeckDir,uTailP; uniform float uTail,uBreath,uLegY,uTuck,uFluff,uFootX;
      vec3 rotAx(vec3 v, vec3 a, float t){ float c=cos(t),s=sin(t); return v*c + cross(a,v)*s + a*dot(a,v)*(1.-c); }`,body:`
      float chest = smoothstep(.15,.9,aThick);
      p.z *= 1. + chest*(uBreath*.05 + uFluff*.22);
      p.y += chest*uBreath*.004*sign(p.y-uLegY);
      if (p.y < uLegY) { float k = uLegY - p.y, m = uTuck*smoothstep(.24,.15,abs(p.x-uFootX))*smoothstep(.5,.2,aThick); p.y = uLegY - k*mix(1.,.18,m); p.x -= k*m*.9; }
      float hw = smoothstep(-.07,.10,dot(p.xy-uNeck,uNeckDir));
      vec3 piv = vec3(uNeck,0.);
      vec3 ax = normalize(vec3(uNeckDir*.55 + vec2(0.,.6),0.));
      vec3 q = p - piv;
      q = rotAx(q, vec3(0.,0.,1.), uHead.y*hw); q = rotAx(q, ax, uHead.x*hw); q = rotAx(q, vec3(1.,0.,0.), uHead.z*hw);
      p = piv + q;
      nrm = rotAx(rotAx(nrm, vec3(0.,0.,1.), uHead.y*hw), ax, uHead.x*hw);
      float tw = smoothstep(.0,.16,uTailP.x - p.x)*step(uLegY-.04,p.y+.12);
      vec3 tp = vec3(uTailP,0.);
      p = tp + rotAx(p-tp, vec3(0.,0.,1.), uTail*tw);`},butterfly:{decl:"uniform float uFlap,uLag;",body:`
      float ax = max(0., abs(p.x) - .022);
      float a = uFlap + uLag*ax*1.6 - uLag*(p.y)*.35;
      float sx = sign(p.x);
      p.x = sx*(min(abs(p.x),.022) + ax*cos(a));
      p.z += ax*sin(a) + (ax<=0. ? 0.03*(1.-pow(abs(position.x)/.022,2.)) : 0.);
      nrm = vec3(-sx*sin(a), 0., cos(a));`},crawler:{decl:"uniform float uPhase,uAmp,uTurn,uSpine;",body:`
      float leg = smoothstep(.30,.04,aThick);
      float sd = sign(p.x);
      float tri = sin(p.y*17.)>0. ? 0. : 3.14159;
      float ph = uPhase + tri + (sd>0.?0.:3.14159);
      p.y += leg*uAmp*sin(ph)*.065*smoothstep(.04,.2,abs(p.x));
      p.z += leg*uAmp*max(0.,cos(ph))*.03;
      float s = .5 - p.y;
      p.x += uSpine*uAmp*sin(s*7. - uPhase*.5)*(.02 + s*s*.13) + uTurn*(s-.3)*abs(s-.3)*.9;`},prop:{decl:"uniform float uTime,uSway,uSeed;",body:`
      float h = p.y+.5; h = h*h*uSway;
      p.x += h*(sin(uTime*.9+uSeed) + .5*sin(uTime*2.1+uSeed*3.+p.y*5.));
      p.z += h*.6*cos(uTime*.7+uSeed*2.);`}};function bm(r,e,t,n){let i=NM[e];return r.onBeforeCompile=s=>{Object.assign(s.uniforms,t),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
attribute float aThick;
${i.decl}
void deformBody(inout vec3 p, inout vec3 nrm){${i.body}}`).replace("#include <beginnormal_vertex>",`vec3 bp = position; vec3 bn = normal; deformBody(bp,bn);
vec3 objectNormal = bn;`).replace("#include <begin_vertex>",r.isMeshDepthMaterial||r.isMeshDistanceMaterial?`vec3 bp = position; vec3 bn = vec3(0.,0.,1.); deformBody(bp,bn);
vec3 transformed = bp;`:"vec3 transformed = bp;"),n&&n(s)},r.customProgramCacheKey=()=>`${e}|${n?n.key||"x":""}`,r}function UM(r){let e=t=>{t.fragmentShader=t.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
      { float l = dot(diffuseColor.rgb, vec3(.35,.5,.15));
        vec3 sx = dFdx(vViewPosition), sy = dFdy(vViewPosition);
        vec3 r1 = cross(sy, normal), r2 = cross(normal, sx); float det = dot(sx, r1);
        vec3 gr = sign(det)*(dFdx(l)*r1 + dFdy(l)*r2);
        normal = normalize(abs(det)*normal + gr*length(sx)*${r.toFixed(3)}); }`),e.more?.(t)};return e.key=`r${r}`,e}var gd={alphaToCoverage:!0,blending:Al,blendSrc:Fa,blendDst:Ua,blendSrcAlpha:Ua,blendDstAlpha:Fa},FM={koi:1,fish:.62,bird:1.15,butterfly:0,crawler:.75,prop:.55},Tm=()=>({uPhase:{value:0},uAmp:{value:.05},uTurn:{value:0}}),kM={koi:Tm,fish:Tm,bird:()=>({uHead:{value:new P},uNeck:{value:new ie},uNeckDir:{value:new ie(1,0)},uTailP:{value:new ie},uTail:{value:0},uBreath:{value:0},uLegY:{value:-1},uTuck:{value:0},uFluff:{value:0},uFootX:{value:0}}),butterfly:()=>({uFlap:{value:.3},uLag:{value:0}}),crawler:()=>({uPhase:{value:0},uAmp:{value:0},uTurn:{value:0},uSpine:{value:0}}),prop:()=>({uTime:{value:0},uSway:{value:0},uSeed:{value:Math.random()*9}})};async function jt(r,e={}){let t=(await vm())[r];if(!t)throw new Error(`unknown creature ${r}`);let n=await un(`/assets/creatures/${r}.webp`),i=t.kind,s=kM[i](),a=i==="koi"||i==="butterfly"||i==="crawler"||e.flat,o=DM(r,t,e.depth??FM[i],!a,i==="crawler"),l=UM(e.relief??.5);l.more=e.fragment,l.key+=e.fragment?.key||"";let c=r==="fly",h=bm(new gt({map:n,roughness:e.roughness??.7,metalness:0,color:e.color??16777215,side:xt,alphaTest:c?.12:.42,transparent:c,...c?{}:gd}),i,s,l);e.glow&&(h.emissive=new fe(16777215),h.emissiveMap=n,h.emissiveIntensity=e.glow);let u=new Re(o,h);return e.shadow&&(u.castShadow=!0,u.customDepthMaterial=bm(new fi({map:n,alphaTest:.4}),i,s)),u.geometry.userData.shared=!0,u.u=s,u.meta=t,u.aspect=t.h/t.w,u.frustumCulled=!1,u}var Am={bluetit:{wing:"bluetit",call:"bluetit",size:1.2,neck:[.74,.37],head:[.87,.2],tail:[.42,.4],leg:.66,foot:[.65,.965],sh:[.62,.34]},bluetit2:{wing:"bluetit",call:"sparrow",size:1.2,neck:[.79,.34],head:[.88,.16],tail:[.42,.57],leg:.7,foot:[.66,.97],sh:[.7,.36]},cardinal:{wing:"cardinal",call:"cardinal",size:1.45,neck:[.76,.46],head:[.87,.28],tail:[.34,.69],leg:.84,foot:[.68,.965],sh:[.6,.48]},goldfinch:{wing:"goldfinch",call:"blackbird",size:1.15,neck:[.75,.32],head:[.87,.15],tail:[.3,.72],leg:.74,foot:[.66,.96],sh:[.64,.38]},robin:{wing:"robin",call:"robin",size:1.15,neck:[.68,.27],head:[.78,.13],tail:[.28,.74],leg:.79,foot:[.47,.97],sh:[.55,.34]},bluejay:{wing:"bluejay",call:"bluejay",size:1.75,neck:[.8,.31],head:[.9,.15],tail:[.4,.55],leg:.66,foot:[.58,.97],sh:[.7,.38]}},Rm=Object.keys(Am),wm;async function Em(r,e){let t=await un(`/assets/creatures/wing_${r}.webp`);wm??=(()=>{let o=new Mt(1,.625,18,6);return o.translate(.5,.155-.3125,0),o.userData.shared=!0,o})();let n={uF:{value:0},uLag:{value:0},uFold:{value:0},uSide:{value:e}},i=new gt({map:t,roughness:.75,side:xt,alphaTest:.4,...gd}),s=o=>{Object.assign(o.uniforms,n),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
uniform float uF,uLag,uFold,uSide;`).replace("#include <beginnormal_vertex>","float wt=position.x; float wa=uF+uLag*wt*wt; vec3 objectNormal=vec3(0.,cos(wa),-uSide*sin(wa));").replace("#include <begin_vertex>",`float wt2=position.x; float wa2=uF+uLag*wt2*wt2; float sp=wt2*(1.-.42*uFold);
        vec3 transformed=vec3(position.y*(1.-.3*uFold)-uFold*wt2*wt2*.42 , sp*sin(wa2) - position.y*position.y*.25, uSide*sp*cos(wa2));`)};i.onBeforeCompile=s,i.customProgramCacheKey=()=>"wing";let a=new Re(wm,i);return a.frustumCulled=!1,a.castShadow=!0,a.customDepthMaterial=new fi({map:t,alphaTest:.4,side:xt}),a.customDepthMaterial.onBeforeCompile=o=>{o.vertexShader=o.vertexShader.replace("#include <beginnormal_vertex>",""),s(o)},a.customDepthMaterial.customProgramCacheKey=()=>"wingd",a.u=n,a}var us=()=>new P,Lc=class r{static async create(e){let t=new r,n=Am[e];t.k=n,t.name=e;let i=t.body=await jt(e,{shadow:!0,relief:.7,roughness:.78}),s=i.aspect,a=([f,p])=>[f-.5,(.5-p)*s],o=i.u,l=a(n.neck),c=a(n.head),h=a(n.tail),u=a(n.foot),d=a(n.sh);return o.uNeck.value.set(...l),o.uNeckDir.value.set(c[0]-l[0],c[1]-l[1]).normalize(),o.uTailP.value.set(...h),o.uLegY.value=(.5-n.leg)*s,o.uFootX.value=u[0],t.root=new dt,t.tilt=new dt,t.root.add(t.tilt),t.tilt.add(i),i.position.set(-u[0],-u[1],0),t.wings=[await Em(n.wing,1),await Em(n.wing,-1)],t.wingRoot=new dt,t.wingRoot.position.set(d[0]-u[0]+.07,d[1]-u[1],0),t.wings.forEach((f,p)=>{f.position.z=(p?-1:1)*.07,t.wingRoot.add(f)}),t.wingRoot.visible=!1,t.tilt.add(t.wingRoot),t.root.scale.setScalar(n.size*R(.94,1.06)),t.centre=us().set(0,-u[1],0),t.state="away",t.root.visible=!1,Object.assign(t,{yaw:0,yawT:0,face:1,head:us(),headT:us(),t:0,next:0,headNext:0,flapPh:R(De),wingOpen:0,tail:0,tailV:0,perch:null,peck:0,fluff:0}),t}fly(e,t,n,i){this.state="fly",this.root.visible=!0,this.perch=n;let s=e.distanceTo(t),a=n?.45+s*.06:.3,o=us().lerpVectors(e,t,.35).add(us().set(R(-.3,.3),a+R(0,.5),R(-.2,.8))),l=us().lerpVectors(e,t,.8).add(us().set(0,n?.55:.2,0));this.curve=new Sr(e.clone(),o,l,t.clone()),this.t=0,this.dur=ae(s/(4.2*i),.35,3.2),this.face=t.x>=e.x?1:-1}settle(e){this.state="idle",this.root.visible=!0,this.root.position.copy(e.pos),this.perch=e,this.next=R(.5,3)}get pos(){return us().copy(this.centre).applyMatrix4(this.root.matrixWorld)}update(e,t,n,i){if(this.state==="away")return;let s=this.body.u,a=this.root,o=this.tilt;if(this.next-=e*n,this.headNext-=e*(.55+n*.5),s.uBreath.value=Math.sin(t*5+this.flapPh),this.state==="fly"){this.t+=e/this.dur;let h=Math.min(1,this.t),u=this.perch?1-Math.pow(1-h,1.55):Math.pow(h,1.25),d=this.curve.getPoint(u),f=this.curve.getPoint(Math.min(1,u+.02));a.position.copy(d);let p=f.sub(d),v=this.perch?_m(.7,.97,h):0,g=Math.atan2(p.y,Math.hypot(p.x,p.z)+1e-4);if(this.yawT=Math.atan2(-p.z,Math.abs(p.x)+.02)*.7*this.face,p.lengthSq()<1e-7&&(this.yawT=0),o.rotation.z=We(o.rotation.z,ae(g*.6,-.5,.7)-.18+v*.75,14,e),this.wingOpen=We(this.wingOpen,1,22,e),this.flapPh+=e*De*Pc(9,13,v)*(.8+.2*n),s.uTuck.value=We(s.uTuck.value,v>.35?0:1,14,e),s.uTail.value=We(s.uTail.value,-.25*v,10,e),this.headT.set(0,-o.rotation.z*.5,0),this.t>=1){if(!this.perch){this.state="away",a.visible=!1;return}this.state="idle",this.next=R(.6,2.5),this.tailV=6,i("land",this)}}else if(this.wingOpen=We(this.wingOpen,0,16,e),this.flapPh+=e*60*this.wingOpen,s.uTuck.value=We(s.uTuck.value,0,20,e),this.state==="hop"){this.t+=e/.2;let h=Math.min(1,this.t);a.position.lerpVectors(this.a,this.b,h),a.position.y+=Math.sin(h*Math.PI)*.2,o.rotation.z=Math.sin(h*Math.PI)*.14,h>=1&&(this.state="idle",this.next=R(.25,2.2),this.tailV=3)}else if(this.state==="peck"){this.t+=e*(1.6+n*.9);let h=this.t%1,u=Math.pow(Math.sin(h*Math.PI),3);o.rotation.z=-u*.62,this.headT.set(0,-u*.55,0),this.head.y=this.headT.y,!this._p&&u>.95&&(this._p=!0,i("peck",this)),u<.3&&(this._p=!1),this.t>this.peck&&(this.state="idle",this.next=R(.5,2),this.headT.set(0,0,0))}else o.rotation.z=We(o.rotation.z,Math.sin(t*1.3+this.flapPh)*.015,9,e),this.headNext<=0&&(this.headNext=R(.25,1.9),this.headT.set(R(-.95,.95)*(Math.random()<.7?1:.2),R(-.3,.32),R(-.3,.3)*(Math.random()<.3?1:.2))),this.next<=0&&this.act(n,i);this.tailV+=(-this.tail*260-this.tailV*16)*e,this.tail+=this.tailV*e,this.state!=="fly"&&(s.uTail.value=this.tail),this.fluff=We(this.fluff,0,.9,e),s.uFluff.value=this.fluff,this.head.x=We(this.head.x,this.headT.x,26,e),this.head.y=We(this.head.y,this.headT.y,26,e),this.head.z=We(this.head.z,this.headT.z,22,e),s.uHead.value.copy(this.head);let l=(this.face>0?0:Math.PI)+this.yawT;this.yaw=We(this.yaw,l,13,e),a.rotation.y=this.yaw;let c=this.wingOpen;if(this.wingRoot.visible=c>.04,this.wingRoot.visible){let h=Math.sin(this.flapPh),u=Math.cos(this.flapPh);this.wingRoot.scale.set(Pc(.4,.92,c),1,Pc(.15,.98,c));for(let d of this.wings)d.u.uF.value=.2+h*.95*c,d.u.uLag.value=-u*.75,d.u.uFold.value=Math.max(0,u)*.75+(1-c)*.5}}act(e,t){let n=Math.random();n<.3?(this.state="peck",this.t=0,this.peck=st([1,2,2,3])):n<.62?t("hop",this)||(this.next=.6):n<.76?(this.face*=-1,this.yawT=R(-.4,.25)*this.face,this.next=R(.6,2.4),this.tailV=4):n<.88?(t("call",this),this.headT.set(0,.35,0),this.headNext=1,this.next=R(1.4,3),this.tailV=5):(this.fluff=1,this.tailV=-5,this.next=R(1,2.6),this.yawT=R(-.45,.25)*this.face)}hop(e){this.state="hop",this.t=0,this.a=this.root.position.clone(),this.b=e.pos.clone(),Math.abs(e.pos.x-this.a.x)>.05&&(this.face=e.pos.x>this.a.x?1:-1),this.perch=e,this.yawT=R(-.35,.2)*this.face}};var ti=(r=0,e=0,t=0)=>new P(r,e,t),Dc=class extends Ft{constructor(){super(...arguments);Kd(this,"act",(t,n)=>{let i=this.pan(n.root.position);if(t==="hop"){if(Math.random()<this.lv.bold*.4){let a=this.free(n.root.position).filter(o=>o!==n.perch);if(a.length){let o=st(a);return n.fly(n.root.position,o.pos,o,this.lv.speed),this.audio.sfx("flap",{pan:i}),!0}}let s=this.free(n.root.position,1.15);if(!s.length){let a=this.flock.filter(l=>l!==n&&l.perch).map(l=>l.perch.pos),o=this.perches.filter(l=>l!==n.perch&&l.pos.distanceTo(n.root.position)<1.2&&a.every(c=>c.distanceTo(l.pos)>1));return o.length?(n.hop(st(o)),!0):!1}return n.hop(st(s)),!0}if(t==="call"&&this.audio.call(n.k.call,{pan:i}),t==="land"&&this.audio.sfx("land",{pan:i}),t==="peck"){this.audio.sfx("peck",{pan:i});for(let s=0;s<2;s++)this.seeds.spawn(ti(n.root.position.x+n.face*.55,n.root.position.y+.12,n.root.position.z+.1),ti(R(-.8,.8),R(.8,1.8),R(0,.7)),1.6)}return!0})}async init(){let{scene:t}=this;this.exposure=1.05,this.camera.fov=28,this.camera.position.set(0,.35,10.5);let[n,i,s,a,o]=await Promise.all([un(`/assets/backdrops/${st(["garden","garden","garden2"])}.webp`),Zt("dead_tree_trunk"),Zt("fern_02"),Zt("dry_branches_medium_01"),Xi("grass_medium_01")]);this.bg=Gr(n,this.camera,26,1.18),t.add(this.bg),this.ambient(12572904,5597242,.75),this.sun(16773330,3.4,[-5,8,7],7);let l=new Xt(16774084,1.6);l.position.set(6,5,-6),t.add(l),this.set=new dt,t.add(this.set);let c=(_,w=!0)=>{let T=new Re(_.geometry,_.material.clone());return T.castShadow=w,T.receiveShadow=!0,T},h=this.log=c(i[0]);h.scale.set(3.9,3.3,3.3),h.position.set(0,-1.75,0),h.rotation.set(.25,.06,.02),this.set.add(h);let u=this.twig=new dt,d=c(a[2]);d.rotation.y=Math.PI/2,u.add(d),u.scale.setScalar(5.2),this.set.add(u),this.plants=[];for(let _=0;_<40;_++){let w=_%3===0,T=c(w?st(s):st(o),_%2===0),E=-8+_/39*16+R(-.4,.4),M=_%2;T.position.set(E,M?-2.75:-3.15,M?R(1,1.7):R(-1.6,-.9)),T.rotation.set(0,R(De),0),T.scale.setScalar((w?R(2.6,3.6):R(4,6.5))*(M?.95:1.35)),T.userData.sw=R(De),this.set.add(T),this.plants.push(T)}let f=await Promise.all(["daisy","daisy","cornflower2","coneflower"].map(_=>jt(_,{relief:.4})));f.forEach((_,w)=>{_.position.set([-3.3,2.9,3.7,-4.3][w],-2.45+R(-.15,.2),1.3),_.scale.setScalar(R(.42,.55)),_.rotation.set(-.3,R(-.4,.4),0),_.u.uSway.value=.05,this.set.add(_)}),this.flowers=f,this.motes=Si(140,[12,7,6],.05,16773824,.55),this.motes.position.set(0,.5,1),t.add(this.motes);let p=await un("/assets/creatures/feather.webp"),v=new Mt(.1,.36);this.plumes=new Yi(t,14,()=>new Re(v,new gt({map:p,alphaTest:.3,side:xt,color:16050904})));let g=new $n(.035,8,6);g.scale(1,.55,.6);let m=new gt({color:13081170,roughness:.7});this.seeds=new Yi(t,40,()=>{let _=new Re(g,m);return _.castShadow=!0,_}),this.flock=await Promise.all(Hr(Rm).map(_=>Lc.create(_)));for(let _ of this.flock)t.add(_.root);this.arrive=.4}layout(){let t=this.camera.aspect<1?13.5:10.5;this.camera.position.z=t;let n=this.view(t),i=ae(n.w/9,.62,1.6);this.set.scale.setScalar(1),this.log.scale.x=3.9*i,this.half=n.w/2,this.twig.position.set(Math.min(n.w/2,5)-.55*5.2*.62,1.75,-.8),this.twig.rotation.z=-.12,this.bg.fit(this.view(26),1.3),this.set.updateMatrixWorld(!0);let s=new Ds,a=[];this.perches=[];let o=(d,f,p,v)=>{for(let g of f)s.set(ti(g,v,p),ti(0,-1,0)),a.length=0,s.intersectObject(d,!0,a),a[0]&&this.perches.push({pos:a[0].point.clone().add(ti(0,-.02,0)),root:d})},l=this.half-.55,c=Math.max(3,Math.round(l*1.5)),h=Array.from({length:c},(d,f)=>-l+2*l*f/(c-1));o(this.log,h,.12,4),o(this.log,h.map(d=>d+.4),.5,4);let u=[];for(let d=-l;d<l;d+=.12)for(let f of[-.95,-.85,-.75,-.65])if(s.set(ti(d,5,f),ti(0,-1,0)),a.length=0,s.intersectObject(this.twig,!0,a),a[0]){u.push(a[0].point.clone());break}for(let d=3;d<u.length;d+=7)this.perches.push({pos:u[d].add(ti(0,-.02,0)),root:this.twig,high:!0})}setLevel(t){super.setLevel(t)}free(t,n=99){let i=this.flock.filter(s=>s.perch).map(s=>s.perch.pos);return this.perches.filter(s=>i.every(a=>Math.abs(a.x-s.pos.x)>.95||Math.abs(a.y-s.pos.y)>1.6)&&(!t||s.pos.distanceTo(t)<n&&s.pos.distanceTo(t)>.05))}edge(){return ti((Math.random()<.5?-1:1)*(this.half+1.6),R(-.2,2.8),R(-1.5,1.5))}update(t,n){let i=this.lv;this.bg.place(n,.12),this.camera.position.x=Math.sin(n*.11)*.22,this.camera.position.y=.35+Math.sin(n*.083)*.07,this.camera.lookAt(0,.1,0),this.motes.tick(n);for(let o of this.plants)o.rotation.z=Math.sin(n*1.1+o.userData.sw)*.035,o.rotation.x=Math.sin(n*.8+o.userData.sw*2)*.025;for(let o of this.flowers)o.u.uTime.value=n;let s=ae(Math.round(i.count*6*ae(this.half/3.6,.5,1)),1,6),a=this.flock.filter(o=>o.state!=="away");if(this.arrive-=t,a.length<s&&this.arrive<=0){let o=this.free(),l=st(this.flock.filter(c=>c.state==="away"));if(o.length&&l){let c=st(o);l.fly(this.edge(),c.pos,c,i.speed),this.audio.sfx("flap",{pan:0})}this.arrive=this.time<5?.35:R(.8,4)/i.speed}a.length>1&&Math.random()<t*(.012+.09*i.bold*i.speed)&&this.leave(st(a.filter(o=>o.state==="idle")));for(let o of this.flock)o.update(t,n,i.speed,this.act);this.seeds.update(t,(o,l)=>{l.v.y-=9*t,o.rotation.x+=t*9}),this.plumes.update(t,(o,l)=>{l.v.x=Math.sin(l.life*3+l.k)*.5,l.v.y=-.55-Math.abs(Math.cos(l.life*3+l.k))*.35,o.rotation.set(Math.sin(l.life*3)*.6,l.life,Math.sin(l.life*3+l.k)*.9+1.2)})}leave(t){t&&(t.fly(t.root.position.clone(),this.edge(),null,this.lv.speed*1.35),this.audio.sfx("flap",{pan:this.pan(t.root.position)}))}poke(t,n,i){let s=null,a=1e9;for(let o of this.flock){if(o.state==="away")continue;let l=this.ndc(o.pos),c=Math.hypot((l.x-t)*this.aspect,l.y-n);c<a&&(a=c,s=o)}if(!(!s||s.state==="fly"))if(a<.36&&i){let o=s.pos;for(let c=0;c<3;c++)this.plumes.spawn(o.clone().add(ti(R(-.2,.2),R(-.1,.2),.3)),ti(),R(3,5),{k:R(De)}).scale.setScalar(R(.5,1));this.audio.call(s.k.call,{pan:t,rate:1.12});let l=this.free(s.root.position).filter(c=>c.pos.distanceTo(s.root.position)>2);if(l.length&&Math.random()<.6){let c=st(l);s.fly(s.root.position.clone(),c.pos,c,this.lv.speed*1.3),this.audio.sfx("flap",{pan:t})}else this.leave(s)}else a<.7&&(s.headT.set(.9,0,0),s.headNext=.8,i&&Math.random()<.5&&this.act("hop",s))}};var ni=(r=0,e=0,t=0)=>new P(r,e,t),xd=[["sohal",1.75,1.15],["emperor",1.9,.8],["regal",1.25,.9],["clarkii",.95,1.1],["teardrop",1.05,.95],["powderblue",1.45,1.05],["raccoon",1.1,.95],["bicolor",1.2,.9],["tomato",.95,1.15],["lined",1.5,1.25]],OM=411499,vd={uCT:{value:0},uCK:{value:1}},BM=`
  float cau(vec2 p){ float t=uCT*.55; p=mod(p*2.2,6.28318)-250.; vec2 i=p; float c=1.; for(int n=0;n<4;n++){ float s=t*(1.-(3.5/float(n+1))); i=p+vec2(cos(s-i.x)+sin(s+i.y),sin(s-i.y)+cos(s+i.x)); c+=1./length(vec2(p.x/(sin(i.x+s)/.005),p.y/(cos(i.y+s)/.005))); } c/=4.; c=1.17-pow(c,1.4); return pow(abs(c),8.); }`;function ds(r){Object.assign(r.uniforms,vd),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vCW;`).replace("#include <project_vertex>",`#include <project_vertex>
vCW=(modelMatrix*vec4(transformed,1.)).xyz;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vCW; uniform float uCT,uCK;
${BM}`).replace("#include <opaque_fragment>",`vec3 wn=inverseTransformDirection(normal,viewMatrix); float up=clamp(wn.y*.75+.45,0.,1.);
      outgoingLight += diffuseColor.rgb*vec3(.75,1.,.95)*clamp(cau(vCW.xz*.55+vCW.y*.25),0.,1.4)*up*uCK*2.2;
#include <opaque_fragment>`)}ds.key="cau";ds.set=r=>{vd.uCT.value=r};var Nc=class extends Ft{async init(){let{scene:e}=this;this.exposure=1.1,this.camera.fov=36,this.camera.position.set(0,.2,9),e.fog=new Li(OM,8.5,23),this.ambient(12576498,3824736,1),this.sun(14219007,2.5,[-2,9,5],9).castShadow=!1,this.waterU={t:{value:0},a:{value:1.78}},this.water=new Re(new Mt(2,2),new ut({depthWrite:!1,depthTest:!1,uniforms:this.waterU,vertexShader:"varying vec2 u; void main(){ u=uv; gl_Position=vec4(position.xy,1.,1.); }",fragmentShader:`uniform float t,a; varying vec2 u;
        float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);} float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
        void main(){ vec2 p=u; vec3 c=mix(vec3(.002,.022,.06),vec3(.004,.085,.17),smoothstep(-.1,.75,p.y)); c=mix(c,vec3(.03,.32,.42),pow(smoothstep(.35,1.25,p.y+(.12-.25*abs(p.x-.42))),2.));
        float ang=(p.x-.42)*a/(1.75-p.y); float r=n(vec2(ang*9.+t*.09,t*.12))*.6+n(vec2(ang*23.-t*.13,3.+t*.07))*.4; r=pow(smoothstep(.42,.95,r),1.5)*smoothstep(.1,1.,p.y);
        c+=vec3(.05,.19,.22)*r; float d=smoothstep(.27+.10*n(vec2(p.x*a*3.,1.))+.05*n(vec2(p.x*a*11.,2.)),.12,p.y); c=mix(c,vec3(.003,.03,.055),d*.75);
        c+=(h(u*917.+t)-.5)/200.; gl_FragColor=vec4(c,1.); #include <colorspace_fragment>
        }`.replace("#include",`
#include`)})),this.water.renderOrder=-20,this.water.frustumCulled=!1,e.add(this.water);let t=d=>(d.onBeforeCompile=ds,d.customProgramCacheKey=()=>"cau",d),n=t(await Hn("sand_02",5,{color:16773590,roughness:1})),i=new Mt(46,22,90,40),s=i.attributes.position;for(let d=0;d<s.count;d++){let f=s.getX(d),p=s.getY(d);s.setZ(d,Math.sin(f*.7+p*.3)*.12+Math.sin(p*1.9+f*.4)*.05+Math.max(0,p-1)*.1)}i.computeVertexNormals();let a=new Re(i,n);a.rotation.x=-Math.PI/2,a.position.set(0,-2.5,-3),n.map.offset.set(.3,.1),n.envMapIntensity=1.5,e.add(a);let[o]=await Zt("coast_rocks_05");this.rocks=new dt,e.add(this.rocks);let l=t(o.material.clone());l.color.set(13220016),l.envMapIntensity=.8;for(let[d,f,p,v,g]of[[-5.6,-3.1,-2.6,1.15,.4],[5.6,-3.1,-2.9,1.3,2.4],[-1.6,-3.2,-5.2,1.25,4.1],[2.6,-3,-1.4,.6,1.1],[-2.7,-2.95,-.9,.55,5.2],[.8,-3.1,-7.5,1.7,3]]){let m=new Re(o.geometry,l);m.position.set(d,f,p),m.scale.setScalar(v),m.rotation.y=g,this.rocks.add(m)}this.blobs=[],this.blobG=new Mt(1,1),this.blobM=new Ht({map:Sm(),color:399906,transparent:!0,depthWrite:!1,opacity:.85});let c=[["coral_finger",-.92,-1.75,-1.2,2.3,0],["anemone_pink",-.52,-2,.6,1.5,.05],["coral_gold",-.72,-.8,-3,2.7,0],["coral_blue",.62,-1.95,.4,1.6,0],["coral_table",.9,-1,-2.3,3,0],["anemone_red",.98,-1.95,.7,1.6,.06],["sponge",.33,-2.05,-.8,1.3,0],["coral_soft",-.27,-1.65,-2.4,1.35,.09],["coral_white",.12,-1.95,-3,1.9,0],["coral_elkhorn",.52,-1,-4.2,2.6,0],["coral_finger",-.05,-2.35,1.6,1,0],["coral_blue",-.98,-2.3,1.7,1.3,0],["coral_soft",.76,-1.5,-1.2,1.05,.08],["coral_gold",-.36,-1.35,-5.6,3,0],["coral_table",-.55,-.9,-7.5,3.6,0],["coral_finger",.3,-1.1,-7,2.8,0],["coral_elkhorn",.92,-.6,-7.8,4.2,0],["coral_gold",.62,-.9,-9,4.2,0],["coral_elkhorn",-.95,-.5,-8.5,4.6,0],["coral_table",.02,-1,-9.5,4.4,0],["anemone_pink",.27,-2,1.5,.85,.05],["sponge",-.72,-2,1.3,.7,0],["coral_white",.42,-2,1.9,.6,0]];this.corals=await Promise.all(c.map(async([d,f,p,v,g,m],_)=>{let w=await jt(d,{fragment:ds,relief:.8,roughness:.85,depth:.8}),T=-2.5+Math.max(0,-v-4)*.1,E=T+w.aspect*g*.42;if(p=v>-3.5?E:Math.max(p,E),v>-4){let M=new Re(this.blobG,this.blobM);M.position.set(0,T+.12,v+.1),M.scale.set(g*1.25,g*.8,1),M.rotation.x=-Math.PI/2,M.userData.fx=f,e.add(M),this.blobs.push(M)}return w.position.set(0,p,v),w.scale.setScalar(g),_%3===1&&(w.scale.x*=-1),w.scale.x<0&&(w.material.side=xt),w.rotation.y=R(-.2,.2),w.u.uSway.value=m,w.userData.fx=f,e.add(w),w})),this.fish=[];let h=[...xd,...xd.slice(3,5),...xd.slice(8),["powderblue",1.1,1.2],["tomato",.8,1.2],["sohal",1.35,1.2],["teardrop",.85,1]];for(let[d,f,p]of h){let v=await jt(d,{fragment:ds,relief:.35,roughness:.42});v.scale.setScalar(f*R(.9,1.08)),e.add(v),this.fish.push({m:v,pace:p,size:f,pos:ni(R(-6,6),R(-1.3,2),R(-5,1)),dir:R()<.5?0:Math.PI,pitch:0,v:.5,goal:ni(),next:0,ph:R(De),turn:0,dart:0,on:!1})}this.motes=Si(260,[15,8,9],.045,12578559,.5),e.add(this.motes);let u=Mm();this.bubbles=new Yi(e,90,()=>new ss(new Di({map:u,transparent:!0,depthWrite:!1,opacity:.85}))),this.vents=[ni(-3.3,-2.3,-1.4),ni(4.2,-2.3,-2.2)],this.vt=0}layout(){this.camera.position.z=this.aspect<1?11.5:9;let e=this.view(this.camera.position.z).w/2;this.half=e,this.waterU.a.value=this.aspect;for(let t of[...this.corals,...this.blobs])t.position.x=t.userData.fx*Math.max(e,3)*(1+Math.max(0,-t.position.z)*.09);this.rocks.scale.x=ae(e/5.8,.6,1.6),this.fish.forEach(t=>this.retarget(t))}setLevel(e){super.setLevel(e);let t=Math.round(e.count*this.fish.length);this.fish.forEach((n,i)=>{n.on=i<t})}retarget(e,t){let n=this.half+.8;e.goal.set(R(-n,n),R(-1.35,2.1),R(-4.6,1.7)),e.next=R(2.5,8),t&&e.goal.set(ae(e.pos.x+t.x*5,-n,n),ae(e.pos.y+t.y*2,-1.3,2.2),R(-4,.5))}bubble(e,t=1){this.bubbles.spawn(e,ni(R(-.1,.1),R(.9,1.5),0),R(3,5),{k:R(De)}).scale.setScalar(R(.05,.16)*t)}update(e,t){let n=this.lv;vd.uCT.value=this.waterU.t.value=t,this.camera.position.x=Math.sin(t*.09)*.45,this.camera.position.y=.2+Math.sin(t*.13)*.12,this.camera.lookAt(0,-.1,-2),this.motes.tick(t);for(let i of this.corals)i.u.uTime.value=t;this.vt-=e,this.vt<0&&(this.vt=R(.05,.3),Math.sin(t*.7)>.2&&this.bubble(st(this.vents).clone().add(ni(R(-.1,.1),0,R(-.1,.1))))),this.bubbles.update(e,(i,s)=>{s.v.x=Math.sin(s.life*5+s.k)*.18,i.scale.multiplyScalar(1+e*.12)});for(let i of this.fish){let s=Math.abs(i.pos.x)>this.half+1.6;if(i.m.visible=i.on||!s,!i.on){if(s)continue;i.goal.set(Math.sign(i.pos.x||1)*(this.half+4),i.pos.y,i.pos.z),i.next=1}i.next-=e*n.speed,i.on&&(i.next<=0||i.pos.distanceTo(i.goal)<.7)&&(this.retarget(i),R()<n.bold*.5&&(i.dart=R(.25,.6))),i.dart=Math.max(0,i.dart-e);let a=i.goal.x-i.pos.x,o=i.goal.y-i.pos.y,l=i.goal.z-i.pos.z,c=Math.atan2(-l*.55,a),h=(i.dart?6:1.7)*(.6+n.speed*.5),u=ei(i.dir,c),d=ae(u,-h*e,h*e);i.dir+=d,i.turn=We(i.turn,ae(u,-1,1)*.55,5,e);let f=i.pace*n.speed*(i.dart?3.4:.75)*(.75+.25*Math.sin(t*.6+i.ph));i.v=We(i.v,f,i.dart?9:1.6,e),i.pitch=We(i.pitch,ae(Math.atan2(o,Math.hypot(a,l)+.6),-.45,.45),1.6,e),i.pos.x+=Math.cos(i.dir)*Math.cos(i.pitch)*i.v*e,i.pos.z+=-Math.sin(i.dir)*i.v*e,i.pos.y+=Math.sin(i.pitch)*i.v*e,i.pos.z=ae(i.pos.z,-5.5,2.2),i.pos.y=ae(i.pos.y,-1.75,2.5);for(let v of this.fish)if(v!==i&&v.m.visible){let g=i.pos.distanceToSquared(v.pos);g<2.4&&g>1e-4&&i.pos.addScaledVector(ni().subVectors(i.pos,v.pos),e*.32*(2.4-g))}i.ph+=e*(3.2+i.v*5.5)/Math.sqrt(i.size);let p=i.m.u;p.uPhase.value=i.ph,p.uAmp.value=.05+Math.min(.1,i.v*.03),p.uTurn.value=i.turn*.55,i.m.position.copy(i.pos),i.m.position.y+=Math.sin(t*.8+i.ph*.05)*.05,i.m.rotation.set(0,i.dir,0),i.m.rotateZ(i.pitch),i.m.rotateX(i.turn*.12)}}poke(e,t,n){let i=this.onPlane(e,t,new tn(ni(0,0,1),0),ni());if(!i)return;if(n){for(let a=0;a<9;a++)this.bubble(i.clone().add(ni(R(-.25,.25),R(-.2,.2),1.5)),1.5);this.audio.sfx("bubbles",{pan:e})}let s=!1;for(let a of this.fish){let o=this.ndc(a.pos);if(Math.hypot((o.x-e)*this.aspect,o.y-t)<(n?.55:.28)){let c=ni(o.x-e||.1,(o.y-t)*.6,0).normalize();this.retarget(a,c),a.dart=R(.45,.8),s=!0}}s&&n&&this.audio.sfx("swish",{pan:e})}};var Uc=(r=0,e=0)=>new ie(r,e),zM=[["herringbone_parquet",.42,14208964,.55],["wood_floor_worn",.4,13218460,.6],["curly_teddy_natural",.6,12102298,1],["raw_wooden_floor_01",.36,13483950,.7]],Fc=class extends Ft{async init(){let{scene:e}=this;this.bloom={strength:.55,radius:.75,threshold:.95},this.exposure=1,this.camera=new xn(-5,5,3,-3,.1,40),this.camera.position.z=20;let[t,n,i,s]=st(zM),a=await Hn(t,1,{color:i,roughness:s,envMapIntensity:.4});for(let l of["map","normalMap","roughnessMap"])a[l]=a[l].clone(),a[l].repeat.set(n*5,n*5),a[l].needsUpdate=!0;this.u={uDot:{value:[0,1,2].map(()=>new Xe(99,99,0,0))},uCol:{value:[0,1,2].map(()=>new fe(1,.02,.03))},uT:{value:0}},a.onBeforeCompile=l=>{Object.assign(l.uniforms,this.u),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vP;`).replace("#include <project_vertex>",`#include <project_vertex>
vP=(modelMatrix*vec4(transformed,1.)).xy;`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
        varying vec2 vP; uniform vec4 uDot[3]; uniform vec3 uCol[3]; uniform float uT;
        float hs(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
        float win(vec2 p){ p=mat2(.94,-.34,.22,.97)*(p-vec2(-1.2,.7)); vec2 c=abs(fract(p*vec2(.62,.42)+.5)-.5); float pane=smoothstep(.47,.42,c.x)*smoothstep(.48,.44,c.y); float area=smoothstep(1.75,1.5,abs(p.x))*smoothstep(2.5,2.2,abs(p.y)); return pane*area; }`).replace("#include <opaque_fragment>",`
        float leaf=.75+.25*sin(vP.x*3.+uT*.7+sin(vP.y*4.+uT*.5)); outgoingLight*=1.0; outgoingLight+=diffuseColor.rgb*vec3(1.,.72,.42)*win(vP)*leaf*(.5+.5*normal.x*-1.+.5*normal.y)*1.5;
        for(int i=0;i<3;i++){ vec4 d=uDot[i]; vec2 k=vP-d.xy; k-=normalize(d.zw+1e-5)*clamp(dot(k,normalize(d.zw+1e-5)),-length(d.zw),0.); float r=length(k);
          float sp=.65+.7*hs(floor(vP*150.)+floor(uT*24.)); float core=smoothstep(.095,.05,r); float halo=exp(-r*7.5)*.55+exp(-r*2.1)*.10;
          float alb=dot(diffuseColor.rgb,vec3(.6,.3,.1)); outgoingLight+=uCol[i]*(halo*(alb*2.4+.12)*(1.+normal.x*k.x*-4.+normal.y*k.y*-4.)+core*sp*7.); outgoingLight+=vec3(1.,.75,.7)*smoothstep(.06,.0,r)*3.2; }
        outgoingLight*=1.-.28*dot(vP*vec2(.13,.22),vP*vec2(.13,.22));
        #include <opaque_fragment>`)},this.floor=new Re(new Mt(1,1),a),e.add(this.floor),this.ambient(10335448,5785144,.9);let o=new Xt(16769724,1.1);o.position.set(-6,5,4),e.add(o),this.dots=[0,1,2].map(l=>({p:Uc(R(-2,2),R(-1,1)),v:Uc(),g:Uc(),mode:"rest",t:0,on:l===0,a:0,vis:0,ph:R(De)}))}layout(){let e=this.aspect<1?7.6:6,t=this.camera;this.H=e/2,this.W=this.H*this.aspect,t.left=-this.W,t.right=this.W,t.top=this.H,t.bottom=-this.H,t.updateProjectionMatrix();let n=Math.max(this.W,this.H)*2.02;this.floor.scale.set(n,n,1);for(let i of["map","normalMap","roughnessMap"])this.floor.material[i].repeat.setScalar(n*.21)}setLevel(e){super.setLevel(e);let t=e.id>=5?3:e.id>=4?2:1;this.dots.forEach((n,i)=>{n.on=i<t})}plan(e){let t=this.lv,n=Math.random(),i=this.W*.92,s=this.H*.9;e.t=0,e.from=e.p.clone(),n<.34?(e.mode="dart",e.g.set(R(-i,i),R(-s,s)),e.dur=ae(e.p.distanceTo(e.g)/(5.5*t.speed),.16,1.6),this.audio.sfx("zip",{pan:e.g.x/this.W,vol:.35})):n<.56?(e.mode="crawl",e.g.set(ae(e.p.x+R(-2.4,2.4),-i,i),ae(e.p.y+R(-1.8,1.8),-s,s)),e.dur=e.p.distanceTo(e.g)/(.9*t.speed)+.2):n<.72?(e.mode="circle",e.r=R(.35,.9),e.dir=st([-1,1]),e.a0=R(De),e.c=Uc(ae(e.p.x-Math.cos(e.a0)*e.r,-i+e.r,i-e.r),ae(e.p.y-Math.sin(e.a0)*e.r,-s+e.r,s-e.r)),e.dur=R(1,2.4)/t.speed):n<.86?(e.mode="jitter",e.dur=R(.5,1.5)):(e.mode="rest",e.dur=R(.5,2.6)/(.5+t.speed))}update(e,t){this.u.uT.value=t;let n=this.lv;this.dots.forEach((i,s)=>{i.vis=We(i.vis,i.on&&!(i.hide>0)?1:0,18,e),i.hide=Math.max(0,(i.hide||0)-e);let a=i.p.clone();i.t+=e,(!i.dur||i.t>=i.dur)&&this.plan(i);let o=ae(i.t/i.dur,0,1),l=o*o*(3-2*o),c=i.p.x,h=i.p.y;if(i.mode==="dart"){let p=1-Math.pow(1-o,3);c=i.from.x+(i.g.x-i.from.x)*p,h=i.from.y+(i.g.y-i.from.y)*p+Math.sin(o*Math.PI)*.25}else if(i.mode==="crawl")c=i.from.x+(i.g.x-i.from.x)*l+Math.sin(t*7+i.ph)*.07,h=i.from.y+(i.g.y-i.from.y)*l+Math.cos(t*5.3+i.ph)*.07;else if(i.mode==="circle"){let p=i.a0+i.dir*i.t*5.2*n.speed;c=We(i.p.x,i.c.x+Math.cos(p)*i.r,14,e),h=We(i.p.y,i.c.y+Math.sin(p)*i.r,14,e)}else i.mode==="jitter"&&(c=i.from.x+Math.sin(t*31+i.ph)*.14*Math.sin(o*Math.PI),h=i.from.y+Math.cos(t*27+i.ph)*.11*Math.sin(o*Math.PI));i.p.set(ae(c,-this.W,this.W),ae(h,-this.H,this.H));let u=Math.sin(t*9.1+i.ph)*.007+Math.sin(t*23+i.ph)*.004,d=Math.cos(t*8.3+i.ph)*.007;this.u.uDot.value[s].set(i.p.x+u+(i.vis<.02?99:0),i.p.y+d,(i.p.x-a.x)*.9,(i.p.y-a.y)*.9);let f=i.vis*(.94+.06*Math.sin(t*50));s===2?this.u.uCol.value[s].setRGB(.04*f,.9*f,.12*f):this.u.uCol.value[s].setRGB(f,.015*f,.03*f)})}poke(e,t,n){let i=e*this.W,s=t*this.H;for(let a of this.dots){if(a.vis<.3||a.hide>0)continue;let o=Math.hypot(a.p.x-i,a.p.y-s);if(o<.6&&n){a.hide=R(.5,1.1),this.audio.sfx("catch",{pan:e}),a.mode="dart",a.t=0,a.from=a.p.clone();let l=R(De);a.g.set(ae(i+Math.cos(l)*3.5,-this.W*.9,this.W*.9),ae(s+Math.sin(l)*2.6,-this.H*.9,this.H*.9)),a.dur=a.hide+.4}else if(o<1.6&&a.mode!=="dart"){a.mode="dart",a.t=0,a.from=a.p.clone();let l=2.2/(o+.1);a.g.set(ae(a.p.x+(a.p.x-i)*l,-this.W*.92,this.W*.92),ae(a.p.y+(a.p.y-s)*l,-this.H*.9,this.H*.9)),a.dur=.3,this.audio.sfx("zip",{pan:e,vol:.4})}}}};var kc=.14834,_d=14,HM=`
uniform float uRun,uPh,uTurn,uYaw,uPitch,uSniff,uT,uUp;
vec3 rot(vec3 p,vec3 c,float yaw,float pit){ p-=c; float s=sin(pit),k=cos(pit); p.yz=mat2(k,s,-s,k)*p.yz; s=sin(yaw); k=cos(yaw); p.xz=mat2(k,-s,s,k)*p.xz; return p+c; }
vec3 alive(vec3 q){
  float foot=smoothstep(.075,.015,q.y)*smoothstep(-.02,.02,q.z), hind=step(q.z,.19), side=sign(q.x);
  float a=uPh+(hind>.5?3.3:0.)+side*.55; q.z+=foot*uRun*.075*sin(a); q.y+=foot*uRun*.045*max(0.,cos(a));
  float body=smoothstep(-.06,.05,q.z); float g=sin(uPh);
  q.y+=body*(1.-foot)*uRun*(.022*sin(uPh*1.+1.)+.05*g*(q.z-.22)); q.z+=uRun*.02*g*(q.z-.2)*(1.-foot);
  float br=1.+.018*sin(uT*7.)*(1.-uRun); q.xy=mix(q.xy,vec2(q.x*br,.11+(q.y-.11)*br),smoothstep(.3,.15,abs(q.z-.17))*(1.-foot));
  float up=uUp*smoothstep(.02,.3,q.z); q=mix(q,rot(q,vec3(0.,.06,.08),0.,-1.05),up*step(.0001,uUp)); 
  float h=smoothstep(.27,.40,q.z+uUp*.0); if(uUp<.5) q=mix(q,rot(q,vec3(0.,.12,.30),uYaw,uPitch),h);
  float nose=smoothstep(.45,.5,q.z); q.y+=nose*.006*sin(uT*26.)*uSniff; q.x+=nose*.004*sin(uT*31.)*uSniff;
  float tl=max(0.,-.01-q.z); q.x+=tl*tl*(1.5*sin(uT*1.7+q.z*9.)*(.35+.4*uRun)+uTurn*2.2)+tl*uRun*.12*sin(uPh*.5+q.z*16.); q.y+=tl*uRun*(.10+.10*sin(uPh+q.z*10.));
  q.x+=uTurn*.9*(q.z-.12)*(q.z-.12)*step(0.,q.z);
  return q; }`;async function Cm(r=16777215){let[e]=await Zt("street_rat"),t=e.geometry,n={uRun:{value:0},uPh:{value:R(De)},uTurn:{value:0},uYaw:{value:0},uPitch:{value:0},uSniff:{value:1},uT:{value:R(50)},uUp:{value:0}},i=(v,g)=>{Object.assign(v.uniforms,n),v.vertexShader=v.vertexShader.replace("#include <common>",`#include <common>
${HM}
${g?"attribute float aS; varying float vS; varying vec3 vQ; varying vec2 vF;":""}`).replace("#include <begin_vertex>",`vec3 q=position/${kc}; ${g?`vS=aS; vQ=q; vF=uv;
        float len=.0165*smoothstep(.0,.06,q.z)*smoothstep(.035,.075,q.y)*(1.-smoothstep(.40,.47,q.z)*.85)*(1.-smoothstep(.165,.195,q.y)*smoothstep(.27,.30,q.z)); q+=normal*len*aS; q+=vec3(0.,-.5,-1.)*len*aS*aS*.9;`:""} vec3 transformed=alive(q)*${kc};`)},s=new dt,a=e.material.clone();a.roughness=1,a.metalness=0,a.metalnessMap=null,a.color.set(r),a.onBeforeCompile=v=>i(v,!1),a.customProgramCacheKey=()=>"ratskin";let o=new Re(t,a);o.castShadow=o.receiveShadow=!0,o.frustumCulled=!1,o.customDepthMaterial=new fi,o.customDepthMaterial.onBeforeCompile=v=>i(v,!1),o.customDepthMaterial.customProgramCacheKey=()=>"ratd";let l=new La;l.index=t.index;for(let v of Object.keys(t.attributes))l.setAttribute(v,t.attributes[v]);l.instanceCount=_d,l.userData.shared=!0,l.setAttribute("aS",new jn(new Float32Array(_d).map((v,g)=>(g+1)/_d),1));let c=a.clone();c.normalMap=null,c.roughnessMap=null,c.side=On,c.onBeforeCompile=v=>{i(v,!0),v.fragmentShader=v.fragmentShader.replace("#include <common>",`#include <common>
varying float vS; varying vec3 vQ; varying vec2 vF;
      float fh(vec2 p){ p=fract(p*vec2(233.34,851.73)); p+=dot(p,p+23.45); return fract(p.x*p.y); }`).replace("#include <map_fragment>",`#include <map_fragment>
      vec2 f=vF*vec2(820.,820.); f+=vec2(sin(f.y*.21),cos(f.x*.17))*.8; vec2 id=floor(f); vec2 c=fract(f)-.5; c+=(vec2(fh(id+7.),fh(id+3.))-.5)*.5; float r=fh(id); 
      float keep=smoothstep(.0,.06,vQ.z)*smoothstep(.035,.075,vQ.y); if(length(c)>.62*(1.-vS*.85)*(.6+.4*r)||r<vS*.72||keep<.15) discard;
      float lum=dot(diffuseColor.rgb,vec3(.333)); if(lum<.012) discard; diffuseColor.rgb*=mix(.42,1.55,vS)*(.8+.4*fh(id+11.)); diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.35,1.12,.85),vS*step(.7,fh(id+19.)));`)},c.customProgramCacheKey=()=>"ratfur";let h=new Re(l,c);h.receiveShadow=!0,h.frustumCulled=!1,s.add(o,h),s.u=n,s.len=kc;let u=[];for(let v of[-1,1])for(let g=0;g<5;g++){let m=new P(v*.022,.115+g*.004,.45),_=new P(v*(.1+R(.03)),.085+g*.014,.42+R(.05)),w=m.clone().lerp(_,.5).add(new P(0,.012,.015)),T=m;for(let E=1;E<=6;E++){let M=E/6,x=new P().addScaledVector(m,(1-M)**2).addScaledVector(w,2*M*(1-M)).addScaledVector(_,M*M);u.push(T.x,T.y,T.z,x.x,x.y,x.z),T=x}}let d=new ot;d.setAttribute("position",new tt(u.map(v=>v*kc),3));let f=new di({color:11050128,transparent:!0,opacity:.4});f.onBeforeCompile=v=>i(v,!1),f.customProgramCacheKey=()=>"ratw";let p=new Ni(d,f);return p.frustumCulled=!1,s.add(p),s}var Wr=(r=0,e=0,t=0)=>new P(r,e,t),Oc=class extends Ft{async init(){let{scene:e}=this;this.exposure=1.1,this.camera.fov=30;let[t,n,i,s,a,o,l,c]=await Promise.all([Hn("forest_ground_06",11,{roughness:1,color:11120012}),Zt("dead_tree_trunk"),Zt("tree_stump_01"),Zt("rock_moss_set_01"),Zt("food_apple_01"),Zt("fern_02"),Xi("grass_medium_01",11849840,1.5),Zt("dry_branches_medium_01")]);e.background=new fe(1581071),e.fog=new Li(1581071,9.5,16.5),this.ambient(13624042,5921336,.8),this.sun(16770747,3.6,[-6,8,3],9);let h=new Xt(16773320,1.3);h.position.set(5,4,-8),e.add(h);let u=new Mt(44,44,90,90);u.rotateX(-Math.PI/2);let d=u.attributes.position;for(let m=0;m<d.count;m++)d.setY(m,this.height(d.getX(m),d.getZ(m)));u.computeVertexNormals();let f=new Re(u,t);f.receiveShadow=!0,e.add(f);let p=(m,_,w,T,E=R(De),M=0,x=0)=>{let b=new Re(m.geometry,m.material);return b.userData.shared=!0,b.castShadow=b.receiveShadow=!0,b.userData.fx=_,b.position.set(0,this.height(_,w)+M,w),b.scale.setScalar(T),b.rotation.y=E,b.userData.r=x,e.add(b),this.props.push(b),b};this.props=[];let v=p(n[0],-.42,-2.5,2.4,.2,-.1,0);v.userData.log=1,p(i[0],.86,-1.3,1.75,1.2,-.1,1.25),p(s[0],-.95,.9,.8,.5,-.05,.95),p(s[3],.42,-3.4,1,2,-.1,1),p(s[1],.95,2,.6,2.4,-.05,.75),p(s[4],.2,.2,.42,1,-.05,.5),this.apple=p(a[0],-.3,.7,7.5,.6,0,.34),this.apple.rotation.z=.25,p(c[0],.5,1.8,1.6,.4,.02),p(c[1],-.7,2.3,1.4,1.9,.02);for(let m=0;m<44;m++)p(st(o),m<30?-1.25+m/29*2.5:st([-1,1])*R(.6,1.2),m<30?R(-6.5,-4.2):R(-4,-2.6),R(2.4,3.8),R(De),-.03);for(let m=0;m<150;m++){let _=m<95;p(st(l),R(-1.25,1.25),_?R(-7,-1.8):R(-1.5,3.2),_?R(3,5):R(1.6,2.6),R(De),-.02)}this.motes=Si(120,[14,5,9],.04,16771504,.5),this.motes.position.y=2,e.add(this.motes);let g=new Mt(.05,.03);this.dust=new Yi(e,40,m=>{let _=new Re(g,new gt({color:[8018484,5915430,9402952][m%3],side:xt}));return _.scale.setScalar(R(.6,1.6)),_}),this.mice=await Promise.all([16777215,14267532,13158604,16769728,12098176,16777215,14733504].map(async(m,_)=>{let w=await Cm(new fe(m).multiplyScalar(1.55)),T=R(1.95,2.35);return w.scale.setScalar(T/w.len),e.add(w),{m:w,size:T,pos:Wr(R(-3,3),0,R(-2,2)),dir:R(De),v:0,state:"go",t:0,goal:Wr(),on:!0,yaw:0,pit:0,up:0,speed:1}}))}height(e,t){return .1*Math.sin(e*.9+1)*Math.cos(t*.7)+.04*Math.sin(e*2.3+t*1.9)}layout(){let e=this.camera,t=this.aspect<1;e.position.set(0,t?7:3.7,t?9.8:7.6),this.look=Wr(0,.15,t?-.4:-.35),e.lookAt(this.look),this.scene.fog.near=t?14:9.5,this.scene.fog.far=t?21:16.5,this.half=this.view(e.position.distanceTo(this.look)).w/2,this.obs=[];for(let n of this.props)n.position.x=n.userData.fx*Math.max(this.half*(1+ae(-n.position.z,0,6)*.1),2.2),n.userData.r&&this.obs.push({x:n.position.x,z:n.position.z,r:n.userData.r});this.mice.forEach(n=>this.choose(n))}setLevel(e){super.setLevel(e);let t=Math.round(ae(e.count*7,2,7));this.mice.forEach((n,i)=>{n.on=i<t})}choose(e){let t=Math.random();if(e.state="go",e.speed=1,t<.2&&this.mice.filter(n=>n.eat).length<2){let n=R(De);e.goal.set(this.apple.position.x+Math.cos(n)*1.15,0,this.apple.position.z+Math.sin(n)*1.15),e.eat=!0}else e.eat=!1,e.goal.set(R(-this.half,this.half)*.9,0,R(-2,2.7)),t>1-this.lv.bold*.6&&(e.speed=2.1,Math.random()<.35&&(e.goal.x=Math.sign(R(-1,1))*(this.half+2)));e.t=9}update(e,t){let n=this.lv;this.motes.tick(t),this.dust.update(e,(i,s,a)=>{s.v.y-=6*a,i.rotation.x+=a*9,i.rotation.y+=a*6,i.position.y<this.height(i.position.x,i.position.z)+.02&&s.v.set(0,0,0)}),this.camera.position.x=Math.sin(t*.09)*.4,this.camera.lookAt(this.look);for(let i of this.mice){let s=i.m.u;s.uT.value+=e,i.t-=e;let a=Math.abs(i.pos.x)>this.half+1.6;if(i.m.visible=i.on||!a,!i.on){if(a)continue;(i.state!=="go"||Math.abs(i.goal.x)<this.half+1)&&(i.state="go",i.goal.set(Math.sign(i.pos.x||1)*(this.half+4),0,i.pos.z),i.t=20)}let o=0;if(i.state==="go"){let d=i.goal.x-i.pos.x,f=i.goal.z-i.pos.z,p=Math.hypot(d,f),v=d/(p+.001),g=f/(p+.001);for(let w of this.obs){let T=i.pos.x-w.x,E=i.pos.z-w.z,M=Math.hypot(T,E),x=w.r+.75*i.size*.5;if(M<x+.5){let b=Math.pow(ae((x+.5-M)/.7,0,2),1)*1.5,L=v*E-g*T>0?1:-1;v+=T/M*b-E/M*-L*b*.7,g+=E/M*b-T/M*L*b*.7,M<w.r&&(i.pos.x=w.x+T/M*w.r,i.pos.z=w.z+E/M*w.r)}}for(let w of this.mice)if(w!==i&&w.m.visible){let T=i.pos.x-w.pos.x,E=i.pos.z-w.pos.z,M=Math.hypot(T,E)+.001;M<1.5&&(v+=T/M*(1.5-M)*1.8,g+=E/M*(1.5-M)*1.8),M<1&&(i.pos.x+=T/M*(1-M)*3*e,i.pos.z+=E/M*(1-M)*3*e)}o=1.9*n.speed*i.speed*ae(p/.8,.3,1);let m=ei(i.dir,Math.atan2(v,g)),_=3.5+4*n.speed;if(i.dir+=ae(m,-_*e,_*e),i.turn=We(i.turn||0,ae(m,-1,1),8,e),o*=ae(1.25-Math.abs(m)*.5,.3,1),p<.25||i.t<0){if(!i.on)continue;Math.abs(i.pos.x)>this.half+1?this.choose(i):(i.state=i.eat?"eat":Math.random()<.3?"stand":"sniff",i.t=R(.6,3.2)/(.4+n.speed*.6),i.eat&&(i.dir=Math.atan2(this.apple.position.x-i.pos.x,this.apple.position.z-i.pos.z),i.t*=1.8),Math.random()<.16&&this.audio.sfx("squeak",{pan:this.pan(i.pos),vol:.5}))}}else i.t<0&&(this.choose(i),n.id>2&&Math.random()<.5&&this.audio.sfx("scurry",{pan:this.pan(i.pos),vol:.5}));i.v=We(i.v,o,o>i.v?9:14,e),i.pos.x+=Math.sin(i.dir)*i.v*e,i.pos.z+=Math.cos(i.dir)*i.v*e;let l=ae(i.v/2.2,0,1);s.uRun.value=l,s.uPh.value+=e*(4+i.v*6.5),s.uTurn.value=-(i.turn||0)*.55,o||(i.turn=We(i.turn||0,0,5,e)),i.up=We(i.up,i.state==="stand"?.62:0,6,e),s.uUp.value=i.up,s.uSniff.value=o?.4:1.3,Math.random()<e*1.6&&(i.yT=i.state==="eat"?R(-.15,.15):R(-.7,.7),i.pT=R(-.25,.3)),i.yaw=We(i.yaw,o?0:i.yT||0,9,e),i.pit=We(i.pit,i.state==="eat"?.1+Math.sin(t*17)*.07:o?0:i.pT||0,9,e),s.uYaw.value=i.yaw,s.uPitch.value=i.pit;let c=this.height(i.pos.x,i.pos.z),h=.4;i.m.position.set(i.pos.x-Math.sin(i.dir)*i.size*.17,c+0,i.pos.z-Math.cos(i.dir)*i.size*.17);let u=this.height(i.pos.x+Math.sin(i.dir)*h,i.pos.z+Math.cos(i.dir)*h);i.m.rotation.set(-Math.atan2(u-c,h),i.dir,0,"YXZ")}}poke(e,t,n){this.plane??=new tn(Wr(0,1,0),0);let i=this.onPlane(e,t,this.plane);if(!i)return;let s=!1;for(let a of this.mice){if(!a.m.visible)continue;let o=a.pos.x-i.x,l=a.pos.z-i.z,c=Math.hypot(o,l);c<(n?1.7:.6)&&(s=!0,a.state="go",a.eat=!1,a.speed=2.6,a.t=2.5,a.goal.set(ae(a.pos.x+o/(c+.01)*5,-this.half-2.5,this.half+2.5),0,ae(a.pos.z+l/(c+.01)*3.5,-2.2,2.7)),a.v=Math.max(a.v,2.5))}if(n){this.audio.sfx(s?"squeak":"rustle",{pan:e});for(let a=0;a<9;a++)this.dust.spawn(Wr(i.x,this.height(i.x,i.z)+.05,i.z),Wr(R(-1.4,1.4),R(1,2.6),R(-1.4,1.4)),R(.7,1.4))}}};var Pm=(r=0,e=0,t=0)=>new P(r,e,t),Im="varying vec2 u; void main(){ u=uv; gl_Position=vec4(position.xy,0.,1.); }",VM=["koi_kohaku","koi_ogon","koi_showa","koi_sanke","koi_tancho","koi_asagi","koi_kohaku","koi_ogon","koi_sanke","koi_showa"],Bc=class extends Ft{async init(){let{scene:e}=this;this.exposure=1.05,this.camera=new xn(-5,5,3,-3,.1,40),this.camera.position.set(0,0,20),this.ambient(14085362,4282954,.85),this.sun(16773848,2.6,[-4,5,9],8);let t=await Hn("multicolored_pebble_floor",1,{color:7770234,roughness:1});t.map=t.map.clone(),t.normalMap=t.normalMap.clone(),t.roughnessMap=t.roughnessMap.clone();for(let l of[t.map,t.normalMap,t.roughnessMap])l.repeat.set(4,2.6),l.needsUpdate=!0;t.onBeforeCompile=l=>{ds(l),l.fragmentShader=l.fragmentShader.replace("vCW.xz*.55+vCW.y*.25","vCW.xy*.5").replace("float up=clamp(wn.y*.75+.45,0.,1.)","float up=1.").replace("*uCK*2.2","*uCK*1.7")},t.customProgramCacheKey=()=>"pondfloor",this.floor=new Re(new Mt(20,13),t),this.floor.receiveShadow=!0,this.floor.position.z=-1.6,e.add(this.floor),this.fish=await Promise.all(VM.map(async(l,c)=>{let h=R(1.7,2.5)*(c>5?.75:1),u=await jt(l,{shadow:!0,relief:.35,roughness:.38});return u.scale.setScalar(h),e.add(u),{m:u,size:h,pos:Pm(R(-5,5),R(-3,3),R(-.9,-.1)),dir:R(De),v:.5,goal:Pm(),next:0,ph:R(De),turn:0,dart:0,on:!0,depth:R(-1,-.15)}})),this.top=new ns,this.top.environment=e.environment,this.top.environmentIntensity=.9;let n=new Xt(16773848,2.8);n.position.set(-4,5,9),this.top.add(n);let i=[["lilypad2",-.86,.72,1.9],["lilypad",-.62,.95,1.5],["lilypad",-1,.3,1.35],["lilypad2",.9,-.78,2.1],["lilypad",.66,-.98,1.6],["lilypad",1.02,-.36,1.3],["lilypad2",.97,.92,1.2],["lily",-.78,.55,.85],["lily",.8,-.62,.95],["lilypad",-.97,-.95,1.1]];this.pads=await Promise.all(i.map(async([l,c,h,u])=>{let d=await jt(l,{flat:!0,relief:.5,roughness:l==="lily"?.6:.42,depth:l==="lily"?.7:.08,color:l==="lily"?16777215:l==="lilypad"?9420906:12178572});d.scale.setScalar(u),d.rotation.z=l==="lily"?R(-.3,.3):R(De),this.top.add(d);let f=d.clone();return f.material=new Ht({color:793620,alphaMap:null,map:d.material.map,alphaTest:.3,transparent:!0,opacity:.55}),f.material.color.setRGB(.008,.02,.012),f.scale.multiplyScalar(1.05),f.renderOrder=-1,e.add(f),{m:d,sh:f,x:c,y:h,ph:R(De),dx:0,dy:0,vx:0,vy:0,r:d.rotation.z}}));let s=256,a={type:Ut,minFilter:yt,magFilter:yt,depthBuffer:!1};this.a=new Tt(s*2,s,a),this.b=new Tt(s*2,s,a),this.simU={p:{value:null},d:{value:new Xe(0,0,0,0)},e:{value:new Xe(0,0,0,0)},asp:{value:1.78},px:{value:new ie(1/(s*2),1/s)}},this.simQ=new Cn(new ut({uniforms:this.simU,vertexShader:Im,depthTest:!1,depthWrite:!1,fragmentShader:`uniform sampler2D p; uniform vec4 d,e; uniform vec2 px; uniform float asp; varying vec2 u;
      float drop(vec4 q){ vec2 k=(u-q.xy)*vec2(asp,1.); return q.w*exp(-dot(k,k)/(q.z*q.z)); }
      void main(){ vec4 c=texture2D(p,u); float n=(texture2D(p,u+vec2(px.x,0.)).x+texture2D(p,u-vec2(px.x,0.)).x+texture2D(p,u+vec2(0.,px.y)).x+texture2D(p,u-vec2(0.,px.y)).x)*.25;
      c.y+=(n-c.x)*1.65; c.y*=.986; c.x+=c.y; c.x*=.9985; c.x+=drop(d)+drop(e); gl_FragColor=vec4(clamp(c.xy,-2.,2.),0.,1.); }`})),this.rt=new Tt(8,8,{type:Ut,samples:4});let o=await un("/assets/backdrops/pond.webp");this.waU={s:{value:this.rt.texture},w:{value:null},sky:{value:o},t:{value:0},asp:{value:1.78},px:this.simU.px},this.waterQ=new Cn(new ut({uniforms:this.waU,vertexShader:Im,depthTest:!1,depthWrite:!1,toneMapped:!0,fragmentShader:`uniform sampler2D s,w,sky; uniform float t,asp; uniform vec2 px; varying vec2 u;
      float wave(vec2 p){ float h=0.; vec2 d=vec2(1.,.3); float f=3.1,a=.5; for(int i=0;i<5;i++){ h+=a*sin(dot(p,d)*f+t*(.55+.21*float(i))+float(i)*2.1); d=mat2(.62,-.78,.78,.62)*d; f*=1.63; a*=.55; } return h; }
      void main(){ vec2 p=u*vec2(asp,1.); float e=.004;
        vec2 g=vec2(wave(p+vec2(e,0.))-wave(p-vec2(e,0.)),wave(p+vec2(0.,e))-wave(p-vec2(0.,e)))/(2.*e)*.012;
        vec2 r=vec2(texture2D(w,u+vec2(px.x,0.)).x-texture2D(w,u-vec2(px.x,0.)).x,texture2D(w,u+vec2(0.,px.y)).x-texture2D(w,u-vec2(0.,px.y)).x);
        vec2 n=g+r*1.5; vec2 o=clamp(n,-.35,.35)*vec2(1./asp,1.);
        vec3 c=vec3(texture2D(s,u-o*.115).r,texture2D(s,u-o*.12).g,texture2D(s,u-o*.125).b);
        c=mix(c,vec3(.014,.06,.05),.32); c*=vec3(.86,1.,.93);
        vec3 N=normalize(vec3(-n*1.7,1.)); float fr=.035+.55*pow(1.-N.z,1.5)+.05*(u.y);
        vec3 re=texture2D(sky,vec2(.5+(u.x-.5)*.6+N.x*.9,.72+(u.y-.5)*.25+N.y*.6)).rgb; c=mix(c,re*re*1.5,clamp(fr,0.,.65));
        float sp=pow(max(0.,dot(N,normalize(vec3(-.30,.38,.88)))),420.); c+=vec3(1.,.96,.86)*sp*1.6; c+=max(0.,r.x*1.2-r.y*1.2)*.35;
        c*=1.-.35*pow(length((u-.5)*1.25),2.4); gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})),this.drops=[],this.rain=1,this.acc=0}setLevel(e){super.setLevel(e);let t=Math.round(ae(e.count*10,2,10));this.fish.forEach((n,i)=>{n.on=i<t})}layout(){let e=this.aspect<1?8.4:6.2,t=this.camera;this.H=e/2,this.W=this.H*this.aspect,t.left=-this.W,t.right=this.W,t.top=this.H,t.bottom=-this.H,t.updateProjectionMatrix(),this.floor.scale.setScalar(Math.max(this.W/9,this.H/5.5,.8));let n=new ie;this.stage.renderer.getDrawingBufferSize(n),this.rt.setSize(n.x,n.y),this.simU.asp.value=this.waU.asp.value=this.aspect;for(let i of this.fish)this.retarget(i)}retarget(e){e.goal.set(R(-this.W,this.W)*1.05,R(-this.H,this.H)*1,0),e.next=R(2,7)}drop(e,t,n,i){this.drops.length<40&&this.drops.push(new Xe((e/this.W+1)/2,(t/this.H+1)/2,n,i))}update(e,t){let n=this.lv;this.waU.t.value=t,ds.set(t),this.rain-=e,this.rain<0&&(this.rain=R(1.2,5)/n.speed,this.drop(R(-this.W,this.W),R(-this.H,this.H),.012,.5));for(let i of this.fish){let s=Math.max(Math.abs(i.pos.x)-this.W,Math.abs(i.pos.y)-this.H),a=s>i.size*.7;if(i.m.visible=i.on||!a,!i.on){if(a)continue;i.goal.set(Math.sign(i.pos.x||1)*(this.W+5),i.pos.y*1.5,0),i.next=1}i.next-=e*n.speed;let o=i.goal.x-i.pos.x,l=i.goal.y-i.pos.y;i.on&&(i.next<0||o*o+l*l<.6)&&(this.retarget(i),R()<n.bold*.5&&(i.dart=R(.3,.7))),i.dart=Math.max(0,i.dart-e);let c=ei(i.dir,Math.atan2(l,o)),h=i.dart?5:1.1+n.speed*.6;i.dir+=ae(c,-h*e,h*e)*(.4+.6*Math.min(1,Math.abs(c))),i.turn=We(i.turn,ae(c,-1,1),4,e),i.v=We(i.v,n.speed*(i.dart?4:.8)*(.7+.3*Math.sin(t*.5+i.ph*.02)),i.dart?8:1.4,e),i.pos.x+=Math.cos(i.dir)*i.v*e,i.pos.y+=Math.sin(i.dir)*i.v*e;for(let u of this.fish)if(u!==i&&u.m.visible){let d=i.pos.distanceToSquared(u.pos);d<2.2&&d>.001&&(i.pos.x+=(i.pos.x-u.pos.x)*e*.3*(2.2-d),i.pos.y+=(i.pos.y-u.pos.y)*e*.3*(2.2-d))}i.ph+=e*(2.6+i.v*4.6)/Math.sqrt(i.size),i.m.u.uPhase.value=i.ph,i.m.u.uAmp.value=.055+Math.min(.12,i.v*.035),i.m.u.uTurn.value=-i.turn*.42,i.m.position.set(i.pos.x,i.pos.y,i.depth+this.fish.indexOf(i)*.012),i.m.rotation.z=i.dir,i.v>2.2&&Math.random()<e*9&&this.drop(i.pos.x-Math.cos(i.dir)*i.size*.4,i.pos.y-Math.sin(i.dir)*i.size*.4,.03,-.16)}for(let i of this.pads){i.vx+=(-i.dx*1.5-i.vx*1.2)*e,i.vy+=(-i.dy*1.5-i.vy*1.2)*e,i.dx+=i.vx*e,i.dy+=i.vy*e;let s=i.x*this.W+i.dx+Math.sin(t*.3+i.ph)*.05,a=i.y*this.H+i.dy+Math.cos(t*.27+i.ph)*.05,o=i.r+Math.sin(t*.21+i.ph)*.06;i.m.position.set(s,a,i.m.meta.kind==="prop"&&i.m.aspect<.9?.4:.2),i.m.rotation.set(Math.sin(t*.8+i.ph)*.03,Math.cos(t*.7+i.ph)*.03,o),i.sh.position.set(s+.5,a-.6,-1.55),i.sh.rotation.z=o}}sim(e){let t=this._z||(this._z=new Xe);this.simU.d.value=this.drops.shift()||t,this.simU.e.value=this.drops.shift()||t,this.simU.p.value=this.a.texture,e.setRenderTarget(this.b),this.simQ.render(e),e.setRenderTarget(null),[this.a,this.b]=[this.b,this.a],this.waU.w.value=this.a.texture}render(e,t){for(this.acc=Math.min(this.acc+t,.05);this.acc>=1/90;)this.acc-=1/90,this.sim(e);let n=e.toneMapping;e.toneMapping=ln,e.setRenderTarget(this.rt),e.render(this.scene,this.camera),e.setRenderTarget(null),e.toneMapping=n,this.waterQ.render(e),e.autoClear=!1,e.clearDepth(),e.render(this.top,this.camera),e.autoClear=!0}poke(e,t,n){let i=e*this.W,s=t*this.H;this.drop(i,s,n?.05:.022,n?-.85:-.22),n&&this.audio.sfx("plop",{pan:e});for(let a of this.pads){let o=a.x*this.W+a.dx-i,l=a.y*this.H+a.dy-s,c=Math.hypot(o,l);if(c<1.3){let h=(n?2.2:.4)*(1.3-c)/(c+.1);a.vx+=o*h,a.vy+=l*h}}for(let a of this.fish){let o=a.pos.x-i,l=a.pos.y-s,c=Math.hypot(o,l);c<(n?1.9:.8)&&(a.goal.set(a.pos.x+o/c*6,a.pos.y+l/c*6,0),a.next=1.2,a.dart=R(.4,.8))}}dispose(){GM(this.top),this.a.dispose(),this.b.dispose(),this.rt.dispose(),this.simQ.material.dispose(),this.waterQ.material.dispose(),this.simQ.dispose(),this.waterQ.dispose()}},GM=r=>r.traverse(e=>e.material?.dispose());var fs=(r=0,e=0,t=0)=>new P(r,e,t),Lm=["monarch","tiger","admiral","birdwing","zebra","checkerspot"],zc=class extends Ft{async init(){let{scene:e}=this;this.exposure=1.08,this.camera.fov=30,this.camera.position.set(0,.2,9.5);let[t,n,i]=await Promise.all([un("/assets/backdrops/meadow.webp"),Xi("grass_medium_01",10473550,1.7),Xi("grass_medium_02",9224264,1.15)]);this.bg=Gr(t,this.camera,26,1.25),e.add(this.bg),this.ambient(13625087,7178812,.95),this.sun(16773324,3.2,[-5,7,6],7);let s=new Xt(16773304,1.8);s.position.set(4,4,-7),e.add(s),this.grass=[];let a=[...n,...i];for(let c=0;c<110;c++){let h=st(a),u=new Re(h.geometry,h.material);u.receiveShadow=!0,u.castShadow=c%4===0;let d=R(-3.4,2.4);u.userData.fx=R(-1.15,1.15),u.position.set(0,-2.9+d*.06+R(-.15,.1),d),u.scale.setScalar(R(4.4,8)),u.rotation.y=R(De),u.userData.k=R(De),u.userData.shared=!0,e.add(u),this.grass.push(u)}let o=[["coneflower",-.74,.1,.4,1.3],["poppy2",-.4,-.55,.9,1.05],["daisy",-.13,-.95,1.3,.95],["cornflower",.17,-.35,.2,.95],["coneflower2",.55,.05,.5,1.35],["poppy",.84,-.6,1,1.15],["daisy",.36,-1.25,1.6,.85],["cornflower2",-.93,-.75,1.2,.85],["daisy",-.58,-1,-1.2,.8],["poppy2",.02,-.7,-1.8,.85],["coneflower",.7,-.75,-1.9,.9],["cornflower",-.26,-1.35,1.7,.7],["poppy",-.86,-1.3,1.7,.9]],l=new gt({color:6261301,roughness:.7});this.flowers=await Promise.all(o.map(async([c,h,u,d,f],p)=>{let v=new dt,g=await jt(c,{relief:.5,depth:.5,roughness:.75,shadow:!0}),m=c==="coneflower"||c==="cornflower2";g.scale.setScalar(f),g.rotation.x=m?.05:-.35,g.rotation.z=R(-.3,.3),p%2&&(g.scale.x*=1),v.add(g);let _=u+3.4,w=new Mr([fs(0,m?-f*.25:0,-.12*f),fs(R(-.05,.05),-_*.35,-.2),fs(R(-.25,.25),-_,-.1)]),T=new Re(new Is(w,14,.028*Math.sqrt(f),7),l);return T.castShadow=T.receiveShadow=!0,v.add(T),v.position.set(0,u,d),v.userData={fx:h,k:R(De),push:0},e.add(v),{g:v,y:u,z:d,s:f,side:m,busy:null,head:g}})),this.motes=Si(170,[12,7,7],.05,16774079,.6),e.add(this.motes),this.bugs=await Promise.all([...Lm,...Hr(Lm),"monarch","tiger"].map(async(c,h)=>{let u=await jt(c,{shadow:!0,relief:.6,roughness:.8,glow:.12});u.rotation.order="YXZ",e.add(u);let d=(c==="birdwing"?1.35:c==="checkerspot"?.85:1.1)*R(.88,1.08)*(h>5?.8:1);return u.scale.setScalar(d),{m:u,size:d,pos:fs(R(-5,5),R(-.5,2.4),R(-1,1.5)),vel:fs(),goal:fs(),next:0,ph:R(De),dir:R(De),state:"fly",flap:0,on:!0,amp:1,pitch:.9}}))}layout(){this.camera.position.z=this.aspect<1?12:9.5,this.half=this.view(this.camera.position.z).w/2,this.bg.fit(this.view(26),1.12);for(let e of this.grass)e.position.x=e.userData.fx*Math.max(this.half,3)*(1+Math.max(0,-e.position.z)*.11);for(let e of this.flowers)e.g.position.x=e.g.userData.fx*Math.max(this.half,2.6)*(1+Math.max(0,-e.z)*.1);this.bugs.forEach(e=>this.retarget(e))}setLevel(e){super.setLevel(e);let t=Math.round(ae(e.count*14,2,14));this.bugs.forEach((n,i)=>{n.on=i<t})}retarget(e){if(e.next=R(1.5,4.5),e.flower=null,Math.random()<.62-this.lv.bold*.38){let t=st(this.flowers.filter(n=>!n.busy&&n.g.position.x>-this.half&&n.g.position.x<this.half&&n.z>-1.5));if(t){e.flower=t,t.busy=e,e.next=9;return}}e.goal.set(R(-this.half,this.half),R(-1.1,2.3),R(-2.4,2))}release(e){e.flower&&(e.flower.busy=null,e.flower=null)}update(e,t){let n=this.lv;this.bg.place(t,.15),this.motes.tick(t),this.camera.position.x=Math.sin(t*.1)*.3,this.camera.lookAt(0,0,0);let i=Math.sin(t*.5)*.5+Math.sin(t*1.27)*.3;for(let s of this.grass)s.rotation.z=i*.09+Math.sin(t*1.6+s.userData.k)*.05;for(let s of this.flowers){let a=s.g.userData;a.push=We(a.push,0,1.5,e),s.g.rotation.z=-(i*.045+Math.sin(t*1.2+a.k)*.03)+a.push*Math.sin(t*9)*.12,s.g.rotation.x=Math.sin(t*.9+a.k)*.03}for(let s of this.bugs){let a=Math.abs(s.pos.x)>this.half+1;if(s.m.visible=s.on||!a,!s.on){if(a)continue;this.release(s),s.state="fly",s.goal.set(Math.sign(s.pos.x||1)*(this.half+3),2,0),s.next=1}s.next-=e*n.speed;let o=s.m.u;if(s.state==="sit"){let f=s.flower;s.m.position.copy(f.g.localToWorld(s.seat.clone())),s.pos.copy(s.m.position);let p=.5+.5*Math.sin(t*(1.1+n.speed)+s.ph);o.uFlap.value=We(o.uFlap.value,.12+p*.95,8,e),o.uLag.value=.08,s.next<=0&&(this.release(s),s.state="fly",s.vel.set(R(-1,1),2,.5),this.retarget(s),s.flower&&this.release(s),s.goal.set(R(-this.half,this.half),R(.5,2.3),R(-2,2)));continue}s.flower&&(s.flower.g.updateMatrixWorld(),s.seat??=fs(),s.seat.set(0,s.flower.s*(s.flower.side?.34:.05),s.flower.s*(s.flower.side?.16:.2)),s.goal.copy(s.flower.g.localToWorld(s.seat.clone())));let l=fs().subVectors(s.goal,s.pos),c=l.length();if(s.flower&&c<.16){s.state="sit",s.next=R(2,7),s.flower.g.userData.push=.5;continue}!s.flower&&(s.next<=0||c<.5)&&s.on&&this.retarget(s),s.ph+=e*De*(4.6+n.speed*2.2)*(s.glide>0?.12:1),s.glide=(s.glide||0)-e,s.glide<-2&&Math.random()<e*.5&&(s.glide=R(.2,.6));let h=1.1+.9*n.speed,u=s.flower?ae(c/1.6,.22,1):1;l.multiplyScalar(h*u*1.5/(c+.3));let d=u;l.x+=Math.sin(t*3.1+s.size*40)*1.1*d,l.y+=(Math.sin(t*4.7+s.size*70)*1.2+Math.sin(s.ph)*1.3)*d,l.z+=Math.cos(t*2.3+s.size*50)*.7*d,s.vel.lerp(l,1-Math.exp(-4.5*e)),s.pos.addScaledVector(s.vel,e),s.pos.z=ae(s.pos.z,-3,3),s.pos.y=Math.max(s.pos.y,-1.9),s.dir+=ei(s.dir,Math.atan2(s.vel.x,s.vel.y*.5+.6))*(1-Math.exp(-3*e)),o.uFlap.value=s.glide>0?We(o.uFlap.value,.25,10,e):.35+Math.sin(s.ph)*1.02,o.uLag.value=s.glide>0?0:-Math.cos(s.ph)*.55,s.m.position.copy(s.pos),s.m.rotation.set(-.72+Math.sin(t*2+s.size*9)*.16,ae(s.vel.x*.16,-.5,.5),-ae(s.dir,-1.5,1.5))}}poke(e,t,n){let i=!1;for(let s of this.bugs){if(!s.m.visible)continue;let a=this.ndc(s.m.position);Math.hypot((a.x-e)*this.aspect,a.y-t)<(n?.42:.2)&&(i=!0,this.release(s),s.state="fly",s.vel.set((a.x-e)*14+R(-1,1),3+R(2),R(-1,1)),s.goal.set(ae(s.pos.x+(a.x-e)*12,-this.half,this.half),R(.5,2.4),R(-2,1)),s.next=2)}for(let s of this.flowers){let a=this.ndc(s.g.position);Math.hypot((a.x-e)*this.aspect,a.y-t)<.35&&(s.g.userData.push=n?1:.5)}n&&this.audio.sfx(i?"flutter":"rustle",{pan:e})}};var WM={beetle:{size:1.35,v:.8,stop:.3,n:2,z:.16},ladybird:{size:.72,v:.6,stop:.35,n:3,z:.14},tenlined:{size:1.25,v:.6,stop:.35,n:1,z:.16},eyed:{size:1.5,v:.8,stop:.4,n:1,z:.17},fly:{size:.62,v:1.6,stop:1.4,n:3,z:.1},roach:{size:1.25,v:2.1,stop:.7,n:2,z:.1},gecko:{size:3.3,v:1.5,stop:.9,n:1,z:.14}},qM=["ladybird","gecko","beetle","fly","roach","eyed","ladybird","tenlined","fly","beetle","roach","ladybird","fly"],Hc=class extends Ft{async init(){let{scene:e}=this;this.exposure=1.05,this.camera=new xn(-5,5,3,-3,.1,40),this.camera.position.z=20;let t=await Hn("weathered_planks",1,{color:new fe(1.5,1.4,1.25),roughness:.95});this.maps=["map","normalMap","roughnessMap"];for(let n of this.maps)t[n]=t[n].clone(),t[n].needsUpdate=!0;this.uT={value:0},t.onBeforeCompile=n=>{n.uniforms.uT=this.uT,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vP;`).replace("#include <project_vertex>",`#include <project_vertex>
vP=(modelMatrix*vec4(transformed,1.)).xy;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vP; uniform float uT; float h2(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
        float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+1.),f.x),f.y); }`).replace("#include <opaque_fragment>",`vec2 q=vP*.75+vec2(sin(uT*.35),cos(uT*.28))*.16; float n=vn(q)*.55+vn(q*2.3+4.)*.3+vn(q*5.+9.)*.15; outgoingLight*=mix(vec3(.52,.56,.60),vec3(1.12,1.06,.97),smoothstep(.40,.56,n)); outgoingLight*=1.-.2*dot(vP*vec2(.12,.2),vP*vec2(.12,.2));
#include <opaque_fragment>`)},this.floor=new Re(new Mt(1,1),t),this.floor.receiveShadow=!0,e.add(this.floor),this.ambient(14478335,9075292,.75),this.sun(16773328,3,[-5,6,9],9),this.bugs=await Promise.all(qM.map(async(n,i)=>{let s=WM[n],a=await jt(n,{shadow:!0,relief:.75,roughness:n==="gecko"?.6:.42}),o=s.size*1.25*R(.9,1.1);return a.scale.setScalar(o),e.add(a),{n,k:s,m:a,size:o,pos:Dm(R(-5,5),R(-3,3)),dir:R(De),v:0,wander:0,t:R(1,3),pause:0,ph:R(De),turn:0,spine:0,fear:0,on:!0,fly:0,h:0}}))}layout(){let e=this.aspect<1?8.2:6.4,t=this.camera;this.H=e/2,this.W=this.H*this.aspect,t.left=-this.W,t.right=this.W,t.top=this.H,t.bottom=-this.H,t.updateProjectionMatrix();let n=Math.max(this.W,this.H)*2.02;this.floor.scale.set(n,n,1);for(let i of this.maps)this.floor.material[i].repeat.setScalar(n*.16);for(let i of this.bugs)i.pos.set(R(-this.W,this.W),R(-this.H,this.H))}setLevel(e){super.setLevel(e);let t=Math.round(ae(e.count*13,4,13));this.bugs.forEach((n,i)=>{n.on=i<t})}update(e,t){let n=this.lv;this.uT.value=t;let i=0;for(let s of this.bugs){i++;let a=s.k,o=this.W+s.size*.2,l=this.H+s.size*.1,c=Math.abs(s.pos.x)>o+s.size*.6||Math.abs(s.pos.y)>l+s.size*.6;if(s.m.visible=s.on||!c,!s.on&&c)continue;if(s.t-=e*(.6+n.speed*.5),s.fear=Math.max(0,s.fear-e),s.t<0&&(s.pause?(s.pause=0,s.t=R(.8,3),s.wander=R(-1.2,1.2),s.n==="fly"&&Math.random()<.25+n.bold*.4?this.takeOff(s):(s.n==="gecko"||s.n==="roach")&&(s.dash=R(1,2.2),Math.random()<.4&&this.audio.sfx("scratch",{pan:s.pos.x/this.W,vol:.35}))):Math.random()<a.stop?(s.pause=1,s.t=R(.3,2.4)):(s.t=R(.6,2.5),s.wander=R(-1.3,1.3),s.dash=1)),s.fly>0){s.fly-=e;let v=ae(1-s.fly/s.flyT,0,1);s.pos.lerpVectors(s.f0,s.f1,v*v*(3-2*v)),s.pos.x+=Math.sin(v*19+s.ph)*.25*Math.sin(v*3.14),s.pos.y+=Math.cos(v*16+s.ph)*.25*Math.sin(v*3.14),s.h=Math.sin(v*Math.PI)*1.6,s.m.position.set(s.pos.x,s.pos.y,.1+s.h),s.m.rotation.z=s.dir+Math.sin(t*9)*.2,s.m.scale.setScalar(s.size*(1+s.h*.25)),s.m.u.uAmp.value=0;continue}if(s.h=0,s.m.scale.setScalar(s.size),!s.on||Math.abs(s.pos.x)>this.W*.94||Math.abs(s.pos.y)>this.H*.94){let v=s.on?Math.atan2(s.pos.x,-s.pos.y):Math.atan2(s.pos.x<0?1:-1,0),g=ei(s.dir,v);s.wander=ae(g*2.2,-3,3),s.pause&&s.on&&(s.pause=0)}let h=s.pause&&!s.fear?0:a.v*n.speed*(s.dash||1)*(s.fear?2.6:1);for(let v of this.bugs)if(v!==s&&v.m.visible&&!(v.fly>0)){let g=s.pos.x-v.pos.x,m=s.pos.y-v.pos.y,_=Math.hypot(g,m),w=(s.size+v.size)*.42;_<w&&_>.001&&(s.pos.x+=g/_*(w-_)*2.5*e,s.pos.y+=m/_*(w-_)*2.5*e)}s.v=We(s.v,h,12,e);let u=s.n==="gecko"?0:Math.sin(t*2.1+s.ph)*.35,d=h?(s.wander+u)*(.5+.5*n.speed):0;s.dir+=d*e,s.turn=We(s.turn,ae(d,-1.5,1.5),5,e),s.pos.x+=-Math.sin(s.dir)*s.v*e,s.pos.y+=Math.cos(s.dir)*s.v*e,s.ph+=s.v/s.size*e*(s.n==="gecko"?7:26);let f=s.m.u,p=ae(s.v/(a.v*.6),0,1);f.uPhase.value=s.ph,f.uAmp.value=p,f.uTurn.value=s.turn*.3,f.uSpine.value=s.n==="gecko"?.35+p*.65:0,s.m.position.set(s.pos.x,s.pos.y,a.z*s.size*.55+i*.004),s.m.rotation.z=s.dir+(s.n==="gecko"?0:Math.sin(s.ph)*.02*p)}}takeOff(e,t){e.f0=e.pos.clone();let n=t??R(De),i=R(1.5,4.5);e.f1=Dm(ae(e.pos.x+Math.cos(n)*i,-this.W*.9,this.W*.9),ae(e.pos.y+Math.sin(n)*i,-this.H*.9,this.H*.9)),e.dir=Math.atan2(-(e.f1.x-e.f0.x),e.f1.y-e.f0.y),e.flyT=e.fly=R(.5,1.1),e.pause=1,e.t=R(.6,2),this.audio.sfx("buzz",{pan:e.pos.x/this.W,vol:.5})}poke(e,t,n){let i=e*this.W,s=t*this.H,a=null;for(let o of this.bugs){if(!o.m.visible||o.fly>0)continue;let l=o.pos.x-i,c=o.pos.y-s;if(Math.hypot(l,c)<(n?1.1:.5)+o.size*.4)if(a=o,o.n==="fly")this.takeOff(o,Math.atan2(c,l)+R(-.6,.6));else{o.pause=0,o.fear=R(.8,1.6),o.t=o.fear;let u=Math.atan2(-l,c);o.dir+=ei(o.dir,u)*(n?.8:.3),o.wander=R(-.6,.6)}}n&&this.audio.sfx(a?"scurry":"tap",{pan:e})}},Dm=(r,e)=>new ie(r,e);var Pt=(r=0,e=0,t=0)=>new P(r,e,t);function Nm(r,e){let t=new gt({color:r,roughness:.95});return t.defines={USE_UV:""},t.onBeforeCompile=n=>{n.fragmentShader=n.fragmentShader.replace("#include <map_fragment>",`float ply=abs(sin((vUv.x*${e.toFixed(1)}+vUv.y*1.)*9.42)); float fib=fract(sin(dot(floor(vUv*vec2(${(e*14).toFixed(1)},22.)),vec2(12.98,78.23)))*43758.5); diffuseColor.rgb*=mix(.38,1.18,pow(ply,.55))*(.82+.36*fib);`).replace("#include <normal_fragment_maps>",`normal=normalize(normal+.35*vec3(cos((vUv.x*${e.toFixed(1)}+vUv.y)*9.42)*ply)); `)},t.customProgramCacheKey=()=>"wool"+e,t}var yd=class extends yn{getPoint(e,t=Pt()){let i=e*De*78,s=e*6,a=Math.floor(s),o=s-a,l=a*2.4+.5,c=o*3+a,h=.93+.055*Math.sin(e*40)+e*.05,u=.55*Math.sin(o*Math.PI*2+a);return t.set(Math.cos(i)*Math.cos(u),Math.sin(i)*Math.cos(u),Math.sin(u)).multiplyScalar(h).applyAxisAngle(Pt(0,1,0),c).applyAxisAngle(Pt(Math.cos(l),.2,Math.sin(l)).normalize(),l*1.7),t}},Vc=class extends Ft{async init(){let{scene:e}=this;this.exposure=1.05,this.camera.fov=30;let t=await Hn("dirty_carpet",7,{roughness:1,color:new fe(1.5,1.6,1.75)});e.background=new fe(3752778),e.fog=new Li(3752778,13,24),this.floor=new Re(new Mt(40,40).rotateX(-Math.PI/2),t),this.floor.receiveShadow=!0,e.add(this.floor),this.ambient(16773599,8155234,.75),this.sun(16769718,3.2,[-6,8,5],9),this.balls=[];let n=new yd,i=new Is(n,5200,.052,6,!1);for(let[d,f]of[[12724789,.92],[14721072,.7],[3116934,.6]]){let p=new dt,v=new Re(i,Nm(d,900));v.castShadow=v.receiveShadow=!0,p.add(v,new Re(new $n(.93,32,24),new gt({color:new fe(d).multiplyScalar(.16),roughness:1})));let g=[];for(let _=0;_<900;_++){let w=Pt().randomDirection(),T=w.clone().addScaledVector(Pt().randomDirection(),.13);g.push(...w.multiplyScalar(1).toArray(),...T.multiplyScalar(1.07).toArray())}let m=new ot;m.setAttribute("position",new tt(g,3)),p.add(new Ni(m,new di({color:new fe(d).multiplyScalar(1.3),transparent:!0,opacity:.35}))),p.scale.setScalar(f),e.add(p),this.balls.push({m:p,r:f,pos:Pt(R(-3,3),f,R(-1,1)),v:Pt(),yarn:!0,mass:1,on:!0,thread:this.makeThread(d,f)})}let s=new Jt({color:16774890,roughness:.35,clearcoat:.4,clearcoatRoughness:.3}),a=document.createElement("canvas");a.width=512,a.height=256;let o=a.getContext("2d");o.fillStyle="#fff",o.fillRect(0,0,512,256);for(let d=0;d<6;d++)o.fillStyle=["#e63b2e","#f6b93b","#2e86de"][d%3],o.fillRect(d*85.33,0,43,256);o.fillStyle="#fff",o.fillRect(0,0,512,22),o.fillRect(0,234,512,22);let l=new Ps(a);l.colorSpace=bt,l.anisotropy=8;for(let[d,f]of[[new Jt({map:l,roughness:.4,clearcoat:.5}),.42],[s,.3]]){let p=new Re(new $n(1,48,32),d);p.castShadow=p.receiveShadow=!0,p.scale.setScalar(f),e.add(p),this.balls.push({m:p,r:f,pos:Pt(R(-3,3),f,R(-1,2)),v:Pt(),bounce:.72,mass:.3,on:!0})}let c=this.wand={a:Pt(),av:Pt(),top:Pt(0,7,0),tip:Pt(0,2,0),tv:Pt(),next:0,goal:Pt(0,2,0)};this.tuft=new dt,e.add(this.tuft);let h=[16777215,9428208,16760448,16777215,16752056,13496458,16777215];c.f=await Promise.all(h.map(async(d,f)=>{let p=await jt("feather",{shadow:!0,relief:.2,depth:.05,color:d,flat:!0}),v=new dt;return p.scale.setScalar(.6+R(.14)),p.position.y=-.95,v.add(p),v.rotation.set(R(-.4,.4),f/h.length*De,(f-3)*.2),this.tuft.add(v),{h:v,m:p,b:v.rotation.z,ph:R(De)}}));let u=new Re(new $n(.13,32,24),new gt({color:15909194,metalness:1,roughness:.22}));u.castShadow=!0,this.tuft.add(u),this.cord=new Re(new wa(.018,.018,1,8),new gt({color:15393490,roughness:.9})),this.cord.castShadow=!0,e.add(this.cord),this.kick=0,this.plane=new tn(Pt(0,1,0),-.5)}makeThread(e){let n=Array.from({length:46},()=>Pt(0,.03,0)),i=new ot,s=5,a=new Float32Array(46*s*3),o=new Float32Array(46*s*3),l=new Float32Array(46*s*2),c=[];for(let u=0;u<46;u++)for(let d=0;d<s;d++)if(l.set([u/46,d/s],(u*s+d)*2),u<45){let f=u*s+d,p=u*s+(d+1)%s;c.push(f,f+s,p,p,f+s,p+s)}i.setAttribute("position",new at(a,3)),i.setAttribute("normal",new at(o,3)),i.setAttribute("uv",new at(l,2)),i.setIndex(c);let h=new Re(i,Nm(e,60));return h.castShadow=h.receiveShadow=!0,h.frustumCulled=!1,this.scene.add(h),{p:n,m:h,n:46,R:s,started:!1}}layout(){let e=this.camera,t=this.aspect<1;e.position.set(0,t?9.5:5.4,t?10.5:8.4),e.lookAt(0,t?.6:.75,0),this.half=this.view(e.position.length()).w/2,this.zf=t?3.6:2,this.zb=t?-4:-2.6;for(let n of this.balls)n.pos.x=R(-this.half,this.half)*.7}setLevel(e){super.setLevel(e);let t=[0,3,1,4,2],n=[2,3,3,4,5][e.id-1];this.balls.forEach((i,s)=>{i.on=t.indexOf(s)<n,i.m.visible=i.on,i.thread&&(i.thread.m.visible=i.on)})}update(e,t){let n=this.lv;if(this.kick-=e,this.kick<0){this.kick=R(1.2,3.6)/n.speed;let h=st(this.balls.filter(p=>p.on)),u=R(-this.half,this.half)*.8,d=(2.2+R(2))*n.speed**.8,f=Pt(u-h.pos.x,0,R(this.zb,this.zf)-h.pos.z).normalize();h.v.addScaledVector(f,d),h.bounce&&(h.v.y=R(2,5)*(.5+n.bold)),this.audio.sfx(h.bounce?"bounce":"roll",{pan:h.pos.x/this.half,vol:.4})}let i=Pt(),s=new mn;for(let h of this.balls){if(!h.on)continue;if(h.v.y-=12*e,h.pos.addScaledVector(h.v,e),h.pos.y<h.r){h.pos.y=h.r,h.v.y<-1&&h.bounce?(this.audio.sfx("bounce",{pan:h.pos.x/this.half,vol:ae(-h.v.y/9,.05,.5)}),h.v.y*=-h.bounce):h.v.y=0;let f=Math.exp(-(h.bounce?.35:.75)*e);h.v.x*=f,h.v.z*=f}let u=this.half*(1-Math.max(0,h.pos.z)*.09)-h.r*.9;Math.abs(h.pos.x)>u&&(h.pos.x=ae(h.pos.x,-u,u),h.v.x*=-.7),h.pos.z>this.zf&&(h.pos.z=this.zf,h.v.z=-Math.abs(h.v.z)*.7),h.pos.z<this.zb&&(h.pos.z=this.zb,h.v.z=Math.abs(h.v.z)*.7);for(let f of this.balls)if(f!==h&&f.on){let p=h.pos.clone().sub(f.pos),v=p.length(),g=h.r+f.r;if(v<g&&v>.001){p.divideScalar(v);let m=f.v.clone().sub(h.v).dot(p),_=f.mass/(h.mass+f.mass);h.pos.addScaledVector(p,(g-v)*_),f.pos.addScaledVector(p,-(g-v)*(1-_)),m>0&&(h.v.addScaledVector(p,m*1.7*_),f.v.addScaledVector(p,-m*1.7*(1-_)))}}let d=Math.hypot(h.v.x,h.v.z);d>.01&&(i.set(h.v.z/d,0,-h.v.x/d),s.setFromAxisAngle(i,d*e/h.r),h.m.quaternion.premultiply(s)),h.m.position.copy(h.pos),h.thread&&this.updateThread(h,e)}let a=this.wand;a.next-=e*n.speed,a.next<0&&(a.next=R(.5,2.6),a.goal.set(R(-.85,.85)*this.half,R(0,1)<.35?R(.75,1):R(1.2,2.6),R(-1.2,1.6)),Math.random()<.6&&this.audio.sfx("bell",{pan:a.tip.x/this.half,vol:.4})),a.top.x=We(a.top.x,a.goal.x,2.2*n.speed,e),a.top.z=We(a.top.z,a.goal.z,2.2*n.speed,e);let o=Math.sin(t*(3+3*n.speed))*.12*n.speed;a.y=We(a.y??2,a.goal.y+o,3*n.speed,e),a.top.y=a.y+5,a.tv.x+=((a.top.x-a.tip.x)*9-a.tv.x*1.5)*e,a.tv.z+=((a.top.z-a.tip.z)*9-a.tv.z*1.5)*e,a.tip.x+=a.tv.x*e,a.tip.z+=a.tv.z*e,a.tip.y=a.top.y-Math.sqrt(Math.max(1,25-(a.tip.x-a.top.x)**2-(a.tip.z-a.top.z)**2)),this.tuft.position.copy(a.tip),this.tuft.rotation.set(-a.tv.z*.13,t*.6+a.tv.x*.1,ae(-a.tv.x*.16,-1.1,1.1),"ZXY");for(let h of a.f)h.h.rotation.z=h.b*(1+.06*Math.abs(a.tv.x))+Math.sin(t*7+h.ph)*.05*n.speed,h.m.u.uTime.value=t;let l=Pt().subVectors(a.top,a.tip),c=l.length();this.cord.scale.y=c,this.cord.position.copy(a.tip).addScaledVector(l,.5),this.cord.quaternion.setFromUnitVectors(Pt(0,1,0),l.divideScalar(c))}updateThread(e,t){let n=e.thread,i=n.p,s=.085,a=Pt(e.pos.x,.03,e.pos.z);if(!n.started){n.started=!0;let h=R(De);i.forEach((u,d)=>u.set(a.x+Math.cos(h+d*.09)*d*s*.8,.03,a.z+Math.sin(h+d*.09)*d*s*.8+Math.sin(d*.5)*.08))}i[0].copy(a);for(let h=1;h<n.n;h++){let u=Pt().subVectors(i[h],i[h-1]),d=u.length();d>s&&i[h].copy(i[h-1]).addScaledVector(u,s/d),i[h].y=.035}let o=n.m.geometry.attributes.position,l=n.m.geometry.attributes.normal,c=.036;for(let h=0;h<n.n;h++){let u=i[Math.max(0,h-1)],d=i[Math.min(n.n-1,h+1)],f=d.x-u.x,p=d.z-u.z,v=Math.hypot(f,p)||1;f/=v,p/=v;for(let g=0;g<n.R;g++){let m=g/n.R*De,_=Math.sin(m),w=Math.cos(m);l.setXYZ(h*n.R+g,-p*w,_,f*w),o.setXYZ(h*n.R+g,i[h].x-p*w*c,i[h].y+_*c,i[h].z+f*w*c)}}o.needsUpdate=l.needsUpdate=!0}poke(e,t,n){let i=this.onPlane(e,t,this.plane),s="";if(i)for(let o of this.balls){if(!o.on)continue;let l=this.ndc(o.pos);if(Math.hypot((l.x-e)*this.aspect,l.y-t)<o.r*.32+(n?.12:.02)){let h=Pt(o.pos.x-i.x,0,o.pos.z-i.z);h.length()<.05&&h.set(R(-1,1),0,-1),h.normalize(),o.v.addScaledVector(h,n?5.5:1.2),o.v.y+=o.bounce&&n?4:0,s=o.bounce?"bounce":"roll"}}let a=this.ndc(this.tuft.position);Math.hypot((a.x-e)*this.aspect,a.y-.15-t)<.32&&(this.wand.tv.x+=(a.x-e)*30+R(-3,3),this.wand.tv.z+=R(-4,2),n&&(s="bell")),n&&this.audio.sfx(s||"tap",{pan:e})}};var Gc=(r=0,e=0,t=0)=>new P(r,e,t),Ki=22,Wc=class extends Ft{async init(){let{scene:e}=this;this.exposure=1.1,this.bloom={strength:.55,radius:.85,threshold:.75},this.camera.fov=32,this.camera.position.set(0,0,10);let[t,n,i,s]=await Promise.all([un("/assets/backdrops/night.webp"),Xi("grass_medium_01",10471608,1.6),Zt("fern_02"),Zt("rock_moss_set_01")]);this.bg=Gr(t,this.camera,26,.9),e.add(this.bg),this.ambient(5207216,1056812,.5);let a=new Xt(10337520,.9);a.position.set(3,6,-3),e.add(a),this.set=[];let o=(p,v,g,m,_)=>{let w=new Re(p.geometry,p.material);w.userData={shared:!0,fx:v,k:R(De)},w.position.set(0,g,m),w.scale.setScalar(_),w.rotation.y=R(De),e.add(w),this.set.push(w)};for(let p=0;p<80;p++)o(st(n),R(-1.15,1.15),-3.15+R(-.2,.15),R(-3,2.4),R(4,8));for(let p=0;p<10;p++)o(st(i),st([-1,1])*R(.45,1.1),-3.05,R(-1.5,1.4),R(2.6,3.8));o(s[0],-.62,-3.3,.6,1.1),o(s[3],.72,-3.3,0,1.3),this.lamps=[0,1,2,3].map(()=>{let p=new Ls(13234250,0,5,1.7);return e.add(p),p});let l=Si(90,[14,8,6],.03,10405887,.25);this.motes=l,e.add(l);let c=pd(),h=26,u=new ot;this.tp=new Float32Array(h*Ki*3),this.ta=new Float32Array(h*Ki*2),u.setAttribute("position",new at(this.tp,3)),u.setAttribute("a",new at(this.ta,2)),this.trail=new Ui(u,new ut({transparent:!0,depthWrite:!1,blending:Jn,uniforms:{m:{value:c}},vertexShader:"attribute vec2 a; varying float v; void main(){ v=a.x; vec4 p=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*p; gl_PointSize=a.y*900./-p.z*projectionMatrix[1][1]*.3; }",fragmentShader:"uniform sampler2D m; varying float v; void main(){ gl_FragColor=vec4(vec3(.78,1.,.22)*v,texture2D(m,gl_PointCoord).a*v); }"})),this.trail.frustumCulled=!1,e.add(this.trail);let d=new ba(.014,.04,4,10).rotateZ(Math.PI/2),f=new Ta(.06,14);f.scale(1.4,.6,1),this.flies=Array.from({length:h},()=>{let p=new dt,v=new ss(new Di({map:c,color:11987002,blending:Jn,transparent:!0,depthWrite:!1})),g=new ss(new Di({map:c,color:16777215,blending:Jn,transparent:!0,depthWrite:!1}));g.material.color.setRGB(3,3.4,1.4),g.material.depthTest=!1,g.renderOrder=3;let m=new Re(d,new gt({color:789e3,roughness:.6})),_=new Re(f,new Ht({color:13624e3,transparent:!0,opacity:.05,side:xt,depthWrite:!1}));return _.position.y=.045,_.visible=!1,p.add(v,g,m,_),e.add(p),{g:p,halo:v,core:g,w:_,body:m,pos:Gc(R(-5,5),R(-2,2.6),R(-2.5,2)),v:Gc(),goal:Gc(),next:0,ph:R(De),rate:R(.5,1),b:0,flash:0,hist:[],on:!0}}),this.moths=await Promise.all([14208436,12562066].map(async(p,v)=>{let g=await jt(v?"checkerspot":"zebra",{roughness:.95,relief:.4,color:p,glow:.04});return g.material.color.multiplyScalar(.8),g.scale.setScalar(.85),e.add(g),{m:g,a:R(De),ph:0,r:R(1.6,2.6)}})),this.next=2}layout(){this.camera.position.z=this.aspect<1?12.5:10,this.half=this.view(this.camera.position.z).w/2,this.bg.fit(this.view(26),1.12);for(let e of this.set)e.position.x=e.userData.fx*Math.max(this.half,3)*(1+Math.max(0,-e.position.z)*.1);for(let e of this.flies)this.aim(e),e.pos.x=R(-this.half,this.half),e.hist.length=0}setLevel(e){super.setLevel(e),this.flies.forEach((t,n)=>{t.on=n<Math.round(e.count*26)}),this.moths.forEach((t,n)=>{t.on=e.id>2+n})}aim(e){e.goal.set(R(-this.half,this.half),R(-2.3,2.6),R(-2.6,2.4)),e.next=R(1.5,4.5)}update(e,t){let n=this.lv;this.bg.place(t,.15),this.motes.tick(t),this.camera.position.x=Math.sin(t*.1)*.3,this.camera.lookAt(0,0,0);for(let s of this.set)s.rotation.z=Math.sin(t*.8+s.userData.k)*.035;this.next-=e,this.next<0&&(this.next=R(3,8),this.audio.call(Math.random()<.7?"cricket":"frog",{pan:R(-.8,.8),vol:.5})),this.flies.forEach((s,a)=>{s.next-=e*n.speed,s.next<0&&(this.aim(s),R(0,1)<n.bold*.4&&(s.dash=.6)),s.dash=Math.max(0,(s.dash||0)-e),s.flash=Math.max(0,s.flash-e);let o=Gc().subVectors(s.goal,s.pos),l=o.length()+.4;o.multiplyScalar(.75*n.speed*(s.dash?3.6:1)/l*Math.min(1,l)),o.x+=Math.sin(t*1.3+s.ph)*.45,o.y+=Math.sin(t*1.9+s.ph*2)*.45,s.v.lerp(o,1-Math.exp(-2.6*e)),s.pos.addScaledVector(s.v,e);let c=Math.sin(t*s.rate*(.8+n.speed*.7)+s.ph),h=s.on?Math.max(ae((c+.25)*1.8,.02,1),s.flash>0?1.6:0):0;s.b=We(s.b,h,7,e),s.g.visible=s.b>.01,s.g.position.copy(s.pos),s.halo.scale.setScalar(.4+.6*s.b),s.halo.material.opacity=.32*s.b,s.core.scale.setScalar(.1+.13*s.b),s.core.material.opacity=Math.min(1,s.b),s.w.scale.y=Math.sin(t*90+a)*.5+.7,s.g.rotation.y=s.v.x>0?0:Math.PI,s.hist.unshift(s.pos.x,s.pos.y,s.pos.z,s.b),s.hist.length>Ki*4&&(s.hist.length=Ki*4);for(let u=0;u<Ki;u++){let d=Math.min(u*4,s.hist.length-4),f=(a*Ki+u)*3,p=1-u/Ki;this.tp[f]=s.hist[d],this.tp[f+1]=s.hist[d+1],this.tp[f+2]=s.hist[d+2],this.ta[(a*Ki+u)*2]=s.hist[d+3]*p*p*.3,this.ta[(a*Ki+u)*2+1]=.16*p}}),this.trail.geometry.attributes.position.needsUpdate=this.trail.geometry.attributes.a.needsUpdate=!0,this.flies.slice(0,this.lamps.length).forEach((s,a)=>{this.lamps[a].position.copy(s.pos),this.lamps[a].intensity=s.b*5});for(let s of this.moths)s.k=We(s.k||0,s.on?1:0,1,e),s.m.visible=s.k>.02,s.a+=e*.55*n.speed,s.ph+=e*De*6,s.m.position.set(Math.sin(s.a*1.3)*this.half*.75,.7+Math.sin(s.a*2.1)*1.3+Math.sin(s.ph*.5)*.1+(1-s.k)*6,Math.cos(s.a)*1.6),s.m.u.uFlap.value=.3+Math.sin(s.ph)*.95,s.m.rotation.set(-.6,Math.sin(s.a)*.5,-Math.cos(s.a*1.3)*.9)}poke(e,t,n){let i=0;for(let s of this.flies){let a=this.ndc(s.pos),o=(a.x-e)*this.aspect,l=a.y-t,c=Math.hypot(o,l);c<(n?.5:.25)&&(i++,s.flash=.8,s.v.x+=o/(c+.05)*4,s.v.y+=l/(c+.05)*4,s.goal.set(ae(s.pos.x+o*8,-this.half,this.half),ae(s.pos.y+l*6,-2.3,2.6),s.pos.z),s.next=1.5)}n&&this.audio.sfx(i?"chime":"rustle",{pan:e})}};var XM=[["squirrel","rustle"],["hummingbird","flutter"],["jellyfish","bubbles"],["turtle","bubbles"],["butterflies","flutter"],["fishschool","bubbles"]],qc=class extends Ft{async init(){this.exposure=1,this.list=Hr(XM),this.i=-1,this.layers=[],this.u={a:{value:null},b:{value:null},mixv:{value:0},asp:{value:1.78},t:{value:0},r:{value:Array.from({length:5},()=>new Xe(0,0,-9,0))}},this.quad=new Cn(new ut({uniforms:this.u,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 u; void main(){ u=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:`uniform sampler2D a,b; uniform float mixv,asp,t; uniform vec4 r[5]; varying vec2 u;
      vec3 lin(vec3 c){ return pow(c,vec3(2.2)); }
      void main(){ vec2 p=u; float hl=0.; for(int i=0;i<5;i++){ float g=t-r[i].z; if(g<1.8){ vec2 d=(u-r[i].xy)*vec2(asp,1.); float l=length(d),w=l-g*.55; float k=sin(w*48.)*exp(-w*w*160.)*exp(-g*2.1); p+=normalize(d+1e-4)*k*.02/vec2(asp,1.); hl+=k*.16; } }
        vec2 q=p-.5; float A=1.7778; if(asp>A) q.y*=A/asp; else q.x*=asp/A; q=q*.985+.5; vec3 c=mix(texture2D(a,q).rgb,texture2D(b,q).rgb,mixv); c+=hl; vec2 v=u-.5; c*=1.-.32*dot(v,v)*1.6; gl_FragColor=vec4(c,1.); }`})),this.fade=1,this.k=0,await this.next(!0)}async open([e]){let t=document.createElement("video");t.muted=!0,t.loop=!0,t.playsInline=!0,t.preload="auto",t.crossOrigin="anonymous",t.poster=`/assets/film/${e}.jpg`,t.src=`/assets/film/${e}.${t.canPlayType('video/mp4; codecs="avc1.42E01E"')?"mp4":"webm"}`,t.playbackRate=this.rate||1;let n=await new Promise(a=>{let o=setTimeout(()=>a(!1),9e3);t.oncanplay=()=>{clearTimeout(o),a(!0)},t.onerror=()=>{clearTimeout(o),a(!1)},t.load()}),i=n?null:await new Hi().loadAsync(`/assets/film/${e}.jpg`).catch(()=>null),s=n?new _a(t):i;return s&&(s.colorSpace=An,s.minFilter=s.magFilter=yt),n&&await t.play().catch(()=>{}),{v:t,tex:s}}async next(e){if(this.busy)return;this.busy=!0,this.i=(this.i+1)%this.list.length;let t=await this.open(this.list[this.i]);if(this.dead){this.close(t);return}this.layers.push(t),e?this.u.a.value=this.u.b.value=t.tex:(this.u.b.value=t.tex,this.fade=0),this.left=17/Math.sqrt(this.rate||1),this.busy=!1}close(e){e.v.pause(),e.v.removeAttribute("src"),e.v.load(),e.tex?.dispose()}setLevel(e){super.setLevel(e),this.rate=[.6,.8,1,1.25,1.5][e.id-1];for(let t of this.layers)t.v.playbackRate=this.rate}layout(){this.u.asp.value=this.aspect}update(e,t){if(this.u.t.value=t,this.left-=e,this.left<0&&(this.left=6,this.next()),this.fade<1&&(this.fade=Math.min(1,this.fade+e/1.4),this.u.mixv.value=this.fade*this.fade*(3-2*this.fade),this.fade===1))for(this.u.a.value=this.u.b.value,this.u.mixv.value=0;this.layers.length>1;)this.close(this.layers.shift());this.layers.at(-1)?.v.paused&&!document.hidden&&this.layers.at(-1).v.play().catch(()=>{})}render(e){let t=e.toneMapping;e.toneMapping=ln,this.quad.render(e),e.toneMapping=t}poke(e,t,n){if(!n)return;this.u.r.value[this.k=(this.k+1)%5].set((e+1)/2,(t+1)/2,this.time,0),this.audio.sfx(this.list[this.i][1],{pan:e})}dispose(){this.dead=!0,this.layers.forEach(e=>this.close(e)),this.quad.material.dispose(),this.quad.dispose()}};var Md=[{id:"garden",cls:Dc},{id:"reef",cls:Nc},{id:"laser",cls:Fc},{id:"mice",cls:Oc},{id:"pond",cls:Bc},{id:"meadow",cls:zc},{id:"crawlers",cls:Hc},{id:"toys",cls:Vc},{id:"fireflies",cls:Wc},{id:"cinema",cls:qc}];var YM={major:[0,2,4,7,9],lydian:[0,2,4,6,7,9,11],insen:[0,1,5,7,10],minor:[0,3,5,7,10],dorian:[0,2,3,5,7,9,10],mixo:[0,2,4,5,7,9,10]},Um={garden:{root:62,scale:"major",chords:[[0,4,7],[9,12,16],[5,9,12],[7,11,14]],lead:"guitar",arp:"guitar",beats:4,swing:.12,wind:.05},reef:{root:57,scale:"lydian",chords:[[0,4,7],[2,6,9],[-3,0,4],[0,4,11]],lead:"vibes",arp:"vibes",beats:4,swing:0,water:.09},laser:{root:57,scale:"minor",chords:[[0,3,7],[0,3,7],[5,8,12],[3,7,10]],lead:"vibes",arp:"pizz",beats:4,swing:.16,bassy:1},mice:{root:60,scale:"major",chords:[[0,4,7],[7,11,14],[9,12,16],[5,9,12]],lead:"pizz",arp:"pizz",beats:4,swing:.2,wind:.03},pond:{root:62,scale:"insen",chords:[[0,7,12],[5,10,12],[0,7,12],[-2,5,10]],lead:"koto",arp:"koto",beats:4,swing:0,water:.05},meadow:{root:65,scale:"major",chords:[[0,4,7],[5,9,12],[2,5,9],[7,11,14]],lead:"celesta",arp:"guitar",beats:3,swing:0,wind:.045},crawlers:{root:57,scale:"dorian",chords:[[0,3,7],[5,9,12],[0,3,7],[-2,2,5]],lead:"marimba",arp:"marimba",beats:4,swing:.1,bassy:1},toys:{root:60,scale:"major",chords:[[0,4,7],[9,12,16],[2,5,9],[7,11,14]],lead:"celesta",arp:"pizz",beats:4,swing:.24},fireflies:{root:57,scale:"dorian",chords:[[0,3,7],[-4,0,3],[3,7,10],[-2,2,5]],lead:"celesta",arp:"vibes",beats:4,swing:0,night:.02},cinema:{root:60,scale:"mixo",chords:[[0,4,7],[-2,2,5],[5,9,12],[0,4,7]],lead:"vibes",arp:"guitar",beats:4,swing:.08}},Sd=r=>440*2**((r-69)/12),bd=class{constructor(e,t){this.ctx=e,this.out=t,this.on=!1,this.buf={},this.noise=KM(e,2),this.level=3,this.live=new Set}start(e,t){this.stop(),this.s=Um[e]||Um.garden,this.level=t,this.bar=0,this.step=0,this.next=this.ctx.currentTime+.15,this.on=!0,this.bus=this.ctx.createGain(),this.bus.gain.value=0,this.bus.gain.linearRampToValueAtTime(1,this.ctx.currentTime+2.5),this.bus.connect(this.out),this.compose(),this.bed()}stop(){if(!this.bus)return;let e=this.bus,t=this.ctx.currentTime;this.on=!1,e.gain.cancelScheduledValues(t),e.gain.setTargetAtTime(0,t,.25),this.beds?.forEach(n=>n.stop(t+1.6)),this.beds=null,this.ctx.startRendering===void 0&&setTimeout(()=>e.disconnect(),2500),this.bus=null}setLevel(e){this.level=e}bed(){let e=this.ctx,t=this.s,n=(i,s,a,o,l="bandpass")=>{let c=e.createBufferSource();c.buffer=this.noise,c.loop=!0,c.playbackRate.value=o;let h=e.createBiquadFilter();h.type=l,h.frequency.value=i,h.Q.value=s;let u=e.createGain();u.gain.value=a;let d=e.createOscillator(),f=e.createGain();d.frequency.value=R(.05,.14),f.gain.value=a*.6,d.connect(f).connect(u.gain),c.connect(h).connect(u).connect(this.bus),c.start(),d.start(),this.beds.push(c,d)};this.beds=[],t.wind&&(n(420,.5,t.wind,.5),n(1800,.7,t.wind*.35,.9)),t.water&&(n(260,.4,t.water,.35,"lowpass"),n(900,1.4,t.water*.25,.7)),t.night&&n(3600,6,t.night,1)}compose(){let e=this.s.beats*2,t=this.level,n=[.22,.32,.45,.55,.62][t-1],i=4+Math.floor(R(3));this.motif=Array.from({length:e},(s,a)=>(i=ae(i+st([-2,-1,-1,0,1,1,2]),1,9),Math.random()<n+(a%2?-.08:.2)?i:null))}pump(e=this.ctx.currentTime+.35){if(this.on)for(;this.next<e;){let t=this.level,n=this.s,i=60/Vr(t).bpm,s=i/2,a=this.step,o=n.beats*2;this.play(a,this.next+(a%2?s*n.swing:0),i,t),this.next+=s,++this.step>=o&&(this.step=0,this.bar++,this.bar%8===0&&this.compose())}}play(e,t,n,i){let s=this.s,a=s.chords[(i<3?this.bar>>1:this.bar)%s.chords.length],o=YM[s.scale],l=s.root,c=n*s.beats,h=p=>p*R(.85,1.1);e===0&&(i>2||this.bar%2===0)&&this.pad(t,a.map(p=>l-12+p),c*(i<3?2:1),[.05,.048,.04,.032,.028][i-1]);let u=this.motif[(e+(this.bar%4===3?2:0))%this.motif.length],d=this.bar%4===2&&i<4;if(u!==null&&!d){let p=u+(this.bar%4===1&&e>3?1:0);this.note(s.lead,t,l+12*Math.floor(p/o.length)+o[p%o.length],h(.2),R(-.3,.3))}i>=2&&(e===0||i>2&&e===s.beats||i>3&&e===Fm(s)-1||s.bassy&&i>2&&e===3)&&this.bass(t,l-24+a[e===Fm(s)-1?2:0],n*(i>3?.8:1.5),h(.2)),(i===1?e%4===2:i!==2||e%2===0)&&!(i>2&&e%4===0&&u!==null)&&this.note(s.arp,t,l-12+a[[0,1,2,1][e%4]]+(i>3&&e%4===3?12:0),h(i<3?.09:.075),e%2?.45:-.45),i>=4&&this.note(s.arp,t+n/4,l+a[(e+this.bar)%3],h(.045),-.2),i>=3&&(this.hat(t,h(e%2?.035:.018)),(e===0||i>3&&e===s.beats)&&this.kick(t,h(i>3?.32:.2)),i>3&&s.beats===4&&e%4===2&&this.brush(t,h(.09))),i>=5&&(this.hat(t+n/4,h(.02)),(e===3||e===5)&&this.kick(t,h(.2)),e===7&&this.brush(t+n/4,h(.05)))}sample(e){if(this.buf[e])return this.buf[e];let t=this.ctx.sampleRate,n=262,i=Math.floor(t*2.2),s=this.ctx.createBuffer(1,i,t),a=s.getChannelData(0);if(e==="guitar"||e==="koto"||e==="pizz"){let l=Math.round(t/n),c=new Float32Array(l),h={guitar:.9965,koto:.9978,pizz:.975}[e],u={guitar:.42,koto:.72,pizz:.3}[e],d=0;for(let m=0;m<l;m++)d+=(Math.random()*2-1-d)*u,c[m]=d;let f=Math.floor(l*.18),p=c.slice();for(let m=0;m<l;m++)c[m]=p[m]-p[(m+l-f)%l]*.8;let v=c.reduce((m,_)=>m+_,0)/l;for(let m=0;m<l;m++)c[m]-=v;let g=0;for(let m=0;m<i;m++){let _=m%l,w=c[_],T=c[(_+1)%l];g=w,c[_]=(w*.5+T*.5)*h,a[m]=g}}else{let l={vibes:[[1,1,1.6],[4,.22,.5],[9.6,.05,.12]],celesta:[[1,1,1.1],[2,.18,.7],[4.05,.3,.3],[6.8,.07,.1]],marimba:[[1,1,.42],[3.93,.3,.12],[9.2,.12,.04]]}[e];for(let c=0;c<i;c++){let h=c/t,u=0;for(let[d,f,p]of l)u+=f*Math.sin(6.28318*n*d*h)*Math.exp(-h/p);a[c]=u*Math.min(1,h*900)*(e==="vibes"?1+.16*Math.sin(h*31):1)}}let o=0;for(let l=0;l<i;l++)o=Math.max(o,Math.abs(a[l]));for(let l=0;l<i;l++)a[l]=a[l]/o*Math.min(1,(i-l)/(t*.2));return this.buf[e]=s}note(e,t,n,i,s){let a=this.ctx,o=a.createBufferSource(),l=a.createGain(),c=a.createStereoPanner();o.buffer=this.sample(e),o.playbackRate.value=Sd(n)/262,l.gain.value=i*(e==="pizz"||e==="marimba"?1.35:1),c.pan.value=s,o.connect(l).connect(c).connect(this.bus),o.start(t)}pad(e,t,n,i){let s=this.ctx,a=s.createBiquadFilter(),o=s.createGain();a.type="lowpass",a.frequency.setValueAtTime(380,e),a.frequency.linearRampToValueAtTime(950,e+n*.5),a.frequency.linearRampToValueAtTime(420,e+n+1),o.gain.setValueAtTime(0,e),o.gain.linearRampToValueAtTime(i,e+Math.min(1.4,n*.4)),o.gain.setValueAtTime(i,e+n*.8),o.gain.linearRampToValueAtTime(0,e+n+1),a.connect(o).connect(this.bus);for(let l of t)for(let c of[-6,5]){let h=s.createOscillator();h.type="sawtooth",h.frequency.value=Sd(l),h.detune.value=c,h.connect(a),h.start(e),h.stop(e+n+1.1)}}bass(e,t,n,i){let s=this.ctx,a=s.createGain(),o=s.createOscillator(),l=s.createOscillator(),c=s.createGain();o.type="sine",l.type="triangle",o.frequency.value=l.frequency.value=Sd(t+12),c.gain.value=.35,a.gain.setValueAtTime(0,e),a.gain.linearRampToValueAtTime(i,e+.015),a.gain.setTargetAtTime(0,e+n*.5,n*.25),o.connect(a),l.connect(c).connect(a),a.connect(this.bus),o.start(e),l.start(e),o.stop(e+n*2),l.stop(e+n*2)}kick(e,t){let n=this.ctx,i=n.createOscillator(),s=n.createGain();i.frequency.setValueAtTime(130,e),i.frequency.exponentialRampToValueAtTime(48,e+.09),s.gain.setValueAtTime(t,e),s.gain.exponentialRampToValueAtTime(.001,e+.26),i.connect(s).connect(this.bus),i.start(e),i.stop(e+.3)}hit(e,t,n,i,s,a){let o=this.ctx,l=o.createBufferSource(),c=o.createBiquadFilter(),h=o.createGain();l.buffer=this.noise,c.type=a,c.frequency.value=n,c.Q.value=i,h.gain.setValueAtTime(t,e),h.gain.exponentialRampToValueAtTime(8e-4,e+s),l.connect(c).connect(h).connect(this.bus),l.start(e,R(1.2),s+.05)}hat(e,t){this.hit(e,t,7200,.8,.055,"highpass")}brush(e,t){this.hit(e,t,1900,.7,.16,"bandpass")}},Fm=r=>r.beats*2;function KM(r,e){let t=r.createBuffer(1,r.sampleRate*e,r.sampleRate),n=t.getChannelData(0);for(let i=0;i<n.length;i++)n[i]=Math.random()*2-1;return t}function ZM(r,e=2.4){let t=r.sampleRate*e,n=r.createBuffer(2,t,r.sampleRate);for(let i=0;i<2;i++){let s=n.getChannelData(i),a=0;for(let o=0;o<t;o++){let l=o/t;a+=(Math.random()*2-1-a)*(.55-.42*l),s[o]=a*(1-l)**3.2*Math.min(1,o/300)}}return n}var km={flap:(r,e,t)=>{for(let n=0;n<6;n++)r.n(e+n*.075,.06,t*(.5-n*.05),700+R(300),.8,"bandpass",350)},flutter:(r,e,t)=>{for(let n=0;n<9;n++)r.n(e+n*.045,.04,t*.16,1500+R(700),1,"bandpass",900)},land:(r,e,t)=>{r.n(e,.07,t*.4,1400,.8,"bandpass",500),r.o(e,.06,t*.22,190,110)},peck:(r,e,t)=>{for(let n=0;n<3;n++)r.o(e+n*.1,.03,t*.35,900,420,"triangle"),r.n(e+n*.1,.02,t*.3,2600,1.2)},bubbles:(r,e,t)=>{for(let n=0;n<9;n++){let i=R(380,1100);r.o(e+n*R(.035,.06),.07,t*.22,i,i*1.75)}},plop:(r,e,t)=>{r.o(e,.13,t*.6,260,760),r.o(e+.07,.1,t*.3,480,1100),r.n(e,.25,t*.2,1300,.7,"bandpass",500)},swish:(r,e,t)=>{r.n(e,.32,t*.4,500,1.1,"bandpass",1500,.1),r.o(e+.05,.1,t*.12,320,620)},zip:(r,e,t)=>{r.o(e,.16,t*.16,700,1900,"triangle"),r.n(e,.14,t*.22,2400,1.6,"bandpass",4200,.03)},catch:(r,e,t)=>{[0,4,7,12].forEach((n,i)=>r.bell(e+i*.065,880*2**(n/12),t*.2,.5)),r.n(e,.05,t*.4,500,.8,"lowpass")},rustle:(r,e,t)=>{for(let n=0;n<7;n++)r.n(e+n*R(.03,.06),R(.04,.1),t*R(.08,.24),R(2200,5200),.8)},scurry:(r,e,t)=>{for(let n=0;n<12;n++)r.n(e+n*.042+R(.008),.018,t*R(.15,.32),R(1500,3e3),2)},scratch:(r,e,t)=>{for(let n=0;n<4;n++)r.n(e+n*.11,.09,t*.25,2600,2.2,"bandpass",3800,.03)},squeak:(r,e,t)=>{let n=e;for(let i=0,s=st([1,2,3]);i<s;i++){let a=R(2500,3300),o=R(.05,.1);r.o(n,o,t*.16,a,a*R(1.1,1.35)),r.o(n,o,t*.05,a*2,a*2.4),n+=o+R(.03,.07)}},buzz:(r,e,t)=>{r.buzz(e,R(.45,.8),t*.13,R(180,215))},tap:(r,e,t)=>{r.o(e,.07,t*.4,210,120,"triangle"),r.n(e,.03,t*.2,1200,1)},bounce:(r,e,t)=>{r.o(e,.09,t*.55,420,230,"triangle"),r.n(e,.02,t*.3,2e3,1)},roll:(r,e,t)=>{r.n(e,.7,t*.35,260,.9,"lowpass",160,.2)},bell:(r,e,t)=>{for(let n=0;n<4;n++)r.bell(e+n*.07+R(.02),R(2100,2700),t*.13,.4)},chime:(r,e,t)=>{[0,5,9,12,16].forEach((n,i)=>r.bell(e+i*.08,784*2**(n/12),t*.13,1.1))},click:(r,e,t)=>{r.o(e,.05,t*.25,620,480,"triangle")}},yE=Object.keys(km);function jM(r,e,t){return{o(n,i,s,a,o,l="sine"){let c=r.createOscillator(),h=r.createGain();c.type=l,c.frequency.setValueAtTime(a,n),c.frequency.exponentialRampToValueAtTime(o,n+i),h.gain.setValueAtTime(0,n),h.gain.linearRampToValueAtTime(s,n+Math.min(.008,i*.2)),h.gain.exponentialRampToValueAtTime(8e-4,n+i*1.3),c.connect(h).connect(t),c.start(n),c.stop(n+i*1.4)},n(n,i,s,a,o=1,l="bandpass",c=a,h=.004){let u=r.createBufferSource(),d=r.createBiquadFilter(),f=r.createGain();u.buffer=e,d.type=l,d.Q.value=o,d.frequency.setValueAtTime(a,n),d.frequency.exponentialRampToValueAtTime(c,n+i),f.gain.setValueAtTime(0,n),f.gain.linearRampToValueAtTime(s*2.2,n+h),f.gain.exponentialRampToValueAtTime(8e-4,n+i+h),u.connect(d).connect(f).connect(t),u.start(n,R(1),i+h+.05)},bell(n,i,s,a){for(let[o,l,c]of[[1,1,1],[2.76,.4,.5],[5.4,.16,.25]])this.o(n,a*c,s*l,i*o,i*o*.999)},buzz(n,i,s,a){let o=r.createOscillator(),l=r.createBiquadFilter(),c=r.createGain();o.type="sawtooth",o.frequency.setValueAtTime(a,n),o.frequency.linearRampToValueAtTime(a*1.22,n+i*.35),o.frequency.linearRampToValueAtTime(a*.9,n+i),l.type="bandpass",l.frequency.value=900,l.Q.value=.6,c.gain.setValueAtTime(0,n),c.gain.linearRampToValueAtTime(s,n+.06),c.gain.linearRampToValueAtTime(0,n+i),o.connect(l).connect(c).connect(t),o.start(n),o.stop(n+i+.02)}}}function $M(r,e,t,n,i,{pan:s=0,vol:a=1}={}){let o=r.createStereoPanner();return o.pan.value=ae(s,-1,1)*.8,o.connect(t),km[n]?.(jM(r,e,o),i,a),o}function JM(r){let e=r.createGain(),t=r.createDynamicsCompressor(),n=r.createGain(),i=r.createGain(),s=r.createConvolver(),a=r.createGain(),o=r.createGain(),l=r.createBiquadFilter();return l.type="lowpass",l.frequency.value=11e3,t.threshold.value=-14,t.ratio.value=4,s.buffer=ZM(r),a.gain.value=.28,o.gain.value=.16,n.connect(e),i.connect(e),n.connect(a).connect(s),i.connect(o).connect(s),s.connect(e),e.connect(l).connect(t).connect(r.destination),{master:e,music:n,fx:i}}var Xc=class{constructor(){this.vol={music:.35,sfx:.45},this.muted=!1,this.files=new Map,this.last={}}unlock(){if(!this.ctx){let e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e({latencyHint:"interactive"}),Object.assign(this,JM(this.ctx)),this.m=new bd(this.ctx,this.music),this.noise=this.m.noise,this.apply(),this.timer=setInterval(()=>this.m.pump(this.ctx.currentTime+(document.hidden?1.6:.35)),90)}if(this.ctx.state!=="running"&&this.ctx.resume().catch(()=>{}),this.want){let e=this.want;this.want=null,this.play(...e)}}apply(){if(!this.ctx)return;let e=this.ctx.currentTime,t=n=>n*n*2;this.music.gain.setTargetAtTime(t(this.vol.music)*1.6,e,.05),this.fx.gain.setTargetAtTime(t(this.vol.sfx)*1.9,e,.05),this.master.gain.setTargetAtTime(this.muted?0:1,e,.05)}play(e,t){if(!this.ctx){this.want=[e,t];return}this.m.start(e,t)}setLevel(e){this.want&&(this.want[1]=e),this.m?.setLevel(e)}stop(){this.want=null,this.m?.stop()}pause(e){this.ctx&&(e?this.ctx.suspend():this.ctx.resume()).catch(()=>{})}get live(){return this.ctx?.state==="running"&&!this.muted&&this.vol.sfx>0}sfx(e,t={}){if(!this.live)return;let n=this.ctx.currentTime;if(n-(this.last[e]??-1)<.07)return;this.last[e]=n;let i=$M(this.ctx,this.noise,this.fx,e,n+.005,t);setTimeout(()=>i.disconnect(),3e3)}async call(e,{pan:t=0,rate:n=1,vol:i=.8}={}){if(!this.live)return;let s=`/assets/audio/${e}${1+Math.floor(Math.random()*2)}.mp3`,a=this.files.get(s);a||(a=fetch(s).then(u=>u.arrayBuffer()).then(u=>this.ctx.decodeAudioData(u)).catch(()=>null),this.files.set(s,a));let o=await a;if(!o||!this.live)return;let l=this.ctx.createBufferSource(),c=this.ctx.createGain(),h=this.ctx.createStereoPanner();l.buffer=o,l.playbackRate.value=n,c.gain.value=i*.8,h.pan.value=ae(t,-1,1)*.8,l.connect(c).connect(h).connect(this.fx),l.start(),l.onended=()=>h.disconnect()}};function Me(r,e={},...t){let n=document.createElement(r);for(let[i,s]of Object.entries(e))s!=null&&(i.startsWith("on")?n.addEventListener(i.slice(2),s):i==="class"?n.className=s:i in n&&i!=="list"?n[i]=s:n.setAttribute(i,s));return n.append(...t.flat(1/0).filter(i=>i!=null&&i!==!1)),n}var Om="http://www.w3.org/2000/svg";function Td(r,e,...t){let n=document.createElementNS(Om,"svg");n.setAttribute("viewBox",r),e&&n.setAttribute("class",e),n.setAttribute("aria-hidden","true");for(let i of t){let s=document.createElementNS(Om,"path");s.setAttribute("d",i),n.append(s)}return n}var Bm=()=>Td("0 0 100 100","paw","M50 47c15 0 27 17 27 31c0 10-9 13-16 11c-7-2-15-2-22 0c-7 2-16-1-16-11c0-14 12-31 27-31z","M34 8c7-1 12 7 13 17c1 9-3 16-9 16c-7 1-12-7-13-16c-1-10 3-17 9-17z","M66 8c6 0 10 7 9 17c-1 9-6 17-13 16c-6 0-10-7-9-16c1-10 6-18 13-17z","M12 33c6-3 13 2 17 10c3 8 2 15-4 18c-6 2-13-3-16-11c-3-7-2-14 3-17z","M88 33c5 3 6 10 3 17c-3 8-10 13-16 11c-6-3-7-10-4-18c4-8 11-13 17-10z");var QM=[3,3,4,4,2,3,4,3,2,3],Yc=class{constructor(e){this.app=e,this.i=-1,this.on=!1,this.timers=new Set}later(e,t){let n=setTimeout(()=>{this.timers.delete(n),this.on&&t()},e);this.timers.add(n)}start(e=0){this.on=!0,this.i=e-1,this.next()}stop(){this.on=!1,this.timers.forEach(clearTimeout),this.timers.clear()}async next(){this.i++;let e=this.app.ids,t=e[this.i%e.length];if(!(!await this.app.show(t,QM[this.i%e.length])||!this.on)){for(let n=0;n<4;n++)this.later(3600+n*2700+R(700),()=>this.paw());this.later(15500,()=>this.next())}}target(){let e=this.app.stage.current;if(!e)return null;if(e.dots){let n=e.dots.find(i=>i.vis>.5);if(n)return[n.p.x/e.W,n.p.y/e.H]}let t=(e.flock||e.fish||e.bugs||e.mice||e.balls||e.flies||[]).map(n=>n.root||n.m||n.g).filter(n=>n?.visible).map(n=>{let i=e.ndc(n.position);return[i.x,i.y]}).filter(([n,i])=>Math.abs(n)<.85&&Math.abs(i)<.8);return t.length?st(t):null}paw(){let e=this.target()||[R(-.6,.6),R(-.5,.5)],t=(ae(e[0],-.9,.9)+1)/2,n=(1-ae(e[1],-.9,.9))/2,i=Bm();i.style.left=`${t*100}%`,i.style.top=`${n*100}%`,i.style.setProperty("--r",`${R(-28,28)}deg`),this.app.ui.append(i),setTimeout(()=>i.remove(),1200),this.later(120,()=>this.app.stage.paw(t,n,!0))}};var oo={tagline:"Living pictures for curious cats",scenes:{garden:["Garden birds","Small birds land, sing and take off from a mossy log."],reef:["Coral reef","Bright fish glide between corals and bubbles."],laser:["Laser dot","The red dot, over a sunlit wooden floor."],mice:["Woodland mice","Furry rodents scurry, sniff and nibble an apple."],pond:["Koi pond","Koi under rippling water. A paw makes waves."],meadow:["Butterfly meadow","Butterflies flutter from flower to flower."],crawlers:["Creepy crawlers","Beetles, ladybirds, flies and a gecko on old boards."],toys:["Toy box","Yarn balls, bouncing balls and a feather wand."],fireflies:["Firefly night","Slow lights in the dark, crickets and frogs."],cinema:["Cat cinema","Real film of a squirrel, a hummingbird, a turtle and more."]},levels:["Doze","Calm","Playful","Hunt","Zoomies"],intensity:"Intensity",demo:"Demo",settings:"Settings",help:"Help",fullscreen:"Full screen",credits:"Credits",close:"Close",language:"Language",music:"Music",effects:"Sound effects",session:"Session length",minutes:"{n} min",endless:"No limit",rotate:"Change scene",never:"Never",every:"Every {n} min",quality:"Picture quality",qualities:["Automatic","Low","High","Ultra"],lock:"Paw lock",lockHelp:"Paws and stray keys cannot leave the scene.",reset:"Restore defaults",hintLock:"Hold the corner button for two seconds to leave.",hintFree:"Press the corner button to leave.",leave:"Leave",loading:"Loading",failed:"This scene could not be loaded. Check the connection and try again.",noWebgl:"This browser cannot show 3D graphics. Update it or turn on hardware acceleration.",napTitle:"Time for a nap",napText:"The session is over. Finish with a treat or a toy your cat can really catch.",again:"Play again",home:"All scenes",demoEnd:"Touch anywhere to stop the demo",helpIntro:"Pick a scene, put the screen where your cat can see it, and step back.",helpItems:[["Get started","Choose a language with the flags at the top, set the intensity, then pick a scene. It fills the whole screen and the controls disappear."],["Intensity","Doze shows a few slow animals with quiet music. Zoomies is fast, busy and loud. Start low with kittens, old cats and nervous cats, and raise it if your cat stays interested."],["When a paw lands","Animals react to touch: birds fly up, fish scatter, water ripples, the laser dot slips away. There is no score and nothing to win."],["Leaving a scene","Hold the button in the top corner for two seconds. On a keyboard or remote, press Esc or Back. Paw lock can be turned off in Settings."],["On a TV","Open the page in the TV browser, or cast or connect a computer. The arrow keys move between scenes and OK starts one."],["Keyboard","With paw lock off: 1 to 5 set the intensity, the arrow keys change scene, M mutes and F toggles full screen."],["Keep it safe","Stay nearby. Secure the screen so it cannot tip over, and use a screen protector on tablets. Trim sharp claws. Stop if your cat seems stressed: flat ears, a lashing tail, panting or hiding."],["The laser dot","A dot that can never be caught can frustrate a cat. Keep it short and finish with a real toy or a treat."],["How long","Five to fifteen minutes at a time is plenty. Set a session length and the scene winds down by itself."],["Sound","Cats hear much better than people. Keep the volume lower than you would choose for yourself."],["If it stutters","Set picture quality to Low, close other tabs and check that hardware acceleration is on."],["Privacy","No accounts, no cookies, no tracking. Settings are stored only in this browser."]],creditsText:"The animals are real photographs, scans and film, shared by generous people."};var zm={tagline:"Levande bilder f\xF6r nyfikna katter",scenes:{garden:["Tr\xE4dg\xE5rdsf\xE5glar","Sm\xE5f\xE5glar landar, sjunger och lyfter fr\xE5n en mossig stock."],reef:["Korallrev","F\xE4rgstarka fiskar glider mellan koraller och bubblor."],laser:["Laserprick","Den r\xF6da pricken, p\xE5 ett solbelyst tr\xE4golv."],mice:["Skogsm\xF6ss","Lurviga gnagare kilar, nosar och knaprar p\xE5 ett \xE4pple."],pond:["Koidamm","Koi under krusat vatten. En tass g\xF6r v\xE5gor."],meadow:["Fj\xE4rils\xE4ng","Fj\xE4rilar fladdrar fr\xE5n blomma till blomma."],crawlers:["Sm\xE5kryp","Skalbaggar, nyckelpigor, flugor och en gecko p\xE5 gamla br\xE4dor."],toys:["Leksaksl\xE5dan","Garnnystan, studsande bollar och en fj\xE4dervippa."],fireflies:["Eldflugenatt","L\xE5ngsamma ljus i m\xF6rkret, syrsor och grodor."],cinema:["Kattbio","Riktig film med ekorre, kolibri, sk\xF6ldpadda och mer."]},levels:["Slummer","Lugn","Lekfull","Jakt","Racerkatt"],intensity:"Intensitet",demo:"Demo",settings:"Inst\xE4llningar",help:"Hj\xE4lp",fullscreen:"Helsk\xE4rm",credits:"Tack till",close:"St\xE4ng",language:"Spr\xE5k",music:"Musik",effects:"Ljudeffekter",session:"Passets l\xE4ngd",minutes:"{n} min",endless:"Ingen gr\xE4ns",rotate:"Byt scen",never:"Aldrig",every:"Var {n}:e minut",quality:"Bildkvalitet",qualities:["Automatisk","L\xE5g","H\xF6g","Ultra"],lock:"Tassl\xE5s",lockHelp:"Tassar och vilsna tangenter kan inte l\xE4mna scenen.",reset:"\xC5terst\xE4ll standard",hintLock:"H\xE5ll in h\xF6rnknappen i tv\xE5 sekunder f\xF6r att l\xE4mna.",hintFree:"Tryck p\xE5 h\xF6rnknappen f\xF6r att l\xE4mna.",leave:"L\xE4mna",loading:"Laddar",failed:"Scenen kunde inte laddas. Kontrollera anslutningen och f\xF6rs\xF6k igen.",noWebgl:"Webbl\xE4saren kan inte visa 3D-grafik. Uppdatera den eller sl\xE5 p\xE5 h\xE5rdvaruacceleration.",napTitle:"Dags f\xF6r en tupplur",napText:"Passet \xE4r slut. Avsluta med en godbit eller en leksak som katten verkligen kan f\xE5nga.",again:"Spela igen",home:"Alla scener",demoEnd:"Tryck var som helst f\xF6r att stoppa demon",helpIntro:"V\xE4lj en scen, st\xE4ll sk\xE4rmen d\xE4r katten ser den och ta ett steg tillbaka.",helpItems:[["Kom ig\xE5ng","V\xE4lj spr\xE5k med flaggorna h\xF6gst upp, st\xE4ll in intensiteten och v\xE4lj en scen. Den fyller hela sk\xE4rmen och kontrollerna f\xF6rsvinner."],["Intensitet","Slummer visar f\xE5, l\xE5ngsamma djur med stilla musik. Racerkatt \xE4r snabbt, livligt och h\xF6gljutt. B\xF6rja l\xE5gt med kattungar, gamla och \xE4ngsliga katter och \xF6ka om katten \xE4r fortsatt intresserad."],["N\xE4r en tass landar","Djuren reagerar p\xE5 ber\xF6ring: f\xE5glar flyger upp, fiskar skingras, vattnet krusas och laserpricken smiter. Det finns inga po\xE4ng och inget att vinna."],["L\xE4mna en scen","H\xE5ll in knappen i \xF6vre h\xF6rnet i tv\xE5 sekunder. Med tangentbord eller fj\xE4rrkontroll trycker du Esc eller Bak\xE5t. Tassl\xE5set kan st\xE4ngas av i Inst\xE4llningar."],["P\xE5 en TV","\xD6ppna sidan i TV:ns webbl\xE4sare, eller casta eller anslut en dator. Piltangenterna flyttar mellan scener och OK startar."],["Tangentbord","Med tassl\xE5set av: 1 till 5 st\xE4ller intensiteten, piltangenterna byter scen, M st\xE4nger av ljudet och F v\xE4xlar helsk\xE4rm."],["S\xE4kerhet","Stanna i n\xE4rheten. S\xE4kra sk\xE4rmen s\xE5 att den inte kan v\xE4lta och anv\xE4nd sk\xE4rmskydd p\xE5 surfplattor. Klipp vassa klor. Avbryt om katten verkar stressad: bak\xE5tstrukna \xF6ron, piskande svans, fl\xE4mtning eller om den g\xF6mmer sig."],["Laserpricken","En prick som aldrig g\xE5r att f\xE5nga kan g\xF6ra katten frustrerad. H\xE5ll det kort och avsluta med en riktig leksak eller en godbit."],["Hur l\xE4nge","Fem till femton minuter \xE5t g\xE5ngen r\xE4cker gott. St\xE4ll in en l\xE4ngd s\xE5 varvar scenen ner av sig sj\xE4lv."],["Ljud","Katter h\xF6r mycket b\xE4ttre \xE4n m\xE4nniskor. Ha l\xE4gre volym \xE4n du sj\xE4lv skulle v\xE4lja."],["Om det hackar","S\xE4tt bildkvaliteten till L\xE5g, st\xE4ng andra flikar och kontrollera att h\xE5rdvaruacceleration \xE4r p\xE5."],["Integritet","Inga konton, inga kakor, ingen sp\xE5rning. Inst\xE4llningarna sparas bara i den h\xE4r webbl\xE4saren."]],creditsText:"Djuren \xE4r riktiga fotografier, skanningar och filmer som gener\xF6sa m\xE4nniskor har delat med sig av."};var Hm={tagline:"Levende bilder for nysgjerrige katter",scenes:{garden:["Hagefugler","Sm\xE5fugler lander, synger og letter fra en mosegrodd stokk."],reef:["Korallrev","Fargerike fisker glir mellom koraller og bobler."],laser:["Laserprikk","Den r\xF8de prikken, p\xE5 et solbelyst tregulv."],mice:["Skogsmus","Lodne gnagere piler, snuser og gnager p\xE5 et eple."],pond:["Koidam","Koi under kruset vann. En pote lager b\xF8lger."],meadow:["Sommerfugleng","Sommerfugler flagrer fra blomst til blomst."],crawlers:["Sm\xE5kryp","Biller, marih\xF8ner, fluer og en gekko p\xE5 gamle planker."],toys:["Lekekassen","Garnn\xF8ster, sprettende baller og en fj\xE6rstav."],fireflies:["Ildfluenatt","Langsomme lys i m\xF8rket, sirisser og frosker."],cinema:["Kattekino","Ekte film av ekorn, kolibri, skilpadde og mer."]},levels:["D\xF8s","Rolig","Leken","Jakt","Raptus"],intensity:"Intensitet",demo:"Demo",settings:"Innstillinger",help:"Hjelp",fullscreen:"Fullskjerm",credits:"Takk til",close:"Lukk",language:"Spr\xE5k",music:"Musikk",effects:"Lydeffekter",session:"\xD8ktens lengde",minutes:"{n} min",endless:"Ingen grense",rotate:"Bytt scene",never:"Aldri",every:"Hvert {n}. minutt",quality:"Bildekvalitet",qualities:["Automatisk","Lav","H\xF8y","Ultra"],lock:"Potel\xE5s",lockHelp:"Poter og tilfeldige taster kan ikke forlate scenen.",reset:"Gjenopprett standard",hintLock:"Hold inne hj\xF8rneknappen i to sekunder for \xE5 g\xE5 ut.",hintFree:"Trykk p\xE5 hj\xF8rneknappen for \xE5 g\xE5 ut.",leave:"G\xE5 ut",loading:"Laster",failed:"Scenen kunne ikke lastes. Sjekk tilkoblingen og pr\xF8v igjen.",noWebgl:"Nettleseren kan ikke vise 3D-grafikk. Oppdater den eller sl\xE5 p\xE5 maskinvareakselerasjon.",napTitle:"P\xE5 tide med en lur",napText:"\xD8kten er over. Avslutt med en godbit eller en leke katten faktisk kan fange.",again:"Spill igjen",home:"Alle scener",demoEnd:"Trykk hvor som helst for \xE5 stoppe demoen",helpIntro:"Velg en scene, sett skjermen der katten ser den, og ta et skritt tilbake.",helpItems:[["Kom i gang","Velg spr\xE5k med flaggene \xF8verst, still inn intensiteten og velg en scene. Den fyller hele skjermen, og kontrollene forsvinner."],["Intensitet","D\xF8s viser f\xE5, langsomme dyr med stille musikk. Raptus er raskt, travelt og h\xF8yt. Begynn lavt med kattunger, gamle og engstelige katter, og \xF8k hvis katten fortsatt er interessert."],["N\xE5r en pote lander","Dyrene reagerer p\xE5 ber\xF8ring: fugler flyr opp, fisk sprer seg, vannet kruser seg og laserprikken smetter unna. Det er ingen poeng og ingenting \xE5 vinne."],["Forlate en scene","Hold inne knappen i \xF8vre hj\xF8rne i to sekunder. Med tastatur eller fjernkontroll trykker du Esc eller Tilbake. Potel\xE5sen kan sl\xE5s av i Innstillinger."],["P\xE5 TV","\xC5pne siden i TV-ens nettleser, eller cast eller koble til en datamaskin. Piltastene flytter mellom scener, og OK starter."],["Tastatur","Med potel\xE5sen av: 1 til 5 stiller intensiteten, piltastene bytter scene, M demper lyden og F sl\xE5r fullskjerm av og p\xE5."],["Trygg bruk","Bli i n\xE6rheten. Sikre skjermen s\xE5 den ikke kan velte, og bruk skjermbeskytter p\xE5 nettbrett. Klipp skarpe kl\xF8r. Stopp hvis katten virker stresset: flate \xF8rer, piskende hale, pesing eller gjemming."],["Laserprikken","En prikk som aldri kan fanges, kan frustrere katten. Hold det kort, og avslutt med en ekte leke eller en godbit."],["Hvor lenge","Fem til femten minutter om gangen er nok. Velg en lengde, s\xE5 roer scenen seg ned av seg selv."],["Lyd","Katter h\xF8rer mye bedre enn mennesker. Hold volumet lavere enn du selv ville valgt."],["Hvis det hakker","Sett bildekvaliteten til Lav, lukk andre faner og sjekk at maskinvareakselerasjon er p\xE5."],["Personvern","Ingen kontoer, ingen informasjonskapsler, ingen sporing. Innstillingene lagres bare i denne nettleseren."]],creditsText:"Dyrene er ekte fotografier, skanninger og filmer som gener\xF8se mennesker har delt."};var Vm={tagline:"Levende billeder til nysgerrige katte",scenes:{garden:["Havefugle","Sm\xE5fugle lander, synger og letter fra en moskl\xE6dt stamme."],reef:["Koralrev","Farvestr\xE5lende fisk glider mellem koraller og bobler."],laser:["Laserprik","Den r\xF8de prik p\xE5 et solbeskinnet tr\xE6gulv."],mice:["Skovmus","Pelsede gnavere piler, snuser og gnaver af et \xE6ble."],pond:["Koidam","Koi under kruset vand. En pote laver b\xF8lger."],meadow:["Sommerfugleeng","Sommerfugle flagrer fra blomst til blomst."],crawlers:["Sm\xE5kryb","Biller, marieh\xF8ns, fluer og en gekko p\xE5 gamle br\xE6dder."],toys:["Legekassen","Garnn\xF8gler, hoppende bolde og en fjerstav."],fireflies:["Ildfluenat","Langsomme lys i m\xF8rket, f\xE5rekyllinger og fr\xF8er."],cinema:["Kattebio","Rigtig film med egern, kolibri, skildpadde og mere."]},levels:["D\xF8s","Rolig","Legesyg","Jagt","Fuld fart"],intensity:"Intensitet",demo:"Demo",settings:"Indstillinger",help:"Hj\xE6lp",fullscreen:"Fuld sk\xE6rm",credits:"Tak til",close:"Luk",language:"Sprog",music:"Musik",effects:"Lydeffekter",session:"Sessionens l\xE6ngde",minutes:"{n} min",endless:"Ingen gr\xE6nse",rotate:"Skift scene",never:"Aldrig",every:"Hvert {n}. minut",quality:"Billedkvalitet",qualities:["Automatisk","Lav","H\xF8j","Ultra"],lock:"Potel\xE5s",lockHelp:"Poter og tilf\xE6ldige taster kan ikke forlade scenen.",reset:"Gendan standard",hintLock:"Hold hj\xF8rneknappen nede i to sekunder for at g\xE5 ud.",hintFree:"Tryk p\xE5 hj\xF8rneknappen for at g\xE5 ud.",leave:"G\xE5 ud",loading:"Indl\xE6ser",failed:"Scenen kunne ikke indl\xE6ses. Tjek forbindelsen, og pr\xF8v igen.",noWebgl:"Browseren kan ikke vise 3D-grafik. Opdater den, eller sl\xE5 hardwareacceleration til.",napTitle:"Tid til en lur",napText:"Sessionen er slut. Slut af med en godbid eller et stykke leget\xF8j, katten faktisk kan fange.",again:"Afspil igen",home:"Alle scener",demoEnd:"Tryk hvor som helst for at stoppe demoen",helpIntro:"V\xE6lg en scene, stil sk\xE6rmen, hvor katten kan se den, og tr\xE6d et skridt tilbage.",helpItems:[["Kom i gang","V\xE6lg sprog med flagene \xF8verst, indstil intensiteten, og v\xE6lg en scene. Den fylder hele sk\xE6rmen, og knapperne forsvinder."],["Intensitet","D\xF8s viser f\xE5, langsomme dyr med stille musik. Fuld fart er hurtigt, livligt og h\xF8jt. Start lavt med killinger, gamle og nerv\xF8se katte, og skru op, hvis katten stadig er interesseret."],["N\xE5r en pote lander","Dyrene reagerer p\xE5 ber\xF8ring: fugle flyver op, fisk spredes, vandet kruses, og laserprikken smutter. Der er ingen point og intet at vinde."],["Forlad en scene","Hold knappen i det \xF8verste hj\xF8rne nede i to sekunder. Med tastatur eller fjernbetjening trykker du p\xE5 Esc eller Tilbage. Potel\xE5sen kan sl\xE5s fra i Indstillinger."],["P\xE5 et tv","\xC5bn siden i tv\u2019ets browser, eller cast eller tilslut en computer. Piletasterne flytter mellem scener, og OK starter."],["Tastatur","Med potel\xE5sen sl\xE5et fra: 1 til 5 indstiller intensiteten, piletasterne skifter scene, M sl\xE5r lyden fra, og F skifter fuld sk\xE6rm."],["Sikkerhed","Bliv i n\xE6rheden. S\xF8rg for, at sk\xE6rmen ikke kan v\xE6lte, og brug sk\xE6rmbeskytter p\xE5 tablets. Klip skarpe kl\xF8er. Stop, hvis katten virker stresset: flade \xF8rer, piskende hale, gispen, eller hvis den gemmer sig."],["Laserprikken","En prik, der aldrig kan fanges, kan frustrere katten. Hold det kort, og slut af med rigtigt leget\xF8j eller en godbid."],["Hvor l\xE6nge","Fem til femten minutter ad gangen er rigeligt. V\xE6lg en l\xE6ngde, s\xE5 falder scenen selv til ro."],["Lyd","Katte h\xF8rer meget bedre end mennesker. Hold lydstyrken lavere, end du selv ville v\xE6lge."],["Hvis det hakker","S\xE6t billedkvaliteten til Lav, luk andre faner, og tjek, at hardwareacceleration er sl\xE5et til."],["Privatliv","Ingen konti, ingen cookies, ingen sporing. Indstillingerne gemmes kun i denne browser."]],creditsText:"Dyrene er rigtige fotografier, scanninger og film, som gener\xF8se mennesker har delt."};var Gm={tagline:"El\xE4vi\xE4 kuvia uteliaille kissoille",scenes:{garden:["Pihan linnut","Pikkulinnut laskeutuvat, laulavat ja lehahtavat sammaleiselta rungolta."],reef:["Koralliriutta","V\xE4rikk\xE4\xE4t kalat liukuvat korallien ja kuplien lomassa."],laser:["Laserpiste","Punainen piste auringon valaisemalla puulattialla."],mice:["Mets\xE4hiiret","Karvaiset jyrsij\xE4t vilist\xE4v\xE4t, nuuskivat ja nakertavat omenaa."],pond:["Koilampi","Koikarppeja v\xE4reilev\xE4n veden alla. Tassu tekee aaltoja."],meadow:["Perhosniitty","Perhoset lepattavat kukasta kukkaan."],crawlers:["\xD6t\xF6k\xE4t","Kovakuoriaisia, lepp\xE4kerttuja, k\xE4rp\xE4si\xE4 ja gekko vanhoilla laudoilla."],toys:["Lelulaatikko","Lankakeri\xE4, pomppivia palloja ja sulkahuiska."],fireflies:["Tulik\xE4rp\xE4sten y\xF6","Hitaita valoja pime\xE4ss\xE4, sirkkoja ja sammakoita."],cinema:["Kissaleffa","Oikeaa filmi\xE4: orava, kolibri, kilpikonna ja muita."]},levels:["Torkku","Rauhallinen","Leikkis\xE4","Saalistus","Hepuli"],intensity:"Vauhti",demo:"Demo",settings:"Asetukset",help:"Ohje",fullscreen:"Koko n\xE4ytt\xF6",credits:"Tekij\xE4t",close:"Sulje",language:"Kieli",music:"Musiikki",effects:"\xC4\xE4nitehosteet",session:"Istunnon kesto",minutes:"{n} min",endless:"Ei rajaa",rotate:"Vaihda n\xE4kym\xE4\xE4",never:"Ei koskaan",every:"{n} min v\xE4lein",quality:"Kuvanlaatu",qualities:["Automaattinen","Matala","Korkea","Ultra"],lock:"Tassulukko",lockHelp:"Tassut ja harhapainallukset eiv\xE4t voi sulkea n\xE4kym\xE4\xE4.",reset:"Palauta oletukset",hintLock:"Poistu pit\xE4m\xE4ll\xE4 kulmapainiketta kaksi sekuntia.",hintFree:"Poistu painamalla kulmapainiketta.",leave:"Poistu",loading:"Ladataan",failed:"N\xE4kym\xE4\xE4 ei voitu ladata. Tarkista yhteys ja yrit\xE4 uudelleen.",noWebgl:"Selain ei pysty n\xE4ytt\xE4m\xE4\xE4n 3D-grafiikkaa. P\xE4ivit\xE4 se tai ota laitteistokiihdytys k\xE4ytt\xF6\xF6n.",napTitle:"P\xE4iv\xE4unien aika",napText:"Istunto p\xE4\xE4ttyi. Lopeta herkkupalaan tai leluun, jonka kissa voi oikeasti napata.",again:"Uudelleen",home:"Kaikki n\xE4kym\xE4t",demoEnd:"Lopeta demo koskettamalla mit\xE4 tahansa kohtaa",helpIntro:"Valitse n\xE4kym\xE4, aseta n\xE4ytt\xF6 kissan n\xE4kyville ja ota askel taaksep\xE4in.",helpItems:[["Aloitus","Valitse kieli ylh\xE4\xE4ll\xE4 olevista lipuista, s\xE4\xE4d\xE4 vauhti ja valitse n\xE4kym\xE4. Se t\xE4ytt\xE4\xE4 koko n\xE4yt\xF6n, ja painikkeet katoavat."],["Vauhti","Torkku n\xE4ytt\xE4\xE4 muutaman hitaan el\xE4imen hiljaisen musiikin kera. Hepuli on nopea, vilkas ja \xE4\xE4nek\xE4s. Aloita hitaasti pentujen, vanhojen ja arkojen kissojen kanssa ja lis\xE4\xE4 vauhtia, jos kissa pysyy kiinnostuneena."],["Kun tassu osuu","El\xE4imet reagoivat kosketukseen: linnut lehahtavat, kalat hajaantuvat, vesi v\xE4reilee ja laserpiste livahtaa. Pisteit\xE4 ei lasketa, eik\xE4 mit\xE4\xE4n voi voittaa."],["N\xE4kym\xE4st\xE4 poistuminen","Pid\xE4 yl\xE4kulman painiketta painettuna kaksi sekuntia. N\xE4pp\xE4imist\xF6ll\xE4 tai kaukos\xE4\xE4timell\xE4 paina Esc tai Takaisin. Tassulukon voi poistaa asetuksista."],["Televisiossa","Avaa sivu television selaimessa tai yhdist\xE4 tietokone. Nuolin\xE4pp\xE4imet siirtyv\xE4t n\xE4kymien v\xE4lill\xE4 ja OK k\xE4ynnist\xE4\xE4."],["N\xE4pp\xE4imist\xF6","Kun tassulukko on pois p\xE4\xE4lt\xE4: 1\u20135 s\xE4\xE4t\xE4v\xE4t vauhdin, nuolet vaihtavat n\xE4kym\xE4\xE4, M mykist\xE4\xE4 ja F vaihtaa koko n\xE4yt\xF6n tilaa."],["Turvallisuus","Pysy l\xE4hell\xE4. Varmista, ettei n\xE4ytt\xF6 voi kaatua, ja k\xE4yt\xE4 tabletissa n\xE4yt\xF6nsuojaa. Leikkaa ter\xE4v\xE4t kynnet. Lopeta, jos kissa vaikuttaa stressaantuneelta: luimistavat korvat, piiskaava h\xE4nt\xE4, l\xE4\xE4h\xE4tys tai piiloutuminen."],["Laserpiste","Piste, jota ei koskaan saa kiinni, voi turhauttaa kissaa. Pid\xE4 hetki lyhyen\xE4 ja lopeta oikeaan leluun tai herkkupalaan."],["Kuinka kauan","Viidest\xE4 viiteentoista minuuttia kerrallaan riitt\xE4\xE4 hyvin. Aseta kesto, niin n\xE4kym\xE4 rauhoittuu itsest\xE4\xE4n."],["\xC4\xE4ni","Kissat kuulevat paljon paremmin kuin ihmiset. Pid\xE4 \xE4\xE4ni hiljaisempana kuin itsellesi valitsisit."],["Jos kuva nykii","Aseta kuvanlaaduksi Matala, sulje muut v\xE4lilehdet ja tarkista, ett\xE4 laitteistokiihdytys on p\xE4\xE4ll\xE4."],["Yksityisyys","Ei tilej\xE4, ev\xE4steit\xE4 eik\xE4 seurantaa. Asetukset tallentuvat vain t\xE4h\xE4n selaimeen."]],creditsText:"El\xE4imet ovat oikeita valokuvia, skannauksia ja filmej\xE4, joita anteliaat ihmiset ovat jakaneet."};var Wm={tagline:"Lebendige Bilder f\xFCr neugierige Katzen",scenes:{garden:["Gartenv\xF6gel","Kleine V\xF6gel landen, singen und starten von einem moosigen Stamm."],reef:["Korallenriff","Bunte Fische gleiten zwischen Korallen und Luftblasen."],laser:["Laserpunkt","Der rote Punkt auf sonnenbeschienenen Holzdielen."],mice:["Waldm\xE4use","Pelzige Nager huschen, schnuppern und knabbern an einem Apfel."],pond:["Koiteich","Kois unter bewegtem Wasser. Eine Pfote schl\xE4gt Wellen."],meadow:["Schmetterlingswiese","Schmetterlinge flattern von Bl\xFCte zu Bl\xFCte."],crawlers:["Krabbeltiere","K\xE4fer, Marienk\xE4fer, Fliegen und ein Gecko auf alten Brettern."],toys:["Spielzeugkiste","Wollkn\xE4uel, h\xFCpfende B\xE4lle und eine Federangel."],fireflies:["Gl\xFChw\xFCrmchennacht","Langsame Lichter im Dunkeln, Grillen und Fr\xF6sche."],cinema:["Katzenkino","Echte Filme: Eichh\xF6rnchen, Kolibri, Schildkr\xF6te und mehr."]},levels:["D\xF6sen","Ruhig","Verspielt","Jagd","Vollgas"],intensity:"Intensit\xE4t",demo:"Demo",settings:"Einstellungen",help:"Hilfe",fullscreen:"Vollbild",credits:"Mitwirkende",close:"Schlie\xDFen",language:"Sprache",music:"Musik",effects:"Ger\xE4usche",session:"Dauer",minutes:"{n} Min.",endless:"Unbegrenzt",rotate:"Szene wechseln",never:"Nie",every:"Alle {n} Min.",quality:"Bildqualit\xE4t",qualities:["Automatisch","Niedrig","Hoch","Ultra"],lock:"Pfotensperre",lockHelp:"Pfoten und zuf\xE4llige Tasten k\xF6nnen die Szene nicht verlassen.",reset:"Standard wiederherstellen",hintLock:"Zum Verlassen die Eckentaste zwei Sekunden halten.",hintFree:"Zum Verlassen die Eckentaste dr\xFCcken.",leave:"Verlassen",loading:"Wird geladen",failed:"Die Szene konnte nicht geladen werden. Verbindung pr\xFCfen und erneut versuchen.",noWebgl:"Dieser Browser kann keine 3D-Grafik anzeigen. Aktualisieren Sie ihn oder schalten Sie die Hardwarebeschleunigung ein.",napTitle:"Zeit f\xFCr ein Nickerchen",napText:"Die Zeit ist um. Beenden Sie sie mit einem Leckerli oder einem Spielzeug, das Ihre Katze wirklich fangen kann.",again:"Noch einmal",home:"Alle Szenen",demoEnd:"Zum Beenden der Demo irgendwo tippen",helpIntro:"Szene w\xE4hlen, Bildschirm in Sichtweite der Katze stellen und einen Schritt zur\xFCcktreten.",helpItems:[["Erste Schritte","W\xE4hlen Sie oben \xFCber die Flaggen eine Sprache, stellen Sie die Intensit\xE4t ein und w\xE4hlen Sie eine Szene. Sie f\xFCllt den ganzen Bildschirm, die Bedienelemente verschwinden."],["Intensit\xE4t","D\xF6sen zeigt wenige langsame Tiere mit leiser Musik. Vollgas ist schnell, wild und laut. Beginnen Sie bei K\xE4tzchen, alten und \xE4ngstlichen Katzen niedrig und steigern Sie, solange die Katze interessiert bleibt."],["Wenn eine Pfote landet","Die Tiere reagieren auf Ber\xFChrung: V\xF6gel fliegen auf, Fische stieben auseinander, Wasser kr\xE4uselt sich, der Laserpunkt entwischt. Es gibt keine Punkte und nichts zu gewinnen."],["Szene verlassen","Halten Sie die Taste in der oberen Ecke zwei Sekunden gedr\xFCckt. Mit Tastatur oder Fernbedienung dr\xFCcken Sie Esc oder Zur\xFCck. Die Pfotensperre l\xE4sst sich in den Einstellungen abschalten."],["Am Fernseher","\xD6ffnen Sie die Seite im Browser des Fernsehers, \xFCbertragen Sie sie oder schlie\xDFen Sie einen Computer an. Die Pfeiltasten wechseln zwischen den Szenen, OK startet."],["Tastatur","Ohne Pfotensperre: 1 bis 5 stellen die Intensit\xE4t ein, die Pfeiltasten wechseln die Szene, M schaltet stumm, F schaltet das Vollbild um."],["Sicherheit","Bleiben Sie in der N\xE4he. Sichern Sie den Bildschirm gegen Umkippen und verwenden Sie auf Tablets eine Schutzfolie. K\xFCrzen Sie scharfe Krallen. H\xF6ren Sie auf, wenn die Katze gestresst wirkt: angelegte Ohren, peitschender Schwanz, Hecheln oder Verstecken."],["Der Laserpunkt","Ein Punkt, der sich nie fangen l\xE4sst, kann Katzen frustrieren. Halten Sie es kurz und enden Sie mit echtem Spielzeug oder einem Leckerli."],["Wie lange","F\xFCnf bis f\xFCnfzehn Minuten am St\xFCck gen\xFCgen. Stellen Sie eine Dauer ein, dann klingt die Szene von selbst aus."],["Ton","Katzen h\xF6ren viel besser als Menschen. W\xE4hlen Sie die Lautst\xE4rke niedriger als f\xFCr sich selbst."],["Wenn es ruckelt","Stellen Sie die Bildqualit\xE4t auf Niedrig, schlie\xDFen Sie andere Tabs und pr\xFCfen Sie, ob die Hardwarebeschleunigung aktiv ist."],["Datenschutz","Keine Konten, keine Cookies, kein Tracking. Einstellungen werden nur in diesem Browser gespeichert."]],creditsText:"Die Tiere sind echte Fotos, Scans und Filme, die gro\xDFz\xFCgige Menschen geteilt haben."};var qm={tagline:"Images vivantes pour chats curieux",scenes:{garden:["Oiseaux du jardin","De petits oiseaux se posent, chantent et s\u2019envolent d\u2019un tronc moussu."],reef:["R\xE9cif corallien","Des poissons vifs glissent entre coraux et bulles."],laser:["Point laser","Le point rouge, sur un parquet ensoleill\xE9."],mice:["Souris des bois","Des rongeurs \xE0 fourrure filent, reniflent et grignotent une pomme."],pond:["Bassin \xE0 ko\xEFs","Des ko\xEFs sous l\u2019eau rid\xE9e. Une patte fait des vagues."],meadow:["Pr\xE9 aux papillons","Des papillons volettent de fleur en fleur."],crawlers:["Petites b\xEAtes","Scarab\xE9es, coccinelles, mouches et un gecko sur de vieilles planches."],toys:["Coffre \xE0 jouets","Pelotes de laine, balles bondissantes et plumeau."],fireflies:["Nuit des lucioles","Lueurs lentes dans le noir, grillons et grenouilles."],cinema:["Cin\xE9-chat","De vrais films : \xE9cureuil, colibri, tortue et plus."]},levels:["Sieste","Calme","Joueur","Chasse","Folie"],intensity:"Intensit\xE9",demo:"D\xE9mo",settings:"R\xE9glages",help:"Aide",fullscreen:"Plein \xE9cran",credits:"Cr\xE9dits",close:"Fermer",language:"Langue",music:"Musique",effects:"Effets sonores",session:"Dur\xE9e de la s\xE9ance",minutes:"{n} min",endless:"Sans limite",rotate:"Changer de sc\xE8ne",never:"Jamais",every:"Toutes les {n} min",quality:"Qualit\xE9 d\u2019image",qualities:["Automatique","Basse","Haute","Ultra"],lock:"Verrou anti-pattes",lockHelp:"Les pattes et les touches \xE9gar\xE9es ne peuvent pas quitter la sc\xE8ne.",reset:"R\xE9tablir les r\xE9glages",hintLock:"Maintenez le bouton du coin deux secondes pour quitter.",hintFree:"Appuyez sur le bouton du coin pour quitter.",leave:"Quitter",loading:"Chargement",failed:"Impossible de charger la sc\xE8ne. V\xE9rifiez la connexion et r\xE9essayez.",noWebgl:"Ce navigateur ne peut pas afficher la 3D. Mettez-le \xE0 jour ou activez l\u2019acc\xE9l\xE9ration mat\xE9rielle.",napTitle:"C\u2019est l\u2019heure de la sieste",napText:"La s\xE9ance est finie. Terminez par une friandise ou un jouet que votre chat peut vraiment attraper.",again:"Rejouer",home:"Toutes les sc\xE8nes",demoEnd:"Touchez l\u2019\xE9cran pour arr\xEAter la d\xE9mo",helpIntro:"Choisissez une sc\xE8ne, placez l\u2019\xE9cran \xE0 la vue du chat et reculez d\u2019un pas.",helpItems:[["Pour commencer","Choisissez une langue avec les drapeaux en haut, r\xE9glez l\u2019intensit\xE9, puis choisissez une sc\xE8ne. Elle remplit tout l\u2019\xE9cran et les commandes disparaissent."],["Intensit\xE9","Sieste montre quelques animaux lents avec une musique douce. Folie est rapide, anim\xE9 et sonore. Commencez bas avec les chatons, les chats \xE2g\xE9s ou craintifs, puis augmentez si le chat reste int\xE9ress\xE9."],["Quand une patte se pose","Les animaux r\xE9agissent au toucher : les oiseaux s\u2019envolent, les poissons se dispersent, l\u2019eau ondule, le point laser s\u2019\xE9chappe. Il n\u2019y a ni score ni rien \xE0 gagner."],["Quitter une sc\xE8ne","Maintenez le bouton du coin sup\xE9rieur pendant deux secondes. Au clavier ou \xE0 la t\xE9l\xE9commande, appuyez sur \xC9chap ou Retour. Le verrou se d\xE9sactive dans les R\xE9glages."],["Sur un t\xE9l\xE9viseur","Ouvrez la page dans le navigateur du t\xE9l\xE9viseur, diffusez-la ou branchez un ordinateur. Les fl\xE8ches passent d\u2019une sc\xE8ne \xE0 l\u2019autre et OK lance la lecture."],["Clavier","Sans verrou : 1 \xE0 5 r\xE8glent l\u2019intensit\xE9, les fl\xE8ches changent de sc\xE8ne, M coupe le son et F bascule le plein \xE9cran."],["S\xE9curit\xE9","Restez \xE0 proximit\xE9. Fixez l\u2019\xE9cran pour qu\u2019il ne bascule pas et prot\xE9gez la tablette avec un film. Coupez les griffes pointues. Arr\xEAtez si le chat semble stress\xE9 : oreilles plaqu\xE9es, queue qui fouette, hal\xE8tement ou fuite."],["Le point laser","Un point impossible \xE0 attraper peut frustrer un chat. Faites court et terminez par un vrai jouet ou une friandise."],["Combien de temps","Cinq \xE0 quinze minutes \xE0 la fois suffisent. Fixez une dur\xE9e et la sc\xE8ne s\u2019apaise d\u2019elle-m\xEAme."],["Le son","Les chats entendent bien mieux que nous. R\xE9glez le volume plus bas que pour vous-m\xEAme."],["Si l\u2019image saccade","Mettez la qualit\xE9 sur Basse, fermez les autres onglets et v\xE9rifiez que l\u2019acc\xE9l\xE9ration mat\xE9rielle est active."],["Vie priv\xE9e","Pas de compte, pas de cookies, pas de pistage. Les r\xE9glages restent dans ce navigateur."]],creditsText:"Les animaux sont de vraies photos, num\xE9risations et vid\xE9os, partag\xE9es par des personnes g\xE9n\xE9reuses."};var Xm={tagline:"Im\xE1genes vivas para gatos curiosos",scenes:{garden:["P\xE1jaros del jard\xEDn","Pajarillos que se posan, cantan y alzan el vuelo desde un tronco musgoso."],reef:["Arrecife de coral","Peces vistosos se deslizan entre corales y burbujas."],laser:["Punto l\xE1ser","El punto rojo sobre un suelo de madera soleado."],mice:["Ratones del bosque","Roedores peludos corren, olisquean y roen una manzana."],pond:["Estanque de kois","Kois bajo el agua ondulante. Una pata hace olas."],meadow:["Prado de mariposas","Las mariposas revolotean de flor en flor."],crawlers:["Bichitos","Escarabajos, mariquitas, moscas y un geco sobre tablas viejas."],toys:["Caja de juguetes","Ovillos de lana, pelotas que botan y una ca\xF1a de plumas."],fireflies:["Noche de luci\xE9rnagas","Luces lentas en la oscuridad, grillos y ranas."],cinema:["Cine gatuno","Pel\xEDculas reales: ardilla, colibr\xED, tortuga y m\xE1s."]},levels:["Siesta","Tranquilo","Juguet\xF3n","Caza","Locura"],intensity:"Intensidad",demo:"Demo",settings:"Ajustes",help:"Ayuda",fullscreen:"Pantalla completa",credits:"Cr\xE9ditos",close:"Cerrar",language:"Idioma",music:"M\xFAsica",effects:"Efectos de sonido",session:"Duraci\xF3n de la sesi\xF3n",minutes:"{n} min",endless:"Sin l\xEDmite",rotate:"Cambiar de escena",never:"Nunca",every:"Cada {n} min",quality:"Calidad de imagen",qualities:["Autom\xE1tica","Baja","Alta","Ultra"],lock:"Bloqueo de patas",lockHelp:"Ni las patas ni las teclas accidentales pueden salir de la escena.",reset:"Restablecer ajustes",hintLock:"Mant\xE9n pulsado el bot\xF3n de la esquina dos segundos para salir.",hintFree:"Pulsa el bot\xF3n de la esquina para salir.",leave:"Salir",loading:"Cargando",failed:"No se pudo cargar la escena. Revisa la conexi\xF3n e int\xE9ntalo de nuevo.",noWebgl:"Este navegador no puede mostrar gr\xE1ficos 3D. Actual\xEDzalo o activa la aceleraci\xF3n por hardware.",napTitle:"Hora de la siesta",napText:"La sesi\xF3n ha terminado. Acaba con una golosina o un juguete que tu gato pueda atrapar de verdad.",again:"Otra vez",home:"Todas las escenas",demoEnd:"Toca la pantalla para detener la demo",helpIntro:"Elige una escena, coloca la pantalla donde el gato la vea y da un paso atr\xE1s.",helpItems:[["Primeros pasos","Elige un idioma con las banderas de arriba, ajusta la intensidad y elige una escena. Llena toda la pantalla y los controles desaparecen."],["Intensidad","Siesta muestra pocos animales lentos con m\xFAsica suave. Locura es r\xE1pida, animada y ruidosa. Empieza bajo con gatitos, gatos mayores o nerviosos y sube si el gato sigue interesado."],["Cuando cae una pata","Los animales reaccionan al tacto: los p\xE1jaros vuelan, los peces se dispersan, el agua ondula y el punto l\xE1ser se escapa. No hay puntuaci\xF3n ni nada que ganar."],["Salir de una escena","Mant\xE9n pulsado el bot\xF3n de la esquina superior dos segundos. Con teclado o mando, pulsa Esc o Atr\xE1s. El bloqueo se desactiva en Ajustes."],["En un televisor","Abre la p\xE1gina en el navegador del televisor, env\xEDala o conecta un ordenador. Las flechas cambian de escena y OK la inicia."],["Teclado","Sin bloqueo: del 1 al 5 ajustan la intensidad, las flechas cambian de escena, M silencia y F alterna la pantalla completa."],["Seguridad","Qu\xE9date cerca. Sujeta la pantalla para que no se vuelque y usa un protector en las tabletas. Recorta las u\xF1as afiladas. Para si el gato parece estresado: orejas pegadas, cola que azota, jadeo o si se esconde."],["El punto l\xE1ser","Un punto que nunca se atrapa puede frustrar al gato. Que sea breve y termina con un juguete real o una golosina."],["Cu\xE1nto tiempo","De cinco a quince minutos cada vez es suficiente. Fija una duraci\xF3n y la escena se calmar\xE1 sola."],["Sonido","Los gatos oyen mucho mejor que las personas. Pon el volumen m\xE1s bajo de lo que elegir\xEDas para ti."],["Si va a saltos","Pon la calidad en Baja, cierra otras pesta\xF1as y comprueba que la aceleraci\xF3n por hardware est\xE1 activa."],["Privacidad","Sin cuentas, sin cookies, sin rastreo. Los ajustes solo se guardan en este navegador."]],creditsText:"Los animales son fotograf\xEDas, escaneos y pel\xEDculas reales, compartidos por gente generosa."};var Ym={tagline:"Immagini vive per gatti curiosi",scenes:{garden:["Uccelli del giardino","Uccellini che si posano, cantano e spiccano il volo da un tronco muschioso."],reef:["Barriera corallina","Pesci sgargianti scivolano tra coralli e bolle."],laser:["Punto laser","Il puntino rosso su un pavimento di legno al sole."],mice:["Topi del bosco","Roditori pelosi corrono, annusano e rosicchiano una mela."],pond:["Laghetto dei koi","Koi sotto l\u2019acqua increspata. Una zampa fa le onde."],meadow:["Prato delle farfalle","Le farfalle svolazzano di fiore in fiore."],crawlers:["Insetti e co.","Coleotteri, coccinelle, mosche e un geco su vecchie assi."],toys:["Scatola dei giochi","Gomitoli di lana, palline che rimbalzano e una bacchetta di piume."],fireflies:["Notte di lucciole","Luci lente nel buio, grilli e rane."],cinema:["Cinegatto","Filmati veri: scoiattolo, colibr\xEC, tartaruga e altro."]},levels:["Pisolino","Calmo","Giocoso","Caccia","Scatenato"],intensity:"Intensit\xE0",demo:"Demo",settings:"Impostazioni",help:"Aiuto",fullscreen:"Schermo intero",credits:"Riconoscimenti",close:"Chiudi",language:"Lingua",music:"Musica",effects:"Effetti sonori",session:"Durata della sessione",minutes:"{n} min",endless:"Senza limite",rotate:"Cambia scena",never:"Mai",every:"Ogni {n} min",quality:"Qualit\xE0 immagine",qualities:["Automatica","Bassa","Alta","Ultra"],lock:"Blocco zampe",lockHelp:"Zampe e tasti premuti per caso non possono uscire dalla scena.",reset:"Ripristina predefiniti",hintLock:"Tieni premuto il pulsante nell\u2019angolo per due secondi per uscire.",hintFree:"Premi il pulsante nell\u2019angolo per uscire.",leave:"Esci",loading:"Caricamento",failed:"Impossibile caricare la scena. Controlla la connessione e riprova.",noWebgl:"Questo browser non pu\xF2 mostrare grafica 3D. Aggiornalo o attiva l\u2019accelerazione hardware.",napTitle:"\xC8 ora di un pisolino",napText:"La sessione \xE8 finita. Concludi con un bocconcino o un gioco che il gatto possa davvero acchiappare.",again:"Ancora",home:"Tutte le scene",demoEnd:"Tocca lo schermo per fermare la demo",helpIntro:"Scegli una scena, metti lo schermo dove il gatto lo vede e fai un passo indietro.",helpItems:[["Per iniziare","Scegli una lingua con le bandiere in alto, imposta l\u2019intensit\xE0 e scegli una scena. Riempie tutto lo schermo e i comandi scompaiono."],["Intensit\xE0","Pisolino mostra pochi animali lenti con musica tranquilla. Scatenato \xE8 veloce, affollato e rumoroso. Parti dal basso con gattini, gatti anziani o timorosi e aumenta se il gatto resta interessato."],["Quando arriva una zampa","Gli animali reagiscono al tocco: gli uccelli volano via, i pesci si disperdono, l\u2019acqua s\u2019increspa, il punto laser sfugge. Non ci sono punteggi e non si vince nulla."],["Uscire da una scena","Tieni premuto il pulsante nell\u2019angolo in alto per due secondi. Con tastiera o telecomando premi Esc o Indietro. Il blocco si disattiva nelle Impostazioni."],["Sul televisore","Apri la pagina nel browser del televisore, trasmettila o collega un computer. Le frecce passano da una scena all\u2019altra e OK la avvia."],["Tastiera","Senza blocco: da 1 a 5 regolano l\u2019intensit\xE0, le frecce cambiano scena, M toglie l\u2019audio e F attiva lo schermo intero."],["Sicurezza","Resta vicino. Fissa lo schermo perch\xE9 non si ribalti e usa una pellicola sui tablet. Accorcia le unghie affilate. Fermati se il gatto sembra stressato: orecchie piatte, coda che frusta, affanno o se si nasconde."],["Il punto laser","Un punto che non si acchiappa mai pu\xF2 frustrare il gatto. Fai sessioni brevi e concludi con un gioco vero o un bocconcino."],["Per quanto tempo","Da cinque a quindici minuti alla volta bastano. Imposta una durata e la scena si calma da sola."],["Audio","I gatti sentono molto meglio delle persone. Tieni il volume pi\xF9 basso di quanto sceglieresti per te."],["Se va a scatti","Imposta la qualit\xE0 su Bassa, chiudi le altre schede e controlla che l\u2019accelerazione hardware sia attiva."],["Privacy","Nessun account, nessun cookie, nessun tracciamento. Le impostazioni restano solo in questo browser."]],creditsText:"Gli animali sono fotografie, scansioni e filmati veri, condivisi da persone generose."};var Km={tagline:"\u597D\u5947\u5FC3\u3044\u3063\u3071\u3044\u306E\u732B\u306E\u305F\u3081\u306E\u3001\u751F\u304D\u305F\u6620\u50CF",scenes:{garden:["\u5EAD\u306E\u5C0F\u9CE5","\u82D4\u3080\u3057\u305F\u4E38\u592A\u306B\u5C0F\u9CE5\u304C\u3068\u307E\u308A\u3001\u3055\u3048\u305A\u308A\u3001\u98DB\u3073\u7ACB\u3061\u307E\u3059\u3002"],reef:["\u30B5\u30F3\u30B4\u7901","\u8272\u9BAE\u3084\u304B\u306A\u9B5A\u304C\u30B5\u30F3\u30B4\u3068\u6CE1\u306E\u9593\u3092\u6CF3\u304E\u307E\u3059\u3002"],laser:["\u30EC\u30FC\u30B6\u30FC\u30DD\u30A4\u30F3\u30BF\u30FC","\u65E5\u306E\u5F53\u305F\u308B\u6728\u306E\u5E8A\u3092\u8D70\u308B\u8D64\u3044\u70B9\u3002"],mice:["\u68EE\u306E\u30CD\u30BA\u30DF","\u3075\u308F\u3075\u308F\u306E\u30CD\u30BA\u30DF\u304C\u8D70\u308A\u3001\u306B\u304A\u3044\u3092\u304B\u304E\u3001\u30EA\u30F3\u30B4\u3092\u304B\u3058\u308A\u307E\u3059\u3002"],pond:["\u9BC9\u306E\u6C60","\u63FA\u308C\u308B\u6C34\u306E\u4E0B\u306E\u9326\u9BC9\u3002\u524D\u8DB3\u3067\u6CE2\u304C\u7ACB\u3061\u307E\u3059\u3002"],meadow:["\u8776\u306E\u8349\u539F","\u8776\u304C\u82B1\u304B\u3089\u82B1\u3078\u3072\u3089\u3072\u3089\u821E\u3044\u307E\u3059\u3002"],crawlers:["\u5C0F\u3055\u306A\u866B\u305F\u3061","\u53E4\u3044\u677F\u306E\u4E0A\u306E\u7532\u866B\u3001\u30C6\u30F3\u30C8\u30A6\u30E0\u30B7\u3001\u30CF\u30A8\u3001\u30E4\u30E2\u30EA\u3002"],toys:["\u304A\u3082\u3061\u3083\u7BB1","\u6BDB\u7CF8\u7389\u3001\u306F\u305A\u3080\u30DC\u30FC\u30EB\u3001\u7FBD\u6839\u3058\u3083\u3089\u3057\u3002"],fireflies:["\u30DB\u30BF\u30EB\u306E\u591C","\u6697\u95C7\u306E\u3086\u3063\u304F\u308A\u3057\u305F\u5149\u3001\u30B3\u30AA\u30ED\u30AE\u3068\u30AB\u30A8\u30EB\u3002"],cinema:["\u732B\u30B7\u30CD\u30DE","\u30EA\u30B9\u3001\u30CF\u30C1\u30C9\u30EA\u3001\u30A6\u30DF\u30AC\u30E1\u306A\u3069\u306E\u5B9F\u5199\u6620\u50CF\u3002"]},levels:["\u3046\u3068\u3046\u3068","\u304A\u3060\u3084\u304B","\u904A\u3073","\u72E9\u308A","\u5927\u904B\u52D5\u4F1A"],intensity:"\u6FC0\u3057\u3055",demo:"\u30C7\u30E2",settings:"\u8A2D\u5B9A",help:"\u30D8\u30EB\u30D7",fullscreen:"\u5168\u753B\u9762",credits:"\u30AF\u30EC\u30B8\u30C3\u30C8",close:"\u9589\u3058\u308B",language:"\u8A00\u8A9E",music:"\u97F3\u697D",effects:"\u52B9\u679C\u97F3",session:"\u518D\u751F\u6642\u9593",minutes:"{n}\u5206",endless:"\u5236\u9650\u306A\u3057",rotate:"\u30B7\u30FC\u30F3\u306E\u5207\u308A\u66FF\u3048",never:"\u3057\u306A\u3044",every:"{n}\u5206\u3054\u3068",quality:"\u753B\u8CEA",qualities:["\u81EA\u52D5","\u4F4E","\u9AD8","\u6700\u9AD8"],lock:"\u8089\u7403\u30ED\u30C3\u30AF",lockHelp:"\u524D\u8DB3\u3084\u8AA4\u3063\u305F\u30AD\u30FC\u64CD\u4F5C\u3067\u306F\u30B7\u30FC\u30F3\u3092\u7D42\u4E86\u3067\u304D\u307E\u305B\u3093\u3002",reset:"\u521D\u671F\u8A2D\u5B9A\u306B\u623B\u3059",hintLock:"\u7D42\u4E86\u3059\u308B\u306B\u306F\u9685\u306E\u30DC\u30BF\u30F3\u30922\u79D2\u9593\u9577\u62BC\u3057\u3057\u307E\u3059\u3002",hintFree:"\u7D42\u4E86\u3059\u308B\u306B\u306F\u9685\u306E\u30DC\u30BF\u30F3\u3092\u62BC\u3057\u307E\u3059\u3002",leave:"\u7D42\u4E86",loading:"\u8AAD\u307F\u8FBC\u307F\u4E2D",failed:"\u30B7\u30FC\u30F3\u3092\u8AAD\u307F\u8FBC\u3081\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u63A5\u7D9A\u3092\u78BA\u8A8D\u3057\u3066\u3082\u3046\u4E00\u5EA6\u304A\u8A66\u3057\u304F\u3060\u3055\u3044\u3002",noWebgl:"\u3053\u306E\u30D6\u30E9\u30A6\u30B6\u306F3D\u8868\u793A\u306B\u5BFE\u5FDC\u3057\u3066\u3044\u307E\u305B\u3093\u3002\u66F4\u65B0\u3059\u308B\u304B\u3001\u30CF\u30FC\u30C9\u30A6\u30A7\u30A2\u30A2\u30AF\u30BB\u30E9\u30EC\u30FC\u30B7\u30E7\u30F3\u3092\u6709\u52B9\u306B\u3057\u3066\u304F\u3060\u3055\u3044\u3002",napTitle:"\u304A\u663C\u5BDD\u306E\u6642\u9593",napText:"\u518D\u751F\u304C\u7D42\u308F\u308A\u307E\u3057\u305F\u3002\u6700\u5F8C\u306F\u304A\u3084\u3064\u304B\u3001\u672C\u5F53\u306B\u6355\u307E\u3048\u3089\u308C\u308B\u304A\u3082\u3061\u3083\u3067\u7DE0\u3081\u304F\u304F\u308A\u307E\u3057\u3087\u3046\u3002",again:"\u3082\u3046\u4E00\u5EA6",home:"\u30B7\u30FC\u30F3\u4E00\u89A7",demoEnd:"\u753B\u9762\u306B\u89E6\u308C\u308B\u3068\u30C7\u30E2\u3092\u7D42\u4E86\u3057\u307E\u3059",helpIntro:"\u30B7\u30FC\u30F3\u3092\u9078\u3073\u3001\u732B\u304B\u3089\u898B\u3048\u308B\u5834\u6240\u306B\u753B\u9762\u3092\u7F6E\u3044\u3066\u3001\u4E00\u6B69\u4E0B\u304C\u308A\u307E\u3057\u3087\u3046\u3002",helpItems:[["\u306F\u3058\u3081\u306B","\u4E0A\u306E\u56FD\u65D7\u3067\u8A00\u8A9E\u3092\u9078\u3073\u3001\u6FC0\u3057\u3055\u3092\u6C7A\u3081\u3066\u3001\u30B7\u30FC\u30F3\u3092\u9078\u3073\u307E\u3059\u3002\u753B\u9762\u3044\u3063\u3071\u3044\u306B\u8868\u793A\u3055\u308C\u3001\u64CD\u4F5C\u30DC\u30BF\u30F3\u306F\u6D88\u3048\u307E\u3059\u3002"],["\u6FC0\u3057\u3055","\u300C\u3046\u3068\u3046\u3068\u300D\u306F\u5C11\u6570\u306E\u3086\u3063\u304F\u308A\u3057\u305F\u52D5\u7269\u3068\u9759\u304B\u306A\u97F3\u697D\u3067\u3059\u3002\u300C\u5927\u904B\u52D5\u4F1A\u300D\u306F\u901F\u304F\u3001\u306B\u304E\u3084\u304B\u3067\u97F3\u3082\u5927\u304D\u3081\u3067\u3059\u3002\u5B50\u732B\u3001\u9AD8\u9F62\u306E\u732B\u3001\u6016\u304C\u308A\u306A\u732B\u306F\u4F4E\u3081\u304B\u3089\u59CB\u3081\u3001\u8208\u5473\u304C\u7D9A\u304F\u3088\u3046\u306A\u3089\u4E0A\u3052\u3066\u304F\u3060\u3055\u3044\u3002"],["\u524D\u8DB3\u304C\u89E6\u308C\u308B\u3068","\u52D5\u7269\u306F\u89E6\u308C\u308B\u3068\u53CD\u5FDC\u3057\u307E\u3059\u3002\u9CE5\u306F\u98DB\u3073\u7ACB\u3061\u3001\u9B5A\u306F\u6563\u308A\u3001\u6C34\u9762\u306F\u6CE2\u6253\u3061\u3001\u30EC\u30FC\u30B6\u30FC\u306E\u70B9\u306F\u9003\u3052\u307E\u3059\u3002\u5F97\u70B9\u3082\u52DD\u3061\u8CA0\u3051\u3082\u3042\u308A\u307E\u305B\u3093\u3002"],["\u30B7\u30FC\u30F3\u306E\u7D42\u4E86","\u4E0A\u306E\u9685\u306E\u30DC\u30BF\u30F3\u30922\u79D2\u9593\u9577\u62BC\u3057\u3057\u307E\u3059\u3002\u30AD\u30FC\u30DC\u30FC\u30C9\u3084\u30EA\u30E2\u30B3\u30F3\u3067\u306F Esc \u307E\u305F\u306F\u300C\u623B\u308B\u300D\u3092\u62BC\u3057\u307E\u3059\u3002\u8089\u7403\u30ED\u30C3\u30AF\u306F\u8A2D\u5B9A\u3067\u89E3\u9664\u3067\u304D\u307E\u3059\u3002"],["\u30C6\u30EC\u30D3\u3067\u898B\u308B","\u30C6\u30EC\u30D3\u306E\u30D6\u30E9\u30A6\u30B6\u3067\u30DA\u30FC\u30B8\u3092\u958B\u304F\u304B\u3001\u30AD\u30E3\u30B9\u30C8\u307E\u305F\u306F\u30D1\u30BD\u30B3\u30F3\u3092\u63A5\u7D9A\u3057\u307E\u3059\u3002\u77E2\u5370\u30AD\u30FC\u3067\u30B7\u30FC\u30F3\u3092\u9078\u3073\u3001\u6C7A\u5B9A\u30DC\u30BF\u30F3\u3067\u518D\u751F\u3057\u307E\u3059\u3002"],["\u30AD\u30FC\u30DC\u30FC\u30C9","\u8089\u7403\u30ED\u30C3\u30AF\u304C\u30AA\u30D5\u306E\u3068\u304D\uFF1A1\u301C5\u3067\u6FC0\u3057\u3055\u3001\u77E2\u5370\u30AD\u30FC\u3067\u30B7\u30FC\u30F3\u5909\u66F4\u3001M\u3067\u6D88\u97F3\u3001F\u3067\u5168\u753B\u9762\u3092\u5207\u308A\u66FF\u3048\u307E\u3059\u3002"],["\u5B89\u5168\u306E\u305F\u3081\u306B","\u305D\u3070\u3067\u898B\u5B88\u3063\u3066\u304F\u3060\u3055\u3044\u3002\u753B\u9762\u304C\u5012\u308C\u306A\u3044\u3088\u3046\u306B\u56FA\u5B9A\u3057\u3001\u30BF\u30D6\u30EC\u30C3\u30C8\u306B\u306F\u4FDD\u8B77\u30D5\u30A3\u30EB\u30E0\u3092\u8CBC\u308A\u307E\u3057\u3087\u3046\u3002\u92ED\u3044\u722A\u306F\u5207\u3063\u3066\u304A\u304D\u307E\u3059\u3002\u8033\u3092\u4F0F\u305B\u308B\u3001\u3057\u3063\u307D\u3092\u6FC0\u3057\u304F\u632F\u308B\u3001\u53E3\u3067\u606F\u3092\u3059\u308B\u3001\u96A0\u308C\u308B\u306A\u3069\u3001\u30B9\u30C8\u30EC\u30B9\u306E\u69D8\u5B50\u304C\u898B\u3048\u305F\u3089\u4E2D\u6B62\u3057\u3066\u304F\u3060\u3055\u3044\u3002"],["\u30EC\u30FC\u30B6\u30FC\u306E\u70B9","\u6C7A\u3057\u3066\u6355\u307E\u3048\u3089\u308C\u306A\u3044\u70B9\u306F\u732B\u306E\u4E0D\u6E80\u306E\u3082\u3068\u306B\u306A\u308A\u307E\u3059\u3002\u77ED\u6642\u9593\u306B\u3057\u3066\u3001\u6700\u5F8C\u306F\u672C\u7269\u306E\u304A\u3082\u3061\u3083\u304B\u304A\u3084\u3064\u3067\u7D42\u3048\u307E\u3057\u3087\u3046\u3002"],["\u6642\u9593\u306E\u76EE\u5B89","1\u56DE5\u301C15\u5206\u3067\u5341\u5206\u3067\u3059\u3002\u518D\u751F\u6642\u9593\u3092\u8A2D\u5B9A\u3059\u308B\u3068\u3001\u81EA\u7136\u306B\u843D\u3061\u7740\u3044\u3066\u7D42\u308F\u308A\u307E\u3059\u3002"],["\u97F3","\u732B\u306E\u8033\u306F\u4EBA\u3088\u308A\u305A\u3063\u3068\u654F\u611F\u3067\u3059\u3002\u81EA\u5206\u306B\u5408\u3046\u97F3\u91CF\u3088\u308A\u5C0F\u3055\u3081\u306B\u3057\u3066\u304F\u3060\u3055\u3044\u3002"],["\u52D5\u304D\u304C\u91CD\u3044\u3068\u304D","\u753B\u8CEA\u3092\u300C\u4F4E\u300D\u306B\u3057\u3001\u307B\u304B\u306E\u30BF\u30D6\u3092\u9589\u3058\u3001\u30CF\u30FC\u30C9\u30A6\u30A7\u30A2\u30A2\u30AF\u30BB\u30E9\u30EC\u30FC\u30B7\u30E7\u30F3\u304C\u6709\u52B9\u304B\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002"],["\u30D7\u30E9\u30A4\u30D0\u30B7\u30FC","\u30A2\u30AB\u30A6\u30F3\u30C8\u3082\u30AF\u30C3\u30AD\u30FC\u3082\u8FFD\u8DE1\u3082\u3042\u308A\u307E\u305B\u3093\u3002\u8A2D\u5B9A\u306F\u3053\u306E\u30D6\u30E9\u30A6\u30B6\u306B\u3060\u3051\u4FDD\u5B58\u3055\u308C\u307E\u3059\u3002"]],creditsText:"\u52D5\u7269\u306F\u3059\u3079\u3066\u3001\u591A\u304F\u306E\u65B9\u304C\u516C\u958B\u3057\u3066\u304F\u3060\u3055\u3063\u305F\u672C\u7269\u306E\u5199\u771F\u3001\u30B9\u30AD\u30E3\u30F3\u3001\u6620\u50CF\u3067\u3059\u3002"};var wd=[["en","English","gb"],["sv","Svenska","se"],["nb","Norsk","no"],["da","Dansk","dk"],["fi","Suomi","fi"],["de","Deutsch","de"],["fr","Fran\xE7ais","fr"],["es","Espa\xF1ol","es"],["it","Italiano","it"],["ja","\u65E5\u672C\u8A9E","jp"]],Zm={en:oo,sv:zm,nb:Hm,da:Vm,fi:Gm,de:Wm,fr:qm,es:Xm,it:Ym,ja:Km},jm=oo,$m=r=>{jm=Zm[r]||oo},Fe=(r,e)=>{let t=jm[r]??oo[r];if(e)for(let n in e)t=t.replace(`{${n}}`,e[n]);return t},Jm=()=>{for(let r of navigator.languages||[]){let e=r.toLowerCase().split("-")[0],t=e==="no"||e==="nn"?"nb":e;if(Zm[t])return t}return"en"};var Kc="https://archive.org/details/",Qm=[["Hedgehog, red squirrel and common chaffinch: we are huge","Tero Laakso","CC BY 2.0",Kc+"Flickr-35733105592"],["Skipper Butterflies on a Butterfly Bush","jcapaldi","CC BY 2.0",Kc+"Flickr-7516621088"],["Ruby-Throated Hummingbird in NW Houston, Texas","utahdarkhorse","CC BY 2.0",Kc+"Flickr-4971703222"],["Aquarium Stock Video (Charleston, SC, USA, 2013)","Iwan 'qubodup' Gabovitch","CC0",Kc+"aquarium-stock-video"]],eg=[["Animal photographs and recordings","iNaturalist observers","CC0","https://www.inaturalist.org"],["3D scans, surfaces and panoramas","Poly Haven","CC0","https://polyhaven.com"],["three.js","three.js authors","MIT","https://threejs.org"],["flag-icons","Panayiotis Lipiridis","MIT","https://github.com/lipis/flag-icons"],["Bricolage Grotesque","Mathieu Triay","OFL 1.1","https://github.com/ateliertriay/bricolage"]];var ng="confuseacat",lo={lang:"",level:3,music:35,sfx:45,session:15,rotate:0,quality:"auto",lock:!0},jc={session:[5,10,15,30,0],rotate:[0,2,5,10],quality:["auto","low","high","ultra"]},Vn=Md.map(r=>r.id),Xr=document.body,Yr=document.getElementById("ui"),ho=document.getElementById("stage"),Nd=document.documentElement;function eS(){let r={};try{r=JSON.parse(localStorage.getItem(ng))||{}}catch{}let e={...lo};for(let t in lo)typeof r[t]==typeof lo[t]&&(e[t]=r[t]);e.level=ae(e.level|0,1,5),e.music=ae(e.music,0,100),e.sfx=ae(e.sfx,0,100);for(let t in jc)jc[t].includes(e[t])||(e[t]=lo[t]);return e}var rt=eS(),zs=new URLSearchParams(location.search);wd.some(r=>r[0]===zs.get("lang"))&&(rt.lang=zs.get("lang"));/^[1-5]$/.test(zs.get("level")||"")&&(rt.level=+zs.get("level"));var gs=()=>{try{localStorage.setItem(ng,JSON.stringify(rt))}catch{}},Pd=()=>rt.lang||Jm(),Vt=new Xc,ii=null,Se=null,Ed=null,Ud=()=>{Vt.vol={music:rt.music/100,sfx:rt.sfx/100},Vt.apply()};Ud();var ig=(r,e,t,n,i)=>{let s=Me("div",{class:n,role:"radiogroup","aria-label":i});for(let[o,...l]of r){let c=Me("button",{type:"button",role:"radio","aria-checked":String(o===e()),onclick:()=>{Vt.unlock(),Vt.sfx("click"),t(o),a()}},l);c.val=o,l[0]?.alt&&(c.title=l[0].alt),s.append(c)}let a=()=>{for(let o of s.children)o.setAttribute("aria-checked",String(o.val===e()))};return s},sg=()=>ig(wd.map(([r,e,t])=>[r,Me("img",{src:`/flags/${t}.svg`,alt:e,width:32,height:24})]),Pd,r=>{rt.lang=r,gs(),$c()},"flags",Fe("language")),Zi=(r,e,t="")=>Me("button",{type:"button",class:`btn ${t}`,onclick:()=>{Vt.unlock(),Vt.sfx("click"),e()}},r),ms;function tS(){let r=ig(Fe("levels").map((n,i)=>{let s=Me("span",{class:"sig"},Array.from({length:i+1},(a,o)=>{let l=Me("i");return l.style.height=`${.3+o*.17}rem`,l}));return[i+1,s,Me("em",{},n)]}),()=>rt.level,n=>{rt.level=n,gs(),t()},"seg",Fe("intensity"));[...r.children].forEach((n,i)=>{n.setAttribute("aria-label",Fe("levels")[i]),n.dataset.level=i+1});let e=Me("span",{class:"now"},Fe("intensity")),t=()=>{e.dataset.now=Fe("levels")[rt.level-1]};return t(),Me("main",{class:"home"},Me("header",{class:"top"},Me("div",{class:"brand"},Me("img",{src:"/img/icon.svg",alt:"",width:48,height:48}),Me("div",{},Me("h1",{},"ConfuseACat"),Me("p",{},Fe("tagline")))),sg()),Me("div",{class:"bar"},Me("div",{class:"levels"},e,r),Me("nav",{class:"acts"},Zi(Fe("demo"),aS,"go"),Zi(Fe("settings"),()=>Id(nS)),Zi(Fe("help"),()=>Id(iS)),document.fullscreenEnabled&&Zi(Fe("fullscreen"),ag))),Me("section",{class:"grid"},Vn.map((n,i)=>Me("button",{type:"button",class:"tile","data-scene":n,onclick:()=>{Vt.unlock(),fo(n)}},Me("img",{src:`/img/${n}.webp`,alt:"",loading:i<6?"eager":"lazy"}),Me("span",{},Me("b",{},Fe("scenes")[n][0]),Me("small",{},Fe("scenes")[n][1]))))))}function $c(){$m(Pd()),Nd.lang=Pd();let r=document.activeElement?.closest(".home .flags"),e=tS();ms?ms.replaceWith(e):Yr.append(e),ms=e,r&&ms.querySelector(".flags [aria-checked=true]").focus(),wt.open&&wt.fn&&rg(wt.fn)}var wt=Me("dialog",{onclose:()=>{wt.fn=null},onclick:r=>{r.target===wt&&wt.close()}});function rg(r){let e=wt.querySelector(".body")?.scrollTop,t=document.activeElement?.closest("dialog .flags"),[n,...i]=r();wt.replaceChildren(Me("header",{},Me("h2",{id:"dt"},n),Zi(Fe("close"),()=>wt.close())),Me("div",{class:"body",tabIndex:-1},i)),wt.setAttribute("aria-labelledby","dt"),e&&wt.fn===r&&(wt.querySelector(".body").scrollTop=e),t&&wt.querySelector(".flags [aria-checked=true]")?.focus()}function Id(r){rg(r),wt.fn=r,wt.open||wt.showModal(),wt.querySelector(".body").scrollTop=0}var ps=(r,e,t,n="")=>{let i=`f${Math.random().toString(36).slice(2,8)}`,s=e.matches("input,select,button")?e:e.querySelector("input");return s&&(s.id=i),Me("div",{class:`row ${n}`},Me("label",s?{htmlFor:i}:{},r,t&&Me("small",{},t)),e)},tg=(r,e)=>{let t=Me("output",{},`${rt[r]}%`);return Me("div",{class:"slide"},Me("input",{type:"range",min:0,max:100,step:5,value:rt[r],oninput:n=>{rt[r]=+n.target.value,t.textContent=`${rt[r]}%`,Ud()},onchange:()=>{gs(),Vt.unlock(),e?.()}}),t)},Ad=(r,e)=>{let t=Me("select",{onchange:()=>{rt[r]=jc[r][t.selectedIndex],gs(),r==="quality"&&ii&&(ii.quality=rt.quality)}},jc[r].map((n,i)=>Me("option",{selected:n===rt[r]},e(n,i))));return t};function nS(){let r=Me("button",{type:"button",class:"switch",role:"switch","aria-checked":String(rt.lock),onclick:()=>{rt.lock=!rt.lock,r.setAttribute("aria-checked",String(rt.lock)),gs()}}),e=Me("select",{onchange:()=>{rt.level=e.selectedIndex+1,gs(),$c()}},Fe("levels").map((t,n)=>Me("option",{selected:n+1===rt.level},t)));return[Fe("settings"),ps(Fe("language"),sg()),ps(Fe("intensity"),e),ps(Fe("music"),tg("music")),ps(Fe("effects"),tg("sfx",()=>Vt.sfx("chime"))),ps(Fe("session"),Ad("session",t=>t?Fe("minutes",{n:t}):Fe("endless"))),ps(Fe("rotate"),Ad("rotate",t=>t?Fe("every",{n:t}):Fe("never"))),ps(Fe("quality"),Ad("quality",(t,n)=>Fe("qualities")[n])),ps(Fe("lock"),r,Fe("lockHelp"),"inline"),Me("div",{class:"row"},Me("div",{class:"acts"},Zi(Fe("credits"),()=>Id(sS)),Zi(Fe("reset"),()=>{let t=rt.lang;Object.assign(rt,lo,{lang:t}),gs(),Ud(),$c()})))]}var iS=()=>[Fe("help"),Me("div",{class:"help"},Me("p",{class:"lead"},Fe("helpIntro")),Fe("helpItems").map(([r,e])=>[Me("h3",{},r),Me("p",{},e)]))],sS=()=>{let r=([e,t,n,i])=>Me("li",{},Me("a",{href:i,target:"_blank",rel:"noopener noreferrer"},e),`, ${t}, ${n}`);return[Fe("credits"),Me("div",{class:"help credits"},Me("p",{class:"lead"},Fe("creditsText")),Me("ul",{},Qm.map(r),eg.map(r)),Me("p",{},Me("a",{href:"/credits.txt",target:"_blank"},"credits.txt")))]};function rS(r){let e=Me("div",{class:"toast",role:"alert"},r);Yr.append(e),setTimeout(()=>e.remove(),6e3)}var co=Me("div",{class:"wait off",role:"status"},Me("div")),qr=Me("div",{class:"note off"}),si=Me("button",{type:"button",class:"corner",hidden:!0},Td("0 0 24 24","","M5 5 19 19M19 5 5 19"));function ag(){(document.fullscreenElement?document.exitFullscreen():Nd.requestFullscreen({navigationUI:"hide"})).catch(()=>{})}async function Jc(r){if(!r){Ed?.release().catch(()=>{}),Ed=null;return}try{Ed=await navigator.wakeLock?.request("screen")}catch{}}function uo(r,e,t,n){qr.replaceChildren(Me("b",{},r),e&&Me("p",{},e),...t?[Me("div",{class:"meter"},[1,2,3,4,5].map(i=>Me("i",{class:i<=t?"on":""})),Me("span",{},Fe("levels")[t-1]))]:[]),qr.classList.remove("off"),clearTimeout(uo.id),uo.id=setTimeout(()=>qr.classList.add("off"),n)}async function Ld(r,e){if(!Se)return!1;let t=Se.token={};co.classList.remove("off"),co.setAttribute("aria-label",Fe("loading")),Se.id=r,Se.level=e;try{if(ii??=new Ic(ho,Vt),ii.quality=rt.quality,ii.levelN=e,ii.onPaw=null,await new Promise(s=>setTimeout(s,320)),!Se||Se.token!==t||!await ii.load(Md[Vn.indexOf(r)].cls))return!1}catch(s){if(Se?.token===t){console.error(s);let a=ho.getContext("webgl2");bi(),rS(Fe(a?"failed":"noWebgl"))}return!1}if(!Se||Se.token!==t)return!1;Vt.play(r,e),co.classList.add("off");let[n,i]=Fe("scenes")[r];return Se.demo?uo(n,i,e,9e3):uo(n,Fe(rt.lock?"hintLock":"hintFree"),e,5e3),!0}function og(r){Se&&(Se.level=r,ii?.setLevel(r),Vt.setLevel(r))}async function fo(r,e={}){Se||(Se={demo:null,t0:performance.now(),down:0,rot:performance.now()},e.demo&&(Se.demo=new Yc({ids:Vn,show:Ld,ui:Yr,get stage(){return ii}})),Xr.classList.add("playing","fresh"),setTimeout(()=>Xr.classList.remove("fresh"),5e3),si.hidden=!1,si.setAttribute("aria-label",Fe("leave")),wt.open&&wt.close(),history.state?.play||history.pushState({play:1},""),!e.auto&&document.fullscreenEnabled&&!document.fullscreenElement&&Nd.requestFullscreen({navigationUI:"hide"}).then(()=>{Se?Se.full=!0:document.exitFullscreen().catch(()=>{})}).catch(()=>{}),Jc(!0),Se.tick=setInterval(oS,1e3),po(),Se.demo?Se.demo.start(Vn.indexOf(r)):await Ld(r,e.level||rt.level))}var aS=()=>fo(Vn[0],{demo:!0});function oS(){if(!Se||Se.demo||Se.over)return;let r=performance.now(),e=(r-Se.t0)/1e3,t=rt.session*60;if(t){let n=t-e;if(n<50&&!Se.wind&&(Se.wind=Se.level),Se.wind&&og(Math.max(1,Math.min(Se.wind,Math.ceil(n/50*Se.wind)))),n<=0){lS();return}}rt.rotate&&r-Se.rot>rt.rotate*6e4&&!Se.wind&&(Se.rot=r,Dd(1))}function Dd(r){!Se||Se.demo||(Se.rot=performance.now(),Ld(Vn[(Vn.indexOf(Se.id)+r+Vn.length)%Vn.length],Se.level))}function lS(){Se.over=!0;let r=Se.id;Se.token=null,Vt.stop(),ii?.unload(),Jc(!1),qr.classList.add("off"),si.hidden=!0,Xr.classList.remove("quiet"),Se.nap=Me("div",{class:"nap",role:"dialog","aria-label":Fe("napTitle")},Me("h2",{},Fe("napTitle")),Me("p",{},Fe("napText")),Me("div",{},Zi(Fe("home"),bi,"go"),Zi(Fe("again"),()=>{Fd(!0),fo(r)}))),Yr.append(Se.nap),Se.nap.querySelector("button").focus()}function bi(){history.state?.play?history.back():Fd()}function Fd(r){if(!Se)return;let e=Se;Se=null,e.demo?.stop(),clearInterval(e.tick),e.nap?.remove(),Vt.stop(),ii?.unload(),Jc(!1),clearTimeout(po.id),Xr.classList.remove("playing","fresh","quiet"),si.hidden=!0,qr.classList.add("off"),co.classList.add("off"),Qc(!1),Yr.querySelectorAll(".paw").forEach(t=>t.remove()),r||(document.fullscreenElement&&e.full&&document.exitFullscreen().catch(()=>{}),ms.querySelector(`[data-scene="${e.id}"]`)?.focus({preventScroll:!0}))}var Rd=0;function Qc(r){if(cancelAnimationFrame(Rd),si.classList.toggle("held",r),si.style.setProperty("--p",0),!r)return;let e=performance.now(),t=rt.lock?2e3:0,n=i=>{let s=t?ae((i-e)/t,0,1):1;si.style.setProperty("--p",s*100),s>=1?(Qc(!1),bi()):Rd=requestAnimationFrame(n)};Rd=requestAnimationFrame(n)}si.addEventListener("pointerdown",r=>{r.preventDefault(),Vt.unlock(),Se?.demo?bi():Qc(!0)});for(let r of["pointerup","pointerleave","pointercancel"])si.addEventListener(r,()=>Qc(!1));si.addEventListener("keydown",r=>{r.key==="Enter"&&Se?.demo&&bi()});function po(){Xr.classList.remove("quiet"),clearTimeout(po.id),po.id=setTimeout(()=>{Se&&!Se.over&&Xr.classList.add("quiet")},2500)}addEventListener("pointermove",r=>{r.pointerType==="mouse"&&Se&&po()});ho.addEventListener("pointerdown",()=>{Vt.unlock(),Se?.demo&&bi()});for(let r of["contextmenu","gesturestart","dragstart"])addEventListener(r,e=>{Se&&e.preventDefault()});ho.addEventListener("touchstart",r=>r.preventDefault(),{passive:!1});ho.addEventListener("wheel",r=>r.preventDefault(),{passive:!1});addEventListener("popstate",()=>{wt.open&&wt.close(),Fd()});document.addEventListener("fullscreenchange",()=>{!document.fullscreenElement&&Se?.full&&!(rt.lock&&matchMedia("(pointer: coarse)").matches)&&bi()});document.addEventListener("visibilitychange",()=>{Vt.pause(document.hidden),!document.hidden&&Se&&!Se.over&&Jc(!0)});var Cd={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]};function cS(r){let e=Se?.nap||(wt.open?wt:ms),t=[...e.querySelectorAll("button,select,input,a")].filter(o=>o.offsetParent!==null),n=t.includes(document.activeElement)?document.activeElement:null;if(!n){(e.querySelector(".tile")||t[0])?.focus();return}let i=n.getBoundingClientRect(),s=null,a=1e9;for(let o of t){if(o===n)continue;let l=o.getBoundingClientRect(),c=l.left+l.width/2-i.left-i.width/2,h=l.top+l.height/2-i.top-i.height/2,u=c*r[0]+h*r[1],d=r[0]?Math.max(0,l.top-i.bottom,i.top-l.bottom):Math.max(0,l.left-i.right,i.left-l.right),f=r[0]?Math.abs(h):Math.abs(c);if(u<4||r[0]&&d>0||r[1]&&Math.abs(h)<i.height*.4)continue;let p=u+d*4+f*.35;p<a&&(a=p,s=o)}s?.focus(),s?.scrollIntoView({block:"nearest"})}addEventListener("keydown",r=>{let e=["Escape","GoBack","BrowserBack","XF86Back"].includes(r.key)||r.keyCode===10009||r.keyCode===461;if(Se&&!Se.over){if(e){r.preventDefault(),bi();return}if(Se.demo){!r.repeat&&r.key!=="Tab"&&bi();return}if(rt.lock){!r.ctrlKey&&!r.metaKey&&!r.altKey&&r.preventDefault();return}/^[1-5]$/.test(r.key)?(og(+r.key),Se.wind=0,rt.level=+r.key,gs(),uo(Fe("scenes")[Se.id][0],"",+r.key,2500)):r.key==="ArrowRight"?Dd(1):r.key==="ArrowLeft"?Dd(-1):r.key==="m"?(Vt.muted=!Vt.muted,Vt.apply()):r.key==="f"&&ag();return}if(e&&Se?.over){bi();return}Cd[r.key]&&!(r.target.matches?.("input")&&Cd[r.key][0])&&!r.target.matches?.("select")&&(r.preventDefault(),cS(Cd[r.key]))});var Zc=Me("div",{class:"dot","aria-hidden":"true"});if(!matchMedia("(prefers-reduced-motion: reduce)").matches){let r=innerWidth*.5,e=innerHeight*.7,t=r,n=e,i=0,s=0,a=o=>{if(requestAnimationFrame(a),Se||wt.open){Zc.hidden=!0;return}Zc.hidden=!1;let l=Math.min(.05,(o-s)/1e3);if(s=o,o>i){let h=ms.querySelector(".tile:hover,.tile:focus-visible")||ms.querySelectorAll(".tile")[Math.floor(R(Vn.length))],u=h.getBoundingClientRect();t=u.left+u.width*R(.15,.85),n=u.top+u.height*R(.12,.62),i=o+R(500,2600)}let c=1-Math.exp(-7*l);r+=(t-r)*c,e+=(n-e)*c,Zc.style.transform=`translate(${r+Math.sin(o/90)*1.5}px,${e+Math.cos(o/70)*1.5}px)`};requestAnimationFrame(a)}$c();Yr.append(wt,co,qr,si,Zc);zs.get("demo")==="1"?fo(Vn[0],{demo:!0,auto:!0}):Vn.includes(zs.get("scene"))&&fo(zs.get("scene"),{auto:!0});
/*! For license information please see app.js.LEGAL.txt */

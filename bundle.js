(()=>{var yn=(i,e,t)=>()=>{if(t)throw t[0];try{return i&&(e=i(i=0)),e}catch(n){throw t=[n],n}};var fg=(i,e)=>()=>{try{return e||i((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};function dg(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function pg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ur(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function tm(){let i=Ur("canvas");return i.style.display="block",i}function Ha(...i){let e="THREE."+i.shift();Fr?Fr("log",e,...i):console.log(e,...i)}function nm(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ne(...i){i=nm(i);let e="THREE."+i.shift();if(Fr)Fr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ge(...i){i=nm(i);let e="THREE."+i.shift();if(Fr)Fr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Va(...i){let e=i.join(" ");e in Od||(Od[e]=!0,Ne(...i))}function im(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function ei(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(wn[i&255]+wn[i>>8&255]+wn[i>>16&255]+wn[i>>24&255]+"-"+wn[e&255]+wn[e>>8&255]+"-"+wn[e>>16&15|64]+wn[e>>24&255]+"-"+wn[t&63|128]+wn[t>>8&255]+"-"+wn[t>>16&255]+wn[t>>24&255]+wn[n&255]+wn[n>>8&255]+wn[n>>16&255]+wn[n>>24&255]).toLowerCase()}function et(i,e,t){return Math.max(e,Math.min(t,i))}function ju(i,e){return(i%e+e)%e}function mg(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function gg(i,e,t){return i!==e?(t-i)/(e-i):0}function Oa(i,e,t){return(1-t)*i+t*e}function xg(i,e,t,n){return Oa(i,e,1-Math.exp(-t*n))}function _g(i,e=1){return e-Math.abs(ju(i,e*2)-e)}function yg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function vg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Mg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function bg(i,e){return i+Math.random()*(e-i)}function Sg(i){return i*(.5-Math.random())}function wg(i){i!==void 0&&(kd=i);let e=kd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Tg(i){return i*Fa}function Eg(i){return i*qs}function Ag(i){return(i&i-1)===0&&i!==0}function Rg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Cg(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ig(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),u=a((e+n)/2),h=r((e-n)/2),f=a((e-n)/2),d=r((n-e)/2),p=a((n-e)/2);switch(s){case"XYX":i.set(o*u,l*h,l*f,o*c);break;case"YZY":i.set(l*f,o*u,l*h,o*c);break;case"ZXZ":i.set(l*h,l*f,o*u,o*c);break;case"XZX":i.set(o*u,l*p,l*d,o*c);break;case"YXY":i.set(l*d,o*u,l*p,o*c);break;case"ZYZ":i.set(l*p,l*d,o*u,o*c);break;default:Ne("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function fi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function St(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}function Pg(){let i={enabled:!0,workingColorSpace:vn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===xt&&(s.r=ji(s.r),s.g=ji(s.g),s.b=ji(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===xt&&(s.r=Lr(s.r),s.g=Lr(s.g),s.b=Lr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===is?za:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Va("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Va("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[vn]:{primaries:e,whitePoint:n,transfer:za,toXYZ:zd,fromXYZ:Hd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:gt},outputColorSpaceConfig:{drawingBufferColorSpace:gt}},[gt]:{primaries:e,whitePoint:n,transfer:xt,toXYZ:zd,fromXYZ:Hd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:gt}}}),i}function ji(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Lr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function Gh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?kl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ne("Texture: Unable to serialize Texture."),{})}function qh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}function eu(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Os.fromArray(i,r);let o=s.x*Math.abs(Os.x)+s.y*Math.abs(Os.y)+s.z*Math.abs(Os.z),l=e.dot(Os),c=t.dot(Os),u=n.dot(Os);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}function Xg(i,e,t,n,s,r,a,o){let l;if(e.side===Mn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===pi,o),l===null)return null;fl.copy(o),fl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(fl);return c<t.near||c>t.far?null:{distance:c,point:fl.clone(),object:i}}function dl(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,ll),i.getVertexPosition(l,cl),i.getVertexPosition(c,hl);let u=Xg(i,e,t,n,ll,cl,hl,$d);if(u){let h=new P;_s.getBarycoord($d,ll,cl,hl,h),s&&(u.uv=_s.getInterpolatedAttribute(s,o,l,c,h,new ne)),r&&(u.uv1=_s.getInterpolatedAttribute(r,o,l,c,h,new ne)),a&&(u.normal=_s.getInterpolatedAttribute(a,o,l,c,h,new P),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new P,materialIndex:0};_s.getNormal(ll,cl,hl,f.normal),u.face=f,u.barycoord=h}return u}function _l(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Hl.fromBufferAttribute(o,s),Vl.fromBufferAttribute(o,r),t.distanceSqToSegment(Hl,Vl,hu,lp)>n)return;hu.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(hu);if(!(c<e.near||c>e.far))return{distance:c,point:lp.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}function fp(i,e,t,n,s,r,a){let o=bu.distanceSqToPoint(i);if(o<t){let l=new P;bu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}function $u(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,h){let f=(a-r)/c-(o-r)/(c+u)+(o-a)/u,d=(o-a)/u-(l-a)/(u+h)+(l-o)/h;f*=u,d*=u,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}function dp(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function $g(i,e){let t=1-i;return t*t*e}function Qg(i,e){return 2*(1-i)*i*e}function ex(i,e){return i*i*e}function ka(i,e,t,n){return $g(i,e)+Qg(i,t)+ex(i,n)}function tx(i,e){let t=1-i;return t*t*t*e}function nx(i,e){let t=1-i;return 3*t*t*i*e}function ix(i,e){return 3*(1-i)*i*i*e}function sx(i,e){return i*i*i*e}function Ba(i,e,t,n,s){return tx(i,e)+nx(i,t)+ix(i,n)+sx(i,s)}function rx(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=am(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=hx(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let u=o,h=l;for(let f=t;f<s;f+=t){let d=i[f],p=i[f+1];d<o&&(o=d),p<l&&(l=p),d>u&&(u=d),p>h&&(h=p)}c=Math.max(u-o,h-l),c=c!==0?32767/c:0}return lo(r,a,t,o,l,c,0),a}function am(i,e,t,n,s){let r;if(s===Mx(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=pp(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=pp(a/n|0,i[a],i[a+1],r);return r&&Zr(r,r.next)&&(ho(r),r=r.next),r}function Js(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Zr(t,t.next)||zt(t.prev,t,t.next)===0)){if(ho(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function lo(i,e,t,n,s,r,a){if(!i)return;!a&&r&&mx(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?ox(i,n,s,r):ax(i)){e.push(l.i,i.i,c.i),ho(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=lx(Js(i),e),lo(i,e,t,n,s,r,2)):a===2&&cx(i,e,t,n,s,r):lo(Js(i),e,t,n,s,r,1);break}}}function ax(i){let e=i.prev,t=i,n=i.next;if(zt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,u=Math.min(s,r,a),h=Math.min(o,l,c),f=Math.max(s,r,a),d=Math.max(o,l,c),p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=f&&p.y>=h&&p.y<=d&&Ua(s,o,r,l,a,c,p.x,p.y)&&zt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function ox(i,e,t,n){let s=i.prev,r=i,a=i.next;if(zt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,h=r.y,f=a.y,d=Math.min(o,l,c),p=Math.min(u,h,f),x=Math.max(o,l,c),g=Math.max(u,h,f),m=Su(d,p,e,t,n),_=Su(x,g,e,t,n),v=i.prevZ,M=i.nextZ;for(;v&&v.z>=m&&M&&M.z<=_;){if(v.x>=d&&v.x<=x&&v.y>=p&&v.y<=g&&v!==s&&v!==a&&Ua(o,u,l,h,c,f,v.x,v.y)&&zt(v.prev,v,v.next)>=0||(v=v.prevZ,M.x>=d&&M.x<=x&&M.y>=p&&M.y<=g&&M!==s&&M!==a&&Ua(o,u,l,h,c,f,M.x,M.y)&&zt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;v&&v.z>=m;){if(v.x>=d&&v.x<=x&&v.y>=p&&v.y<=g&&v!==s&&v!==a&&Ua(o,u,l,h,c,f,v.x,v.y)&&zt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;M&&M.z<=_;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=g&&M!==s&&M!==a&&Ua(o,u,l,h,c,f,M.x,M.y)&&zt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function lx(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Zr(n,s)&&lm(n,t,t.next,s)&&co(n,s)&&co(s,n)&&(e.push(n.i,t.i,s.i),ho(t),ho(t.next),t=i=s),t=t.next}while(t!==i);return Js(t)}function cx(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&_x(a,o)){let l=cm(a,o);a=Js(a,a.next),l=Js(l,l.next),lo(a,e,t,n,s,r,0),lo(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function hx(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=am(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(xx(c))}s.sort(ux);for(let r=0;r<s.length;r++)t=fx(s[r],t);return t}function ux(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function fx(i,e){let t=dx(i,e);if(!t)return e;let n=cm(t,i);return Js(n,n.next),Js(t,t.next)}function dx(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Zr(i,t))return t;do{if(Zr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,a=t.x<t.next.x?t:t.next,h===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&om(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let h=Math.abs(s-t.y)/(n-t.x);co(t,i)&&(h<u||h===u&&(t.x>a.x||t.x===a.x&&px(a,t)))&&(a=t,u=h)}t=t.next}while(t!==o);return a}function px(i,e){return zt(i.prev,i,e.prev)<0&&zt(e.next,i,i.next)<0}function mx(i,e,t,n){let s=i;do s.z===0&&(s.z=Su(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,gx(s)}function gx(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Su(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function xx(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function om(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Ua(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&om(i,e,t,n,s,r,a,o)}function _x(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!yx(i,e)&&(co(i,e)&&co(e,i)&&vx(i,e)&&(zt(i.prev,i,e.prev)||zt(i,e.prev,e))||Zr(i,e)&&zt(i.prev,i,i.next)>0&&zt(e.prev,e,e.next)>0)}function zt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Zr(i,e){return i.x===e.x&&i.y===e.y}function lm(i,e,t,n){let s=Sl(zt(i,e,t)),r=Sl(zt(i,e,n)),a=Sl(zt(t,n,i)),o=Sl(zt(t,n,e));return!!(s!==r&&a!==o||s===0&&bl(i,t,e)||r===0&&bl(i,n,e)||a===0&&bl(t,i,n)||o===0&&bl(t,e,n))}function bl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Sl(i){return i>0?1:i<0?-1:0}function yx(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&lm(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function co(i,e){return zt(i.prev,i,i.next)<0?zt(i,e,i.next)>=0&&zt(i,i.prev,e)>=0:zt(i,e,i.prev)<0||zt(i,i.next,e)<0}function vx(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function cm(i,e){let t=wu(i.i,i.x,i.y),n=wu(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function pp(i,e,t,n){let s=wu(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ho(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function wu(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Mx(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}function mp(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function gp(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}function Sx(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}function ir(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(Ne("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function En(i){let e={};for(let t=0;t<i.length;t++){let n=ir(i[t]);for(let s in n)e[s]=n[s]}return e}function wx(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Qu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}function wl(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ax(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function xp(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function um(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}function Rx(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ci;case"vector":case"vector2":case"vector3":case"vector4":return Pi;case"color":return xo;case"quaternion":return Ii;case"bool":case"boolean":return es;case"string":return ts}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Cx(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Rx(i.type);if(i.times===void 0){let t=[],n=[];um(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}function _p(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}function nf(i,e,t,n){let s=kx(n);switch(t){case qu:return i*e;case mc:return i*e/s.components*s.byteLength;case gc:return i*e/s.components*s.byteLength;case nr:return i*e*2/s.components*s.byteLength;case xc:return i*e*2/s.components*s.byteLength;case Yu:return i*e*3/s.components*s.byteLength;case Kn:return i*e*4/s.components*s.byteLength;case _c:return i*e*4/s.components*s.byteLength;case Ao:case Ro:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Co:case Io:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case vc:case bc:return Math.max(i,16)*Math.max(e,8)/4;case yc:case Mc:return Math.max(i,8)*Math.max(e,8)/2;case Sc:case wc:case Ec:case Ac:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Tc:case Rc:case Cc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ic:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Pc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Lc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Dc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Nc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Uc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Fc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Oc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case kc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Bc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case zc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Hc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Vc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Gc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Wc:case Xc:case qc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Yc:case Kc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Zc:case jc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function kx(i){switch(i){case On:case Vu:return{byteLength:1,components:1};case Qr:case Gu:case Ui:return{byteLength:2,components:1};case dc:case pc:return{byteLength:2,components:4};case _i:case fc:case Yn:return{byteLength:4,components:1};case Wu:case Xu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}var Sp,Pu,wp,wo,oc,Jr,pi,Mn,en,Ni,Vs,Lu,Du,Nu,Tp,ys,Ep,Ap,Rp,Cp,Ip,Pp,Lp,Dp,Rl,Cl,Np,Up,Fp,Op,kp,Bp,zp,Hp,Vp,Il,Pl,Ll,Gs,Dl,Nl,Ul,Fl,lc,Gp,Wp,gi,Uu,Fu,Ou,To,ku,Bu,zu,gu,Xp,Hu,Ts,er,cc,hc,Eo,ti,Qn,Dr,Kt,uc,tr,Zt,$r,xi,On,Vu,Gu,Qr,fc,_i,Yn,Ui,dc,pc,ea,Wu,Xu,qu,Yu,Kn,Ti,Es,mc,gc,nr,xc,_c,Ao,Ro,Co,Io,yc,vc,Mc,bc,Sc,wc,Tc,Ec,Ac,Rc,Cc,Ic,Pc,Lc,Dc,Nc,Uc,Fc,Oc,kc,Bc,zc,Hc,Vc,Gc,Wc,Xc,qc,Yc,Kc,Zc,jc,Ws,Xs,Al,xu,_u,yu,vu,qp,Ku,Po,ta,Yp,Jc,Kp,is,gt,vn,za,xt,zs,Mu,Zp,jp,Jp,$c,$p,Qp,Qc,em,Ol,Zu,di,Nr,Od,Fr,sm,Ji,wn,kd,Fa,qs,Ju,ne,Vn,P,Hh,Bd,Qe,Vh,zd,Hd,ct,_r,kl,Lg,Or,Dg,Wh,ln,Lt,Bl,Gn,Ga,zl,Ze,yr,ci,Ng,Ug,fs,$o,zn,Vd,Gd,ni,Wa,Fg,Wd,vr,Wi,Qo,Ra,Og,kg,Xd,qd,Yd,Kd,Bg,Mr,Xh,Dt,tt,zg,kr,rm,ds,el,Le,Tn,Xa,$i,hi,Xi,Yh,qi,br,Sr,Zd,Kh,Zh,jh,Jh,$h,Qh,_s,Wn,Yi,ui,tl,wr,Tr,Er,ps,ms,Fs,Ca,nl,il,Os,Qt,sl,Hg,Gt,qa,Ya,Ye,Vg,Ia,tu,Dn,Gg,$n,nu,Ar,Hn,Pa,pn,_t,Br,In,zr,Wg,Pn,Ki,iu,rl,gs,su,al,ru,Ys,cn,jd,ks,ol,Jd,ll,cl,hl,au,ul,$d,fl,Xe,Qd,ep,tp,qg,np,pl,ou,ip,lu,Ka,Hr,Vr,sp,Yg,Za,vs,Rr,rp,ml,ap,Kg,La,Da,Qi,cu,Zg,jg,Si,Bs,Jg,gl,Gr,Ms,Hl,Vl,op,Na,xl,hu,lp,Ks,cp,hp,Zs,ja,Wr,up,bu,yl,vl,Ja,$a,Ei,bs,Gl,Qa,mn,eo,to,Xr,qr,Xn,Yr,Wl,Ml,uu,fu,du,js,no,Xl,io,ql,so,ro,ao,Yl,Kl,oo,Kr,Tu,Hs,uo,bx,fo,Nn,Ss,Ai,po,mo,hm,Tx,Ex,qn,Zl,ut,Un,go,jl,Jl,Ri,$l,Ql,ec,tc,Fn,es,xo,Ci,nc,Ii,ts,Pi,_o,wi,ic,fm,Li,Zi,Eu,jr,Cr,sc,mi,$s,Qs,pu,yp,vp,yo,Tl,El,bi,vo,xs,Mp,bp,Vt,Au,Mo,Ru,ii,ws,Cu,Di,ns,mu,bo,Ir,Pr,rc,ac,So,ef,Ix,tf,Px,Lx,Dx,Nx,Ux,Fx,Ox,Iu,It,rS,sf=yn(()=>{Sp=0,Pu=1,wp=2,wo=1,oc=2,Jr=3,pi=0,Mn=1,en=2,Ni=0,Vs=1,Lu=2,Du=3,Nu=4,Tp=5,ys=100,Ep=101,Ap=102,Rp=103,Cp=104,Ip=200,Pp=201,Lp=202,Dp=203,Rl=204,Cl=205,Np=206,Up=207,Fp=208,Op=209,kp=210,Bp=211,zp=212,Hp=213,Vp=214,Il=0,Pl=1,Ll=2,Gs=3,Dl=4,Nl=5,Ul=6,Fl=7,lc=0,Gp=1,Wp=2,gi=0,Uu=1,Fu=2,Ou=3,To=4,ku=5,Bu=6,zu=7,gu="attached",Xp="detached",Hu=300,Ts=301,er=302,cc=303,hc=304,Eo=306,ti=1e3,Qn=1001,Dr=1002,Kt=1003,uc=1004,tr=1005,Zt=1006,$r=1007,xi=1008,On=1009,Vu=1010,Gu=1011,Qr=1012,fc=1013,_i=1014,Yn=1015,Ui=1016,dc=1017,pc=1018,ea=1020,Wu=35902,Xu=35899,qu=1021,Yu=1022,Kn=1023,Ti=1026,Es=1027,mc=1028,gc=1029,nr=1030,xc=1031,_c=1033,Ao=33776,Ro=33777,Co=33778,Io=33779,yc=35840,vc=35841,Mc=35842,bc=35843,Sc=36196,wc=37492,Tc=37496,Ec=37488,Ac=37489,Rc=37490,Cc=37491,Ic=37808,Pc=37809,Lc=37810,Dc=37811,Nc=37812,Uc=37813,Fc=37814,Oc=37815,kc=37816,Bc=37817,zc=37818,Hc=37819,Vc=37820,Gc=37821,Wc=36492,Xc=36494,qc=36495,Yc=36283,Kc=36284,Zc=36285,jc=36286,Ws=2300,Xs=2301,Al=2302,xu=2303,_u=2400,yu=2401,vu=2402,qp=2500,Ku=0,Po=1,ta=2,Yp=3200,Jc=0,Kp=1,is="",gt="srgb",vn="srgb-linear",za="linear",xt="srgb",zs=7680,Mu=519,Zp=512,jp=513,Jp=514,$c=515,$p=516,Qp=517,Qc=518,em=519,Ol=35044,Zu="300 es",di=2e3,Nr=2001;Od={},Fr=null;sm={[Il]:Pl,[Ll]:Ul,[Dl]:Fl,[Gs]:Nl,[Pl]:Il,[Ul]:Ll,[Fl]:Dl,[Nl]:Gs},Ji=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],kd=1234567,Fa=Math.PI/180,qs=180/Math.PI;Ju={DEG2RAD:Fa,RAD2DEG:qs,generateUUID:ei,clamp:et,euclideanModulo:ju,mapLinear:mg,inverseLerp:gg,lerp:Oa,damp:xg,pingpong:_g,smoothstep:yg,smootherstep:vg,randInt:Mg,randFloat:bg,randFloatSpread:Sg,seededRandom:wg,degToRad:Tg,radToDeg:Eg,isPowerOfTwo:Ag,ceilPowerOfTwo:Rg,floorPowerOfTwo:Cg,setQuaternionFromProperEuler:Ig,normalize:St,denormalize:fi},ne=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Vn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],f=r[a+0],d=r[a+1],p=r[a+2],x=r[a+3];if(h!==x||l!==f||c!==d||u!==p){let g=l*f+c*d+u*p+h*x;g<0&&(f=-f,d=-d,p=-p,x=-x,g=-g);let m=1-o;if(g<.9995){let _=Math.acos(g),v=Math.sin(_);m=Math.sin(m*_)/v,o=Math.sin(o*_)/v,l=l*m+f*o,c=c*m+d*o,u=u*m+p*o,h=h*m+x*o}else{l=l*m+f*o,c=c*m+d*o,u=u*m+p*o,h=h*m+x*o;let _=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=_,c*=_,u*=_,h*=_}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return e[t]=o*p+u*h+l*d-c*f,e[t+1]=l*p+u*f+c*h-o*d,e[t+2]=c*p+u*d+o*f-l*h,e[t+3]=u*p-o*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),h=o(r/2),f=l(n/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"YXZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"ZXY":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"ZYX":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"YZX":this._x=f*u*h+c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h-f*d*p;break;case"XZY":this._x=f*u*h-c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h+f*d*p;break;default:Ne("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+o+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>h){let d=2*Math.sqrt(1+n-o-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>h){let d=2*Math.sqrt(1+o-n-h);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Bd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Bd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),h=2*(r*n-a*t);return this.x=t+l*c+a*h-o*u,this.y=n+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Hh.copy(this).projectOnVector(e),this.sub(Hh)}reflect(e){return this.sub(Hh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Hh=new P,Bd=new Vn,Qe=class i{constructor(e,t,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],p=n[8],x=s[0],g=s[3],m=s[6],_=s[1],v=s[4],M=s[7],E=s[2],S=s[5],A=s[8];return r[0]=a*x+o*_+l*E,r[3]=a*g+o*v+l*S,r[6]=a*m+o*M+l*A,r[1]=c*x+u*_+h*E,r[4]=c*g+u*v+h*S,r[7]=c*m+u*M+h*A,r[2]=f*x+d*_+p*E,r[5]=f*g+d*v+p*S,r[8]=f*m+d*M+p*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,f=o*l-u*r,d=c*r-a*l,p=t*h+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=h*x,e[1]=(s*c-u*n)*x,e[2]=(o*n-s*a)*x,e[3]=f*x,e[4]=(u*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Vh.makeScale(e,t)),this}rotate(e){return this.premultiply(Vh.makeRotation(-e)),this}translate(e,t){return this.premultiply(Vh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Vh=new Qe,zd=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hd=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ct=Pg();kl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{_r===void 0&&(_r=Ur("canvas")),_r.width=e.width,_r.height=e.height;let s=_r.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=_r}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ur("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ji(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ji(t[n]/255)*255):t[n]=ji(t[n]);return{data:t,width:e.width,height:e.height}}else return Ne("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Lg=0,Or=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Lg++}),this.uuid=ei(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Gh(s[a].image)):r.push(Gh(s[a]))}else r=Gh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};Dg=0,Wh=new P,ln=class i extends Ji{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Qn,s=Qn,r=Zt,a=xi,o=Kn,l=On,c=i.DEFAULT_ANISOTROPY,u=is){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Dg++}),this.uuid=ei(),this.name="",this.source=new Or(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ne(0,0),this.repeat=new ne(1,1),this.center=new ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Wh).x}get height(){return this.source.getSize(Wh).y}get depth(){return this.source.getSize(Wh).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ne(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ne(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Hu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ti:e.x=e.x-Math.floor(e.x);break;case Qn:e.x=e.x<0?0:1;break;case Dr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ti:e.y=e.y-Math.floor(e.y);break;case Qn:e.y=e.y<0?0:1;break;case Dr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=Hu;ln.DEFAULT_ANISOTROPY=1;Lt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,M=(d+1)/2,E=(m+1)/2,S=(u+f)/4,A=(h+x)/4,y=(p+g)/4;return v>M&&v>E?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=S/n,r=A/n):M>E?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=S/s,r=y/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=A/r,s=y/r),this.set(n,s,r,t),this}let _=Math.sqrt((g-p)*(g-p)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(h-x)/_,this.z=(f-u)/_,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Bl=class extends Ji{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Lt(0,0,e,t),this.scissorTest=!1,this.viewport=new Lt(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:n.depth},r=new ln(s),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Zt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Or(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gn=class extends Bl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ga=class extends ln{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},zl=class extends ln{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ze=class i{constructor(e,t,n,s,r,a,o,l,c,u,h,f,d,p,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,h,f,d,p,x,g)}set(e,t,n,s,r,a,o,l,c,u,h,f,d,p,x,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=f,m[3]=d,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();let t=this.elements,n=e.elements,s=1/yr.setFromMatrixColumn(e,0).length(),r=1/yr.setFromMatrixColumn(e,1).length(),a=1/yr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=a*u,d=a*h,p=o*u,x=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+p*c,t[5]=f-x*c,t[9]=-o*l,t[2]=x-f*c,t[6]=p+d*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*u,d=l*h,p=c*u,x=c*h;t[0]=f+x*o,t[4]=p*o-d,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=d*o-p,t[6]=x+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*u,d=l*h,p=c*u,x=c*h;t[0]=f-x*o,t[4]=-a*h,t[8]=p+d*o,t[1]=d+p*o,t[5]=a*u,t[9]=x-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*u,d=a*h,p=o*u,x=o*h;t[0]=l*u,t[4]=p*c-d,t[8]=f*c+x,t[1]=l*h,t[5]=x*c+f,t[9]=d*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,d=a*c,p=o*l,x=o*c;t[0]=l*u,t[4]=x-f*h,t[8]=p*h+d,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=d*h+p,t[10]=f-x*h}else if(e.order==="XZY"){let f=a*l,d=a*c,p=o*l,x=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+x,t[5]=a*u,t[9]=d*h-p,t[2]=p*h-d,t[6]=o*u,t[10]=x*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ng,e,Ug)}lookAt(e,t,n){let s=this.elements;return zn.subVectors(e,t),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),fs.crossVectors(n,zn),fs.lengthSq()===0&&(Math.abs(n.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),fs.crossVectors(n,zn)),fs.normalize(),$o.crossVectors(zn,fs),s[0]=fs.x,s[4]=$o.x,s[8]=zn.x,s[1]=fs.y,s[5]=$o.y,s[9]=zn.y,s[2]=fs.z,s[6]=$o.z,s[10]=zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],p=n[2],x=n[6],g=n[10],m=n[14],_=n[3],v=n[7],M=n[11],E=n[15],S=s[0],A=s[4],y=s[8],w=s[12],L=s[1],C=s[5],U=s[9],O=s[13],V=s[2],B=s[6],z=s[10],H=s[14],re=s[3],te=s[7],ve=s[11],be=s[15];return r[0]=a*S+o*L+l*V+c*re,r[4]=a*A+o*C+l*B+c*te,r[8]=a*y+o*U+l*z+c*ve,r[12]=a*w+o*O+l*H+c*be,r[1]=u*S+h*L+f*V+d*re,r[5]=u*A+h*C+f*B+d*te,r[9]=u*y+h*U+f*z+d*ve,r[13]=u*w+h*O+f*H+d*be,r[2]=p*S+x*L+g*V+m*re,r[6]=p*A+x*C+g*B+m*te,r[10]=p*y+x*U+g*z+m*ve,r[14]=p*w+x*O+g*H+m*be,r[3]=_*S+v*L+M*V+E*re,r[7]=_*A+v*C+M*B+E*te,r[11]=_*y+v*U+M*z+E*ve,r[15]=_*w+v*O+M*H+E*be,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],p=e[3],x=e[7],g=e[11],m=e[15],_=l*d-c*f,v=o*d-c*h,M=o*f-l*h,E=a*d-c*u,S=a*f-l*u,A=a*h-o*u;return t*(x*_-g*v+m*M)-n*(p*_-g*E+m*S)+s*(p*v-x*E+m*A)-r*(p*M-x*S+g*A)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],p=e[12],x=e[13],g=e[14],m=e[15],_=t*o-n*a,v=t*l-s*a,M=t*c-r*a,E=n*l-s*o,S=n*c-r*o,A=s*c-r*l,y=u*x-h*p,w=u*g-f*p,L=u*m-d*p,C=h*g-f*x,U=h*m-d*x,O=f*m-d*g,V=_*O-v*U+M*C+E*L-S*w+A*y;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/V;return e[0]=(o*O-l*U+c*C)*B,e[1]=(s*U-n*O-r*C)*B,e[2]=(x*A-g*S+m*E)*B,e[3]=(f*S-h*A-d*E)*B,e[4]=(l*L-a*O-c*w)*B,e[5]=(t*O-s*L+r*w)*B,e[6]=(g*M-p*A-m*v)*B,e[7]=(u*A-f*M+d*v)*B,e[8]=(a*U-o*L+c*y)*B,e[9]=(n*L-t*U-r*y)*B,e[10]=(p*S-x*M+m*_)*B,e[11]=(h*M-u*S-d*_)*B,e[12]=(o*w-a*C-l*y)*B,e[13]=(t*C-n*w+s*y)*B,e[14]=(x*v-p*E-g*_)*B,e[15]=(u*E-h*v+f*_)*B,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,h=o+o,f=r*c,d=r*u,p=r*h,x=a*u,g=a*h,m=o*h,_=l*c,v=l*u,M=l*h,E=n.x,S=n.y,A=n.z;return s[0]=(1-(x+m))*E,s[1]=(d+M)*E,s[2]=(p-v)*E,s[3]=0,s[4]=(d-M)*S,s[5]=(1-(f+m))*S,s[6]=(g+_)*S,s[7]=0,s[8]=(p+v)*A,s[9]=(g-_)*A,s[10]=(1-(f+x))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinant();if(r===0)return n.set(1,1,1),t.identity(),this;let a=yr.set(s[0],s[1],s[2]).length(),o=yr.set(s[4],s[5],s[6]).length(),l=yr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ci.copy(this);let c=1/a,u=1/o,h=1/l;return ci.elements[0]*=c,ci.elements[1]*=c,ci.elements[2]*=c,ci.elements[4]*=u,ci.elements[5]*=u,ci.elements[6]*=u,ci.elements[8]*=h,ci.elements[9]*=h,ci.elements[10]*=h,t.setFromRotationMatrix(ci),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=di,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===di)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Nr)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=di,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===di)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===Nr)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},yr=new P,ci=new Ze,Ng=new P(0,0,0),Ug=new P(1,1,1),fs=new P,$o=new P,zn=new P,Vd=new Ze,Gd=new Vn,ni=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-et(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(et(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-et(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Ne("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Vd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Vd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Gd.setFromEuler(this),this.setFromQuaternion(Gd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ni.DEFAULT_ORDER="XYZ";Wa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Fg=0,Wd=new P,vr=new Vn,Wi=new Ze,Qo=new P,Ra=new P,Og=new P,kg=new Vn,Xd=new P(1,0,0),qd=new P(0,1,0),Yd=new P(0,0,1),Kd={type:"added"},Bg={type:"removed"},Mr={type:"childadded",child:null},Xh={type:"childremoved",child:null},Dt=class i extends Ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fg++}),this.uuid=ei(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new P,t=new ni,n=new Vn,s=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ze},normalMatrix:{value:new Qe}}),this.matrix=new Ze,this.matrixWorld=new Ze,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return vr.setFromAxisAngle(e,t),this.quaternion.multiply(vr),this}rotateOnWorldAxis(e,t){return vr.setFromAxisAngle(e,t),this.quaternion.premultiply(vr),this}rotateX(e){return this.rotateOnAxis(Xd,e)}rotateY(e){return this.rotateOnAxis(qd,e)}rotateZ(e){return this.rotateOnAxis(Yd,e)}translateOnAxis(e,t){return Wd.copy(e).applyQuaternion(this.quaternion),this.position.add(Wd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Xd,e)}translateY(e){return this.translateOnAxis(qd,e)}translateZ(e){return this.translateOnAxis(Yd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Wi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Qo.copy(e):Qo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ra.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wi.lookAt(Ra,Qo,this.up):Wi.lookAt(Qo,Ra,this.up),this.quaternion.setFromRotationMatrix(Wi),s&&(Wi.extractRotation(s.matrixWorld),vr.setFromRotationMatrix(Wi),this.quaternion.premultiply(vr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ge("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Kd),Mr.child=e,this.dispatchEvent(Mr),Mr.child=null):Ge("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Bg),Xh.child=e,this.dispatchEvent(Xh),Xh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Wi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Wi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Wi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Kd),Mr.child=e,this.dispatchEvent(Mr),Mr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ra,e,Og),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ra,kg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),f=a(e.skeletons),d=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),e.pivot!==null&&(this.pivot=e.pivot.clone()),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Dt.DEFAULT_UP=new P(0,1,0);Dt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;tt=class extends Dt{constructor(){super(),this.isGroup=!0,this.type="Group"}},zg={type:"move"},kr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(zg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new tt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},rm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ds={h:0,s:0,l:0},el={h:0,s:0,l:0};Le=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,ct.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ct.workingColorSpace){if(e=ju(e,1),t=et(t,0,1),n=et(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=qh(a,r,e+1/3),this.g=qh(a,r,e),this.b=qh(a,r,e-1/3)}return ct.colorSpaceToWorking(this,s),this}setStyle(e,t=gt){function n(r){r!==void 0&&parseFloat(r)<1&&Ne("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ne("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ne("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=gt){let n=rm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ne("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ji(e.r),this.g=ji(e.g),this.b=ji(e.b),this}copyLinearToSRGB(e){return this.r=Lr(e.r),this.g=Lr(e.g),this.b=Lr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=gt){return ct.workingToColorSpace(Tn.copy(this),e),Math.round(et(Tn.r*255,0,255))*65536+Math.round(et(Tn.g*255,0,255))*256+Math.round(et(Tn.b*255,0,255))}getHexString(e=gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.workingToColorSpace(Tn.copy(this),t);let n=Tn.r,s=Tn.g,r=Tn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ct.workingColorSpace){return ct.workingToColorSpace(Tn.copy(this),t),e.r=Tn.r,e.g=Tn.g,e.b=Tn.b,e}getStyle(e=gt){ct.workingToColorSpace(Tn.copy(this),e);let t=Tn.r,n=Tn.g,s=Tn.b;return e!==gt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ds),this.setHSL(ds.h+e,ds.s+t,ds.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ds),e.getHSL(el);let n=Oa(ds.h,el.h,t),s=Oa(ds.s,el.s,t),r=Oa(ds.l,el.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Tn=new Le;Le.NAMES=rm;Xa=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Le(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},$i=class extends Dt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ni,this.environmentIntensity=1,this.environmentRotation=new ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},hi=new P,Xi=new P,Yh=new P,qi=new P,br=new P,Sr=new P,Zd=new P,Kh=new P,Zh=new P,jh=new P,Jh=new Lt,$h=new Lt,Qh=new Lt,_s=class i{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),hi.subVectors(e,t),s.cross(hi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){hi.subVectors(s,t),Xi.subVectors(n,t),Yh.subVectors(e,t);let a=hi.dot(hi),o=hi.dot(Xi),l=hi.dot(Yh),c=Xi.dot(Xi),u=Xi.dot(Yh),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(c*l-o*u)*f,p=(a*u-o*l)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,qi)===null?!1:qi.x>=0&&qi.y>=0&&qi.x+qi.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,qi.x),l.addScaledVector(a,qi.y),l.addScaledVector(o,qi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Jh.setScalar(0),$h.setScalar(0),Qh.setScalar(0),Jh.fromBufferAttribute(e,t),$h.fromBufferAttribute(e,n),Qh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Jh,r.x),a.addScaledVector($h,r.y),a.addScaledVector(Qh,r.z),a}static isFrontFacing(e,t,n,s){return hi.subVectors(n,t),Xi.subVectors(e,t),hi.cross(Xi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return hi.subVectors(this.c,this.b),Xi.subVectors(this.a,this.b),hi.cross(Xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;br.subVectors(s,n),Sr.subVectors(r,n),Kh.subVectors(e,n);let l=br.dot(Kh),c=Sr.dot(Kh);if(l<=0&&c<=0)return t.copy(n);Zh.subVectors(e,s);let u=br.dot(Zh),h=Sr.dot(Zh);if(u>=0&&h<=u)return t.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(n).addScaledVector(br,a);jh.subVectors(e,r);let d=br.dot(jh),p=Sr.dot(jh);if(p>=0&&d<=p)return t.copy(r);let x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Sr,o);let g=u*p-d*h;if(g<=0&&h-u>=0&&d-p>=0)return Zd.subVectors(r,s),o=(h-u)/(h-u+(d-p)),t.copy(s).addScaledVector(Zd,o);let m=1/(g+x+f);return a=x*m,o=f*m,t.copy(n).addScaledVector(br,a).addScaledVector(Sr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Wn=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ui.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ui.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ui.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ui):ui.fromBufferAttribute(r,a),ui.applyMatrix4(e.matrixWorld),this.expandByPoint(ui);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),tl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),tl.copy(n.boundingBox)),tl.applyMatrix4(e.matrixWorld),this.union(tl)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ui),ui.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ca),nl.subVectors(this.max,Ca),wr.subVectors(e.a,Ca),Tr.subVectors(e.b,Ca),Er.subVectors(e.c,Ca),ps.subVectors(Tr,wr),ms.subVectors(Er,Tr),Fs.subVectors(wr,Er);let t=[0,-ps.z,ps.y,0,-ms.z,ms.y,0,-Fs.z,Fs.y,ps.z,0,-ps.x,ms.z,0,-ms.x,Fs.z,0,-Fs.x,-ps.y,ps.x,0,-ms.y,ms.x,0,-Fs.y,Fs.x,0];return!eu(t,wr,Tr,Er,nl)||(t=[1,0,0,0,1,0,0,0,1],!eu(t,wr,Tr,Er,nl))?!1:(il.crossVectors(ps,ms),t=[il.x,il.y,il.z],eu(t,wr,Tr,Er,nl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ui).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ui).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Yi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Yi=[new P,new P,new P,new P,new P,new P,new P,new P],ui=new P,tl=new Wn,wr=new P,Tr=new P,Er=new P,ps=new P,ms=new P,Fs=new P,Ca=new P,nl=new P,il=new P,Os=new P;Qt=new P,sl=new ne,Hg=0,Gt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Hg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ol,this.updateRanges=[],this.gpuType=Yn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)sl.fromBufferAttribute(this,t),sl.applyMatrix3(e),this.setXY(t,sl.x,sl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix3(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=fi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=St(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=fi(t,this.array)),t}setX(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=fi(t,this.array)),t}setY(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=fi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=fi(t,this.array)),t}setW(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),n=St(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),n=St(n,this.array),s=St(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),n=St(n,this.array),s=St(s,this.array),r=St(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ol&&(e.usage=this.usage),e}},qa=class extends Gt{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Ya=class extends Gt{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Ye=class extends Gt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Vg=new Wn,Ia=new P,tu=new P,Dn=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Vg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ia.subVectors(e,this.center);let t=Ia.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ia,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(tu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ia.copy(e.center).add(tu)),this.expandByPoint(Ia.copy(e.center).sub(tu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Gg=0,$n=new Ze,nu=new Dt,Ar=new P,Hn=new Wn,Pa=new Wn,pn=new P,_t=class i extends Ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gg++}),this.uuid=ei(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(dg(e)?Ya:qa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return $n.makeRotationFromQuaternion(e),this.applyMatrix4($n),this}rotateX(e){return $n.makeRotationX(e),this.applyMatrix4($n),this}rotateY(e){return $n.makeRotationY(e),this.applyMatrix4($n),this}rotateZ(e){return $n.makeRotationZ(e),this.applyMatrix4($n),this}translate(e,t,n){return $n.makeTranslation(e,t,n),this.applyMatrix4($n),this}scale(e,t,n){return $n.makeScale(e,t,n),this.applyMatrix4($n),this}lookAt(e){return nu.lookAt(e),nu.updateMatrix(),this.applyMatrix4(nu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ar).negate(),this.translate(Ar.x,Ar.y,Ar.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ye(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ne("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ge("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Hn.setFromBufferAttribute(r),this.morphTargetsRelative?(pn.addVectors(this.boundingBox.min,Hn.min),this.boundingBox.expandByPoint(pn),pn.addVectors(this.boundingBox.max,Hn.max),this.boundingBox.expandByPoint(pn)):(this.boundingBox.expandByPoint(Hn.min),this.boundingBox.expandByPoint(Hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ge('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Dn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ge("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(Hn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Pa.setFromBufferAttribute(o),this.morphTargetsRelative?(pn.addVectors(Hn.min,Pa.min),Hn.expandByPoint(pn),pn.addVectors(Hn.max,Pa.max),Hn.expandByPoint(pn)):(Hn.expandByPoint(Pa.min),Hn.expandByPoint(Pa.max))}Hn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)pn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(pn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)pn.fromBufferAttribute(o,c),l&&(Ar.fromBufferAttribute(e,c),pn.add(Ar)),s=Math.max(s,n.distanceToSquared(pn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ge('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ge("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Gt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let y=0;y<n.count;y++)o[y]=new P,l[y]=new P;let c=new P,u=new P,h=new P,f=new ne,d=new ne,p=new ne,x=new P,g=new P;function m(y,w,L){c.fromBufferAttribute(n,y),u.fromBufferAttribute(n,w),h.fromBufferAttribute(n,L),f.fromBufferAttribute(r,y),d.fromBufferAttribute(r,w),p.fromBufferAttribute(r,L),u.sub(c),h.sub(c),d.sub(f),p.sub(f);let C=1/(d.x*p.y-p.x*d.y);isFinite(C)&&(x.copy(u).multiplyScalar(p.y).addScaledVector(h,-d.y).multiplyScalar(C),g.copy(h).multiplyScalar(d.x).addScaledVector(u,-p.x).multiplyScalar(C),o[y].add(x),o[w].add(x),o[L].add(x),l[y].add(g),l[w].add(g),l[L].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let y=0,w=_.length;y<w;++y){let L=_[y],C=L.start,U=L.count;for(let O=C,V=C+U;O<V;O+=3)m(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let v=new P,M=new P,E=new P,S=new P;function A(y){E.fromBufferAttribute(s,y),S.copy(E);let w=o[y];v.copy(w),v.sub(E.multiplyScalar(E.dot(w))).normalize(),M.crossVectors(S,w);let C=M.dot(l[y])<0?-1:1;a.setXYZW(y,v.x,v.y,v.z,C)}for(let y=0,w=_.length;y<w;++y){let L=_[y],C=L.start,U=L.count;for(let O=C,V=C+U;O<V;O+=3)A(e.getX(O+0)),A(e.getX(O+1)),A(e.getX(O+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Gt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new P,r=new P,a=new P,o=new P,l=new P,c=new P,u=new P,h=new P;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),x=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,g),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),o.add(u),l.add(u),c.add(u),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)pn.fromBufferAttribute(e,t),pn.normalize(),e.setXYZ(t,pn.x,pn.y,pn.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,h=o.normalized,f=new c.constructor(l.length*u),d=0,p=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*u;for(let m=0;m<u;m++)f[p++]=c[d++]}return new Gt(f,u,h)}if(this.index===null)return Ne("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=e(f,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Br=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ol,this.updateRanges=[],this.version=0,this.uuid=ei()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ei()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ei()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},In=new P,zr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)In.fromBufferAttribute(this,t),In.applyMatrix4(e),this.setXYZ(t,In.x,In.y,In.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)In.fromBufferAttribute(this,t),In.applyNormalMatrix(e),this.setXYZ(t,In.x,In.y,In.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)In.fromBufferAttribute(this,t),In.transformDirection(e),this.setXYZ(t,In.x,In.y,In.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=fi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=St(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=fi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=fi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=fi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=fi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=St(t,this.array),n=St(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=St(t,this.array),n=St(n,this.array),s=St(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=St(t,this.array),n=St(n,this.array),s=St(s,this.array),r=St(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Ha("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Gt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ha("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Wg=0,Pn=class extends Ji{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wg++}),this.uuid=ei(),this.name="",this.type="Material",this.blending=Vs,this.side=pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rl,this.blendDst=Cl,this.blendEquation=ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Le(0,0,0),this.blendAlpha=0,this.depthFunc=Gs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zs,this.stencilZFail=zs,this.stencilZPass=zs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ne(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ne(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Vs&&(n.blending=this.blending),this.side!==pi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Rl&&(n.blendSrc=this.blendSrc),this.blendDst!==Cl&&(n.blendDst=this.blendDst),this.blendEquation!==ys&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Gs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Mu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==zs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==zs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==zs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ki=new P,iu=new P,rl=new P,gs=new P,su=new P,al=new P,ru=new P,Ys=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ki)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ki.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ki.copy(this.origin).addScaledVector(this.direction,t),Ki.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){iu.copy(e).add(t).multiplyScalar(.5),rl.copy(t).sub(e).normalize(),gs.copy(this.origin).sub(iu);let r=e.distanceTo(t)*.5,a=-this.direction.dot(rl),o=gs.dot(this.direction),l=-gs.dot(rl),c=gs.lengthSq(),u=Math.abs(1-a*a),h,f,d,p;if(u>0)if(h=a*l-o,f=a*o-l,p=r*u,h>=0)if(f>=-p)if(f<=p){let x=1/u;h*=x,f*=x,d=h*(h+a*f+2*o)+f*(a*h+f+2*l)+c}else f=r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f<=-p?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=p?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(iu).addScaledVector(rl,f),d}intersectSphere(e,t){Ki.subVectors(e.center,this.origin);let n=Ki.dot(this.direction),s=Ki.dot(Ki)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ki)!==null}intersectTriangle(e,t,n,s,r){su.subVectors(t,e),al.subVectors(n,e),ru.crossVectors(su,al);let a=this.direction.dot(ru),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;gs.subVectors(this.origin,e);let l=o*this.direction.dot(al.crossVectors(gs,al));if(l<0)return null;let c=o*this.direction.dot(su.cross(gs));if(c<0||l+c>a)return null;let u=-o*gs.dot(ru);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},cn=class extends Pn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=lc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},jd=new Ze,ks=new Ys,ol=new Dn,Jd=new P,ll=new P,cl=new P,hl=new P,au=new P,ul=new P,$d=new P,fl=new P,Xe=class extends Dt{constructor(e=new _t,t=new cn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){ul.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],h=r[l];u!==0&&(au.fromBufferAttribute(h,e),a?ul.addScaledVector(au,u):ul.addScaledVector(au.sub(t),u))}t.add(ul)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ol.copy(n.boundingSphere),ol.applyMatrix4(r),ks.copy(e.ray).recast(e.near),!(ol.containsPoint(ks.origin)===!1&&(ks.intersectSphere(ol,Jd)===null||ks.origin.distanceToSquared(Jd)>(e.far-e.near)**2))&&(jd.copy(r).invert(),ks.copy(e.ray).applyMatrix4(jd),!(n.boundingBox!==null&&ks.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ks)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=f.length;p<x;p++){let g=f[p],m=a[g.materialIndex],_=Math.max(g.start,d.start),v=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let M=_,E=v;M<E;M+=3){let S=o.getX(M),A=o.getX(M+1),y=o.getX(M+2);s=dl(this,m,e,n,c,u,h,S,A,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let _=o.getX(g),v=o.getX(g+1),M=o.getX(g+2);s=dl(this,a,e,n,c,u,h,_,v,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=f.length;p<x;p++){let g=f[p],m=a[g.materialIndex],_=Math.max(g.start,d.start),v=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let M=_,E=v;M<E;M+=3){let S=M,A=M+1,y=M+2;s=dl(this,m,e,n,c,u,h,S,A,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let _=g,v=g+1,M=g+2;s=dl(this,a,e,n,c,u,h,_,v,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};Qd=new P,ep=new Lt,tp=new Lt,qg=new P,np=new Ze,pl=new P,ou=new Dn,ip=new Ze,lu=new Ys,Ka=class extends Xe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=gu,this.bindMatrix=new Ze,this.bindMatrixInverse=new Ze,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Wn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,pl),this.boundingBox.expandByPoint(pl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Dn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,pl),this.boundingSphere.expandByPoint(pl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ou.copy(this.boundingSphere),ou.applyMatrix4(s),e.ray.intersectsSphere(ou)!==!1&&(ip.copy(s).invert(),lu.copy(e.ray).applyMatrix4(ip),!(this.boundingBox!==null&&lu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,lu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Lt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===gu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Xp?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ne("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;ep.fromBufferAttribute(s.attributes.skinIndex,e),tp.fromBufferAttribute(s.attributes.skinWeight,e),Qd.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=tp.getComponent(r);if(a!==0){let o=ep.getComponent(r);np.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(qg.copy(Qd).applyMatrix4(np),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},Hr=class extends Dt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Vr=class extends ln{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Kt,u=Kt,h,f){super(null,a,o,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},sp=new Ze,Yg=new Ze,Za=class i{constructor(e=[],t=[]){this.uuid=ei(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ne("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ze)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ze;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Yg;sp.multiplyMatrices(o,t[r]),sp.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Vr(t,e,e,Kn,Yn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(Ne("Skeleton: No bone found with UUID:",r),a=new Hr),this.bones.push(a),this.boneInverses.push(new Ze().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},vs=class extends Gt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Rr=new Ze,rp=new Ze,ml=[],ap=new Wn,Kg=new Ze,La=new Xe,Da=new Dn,Qi=class extends Xe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new vs(new Float32Array(n*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Kg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Wn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Rr),ap.copy(e.boundingBox).applyMatrix4(Rr),this.boundingBox.union(ap)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Dn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Rr),Da.copy(e.boundingSphere).applyMatrix4(Rr),this.boundingSphere.union(Da)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=e.previousInstanceMatrix.clone()),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(La.geometry=this.geometry,La.material=this.material,La.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Da.copy(this.boundingSphere),Da.applyMatrix4(n),e.ray.intersectsSphere(Da)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Rr),rp.multiplyMatrices(n,Rr),La.matrixWorld=rp,La.raycast(e,ml);for(let a=0,o=ml.length;a<o;a++){let l=ml[a];l.instanceId=r,l.object=this,t.push(l)}ml.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new vs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Vr(new Float32Array(s*this.count),s,this.count,mc,Yn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},cu=new P,Zg=new P,jg=new Qe,Si=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=cu.subVectors(n,t).cross(Zg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(cu),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||jg.getNormalMatrix(e),s=this.coplanarPoint(cu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Bs=new Dn,Jg=new ne(.5,.5),gl=new P,Gr=class{constructor(e=new Si,t=new Si,n=new Si,s=new Si,r=new Si,a=new Si){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=di,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],d=r[7],p=r[8],x=r[9],g=r[10],m=r[11],_=r[12],v=r[13],M=r[14],E=r[15];if(s[0].setComponents(c-a,d-u,m-p,E-_).normalize(),s[1].setComponents(c+a,d+u,m+p,E+_).normalize(),s[2].setComponents(c+o,d+h,m+x,E+v).normalize(),s[3].setComponents(c-o,d-h,m-x,E-v).normalize(),n)s[4].setComponents(l,f,g,M).normalize(),s[5].setComponents(c-l,d-f,m-g,E-M).normalize();else if(s[4].setComponents(c-l,d-f,m-g,E-M).normalize(),t===di)s[5].setComponents(c+l,d+f,m+g,E+M).normalize();else if(t===Nr)s[5].setComponents(l,f,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Bs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Bs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Bs)}intersectsSprite(e){Bs.center.set(0,0,0);let t=Jg.distanceTo(e.center);return Bs.radius=.7071067811865476+t,Bs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Bs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(gl.x=s.normal.x>0?e.max.x:e.min.x,gl.y=s.normal.y>0?e.max.y:e.min.y,gl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(gl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ms=class extends Pn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Le(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Hl=new P,Vl=new P,op=new Ze,Na=new Ys,xl=new Dn,hu=new P,lp=new P,Ks=class extends Dt{constructor(e=new _t,t=new Ms){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Hl.fromBufferAttribute(t,s-1),Vl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Hl.distanceTo(Vl);e.setAttribute("lineDistance",new Ye(n,1))}else Ne("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xl.copy(n.boundingSphere),xl.applyMatrix4(s),xl.radius+=r,e.ray.intersectsSphere(xl)===!1)return;op.copy(s).invert(),Na.copy(e.ray).applyMatrix4(op);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let x=d,g=p-1;x<g;x+=c){let m=u.getX(x),_=u.getX(x+1),v=_l(this,e,Na,l,m,_,x);v&&t.push(v)}if(this.isLineLoop){let x=u.getX(p-1),g=u.getX(d),m=_l(this,e,Na,l,x,g,p-1);m&&t.push(m)}}else{let d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let x=d,g=p-1;x<g;x+=c){let m=_l(this,e,Na,l,x,x+1,x);m&&t.push(m)}if(this.isLineLoop){let x=_l(this,e,Na,l,p-1,d,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};cp=new P,hp=new P,Zs=class extends Ks{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)cp.fromBufferAttribute(t,s),hp.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+cp.distanceTo(hp);e.setAttribute("lineDistance",new Ye(n,1))}else Ne("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ja=class extends Ks{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Wr=class extends Pn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},up=new Ze,bu=new Ys,yl=new Dn,vl=new P,Ja=class extends Dt{constructor(e=new _t,t=new Wr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),yl.copy(n.boundingSphere),yl.applyMatrix4(s),yl.radius+=r,e.ray.intersectsSphere(yl)===!1)return;up.copy(s).invert(),bu.copy(e.ray).applyMatrix4(up);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=f,x=d;p<x;p++){let g=c.getX(p);vl.fromBufferAttribute(h,g),fp(vl,g,l,s,e,t,this)}}else{let f=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let p=f,x=d;p<x;p++)vl.fromBufferAttribute(h,p),fp(vl,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};$a=class extends ln{constructor(e=[],t=Ts,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ei=class extends ln{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},bs=class extends ln{constructor(e,t,n=_i,s,r,a,o=Kt,l=Kt,c,u=Ti,h=1){if(u!==Ti&&u!==Es)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Or(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Gl=class extends bs{constructor(e,t=_i,n=Ts,s,r,a=Kt,o=Kt,l,c=Ti){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Qa=class extends ln{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},mn=class i extends _t{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],f=0,d=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ye(c,3)),this.setAttribute("normal",new Ye(u,3)),this.setAttribute("uv",new Ye(h,2));function p(x,g,m,_,v,M,E,S,A,y,w){let L=M/A,C=E/y,U=M/2,O=E/2,V=S/2,B=A+1,z=y+1,H=0,re=0,te=new P;for(let ve=0;ve<z;ve++){let be=ve*C-O;for(let Me=0;Me<B;Me++){let We=Me*L-U;te[x]=We*_,te[g]=be*v,te[m]=V,c.push(te.x,te.y,te.z),te[x]=0,te[g]=0,te[m]=S>0?1:-1,u.push(te.x,te.y,te.z),h.push(Me/A),h.push(1-ve/y),H+=1}}for(let ve=0;ve<y;ve++)for(let be=0;be<A;be++){let Me=f+be+B*ve,We=f+be+B*(ve+1),Mt=f+(be+1)+B*(ve+1),wt=f+(be+1)+B*ve;l.push(Me,We,wt),l.push(We,Mt,wt),re+=6}o.addGroup(d,re,w),d+=re,f+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},eo=class i extends _t{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],u=t/2,h=Math.PI/2*e,f=t,d=2*h+f,p=n*2+r,x=s+1,g=new P,m=new P;for(let _=0;_<=p;_++){let v=0,M=0,E=0,S=0;if(_<=n){let w=_/n,L=w*Math.PI/2;M=-u-e*Math.cos(L),E=e*Math.sin(L),S=-e*Math.cos(L),v=w*h}else if(_<=n+r){let w=(_-n)/r;M=-u+w*t,E=e,S=0,v=h+w*f}else{let w=(_-n-r)/n,L=w*Math.PI/2;M=u+e*Math.sin(L),E=e*Math.cos(L),S=e*Math.sin(L),v=h+f+w*h}let A=Math.max(0,Math.min(1,v/d)),y=0;_===0?y=.5/s:_===p&&(y=-.5/s);for(let w=0;w<=s;w++){let L=w/s,C=L*Math.PI*2,U=Math.sin(C),O=Math.cos(C);m.x=-E*O,m.y=M,m.z=E*U,o.push(m.x,m.y,m.z),g.set(-E*O,S,E*U),g.normalize(),l.push(g.x,g.y,g.z),c.push(L+y,A)}if(_>0){let w=(_-1)*x;for(let L=0;L<s;L++){let C=w+L,U=w+L+1,O=_*x+L,V=_*x+L+1;a.push(C,U,O),a.push(U,V,O)}}}this.setIndex(a),this.setAttribute("position",new Ye(o,3)),this.setAttribute("normal",new Ye(l,3)),this.setAttribute("uv",new Ye(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},to=class i extends _t{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new P,u=new ne;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let d=n+h/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[f]/e+1)/2,u.y=(a[f+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Ye(a,3)),this.setAttribute("normal",new Ye(o,3)),this.setAttribute("uv",new Ye(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Xr=class i extends _t{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],p=0,x=[],g=n/2,m=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new Ye(h,3)),this.setAttribute("normal",new Ye(f,3)),this.setAttribute("uv",new Ye(d,2));function _(){let M=new P,E=new P,S=0,A=(t-e)/n;for(let y=0;y<=r;y++){let w=[],L=y/r,C=L*(t-e)+e;for(let U=0;U<=s;U++){let O=U/s,V=O*l+o,B=Math.sin(V),z=Math.cos(V);E.x=C*B,E.y=-L*n+g,E.z=C*z,h.push(E.x,E.y,E.z),M.set(B,A,z).normalize(),f.push(M.x,M.y,M.z),d.push(O,1-L),w.push(p++)}x.push(w)}for(let y=0;y<s;y++)for(let w=0;w<r;w++){let L=x[w][y],C=x[w+1][y],U=x[w+1][y+1],O=x[w][y+1];(e>0||w!==0)&&(u.push(L,C,O),S+=3),(t>0||w!==r-1)&&(u.push(C,U,O),S+=3)}c.addGroup(m,S,0),m+=S}function v(M){let E=p,S=new ne,A=new P,y=0,w=M===!0?e:t,L=M===!0?1:-1;for(let U=1;U<=s;U++)h.push(0,g*L,0),f.push(0,L,0),d.push(.5,.5),p++;let C=p;for(let U=0;U<=s;U++){let V=U/s*l+o,B=Math.cos(V),z=Math.sin(V);A.x=w*z,A.y=g*L,A.z=w*B,h.push(A.x,A.y,A.z),f.push(0,L,0),S.x=B*.5+.5,S.y=z*.5*L+.5,d.push(S.x,S.y),p++}for(let U=0;U<s;U++){let O=E+U,V=C+U;M===!0?u.push(V,V+1,O):u.push(V+1,V,O),y+=3}c.addGroup(m,y,M===!0?1:2),m+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},qr=class i extends Xr{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Xn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ne("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],f=n[s+1]-u,d=(a-u)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ne:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new P,s=[],r=[],a=[],o=new P,l=new Ze;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new P)}r[0]=new P,a[0]=new P;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(et(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(et(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Yr=class extends Xn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ne){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Wl=class extends Yr{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};Ml=new P,uu=new $u,fu=new $u,du=new $u,js=class extends Xn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new P){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(Ml.subVectors(s[0],s[1]).add(s[0]),c=Ml);let h=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Ml.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Ml),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(h),d),x=Math.pow(h.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(u),d);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),uu.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,p,x,g),fu.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,p,x,g),du.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,p,x,g)}else this.curveType==="catmullrom"&&(uu.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),fu.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),du.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(uu.calc(l),fu.calc(l),du.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new P().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};no=class extends Xn{constructor(e=new ne,t=new ne,n=new ne,s=new ne){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ne){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ba(e,s.x,r.x,a.x,o.x),Ba(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Xl=class extends Xn{constructor(e=new P,t=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ba(e,s.x,r.x,a.x,o.x),Ba(e,s.y,r.y,a.y,o.y),Ba(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},io=class extends Xn{constructor(e=new ne,t=new ne){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ne){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ne){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ql=class extends Xn{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},so=class extends Xn{constructor(e=new ne,t=new ne,n=new ne){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ne){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ka(e,s.x,r.x,a.x),ka(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ro=class extends Xn{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ka(e,s.x,r.x,a.x),ka(e,s.y,r.y,a.y),ka(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ao=class extends Xn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ne){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return n.set(dp(o,l.x,c.x,u.x,h.x),dp(o,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ne().fromArray(s))}return this}},Yl=Object.freeze({__proto__:null,ArcCurve:Wl,CatmullRomCurve3:js,CubicBezierCurve:no,CubicBezierCurve3:Xl,EllipseCurve:Yr,LineCurve:io,LineCurve3:ql,QuadraticBezierCurve:so,QuadraticBezierCurve3:ro,SplineCurve:ao}),Kl=class extends Xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Yl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Yl[s.type]().fromJSON(s))}return this}},oo=class extends Kl{constructor(e){super(),this.type="Path",this.currentPoint=new ne,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new io(this.currentPoint.clone(),new ne(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new so(this.currentPoint.clone(),new ne(e,t),new ne(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new no(this.currentPoint.clone(),new ne(e,t),new ne(n,s),new ne(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ao(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new Yr(e,t,n,s,r,a,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Kr=class extends oo{constructor(e){super(e),this.uuid=ei(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new oo().fromJSON(s))}return this}};Tu=class{static triangulate(e,t,n=2){return rx(e,t,n)}},Hs=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];mp(e),gp(n,e);let a=e.length;t.forEach(mp);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,gp(n,t[l]);let o=Tu.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};uo=class i extends _t{constructor(e=new Kr([new ne(.5,.5),new ne(-.5,.5),new ne(-.5,-.5),new ne(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Ye(s,3)),this.setAttribute("uv",new Ye(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:bx,v,M=!1,E,S,A,y;if(m){v=m.getSpacedPoints(u),M=!0,f=!1;let Q=m.isCatmullRomCurve3?m.closed:!1;E=m.computeFrenetFrames(u,Q),S=new P,A=new P,y=new P}f||(g=0,d=0,p=0,x=0);let w=o.extractPoints(c),L=w.shape,C=w.holes;if(!Hs.isClockWise(L)){L=L.reverse();for(let Q=0,se=C.length;Q<se;Q++){let ee=C[Q];Hs.isClockWise(ee)&&(C[Q]=ee.reverse())}}function O(Q){let ee=10000000000000001e-36,ge=Q[0];for(let I=1;I<=Q.length;I++){let Be=I%Q.length,Se=Q[Be],He=Se.x-ge.x,fe=Se.y-ge.y,R=He*He+fe*fe,b=Math.max(Math.abs(Se.x),Math.abs(Se.y),Math.abs(ge.x),Math.abs(ge.y)),N=ee*b*b;if(R<=N){Q.splice(Be,1),I--;continue}ge=Se}}O(L),C.forEach(O);let V=C.length,B=L;for(let Q=0;Q<V;Q++){let se=C[Q];L=L.concat(se)}function z(Q,se,ee){return se||Ge("ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(se,ee)}let H=L.length;function re(Q,se,ee){let ge,I,Be,Se=Q.x-se.x,He=Q.y-se.y,fe=ee.x-Q.x,R=ee.y-Q.y,b=Se*Se+He*He,N=Se*R-He*fe;if(Math.abs(N)>Number.EPSILON){let Y=Math.sqrt(b),$=Math.sqrt(fe*fe+R*R),Z=se.x-He/Y,Ae=se.y+Se/Y,de=ee.x-R/$,Fe=ee.y+fe/$,Ve=((de-Z)*R-(Fe-Ae)*fe)/(Se*R-He*fe);ge=Z+Se*Ve-Q.x,I=Ae+He*Ve-Q.y;let ie=ge*ge+I*I;if(ie<=2)return new ne(ge,I);Be=Math.sqrt(ie/2)}else{let Y=!1;Se>Number.EPSILON?fe>Number.EPSILON&&(Y=!0):Se<-Number.EPSILON?fe<-Number.EPSILON&&(Y=!0):Math.sign(He)===Math.sign(R)&&(Y=!0),Y?(ge=-He,I=Se,Be=Math.sqrt(b)):(ge=Se,I=He,Be=Math.sqrt(b/2))}return new ne(ge/Be,I/Be)}let te=[];for(let Q=0,se=B.length,ee=se-1,ge=Q+1;Q<se;Q++,ee++,ge++)ee===se&&(ee=0),ge===se&&(ge=0),te[Q]=re(B[Q],B[ee],B[ge]);let ve=[],be,Me=te.concat();for(let Q=0,se=V;Q<se;Q++){let ee=C[Q];be=[];for(let ge=0,I=ee.length,Be=I-1,Se=ge+1;ge<I;ge++,Be++,Se++)Be===I&&(Be=0),Se===I&&(Se=0),be[ge]=re(ee[ge],ee[Be],ee[Se]);ve.push(be),Me=Me.concat(be)}let We;if(g===0)We=Hs.triangulateShape(B,C);else{let Q=[],se=[];for(let ee=0;ee<g;ee++){let ge=ee/g,I=d*Math.cos(ge*Math.PI/2),Be=p*Math.sin(ge*Math.PI/2)+x;for(let Se=0,He=B.length;Se<He;Se++){let fe=z(B[Se],te[Se],Be);ze(fe.x,fe.y,-I),ge===0&&Q.push(fe)}for(let Se=0,He=V;Se<He;Se++){let fe=C[Se];be=ve[Se];let R=[];for(let b=0,N=fe.length;b<N;b++){let Y=z(fe[b],be[b],Be);ze(Y.x,Y.y,-I),ge===0&&R.push(Y)}ge===0&&se.push(R)}}We=Hs.triangulateShape(Q,se)}let Mt=We.length,wt=p+x;for(let Q=0;Q<H;Q++){let se=f?z(L[Q],Me[Q],wt):L[Q];M?(A.copy(E.normals[0]).multiplyScalar(se.x),S.copy(E.binormals[0]).multiplyScalar(se.y),y.copy(v[0]).add(A).add(S),ze(y.x,y.y,y.z)):ze(se.x,se.y,0)}for(let Q=1;Q<=u;Q++)for(let se=0;se<H;se++){let ee=f?z(L[se],Me[se],wt):L[se];M?(A.copy(E.normals[Q]).multiplyScalar(ee.x),S.copy(E.binormals[Q]).multiplyScalar(ee.y),y.copy(v[Q]).add(A).add(S),ze(y.x,y.y,y.z)):ze(ee.x,ee.y,h/u*Q)}for(let Q=g-1;Q>=0;Q--){let se=Q/g,ee=d*Math.cos(se*Math.PI/2),ge=p*Math.sin(se*Math.PI/2)+x;for(let I=0,Be=B.length;I<Be;I++){let Se=z(B[I],te[I],ge);ze(Se.x,Se.y,h+ee)}for(let I=0,Be=C.length;I<Be;I++){let Se=C[I];be=ve[I];for(let He=0,fe=Se.length;He<fe;He++){let R=z(Se[He],be[He],ge);M?ze(R.x,R.y+v[u-1].y,v[u-1].x+ee):ze(R.x,R.y,h+ee)}}}J(),he();function J(){let Q=s.length/3;if(f){let se=0,ee=H*se;for(let ge=0;ge<Mt;ge++){let I=We[ge];ke(I[2]+ee,I[1]+ee,I[0]+ee)}se=u+g*2,ee=H*se;for(let ge=0;ge<Mt;ge++){let I=We[ge];ke(I[0]+ee,I[1]+ee,I[2]+ee)}}else{for(let se=0;se<Mt;se++){let ee=We[se];ke(ee[2],ee[1],ee[0])}for(let se=0;se<Mt;se++){let ee=We[se];ke(ee[0]+H*u,ee[1]+H*u,ee[2]+H*u)}}n.addGroup(Q,s.length/3-Q,0)}function he(){let Q=s.length/3,se=0;ue(B,se),se+=B.length;for(let ee=0,ge=C.length;ee<ge;ee++){let I=C[ee];ue(I,se),se+=I.length}n.addGroup(Q,s.length/3-Q,1)}function ue(Q,se){let ee=Q.length;for(;--ee>=0;){let ge=ee,I=ee-1;I<0&&(I=Q.length-1);for(let Be=0,Se=u+g*2;Be<Se;Be++){let He=H*Be,fe=H*(Be+1),R=se+ge+He,b=se+I+He,N=se+I+fe,Y=se+ge+fe;qe(R,b,N,Y)}}}function ze(Q,se,ee){l.push(Q),l.push(se),l.push(ee)}function ke(Q,se,ee){Tt(Q),Tt(se),Tt(ee);let ge=s.length/3,I=_.generateTopUV(n,s,ge-3,ge-2,ge-1);Je(I[0]),Je(I[1]),Je(I[2])}function qe(Q,se,ee,ge){Tt(Q),Tt(se),Tt(ge),Tt(se),Tt(ee),Tt(ge);let I=s.length/3,Be=_.generateSideWallUV(n,s,I-6,I-3,I-2,I-1);Je(Be[0]),Je(Be[1]),Je(Be[3]),Je(Be[1]),Je(Be[2]),Je(Be[3])}function Tt(Q){s.push(l[Q*3+0]),s.push(l[Q*3+1]),s.push(l[Q*3+2])}function Je(Q){r.push(Q.x),r.push(Q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Sx(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Yl[s.type]().fromJSON(s)),new i(n,e.options)}},bx={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],u=e[s*3+1];return[new ne(r,a),new ne(o,l),new ne(c,u)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],h=e[n*3+2],f=e[s*3],d=e[s*3+1],p=e[s*3+2],x=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new ne(a,1-l),new ne(c,1-h),new ne(f,1-p),new ne(x,1-m)]:[new ne(o,1-l),new ne(u,1-h),new ne(d,1-p),new ne(g,1-m)]}};fo=class i extends _t{constructor(e=[new ne(0,-.5),new ne(.5,0),new ne(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=et(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/t,h=new P,f=new ne,d=new P,p=new P,x=new P,g=0,m=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:g=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,d.x=m*1,d.y=-g,d.z=m*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:g=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,d.x=m*1,d.y=-g,d.z=m*0,p.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(p)}for(let _=0;_<=t;_++){let v=n+_*u*s,M=Math.sin(v),E=Math.cos(v);for(let S=0;S<=e.length-1;S++){h.x=e[S].x*M,h.y=e[S].y,h.z=e[S].x*E,a.push(h.x,h.y,h.z),f.x=_/t,f.y=S/(e.length-1),o.push(f.x,f.y);let A=l[3*S+0]*M,y=l[3*S+1],w=l[3*S+0]*E;c.push(A,y,w)}}for(let _=0;_<t;_++)for(let v=0;v<e.length-1;v++){let M=v+_*e.length,E=M,S=M+e.length,A=M+e.length+1,y=M+1;r.push(E,S,y),r.push(A,y,S)}this.setIndex(r),this.setAttribute("position",new Ye(a,3)),this.setAttribute("uv",new Ye(o,2)),this.setAttribute("normal",new Ye(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Nn=class i extends _t{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,h=e/o,f=t/l,d=[],p=[],x=[],g=[];for(let m=0;m<u;m++){let _=m*f-a;for(let v=0;v<c;v++){let M=v*h-r;p.push(M,-_,0),x.push(0,0,1),g.push(v/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){let v=_+c*m,M=_+c*(m+1),E=_+1+c*(m+1),S=_+1+c*m;d.push(v,M,S),d.push(M,E,S)}this.setIndex(d),this.setAttribute("position",new Ye(p,3)),this.setAttribute("normal",new Ye(x,3)),this.setAttribute("uv",new Ye(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Ss=class i extends _t{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],u=[],h=e,f=(t-e)/s,d=new P,p=new ne;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){let m=r+g/n*a;d.x=h*Math.cos(m),d.y=h*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,u.push(p.x,p.y)}h+=f}for(let x=0;x<s;x++){let g=x*(n+1);for(let m=0;m<n;m++){let _=m+g,v=_,M=_+n+1,E=_+n+2,S=_+1;o.push(v,M,S),o.push(M,E,S)}}this.setIndex(o),this.setAttribute("position",new Ye(l,3)),this.setAttribute("normal",new Ye(c,3)),this.setAttribute("uv",new Ye(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Ai=class i extends _t{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],h=new P,f=new P,d=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let _=[],v=m/n,M=0;m===0&&a===0?M=.5/t:m===n&&l===Math.PI&&(M=-.5/t);for(let E=0;E<=t;E++){let S=E/t;h.x=-e*Math.cos(s+S*r)*Math.sin(a+v*o),h.y=e*Math.cos(a+v*o),h.z=e*Math.sin(s+S*r)*Math.sin(a+v*o),p.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),g.push(S+M,1-v),_.push(c++)}u.push(_)}for(let m=0;m<n;m++)for(let _=0;_<t;_++){let v=u[m][_+1],M=u[m][_],E=u[m+1][_],S=u[m+1][_+1];(m!==0||a>0)&&d.push(v,M,S),(m!==n-1||l<Math.PI)&&d.push(M,E,S)}this.setIndex(d),this.setAttribute("position",new Ye(p,3)),this.setAttribute("normal",new Ye(x,3)),this.setAttribute("uv",new Ye(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},po=class i extends _t{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],h=[],f=new P,d=new P,p=new P;for(let x=0;x<=n;x++){let g=a+x/n*o;for(let m=0;m<=s;m++){let _=m/s*r;d.x=(e+t*Math.cos(g))*Math.cos(_),d.y=(e+t*Math.cos(g))*Math.sin(_),d.z=t*Math.sin(g),c.push(d.x,d.y,d.z),f.x=e*Math.cos(_),f.y=e*Math.sin(_),p.subVectors(d,f).normalize(),u.push(p.x,p.y,p.z),h.push(m/s),h.push(x/n)}}for(let x=1;x<=n;x++)for(let g=1;g<=s;g++){let m=(s+1)*x+g-1,_=(s+1)*(x-1)+g-1,v=(s+1)*(x-1)+g,M=(s+1)*x+g;l.push(m,_,M),l.push(_,v,M)}this.setIndex(l),this.setAttribute("position",new Ye(c,3)),this.setAttribute("normal",new Ye(u,3)),this.setAttribute("uv",new Ye(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},mo=class i extends _t{constructor(e=new ro(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new P,l=new P,c=new ne,u=new P,h=[],f=[],d=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Ye(h,3)),this.setAttribute("normal",new Ye(f,3)),this.setAttribute("uv",new Ye(d,2));function x(){for(let v=0;v<t;v++)g(v);g(r===!1?t:0),_(),m()}function g(v){u=e.getPointAt(v/t,u);let M=a.normals[v],E=a.binormals[v];for(let S=0;S<=s;S++){let A=S/s*Math.PI*2,y=Math.sin(A),w=-Math.cos(A);l.x=w*M.x+y*E.x,l.y=w*M.y+y*E.y,l.z=w*M.z+y*E.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,h.push(o.x,o.y,o.z)}}function m(){for(let v=1;v<=t;v++)for(let M=1;M<=s;M++){let E=(s+1)*(v-1)+(M-1),S=(s+1)*v+(M-1),A=(s+1)*v+M,y=(s+1)*(v-1)+M;p.push(E,S,y),p.push(S,A,y)}}function _(){for(let v=0;v<=t;v++)for(let M=0;M<=s;M++)c.x=v/t,c.y=M/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Yl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};hm={clone:ir,merge:En},Tx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ex=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,qn=class extends Pn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Tx,this.fragmentShader=Ex,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ir(e.uniforms),this.uniformsGroups=wx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Zl=class extends qn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ut=class extends Pn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jc,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Un=class extends ut{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ne(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return et(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Le(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Le(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Le(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},go=class extends Pn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jc,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=lc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},jl=class extends Pn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Jl=class extends Pn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};Ri=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},$l=class extends Ri{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_u,endingEnd:_u}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case yu:r=e,o=2*t-n;break;case vu:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case yu:a=e,l=2*n-t;break;case vu:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),x=p*p,g=x*p,m=-f*g+2*f*x-f*p,_=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*p+1,v=(-1-d)*g+(1.5+d)*x+.5*p,M=d*g-d*x;for(let E=0;E!==o;++E)r[E]=m*a[u+E]+_*a[c+E]+v*a[l+E]+M*a[h+E];return r}},Ql=class extends Ri{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),h=1-u;for(let f=0;f!==o;++f)r[f]=a[c+f]*h+a[l+f]*u;return r}},ec=class extends Ri{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},tc=class extends Ri{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.settings||this.DefaultSettings_,h=u.inTangents,f=u.outTangents;if(!h||!f){let x=(n-t)/(s-t),g=1-x;for(let m=0;m!==o;++m)r[m]=a[c+m]*g+a[l+m]*x;return r}let d=o*2,p=e-1;for(let x=0;x!==o;++x){let g=a[c+x],m=a[l+x],_=p*d+x*2,v=f[_],M=f[_+1],E=e*d+x*2,S=h[E],A=h[E+1],y=(n-t)/(s-t),w,L,C,U,O;for(let V=0;V<8;V++){w=y*y,L=w*y,C=1-y,U=C*C,O=U*C;let z=O*t+3*U*y*v+3*C*w*S+L*s-n;if(Math.abs(z)<1e-10)break;let H=3*U*(v-t)+6*C*y*(S-v)+3*w*(s-S);if(Math.abs(H)<1e-10)break;y=y-z/H,y=Math.max(0,Math.min(1,y))}r[x]=O*g+3*U*y*M+3*C*w*A+L*m}return r}},Fn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=wl(t,this.TimeBufferType),this.values=wl(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:wl(e.times,Array),values:wl(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ec(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ql(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new $l(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new tc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.settings=this.settings),t}setInterpolation(e){let t;switch(e){case Ws:t=this.InterpolantFactoryMethodDiscrete;break;case Xs:t=this.InterpolantFactoryMethodLinear;break;case Al:t=this.InterpolantFactoryMethodSmooth;break;case xu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ne("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ws;case this.InterpolantFactoryMethodLinear:return Xs;case this.InterpolantFactoryMethodSmooth:return Al;case this.InterpolantFactoryMethodBezier:return xu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ge("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ge("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ge("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ge("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&pg(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ge("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Al,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let h=o*n,f=h-n,d=h+n;for(let p=0;p!==n;++p){let x=t[h+p];if(x!==t[f+p]||x!==t[d+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Fn.prototype.ValueTypeName="";Fn.prototype.TimeBufferType=Float32Array;Fn.prototype.ValueBufferType=Float32Array;Fn.prototype.DefaultInterpolation=Xs;es=class extends Fn{constructor(e,t,n){super(e,t,n)}};es.prototype.ValueTypeName="bool";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=Ws;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;xo=class extends Fn{constructor(e,t,n,s){super(e,t,n,s)}};xo.prototype.ValueTypeName="color";Ci=class extends Fn{constructor(e,t,n,s){super(e,t,n,s)}};Ci.prototype.ValueTypeName="number";nc=class extends Ri{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)Vn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ii=class extends Fn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new nc(this.times,this.values,this.getValueSize(),e)}};Ii.prototype.ValueTypeName="quaternion";Ii.prototype.InterpolantFactoryMethodSmooth=void 0;ts=class extends Fn{constructor(e,t,n){super(e,t,n)}};ts.prototype.ValueTypeName="string";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=Ws;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;Pi=class extends Fn{constructor(e,t,n,s){super(e,t,n,s)}};Pi.prototype.ValueTypeName="vector";_o=class{constructor(e="",t=-1,n=[],s=qp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=ei(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Cx(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Fn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let u=Ax(l);l=xp(l,1,u),c=xp(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Ci(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],u=c.name.match(r);if(u&&u.length>1){let h=u[1],f=s[h];f||(s[h]=f=[]),f.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}static parseAnimation(e,t){if(Ne("AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return Ge("AnimationClip: No animation in JSONLoader data."),null;let n=function(h,f,d,p,x){if(d.length!==0){let g=[],m=[];um(d,g,m,p),g.length!==0&&x.push(new h(f,g,m))}},s=[],r=e.name||"default",a=e.fps||30,o=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let h=0;h<c.length;h++){let f=c[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},p;for(p=0;p<f.length;p++)if(f[p].morphTargets)for(let x=0;x<f[p].morphTargets.length;x++)d[f[p].morphTargets[x]]=-1;for(let x in d){let g=[],m=[];for(let _=0;_!==f[p].morphTargets.length;++_){let v=f[p];g.push(v.time),m.push(v.morphTarget===x?1:0)}s.push(new Ci(".morphTargetInfluence["+x+"]",g,m))}l=d.length*a}else{let d=".bones["+t[h].name+"]";n(Pi,d+".position",f,"pos",s),n(Ii,d+".quaternion",f,"rot",s),n(Pi,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,l,s,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};wi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(_p(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!_p(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};ic=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],p=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},fm=new ic,Li=class{constructor(e){this.manager=e!==void 0?e:fm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Li.DEFAULT_MATERIAL_NAME="__DEFAULT";Zi={},Eu=class extends Error{constructor(e,t){super(e),this.response=t}},jr=class extends Li{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=wi.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Zi[e]!==void 0){Zi[e].push({onLoad:t,onProgress:n,onError:s});return}Zi[e]=[],Zi[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ne("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=Zi[e],h=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0,x=0,g=new ReadableStream({start(m){_();function _(){h.read().then(({done:v,value:M})=>{if(v)m.close();else{x+=M.byteLength;let E=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:d});for(let S=0,A=u.length;S<A;S++){let y=u[S];y.onProgress&&y.onProgress(E)}m.enqueue(M),_()}},v=>{m.error(v)})}}});return new Response(g)}else throw new Eu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{wi.add(`file:${e}`,c);let u=Zi[e];delete Zi[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(c)}}).catch(c=>{let u=Zi[e];if(u===void 0)throw this.manager.itemError(e),c;delete Zi[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Cr=new WeakMap,sc=class extends Li{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=wi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=Cr.get(a);h===void 0&&(h=[],Cr.set(a,h)),h.push({onLoad:t,onError:s})}return a}let o=Ur("img");function l(){u(),t&&t(this);let h=Cr.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}Cr.delete(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),wi.remove(`image:${e}`);let f=Cr.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(h)}Cr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),wi.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}},mi=class extends Li{constructor(e){super(e)}load(e,t,n,s){let r=new ln,a=new sc(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},$s=class extends Dt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Le(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Qs=class extends $s{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Le(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},pu=new Ze,yp=new P,vp=new P,yo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ne(512,512),this.mapType=On,this.map=null,this.mapPass=null,this.matrix=new Ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Gr,this._frameExtents=new ne(1,1),this._viewportCount=1,this._viewports=[new Lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;yp.setFromMatrixPosition(e.matrixWorld),t.position.copy(yp),vp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(vp),t.updateMatrixWorld(),pu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pu,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===Nr||t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(pu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Tl=new P,El=new Vn,bi=new P,vo=class extends Dt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ze,this.projectionMatrix=new Ze,this.projectionMatrixInverse=new Ze,this.coordinateSystem=di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Tl,El,bi),bi.x===1&&bi.y===1&&bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Tl,El,bi.set(1,1,1)).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorld.decompose(Tl,El,bi),bi.x===1&&bi.y===1&&bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Tl,El,bi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},xs=new P,Mp=new ne,bp=new ne,Vt=class extends vo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=qs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Fa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return qs*2*Math.atan(Math.tan(Fa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){xs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(xs.x,xs.y).multiplyScalar(-e/xs.z),xs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xs.x,xs.y).multiplyScalar(-e/xs.z)}getViewSize(e,t){return this.getViewBounds(e,Mp,bp),t.subVectors(bp,Mp)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Fa*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Au=class extends yo{constructor(){super(new Vt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=qs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Mo=class extends $s{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.target=new Dt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Au}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Ru=class extends yo{constructor(){super(new Vt(90,1,.5,500)),this.isPointLightShadow=!0}},ii=class extends $s{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ru}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ws=class extends vo{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Cu=class extends yo{constructor(){super(new ws(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Di=class extends $s{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.target=new Dt,this.shadow=new Cu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},ns=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},mu=new WeakMap,bo=class extends Li{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ne("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ne("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=wi.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{if(mu.has(a)===!0)s&&s(mu.get(a)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(c),r.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return wi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),mu.set(l,c),wi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});wi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Ir=-90,Pr=1,rc=class extends Dt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Vt(Ir,Pr,e,t);s.layers=this.layers,this.add(s);let r=new Vt(Ir,Pr,e,t);r.layers=this.layers,this.add(r);let a=new Vt(Ir,Pr,e,t);a.layers=this.layers,this.add(a);let o=new Vt(Ir,Pr,e,t);o.layers=this.layers,this.add(o);let l=new Vt(Ir,Pr,e,t);l.layers=this.layers,this.add(l);let c=new Vt(Ir,Pr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===di)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Nr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ac=class extends Vt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},So=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Ne("THREE.Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}},ef="\\[\\]\\.:\\/",Ix=new RegExp("["+ef+"]","g"),tf="[^"+ef+"]",Px="[^"+ef.replace("\\.","")+"]",Lx=/((?:WC+[\/:])*)/.source.replace("WC",tf),Dx=/(WCOD+)?/.source.replace("WCOD",Px),Nx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",tf),Ux=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",tf),Fx=new RegExp("^"+Lx+Dx+Nx+Ux+"$"),Ox=["material","materials","bones","map"],Iu=class{constructor(e,t,n){let s=n||It.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},It=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ix,"")}static parseTrackName(e){let t=Fx.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ox.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ne("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ge("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ge("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ge("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ge("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ge("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Ge("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};It.Composite=Iu;It.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};It.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};It.prototype.GetterByBindingType=[It.prototype._getValue_direct,It.prototype._getValue_array,It.prototype._getValue_arrayElement,It.prototype._getValue_toArray];It.prototype.SetterByBindingTypeAndVersioning=[[It.prototype._setValue_direct,It.prototype._setValue_direct_setNeedsUpdate,It.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[It.prototype._setValue_array,It.prototype._setValue_array_setNeedsUpdate,It.prototype._setValue_array_setMatrixWorldNeedsUpdate],[It.prototype._setValue_arrayElement,It.prototype._setValue_arrayElement_setNeedsUpdate,It.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[It.prototype._setValue_fromArray,It.prototype._setValue_fromArray_setNeedsUpdate,It.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];rS=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"183"}}));typeof window<"u"&&(window.__THREE__?Ne("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="183")});function Um(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Vx(i){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,h=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,o),h.length===0)i.bufferSubData(c,0,u);else{h.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<h.length;d++){let p=h[f],x=h[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++f,h[f]=x)}h.length=f+1;for(let d=0,p=h.length;d<p;d++){let x=h[d];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}function Sv(i,e,t,n,s,r){let a=new Le(0),o=s===!0?0:1,l,c,u=null,h=0,f=null;function d(_){let v=_.isScene===!0?_.background:null;if(v&&v.isTexture){let M=_.backgroundBlurriness>0;v=e.get(v,M)}return v}function p(_){let v=!1,M=d(_);M===null?g(a,o):M&&M.isColor&&(g(M,1),v=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(_,v){let M=d(v);M&&(M.isCubeTexture||M.mapping===Eo)?(c===void 0&&(c=new Xe(new mn(1,1,1),new qn({name:"BackgroundCubeMaterial",uniforms:ir(Oi.backgroundCube.uniforms),vertexShader:Oi.backgroundCube.vertexShader,fragmentShader:Oi.backgroundCube.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,S,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),sr.copy(v.backgroundRotation),sr.x*=-1,sr.y*=-1,sr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(sr.y*=-1,sr.z*=-1),c.material.uniforms.envMap.value=M,c.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(bv.makeRotationFromEuler(sr)),c.material.toneMapped=ct.getTransfer(M.colorSpace)!==xt,(u!==M||h!==M.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=M,h=M.version,f=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Xe(new Nn(2,2),new qn({name:"BackgroundMaterial",uniforms:ir(Oi.background.uniforms),vertexShader:Oi.background.vertexShader,fragmentShader:Oi.background.fragmentShader,side:pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=ct.getTransfer(M.colorSpace)!==xt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||h!==M.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=M,h=M.version,f=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function g(_,v){_.getRGB(eh,Qu(i)),t.buffers.color.setClear(eh.r,eh.g,eh.b,v,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,v=1){a.set(_),o=v,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,g(a,o)},render:p,addToRenderList:x,dispose:m}}function wv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(C,U,O,V,B){let z=!1,H=h(C,V,O,U);r!==H&&(r=H,c(r.object)),z=d(C,V,O,B),z&&p(C,V,O,B),B!==null&&e.update(B,i.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,M(C,U,O,V),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return i.createVertexArray()}function c(C){return i.bindVertexArray(C)}function u(C){return i.deleteVertexArray(C)}function h(C,U,O,V){let B=V.wireframe===!0,z=n[U.id];z===void 0&&(z={},n[U.id]=z);let H=C.isInstancedMesh===!0?C.id:0,re=z[H];re===void 0&&(re={},z[H]=re);let te=re[O.id];te===void 0&&(te={},re[O.id]=te);let ve=te[B];return ve===void 0&&(ve=f(l()),te[B]=ve),ve}function f(C){let U=[],O=[],V=[];for(let B=0;B<t;B++)U[B]=0,O[B]=0,V[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:O,attributeDivisors:V,object:C,attributes:{},index:null}}function d(C,U,O,V){let B=r.attributes,z=U.attributes,H=0,re=O.getAttributes();for(let te in re)if(re[te].location>=0){let be=B[te],Me=z[te];if(Me===void 0&&(te==="instanceMatrix"&&C.instanceMatrix&&(Me=C.instanceMatrix),te==="instanceColor"&&C.instanceColor&&(Me=C.instanceColor)),be===void 0||be.attribute!==Me||Me&&be.data!==Me.data)return!0;H++}return r.attributesNum!==H||r.index!==V}function p(C,U,O,V){let B={},z=U.attributes,H=0,re=O.getAttributes();for(let te in re)if(re[te].location>=0){let be=z[te];be===void 0&&(te==="instanceMatrix"&&C.instanceMatrix&&(be=C.instanceMatrix),te==="instanceColor"&&C.instanceColor&&(be=C.instanceColor));let Me={};Me.attribute=be,be&&be.data&&(Me.data=be.data),B[te]=Me,H++}r.attributes=B,r.attributesNum=H,r.index=V}function x(){let C=r.newAttributes;for(let U=0,O=C.length;U<O;U++)C[U]=0}function g(C){m(C,0)}function m(C,U){let O=r.newAttributes,V=r.enabledAttributes,B=r.attributeDivisors;O[C]=1,V[C]===0&&(i.enableVertexAttribArray(C),V[C]=1),B[C]!==U&&(i.vertexAttribDivisor(C,U),B[C]=U)}function _(){let C=r.newAttributes,U=r.enabledAttributes;for(let O=0,V=U.length;O<V;O++)U[O]!==C[O]&&(i.disableVertexAttribArray(O),U[O]=0)}function v(C,U,O,V,B,z,H){H===!0?i.vertexAttribIPointer(C,U,O,B,z):i.vertexAttribPointer(C,U,O,V,B,z)}function M(C,U,O,V){x();let B=V.attributes,z=O.getAttributes(),H=U.defaultAttributeValues;for(let re in z){let te=z[re];if(te.location>=0){let ve=B[re];if(ve===void 0&&(re==="instanceMatrix"&&C.instanceMatrix&&(ve=C.instanceMatrix),re==="instanceColor"&&C.instanceColor&&(ve=C.instanceColor)),ve!==void 0){let be=ve.normalized,Me=ve.itemSize,We=e.get(ve);if(We===void 0)continue;let Mt=We.buffer,wt=We.type,J=We.bytesPerElement,he=wt===i.INT||wt===i.UNSIGNED_INT||ve.gpuType===fc;if(ve.isInterleavedBufferAttribute){let ue=ve.data,ze=ue.stride,ke=ve.offset;if(ue.isInstancedInterleavedBuffer){for(let qe=0;qe<te.locationSize;qe++)m(te.location+qe,ue.meshPerAttribute);C.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let qe=0;qe<te.locationSize;qe++)g(te.location+qe);i.bindBuffer(i.ARRAY_BUFFER,Mt);for(let qe=0;qe<te.locationSize;qe++)v(te.location+qe,Me/te.locationSize,wt,be,ze*J,(ke+Me/te.locationSize*qe)*J,he)}else{if(ve.isInstancedBufferAttribute){for(let ue=0;ue<te.locationSize;ue++)m(te.location+ue,ve.meshPerAttribute);C.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let ue=0;ue<te.locationSize;ue++)g(te.location+ue);i.bindBuffer(i.ARRAY_BUFFER,Mt);for(let ue=0;ue<te.locationSize;ue++)v(te.location+ue,Me/te.locationSize,wt,be,Me*J,Me/te.locationSize*ue*J,he)}}else if(H!==void 0){let be=H[re];if(be!==void 0)switch(be.length){case 2:i.vertexAttrib2fv(te.location,be);break;case 3:i.vertexAttrib3fv(te.location,be);break;case 4:i.vertexAttrib4fv(te.location,be);break;default:i.vertexAttrib1fv(te.location,be)}}}}_()}function E(){w();for(let C in n){let U=n[C];for(let O in U){let V=U[O];for(let B in V){let z=V[B];for(let H in z)u(z[H].object),delete z[H];delete V[B]}}delete n[C]}}function S(C){if(n[C.id]===void 0)return;let U=n[C.id];for(let O in U){let V=U[O];for(let B in V){let z=V[B];for(let H in z)u(z[H].object),delete z[H];delete V[B]}}delete n[C.id]}function A(C){for(let U in n){let O=n[U];for(let V in O){let B=O[V];if(B[C.id]===void 0)continue;let z=B[C.id];for(let H in z)u(z[H].object),delete z[H];delete B[C.id]}}}function y(C){for(let U in n){let O=n[U],V=C.isInstancedMesh===!0?C.id:0,B=O[V];if(B!==void 0){for(let z in B){let H=B[z];for(let re in H)u(H[re].object),delete H[re];delete B[z]}delete O[V],Object.keys(O).length===0&&delete n[U]}}}function w(){L(),a=!0,r!==s&&(r=s,c(r.object))}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:w,resetDefaultState:L,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfObject:y,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function Tv(i,e,t){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function a(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function o(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let d=0;for(let p=0;p<h;p++)d+=u[p];t.update(d,n,1)}function l(c,u,h,f){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<c.length;p++)a(c[p],u[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,u,0,f,0,h);let p=0;for(let x=0;x<h;x++)p+=u[x]*f[x];t.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Ev(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==Kn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let y=A===Ui&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==On&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Yn&&!y)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Ne("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:M,maxSamples:E,samples:S}}function Av(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Si,o=new Qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let p=h.clippingPlanes,x=h.clipIntersection,g=h.clipShadows,m=i.get(h);if(!s||p===null||p.length===0||r&&!g)r?u(null):c();else{let _=r?0:n,v=_*4,M=m.clippingState||null;l.value=M,M=u(p,f,v,d);for(let E=0;E!==v;++E)M[E]=t[E];m.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,p){let x=h!==null?h.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=d+x*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let v=0,M=d;v!==x;++v,M+=4)a.copy(h[v]).applyMatrix4(_,o),a.normal.toArray(g,M),g[M+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function Iv(i){let e=[],t=[],n=[],s=i,r=i-As+1+dm.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-As?l=dm[a-i+As-1]:a===0&&(l=0),t.push(l);let c=1/(o-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,p=6,x=3,g=2,m=1,_=new Float32Array(x*p*d),v=new Float32Array(g*p*d),M=new Float32Array(m*p*d);for(let S=0;S<d;S++){let A=S%3*2/3-1,y=S>2?0:-1,w=[A,y,0,A+2/3,y,0,A+2/3,y+1,0,A,y,0,A+2/3,y+1,0,A,y+1,0];_.set(w,x*p*S),v.set(f,g*p*S);let L=[S,S,S,S,S,S];M.set(L,m*p*S)}let E=new _t;E.setAttribute("position",new Gt(_,x)),E.setAttribute("uv",new Gt(v,g)),E.setAttribute("faceIndex",new Gt(M,m)),n.push(new Xe(E,null)),s>As&&s--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function mm(i,e,t){let n=new Gn(i,e,t);return n.texture.mapping=Eo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function na(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Pv(i,e,t){return new qn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Rv,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:sh(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function Lv(i,e,t){let n=new Float32Array(ar),s=new P(0,1,0);return new qn({name:"SphericalGaussianBlur",defines:{n:ar,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:sh(),fragmentShader:`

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
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function gm(){return new qn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:sh(),fragmentShader:`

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
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function xm(){return new qn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:sh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function sh(){return`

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
	`}function Dv(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===cc||d===hc)if(e.has(f)){let p=e.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let x=new nh(p.height);return x.fromEquirectangularTexture(i,f),e.set(f,x),f.addEventListener("dispose",c),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture){let d=f.mapping,p=d===cc||d===hc,x=d===Ts||d===er;if(p||x){let g=t.get(f),m=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new sa(i)),g=p?n.fromEquirectangular(f,g):n.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),g.texture;if(g!==void 0)return g.texture;{let _=f.image;return p&&_&&_.height>0||x&&_&&l(_)?(n===null&&(n=new sa(i)),g=p?n.fromEquirectangular(f):n.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),f.addEventListener("dispose",u),g.texture):null}}}return f}function o(f,d){return d===cc?f.mapping=Ts:d===hc&&(f.mapping=er),f}function l(f){let d=0,p=6;for(let x=0;x<p;x++)f[x]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function Nv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Va("WebGLRenderer: "+n+" extension not supported."),s}}}function Uv(i,e,t,n){let s={},r=new WeakMap;function a(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let p in f.attributes)e.remove(f.attributes[p]);f.removeEventListener("dispose",a),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(h,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function l(h){let f=h.attributes;for(let d in f)e.update(f[d],i.ARRAY_BUFFER)}function c(h){let f=[],d=h.index,p=h.attributes.position,x=0;if(p===void 0)return;if(d!==null){let _=d.array;x=d.version;for(let v=0,M=_.length;v<M;v+=3){let E=_[v+0],S=_[v+1],A=_[v+2];f.push(E,S,S,A,A,E)}}else{let _=p.array;x=p.version;for(let v=0,M=_.length/3-1;v<M;v+=3){let E=v+0,S=v+1,A=v+2;f.push(E,S,S,A,A,E)}}let g=new(p.count>=65535?Ya:qa)(f,1);g.version=x;let m=r.get(h);m&&e.remove(m),r.set(h,g)}function u(h){let f=r.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&c(h)}else c(h);return r.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function Fv(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*a),t.update(d,n,1)}function c(f,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,f*a,p),t.update(d,n,p))}function u(f,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];t.update(g,n,1)}function h(f,d,p,x){if(p===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<f.length;m++)c(f[m]/a,d[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,p);let m=0;for(let _=0;_<p;_++)m+=d[_]*x[_];t.update(m,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Ov(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Ge("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function kv(i,e,t){let n=new WeakMap,s=new Lt;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(o);if(f===void 0||f.count!==h){let w=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],v=0;d===!0&&(v=1),p===!0&&(v=2),x===!0&&(v=3);let M=o.attributes.position.count*v,E=1;M>e.maxTextureSize&&(E=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let S=new Float32Array(M*E*4*h),A=new Ga(S,M,E,h);A.type=Yn,A.needsUpdate=!0;let y=v*4;for(let L=0;L<h;L++){let C=g[L],U=m[L],O=_[L],V=M*E*4*L;for(let B=0;B<C.count;B++){let z=B*y;d===!0&&(s.fromBufferAttribute(C,B),S[V+z+0]=s.x,S[V+z+1]=s.y,S[V+z+2]=s.z,S[V+z+3]=0),p===!0&&(s.fromBufferAttribute(U,B),S[V+z+4]=s.x,S[V+z+5]=s.y,S[V+z+6]=s.z,S[V+z+7]=0),x===!0&&(s.fromBufferAttribute(O,B),S[V+z+8]=s.x,S[V+z+9]=s.y,S[V+z+10]=s.z,S[V+z+11]=O.itemSize===4?s.w:1)}}f={count:h,texture:A,size:new ne(M,E)},n.set(o,f),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Bv(i,e,t,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,h=c.geometry,f=e.get(c,h);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}function Hv(i,e,t,n,s){let r=new Gn(e,t,{type:i,depthBuffer:n,stencilBuffer:s}),a=new Gn(e,t,{type:Ui,depthBuffer:!1,stencilBuffer:!1}),o=new _t;o.setAttribute("position",new Ye([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new Ye([0,2,0,0,2,0],2));let l=new Zl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new Xe(o,l),u=new ws(-1,1,1,-1,0,1),h=null,f=null,d=!1,p,x=null,g=[],m=!1;this.setSize=function(_,v){r.setSize(_,v),a.setSize(_,v);for(let M=0;M<g.length;M++){let E=g[M];E.setSize&&E.setSize(_,v)}},this.setEffects=function(_){g=_,m=g.length>0&&g[0].isRenderPass===!0;let v=r.width,M=r.height;for(let E=0;E<g.length;E++){let S=g[E];S.setSize&&S.setSize(v,M)}},this.begin=function(_,v){if(d||_.toneMapping===gi&&g.length===0)return!1;if(x=v,v!==null){let M=v.width,E=v.height;(r.width!==M||r.height!==E)&&this.setSize(M,E)}return m===!1&&_.setRenderTarget(r),p=_.toneMapping,_.toneMapping=gi,!0},this.hasRenderPass=function(){return m},this.end=function(_,v){_.toneMapping=p,d=!0;let M=r,E=a;for(let S=0;S<g.length;S++){let A=g[S];if(A.enabled!==!1&&(A.render(_,E,M,v),A.needsSwap!==!1)){let y=M;M=E,E=y}}if(h!==_.outputColorSpace||f!==_.toneMapping){h=_.outputColorSpace,f=_.toneMapping,l.defines={},ct.getTransfer(h)===xt&&(l.defines.SRGB_TRANSFER="");let S=zv[f];S&&(l.defines[S]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=M.texture,_.setRenderTarget(x),_.render(c,u),x=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){r.dispose(),a.dispose(),o.dispose(),l.dispose()}}function ra(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=_m[s];if(r===void 0&&(r=new Float32Array(s),_m[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function hn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function un(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function rh(i,e){let t=ym[e];t===void 0&&(t=new Int32Array(e),ym[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Vv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Gv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;i.uniform2fv(this.addr,e),un(t,e)}}function Wv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(hn(t,e))return;i.uniform3fv(this.addr,e),un(t,e)}}function Xv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;i.uniform4fv(this.addr,e),un(t,e)}}function qv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(hn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),un(t,e)}else{if(hn(t,n))return;bm.set(n),i.uniformMatrix2fv(this.addr,!1,bm),un(t,n)}}function Yv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(hn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),un(t,e)}else{if(hn(t,n))return;Mm.set(n),i.uniformMatrix3fv(this.addr,!1,Mm),un(t,n)}}function Kv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(hn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),un(t,e)}else{if(hn(t,n))return;vm.set(n),i.uniformMatrix4fv(this.addr,!1,vm),un(t,n)}}function Zv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function jv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;i.uniform2iv(this.addr,e),un(t,e)}}function Jv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(hn(t,e))return;i.uniform3iv(this.addr,e),un(t,e)}}function $v(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;i.uniform4iv(this.addr,e),un(t,e)}}function Qv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function eM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;i.uniform2uiv(this.addr,e),un(t,e)}}function tM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(hn(t,e))return;i.uniform3uiv(this.addr,e),un(t,e)}}function nM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;i.uniform4uiv(this.addr,e),un(t,e)}}function iM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(uf.compareFunction=t.isReversedDepthBuffer()?Qc:$c,r=uf):r=Fm,t.setTexture2D(e||r,s)}function sM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||km,s)}function rM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Bm,s)}function aM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Om,s)}function oM(i){switch(i){case 5126:return Vv;case 35664:return Gv;case 35665:return Wv;case 35666:return Xv;case 35674:return qv;case 35675:return Yv;case 35676:return Kv;case 5124:case 35670:return Zv;case 35667:case 35671:return jv;case 35668:case 35672:return Jv;case 35669:case 35673:return $v;case 5125:return Qv;case 36294:return eM;case 36295:return tM;case 36296:return nM;case 35678:case 36198:case 36298:case 36306:case 35682:return iM;case 35679:case 36299:case 36307:return sM;case 35680:case 36300:case 36308:case 36293:return rM;case 36289:case 36303:case 36311:case 36292:return aM}}function lM(i,e){i.uniform1fv(this.addr,e)}function cM(i,e){let t=ra(e,this.size,2);i.uniform2fv(this.addr,t)}function hM(i,e){let t=ra(e,this.size,3);i.uniform3fv(this.addr,t)}function uM(i,e){let t=ra(e,this.size,4);i.uniform4fv(this.addr,t)}function fM(i,e){let t=ra(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function dM(i,e){let t=ra(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function pM(i,e){let t=ra(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function mM(i,e){i.uniform1iv(this.addr,e)}function gM(i,e){i.uniform2iv(this.addr,e)}function xM(i,e){i.uniform3iv(this.addr,e)}function _M(i,e){i.uniform4iv(this.addr,e)}function yM(i,e){i.uniform1uiv(this.addr,e)}function vM(i,e){i.uniform2uiv(this.addr,e)}function MM(i,e){i.uniform3uiv(this.addr,e)}function bM(i,e){i.uniform4uiv(this.addr,e)}function SM(i,e,t){let n=this.cache,s=e.length,r=rh(t,s);hn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=uf:a=Fm;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function wM(i,e,t){let n=this.cache,s=e.length,r=rh(t,s);hn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||km,r[a])}function TM(i,e,t){let n=this.cache,s=e.length,r=rh(t,s);hn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Bm,r[a])}function EM(i,e,t){let n=this.cache,s=e.length,r=rh(t,s);hn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Om,r[a])}function AM(i){switch(i){case 5126:return lM;case 35664:return cM;case 35665:return hM;case 35666:return uM;case 35674:return fM;case 35675:return dM;case 35676:return pM;case 5124:case 35670:return mM;case 35667:case 35671:return gM;case 35668:case 35672:return xM;case 35669:case 35673:return _M;case 5125:return yM;case 36294:return vM;case 36295:return MM;case 36296:return bM;case 35678:case 36198:case 36298:case 36306:case 35682:return SM;case 35679:case 36299:case 36307:return wM;case 35680:case 36300:case 36308:case 36293:return TM;case 36289:case 36303:case 36311:case 36292:return EM}}function Sm(i,e){i.seq.push(e),i.map[e.id]=e}function RM(i,e,t){let n=i.name,s=n.length;for(cf.lastIndex=0;;){let r=cf.exec(n),a=cf.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Sm(t,c===void 0?new ff(o,i,e):new df(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new pf(o),Sm(t,h)),t=h}}}function wm(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}function PM(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}function LM(i){ct._getMatrix(Tm,ct.workingColorSpace,i);let e=`mat3( ${Tm.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(i)){case za:return[e,"LinearTransferOETF"];case xt:return[e,"sRGBTransferOETF"];default:return Ne("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Em(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+PM(i.getShaderSource(e),o)}else return r}function DM(i,e){let t=LM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function UM(i,e){let t=NM[e];return t===void 0?(Ne("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function FM(){ct.getLuminanceCoefficients(th);let i=th.x.toFixed(4),e=th.y.toFixed(4),t=th.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function OM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(No).join(`
`)}function kM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function BM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function No(i){return i!==""}function Am(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Rm(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function mf(i){return i.replace(zM,VM)}function VM(i,e){let t=nt[e];if(t===void 0){let n=HM.get(e);if(n!==void 0)t=nt[n],Ne('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return mf(t)}function Cm(i){return i.replace(GM,WM)}function WM(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Im(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function qM(i){return XM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function KM(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":YM[i.envMapMode]||"ENVMAP_TYPE_CUBE"}function jM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":ZM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function $M(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":JM[i.combine]||"ENVMAP_BLENDING_NONE"}function QM(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function e1(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=qM(t),c=KM(t),u=jM(t),h=$M(t),f=QM(t),d=OM(t),p=kM(r),x=s.createProgram(),g,m,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(No).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(No).join(`
`),m.length>0&&(m+=`
`)):(g=[Im(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(No).join(`
`),m=[Im(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==gi?"#define TONE_MAPPING":"",t.toneMapping!==gi?nt.tonemapping_pars_fragment:"",t.toneMapping!==gi?UM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,DM("linearToOutputTexel",t.outputColorSpace),FM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(No).join(`
`)),a=mf(a),a=Am(a,t),a=Rm(a,t),o=mf(o),o=Am(o,t),o=Rm(o,t),a=Cm(a),o=Cm(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===Zu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Zu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=_+g+a,M=_+m+o,E=wm(s,s.VERTEX_SHADER,v),S=wm(s,s.FRAGMENT_SHADER,M);s.attachShader(x,E),s.attachShader(x,S),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(C){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(x)||"",O=s.getShaderInfoLog(E)||"",V=s.getShaderInfoLog(S)||"",B=U.trim(),z=O.trim(),H=V.trim(),re=!0,te=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(re=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,E,S);else{let ve=Em(s,E,"vertex"),be=Em(s,S,"fragment");Ge("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+B+`
`+ve+`
`+be)}else B!==""?Ne("WebGLProgram: Program Info Log:",B):(z===""||H==="")&&(te=!1);te&&(C.diagnostics={runnable:re,programLog:B,vertexShader:{log:z,prefix:g},fragmentShader:{log:H,prefix:m}})}s.deleteShader(E),s.deleteShader(S),y=new ia(s,x),w=BM(s,x)}let y;this.getUniforms=function(){return y===void 0&&A(this),y};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(x,CM)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=IM++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=S,this}function n1(i,e,t,n,s,r){let a=new Wa,o=new gf,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,f=n.precision,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(y){return l.add(y),y===0?"uv":`uv${y}`}function x(y,w,L,C,U){let O=C.fog,V=U.geometry,B=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?C.environment:null,z=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,H=e.get(y.envMap||B,z),re=H&&H.mapping===Eo?H.image.height:null,te=d[y.type];y.precision!==null&&(f=n.getMaxPrecision(y.precision),f!==y.precision&&Ne("WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));let ve=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,be=ve!==void 0?ve.length:0,Me=0;V.morphAttributes.position!==void 0&&(Me=1),V.morphAttributes.normal!==void 0&&(Me=2),V.morphAttributes.color!==void 0&&(Me=3);let We,Mt,wt,J;if(te){let bt=Oi[te];We=bt.vertexShader,Mt=bt.fragmentShader}else We=y.vertexShader,Mt=y.fragmentShader,o.update(y),wt=o.getVertexShaderID(y),J=o.getFragmentShaderID(y);let he=i.getRenderTarget(),ue=i.state.buffers.depth.getReversed(),ze=U.isInstancedMesh===!0,ke=U.isBatchedMesh===!0,qe=!!y.map,Tt=!!y.matcap,Je=!!H,Q=!!y.aoMap,se=!!y.lightMap,ee=!!y.bumpMap,ge=!!y.normalMap,I=!!y.displacementMap,Be=!!y.emissiveMap,Se=!!y.metalnessMap,He=!!y.roughnessMap,fe=y.anisotropy>0,R=y.clearcoat>0,b=y.dispersion>0,N=y.iridescence>0,Y=y.sheen>0,$=y.transmission>0,Z=fe&&!!y.anisotropyMap,Ae=R&&!!y.clearcoatMap,de=R&&!!y.clearcoatNormalMap,Fe=R&&!!y.clearcoatRoughnessMap,Ve=N&&!!y.iridescenceMap,ie=N&&!!y.iridescenceThicknessMap,le=Y&&!!y.sheenColorMap,Re=Y&&!!y.sheenRoughnessMap,Ie=!!y.specularMap,we=!!y.specularColorMap,it=!!y.specularIntensityMap,D=$&&!!y.transmissionMap,pe=$&&!!y.thicknessMap,ce=!!y.gradientMap,Ee=!!y.alphaMap,ae=y.alphaTest>0,j=!!y.alphaHash,Ce=!!y.extensions,je=gi;y.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(je=i.toneMapping);let Pt={shaderID:te,shaderType:y.type,shaderName:y.name,vertexShader:We,fragmentShader:Mt,defines:y.defines,customVertexShaderID:wt,customFragmentShaderID:J,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:ke,batchingColor:ke&&U._colorsTexture!==null,instancing:ze,instancingColor:ze&&U.instanceColor!==null,instancingMorph:ze&&U.morphTexture!==null,outputColorSpace:he===null?i.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:vn,alphaToCoverage:!!y.alphaToCoverage,map:qe,matcap:Tt,envMap:Je,envMapMode:Je&&H.mapping,envMapCubeUVHeight:re,aoMap:Q,lightMap:se,bumpMap:ee,normalMap:ge,displacementMap:I,emissiveMap:Be,normalMapObjectSpace:ge&&y.normalMapType===Kp,normalMapTangentSpace:ge&&y.normalMapType===Jc,metalnessMap:Se,roughnessMap:He,anisotropy:fe,anisotropyMap:Z,clearcoat:R,clearcoatMap:Ae,clearcoatNormalMap:de,clearcoatRoughnessMap:Fe,dispersion:b,iridescence:N,iridescenceMap:Ve,iridescenceThicknessMap:ie,sheen:Y,sheenColorMap:le,sheenRoughnessMap:Re,specularMap:Ie,specularColorMap:we,specularIntensityMap:it,transmission:$,transmissionMap:D,thicknessMap:pe,gradientMap:ce,opaque:y.transparent===!1&&y.blending===Vs&&y.alphaToCoverage===!1,alphaMap:Ee,alphaTest:ae,alphaHash:j,combine:y.combine,mapUv:qe&&p(y.map.channel),aoMapUv:Q&&p(y.aoMap.channel),lightMapUv:se&&p(y.lightMap.channel),bumpMapUv:ee&&p(y.bumpMap.channel),normalMapUv:ge&&p(y.normalMap.channel),displacementMapUv:I&&p(y.displacementMap.channel),emissiveMapUv:Be&&p(y.emissiveMap.channel),metalnessMapUv:Se&&p(y.metalnessMap.channel),roughnessMapUv:He&&p(y.roughnessMap.channel),anisotropyMapUv:Z&&p(y.anisotropyMap.channel),clearcoatMapUv:Ae&&p(y.clearcoatMap.channel),clearcoatNormalMapUv:de&&p(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Fe&&p(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Ve&&p(y.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&p(y.iridescenceThicknessMap.channel),sheenColorMapUv:le&&p(y.sheenColorMap.channel),sheenRoughnessMapUv:Re&&p(y.sheenRoughnessMap.channel),specularMapUv:Ie&&p(y.specularMap.channel),specularColorMapUv:we&&p(y.specularColorMap.channel),specularIntensityMapUv:it&&p(y.specularIntensityMap.channel),transmissionMapUv:D&&p(y.transmissionMap.channel),thicknessMapUv:pe&&p(y.thicknessMap.channel),alphaMapUv:Ee&&p(y.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(ge||fe),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!V.attributes.uv&&(qe||Ee),fog:!!O,useFog:y.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||V.attributes.normal===void 0&&ge===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ue,skinning:U.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:be,morphTextureStride:Me,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:je,decodeVideoTexture:qe&&y.map.isVideoTexture===!0&&ct.getTransfer(y.map.colorSpace)===xt,decodeVideoTextureEmissive:Be&&y.emissiveMap.isVideoTexture===!0&&ct.getTransfer(y.emissiveMap.colorSpace)===xt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===en,flipSided:y.side===Mn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ce&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ce&&y.extensions.multiDraw===!0||ke)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Pt.vertexUv1s=l.has(1),Pt.vertexUv2s=l.has(2),Pt.vertexUv3s=l.has(3),l.clear(),Pt}function g(y){let w=[];if(y.shaderID?w.push(y.shaderID):(w.push(y.customVertexShaderID),w.push(y.customFragmentShaderID)),y.defines!==void 0)for(let L in y.defines)w.push(L),w.push(y.defines[L]);return y.isRawShaderMaterial===!1&&(m(w,y),_(w,y),w.push(i.outputColorSpace)),w.push(y.customProgramCacheKey),w.join()}function m(y,w){y.push(w.precision),y.push(w.outputColorSpace),y.push(w.envMapMode),y.push(w.envMapCubeUVHeight),y.push(w.mapUv),y.push(w.alphaMapUv),y.push(w.lightMapUv),y.push(w.aoMapUv),y.push(w.bumpMapUv),y.push(w.normalMapUv),y.push(w.displacementMapUv),y.push(w.emissiveMapUv),y.push(w.metalnessMapUv),y.push(w.roughnessMapUv),y.push(w.anisotropyMapUv),y.push(w.clearcoatMapUv),y.push(w.clearcoatNormalMapUv),y.push(w.clearcoatRoughnessMapUv),y.push(w.iridescenceMapUv),y.push(w.iridescenceThicknessMapUv),y.push(w.sheenColorMapUv),y.push(w.sheenRoughnessMapUv),y.push(w.specularMapUv),y.push(w.specularColorMapUv),y.push(w.specularIntensityMapUv),y.push(w.transmissionMapUv),y.push(w.thicknessMapUv),y.push(w.combine),y.push(w.fogExp2),y.push(w.sizeAttenuation),y.push(w.morphTargetsCount),y.push(w.morphAttributeCount),y.push(w.numDirLights),y.push(w.numPointLights),y.push(w.numSpotLights),y.push(w.numSpotLightMaps),y.push(w.numHemiLights),y.push(w.numRectAreaLights),y.push(w.numDirLightShadows),y.push(w.numPointLightShadows),y.push(w.numSpotLightShadows),y.push(w.numSpotLightShadowsWithMaps),y.push(w.numLightProbes),y.push(w.shadowMapType),y.push(w.toneMapping),y.push(w.numClippingPlanes),y.push(w.numClipIntersection),y.push(w.depthPacking)}function _(y,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),y.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),y.push(a.mask)}function v(y){let w=d[y.type],L;if(w){let C=Oi[w];L=hm.clone(C.uniforms)}else L=y.uniforms;return L}function M(y,w){let L=u.get(w);return L!==void 0?++L.usedTimes:(L=new e1(i,w,y,s),c.push(L),u.set(w,L)),L}function E(y){if(--y.usedTimes===0){let w=c.indexOf(y);c[w]=c[c.length-1],c.pop(),u.delete(y.cacheKey),y.destroy()}}function S(y){o.remove(y)}function A(){o.dispose()}return{getParameters:x,getProgramCacheKey:g,getUniforms:v,acquireProgram:M,releaseProgram:E,releaseShaderCache:S,programs:c,dispose:A}}function i1(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function s1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Pm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Lm(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,p,x,g,m){let _=i[e];return _===void 0?(_={id:f.id,object:f,geometry:d,material:p,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:g,group:m},i[e]=_):(_.id=f.id,_.object=f,_.geometry=d,_.material=p,_.materialVariant=a(f),_.groupOrder=x,_.renderOrder=f.renderOrder,_.z=g,_.group=m),e++,_}function l(f,d,p,x,g,m){let _=o(f,d,p,x,g,m);p.transmission>0?n.push(_):p.transparent===!0?s.push(_):t.push(_)}function c(f,d,p,x,g,m){let _=o(f,d,p,x,g,m);p.transmission>0?n.unshift(_):p.transparent===!0?s.unshift(_):t.unshift(_)}function u(f,d){t.length>1&&t.sort(f||s1),n.length>1&&n.sort(d||Pm),s.length>1&&s.sort(d||Pm)}function h(){for(let f=e,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function r1(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Lm,i.set(n,[a])):s>=r.length?(a=new Lm,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function a1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new Le};break;case"SpotLight":t={position:new P,direction:new P,color:new Le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new Le,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new Le,groundColor:new Le};break;case"RectAreaLight":t={color:new Le,position:new P,halfWidth:new P,halfHeight:new P};break}return i[e.id]=t,t}}}function o1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}function c1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function h1(i){let e=new a1,t=o1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);let s=new P,r=new Ze,a=new Ze;function o(c){let u=0,h=0,f=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,p=0,x=0,g=0,m=0,_=0,v=0,M=0,E=0,S=0,A=0;c.sort(c1);for(let w=0,L=c.length;w<L;w++){let C=c[w],U=C.color,O=C.intensity,V=C.distance,B=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===nr?B=C.shadow.map.texture:B=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)u+=U.r*O,h+=U.g*O,f+=U.b*O;else if(C.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(C.sh.coefficients[z],O);A++}else if(C.isDirectionalLight){let z=e.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let H=C.shadow,re=t.get(C);re.shadowIntensity=H.intensity,re.shadowBias=H.bias,re.shadowNormalBias=H.normalBias,re.shadowRadius=H.radius,re.shadowMapSize=H.mapSize,n.directionalShadow[d]=re,n.directionalShadowMap[d]=B,n.directionalShadowMatrix[d]=C.shadow.matrix,_++}n.directional[d]=z,d++}else if(C.isSpotLight){let z=e.get(C);z.position.setFromMatrixPosition(C.matrixWorld),z.color.copy(U).multiplyScalar(O),z.distance=V,z.coneCos=Math.cos(C.angle),z.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),z.decay=C.decay,n.spot[x]=z;let H=C.shadow;if(C.map&&(n.spotLightMap[E]=C.map,E++,H.updateMatrices(C),C.castShadow&&S++),n.spotLightMatrix[x]=H.matrix,C.castShadow){let re=t.get(C);re.shadowIntensity=H.intensity,re.shadowBias=H.bias,re.shadowNormalBias=H.normalBias,re.shadowRadius=H.radius,re.shadowMapSize=H.mapSize,n.spotShadow[x]=re,n.spotShadowMap[x]=B,M++}x++}else if(C.isRectAreaLight){let z=e.get(C);z.color.copy(U).multiplyScalar(O),z.halfWidth.set(C.width*.5,0,0),z.halfHeight.set(0,C.height*.5,0),n.rectArea[g]=z,g++}else if(C.isPointLight){let z=e.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),z.distance=C.distance,z.decay=C.decay,C.castShadow){let H=C.shadow,re=t.get(C);re.shadowIntensity=H.intensity,re.shadowBias=H.bias,re.shadowNormalBias=H.normalBias,re.shadowRadius=H.radius,re.shadowMapSize=H.mapSize,re.shadowCameraNear=H.camera.near,re.shadowCameraFar=H.camera.far,n.pointShadow[p]=re,n.pointShadowMap[p]=B,n.pointShadowMatrix[p]=C.shadow.matrix,v++}n.point[p]=z,p++}else if(C.isHemisphereLight){let z=e.get(C);z.skyColor.copy(C.color).multiplyScalar(O),z.groundColor.copy(C.groundColor).multiplyScalar(O),n.hemi[m]=z,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xe.LTC_FLOAT_1,n.rectAreaLTC2=xe.LTC_FLOAT_2):(n.rectAreaLTC1=xe.LTC_HALF_1,n.rectAreaLTC2=xe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let y=n.hash;(y.directionalLength!==d||y.pointLength!==p||y.spotLength!==x||y.rectAreaLength!==g||y.hemiLength!==m||y.numDirectionalShadows!==_||y.numPointShadows!==v||y.numSpotShadows!==M||y.numSpotMaps!==E||y.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=M+E-S,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=A,y.directionalLength=d,y.pointLength=p,y.spotLength=x,y.rectAreaLength=g,y.hemiLength=m,y.numDirectionalShadows=_,y.numPointShadows=v,y.numSpotShadows=M,y.numSpotMaps=E,y.numLightProbes=A,n.version=l1++)}function l(c,u){let h=0,f=0,d=0,p=0,x=0,g=u.matrixWorldInverse;for(let m=0,_=c.length;m<_;m++){let v=c[m];if(v.isDirectionalLight){let M=n.directional[h];M.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),h++}else if(v.isSpotLight){let M=n.spot[d];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),d++}else if(v.isRectAreaLight){let M=n.rectArea[p];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(g),a.identity(),r.copy(v.matrixWorld),r.premultiply(g),a.extractRotation(r),M.halfWidth.set(v.width*.5,0,0),M.halfHeight.set(0,v.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),p++}else if(v.isPointLight){let M=n.point[f];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(g),f++}else if(v.isHemisphereLight){let M=n.hemi[x];M.direction.setFromMatrixPosition(v.matrixWorld),M.direction.transformDirection(g),x++}}}return{setup:o,setupView:l,state:n}}function Dm(i){let e=new h1(i),t=[],n=[];function s(u){c.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function a(u){n.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function u1(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Dm(i),e.set(s,[o])):r>=a.length?(o=new Dm(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}function g1(i,e,t){let n=new Gr,s=new ne,r=new ne,a=new Lt,o=new jl,l=new Jl,c={},u=t.maxTextureSize,h={[pi]:Mn,[Mn]:pi,[en]:en},f=new qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ne},radius:{value:4}},vertexShader:f1,fragmentShader:d1}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new _t;p.setAttribute("position",new Gt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Xe(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wo;let m=this.type;this.render=function(S,A,y){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===oc&&(Ne("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=wo);let w=i.getRenderTarget(),L=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Ni),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let O=m!==this.type;O&&A.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(B=>B.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,B=S.length;V<B;V++){let z=S[V],H=z.shadow;if(H===void 0){Ne("WebGLShadowMap:",z,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let re=H.getFrameExtents();s.multiply(re),r.copy(H.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/re.x),s.x=r.x*re.x,H.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/re.y),s.y=r.y*re.y,H.mapSize.y=r.y));let te=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=te,H.map===null||O===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Jr){if(z.isPointLight){Ne("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Gn(s.x,s.y,{format:nr,type:Ui,minFilter:Zt,magFilter:Zt,generateMipmaps:!1}),H.map.texture.name=z.name+".shadowMap",H.map.depthTexture=new bs(s.x,s.y,Yn),H.map.depthTexture.name=z.name+".shadowMapDepth",H.map.depthTexture.format=Ti,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Kt,H.map.depthTexture.magFilter=Kt}else z.isPointLight?(H.map=new nh(s.x),H.map.depthTexture=new Gl(s.x,_i)):(H.map=new Gn(s.x,s.y),H.map.depthTexture=new bs(s.x,s.y,_i)),H.map.depthTexture.name=z.name+".shadowMap",H.map.depthTexture.format=Ti,this.type===wo?(H.map.depthTexture.compareFunction=te?Qc:$c,H.map.depthTexture.minFilter=Zt,H.map.depthTexture.magFilter=Zt):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Kt,H.map.depthTexture.magFilter=Kt);H.camera.updateProjectionMatrix()}let ve=H.map.isWebGLCubeRenderTarget?6:1;for(let be=0;be<ve;be++){if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,be),i.clear();else{be===0&&(i.setRenderTarget(H.map),i.clear());let Me=H.getViewport(be);a.set(r.x*Me.x,r.y*Me.y,r.x*Me.z,r.y*Me.w),U.viewport(a)}if(z.isPointLight){let Me=H.camera,We=H.matrix,Mt=z.distance||Me.far;Mt!==Me.far&&(Me.far=Mt,Me.updateProjectionMatrix()),Do.setFromMatrixPosition(z.matrixWorld),Me.position.copy(Do),hf.copy(Me.position),hf.add(p1[be]),Me.up.copy(m1[be]),Me.lookAt(hf),Me.updateMatrixWorld(),We.makeTranslation(-Do.x,-Do.y,-Do.z),Nm.multiplyMatrices(Me.projectionMatrix,Me.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Nm,Me.coordinateSystem,Me.reversedDepth)}else H.updateMatrices(z);n=H.getFrustum(),M(A,y,H.camera,z,this.type)}H.isPointLightShadow!==!0&&this.type===Jr&&_(H,y),H.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(w,L,C)};function _(S,A){let y=e.update(x);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Gn(s.x,s.y,{format:nr,type:Ui})),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(A,null,y,f,x,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(A,null,y,d,x,null)}function v(S,A,y,w){let L=null,C=y.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)L=C;else if(L=y.isPointLight===!0?l:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let U=L.uuid,O=A.uuid,V=c[U];V===void 0&&(V={},c[U]=V);let B=V[O];B===void 0&&(B=L.clone(),V[O]=B,A.addEventListener("dispose",E)),L=B}if(L.visible=A.visible,L.wireframe=A.wireframe,w===Jr?L.side=A.shadowSide!==null?A.shadowSide:A.side:L.side=A.shadowSide!==null?A.shadowSide:h[A.side],L.alphaMap=A.alphaMap,L.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,L.map=A.map,L.clipShadows=A.clipShadows,L.clippingPlanes=A.clippingPlanes,L.clipIntersection=A.clipIntersection,L.displacementMap=A.displacementMap,L.displacementScale=A.displacementScale,L.displacementBias=A.displacementBias,L.wireframeLinewidth=A.wireframeLinewidth,L.linewidth=A.linewidth,y.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let U=i.properties.get(L);U.light=y}return L}function M(S,A,y,w,L){if(S.visible===!1)return;if(S.layers.test(A.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&L===Jr)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,S.matrixWorld);let O=e.update(S),V=S.material;if(Array.isArray(V)){let B=O.groups;for(let z=0,H=B.length;z<H;z++){let re=B[z],te=V[re.materialIndex];if(te&&te.visible){let ve=v(S,te,w,L);S.onBeforeShadow(i,S,A,y,O,ve,re),i.renderBufferDirect(y,null,O,ve,S,re),S.onAfterShadow(i,S,A,y,O,ve,re)}}}else if(V.visible){let B=v(S,V,w,L);S.onBeforeShadow(i,S,A,y,O,B,null),i.renderBufferDirect(y,null,O,B,S,null),S.onAfterShadow(i,S,A,y,O,B,null)}}let U=S.children;for(let O=0,V=U.length;O<V;O++)M(U[O],A,y,w,L)}function E(S){S.target.removeEventListener("dispose",E);for(let y in c){let w=c[y],L=S.target.uuid;L in w&&(w[L].dispose(),delete w[L])}}}function x1(i,e){function t(){let D=!1,pe=new Lt,ce=null,Ee=new Lt(0,0,0,0);return{setMask:function(ae){ce!==ae&&!D&&(i.colorMask(ae,ae,ae,ae),ce=ae)},setLocked:function(ae){D=ae},setClear:function(ae,j,Ce,je,Pt){Pt===!0&&(ae*=je,j*=je,Ce*=je),pe.set(ae,j,Ce,je),Ee.equals(pe)===!1&&(i.clearColor(ae,j,Ce,je),Ee.copy(pe))},reset:function(){D=!1,ce=null,Ee.set(-1,0,0,0)}}}function n(){let D=!1,pe=!1,ce=null,Ee=null,ae=null;return{setReversed:function(j){if(pe!==j){let Ce=e.get("EXT_clip_control");j?Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.ZERO_TO_ONE_EXT):Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.NEGATIVE_ONE_TO_ONE_EXT),pe=j;let je=ae;ae=null,this.setClear(je)}},getReversed:function(){return pe},setTest:function(j){j?he(i.DEPTH_TEST):ue(i.DEPTH_TEST)},setMask:function(j){ce!==j&&!D&&(i.depthMask(j),ce=j)},setFunc:function(j){if(pe&&(j=sm[j]),Ee!==j){switch(j){case Il:i.depthFunc(i.NEVER);break;case Pl:i.depthFunc(i.ALWAYS);break;case Ll:i.depthFunc(i.LESS);break;case Gs:i.depthFunc(i.LEQUAL);break;case Dl:i.depthFunc(i.EQUAL);break;case Nl:i.depthFunc(i.GEQUAL);break;case Ul:i.depthFunc(i.GREATER);break;case Fl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ee=j}},setLocked:function(j){D=j},setClear:function(j){ae!==j&&(ae=j,pe&&(j=1-j),i.clearDepth(j))},reset:function(){D=!1,ce=null,Ee=null,ae=null,pe=!1}}}function s(){let D=!1,pe=null,ce=null,Ee=null,ae=null,j=null,Ce=null,je=null,Pt=null;return{setTest:function(bt){D||(bt?he(i.STENCIL_TEST):ue(i.STENCIL_TEST))},setMask:function(bt){pe!==bt&&!D&&(i.stencilMask(bt),pe=bt)},setFunc:function(bt,Vi,Gi){(ce!==bt||Ee!==Vi||ae!==Gi)&&(i.stencilFunc(bt,Vi,Gi),ce=bt,Ee=Vi,ae=Gi)},setOp:function(bt,Vi,Gi){(j!==bt||Ce!==Vi||je!==Gi)&&(i.stencilOp(bt,Vi,Gi),j=bt,Ce=Vi,je=Gi)},setLocked:function(bt){D=bt},setClear:function(bt){Pt!==bt&&(i.clearStencil(bt),Pt=bt)},reset:function(){D=!1,pe=null,ce=null,Ee=null,ae=null,j=null,Ce=null,je=null,Pt=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap,u={},h={},f=new WeakMap,d=[],p=null,x=!1,g=null,m=null,_=null,v=null,M=null,E=null,S=null,A=new Le(0,0,0),y=0,w=!1,L=null,C=null,U=null,O=null,V=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,H=0,re=i.getParameter(i.VERSION);re.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(re)[1]),z=H>=1):re.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(re)[1]),z=H>=2);let te=null,ve={},be=i.getParameter(i.SCISSOR_BOX),Me=i.getParameter(i.VIEWPORT),We=new Lt().fromArray(be),Mt=new Lt().fromArray(Me);function wt(D,pe,ce,Ee){let ae=new Uint8Array(4),j=i.createTexture();i.bindTexture(D,j),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ce=0;Ce<ce;Ce++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(pe,0,i.RGBA,1,1,Ee,0,i.RGBA,i.UNSIGNED_BYTE,ae):i.texImage2D(pe+Ce,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ae);return j}let J={};J[i.TEXTURE_2D]=wt(i.TEXTURE_2D,i.TEXTURE_2D,1),J[i.TEXTURE_CUBE_MAP]=wt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[i.TEXTURE_2D_ARRAY]=wt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),J[i.TEXTURE_3D]=wt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),he(i.DEPTH_TEST),a.setFunc(Gs),ee(!1),ge(Pu),he(i.CULL_FACE),Q(Ni);function he(D){u[D]!==!0&&(i.enable(D),u[D]=!0)}function ue(D){u[D]!==!1&&(i.disable(D),u[D]=!1)}function ze(D,pe){return h[D]!==pe?(i.bindFramebuffer(D,pe),h[D]=pe,D===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=pe),D===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=pe),!0):!1}function ke(D,pe){let ce=d,Ee=!1;if(D){ce=f.get(pe),ce===void 0&&(ce=[],f.set(pe,ce));let ae=D.textures;if(ce.length!==ae.length||ce[0]!==i.COLOR_ATTACHMENT0){for(let j=0,Ce=ae.length;j<Ce;j++)ce[j]=i.COLOR_ATTACHMENT0+j;ce.length=ae.length,Ee=!0}}else ce[0]!==i.BACK&&(ce[0]=i.BACK,Ee=!0);Ee&&i.drawBuffers(ce)}function qe(D){return p!==D?(i.useProgram(D),p=D,!0):!1}let Tt={[ys]:i.FUNC_ADD,[Ep]:i.FUNC_SUBTRACT,[Ap]:i.FUNC_REVERSE_SUBTRACT};Tt[Rp]=i.MIN,Tt[Cp]=i.MAX;let Je={[Ip]:i.ZERO,[Pp]:i.ONE,[Lp]:i.SRC_COLOR,[Rl]:i.SRC_ALPHA,[kp]:i.SRC_ALPHA_SATURATE,[Fp]:i.DST_COLOR,[Np]:i.DST_ALPHA,[Dp]:i.ONE_MINUS_SRC_COLOR,[Cl]:i.ONE_MINUS_SRC_ALPHA,[Op]:i.ONE_MINUS_DST_COLOR,[Up]:i.ONE_MINUS_DST_ALPHA,[Bp]:i.CONSTANT_COLOR,[zp]:i.ONE_MINUS_CONSTANT_COLOR,[Hp]:i.CONSTANT_ALPHA,[Vp]:i.ONE_MINUS_CONSTANT_ALPHA};function Q(D,pe,ce,Ee,ae,j,Ce,je,Pt,bt){if(D===Ni){x===!0&&(ue(i.BLEND),x=!1);return}if(x===!1&&(he(i.BLEND),x=!0),D!==Tp){if(D!==g||bt!==w){if((m!==ys||M!==ys)&&(i.blendEquation(i.FUNC_ADD),m=ys,M=ys),bt)switch(D){case Vs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Lu:i.blendFunc(i.ONE,i.ONE);break;case Du:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Nu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ge("WebGLState: Invalid blending: ",D);break}else switch(D){case Vs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Lu:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Du:Ge("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nu:Ge("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ge("WebGLState: Invalid blending: ",D);break}_=null,v=null,E=null,S=null,A.set(0,0,0),y=0,g=D,w=bt}return}ae=ae||pe,j=j||ce,Ce=Ce||Ee,(pe!==m||ae!==M)&&(i.blendEquationSeparate(Tt[pe],Tt[ae]),m=pe,M=ae),(ce!==_||Ee!==v||j!==E||Ce!==S)&&(i.blendFuncSeparate(Je[ce],Je[Ee],Je[j],Je[Ce]),_=ce,v=Ee,E=j,S=Ce),(je.equals(A)===!1||Pt!==y)&&(i.blendColor(je.r,je.g,je.b,Pt),A.copy(je),y=Pt),g=D,w=!1}function se(D,pe){D.side===en?ue(i.CULL_FACE):he(i.CULL_FACE);let ce=D.side===Mn;pe&&(ce=!ce),ee(ce),D.blending===Vs&&D.transparent===!1?Q(Ni):Q(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let Ee=D.stencilWrite;o.setTest(Ee),Ee&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Be(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?he(i.SAMPLE_ALPHA_TO_COVERAGE):ue(i.SAMPLE_ALPHA_TO_COVERAGE)}function ee(D){L!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),L=D)}function ge(D){D!==Sp?(he(i.CULL_FACE),D!==C&&(D===Pu?i.cullFace(i.BACK):D===wp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ue(i.CULL_FACE),C=D}function I(D){D!==U&&(z&&i.lineWidth(D),U=D)}function Be(D,pe,ce){D?(he(i.POLYGON_OFFSET_FILL),(O!==pe||V!==ce)&&(O=pe,V=ce,a.getReversed()&&(pe=-pe),i.polygonOffset(pe,ce))):ue(i.POLYGON_OFFSET_FILL)}function Se(D){D?he(i.SCISSOR_TEST):ue(i.SCISSOR_TEST)}function He(D){D===void 0&&(D=i.TEXTURE0+B-1),te!==D&&(i.activeTexture(D),te=D)}function fe(D,pe,ce){ce===void 0&&(te===null?ce=i.TEXTURE0+B-1:ce=te);let Ee=ve[ce];Ee===void 0&&(Ee={type:void 0,texture:void 0},ve[ce]=Ee),(Ee.type!==D||Ee.texture!==pe)&&(te!==ce&&(i.activeTexture(ce),te=ce),i.bindTexture(D,pe||J[D]),Ee.type=D,Ee.texture=pe)}function R(){let D=ve[te];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function b(){try{i.compressedTexImage2D(...arguments)}catch(D){Ge("WebGLState:",D)}}function N(){try{i.compressedTexImage3D(...arguments)}catch(D){Ge("WebGLState:",D)}}function Y(){try{i.texSubImage2D(...arguments)}catch(D){Ge("WebGLState:",D)}}function $(){try{i.texSubImage3D(...arguments)}catch(D){Ge("WebGLState:",D)}}function Z(){try{i.compressedTexSubImage2D(...arguments)}catch(D){Ge("WebGLState:",D)}}function Ae(){try{i.compressedTexSubImage3D(...arguments)}catch(D){Ge("WebGLState:",D)}}function de(){try{i.texStorage2D(...arguments)}catch(D){Ge("WebGLState:",D)}}function Fe(){try{i.texStorage3D(...arguments)}catch(D){Ge("WebGLState:",D)}}function Ve(){try{i.texImage2D(...arguments)}catch(D){Ge("WebGLState:",D)}}function ie(){try{i.texImage3D(...arguments)}catch(D){Ge("WebGLState:",D)}}function le(D){We.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),We.copy(D))}function Re(D){Mt.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),Mt.copy(D))}function Ie(D,pe){let ce=c.get(pe);ce===void 0&&(ce=new WeakMap,c.set(pe,ce));let Ee=ce.get(D);Ee===void 0&&(Ee=i.getUniformBlockIndex(pe,D.name),ce.set(D,Ee))}function we(D,pe){let Ee=c.get(pe).get(D);l.get(pe)!==Ee&&(i.uniformBlockBinding(pe,Ee,D.__bindingPointIndex),l.set(pe,Ee))}function it(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},te=null,ve={},h={},f=new WeakMap,d=[],p=null,x=!1,g=null,m=null,_=null,v=null,M=null,E=null,S=null,A=new Le(0,0,0),y=0,w=!1,L=null,C=null,U=null,O=null,V=null,We.set(0,0,i.canvas.width,i.canvas.height),Mt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:he,disable:ue,bindFramebuffer:ze,drawBuffers:ke,useProgram:qe,setBlending:Q,setMaterial:se,setFlipSided:ee,setCullFace:ge,setLineWidth:I,setPolygonOffset:Be,setScissorTest:Se,activeTexture:He,bindTexture:fe,unbindTexture:R,compressedTexImage2D:b,compressedTexImage3D:N,texImage2D:Ve,texImage3D:ie,updateUBOMapping:Ie,uniformBlockBinding:we,texStorage2D:de,texStorage3D:Fe,texSubImage2D:Y,texSubImage3D:$,compressedTexSubImage2D:Z,compressedTexSubImage3D:Ae,scissor:le,viewport:Re,reset:it}}function _1(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ne,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,b){return d?new OffscreenCanvas(R,b):Ur("canvas")}function x(R,b,N){let Y=1,$=fe(R);if(($.width>N||$.height>N)&&(Y=N/Math.max($.width,$.height)),Y<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let Z=Math.floor(Y*$.width),Ae=Math.floor(Y*$.height);h===void 0&&(h=p(Z,Ae));let de=b?p(Z,Ae):h;return de.width=Z,de.height=Ae,de.getContext("2d").drawImage(R,0,0,Z,Ae),Ne("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+Z+"x"+Ae+")."),de}else return"data"in R&&Ne("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),R;return R}function g(R){return R.generateMipmaps}function m(R){i.generateMipmap(R)}function _(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(R,b,N,Y,$=!1){if(R!==null){if(i[R]!==void 0)return i[R];Ne("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Z=b;if(b===i.RED&&(N===i.FLOAT&&(Z=i.R32F),N===i.HALF_FLOAT&&(Z=i.R16F),N===i.UNSIGNED_BYTE&&(Z=i.R8)),b===i.RED_INTEGER&&(N===i.UNSIGNED_BYTE&&(Z=i.R8UI),N===i.UNSIGNED_SHORT&&(Z=i.R16UI),N===i.UNSIGNED_INT&&(Z=i.R32UI),N===i.BYTE&&(Z=i.R8I),N===i.SHORT&&(Z=i.R16I),N===i.INT&&(Z=i.R32I)),b===i.RG&&(N===i.FLOAT&&(Z=i.RG32F),N===i.HALF_FLOAT&&(Z=i.RG16F),N===i.UNSIGNED_BYTE&&(Z=i.RG8)),b===i.RG_INTEGER&&(N===i.UNSIGNED_BYTE&&(Z=i.RG8UI),N===i.UNSIGNED_SHORT&&(Z=i.RG16UI),N===i.UNSIGNED_INT&&(Z=i.RG32UI),N===i.BYTE&&(Z=i.RG8I),N===i.SHORT&&(Z=i.RG16I),N===i.INT&&(Z=i.RG32I)),b===i.RGB_INTEGER&&(N===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),N===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),N===i.UNSIGNED_INT&&(Z=i.RGB32UI),N===i.BYTE&&(Z=i.RGB8I),N===i.SHORT&&(Z=i.RGB16I),N===i.INT&&(Z=i.RGB32I)),b===i.RGBA_INTEGER&&(N===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),N===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),N===i.UNSIGNED_INT&&(Z=i.RGBA32UI),N===i.BYTE&&(Z=i.RGBA8I),N===i.SHORT&&(Z=i.RGBA16I),N===i.INT&&(Z=i.RGBA32I)),b===i.RGB&&(N===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),N===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),b===i.RGBA){let Ae=$?za:ct.getTransfer(Y);N===i.FLOAT&&(Z=i.RGBA32F),N===i.HALF_FLOAT&&(Z=i.RGBA16F),N===i.UNSIGNED_BYTE&&(Z=Ae===xt?i.SRGB8_ALPHA8:i.RGBA8),N===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),N===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function M(R,b){let N;return R?b===null||b===_i||b===ea?N=i.DEPTH24_STENCIL8:b===Yn?N=i.DEPTH32F_STENCIL8:b===Qr&&(N=i.DEPTH24_STENCIL8,Ne("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===_i||b===ea?N=i.DEPTH_COMPONENT24:b===Yn?N=i.DEPTH_COMPONENT32F:b===Qr&&(N=i.DEPTH_COMPONENT16),N}function E(R,b){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==Kt&&R.minFilter!==Zt?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function S(R){let b=R.target;b.removeEventListener("dispose",S),y(b),b.isVideoTexture&&u.delete(b)}function A(R){let b=R.target;b.removeEventListener("dispose",A),L(b)}function y(R){let b=n.get(R);if(b.__webglInit===void 0)return;let N=R.source,Y=f.get(N);if(Y){let $=Y[b.__cacheKey];$.usedTimes--,$.usedTimes===0&&w(R),Object.keys(Y).length===0&&f.delete(N)}n.remove(R)}function w(R){let b=n.get(R);i.deleteTexture(b.__webglTexture);let N=R.source,Y=f.get(N);delete Y[b.__cacheKey],a.memory.textures--}function L(R){let b=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(b.__webglFramebuffer[Y]))for(let $=0;$<b.__webglFramebuffer[Y].length;$++)i.deleteFramebuffer(b.__webglFramebuffer[Y][$]);else i.deleteFramebuffer(b.__webglFramebuffer[Y]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[Y])}else{if(Array.isArray(b.__webglFramebuffer))for(let Y=0;Y<b.__webglFramebuffer.length;Y++)i.deleteFramebuffer(b.__webglFramebuffer[Y]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Y=0;Y<b.__webglColorRenderbuffer.length;Y++)b.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[Y]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let N=R.textures;for(let Y=0,$=N.length;Y<$;Y++){let Z=n.get(N[Y]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),a.memory.textures--),n.remove(N[Y])}n.remove(R)}let C=0;function U(){C=0}function O(){let R=C;return R>=s.maxTextures&&Ne("WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),C+=1,R}function V(R){let b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function B(R,b){let N=n.get(R);if(R.isVideoTexture&&Se(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&N.__version!==R.version){let Y=R.image;if(Y===null)Ne("WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)Ne("WebGLRenderer: Texture marked for update but image is incomplete");else{J(N,R,b);return}}else R.isExternalTexture&&(N.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,N.__webglTexture,i.TEXTURE0+b)}function z(R,b){let N=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&N.__version!==R.version){J(N,R,b);return}else R.isExternalTexture&&(N.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,N.__webglTexture,i.TEXTURE0+b)}function H(R,b){let N=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&N.__version!==R.version){J(N,R,b);return}t.bindTexture(i.TEXTURE_3D,N.__webglTexture,i.TEXTURE0+b)}function re(R,b){let N=n.get(R);if(R.isCubeDepthTexture!==!0&&R.version>0&&N.__version!==R.version){he(N,R,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+b)}let te={[ti]:i.REPEAT,[Qn]:i.CLAMP_TO_EDGE,[Dr]:i.MIRRORED_REPEAT},ve={[Kt]:i.NEAREST,[uc]:i.NEAREST_MIPMAP_NEAREST,[tr]:i.NEAREST_MIPMAP_LINEAR,[Zt]:i.LINEAR,[$r]:i.LINEAR_MIPMAP_NEAREST,[xi]:i.LINEAR_MIPMAP_LINEAR},be={[Zp]:i.NEVER,[em]:i.ALWAYS,[jp]:i.LESS,[$c]:i.LEQUAL,[Jp]:i.EQUAL,[Qc]:i.GEQUAL,[$p]:i.GREATER,[Qp]:i.NOTEQUAL};function Me(R,b){if(b.type===Yn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Zt||b.magFilter===$r||b.magFilter===tr||b.magFilter===xi||b.minFilter===Zt||b.minFilter===$r||b.minFilter===tr||b.minFilter===xi)&&Ne("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,te[b.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,te[b.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,te[b.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,ve[b.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,ve[b.minFilter]),b.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,be[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Kt||b.minFilter!==tr&&b.minFilter!==xi||b.type===Yn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let N=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function We(R,b){let N=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",S));let Y=b.source,$=f.get(Y);$===void 0&&($={},f.set(Y,$));let Z=V(b);if(Z!==R.__cacheKey){$[Z]===void 0&&($[Z]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,N=!0),$[Z].usedTimes++;let Ae=$[R.__cacheKey];Ae!==void 0&&($[R.__cacheKey].usedTimes--,Ae.usedTimes===0&&w(b)),R.__cacheKey=Z,R.__webglTexture=$[Z].texture}return N}function Mt(R,b,N){return Math.floor(Math.floor(R/N)/b)}function wt(R,b,N,Y){let Z=R.updateRanges;if(Z.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,N,Y,b.data);else{Z.sort((ie,le)=>ie.start-le.start);let Ae=0;for(let ie=1;ie<Z.length;ie++){let le=Z[Ae],Re=Z[ie],Ie=le.start+le.count,we=Mt(Re.start,b.width,4),it=Mt(le.start,b.width,4);Re.start<=Ie+1&&we===it&&Mt(Re.start+Re.count-1,b.width,4)===we?le.count=Math.max(le.count,Re.start+Re.count-le.start):(++Ae,Z[Ae]=Re)}Z.length=Ae+1;let de=i.getParameter(i.UNPACK_ROW_LENGTH),Fe=i.getParameter(i.UNPACK_SKIP_PIXELS),Ve=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let ie=0,le=Z.length;ie<le;ie++){let Re=Z[ie],Ie=Math.floor(Re.start/4),we=Math.ceil(Re.count/4),it=Ie%b.width,D=Math.floor(Ie/b.width),pe=we,ce=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,it),i.pixelStorei(i.UNPACK_SKIP_ROWS,D),t.texSubImage2D(i.TEXTURE_2D,0,it,D,pe,ce,N,Y,b.data)}R.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,de),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Fe),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ve)}}function J(R,b,N){let Y=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Y=i.TEXTURE_3D);let $=We(R,b),Z=b.source;t.bindTexture(Y,R.__webglTexture,i.TEXTURE0+N);let Ae=n.get(Z);if(Z.version!==Ae.__version||$===!0){t.activeTexture(i.TEXTURE0+N);let de=ct.getPrimaries(ct.workingColorSpace),Fe=b.colorSpace===is?null:ct.getPrimaries(b.colorSpace),Ve=b.colorSpace===is||de===Fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve);let ie=x(b.image,!1,s.maxTextureSize);ie=He(b,ie);let le=r.convert(b.format,b.colorSpace),Re=r.convert(b.type),Ie=v(b.internalFormat,le,Re,b.colorSpace,b.isVideoTexture);Me(Y,b);let we,it=b.mipmaps,D=b.isVideoTexture!==!0,pe=Ae.__version===void 0||$===!0,ce=Z.dataReady,Ee=E(b,ie);if(b.isDepthTexture)Ie=M(b.format===Es,b.type),pe&&(D?t.texStorage2D(i.TEXTURE_2D,1,Ie,ie.width,ie.height):t.texImage2D(i.TEXTURE_2D,0,Ie,ie.width,ie.height,0,le,Re,null));else if(b.isDataTexture)if(it.length>0){D&&pe&&t.texStorage2D(i.TEXTURE_2D,Ee,Ie,it[0].width,it[0].height);for(let ae=0,j=it.length;ae<j;ae++)we=it[ae],D?ce&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,we.width,we.height,le,Re,we.data):t.texImage2D(i.TEXTURE_2D,ae,Ie,we.width,we.height,0,le,Re,we.data);b.generateMipmaps=!1}else D?(pe&&t.texStorage2D(i.TEXTURE_2D,Ee,Ie,ie.width,ie.height),ce&&wt(b,ie,le,Re)):t.texImage2D(i.TEXTURE_2D,0,Ie,ie.width,ie.height,0,le,Re,ie.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){D&&pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ee,Ie,it[0].width,it[0].height,ie.depth);for(let ae=0,j=it.length;ae<j;ae++)if(we=it[ae],b.format!==Kn)if(le!==null)if(D){if(ce)if(b.layerUpdates.size>0){let Ce=nf(we.width,we.height,b.format,b.type);for(let je of b.layerUpdates){let Pt=we.data.subarray(je*Ce/we.data.BYTES_PER_ELEMENT,(je+1)*Ce/we.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,je,we.width,we.height,1,le,Pt)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,we.width,we.height,ie.depth,le,we.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ae,Ie,we.width,we.height,ie.depth,0,we.data,0,0);else Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?ce&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,we.width,we.height,ie.depth,le,Re,we.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ae,Ie,we.width,we.height,ie.depth,0,le,Re,we.data)}else{D&&pe&&t.texStorage2D(i.TEXTURE_2D,Ee,Ie,it[0].width,it[0].height);for(let ae=0,j=it.length;ae<j;ae++)we=it[ae],b.format!==Kn?le!==null?D?ce&&t.compressedTexSubImage2D(i.TEXTURE_2D,ae,0,0,we.width,we.height,le,we.data):t.compressedTexImage2D(i.TEXTURE_2D,ae,Ie,we.width,we.height,0,we.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?ce&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,we.width,we.height,le,Re,we.data):t.texImage2D(i.TEXTURE_2D,ae,Ie,we.width,we.height,0,le,Re,we.data)}else if(b.isDataArrayTexture)if(D){if(pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ee,Ie,ie.width,ie.height,ie.depth),ce)if(b.layerUpdates.size>0){let ae=nf(ie.width,ie.height,b.format,b.type);for(let j of b.layerUpdates){let Ce=ie.data.subarray(j*ae/ie.data.BYTES_PER_ELEMENT,(j+1)*ae/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,j,ie.width,ie.height,1,le,Re,Ce)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,le,Re,ie.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ie,ie.width,ie.height,ie.depth,0,le,Re,ie.data);else if(b.isData3DTexture)D?(pe&&t.texStorage3D(i.TEXTURE_3D,Ee,Ie,ie.width,ie.height,ie.depth),ce&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,le,Re,ie.data)):t.texImage3D(i.TEXTURE_3D,0,Ie,ie.width,ie.height,ie.depth,0,le,Re,ie.data);else if(b.isFramebufferTexture){if(pe)if(D)t.texStorage2D(i.TEXTURE_2D,Ee,Ie,ie.width,ie.height);else{let ae=ie.width,j=ie.height;for(let Ce=0;Ce<Ee;Ce++)t.texImage2D(i.TEXTURE_2D,Ce,Ie,ae,j,0,le,Re,null),ae>>=1,j>>=1}}else if(it.length>0){if(D&&pe){let ae=fe(it[0]);t.texStorage2D(i.TEXTURE_2D,Ee,Ie,ae.width,ae.height)}for(let ae=0,j=it.length;ae<j;ae++)we=it[ae],D?ce&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,le,Re,we):t.texImage2D(i.TEXTURE_2D,ae,Ie,le,Re,we);b.generateMipmaps=!1}else if(D){if(pe){let ae=fe(ie);t.texStorage2D(i.TEXTURE_2D,Ee,Ie,ae.width,ae.height)}ce&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,le,Re,ie)}else t.texImage2D(i.TEXTURE_2D,0,Ie,le,Re,ie);g(b)&&m(Y),Ae.__version=Z.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function he(R,b,N){if(b.image.length!==6)return;let Y=We(R,b),$=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+N);let Z=n.get($);if($.version!==Z.__version||Y===!0){t.activeTexture(i.TEXTURE0+N);let Ae=ct.getPrimaries(ct.workingColorSpace),de=b.colorSpace===is?null:ct.getPrimaries(b.colorSpace),Fe=b.colorSpace===is||Ae===de?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);let Ve=b.isCompressedTexture||b.image[0].isCompressedTexture,ie=b.image[0]&&b.image[0].isDataTexture,le=[];for(let j=0;j<6;j++)!Ve&&!ie?le[j]=x(b.image[j],!0,s.maxCubemapSize):le[j]=ie?b.image[j].image:b.image[j],le[j]=He(b,le[j]);let Re=le[0],Ie=r.convert(b.format,b.colorSpace),we=r.convert(b.type),it=v(b.internalFormat,Ie,we,b.colorSpace),D=b.isVideoTexture!==!0,pe=Z.__version===void 0||Y===!0,ce=$.dataReady,Ee=E(b,Re);Me(i.TEXTURE_CUBE_MAP,b);let ae;if(Ve){D&&pe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ee,it,Re.width,Re.height);for(let j=0;j<6;j++){ae=le[j].mipmaps;for(let Ce=0;Ce<ae.length;Ce++){let je=ae[Ce];b.format!==Kn?Ie!==null?D?ce&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ce,0,0,je.width,je.height,Ie,je.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ce,it,je.width,je.height,0,je.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ce,0,0,je.width,je.height,Ie,we,je.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ce,it,je.width,je.height,0,Ie,we,je.data)}}}else{if(ae=b.mipmaps,D&&pe){ae.length>0&&Ee++;let j=fe(le[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ee,it,j.width,j.height)}for(let j=0;j<6;j++)if(ie){D?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,le[j].width,le[j].height,Ie,we,le[j].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,it,le[j].width,le[j].height,0,Ie,we,le[j].data);for(let Ce=0;Ce<ae.length;Ce++){let Pt=ae[Ce].image[j].image;D?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ce+1,0,0,Pt.width,Pt.height,Ie,we,Pt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ce+1,it,Pt.width,Pt.height,0,Ie,we,Pt.data)}}else{D?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Ie,we,le[j]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,it,Ie,we,le[j]);for(let Ce=0;Ce<ae.length;Ce++){let je=ae[Ce];D?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ce+1,0,0,Ie,we,je.image[j]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ce+1,it,Ie,we,je.image[j])}}}g(b)&&m(i.TEXTURE_CUBE_MAP),Z.__version=$.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function ue(R,b,N,Y,$,Z){let Ae=r.convert(N.format,N.colorSpace),de=r.convert(N.type),Fe=v(N.internalFormat,Ae,de,N.colorSpace),Ve=n.get(b),ie=n.get(N);if(ie.__renderTarget=b,!Ve.__hasExternalTextures){let le=Math.max(1,b.width>>Z),Re=Math.max(1,b.height>>Z);$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?t.texImage3D($,Z,Fe,le,Re,b.depth,0,Ae,de,null):t.texImage2D($,Z,Fe,le,Re,0,Ae,de,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),Be(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,$,ie.__webglTexture,0,I(b)):($===i.TEXTURE_2D||$>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,$,ie.__webglTexture,Z),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ze(R,b,N){if(i.bindRenderbuffer(i.RENDERBUFFER,R),b.depthBuffer){let Y=b.depthTexture,$=Y&&Y.isDepthTexture?Y.type:null,Z=M(b.stencilBuffer,$),Ae=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Be(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,I(b),Z,b.width,b.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,I(b),Z,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Z,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ae,i.RENDERBUFFER,R)}else{let Y=b.textures;for(let $=0;$<Y.length;$++){let Z=Y[$],Ae=r.convert(Z.format,Z.colorSpace),de=r.convert(Z.type),Fe=v(Z.internalFormat,Ae,de,Z.colorSpace);Be(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,I(b),Fe,b.width,b.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,I(b),Fe,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Fe,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ke(R,b,N){let Y=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=n.get(b.depthTexture);if($.__renderTarget=b,(!$.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),Y){if($.__webglInit===void 0&&($.__webglInit=!0,b.depthTexture.addEventListener("dispose",S)),$.__webglTexture===void 0){$.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),Me(i.TEXTURE_CUBE_MAP,b.depthTexture);let Ve=r.convert(b.depthTexture.format),ie=r.convert(b.depthTexture.type),le;b.depthTexture.format===Ti?le=i.DEPTH_COMPONENT24:b.depthTexture.format===Es&&(le=i.DEPTH24_STENCIL8);for(let Re=0;Re<6;Re++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,le,b.width,b.height,0,Ve,ie,null)}}else B(b.depthTexture,0);let Z=$.__webglTexture,Ae=I(b),de=Y?i.TEXTURE_CUBE_MAP_POSITIVE_X+N:i.TEXTURE_2D,Fe=b.depthTexture.format===Es?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===Ti)Be(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Fe,de,Z,0,Ae):i.framebufferTexture2D(i.FRAMEBUFFER,Fe,de,Z,0);else if(b.depthTexture.format===Es)Be(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Fe,de,Z,0,Ae):i.framebufferTexture2D(i.FRAMEBUFFER,Fe,de,Z,0);else throw new Error("Unknown depthTexture format")}function qe(R){let b=n.get(R),N=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){let Y=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),Y){let $=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,Y.removeEventListener("dispose",$)};Y.addEventListener("dispose",$),b.__depthDisposeCallback=$}b.__boundDepthTexture=Y}if(R.depthTexture&&!b.__autoAllocateDepthBuffer)if(N)for(let Y=0;Y<6;Y++)ke(b.__webglFramebuffer[Y],R,Y);else{let Y=R.texture.mipmaps;Y&&Y.length>0?ke(b.__webglFramebuffer[0],R,0):ke(b.__webglFramebuffer,R,0)}else if(N){b.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[Y]),b.__webglDepthbuffer[Y]===void 0)b.__webglDepthbuffer[Y]=i.createRenderbuffer(),ze(b.__webglDepthbuffer[Y],R,!1);else{let $=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=b.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,Z)}}else{let Y=R.texture.mipmaps;if(Y&&Y.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),ze(b.__webglDepthbuffer,R,!1);else{let $=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,Z)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Tt(R,b,N){let Y=n.get(R);b!==void 0&&ue(Y.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),N!==void 0&&qe(R)}function Je(R){let b=R.texture,N=n.get(R),Y=n.get(b);R.addEventListener("dispose",A);let $=R.textures,Z=R.isWebGLCubeRenderTarget===!0,Ae=$.length>1;if(Ae||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=b.version,a.memory.textures++),Z){N.__webglFramebuffer=[];for(let de=0;de<6;de++)if(b.mipmaps&&b.mipmaps.length>0){N.__webglFramebuffer[de]=[];for(let Fe=0;Fe<b.mipmaps.length;Fe++)N.__webglFramebuffer[de][Fe]=i.createFramebuffer()}else N.__webglFramebuffer[de]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){N.__webglFramebuffer=[];for(let de=0;de<b.mipmaps.length;de++)N.__webglFramebuffer[de]=i.createFramebuffer()}else N.__webglFramebuffer=i.createFramebuffer();if(Ae)for(let de=0,Fe=$.length;de<Fe;de++){let Ve=n.get($[de]);Ve.__webglTexture===void 0&&(Ve.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&Be(R)===!1){N.__webglMultisampledFramebuffer=i.createFramebuffer(),N.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let de=0;de<$.length;de++){let Fe=$[de];N.__webglColorRenderbuffer[de]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,N.__webglColorRenderbuffer[de]);let Ve=r.convert(Fe.format,Fe.colorSpace),ie=r.convert(Fe.type),le=v(Fe.internalFormat,Ve,ie,Fe.colorSpace,R.isXRRenderTarget===!0),Re=I(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Re,le,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,N.__webglColorRenderbuffer[de])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(N.__webglDepthRenderbuffer=i.createRenderbuffer(),ze(N.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),Me(i.TEXTURE_CUBE_MAP,b);for(let de=0;de<6;de++)if(b.mipmaps&&b.mipmaps.length>0)for(let Fe=0;Fe<b.mipmaps.length;Fe++)ue(N.__webglFramebuffer[de][Fe],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Fe);else ue(N.__webglFramebuffer[de],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);g(b)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ae){for(let de=0,Fe=$.length;de<Fe;de++){let Ve=$[de],ie=n.get(Ve),le=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(le=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(le,ie.__webglTexture),Me(le,Ve),ue(N.__webglFramebuffer,R,Ve,i.COLOR_ATTACHMENT0+de,le,0),g(Ve)&&m(le)}t.unbindTexture()}else{let de=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(de=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(de,Y.__webglTexture),Me(de,b),b.mipmaps&&b.mipmaps.length>0)for(let Fe=0;Fe<b.mipmaps.length;Fe++)ue(N.__webglFramebuffer[Fe],R,b,i.COLOR_ATTACHMENT0,de,Fe);else ue(N.__webglFramebuffer,R,b,i.COLOR_ATTACHMENT0,de,0);g(b)&&m(de),t.unbindTexture()}R.depthBuffer&&qe(R)}function Q(R){let b=R.textures;for(let N=0,Y=b.length;N<Y;N++){let $=b[N];if(g($)){let Z=_(R),Ae=n.get($).__webglTexture;t.bindTexture(Z,Ae),m(Z),t.unbindTexture()}}}let se=[],ee=[];function ge(R){if(R.samples>0){if(Be(R)===!1){let b=R.textures,N=R.width,Y=R.height,$=i.COLOR_BUFFER_BIT,Z=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ae=n.get(R),de=b.length>1;if(de)for(let Ve=0;Ve<b.length;Ve++)t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ve,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ve,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer);let Fe=R.texture.mipmaps;Fe&&Fe.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let Ve=0;Ve<b.length;Ve++){if(R.resolveDepthBuffer&&(R.depthBuffer&&($|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&($|=i.STENCIL_BUFFER_BIT)),de){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[Ve]);let ie=n.get(b[Ve]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ie,0)}i.blitFramebuffer(0,0,N,Y,0,0,N,Y,$,i.NEAREST),l===!0&&(se.length=0,ee.length=0,se.push(i.COLOR_ATTACHMENT0+Ve),R.depthBuffer&&R.resolveDepthBuffer===!1&&(se.push(Z),ee.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ee)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,se))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),de)for(let Ve=0;Ve<b.length;Ve++){t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ve,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[Ve]);let ie=n.get(b[Ve]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ve,i.TEXTURE_2D,ie,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let b=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function I(R){return Math.min(s.maxSamples,R.samples)}function Be(R){let b=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Se(R){let b=a.render.frame;u.get(R)!==b&&(u.set(R,b),R.update())}function He(R,b){let N=R.colorSpace,Y=R.format,$=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||N!==vn&&N!==is&&(ct.getTransfer(N)===xt?(Y!==Kn||$!==On)&&Ne("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ge("WebGLTextures: Unsupported texture color space:",N)),b}function fe(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=U,this.setTexture2D=B,this.setTexture2DArray=z,this.setTexture3D=H,this.setTextureCube=re,this.rebindTextures=Tt,this.setupRenderTarget=Je,this.updateRenderTargetMipmap=Q,this.updateMultisampleRenderTarget=ge,this.setupDepthRenderbuffer=qe,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=Be,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function y1(i,e){function t(n,s=is){let r,a=ct.getTransfer(s);if(n===On)return i.UNSIGNED_BYTE;if(n===dc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===pc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Wu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Xu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Vu)return i.BYTE;if(n===Gu)return i.SHORT;if(n===Qr)return i.UNSIGNED_SHORT;if(n===fc)return i.INT;if(n===_i)return i.UNSIGNED_INT;if(n===Yn)return i.FLOAT;if(n===Ui)return i.HALF_FLOAT;if(n===qu)return i.ALPHA;if(n===Yu)return i.RGB;if(n===Kn)return i.RGBA;if(n===Ti)return i.DEPTH_COMPONENT;if(n===Es)return i.DEPTH_STENCIL;if(n===mc)return i.RED;if(n===gc)return i.RED_INTEGER;if(n===nr)return i.RG;if(n===xc)return i.RG_INTEGER;if(n===_c)return i.RGBA_INTEGER;if(n===Ao||n===Ro||n===Co||n===Io)if(a===xt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ao)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ao)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ro)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Co)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Io)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===yc||n===vc||n===Mc||n===bc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===yc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Mc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===bc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Sc||n===wc||n===Tc||n===Ec||n===Ac||n===Rc||n===Cc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Sc||n===wc)return a===xt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Tc)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ec)return r.COMPRESSED_R11_EAC;if(n===Ac)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Rc)return r.COMPRESSED_RG11_EAC;if(n===Cc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ic||n===Pc||n===Lc||n===Dc||n===Nc||n===Uc||n===Fc||n===Oc||n===kc||n===Bc||n===zc||n===Hc||n===Vc||n===Gc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ic)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Pc)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Lc)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Dc)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Nc)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Uc)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Fc)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Oc)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===kc)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Bc)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===zc)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Hc)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Vc)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Gc)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Wc||n===Xc||n===qc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Wc)return a===xt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Xc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===qc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Yc||n===Kc||n===Zc||n===jc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Yc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Kc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Zc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===jc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ea?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}function S1(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Qu(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,_,v,M){m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),h(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,M)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,_,v):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Mn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Mn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let _=e.get(m),v=_.envMap,M=_.envMapRotation;v&&(g.envMap.value=v,rr.copy(M),rr.x*=-1,rr.y*=-1,rr.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(rr.y*=-1,rr.z*=-1),g.envMapRotation.value.setFromMatrix4(b1.makeRotationFromEuler(rr)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,_,v){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=v*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,_){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Mn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let _=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function w1(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,v){let M=v.program;n.uniformBlockBinding(_,M)}function c(_,v){let M=s[_.id];M===void 0&&(p(_),M=u(_),s[_.id]=M,_.addEventListener("dispose",g));let E=v.program;n.updateUBOMapping(_,E);let S=e.render.frame;r[_.id]!==S&&(f(_),r[_.id]=S)}function u(_){let v=h();_.__bindingPointIndex=v;let M=i.createBuffer(),E=_.__size,S=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,E,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,M),M}function h(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return Ge("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let v=s[_.id],M=_.uniforms,E=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let S=0,A=M.length;S<A;S++){let y=Array.isArray(M[S])?M[S]:[M[S]];for(let w=0,L=y.length;w<L;w++){let C=y[w];if(d(C,S,w,E)===!0){let U=C.__offset,O=Array.isArray(C.value)?C.value:[C.value],V=0;for(let B=0;B<O.length;B++){let z=O[B],H=x(z);typeof z=="number"||typeof z=="boolean"?(C.__data[0]=z,i.bufferSubData(i.UNIFORM_BUFFER,U+V,C.__data)):z.isMatrix3?(C.__data[0]=z.elements[0],C.__data[1]=z.elements[1],C.__data[2]=z.elements[2],C.__data[3]=0,C.__data[4]=z.elements[3],C.__data[5]=z.elements[4],C.__data[6]=z.elements[5],C.__data[7]=0,C.__data[8]=z.elements[6],C.__data[9]=z.elements[7],C.__data[10]=z.elements[8],C.__data[11]=0):(z.toArray(C.__data,V),V+=H.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(_,v,M,E){let S=_.value,A=v+"_"+M;if(E[A]===void 0)return typeof S=="number"||typeof S=="boolean"?E[A]=S:E[A]=S.clone(),!0;{let y=E[A];if(typeof S=="number"||typeof S=="boolean"){if(y!==S)return E[A]=S,!0}else if(y.equals(S)===!1)return y.copy(S),!0}return!1}function p(_){let v=_.uniforms,M=0,E=16;for(let A=0,y=v.length;A<y;A++){let w=Array.isArray(v[A])?v[A]:[v[A]];for(let L=0,C=w.length;L<C;L++){let U=w[L],O=Array.isArray(U.value)?U.value:[U.value];for(let V=0,B=O.length;V<B;V++){let z=O[V],H=x(z),re=M%E,te=re%H.boundary,ve=re+te;M+=te,ve!==0&&E-ve<H.storage&&(M+=E-ve),U.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=M,M+=H.storage}}}let S=M%E;return S>0&&(M+=E-S),_.__size=M,_.__cache={},this}function x(_){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=48,v.storage=48):_.isMatrix4?(v.boundary=64,v.storage=64):_.isTexture?Ne("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Ne("WebGLRenderer: Unsupported uniform value type.",_),v}function g(_){let v=_.target;v.removeEventListener("dispose",g);let M=a.indexOf(v.__bindingPointIndex);a.splice(M,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function m(){for(let _ in s)i.deleteBuffer(s[_]);a=[],s={},r={}}return{bind:l,update:c,dispose:m}}function E1(){return Fi===null&&(Fi=new Vr(T1,16,16,nr,Ui),Fi.name="DFG_LUT",Fi.minFilter=Zt,Fi.magFilter=Zt,Fi.wrapS=Qn,Fi.wrapT=Qn,Fi.generateMipmaps=!1,Fi.needsUpdate=!0),Fi}var Gx,Wx,Xx,qx,Yx,Kx,Zx,jx,Jx,$x,Qx,e_,t_,n_,i_,s_,r_,a_,o_,l_,c_,h_,u_,f_,d_,p_,m_,g_,x_,__,y_,v_,M_,b_,S_,w_,T_,E_,A_,R_,C_,I_,P_,L_,D_,N_,U_,F_,O_,k_,B_,z_,H_,V_,G_,W_,X_,q_,Y_,K_,Z_,j_,J_,$_,Q_,ey,ty,ny,iy,sy,ry,ay,oy,ly,cy,hy,uy,fy,dy,py,my,gy,xy,_y,yy,vy,My,by,Sy,wy,Ty,Ey,Ay,Ry,Cy,Iy,Py,Ly,Dy,Ny,Uy,Fy,Oy,ky,By,zy,Hy,Vy,Gy,Wy,Xy,qy,Yy,Ky,Zy,jy,Jy,$y,Qy,ev,tv,nv,iv,sv,rv,av,ov,lv,cv,hv,uv,fv,dv,pv,mv,gv,xv,_v,yv,vv,Mv,nt,xe,Oi,eh,sr,bv,As,dm,ar,Rv,Lo,pm,rf,af,of,lf,Cv,sa,nh,zv,Fm,uf,Om,km,Bm,_m,ym,vm,Mm,bm,ff,df,pf,cf,ia,CM,IM,Tm,NM,th,zM,HM,GM,XM,YM,ZM,JM,t1,gf,xf,l1,f1,d1,p1,m1,Nm,Do,hf,v1,M1,_f,yf,rr,b1,T1,Fi,ih,Zn=yn(()=>{sf();sf();Gx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wx=`#ifdef USE_ALPHAHASH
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
#endif`,Xx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Kx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zx=`#ifdef USE_AOMAP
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
#endif`,jx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jx=`#ifdef USE_BATCHING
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
#endif`,$x=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,e_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,t_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,n_=`#ifdef USE_IRIDESCENCE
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
#endif`,i_=`#ifdef USE_BUMPMAP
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
#endif`,s_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,r_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,a_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,o_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,l_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,c_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,h_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,u_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,f_=`#define PI 3.141592653589793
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
} // validated`,d_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,p_=`vec3 transformedNormal = objectNormal;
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
#endif`,m_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,g_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,x_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,__=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,y_="gl_FragColor = linearToOutputTexel( gl_FragColor );",v_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,M_=`#ifdef USE_ENVMAP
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
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,b_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,S_=`#ifdef USE_ENVMAP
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
#endif`,w_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,T_=`#ifdef USE_ENVMAP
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
#endif`,E_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,A_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,R_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,C_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,I_=`#ifdef USE_GRADIENTMAP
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
}`,P_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,L_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,D_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,N_=`uniform bool receiveShadow;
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
#endif`,U_=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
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
#endif`,F_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,O_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,k_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,B_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,z_=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
#endif`,H_=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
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
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
		return v;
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
	vec3 f0 = material.specularColorBlended;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,V_=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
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
#endif`,G_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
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
#endif`,W_=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,X_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,q_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Y_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,K_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Z_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,j_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,J_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$_=`#if defined( USE_POINTS_UV )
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
#endif`,Q_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ey=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ty=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ny=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,iy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sy=`#ifdef USE_MORPHTARGETS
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
#endif`,ry=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ay=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,oy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ly=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,uy=`#ifdef USE_NORMALMAP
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
#endif`,fy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,dy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,py=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,my=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_y=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,yy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,My=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,by=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Sy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wy=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Ty=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ey=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ay=`float getShadowMask() {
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
}`,Ry=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Cy=`#ifdef USE_SKINNING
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
#endif`,Iy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Py=`#ifdef USE_SKINNING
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
#endif`,Ly=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Dy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ny=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Uy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Fy=`#ifdef USE_TRANSMISSION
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
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Oy=`#ifdef USE_TRANSMISSION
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
#endif`,ky=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,By=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Vy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gy=`uniform sampler2D t2D;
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
}`,Wy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,qy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ky=`#include <common>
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
}`,Zy=`#if DEPTH_PACKING == 3200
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
}`,jy=`#define DISTANCE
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
}`,Jy=`#define DISTANCE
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
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,$y=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Qy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ev=`uniform float scale;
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
}`,tv=`uniform vec3 diffuse;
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
}`,nv=`#include <common>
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
}`,iv=`uniform vec3 diffuse;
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
}`,sv=`#define LAMBERT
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
}`,rv=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,av=`#define MATCAP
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
}`,ov=`#define MATCAP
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
}`,lv=`#define NORMAL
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
}`,cv=`#define NORMAL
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
}`,hv=`#define PHONG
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
}`,uv=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,fv=`#define STANDARD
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
}`,dv=`#define STANDARD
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
}`,pv=`#define TOON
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
}`,mv=`#define TOON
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
}`,gv=`uniform float size;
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
}`,xv=`uniform vec3 diffuse;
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
}`,_v=`#include <common>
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
}`,yv=`uniform vec3 color;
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
}`,vv=`uniform float rotation;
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
}`,Mv=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:Gx,alphahash_pars_fragment:Wx,alphamap_fragment:Xx,alphamap_pars_fragment:qx,alphatest_fragment:Yx,alphatest_pars_fragment:Kx,aomap_fragment:Zx,aomap_pars_fragment:jx,batching_pars_vertex:Jx,batching_vertex:$x,begin_vertex:Qx,beginnormal_vertex:e_,bsdfs:t_,iridescence_fragment:n_,bumpmap_pars_fragment:i_,clipping_planes_fragment:s_,clipping_planes_pars_fragment:r_,clipping_planes_pars_vertex:a_,clipping_planes_vertex:o_,color_fragment:l_,color_pars_fragment:c_,color_pars_vertex:h_,color_vertex:u_,common:f_,cube_uv_reflection_fragment:d_,defaultnormal_vertex:p_,displacementmap_pars_vertex:m_,displacementmap_vertex:g_,emissivemap_fragment:x_,emissivemap_pars_fragment:__,colorspace_fragment:y_,colorspace_pars_fragment:v_,envmap_fragment:M_,envmap_common_pars_fragment:b_,envmap_pars_fragment:S_,envmap_pars_vertex:w_,envmap_physical_pars_fragment:U_,envmap_vertex:T_,fog_vertex:E_,fog_pars_vertex:A_,fog_fragment:R_,fog_pars_fragment:C_,gradientmap_pars_fragment:I_,lightmap_pars_fragment:P_,lights_lambert_fragment:L_,lights_lambert_pars_fragment:D_,lights_pars_begin:N_,lights_toon_fragment:F_,lights_toon_pars_fragment:O_,lights_phong_fragment:k_,lights_phong_pars_fragment:B_,lights_physical_fragment:z_,lights_physical_pars_fragment:H_,lights_fragment_begin:V_,lights_fragment_maps:G_,lights_fragment_end:W_,logdepthbuf_fragment:X_,logdepthbuf_pars_fragment:q_,logdepthbuf_pars_vertex:Y_,logdepthbuf_vertex:K_,map_fragment:Z_,map_pars_fragment:j_,map_particle_fragment:J_,map_particle_pars_fragment:$_,metalnessmap_fragment:Q_,metalnessmap_pars_fragment:ey,morphinstance_vertex:ty,morphcolor_vertex:ny,morphnormal_vertex:iy,morphtarget_pars_vertex:sy,morphtarget_vertex:ry,normal_fragment_begin:ay,normal_fragment_maps:oy,normal_pars_fragment:ly,normal_pars_vertex:cy,normal_vertex:hy,normalmap_pars_fragment:uy,clearcoat_normal_fragment_begin:fy,clearcoat_normal_fragment_maps:dy,clearcoat_pars_fragment:py,iridescence_pars_fragment:my,opaque_fragment:gy,packing:xy,premultiplied_alpha_fragment:_y,project_vertex:yy,dithering_fragment:vy,dithering_pars_fragment:My,roughnessmap_fragment:by,roughnessmap_pars_fragment:Sy,shadowmap_pars_fragment:wy,shadowmap_pars_vertex:Ty,shadowmap_vertex:Ey,shadowmask_pars_fragment:Ay,skinbase_vertex:Ry,skinning_pars_vertex:Cy,skinning_vertex:Iy,skinnormal_vertex:Py,specularmap_fragment:Ly,specularmap_pars_fragment:Dy,tonemapping_fragment:Ny,tonemapping_pars_fragment:Uy,transmission_fragment:Fy,transmission_pars_fragment:Oy,uv_pars_fragment:ky,uv_pars_vertex:By,uv_vertex:zy,worldpos_vertex:Hy,background_vert:Vy,background_frag:Gy,backgroundCube_vert:Wy,backgroundCube_frag:Xy,cube_vert:qy,cube_frag:Yy,depth_vert:Ky,depth_frag:Zy,distance_vert:jy,distance_frag:Jy,equirect_vert:$y,equirect_frag:Qy,linedashed_vert:ev,linedashed_frag:tv,meshbasic_vert:nv,meshbasic_frag:iv,meshlambert_vert:sv,meshlambert_frag:rv,meshmatcap_vert:av,meshmatcap_frag:ov,meshnormal_vert:lv,meshnormal_frag:cv,meshphong_vert:hv,meshphong_frag:uv,meshphysical_vert:fv,meshphysical_frag:dv,meshtoon_vert:pv,meshtoon_frag:mv,points_vert:gv,points_frag:xv,shadow_vert:_v,shadow_frag:yv,sprite_vert:vv,sprite_frag:Mv},xe={common:{diffuse:{value:new Le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new Le(16777215)},opacity:{value:1},center:{value:new ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},Oi={basic:{uniforms:En([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:En([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Le(0)},envMapIntensity:{value:1}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:En([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Le(0)},specular:{value:new Le(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:En([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new Le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:En([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new Le(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:En([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:En([xe.points,xe.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:En([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:En([xe.common,xe.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:En([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:En([xe.sprite,xe.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distance:{uniforms:En([xe.common,xe.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distance_vert,fragmentShader:nt.distance_frag},shadow:{uniforms:En([xe.lights,xe.fog,{color:{value:new Le(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};Oi.physical={uniforms:En([Oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new Le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new Le(0)},specularColor:{value:new Le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};eh={r:0,b:0,g:0},sr=new ni,bv=new Ze;As=4,dm=[.125,.215,.35,.446,.526,.582],ar=20,Rv=256,Lo=new ws,pm=new Le,rf=null,af=0,of=0,lf=!1,Cv=new P,sa=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Cv}=r;rf=this._renderer.getRenderTarget(),af=this._renderer.getActiveCubeFace(),of=this._renderer.getActiveMipmapLevel(),lf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(rf,af,of),this._renderer.xr.enabled=lf,e.scissorTest=!1,na(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ts||e.mapping===er?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),rf=this._renderer.getRenderTarget(),af=this._renderer.getActiveCubeFace(),of=this._renderer.getActiveMipmapLevel(),lf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Zt,minFilter:Zt,generateMipmaps:!1,type:Ui,format:Kn,colorSpace:vn,depthBuffer:!1},s=mm(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=mm(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Iv(r)),this._blurMaterial=Lv(r,e,t),this._ggxMaterial=Pv(r,e,t)}return s}_compileMaterial(e){let t=new Xe(new _t,e);this._renderer.compile(t,Lo)}_sceneToCubeUV(e,t,n,s,r){let l=new Vt(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(pm),h.toneMapping=gi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Xe(new mn,new cn({name:"PMREM.Background",side:Mn,depthWrite:!1,depthTest:!1})));let x=this._backgroundBox,g=x.material,m=!1,_=e.background;_?_.isColor&&(g.color.copy(_),e.background=null,m=!0):(g.color.copy(pm),m=!0);for(let v=0;v<6;v++){let M=v%3;M===0?(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[v],r.y,r.z)):M===1?(l.up.set(0,0,c[v]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[v],r.z)):(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[v]));let E=this._cubeSize;na(s,M*E,v>2?E:0,E,E),h.setRenderTarget(s),m&&h.render(x,l),h.render(e,l)}h.toneMapping=d,h.autoClear=f,e.background=_}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Ts||e.mapping===er;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=xm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=gm());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;na(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Lo)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let l=a.uniforms,c=n/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),h=Math.sqrt(c*c-u*u),f=0+c*1.25,d=h*f,{_lodMax:p}=this,x=this._sizeLods[n],g=3*x*(n>p-As?n-p+As:0),m=4*(this._cubeSize-x);l.envMap.value=e.texture,l.roughness.value=d,l.mipInt.value=p-t,na(r,g,m,3*x,2*x),s.setRenderTarget(r),s.render(o,Lo),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=p-n,na(e,g,m,3*x,2*x),s.setRenderTarget(e),s.render(o,Lo)}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&Ge("blur direction must be either latitudinal or longitudinal!");let u=3,h=this._lodMeshes[s];h.material=c;let f=c.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ar-1),x=r/p,g=isFinite(r)?1+Math.floor(u*x):ar;g>ar&&Ne(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ar}`);let m=[],_=0;for(let A=0;A<ar;++A){let y=A/x,w=Math.exp(-y*y/2);m.push(w),A===0?_+=w:A<g&&(_+=2*w)}for(let A=0;A<m.length;A++)m[A]=m[A]/_;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=m,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:v}=this;f.dTheta.value=p,f.mipInt.value=v-n;let M=this._sizeLods[s],E=3*M*(s>v-As?s-v+As:0),S=4*(this._cubeSize-M);na(t,E,S,3*M,2*M),l.setRenderTarget(t),l.render(h,Lo)}};nh=class extends Gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new $a(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new mn(5,5,5),r=new qn({name:"CubemapFromEquirect",uniforms:ir(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Mn,blending:Ni});r.uniforms.tEquirect.value=t;let a=new Xe(s,r),o=t.minFilter;return t.minFilter===xi&&(t.minFilter=Zt),new rc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}};zv={[Uu]:"LINEAR_TONE_MAPPING",[Fu]:"REINHARD_TONE_MAPPING",[Ou]:"CINEON_TONE_MAPPING",[To]:"ACES_FILMIC_TONE_MAPPING",[Bu]:"AGX_TONE_MAPPING",[zu]:"NEUTRAL_TONE_MAPPING",[ku]:"CUSTOM_TONE_MAPPING"};Fm=new ln,uf=new bs(1,1),Om=new Ga,km=new zl,Bm=new $a,_m=[],ym=[],vm=new Float32Array(16),Mm=new Float32Array(9),bm=new Float32Array(4);ff=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=oM(t.type)}},df=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=AM(t.type)}},pf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},cf=/(\w+)(\])?(\[|\.)?/g;ia=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);RM(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};CM=37297,IM=0;Tm=new Qe;NM={[Uu]:"Linear",[Fu]:"Reinhard",[Ou]:"Cineon",[To]:"ACESFilmic",[Bu]:"AgX",[zu]:"Neutral",[ku]:"Custom"};th=new P;zM=/^[ \t]*#include +<([\w\d./]+)>/gm;HM=new Map;GM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;XM={[wo]:"SHADOWMAP_TYPE_PCF",[Jr]:"SHADOWMAP_TYPE_VSM"};YM={[Ts]:"ENVMAP_TYPE_CUBE",[er]:"ENVMAP_TYPE_CUBE",[Eo]:"ENVMAP_TYPE_CUBE_UV"};ZM={[er]:"ENVMAP_MODE_REFRACTION"};JM={[lc]:"ENVMAP_BLENDING_MULTIPLY",[Gp]:"ENVMAP_BLENDING_MIX",[Wp]:"ENVMAP_BLENDING_ADD"};t1=0,gf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new xf(e),t.set(e,n)),n}},xf=class{constructor(e){this.id=t1++,this.code=e,this.usedTimes=0}};l1=0;f1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,d1=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,p1=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],m1=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],Nm=new Ze,Do=new P,hf=new P;v1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,M1=`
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

}`,_f=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Qa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new qn({vertexShader:v1,fragmentShader:M1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Xe(new Nn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yf=class extends Ji{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,p=null,x=typeof XRWebGLBinding<"u",g=new _f,m={},_=t.getContextAttributes(),v=null,M=null,E=[],S=[],A=new ne,y=null,w=new Vt;w.viewport=new Lt;let L=new Vt;L.viewport=new Lt;let C=[w,L],U=new ac,O=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let he=E[J];return he===void 0&&(he=new kr,E[J]=he),he.getTargetRaySpace()},this.getControllerGrip=function(J){let he=E[J];return he===void 0&&(he=new kr,E[J]=he),he.getGripSpace()},this.getHand=function(J){let he=E[J];return he===void 0&&(he=new kr,E[J]=he),he.getHandSpace()};function B(J){let he=S.indexOf(J.inputSource);if(he===-1)return;let ue=E[he];ue!==void 0&&(ue.update(J.inputSource,J.frame,c||a),ue.dispatchEvent({type:J.type,data:J.inputSource}))}function z(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",H);for(let J=0;J<E.length;J++){let he=S[J];he!==null&&(S[J]=null,E[J].disconnect(he))}O=null,V=null,g.reset();for(let J in m)delete m[J];e.setRenderTarget(v),d=null,f=null,h=null,s=null,M=null,wt.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&Ne("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&Ne("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",z),s.addEventListener("inputsourceschange",H),_.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ue=null,ze=null,ke=null;_.depth&&(ke=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=_.stencil?Es:Ti,ze=_.stencil?ea:_i);let qe={colorFormat:t.RGBA8,depthFormat:ke,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(qe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new Gn(f.textureWidth,f.textureHeight,{format:Kn,type:On,depthTexture:new bs(f.textureWidth,f.textureHeight,ze,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let ue={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ue),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Gn(d.framebufferWidth,d.framebufferHeight,{format:Kn,type:On,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),wt.setContext(s),wt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function H(J){for(let he=0;he<J.removed.length;he++){let ue=J.removed[he],ze=S.indexOf(ue);ze>=0&&(S[ze]=null,E[ze].disconnect(ue))}for(let he=0;he<J.added.length;he++){let ue=J.added[he],ze=S.indexOf(ue);if(ze===-1){for(let qe=0;qe<E.length;qe++)if(qe>=S.length){S.push(ue),ze=qe;break}else if(S[qe]===null){S[qe]=ue,ze=qe;break}if(ze===-1)break}let ke=E[ze];ke&&ke.connect(ue)}}let re=new P,te=new P;function ve(J,he,ue){re.setFromMatrixPosition(he.matrixWorld),te.setFromMatrixPosition(ue.matrixWorld);let ze=re.distanceTo(te),ke=he.projectionMatrix.elements,qe=ue.projectionMatrix.elements,Tt=ke[14]/(ke[10]-1),Je=ke[14]/(ke[10]+1),Q=(ke[9]+1)/ke[5],se=(ke[9]-1)/ke[5],ee=(ke[8]-1)/ke[0],ge=(qe[8]+1)/qe[0],I=Tt*ee,Be=Tt*ge,Se=ze/(-ee+ge),He=Se*-ee;if(he.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(He),J.translateZ(Se),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),ke[10]===-1)J.projectionMatrix.copy(he.projectionMatrix),J.projectionMatrixInverse.copy(he.projectionMatrixInverse);else{let fe=Tt+Se,R=Je+Se,b=I-He,N=Be+(ze-He),Y=Q*Je/R*fe,$=se*Je/R*fe;J.projectionMatrix.makePerspective(b,N,Y,$,fe,R),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function be(J,he){he===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(he.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let he=J.near,ue=J.far;g.texture!==null&&(g.depthNear>0&&(he=g.depthNear),g.depthFar>0&&(ue=g.depthFar)),U.near=L.near=w.near=he,U.far=L.far=w.far=ue,(O!==U.near||V!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),O=U.near,V=U.far),U.layers.mask=J.layers.mask|6,w.layers.mask=U.layers.mask&-5,L.layers.mask=U.layers.mask&-3;let ze=J.parent,ke=U.cameras;be(U,ze);for(let qe=0;qe<ke.length;qe++)be(ke[qe],ze);ke.length===2?ve(U,w,L):U.projectionMatrix.copy(w.projectionMatrix),Me(J,U,ze)};function Me(J,he,ue){ue===null?J.matrix.copy(he.matrixWorld):(J.matrix.copy(ue.matrixWorld),J.matrix.invert(),J.matrix.multiply(he.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(he.projectionMatrix),J.projectionMatrixInverse.copy(he.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=qs*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(J){l=J,f!==null&&(f.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(U)},this.getCameraTexture=function(J){return m[J]};let We=null;function Mt(J,he){if(u=he.getViewerPose(c||a),p=he,u!==null){let ue=u.views;d!==null&&(e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M));let ze=!1;ue.length!==U.cameras.length&&(U.cameras.length=0,ze=!0);for(let Je=0;Je<ue.length;Je++){let Q=ue[Je],se=null;if(d!==null)se=d.getViewport(Q);else{let ge=h.getViewSubImage(f,Q);se=ge.viewport,Je===0&&(e.setRenderTargetTextures(M,ge.colorTexture,ge.depthStencilTexture),e.setRenderTarget(M))}let ee=C[Je];ee===void 0&&(ee=new Vt,ee.layers.enable(Je),ee.viewport=new Lt,C[Je]=ee),ee.matrix.fromArray(Q.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(Q.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(se.x,se.y,se.width,se.height),Je===0&&(U.matrix.copy(ee.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),ze===!0&&U.cameras.push(ee)}let ke=s.enabledFeatures;if(ke&&ke.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let Je=h.getDepthInformation(ue[0]);Je&&Je.isValid&&Je.texture&&g.init(Je,s.renderState)}if(ke&&ke.includes("camera-access")&&x){e.state.unbindTexture(),h=n.getBinding();for(let Je=0;Je<ue.length;Je++){let Q=ue[Je].camera;if(Q){let se=m[Q];se||(se=new Qa,m[Q]=se);let ee=h.getCameraImage(Q);se.sourceTexture=ee}}}}for(let ue=0;ue<E.length;ue++){let ze=S[ue],ke=E[ue];ze!==null&&ke!==void 0&&ke.update(ze,he,c||a)}We&&We(J,he),he.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:he}),p=null}let wt=new Um;wt.setAnimationLoop(Mt),this.setAnimationLoop=function(J){We=J},this.dispose=function(){}}},rr=new ni,b1=new Ze;T1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Fi=null;ih=class{constructor(e={}){let{canvas:t=tm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=On}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=d,g=new Set([_c,xc,gc]),m=new Set([On,_i,Qr,ea,dc,pc]),_=new Uint32Array(4),v=new Int32Array(4),M=null,E=null,S=[],A=[],y=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,L=!1;this._outputColorSpace=gt;let C=0,U=0,O=null,V=-1,B=null,z=new Lt,H=new Lt,re=null,te=new Le(0),ve=0,be=t.width,Me=t.height,We=1,Mt=null,wt=null,J=new Lt(0,0,be,Me),he=new Lt(0,0,be,Me),ue=!1,ze=new Gr,ke=!1,qe=!1,Tt=new Ze,Je=new P,Q=new Lt,se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ee=!1;function ge(){return O===null?We:1}let I=n;function Be(T,k){return t.getContext(T,k)}try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"183"}`),t.addEventListener("webglcontextlost",Ce,!1),t.addEventListener("webglcontextrestored",je,!1),t.addEventListener("webglcontextcreationerror",Pt,!1),I===null){let k="webgl2";if(I=Be(k,T),I===null)throw Be(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw Ge("WebGLRenderer: "+T.message),T}let Se,He,fe,R,b,N,Y,$,Z,Ae,de,Fe,Ve,ie,le,Re,Ie,we,it,D,pe,ce,Ee;function ae(){Se=new Nv(I),Se.init(),pe=new y1(I,Se),He=new Ev(I,Se,e,pe),fe=new x1(I,Se),He.reversedDepthBuffer&&f&&fe.buffers.depth.setReversed(!0),R=new Ov(I),b=new i1,N=new _1(I,Se,fe,b,He,pe,R),Y=new Dv(w),$=new Vx(I),ce=new wv(I,$),Z=new Uv(I,$,R,ce),Ae=new Bv(I,Z,$,ce,R),we=new kv(I,He,N),le=new Av(b),de=new n1(w,Y,Se,He,ce,le),Fe=new S1(w,b),Ve=new r1,ie=new u1(Se),Ie=new Sv(w,Y,fe,Ae,p,l),Re=new g1(w,Ae,He),Ee=new w1(I,R,He,fe),it=new Tv(I,Se,R),D=new Fv(I,Se,R),R.programs=de.programs,w.capabilities=He,w.extensions=Se,w.properties=b,w.renderLists=Ve,w.shadowMap=Re,w.state=fe,w.info=R}ae(),x!==On&&(y=new Hv(x,t.width,t.height,s,r));let j=new yf(w,I);this.xr=j,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let T=Se.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Se.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return We},this.setPixelRatio=function(T){T!==void 0&&(We=T,this.setSize(be,Me,!1))},this.getSize=function(T){return T.set(be,Me)},this.setSize=function(T,k,q=!0){if(j.isPresenting){Ne("WebGLRenderer: Can't change size while VR device is presenting.");return}be=T,Me=k,t.width=Math.floor(T*We),t.height=Math.floor(k*We),q===!0&&(t.style.width=T+"px",t.style.height=k+"px"),y!==null&&y.setSize(t.width,t.height),this.setViewport(0,0,T,k)},this.getDrawingBufferSize=function(T){return T.set(be*We,Me*We).floor()},this.setDrawingBufferSize=function(T,k,q){be=T,Me=k,We=q,t.width=Math.floor(T*q),t.height=Math.floor(k*q),this.setViewport(0,0,T,k)},this.setEffects=function(T){if(x===On){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let k=0;k<T.length;k++)if(T[k].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}y.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(z)},this.getViewport=function(T){return T.copy(J)},this.setViewport=function(T,k,q,W){T.isVector4?J.set(T.x,T.y,T.z,T.w):J.set(T,k,q,W),fe.viewport(z.copy(J).multiplyScalar(We).round())},this.getScissor=function(T){return T.copy(he)},this.setScissor=function(T,k,q,W){T.isVector4?he.set(T.x,T.y,T.z,T.w):he.set(T,k,q,W),fe.scissor(H.copy(he).multiplyScalar(We).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(T){fe.setScissorTest(ue=T)},this.setOpaqueSort=function(T){Mt=T},this.setTransparentSort=function(T){wt=T},this.getClearColor=function(T){return T.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor(...arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha(...arguments)},this.clear=function(T=!0,k=!0,q=!0){let W=0;if(T){let G=!1;if(O!==null){let _e=O.texture.format;G=g.has(_e)}if(G){let _e=O.texture.type,Te=m.has(_e),ye=Ie.getClearColor(),Pe=Ie.getClearAlpha(),Ue=ye.r,$e=ye.g,st=ye.b;Te?(_[0]=Ue,_[1]=$e,_[2]=st,_[3]=Pe,I.clearBufferuiv(I.COLOR,0,_)):(v[0]=Ue,v[1]=$e,v[2]=st,v[3]=Pe,I.clearBufferiv(I.COLOR,0,v))}else W|=I.COLOR_BUFFER_BIT}k&&(W|=I.DEPTH_BUFFER_BIT),q&&(W|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&I.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ce,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",Pt,!1),Ie.dispose(),Ve.dispose(),ie.dispose(),b.dispose(),Y.dispose(),Ae.dispose(),ce.dispose(),Ee.dispose(),de.dispose(),j.dispose(),j.removeEventListener("sessionstart",Cd),j.removeEventListener("sessionend",Id),Ns.stop()};function Ce(T){T.preventDefault(),Ha("WebGLRenderer: Context Lost."),L=!0}function je(){Ha("WebGLRenderer: Context Restored."),L=!1;let T=R.autoReset,k=Re.enabled,q=Re.autoUpdate,W=Re.needsUpdate,G=Re.type;ae(),R.autoReset=T,Re.enabled=k,Re.autoUpdate=q,Re.needsUpdate=W,Re.type=G}function Pt(T){Ge("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function bt(T){let k=T.target;k.removeEventListener("dispose",bt),Vi(k)}function Vi(T){Gi(T),b.remove(T)}function Gi(T){let k=b.get(T).programs;k!==void 0&&(k.forEach(function(q){de.releaseProgram(q)}),T.isShaderMaterial&&de.releaseShaderCache(T))}this.renderBufferDirect=function(T,k,q,W,G,_e){k===null&&(k=se);let Te=G.isMesh&&G.matrixWorld.determinant()<0,ye=ag(T,k,q,W,G);fe.setMaterial(W,Te);let Pe=q.index,Ue=1;if(W.wireframe===!0){if(Pe=Z.getWireframeAttribute(q),Pe===void 0)return;Ue=2}let $e=q.drawRange,st=q.attributes.position,Oe=$e.start*Ue,Et=($e.start+$e.count)*Ue;_e!==null&&(Oe=Math.max(Oe,_e.start*Ue),Et=Math.min(Et,(_e.start+_e.count)*Ue)),Pe!==null?(Oe=Math.max(Oe,0),Et=Math.min(Et,Pe.count)):st!=null&&(Oe=Math.max(Oe,0),Et=Math.min(Et,st.count));let Yt=Et-Oe;if(Yt<0||Yt===1/0)return;ce.setup(G,W,ye,q,Pe);let Ht,At=it;if(Pe!==null&&(Ht=$.get(Pe),At=D,At.setIndex(Ht)),G.isMesh)W.wireframe===!0?(fe.setLineWidth(W.wireframeLinewidth*ge()),At.setMode(I.LINES)):At.setMode(I.TRIANGLES);else if(G.isLine){let Sn=W.linewidth;Sn===void 0&&(Sn=1),fe.setLineWidth(Sn*ge()),G.isLineSegments?At.setMode(I.LINES):G.isLineLoop?At.setMode(I.LINE_LOOP):At.setMode(I.LINE_STRIP)}else G.isPoints?At.setMode(I.POINTS):G.isSprite&&At.setMode(I.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)Va("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),At.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(Se.get("WEBGL_multi_draw"))At.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Sn=G._multiDrawStarts,De=G._multiDrawCounts,Bn=G._multiDrawCount,pt=Pe?$.get(Pe).bytesPerElement:1,li=b.get(W).currentProgram.getUniforms();for(let Mi=0;Mi<Bn;Mi++)li.setValue(I,"_gl_DrawID",Mi),At.render(Sn[Mi]/pt,De[Mi])}else if(G.isInstancedMesh)At.renderInstances(Oe,Yt,G.count);else if(q.isInstancedBufferGeometry){let Sn=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,De=Math.min(q.instanceCount,Sn);At.renderInstances(Oe,Yt,De)}else At.render(Oe,Yt)};function Rd(T,k,q){T.transparent===!0&&T.side===en&&T.forceSinglePass===!1?(T.side=Mn,T.needsUpdate=!0,Jo(T,k,q),T.side=pi,T.needsUpdate=!0,Jo(T,k,q),T.side=en):Jo(T,k,q)}this.compile=function(T,k,q=null){q===null&&(q=T),E=ie.get(q),E.init(k),A.push(E),q.traverseVisible(function(G){G.isLight&&G.layers.test(k.layers)&&(E.pushLight(G),G.castShadow&&E.pushShadow(G))}),T!==q&&T.traverseVisible(function(G){G.isLight&&G.layers.test(k.layers)&&(E.pushLight(G),G.castShadow&&E.pushShadow(G))}),E.setupLights();let W=new Set;return T.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let _e=G.material;if(_e)if(Array.isArray(_e))for(let Te=0;Te<_e.length;Te++){let ye=_e[Te];Rd(ye,q,G),W.add(ye)}else Rd(_e,q,G),W.add(_e)}),E=A.pop(),W},this.compileAsync=function(T,k,q=null){let W=this.compile(T,k,q);return new Promise(G=>{function _e(){if(W.forEach(function(Te){b.get(Te).currentProgram.isReady()&&W.delete(Te)}),W.size===0){G(T);return}setTimeout(_e,10)}Se.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let Bh=null;function rg(T){Bh&&Bh(T)}function Cd(){Ns.stop()}function Id(){Ns.start()}let Ns=new Um;Ns.setAnimationLoop(rg),typeof self<"u"&&Ns.setContext(self),this.setAnimationLoop=function(T){Bh=T,j.setAnimationLoop(T),T===null?Ns.stop():Ns.start()},j.addEventListener("sessionstart",Cd),j.addEventListener("sessionend",Id),this.render=function(T,k){if(k!==void 0&&k.isCamera!==!0){Ge("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;let q=j.enabled===!0&&j.isPresenting===!0,W=y!==null&&(O===null||q)&&y.begin(w,O);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(y===null||y.isCompositing()===!1)&&(j.cameraAutoUpdate===!0&&j.updateCamera(k),k=j.getCamera()),T.isScene===!0&&T.onBeforeRender(w,T,k,O),E=ie.get(T,A.length),E.init(k),A.push(E),Tt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),ze.setFromProjectionMatrix(Tt,di,k.reversedDepth),qe=this.localClippingEnabled,ke=le.init(this.clippingPlanes,qe),M=Ve.get(T,S.length),M.init(),S.push(M),j.enabled===!0&&j.isPresenting===!0){let Te=w.xr.getDepthSensingMesh();Te!==null&&zh(Te,k,-1/0,w.sortObjects)}zh(T,k,0,w.sortObjects),M.finish(),w.sortObjects===!0&&M.sort(Mt,wt),ee=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,ee&&Ie.addToRenderList(M,T),this.info.render.frame++,ke===!0&&le.beginShadows();let G=E.state.shadowsArray;if(Re.render(G,T,k),ke===!0&&le.endShadows(),this.info.autoReset===!0&&this.info.reset(),(W&&y.hasRenderPass())===!1){let Te=M.opaque,ye=M.transmissive;if(E.setupLights(),k.isArrayCamera){let Pe=k.cameras;if(ye.length>0)for(let Ue=0,$e=Pe.length;Ue<$e;Ue++){let st=Pe[Ue];Ld(Te,ye,T,st)}ee&&Ie.render(T);for(let Ue=0,$e=Pe.length;Ue<$e;Ue++){let st=Pe[Ue];Pd(M,T,st,st.viewport)}}else ye.length>0&&Ld(Te,ye,T,k),ee&&Ie.render(T),Pd(M,T,k)}O!==null&&U===0&&(N.updateMultisampleRenderTarget(O),N.updateRenderTargetMipmap(O)),W&&y.end(w),T.isScene===!0&&T.onAfterRender(w,T,k),ce.resetDefaultState(),V=-1,B=null,A.pop(),A.length>0?(E=A[A.length-1],ke===!0&&le.setGlobalState(w.clippingPlanes,E.state.camera)):E=null,S.pop(),S.length>0?M=S[S.length-1]:M=null};function zh(T,k,q,W){if(T.visible===!1)return;if(T.layers.test(k.layers)){if(T.isGroup)q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(k);else if(T.isLight)E.pushLight(T),T.castShadow&&E.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||ze.intersectsSprite(T)){W&&Q.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Tt);let Te=Ae.update(T),ye=T.material;ye.visible&&M.push(T,Te,ye,q,Q.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||ze.intersectsObject(T))){let Te=Ae.update(T),ye=T.material;if(W&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Q.copy(T.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),Q.copy(Te.boundingSphere.center)),Q.applyMatrix4(T.matrixWorld).applyMatrix4(Tt)),Array.isArray(ye)){let Pe=Te.groups;for(let Ue=0,$e=Pe.length;Ue<$e;Ue++){let st=Pe[Ue],Oe=ye[st.materialIndex];Oe&&Oe.visible&&M.push(T,Te,Oe,q,Q.z,st)}}else ye.visible&&M.push(T,Te,ye,q,Q.z,null)}}let _e=T.children;for(let Te=0,ye=_e.length;Te<ye;Te++)zh(_e[Te],k,q,W)}function Pd(T,k,q,W){let{opaque:G,transmissive:_e,transparent:Te}=T;E.setupLightsView(q),ke===!0&&le.setGlobalState(w.clippingPlanes,q),W&&fe.viewport(z.copy(W)),G.length>0&&jo(G,k,q),_e.length>0&&jo(_e,k,q),Te.length>0&&jo(Te,k,q),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function Ld(T,k,q,W){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[W.id]===void 0){let Oe=Se.has("EXT_color_buffer_half_float")||Se.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[W.id]=new Gn(1,1,{generateMipmaps:!0,type:Oe?Ui:On,minFilter:xi,samples:He.samples,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ct.workingColorSpace})}let _e=E.state.transmissionRenderTarget[W.id],Te=W.viewport||z;_e.setSize(Te.z*w.transmissionResolutionScale,Te.w*w.transmissionResolutionScale);let ye=w.getRenderTarget(),Pe=w.getActiveCubeFace(),Ue=w.getActiveMipmapLevel();w.setRenderTarget(_e),w.getClearColor(te),ve=w.getClearAlpha(),ve<1&&w.setClearColor(16777215,.5),w.clear(),ee&&Ie.render(q);let $e=w.toneMapping;w.toneMapping=gi;let st=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),E.setupLightsView(W),ke===!0&&le.setGlobalState(w.clippingPlanes,W),jo(T,q,W),N.updateMultisampleRenderTarget(_e),N.updateRenderTargetMipmap(_e),Se.has("WEBGL_multisampled_render_to_texture")===!1){let Oe=!1;for(let Et=0,Yt=k.length;Et<Yt;Et++){let Ht=k[Et],{object:At,geometry:Sn,material:De,group:Bn}=Ht;if(De.side===en&&At.layers.test(W.layers)){let pt=De.side;De.side=Mn,De.needsUpdate=!0,Dd(At,q,W,Sn,De,Bn),De.side=pt,De.needsUpdate=!0,Oe=!0}}Oe===!0&&(N.updateMultisampleRenderTarget(_e),N.updateRenderTargetMipmap(_e))}w.setRenderTarget(ye,Pe,Ue),w.setClearColor(te,ve),st!==void 0&&(W.viewport=st),w.toneMapping=$e}function jo(T,k,q){let W=k.isScene===!0?k.overrideMaterial:null;for(let G=0,_e=T.length;G<_e;G++){let Te=T[G],{object:ye,geometry:Pe,group:Ue}=Te,$e=Te.material;$e.allowOverride===!0&&W!==null&&($e=W),ye.layers.test(q.layers)&&Dd(ye,k,q,Pe,$e,Ue)}}function Dd(T,k,q,W,G,_e){T.onBeforeRender(w,k,q,W,G,_e),T.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),G.onBeforeRender(w,k,q,W,T,_e),G.transparent===!0&&G.side===en&&G.forceSinglePass===!1?(G.side=Mn,G.needsUpdate=!0,w.renderBufferDirect(q,k,W,G,T,_e),G.side=pi,G.needsUpdate=!0,w.renderBufferDirect(q,k,W,G,T,_e),G.side=en):w.renderBufferDirect(q,k,W,G,T,_e),T.onAfterRender(w,k,q,W,G,_e)}function Jo(T,k,q){k.isScene!==!0&&(k=se);let W=b.get(T),G=E.state.lights,_e=E.state.shadowsArray,Te=G.state.version,ye=de.getParameters(T,G.state,_e,k,q),Pe=de.getProgramCacheKey(ye),Ue=W.programs;W.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?k.environment:null,W.fog=k.fog;let $e=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;W.envMap=Y.get(T.envMap||W.environment,$e),W.envMapRotation=W.environment!==null&&T.envMap===null?k.environmentRotation:T.envMapRotation,Ue===void 0&&(T.addEventListener("dispose",bt),Ue=new Map,W.programs=Ue);let st=Ue.get(Pe);if(st!==void 0){if(W.currentProgram===st&&W.lightsStateVersion===Te)return Ud(T,ye),st}else ye.uniforms=de.getUniforms(T),T.onBeforeCompile(ye,w),st=de.acquireProgram(ye,Pe),Ue.set(Pe,st),W.uniforms=ye.uniforms;let Oe=W.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Oe.clippingPlanes=le.uniform),Ud(T,ye),W.needsLights=lg(T),W.lightsStateVersion=Te,W.needsLights&&(Oe.ambientLightColor.value=G.state.ambient,Oe.lightProbe.value=G.state.probe,Oe.directionalLights.value=G.state.directional,Oe.directionalLightShadows.value=G.state.directionalShadow,Oe.spotLights.value=G.state.spot,Oe.spotLightShadows.value=G.state.spotShadow,Oe.rectAreaLights.value=G.state.rectArea,Oe.ltc_1.value=G.state.rectAreaLTC1,Oe.ltc_2.value=G.state.rectAreaLTC2,Oe.pointLights.value=G.state.point,Oe.pointLightShadows.value=G.state.pointShadow,Oe.hemisphereLights.value=G.state.hemi,Oe.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Oe.spotLightMatrix.value=G.state.spotLightMatrix,Oe.spotLightMap.value=G.state.spotLightMap,Oe.pointShadowMatrix.value=G.state.pointShadowMatrix),W.currentProgram=st,W.uniformsList=null,st}function Nd(T){if(T.uniformsList===null){let k=T.currentProgram.getUniforms();T.uniformsList=ia.seqWithValue(k.seq,T.uniforms)}return T.uniformsList}function Ud(T,k){let q=b.get(T);q.outputColorSpace=k.outputColorSpace,q.batching=k.batching,q.batchingColor=k.batchingColor,q.instancing=k.instancing,q.instancingColor=k.instancingColor,q.instancingMorph=k.instancingMorph,q.skinning=k.skinning,q.morphTargets=k.morphTargets,q.morphNormals=k.morphNormals,q.morphColors=k.morphColors,q.morphTargetsCount=k.morphTargetsCount,q.numClippingPlanes=k.numClippingPlanes,q.numIntersection=k.numClipIntersection,q.vertexAlphas=k.vertexAlphas,q.vertexTangents=k.vertexTangents,q.toneMapping=k.toneMapping}function ag(T,k,q,W,G){k.isScene!==!0&&(k=se),N.resetTextureUnits();let _e=k.fog,Te=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?k.environment:null,ye=O===null?w.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:vn,Pe=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Ue=Y.get(W.envMap||Te,Pe),$e=W.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,st=!!q.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Oe=!!q.morphAttributes.position,Et=!!q.morphAttributes.normal,Yt=!!q.morphAttributes.color,Ht=gi;W.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(Ht=w.toneMapping);let At=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Sn=At!==void 0?At.length:0,De=b.get(W),Bn=E.state.lights;if(ke===!0&&(qe===!0||T!==B)){let dn=T===B&&W.id===V;le.setState(W,T,dn)}let pt=!1;W.version===De.__version?(De.needsLights&&De.lightsStateVersion!==Bn.state.version||De.outputColorSpace!==ye||G.isBatchedMesh&&De.batching===!1||!G.isBatchedMesh&&De.batching===!0||G.isBatchedMesh&&De.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&De.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&De.instancing===!1||!G.isInstancedMesh&&De.instancing===!0||G.isSkinnedMesh&&De.skinning===!1||!G.isSkinnedMesh&&De.skinning===!0||G.isInstancedMesh&&De.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&De.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&De.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&De.instancingMorph===!1&&G.morphTexture!==null||De.envMap!==Ue||W.fog===!0&&De.fog!==_e||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==le.numPlanes||De.numIntersection!==le.numIntersection)||De.vertexAlphas!==$e||De.vertexTangents!==st||De.morphTargets!==Oe||De.morphNormals!==Et||De.morphColors!==Yt||De.toneMapping!==Ht||De.morphTargetsCount!==Sn)&&(pt=!0):(pt=!0,De.__version=W.version);let li=De.currentProgram;pt===!0&&(li=Jo(W,k,G));let Mi=!1,Us=!1,gr=!1,Ct=li.getUniforms(),_n=De.uniforms;if(fe.useProgram(li.program)&&(Mi=!0,Us=!0,gr=!0),W.id!==V&&(V=W.id,Us=!0),Mi||B!==T){fe.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Ct.setValue(I,"projectionMatrix",T.projectionMatrix),Ct.setValue(I,"viewMatrix",T.matrixWorldInverse);let us=Ct.map.cameraPosition;us!==void 0&&us.setValue(I,Je.setFromMatrixPosition(T.matrixWorld)),He.logarithmicDepthBuffer&&Ct.setValue(I,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Ct.setValue(I,"isOrthographic",T.isOrthographicCamera===!0),B!==T&&(B=T,Us=!0,gr=!0)}if(De.needsLights&&(Bn.state.directionalShadowMap.length>0&&Ct.setValue(I,"directionalShadowMap",Bn.state.directionalShadowMap,N),Bn.state.spotShadowMap.length>0&&Ct.setValue(I,"spotShadowMap",Bn.state.spotShadowMap,N),Bn.state.pointShadowMap.length>0&&Ct.setValue(I,"pointShadowMap",Bn.state.pointShadowMap,N)),G.isSkinnedMesh){Ct.setOptional(I,G,"bindMatrix"),Ct.setOptional(I,G,"bindMatrixInverse");let dn=G.skeleton;dn&&(dn.boneTexture===null&&dn.computeBoneTexture(),Ct.setValue(I,"boneTexture",dn.boneTexture,N))}G.isBatchedMesh&&(Ct.setOptional(I,G,"batchingTexture"),Ct.setValue(I,"batchingTexture",G._matricesTexture,N),Ct.setOptional(I,G,"batchingIdTexture"),Ct.setValue(I,"batchingIdTexture",G._indirectTexture,N),Ct.setOptional(I,G,"batchingColorTexture"),G._colorsTexture!==null&&Ct.setValue(I,"batchingColorTexture",G._colorsTexture,N));let hs=q.morphAttributes;if((hs.position!==void 0||hs.normal!==void 0||hs.color!==void 0)&&we.update(G,q,li),(Us||De.receiveShadow!==G.receiveShadow)&&(De.receiveShadow=G.receiveShadow,Ct.setValue(I,"receiveShadow",G.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&k.environment!==null&&(_n.envMapIntensity.value=k.environmentIntensity),_n.dfgLUT!==void 0&&(_n.dfgLUT.value=E1()),Us&&(Ct.setValue(I,"toneMappingExposure",w.toneMappingExposure),De.needsLights&&og(_n,gr),_e&&W.fog===!0&&Fe.refreshFogUniforms(_n,_e),Fe.refreshMaterialUniforms(_n,W,We,Me,E.state.transmissionRenderTarget[T.id]),ia.upload(I,Nd(De),_n,N)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(ia.upload(I,Nd(De),_n,N),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Ct.setValue(I,"center",G.center),Ct.setValue(I,"modelViewMatrix",G.modelViewMatrix),Ct.setValue(I,"normalMatrix",G.normalMatrix),Ct.setValue(I,"modelMatrix",G.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let dn=W.uniformsGroups;for(let us=0,xr=dn.length;us<xr;us++){let Fd=dn[us];Ee.update(Fd,li),Ee.bind(Fd,li)}}return li}function og(T,k){T.ambientLightColor.needsUpdate=k,T.lightProbe.needsUpdate=k,T.directionalLights.needsUpdate=k,T.directionalLightShadows.needsUpdate=k,T.pointLights.needsUpdate=k,T.pointLightShadows.needsUpdate=k,T.spotLights.needsUpdate=k,T.spotLightShadows.needsUpdate=k,T.rectAreaLights.needsUpdate=k,T.hemisphereLights.needsUpdate=k}function lg(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(T,k,q){let W=b.get(T);W.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),b.get(T.texture).__webglTexture=k,b.get(T.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:q,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,k){let q=b.get(T);q.__webglFramebuffer=k,q.__useDefaultFramebuffer=k===void 0};let cg=I.createFramebuffer();this.setRenderTarget=function(T,k=0,q=0){O=T,C=k,U=q;let W=null,G=!1,_e=!1;if(T){let ye=b.get(T);if(ye.__useDefaultFramebuffer!==void 0){fe.bindFramebuffer(I.FRAMEBUFFER,ye.__webglFramebuffer),z.copy(T.viewport),H.copy(T.scissor),re=T.scissorTest,fe.viewport(z),fe.scissor(H),fe.setScissorTest(re),V=-1;return}else if(ye.__webglFramebuffer===void 0)N.setupRenderTarget(T);else if(ye.__hasExternalTextures)N.rebindTextures(T,b.get(T.texture).__webglTexture,b.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let $e=T.depthTexture;if(ye.__boundDepthTexture!==$e){if($e!==null&&b.has($e)&&(T.width!==$e.image.width||T.height!==$e.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");N.setupDepthRenderbuffer(T)}}let Pe=T.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(_e=!0);let Ue=b.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ue[k])?W=Ue[k][q]:W=Ue[k],G=!0):T.samples>0&&N.useMultisampledRTT(T)===!1?W=b.get(T).__webglMultisampledFramebuffer:Array.isArray(Ue)?W=Ue[q]:W=Ue,z.copy(T.viewport),H.copy(T.scissor),re=T.scissorTest}else z.copy(J).multiplyScalar(We).floor(),H.copy(he).multiplyScalar(We).floor(),re=ue;if(q!==0&&(W=cg),fe.bindFramebuffer(I.FRAMEBUFFER,W)&&fe.drawBuffers(T,W),fe.viewport(z),fe.scissor(H),fe.setScissorTest(re),G){let ye=b.get(T.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+k,ye.__webglTexture,q)}else if(_e){let ye=k;for(let Pe=0;Pe<T.textures.length;Pe++){let Ue=b.get(T.textures[Pe]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Pe,Ue.__webglTexture,q,ye)}}else if(T!==null&&q!==0){let ye=b.get(T.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ye.__webglTexture,q)}V=-1},this.readRenderTargetPixels=function(T,k,q,W,G,_e,Te,ye=0){if(!(T&&T.isWebGLRenderTarget)){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=b.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Te!==void 0&&(Pe=Pe[Te]),Pe){fe.bindFramebuffer(I.FRAMEBUFFER,Pe);try{let Ue=T.textures[ye],$e=Ue.format,st=Ue.type;if(T.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+ye),!He.textureFormatReadable($e)){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!He.textureTypeReadable(st)){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=T.width-W&&q>=0&&q<=T.height-G&&I.readPixels(k,q,W,G,pe.convert($e),pe.convert(st),_e)}finally{let Ue=O!==null?b.get(O).__webglFramebuffer:null;fe.bindFramebuffer(I.FRAMEBUFFER,Ue)}}},this.readRenderTargetPixelsAsync=async function(T,k,q,W,G,_e,Te,ye=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=b.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Te!==void 0&&(Pe=Pe[Te]),Pe)if(k>=0&&k<=T.width-W&&q>=0&&q<=T.height-G){fe.bindFramebuffer(I.FRAMEBUFFER,Pe);let Ue=T.textures[ye],$e=Ue.format,st=Ue.type;if(T.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+ye),!He.textureFormatReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!He.textureTypeReadable(st))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Oe=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Oe),I.bufferData(I.PIXEL_PACK_BUFFER,_e.byteLength,I.STREAM_READ),I.readPixels(k,q,W,G,pe.convert($e),pe.convert(st),0);let Et=O!==null?b.get(O).__webglFramebuffer:null;fe.bindFramebuffer(I.FRAMEBUFFER,Et);let Yt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await im(I,Yt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Oe),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,_e),I.deleteBuffer(Oe),I.deleteSync(Yt),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,k=null,q=0){let W=Math.pow(2,-q),G=Math.floor(T.image.width*W),_e=Math.floor(T.image.height*W),Te=k!==null?k.x:0,ye=k!==null?k.y:0;N.setTexture2D(T,0),I.copyTexSubImage2D(I.TEXTURE_2D,q,0,0,Te,ye,G,_e),fe.unbindTexture()};let hg=I.createFramebuffer(),ug=I.createFramebuffer();this.copyTextureToTexture=function(T,k,q=null,W=null,G=0,_e=0){let Te,ye,Pe,Ue,$e,st,Oe,Et,Yt,Ht=T.isCompressedTexture?T.mipmaps[_e]:T.image;if(q!==null)Te=q.max.x-q.min.x,ye=q.max.y-q.min.y,Pe=q.isBox3?q.max.z-q.min.z:1,Ue=q.min.x,$e=q.min.y,st=q.isBox3?q.min.z:0;else{let _n=Math.pow(2,-G);Te=Math.floor(Ht.width*_n),ye=Math.floor(Ht.height*_n),T.isDataArrayTexture?Pe=Ht.depth:T.isData3DTexture?Pe=Math.floor(Ht.depth*_n):Pe=1,Ue=0,$e=0,st=0}W!==null?(Oe=W.x,Et=W.y,Yt=W.z):(Oe=0,Et=0,Yt=0);let At=pe.convert(k.format),Sn=pe.convert(k.type),De;k.isData3DTexture?(N.setTexture3D(k,0),De=I.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(N.setTexture2DArray(k,0),De=I.TEXTURE_2D_ARRAY):(N.setTexture2D(k,0),De=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,k.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,k.unpackAlignment);let Bn=I.getParameter(I.UNPACK_ROW_LENGTH),pt=I.getParameter(I.UNPACK_IMAGE_HEIGHT),li=I.getParameter(I.UNPACK_SKIP_PIXELS),Mi=I.getParameter(I.UNPACK_SKIP_ROWS),Us=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Ht.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Ht.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ue),I.pixelStorei(I.UNPACK_SKIP_ROWS,$e),I.pixelStorei(I.UNPACK_SKIP_IMAGES,st);let gr=T.isDataArrayTexture||T.isData3DTexture,Ct=k.isDataArrayTexture||k.isData3DTexture;if(T.isDepthTexture){let _n=b.get(T),hs=b.get(k),dn=b.get(_n.__renderTarget),us=b.get(hs.__renderTarget);fe.bindFramebuffer(I.READ_FRAMEBUFFER,dn.__webglFramebuffer),fe.bindFramebuffer(I.DRAW_FRAMEBUFFER,us.__webglFramebuffer);for(let xr=0;xr<Pe;xr++)gr&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,b.get(T).__webglTexture,G,st+xr),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,b.get(k).__webglTexture,_e,Yt+xr)),I.blitFramebuffer(Ue,$e,Te,ye,Oe,Et,Te,ye,I.DEPTH_BUFFER_BIT,I.NEAREST);fe.bindFramebuffer(I.READ_FRAMEBUFFER,null),fe.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(G!==0||T.isRenderTargetTexture||b.has(T)){let _n=b.get(T),hs=b.get(k);fe.bindFramebuffer(I.READ_FRAMEBUFFER,hg),fe.bindFramebuffer(I.DRAW_FRAMEBUFFER,ug);for(let dn=0;dn<Pe;dn++)gr?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,_n.__webglTexture,G,st+dn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,_n.__webglTexture,G),Ct?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,hs.__webglTexture,_e,Yt+dn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,hs.__webglTexture,_e),G!==0?I.blitFramebuffer(Ue,$e,Te,ye,Oe,Et,Te,ye,I.COLOR_BUFFER_BIT,I.NEAREST):Ct?I.copyTexSubImage3D(De,_e,Oe,Et,Yt+dn,Ue,$e,Te,ye):I.copyTexSubImage2D(De,_e,Oe,Et,Ue,$e,Te,ye);fe.bindFramebuffer(I.READ_FRAMEBUFFER,null),fe.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Ct?T.isDataTexture||T.isData3DTexture?I.texSubImage3D(De,_e,Oe,Et,Yt,Te,ye,Pe,At,Sn,Ht.data):k.isCompressedArrayTexture?I.compressedTexSubImage3D(De,_e,Oe,Et,Yt,Te,ye,Pe,At,Ht.data):I.texSubImage3D(De,_e,Oe,Et,Yt,Te,ye,Pe,At,Sn,Ht):T.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,_e,Oe,Et,Te,ye,At,Sn,Ht.data):T.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,_e,Oe,Et,Ht.width,Ht.height,At,Ht.data):I.texSubImage2D(I.TEXTURE_2D,_e,Oe,Et,Te,ye,At,Sn,Ht);I.pixelStorei(I.UNPACK_ROW_LENGTH,Bn),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,pt),I.pixelStorei(I.UNPACK_SKIP_PIXELS,li),I.pixelStorei(I.UNPACK_SKIP_ROWS,Mi),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Us),_e===0&&k.generateMipmaps&&I.generateMipmap(De),fe.unbindTexture()},this.initRenderTarget=function(T){b.get(T).__webglFramebuffer===void 0&&N.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?N.setTextureCube(T,0):T.isData3DTexture?N.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?N.setTexture2DArray(T,0):N.setTexture2D(T,0),fe.unbindTexture()},this.resetState=function(){C=0,U=0,O=null,fe.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}}});function vf(i,e){if(e===Ku)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===ta||e===Po){let t=i.getIndex();if(t===null){let a=[],o=i.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===ta)for(let a=1;a<=n;a++)s.push(t.getX(0)),s.push(t.getX(a)),s.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(s.push(t.getX(a)),s.push(t.getX(a+1)),s.push(t.getX(a+2))):(s.push(t.getX(a+2)),s.push(t.getX(a+1)),s.push(t.getX(a)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var zm=yn(()=>{Zn()});function Hm(i){let e=new Map,t=new Map,n=i.clone();return Vm(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Vm(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Vm(i.children[n],e.children[n],t)}var Gm=yn(()=>{});function A1(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function jt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}function I1(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new ut({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:pi})),i.DefaultMaterial}function or(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ki(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function P1(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;a.push(f)}if(s){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;o.push(f)}if(r){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],f=c[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function L1(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function D1(i){let e,t=i.extensions&&i.extensions[at.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Sf(t.attributes):e=i.indices+":"+Sf(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Sf(i.targets[n]);return e}function Sf(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Yf(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function N1(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}function F1(i,e,t){let n=e.attributes,s=new Wn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new P(l[0],l[1],l[2]),new P(c[0],c[1],c[2])),o.normalized){let u=Yf(aa[o.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new P,l=new P;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){let x=Yf(aa[f.componentType]);l.multiplyScalar(x)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new Dn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function Ym(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(let a in n){let o=qf[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return ct.workingColorSpace!==vn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ct.workingColorSpace}" not supported.`),ki(i,e),F1(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?P1(i,e.targets,t):i})}var ah,at,wf,Tf,Ef,Af,Rf,Cf,If,Pf,Lf,Df,Nf,Uf,Ff,Of,kf,Bf,oh,zf,Km,Uo,Wm,Hf,Vf,Gf,Wf,lh,R1,Xf,si,aa,Xm,qm,Mf,qf,Cs,C1,bf,U1,Kf,Zm=yn(()=>{Zn();zm();Gm();ah=class extends Li{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Af(t)}),this.register(function(t){return new Rf(t)}),this.register(function(t){return new Of(t)}),this.register(function(t){return new kf(t)}),this.register(function(t){return new Bf(t)}),this.register(function(t){return new If(t)}),this.register(function(t){return new Pf(t)}),this.register(function(t){return new Lf(t)}),this.register(function(t){return new Df(t)}),this.register(function(t){return new Ef(t)}),this.register(function(t){return new Nf(t)}),this.register(function(t){return new Cf(t)}),this.register(function(t){return new Ff(t)}),this.register(function(t){return new Uf(t)}),this.register(function(t){return new wf(t)}),this.register(function(t){return new oh(t,at.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new oh(t,at.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new zf(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=ns.extractUrlBase(e);a=ns.resolveURL(c,this.path)}else a=ns.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new jr(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Km){try{a[at.KHR_BINARY_GLTF]=new Hf(e)}catch(h){s&&s(h);return}r=JSON.parse(a[at.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Kf(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case at.KHR_MATERIALS_UNLIT:a[h]=new Tf;break;case at.KHR_DRACO_MESH_COMPRESSION:a[h]=new Vf(r,this.dracoLoader);break;case at.KHR_TEXTURE_TRANSFORM:a[h]=new Gf;break;case at.KHR_MESH_QUANTIZATION:a[h]=new Wf;break;default:f.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};at={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},wf=class{constructor(e){this.parser=e,this.name=at.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new Le(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],vn);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Di(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new ii(u),c.distance=h;break;case"spot":c=new Mo(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),ki(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},Tf=class{constructor(){this.name=at.KHR_MATERIALS_UNLIT}getMaterialType(){return cn}extendParams(e,t,n){let s=[];e.color=new Le(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],vn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,gt))}return Promise.all(s)}},Ef=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Af=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Un:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ne(r,r)}return Promise.all(s)}},Rf=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_DISPERSION}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Un:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Cf=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Un:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},If=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_SHEEN}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Un:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Le(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],vn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,gt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},Pf=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Un:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},Lf=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_VOLUME}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Un:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Le().setRGB(r[0],r[1],r[2],vn),Promise.all(s)}},Df=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_IOR}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Un:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5),Promise.resolve()}},Nf=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_SPECULAR}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Un:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Le().setRGB(r[0],r[1],r[2],vn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,gt)),Promise.all(s)}},Uf=class{constructor(e){this.parser=e,this.name=at.EXT_MATERIALS_BUMP}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Un:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},Ff=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Un:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},Of=class{constructor(e){this.parser=e,this.name=at.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},kf=class{constructor(e){this.parser=e,this.name=at.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},Bf=class{constructor(e){this.parser=e,this.name=at.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},oh=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=s.byteOffset||0,c=s.byteLength||0,u=s.count,h=s.byteStride,f=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,f,s.mode,s.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(d),u,h,f,s.mode,s.filter),d})})}else return null}},zf=class{constructor(e){this.name=at.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==si.TRIANGLES&&c.mode!==si.TRIANGLE_STRIP&&c.mode!==si.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(u=>(l[c]=u,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],f=c[0].count,d=[];for(let p of h){let x=new Ze,g=new P,m=new Vn,_=new P(1,1,1),v=new Qi(p.geometry,p.material,f);for(let M=0;M<f;M++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,M),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,M),l.SCALE&&_.fromBufferAttribute(l.SCALE,M),v.setMatrixAt(M,x.compose(g,m,_));for(let M in l)if(M==="_COLOR_0"){let E=l[M];v.instanceColor=new vs(E.array,E.itemSize,E.normalized)}else M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"&&p.geometry.setAttribute(M,l[M]);Dt.prototype.copy.call(v,p),this.parser.assignFinalMaterial(v),d.push(v)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},Km="glTF",Uo=12,Wm={JSON:1313821514,BIN:5130562},Hf=class{constructor(e){this.name=at.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Uo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Km)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Uo,r=new DataView(e,Uo),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===Wm.JSON){let c=new Uint8Array(e,Uo+a,o);this.content=n.decode(c)}else if(l===Wm.BIN){let c=Uo+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Vf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=at.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let u in a){let h=qf[u]||u.toLowerCase();o[h]=a[u]}for(let u in e.attributes){let h=qf[u]||u.toLowerCase();if(a[u]!==void 0){let f=n.accessors[e.attributes[u]],d=aa[f.componentType];c[h]=d.name,l[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){s.decodeDracoFile(u,function(d){for(let p in d.attributes){let x=d.attributes[p],g=l[p];g!==void 0&&(x.normalized=g)}h(d)},o,c,vn,f)})})}},Gf=class{constructor(){this.name=at.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Wf=class{constructor(){this.name=at.KHR_MESH_QUANTIZATION}},lh=class extends Ri{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,u=s-t,h=(n-t)/u,f=h*h,d=f*h,p=e*c,x=p-c,g=-2*d+3*f,m=d-f,_=1-g,v=m-f+h;for(let M=0;M!==o;M++){let E=a[x+M+o],S=a[x+M+l]*u,A=a[p+M+o],y=a[p+M]*u;r[M]=_*E+v*S+g*A+m*y}return r}},R1=new Vn,Xf=class extends lh{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return R1.fromArray(r).normalize().toArray(r),r}},si={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},aa={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Xm={9728:Kt,9729:Zt,9984:uc,9985:$r,9986:tr,9987:xi},qm={33071:Qn,33648:Dr,10497:ti},Mf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},qf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Cs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},C1={CUBICSPLINE:void 0,LINEAR:Xs,STEP:Ws},bf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};U1=new Ze,Kf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new A1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?this.textureLoader=new mi(this.options.manager):this.textureLoader=new bo(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new jr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return or(r,o,s),ki(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,u]of a.children.entries())r(u,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[at.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(ns.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=Mf[s.type],o=aa[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new Gt(c,a,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=Mf[s.type],c=aa[s.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,x,g;if(d&&d!==h){let m=Math.floor(f/d),_="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,v=t.cache.get(_);v||(x=new c(o,m*d,s.count*d/u),v=new Br(x,d/u),t.cache.add(_,v)),g=new zr(v,l,f%d/u,p)}else o===null?x=new c(s.count*l):x=new c(o,f,s.count*l),g=new Gt(x,l,p);if(s.sparse!==void 0){let m=Mf.SCALAR,_=aa[s.sparse.indices.componentType],v=s.sparse.indices.byteOffset||0,M=s.sparse.values.byteOffset||0,E=new _(a[1],v,s.sparse.count*m),S=new c(a[2],M,s.sparse.count*l);o!==null&&(g=new Gt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let A=0,y=E.length;A<y;A++){let w=E[A];if(g.setX(w,S[A*l]),l>=2&&g.setY(w,S[A*l+1]),l>=3&&g.setZ(w,S[A*l+2]),l>=4&&g.setW(w,S[A*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let f=(r.samplers||{})[a.sampler]||{};return u.magFilter=Xm[f.magFilter]||Zt,u.minFilter=Xm[f.minFilter]||xi,u.wrapS=qm[f.wrapS]||ti,u.wrapT=qm[f.wrapT]||ti,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Kt&&u.minFilter!==Zt,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let a=s.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(h){c=!0;let f=new Blob([h],{type:a.mimeType});return l=o.createObjectURL(f),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(l).then(function(h){return new Promise(function(f,d){let p=f;t.isImageBitmapLoader===!0&&(p=function(x){let g=new ln(x);g.needsUpdate=!0,f(g)}),t.load(ns.resolveURL(h,r.path),p,void 0,d)})}).then(function(h){return c===!0&&o.revokeObjectURL(l),ki(h,a),h.userData.mimeType=a.mimeType||N1(a.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[at.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[at.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[at.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Wr,Pn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Ms,Pn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return ut}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},c=[];if(l[at.KHR_MATERIALS_UNLIT]){let h=s[at.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),c.push(h.extendParams(o,r,t))}else{let h=r.pbrMetallicRoughness||{};if(o.color=new Le(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],vn),o.opacity=f[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",h.baseColorTexture,gt)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=en);let u=r.alphaMode||bf.OPAQUE;if(u===bf.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===bf.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==cn&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new ne(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;o.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&a!==cn&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==cn){let h=r.emissiveFactor;o.emissive=new Le().setRGB(h[0],h[1],h[2],vn)}return r.emissiveTexture!==void 0&&a!==cn&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,gt)),Promise.all(c).then(function(){let h=new a(o);return r.name&&(h.name=r.name),ki(h,r),t.associations.set(h,{materials:e}),r.extensions&&or(s,h,r),h})}createUniqueName(e){let t=It.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[at.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Ym(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],u=D1(c),h=s[u];if(h)a.push(h.promise);else{let f;c.extensions&&c.extensions[at.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=Ym(new _t,c,t),s[u]={primitive:c,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let u=a[l].material===void 0?I1(this.cache):this.getDependency("material",a[l].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let d=0,p=u.length;d<p;d++){let x=u[d],g=a[d],m,_=c[d];if(g.mode===si.TRIANGLES||g.mode===si.TRIANGLE_STRIP||g.mode===si.TRIANGLE_FAN||g.mode===void 0)m=r.isSkinnedMesh===!0?new Ka(x,_):new Xe(x,_),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),g.mode===si.TRIANGLE_STRIP?m.geometry=vf(m.geometry,Po):g.mode===si.TRIANGLE_FAN&&(m.geometry=vf(m.geometry,ta));else if(g.mode===si.LINES)m=new Zs(x,_);else if(g.mode===si.LINE_STRIP)m=new Ks(x,_);else if(g.mode===si.LINE_LOOP)m=new ja(x,_);else if(g.mode===si.POINTS)m=new Ja(x,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&L1(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),ki(m,r),g.extensions&&or(s,m,g),t.assignFinalMaterial(m),h.push(m)}for(let d=0,p=h.length;d<p;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return r.extensions&&or(s,h[0],r),h[0];let f=new tt;r.extensions&&or(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,p=h.length;d<p;d++)f.add(h[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Vt(Ju.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new ws(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ki(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],l=[];for(let c=0,u=a.length;c<u;c++){let h=a[c];if(h){o.push(h);let f=new Ze;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Za(o,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],u=[];for(let h=0,f=s.channels.length;h<f;h++){let d=s.channels[h],p=s.samplers[d.sampler],x=d.target,g=x.node,m=s.parameters!==void 0?s.parameters[p.input]:p.input,_=s.parameters!==void 0?s.parameters[p.output]:p.output;x.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",_)),c.push(p),u.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let f=h[0],d=h[1],p=h[2],x=h[3],g=h[4],m=[];for(let v=0,M=f.length;v<M;v++){let E=f[v],S=d[v],A=p[v],y=x[v],w=g[v];if(E===void 0)continue;E.updateMatrix&&E.updateMatrix();let L=n._createAnimationTracks(E,S,A,y,w);if(L)for(let C=0;C<L.length;C++)m.push(L[C])}let _=new _o(r,void 0,m);return ki(_,s),_})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,u=o.length;c<u;c++)a.push(n.getDependency("node",o[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let u=c[0],h=c[1],f=c[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,U1)});for(let d=0,p=h.length;d<p;d++)u.add(h[d]);if(u.userData.pivot!==void 0&&h.length>0){let d=u.userData.pivot,p=h[0];u.pivot=new P().fromArray(d),u.position.x-=d[0],u.position.y-=d[1],u.position.z-=d[2],p.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let u;if(r.isBone===!0?u=new Hr:c.length>1?u=new tt:c.length===1?u=c[0]:u=new Dt,u!==c[0])for(let h=0,f=c.length;h<f;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=a),ki(u,r),r.extensions&&or(n,u,r),r.matrix!==void 0){let h=new Ze;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new tt;n.name&&(r.name=s.createUniqueName(n.name)),ki(r,n),n.extensions&&or(t,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let u=0,h=l.length;u<h;u++){let f=l[u];f.parent!==null?r.add(Hm(f)):r.add(f)}let c=u=>{let h=new Map;for(let[f,d]of s.associations)(f instanceof Pn||f instanceof ln)&&h.set(f,d);return u.traverse(f=>{let d=s.associations.get(f);d!=null&&h.set(f,d)}),h};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,l=[];Cs[r.path]===Cs.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(o);let c;switch(Cs[r.path]){case Cs.weights:c=Ci;break;case Cs.rotation:c=Ii;break;case Cs.translation:case Cs.scale:c=Pi;break;default:n.itemSize===1?c=Ci:c=Pi;break}let u=s.interpolation!==void 0?C1[s.interpolation]:Xs,h=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){let p=new c(l[f]+"."+Cs[r.path],t.array,h,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(p),a.push(p)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Yf(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Ii?Xf:lh;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}});async function $m(i=()=>{}){let e=new ah,t=0;return await Promise.all(jm.map(async n=>{try{let s=await e.loadAsync("assets/"+n+".glb?v="+O1);for(let r of s.scene.children)r.traverse(a=>{a.isMesh&&(a.castShadow=!0,a.receiveShadow=!0,a.material?.map&&(a.material.map.anisotropy=4),a.material?.normalMap&&(a.material.normalMap.anisotropy=4))}),Fo.set(r.name,r)}catch(s){jf.push(n),console.error("GLB unavailable:",n,s)}finally{i(++t,jm.length)}})),{loaded:[...Fo.keys()],errors:[...jf]}}function ch(){return{loaded:[...Fo.keys()],errors:[...jf]}}function Qm(i,e,t=!1){let n=i.uuid+":"+e;if(!t&&Zf.has(n))return Zf.get(n);let s=i.clone();return s.color.setHex(e),t||Zf.set(n,s),s}function Rt(i,e=null,t=0,n=0,s=0,r=1,a=0,o={}){let l=Fo.get(i);if(!l)return null;let c=l.clone(!0);return c.name=i,c.userData.assetName=i,c.position.set(t,n,s),c.scale.setScalar(r),c.rotation.y=a,c.traverse(u=>{if(u.isMesh){let h=f=>{let d=Object.entries(o).find(([p])=>f.name.startsWith(p));return d?Qm(f,d[1]):f};u.material=Array.isArray(u.material)?u.material.map(h):h(u.material),u.castShadow=!0,u.receiveShadow=!0}}),e&&e.add(c),c}function e0(i,e,t,n){let s=Rt("Civilian",i,0,0,0,1,0,{"Clothing tint":e.shirt||4678507,"Trouser tint":e.pants||4015944,"Skin tint":e.skin||11827025});if(!s)return null;let r=h=>s.getObjectByName(h),a=r("Hip"),o=r("Head");if(!a||!o)return s.removeFromParent(),null;let l=[0,1].map(h=>({shoulder:r("Shoulder"+h),elbow:r("Elbow"+h)})),c=[0,1].map(h=>({thigh:r("Thigh"+h),knee:r("Knee"+h)}));if(l.some(h=>!h.shoulder||!h.elbow)||c.some(h=>!h.thigh||!h.knee))return s.removeFromParent(),null;for(let[h,f]of[["LongHair",e.hairLong],["Beard",e.beard],["Bag",e.bag]]){let d=r(h);d&&(d.visible=!!f)}let u=null;return s.traverse(h=>{if(h.isMesh){let f=d=>d.name.startsWith("Shoe tint")?(u||=Qm(d,e.shoe??Jm[k1++%Jm.length],!0),u):d;h.material=Array.isArray(h.material)?h.material.map(f):f(h.material)}}),s.scale.set(n*(e.build||1),n,n),{g:s,hip:a,head:o,arms:l,legs:c,shoeMat:u||new ut({color:3290162}),eyes:[r("EyeL"),r("EyeR")].filter(Boolean),mouth:r("Mouth"),phase:t,walk:0,opts:e,blender:!0}}function Oo(i,e,t){let n=Rt(i,e,0,0,0,1,0,{CarPaintTint:t});if(!n)return null;let s=[];return n.traverse(r=>{!r.isMesh&&r.name.startsWith("Wheel_")&&s.push(r)}),n.userData.wheels=s,n}function hh(i,e){for(let t of i.userData.wheels||[])t.rotation.x+=e/.33}var O1,jm,Fo,Zf,jf,lr,Jm,k1,oa=yn(()=>{Zn();Zm();O1="blender-20261222-v2",jm=["architecture","storefronts","road-cars","road-transit","rail","people-wildlife","street-props","sneaker","interior-props"],Fo=new Map,Zf=new Map,jf=[];lr=i=>Fo.has(i);Jm=[1976387,11024947,9788220,4928624,4868646,4732205,3227730,9402982,14273974,12619122],k1=0});function z1(i){if(!i.geometry||(i.geometry.boundingBox||i.geometry.computeBoundingBox(),!i.geometry.boundingBox))return null;let e=i.geometry.boundingBox.clone().applyMatrix4(i.matrixWorld);return[e.min.x,e.min.y,e.min.z,e.max.x,e.max.y,e.max.z]}function n0(i){return i&&i.every(Number.isFinite)&&i[4]>.31&&i[4]-i[1]>.025&&i[3]-i[0]>.012&&i[5]-i[2]>.012}function i0(i){let e=new Set([i.player.g,i.rail.g,...i.npcs.map(n=>n.g),...i.traffic.map(n=>n.g),...i.vehicles.map(n=>n.g),...i.birds.map(n=>n.g)]);function t(n){let s=new Jf,r=new Set;n.updateWorldMatrix(!0,!0);function a(o){if(!(e.has(o)||o.userData.noCollider)){if(o.isMesh&&!o.material?.isMeshBasicMaterial&&!o.material?.transparent&&o.geometry){let l=o,c=null;for(let u=0;u<5&&l&&!(/RainTree|OrganicTree|StreetLamp|CastLamp/.test(l.name||"")&&(c=l,/RainTree|StreetLamp/.test(l.name)));u++,l=l.parent);if(c){let u=new P;c.getWorldPosition(u);let h=/Lamp/.test(c.name)?.16:.24,f=u.x.toFixed(2)+","+u.z.toFixed(2);r.has(f)||(r.add(f),s.add([u.x-h,0,u.z-h,u.x+h,2.4,u.z+h]))}else{let u=z1(o);n0(u)&&s.add(u)}}for(let l of o.children)a(l)}}return a(n),s}return i.collision={exterior:t(i.city),rooms:new Map(i.stores.map(n=>[n.id,t(n.room.group)]))},i.collision}function cr(i,e=i.indoor?.id||null){return e?i.collision.rooms.get(e):i.collision.exterior}function V1(i,e,t,n=.2){let s=0,r=1,a=[i.x,i.y,i.z],o=[e.x,e.y,e.z];for(let l=0;l<3;l++){let c=t[l]-n,u=t[l+3]+n,h=o[l]-a[l];if(Math.abs(h)<ss){if(a[l]<c||a[l]>u)return null;continue}let f=(c-a[l])/h,d=(u-a[l])/h;if(f>d&&([f,d]=[d,f]),s=Math.max(s,f),r=Math.min(r,d),s>r)return null}return s>=0&&s<=1?s:null}function G1(i){let e=i.g.position,t=i.g.scale,n=i.g.rotation.y,s=(i.len>=6?1.08:i.len<3?.69:.96)*t.x,r=(i.len||3.85)*.5*t.z,a=Math.abs(Math.cos(n))*s+Math.abs(Math.sin(n))*r,o=Math.abs(Math.sin(n))*s+Math.abs(Math.cos(n))*r;return[e.x-a,e.y,e.z-o,e.x+a,e.y+(i.len>=6?2.95:1.8)*t.y,e.z+o]}function fh(i,e=null){return i.indoor?[]:[...i.traffic,...i.vehicles].filter(t=>t!==e).map(G1)}function uh(i,e,t,n=[],s=.24){let r=t.clone().sub(e),a=r.length();if(a<ss)return{position:e.clone(),distance:0,blocked:!1};let o=1;for(let c of[...W1(i,e,t,s),...n]){let u=V1(e,t,c,s);u!==null&&(o=Math.min(o,u))}let l=Math.max(0,Math.min(a,o*a-(o<1?.045:0)));return{position:e.clone().addScaledVector(r,l/a),distance:l,blocked:o<1}}function la(i,e,t=.2,n=[]){return![...i.query(e.x-t,e.z-t,e.x+t,e.z+t),...n].some(s=>H1(e,s,t))}function ca(i,e,t,n,s=.3,r=!0){if(!e(i,t,n))return!1;let a=cr(i);if(!a)return!0;let o={x:t,y:0,z:n};return![...a.query(t-s,n-s,t+s,n+s),...r?fh(i):[]].some(c=>c[1]<1.25&&c[4]>.4&&t>c[0]-s&&t<c[3]+s&&n>c[2]-s&&n<c[5]+s)}function $f(i,e,t,n=.3,s=!0,r=[]){let a=cr(i),o=0,l=[...a?a.query(e-n,t-n,e+n,t+n):[],...s?fh(i):[]];for(let c of l){if(!(c[1]<1.25&&c[4]>.4))continue;let u=Math.min(e-(c[0]-n),c[3]+n-e),h=Math.min(t-(c[2]-n),c[5]+n-t);u>0&&h>0&&(o+=Math.min(u,h))}for(let c of r){let u=Math.hypot(e-c.x,t-c.z),h=n+(c.r||.28);u<h&&(o+=h-u)}return o}function dh(i,e,t,n){let s=cr(i),r=(a,o)=>ca(i,e,a,o,.36,!1)&&la(s,new P(a,i.indoor?1.58:1.82,o),.245);if(r(t,n))return{x:t,z:n};for(let a=.2;a<=7;a+=.2){let o=Math.max(12,Math.ceil(2*Math.PI*a/.27));for(let l=0;l<o;l++){let c=l*2*Math.PI/o,u=t+X1(c)*a,h=n+q1(c)*a;if(r(u,h))return{x:u,z:h}}}return null}function s0(i,e,t,n,s){if(i.indoor||!s(i,t,n))return!1;let r=cr(i),a=e.heading,o=Math.sin(a),l=Math.cos(a),c=e.g.scale,u=.9*c.x,h=1.82*c.z,f=[...r.query(t-3,n-3,t+3,n+3),...fh(i,e)];for(let d of[-u,0,u])for(let p of[-h,0,h]){let x=t+l*d+o*p,g=n-o*d+l*p;if(!s(i,x,g)||f.some(m=>m[1]<1.5&&m[4]>.3&&x>m[0]-.08&&x<m[3]+.08&&g>m[2]-.08&&g<m[5]+.08))return!1}return!0}function Qf(i,e,t,n,s,r,a,o,l=!1){let c=i.player.g.position,u=cr(i),h=s==="first"&&!r,f=new P(c.x,c.y+(r?1.85:1.58),c.z),d=fh(i,r);if(!la(u,f,.23,d)){let A=f.clone();e:for(let y of[.23,.42,.65,.9,1.2,1.55])for(let w=0;w<12;w++){let L=w*Math.PI/6,C=A.clone().add(new P(Math.sin(L)*y,Math.min(.3,y*.2),Math.cos(L)*y));if(la(u,C,.25,d)){f.copy(C);break e}}}let p=r?7:h?0:i.indoor?3.65:4.7,x=r?1.9:i.indoor?.78:1.12+n*1.55,g=new P(f.x-Math.sin(t)*p,f.y+(h?0:x),f.z-Math.cos(t)*p),m=uh(u,f,g,d,.23);if(!h&&!r&&m.distance<1.6)for(let[A,y]of[[1.2,0],[2.2,0],[1.4,.55],[1.4,-.55],[2.6,.9],[2.6,-.9],[3.2,0]]){let w=t+y,L=new P(f.x-Math.sin(w)*p*.82,f.y+x+A,f.z-Math.cos(w)*p*.82),C=uh(u,f,L,d,.23);if(C.distance>m.distance+.25&&(m=C,g.copy(L)),m.distance>2.4)break}let _=l?m.distance:Math.min(m.distance,o.distance+(m.distance-o.distance)*Math.min(1,a*7)),v=g.clone().sub(f),M=v.length();e.position.copy(M>ss?f.clone().addScaledVector(v,_/M):f);let E=h||_<.42;i.player.g.visible=!E&&!r,E&&!r&&e.position.copy(f);let S=new P(f.x+Math.sin(t)*(E?7:2.9),f.y+(E?-n*3.5:-.24-n*.42),f.z+Math.cos(t)*(E?7:2.9));return e.lookAt(S),o.distance=_,o.blocked=m.blocked,o.clear=la(u,e.position,.19,d),o}var B1,ss,Is,t0,Jf,H1,W1,X1,q1,ed=yn(()=>{Zn();B1=5,ss=1e-5,Is=i=>Math.floor(i/B1),t0=(i,e)=>i+","+e;Jf=class{constructor(){this.boxes=[],this.cells=new Map}add(e){if(!n0(e))return;let t=this.boxes.length;this.boxes.push(e);for(let n=Is(e[0]);n<=Is(e[3]);n++)for(let s=Is(e[2]);s<=Is(e[5]);s++){let r=t0(n,s),a=this.cells.get(r);a||this.cells.set(r,a=[]),a.push(t)}}query(e,t,n,s){let r=new Set;for(let a=Is(e);a<=Is(n);a++)for(let o=Is(t);o<=Is(s);o++)for(let l of this.cells.get(t0(a,o))||[])r.add(l);return[...r].map(a=>this.boxes[a])}};H1=(i,e,t=0)=>i.x>e[0]-t+ss&&i.x<e[3]+t-ss&&i.y>e[1]-t+ss&&i.y<e[4]+t-ss&&i.z>e[2]-t+ss&&i.z<e[5]+t-ss;W1=(i,e,t,n)=>i.query(Math.min(e.x,t.x)-n,Math.min(e.z,t.z)-n,Math.max(e.x,t.x)+n,Math.max(e.z,t.z)+n);X1=Math.cos,q1=Math.sin});function ha(i){return new go({color:0,emissive:16777215,emissiveIntensity:i})}var ph,r0=yn(()=>{Zn();ph=class extends $i{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new mn;e.deleteAttribute("uv");let t=new ut({side:Mn}),n=new ut,s=new ii(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Xe(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Qi(e,n,6),o=new Dt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new Xe(e,ha(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Xe(e,ha(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new Xe(e,ha(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let h=new Xe(e,ha(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);let f=new Xe(e,ha(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let d=new Xe(e,ha(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}}});var td,a0=yn(()=>{td={"naaw-chikenkadi-purple":{a:2.123,t:[.265,.407,.46,.478,.496,.496,.513,.522,.54,.549,.566,.602,.619,.637,.681,.699,.717,.761,.77,.805,.823,.885,.92,.92,.947,.982,.973,.885,.805,.761,.735,.726,.726,.743,.814,.903,.912,.876,.929,.938,.221],b:[.221,.168,.15,.133,.106,.106,.097,.035,.044,.062,.062,.062,.053,.053,.053,.053,.053,.053,.044,.044,.053,.053,.053,.053,.053,.053,.053,.053,.053,.053,.053,.053,.053,.053,.053,.053,.053,.018,.062,.08,.133]},"naaw-kantha-blue":{a:2.37,t:[.229,.373,.415,.441,.458,.466,.483,.492,.517,.534,.551,.576,.619,.653,.686,.72,.737,.771,.805,.822,.881,.907,.949,.966,1,1,.966,.907,.847,.805,.771,.746,.737,.754,.814,.864,.898,.898,.839,.653,.254],b:[.178,.093,.068,.068,.059,.051,.076,.11,.034,.102,.102,.068,.093,.076,.059,.059,.059,.059,.076,.076,.076,.076,.076,.076,.051,.051,.051,.076,.076,.034,.042,.051,.034,.034,.034,.025,.034,.017,0,0,.144]},"naaw-kantha-chocolate-brown":{a:1.984,t:[.22,.407,.455,.472,.488,.504,.512,.528,.545,.569,.593,.61,.65,.675,.691,.724,.748,.78,.797,.829,.854,.894,.911,.943,.967,1,.951,.878,.724,.691,.675,.675,.675,.707,.797,.829,.854,.837,.724,.553,.179],b:[.22,.187,.163,.138,.13,.041,.065,.073,.098,.089,.089,.081,.081,.081,.073,.073,.073,.081,.081,.081,.081,.081,.081,.081,.081,.081,.081,.081,.081,.081,.081,.081,.081,.081,.057,.033,.081,.089,.089,.114,.171]},"naaw-kantha-olive-green":{a:2.257,t:[.232,.384,.438,.455,.482,.491,.5,.509,.527,.536,.571,.589,.607,.643,.679,.714,.732,.777,.795,.83,.857,.866,.938,.929,.964,.991,.938,.848,.768,.732,.696,.679,.688,.714,.804,.875,.893,.893,.857,.625,.161],b:[.214,.071,.08,.08,.062,.045,.027,.018,.018,.009,.009,0,0,0,0,0,0,0,0,0,0,.009,.009,.009,.009,0,0,0,0,0,0,0,0,0,0,0,.009,.018,.027,.054,.107]},"naaw-kantha-tan":{a:1.983,t:[.235,.435,.452,.461,.487,.496,.504,.522,.53,.565,.591,.617,.652,.67,.696,.73,.765,.783,.835,.843,.878,.896,.939,.974,1,.974,.93,.843,.704,.687,.67,.661,.678,.739,.826,.835,.852,.835,.713,.522,.148],b:[.191,.122,.104,.026,.052,.052,.07,.07,.061,.061,.061,.052,.052,.052,.052,.052,.052,.052,.061,.061,.061,.061,.061,.061,.061,.061,.061,.061,.061,.052,.052,.052,.052,.052,.052,.052,.017,.061,.061,.078,.113]},"naaw-neelkanth":{a:2.052,t:[.256,.383,.414,.429,.429,.444,.459,.474,.489,.511,.526,.549,.571,.617,.654,.677,.82,.835,.992,.895,.857,.857,.887,.895,.895,.91,.925,.917,.729,.707,.692,.692,.714,.812,.85,.857,.872,.857,.774,.586,.188],b:[.18,.068,.09,.09,.008,.03,.06,.06,.053,.053,.045,.045,.045,.045,.045,.053,.045,.053,.053,.053,.053,.053,.053,.053,.053,.053,.053,.06,.06,.06,.06,.06,.06,.06,.068,.068,.068,.045,.03,.105,.135]},"naaw-rooh":{a:2.062,t:[.268,.362,.417,.433,.449,.449,.457,.472,.488,.496,.52,.543,.575,.606,.638,.661,.693,.717,.748,.787,.811,.85,.89,.913,.945,.992,.961,.921,.85,.724,.693,.661,.669,.693,.74,.811,.835,.843,.811,.63,.197],b:[.181,.039,.047,.047,.055,.055,.047,.039,.031,.024,.008,.008,.008,0,0,0,0,0,0,0,0,0,.008,.008,.008,.008,.008,.016,.016,.016,.024,.024,.024,.024,.024,.031,.031,.039,.047,.039,.134]},"naaw-zari-denim":{a:2.142,t:[.232,.393,.464,.482,.509,.5,.518,.527,.536,.554,.571,.607,.625,.643,.679,.705,.723,.759,.777,.812,.83,.884,.929,.929,.955,.991,.982,.884,.804,.768,.741,.732,.741,.759,.839,.92,.92,.884,.938,.946,.152],b:[.232,.188,.152,.134,.125,.107,.098,.036,.054,.054,.054,.062,.062,.062,.062,.054,.054,.054,.054,.054,.062,.054,.062,.062,.062,.054,.054,.054,.054,.054,.054,.054,.054,.054,.054,.054,.036,0,.071,.089,.125]},"naaw-zari-mocha-brown":{a:2.188,t:[.279,.405,.459,.486,.495,.495,.514,.523,.541,.559,.577,.613,.622,.658,.676,.712,.739,.766,.793,.811,.847,.901,.928,.928,.946,.982,.991,.91,.802,.766,.748,.739,.739,.757,.811,.91,.928,.892,.973,.955,.126],b:[.243,.18,.153,.135,.117,.099,.09,.036,.045,.063,.054,.045,.045,.036,.036,.036,.027,.027,.027,.036,.036,.036,.036,.036,.036,.036,.036,.036,.036,.036,.036,.036,.036,.045,.045,.045,.027,0,.063,.081,.126]},"naaw-zari-red":{a:2.076,t:[.385,.419,.47,.504,.513,.513,.521,.538,.547,.564,.573,.615,.632,.658,.692,.718,.752,.769,.812,.829,.863,.915,.94,.949,.966,1,.949,.872,.803,.778,.752,.752,.761,.778,.855,.949,.949,.923,.957,.966,.932],b:[.291,.197,.179,.162,.137,.017,.043,.068,.068,.077,.085,.077,.085,.085,.077,.077,.077,.077,.077,.077,.077,.077,.077,.077,.077,.077,.077,.077,.077,.077,.077,.077,.077,.077,.085,.06,.06,.043,.034,.111,.162]}}});function K1(i){if(!id.has(i)){let e=Y1.load("assets/naaw/tex/"+i+".jpg");e.colorSpace=gt,e.anisotropy=8,id.set(i,new ut({map:e,roughness:.68,metalness:0}))}return id.get(i)}function Z1(i){if(nd.has(i))return nd.get(i);let e=td[i],t=e.t.length-1,n=30,s=1,r=1/e.a,a=.37*s,o=Math.min(...e.b),l=[],c=[],u=[],h=m=>m.map((_,v)=>(m[Math.max(0,v-1)]+2*_+m[Math.min(m.length-1,v+1)])/4),f=h(e.t),d=h(e.b);for(let m=0;m<=t;m++){let _=m/t,v=f[m],M=d[m],E=Math.max(.004,(v-M)/2)*r,S=((v+M)/2-o)*r,A=Math.abs(2*_-1),y=Math.pow(Math.max(0,1-Math.pow(A,3.2)),1/3.2),w=1+.1*Math.cos((_-.3)*Math.PI*1.4)-.08*Math.max(0,_-.7),L=a*.5*y*w;for(let C=0;C<=n;C++){let U=C/n*Math.PI*2,O=Math.cos(U),V=Math.sin(U),B=S+E*Math.sign(V)*Math.pow(Math.abs(V),.5),z=(B-(S-E))/(2*E||1),H=L*(1-.38*Math.max(0,z-.4))*Math.sign(O)*Math.pow(Math.abs(O),.42);l.push(H,B,(.5-_)*s);let re=Math.min(v-.035,Math.max(M+.02,B/r+o));c.push(Math.min(.985,Math.max(.015,_)),re)}}for(let m=0;m<t;m++)for(let _=0;_<n;_++){let v=m*(n+1)+_,M=v+n+1;u.push(v,M,v+1,M,M+1,v+1)}let p=new _t;p.setAttribute("position",new Ye(l,3)),p.setAttribute("uv",new Ye(c,2)),p.setIndex(u),p.computeVertexNormals();let x=Math.round(.74*t),g=(f[x]-o)*r-.012;return p.userData.collar={y:g,z:(.5-.74)*s,len:.3*s,w:a*.3},nd.set(i,p),p}function rs(i,e=.3){let t=Z1(i),n=new Xe(t,K1(i));n.scale.setScalar(e),n.castShadow=!0,n.receiveShadow=!0,n.userData.naaw=i;let s=t.userData.collar,r=new Xe(J1,j1);return r.rotation.x=-Math.PI/2,r.position.set(0,s.y,s.z),r.scale.set(s.w,s.len/2,1),r.userData.noCollider=!0,n.add(r),n}function o0(i,e=.34){let t=new tt,n=rs(i,e),s=rs(i,e);return n.position.set(-e*.2,0,e*.06),s.position.set(e*.2,0,-e*.06),s.scale.x*=-1,t.add(n,s),t.userData.naaw=i,t}function ua(i,e){if(i?.legs){for(let[t,n]of i.legs.entries()){let s=n.knee;if(!s)continue;if(s.userData.naawShoe){let a=s.userData.naawShoe,o=rs(e,.27);o.position.copy(a.position),o.scale.x*=Math.sign(a.scale.x),s.remove(a),s.add(o),s.userData.naawShoe=o;continue}s.traverse(a=>{a.isMesh&&a!==s.userData.naawShoe&&(Array.isArray(a.material)?a.material:[a.material]).some(l=>/Shoe tint|EVA sole/i.test(l.name||""))&&(a.visible=!1)});let r=rs(e,.27);r.position.set(0,-.456,.044),t===1&&(r.scale.x*=-1),s.add(r),s.userData.naawShoe=r}i.naawSlug=e}}var sd,nd,id,Y1,j1,J1,ko=yn(()=>{Zn();a0();sd=Object.keys(td),nd=new Map,id=new Map,Y1=new mi;j1=new ut({color:2827553,roughness:.9}),J1=new to(1,28)});function ri(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Bo.copy(e),Bo[n]=0,Bo.normalize();let c=.5*a/(a+o),u=1-Bo.angleTo(i)/l;return Math.sign(Bo[t])===1?u*c:o/(a+o)+c+c*(1-u)}var Bo,mh,l0=yn(()=>{Zn();Bo=new P;mh=class i extends mn{constructor(e=1,t=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new P,c=new P,u=new P(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,p=h.length/6,x=new P,g=.5/a;for(let m=0,_=0;m<h.length;m+=3,_+=2)switch(l.fromArray(h,m),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),h[m+0]=u.x*Math.sign(l.x)+c.x*r,h[m+1]=u.y*Math.sign(l.y)+c.y*r,h[m+2]=u.z*Math.sign(l.z)+c.z*r,f[m+0]=c.x,f[m+1]=c.y,f[m+2]=c.z,Math.floor(m/p)){case 0:x.set(1,0,0),d[_+0]=ri(x,c,"z","y",r,n),d[_+1]=1-ri(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),d[_+0]=1-ri(x,c,"z","y",r,n),d[_+1]=1-ri(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),d[_+0]=1-ri(x,c,"x","z",r,e),d[_+1]=ri(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),d[_+0]=1-ri(x,c,"x","z",r,e),d[_+1]=1-ri(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),d[_+0]=1-ri(x,c,"x","y",r,e),d[_+1]=1-ri(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),d[_+0]=ri(x,c,"x","y",r,e),d[_+1]=1-ri(x,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}}});function Ke(i,e,t,n,s,r,a=1,o=1,l=1,c=!0){let u=new Xe(e,t);return u.position.set(n,s,r),u.scale.set(a,o,l),u.castShadow=c,u.receiveShadow=!0,i.add(u),u}function K(i,e,t,n,s,r,a,o,l=!0){return Ke(i,Q1,e,t,n,s,r,a,o,l)}function Nt(i,e,t,n,s,r,a,o,l=!0){return Ke(i,eb,e,t,n,s,r,a,o,l)}function yt(i,e,t,n,s,r,a,o=!0){return Ke(i,tb,e,t,n,s,r,a,r,o)}function ld(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e;let s=n.getContext("2d");t(s,i,e);let r=new Ei(n);return r.colorSpace=gt,r.anisotropy=4,r}function fa(i,e){let t=ld(256,256,(n,s,r)=>{n.fillStyle=i,n.fillRect(0,0,s,r);for(let a=0;a<13e3;a++){let o=dt(0,s),l=dt(0,r),c=pa()<.5?"0,0,0":"255,255,255";n.fillStyle="rgba("+c+","+dt(.015,.15)+")",n.fillRect(o,l,dt(1,4),dt(1,3))}if(e==="tile"){n.strokeStyle="#665e544b",n.lineWidth=1;for(let a=0;a<=256;a+=32){n.beginPath(),n.moveTo(0,a),n.lineTo(256,a),n.stroke();for(let o=0;o<=256;o+=64){let l=o+(a%64?32:0);n.beginPath(),n.moveTo(l,a),n.lineTo(l,a+32),n.stroke()}}}});return t.wrapS=t.wrapT=ti,t}function sb(i,e,t="#e9b962",n="#22251e"){return ld(640,192,(s,r,a)=>{s.fillStyle=t,s.fillRect(0,0,r,a),s.fillStyle=n,s.textAlign="center",s.textBaseline="middle",s.font="bold 54px system-ui",s.fillText(i,r/2,71,r-20),s.font="bold 25px system-ui",s.fillText(e,r/2,136,r-20)})}function Ft(i,e,t,n,s,r,a,o,l=0,c,u){if(a>=2.5&&o>=.3&&lr("SignBoard")){let d=Rt("SignBoard",i,n-Math.sin(l)*.095,s,r-Math.cos(l)*.095,1,l);d.scale.set(a/6.2,o/.82,.65),d.userData.noCollider=!0}let h=new cn({map:sb(e,t,c,u)}),f=new Xe(new Nn(a,o),h);return f.position.set(n,s,r),f.rotation.y=l,i.add(f),f}function tn(i,e,t,n,s,r,a,o,l,c=1){{let m=t+c*(s/2);o&&rb.some(([_,v])=>Math.abs(_-e)<n/2+6&&Math.abs(v-m)<3.5)&&(o=null,l=null)}let u=a===1?"OfficeFloor":a===2?"ChawlFloor":"ApartmentFloor";if(lr(u)){let m=new tt;m.position.set(e,0,t),m.userData.building=!0,i.add(m);let _=Math.max(2,Math.round(r/3.2)),v=r/_;for(let E=0;E<_;E++)Rt(E===0?"OfficeFloor":u,m,0,E*v,0,1,c<0?Math.PI:0).scale.set(n/16,v/3.2,s/20);let M=Rt("RoofServices",m,0,r,0);if(M&&M.scale.set(n/16,1,s/20),od.push({x:e,z:t,w:n+.36,d:s+.36}),o){let E=t+c*(s/2+.46);Ft(i,o,l,e,2.38,E,Math.min(n-1.15,8.5),.76,c===1?0:Math.PI,"#2d3e3b","#f1dfbd")}return m}let h=me(a===1?11188666:a===2?10916735:13747376),f=me(8356989),d=Ho[a],p=new Xe(new mn(n,r,s),[h,h,f,f,d,d]);p.position.set(e,r/2,t),p.castShadow=!0,p.receiveShadow=!0,i.add(p),od.push({x:e,z:t,w:n+.4,d:s+.4});let x=t+c*(s/2+.05),g=me(a===1?13489619:a===2?10650989:13482143);K(i,g,e,.52,x,n,1.04,.23);for(let m=3.5;m<r-.8;m+=3.15)if(K(i,g,e,m,x+c*.15,n,.15,.4,!1),a!==3)for(let _=-n/2+1.8;_<n/2-.8;_+=3.9)K(i,g,e+_,m-.18,x+c*.4,2.8,.12,.7,!1),K(i,nn,e+_,m+.22,x+c*.67,2.7,.045,.08,!1);for(let m=-n/2+1.3;m<n/2;m+=4.8)K(i,g,e+m,r/2,x+c*.14,.2,r,.35,!1);if(o&&(K(i,me(2637363),e,2.2,x+c*.26,Math.min(n-1,9),1.06,.28),Ft(i,o,l,e,2.2,x+c*.415,Math.min(n-1.15,8.7),.92,c===1?0:Math.PI,a===1?"#c9ded6":"#efd5a1","#22372a"),K(i,ga,e,.95,x+c*.17,1.7,1.9,.1,!1)),a===3){K(i,me(7162168),e,2.7,x+c*.85,n,.16,1.7);for(let m=-n/2+.5;m<n/2;m+=1.4)K(i,me(16767114),e+m,2.71,x+c*.85,.65,.19,1.7,!1)}return a!==1&&(yt(i,me(4215370),e+n/3,r+.6,t,1.05,1.2),K(i,g,e-n/3,r+.45,t,2,.9,2)),p}function gh(i,e,t){Rt("StreetLamp",i,e,0,t)||(yt(i,nn,e,2.8,t,.075,5.6),K(i,nn,e,5.56,t+.54,.12,.12,1.2),K(i,Ut(16772028,{emissive:16768902,emissiveIntensity:.35}),e,5.43,t+1.08,.45,.12,.7,!1))}function xh(i,e,t,n=1){if(!Rt("RainTree",i,e,0,t,n,pa()*Math.PI*2)){yt(i,ib,e,1.2*n,t,.15*n,2.4*n);for(let s=0;s<9;s++)Nt(i,ad(cd),e+dt(-.85,.85)*n,2.65*n+dt(-.15,.9)*n,t+dt(-.85,.85)*n,dt(.52,.91)*n,dt(.53,.94)*n,dt(.53,.91)*n)}}function rd(i,e,t,n=0){let s=Rt("Bench",i,e,.24,t,1,n);if(s)return s;let r=new tt;r.position.set(e,0,t),r.rotation.y=n,i.add(r);let a=me(7824714);K(r,a,0,.53,0,2,.13,.58),K(r,a,0,.95,-.25,2,.44,.12);for(let o of[-.7,.7])K(r,nn,o,.25,0,.13,.5,.5)}function ab(i,e,t){let n=Rt("VendorCart",i,e,.24,t,1,Math.PI);if(n)return Ft(n,"ANITA TAI","CHAI \u2022 VADA PAV",0,2.17,.8,2.57,.42,0,"#633e31","#f1d7a4"),n;let s=new tt;s.position.set(e,0,t),i.add(s),K(s,me(5390387),0,.65,0,2.7,1.3,1.1),K(s,me(10976069),0,1.39,0,3,.12,1.4);for(let r of[-1.25,1.25])for(let a of[-.5,.5])yt(s,nn,r,2,a,.04,1.4);K(s,me(9195584),0,2.65,0,3.2,.13,1.7),Ft(s,"ANITA TAI","CHAI \u2022 VADA PAV",0,2.34,-.84,2.8,.49,Math.PI,"#ead195","#35291d");for(let r=0;r<6;r++)yt(s,me(11451321,.28,.64),-1+r*.4,1.55,.1,.11,.26);return s}function _h(i,e=0,t=2370600){let n=Oo(e===0?"Taxi":e===2?"SUV":"Sedan",i,t);if(n)return n;let s=new tt;i.add(s);let r=me(t,.38,.4),a=me(1448215),o=me(9148562,.4,.7),l=me(16105270,.45,.3),c=Ut(2637640,{roughness:.2,metalness:.5}),u=e===0;Ke(s,ft,r,0,.53,0,1.7,.72,3.6),Ke(s,ft,u?l:r,0,1.14,-.2,1.52,.72,1.88),Ke(s,ft,c,0,1.22,.73,1.34,.42,.055),Ke(s,ft,c,0,1.22,-1.13,1.33,.42,.055);for(let h of[-.768,.768])Ke(s,ft,c,h,1.2,-.22,.04,.4,1.55),K(s,u?l:r,h,1.22,-.22,.05,.43,.06,!1),K(s,nn,h,.68,.48,.05,.06,.2,!1);u&&(K(s,l,0,1.58,-.2,.57,.13,.3),Ft(s,"TAXI","",0,1.59,-.35,.57,.13,Math.PI,"#ffda58","#151c16"));for(let h of[-.83,.83])for(let f of[-1.17,1.17]){let d=yt(s,a,h,.33,f,.33,.22);d.rotation.z=Math.PI/2;let p=yt(s,o,h+(h>0?.13:-.13),.33,f,.14,.02,!1);p.rotation.z=Math.PI/2}for(let h of[-.55,.55])K(s,Vo,h,.61,1.82,.32,.2,.035,!1),K(s,me(11613222),h,.63,-1.82,.25,.17,.035,!1);return K(s,nn,0,.27,1.83,1.55,.13,.08,!1),K(s,nn,0,.27,-1.83,1.55,.13,.08,!1),s}function da(i,e={}){let t=e0(i,e,dt(0,6),e.height||dt(.94,1.09));if(t)return ua(t,e.naaw||sd[$1++%sd.length]),t;let n=new tt;i.add(n);let s=me(e.skin||11827025),r=me(e.hair||2105886),a=me(e.shirt||4678507),o=me(e.pants||4015944),l=me(e.shoe??[1976387,11024947,9788220,4928624,3227730,14273974][Math.floor(pa()*6)]),c=me(15196111),u=me(3157288),h=e.build||1,f=new tt;f.position.y=.92,n.add(f),Nt(f,o,0,0,0,.21*h,.14,.12);let d=new fo([new ne(.11,0),new ne(.169,.055),new ne(.176,.16),new ne(.187,.29),new ne(.221,.42),new ne(.22,.5),new ne(.176,.54),new ne(.082,.57),new ne(.069,.58)],24),p=new Xe(d,a);p.scale.set(h,1,.73),p.position.set(0,.015,0),p.castShadow=!0,f.add(p),yt(f,s,0,.62,0,.071,.13);let x=new tt;x.position.set(0,.785,0),f.add(x),Nt(x,s,0,0,0,.118,.155,.116),Nt(x,s,0,-.068,.032,.093,.08,.1);let g=Ke(x,new Ai(1,14,8,0,Math.PI*2,0,Math.PI*.58),r,0,.045,-.007,.123,.12,.122);g.rotation.y=.4,e.hairLong&&(Nt(x,r,0,-.02,-.075,.13,.18,.069),Nt(x,r,0,-.17,-.086,.1,.17,.062));for(let S of[-.105,.105])Nt(x,s,S,-.01,0,.031,.051,.029);let m=[];for(let S of[-.045,.045])m.push(Nt(x,c,S,.01,.103,.025,.013,.013,!1)),m.push(Nt(x,u,S,.01,.115,.011,.012,.006,!1)),K(x,r,S,.036,.108,.043,.008,.006,!1);Nt(x,s,0,-.021,.12,.023,.033,.032,!1);let _=Nt(x,me(7948344),0,-.067,.105,.041,.009,.011,!1);e.beard&&Nt(x,r,0,-.09,.025,.083,.047,.08,!1);let v=[],M=[];for(let S of[-1,1]){let A=new tt;A.position.set(S*.112*h,-.015,0),f.add(A);let y=Ke(A,zo,o,0,-.21,0,.165,.205,.17),w=new tt;w.position.y=-.41,A.add(w),Ke(w,zo,o,0,-.175,0,.132,.18,.14),Nt(w,l,0,-.377,.07,.084,.07,.145),v.push({thigh:A,knee:w});let L=new tt;L.position.set(S*.214*h,.48,0),f.add(L),L.rotation.z=S*.045,Ke(L,zo,a,0,-.09,0,.115,.105,.12),Ke(L,zo,s,0,-.22,0,.09,.1,.094);let C=new tt;C.position.y=-.28,L.add(C),Ke(C,zo,s,0,-.105,0,.088,.115,.091),Nt(C,s,0,-.235,0,.053,.076,.038),M.push({shoulder:L,elbow:C})}if(e.bag){Ke(f,ft,me(3488043),0,.32,-.16,.26,.38,.17);for(let S of[-1,1])Ke(f,ft,nn,S*.12,.32,.12,.035,.42,.024,!1)}let E=e.height||dt(.94,1.09);return n.scale.setScalar(E),{g:n,hip:f,head:x,legs:v,arms:M,shoeMat:l,eyes:m,mouth:_,phase:dt(0,6),walk:0,opts:e}}function yh(i,e,t,n=!1){let s=Math.min(1,e/2.1);i.walk+=(s-i.walk)*Math.min(1,t*8),i.phase+=t*(3.3+e*2.6);let r=Math.sin(i.phase)*.63*i.walk;for(let a=0;a<2;a++){let o=a?-1:1;i.legs[a].thigh.rotation.x=r*o,i.legs[a].knee.rotation.x=Math.max(0,-r*o)*.73,i.arms[a].shoulder.rotation.x=-r*o*.8+(n&&a===1?-.21+Math.sin(i.phase*.65)*.16:0),i.arms[a].elbow.rotation.x=-.12-(n&&a===1?.35:Math.max(0,r*o)*.3)}i.hip.position.y=.92+Math.abs(Math.sin(i.phase))*i.walk*.035,i.head.rotation.z=n?Math.sin(i.phase*.38)*.044:Math.sin(i.phase*.09)*.009,i.head.rotation.x=n?Math.sin(i.phase*.69)*.033:0,i.hip.rotation.y=r*.1,i.hip.position.x=Math.sin(i.phase)*i.walk*.017,i.mouth&&(i.mouth.scale.y=i.blender?n?1+Math.abs(Math.sin(i.phase*3.7))*1.7:1:n?.009+Math.abs(Math.sin(i.phase*3.7))*.016:.009);for(let a of i.eyes||[]){let o=i.phase%13.9<.33;a.visible=!o}i.arms[1].shoulder.rotation.z=n?.18+Math.sin(i.phase*.54)*.09:.045}function f0(i){let e=new tt;i.add(e);let t=fa("#9e9789","dirt");t.repeat.set(32,24);let n=new Xe(new Nn(190,144),Ut(12104354,{map:t}));n.rotation.x=-Math.PI/2,n.receiveShadow=!0,e.add(n);let s=fa("#575b56");s.repeat.set(30,3);let r=Ut(8816775,{map:s,bumpMap:s,bumpScale:.022,roughness:.79});K(e,r,0,.015,0,172,.04,14.8,!1),K(e,r,0,.02,0,14.8,.05,130,!1);let a=fa("#bbb1a0","tile");a.repeat.set(28,2);let o=Ut(12695720,{map:a,bumpMap:a,bumpScale:.018,roughness:.87});for(let d of[-9,9])K(e,o,0,.125,d,170,.23,3.7,!1),K(e,c0,0,.23,d>0?7.2:-7.2,170,.22,.24,!1);for(let d of[-9,9])K(e,o,d,.125,0,3.7,.23,130,!1),K(e,c0,d>0?7.2:-7.2,.23,0,.24,.22,130,!1);for(let d=-78;d<82;d+=8)Math.abs(d)>10&&K(e,h0,d,.05,0,3.5,.015,.13,!1);for(let d=-57;d<60;d+=8)Math.abs(d)>10&&K(e,h0,0,.05,d,.13,.015,3.5,!1);for(let d of[-8.5,8.5])for(let p=-5.9;p<=6.2;p+=1.3)K(e,Vo,d,.06,p,2.6,.015,.65,!1);for(let d of[-8.5,8.5])for(let p=-5.9;p<=6.2;p+=1.3)K(e,Vo,p,.06,d,.65,.015,2.6,!1);tn(e,-47,-24,17,24,26,1,"SEA VIEW","RESIDENCE",1),tn(e,-67,-24,15,24,16,0,"WESTSIDE","RESIDENCE",1),tn(e,-25,-24,17,24,14,0,"BANDRA MARKET","BAKERY & GROCERIES",1),tn(e,31,-22,18,20,17,0,"SHANTI","APARTMENTS",1),tn(e,52,-24,16,24,25,1,"LOTUS","OFFICE ANNEX",1),tn(e,69,-24,13,24,21,1,"LOTUS OFFICE","ACCOUNTS",1),tn(e,-45,23,20,20,9.5,2,"GANESH CHAWL","COMMUNITY HOUSING",-1),tn(e,-66,23,16,22,12,2,"SHREE SADAN","LOCAL HOMES",-1),tn(e,-25,22,14,19,13,3,"DADAR BAZAAR","FRESH PRODUCE",-1),tn(e,23,23,14,22,8,3,"RAFIQ STORE","GENERAL & PROVISIONS",-1),tn(e,46,26,20,28,27,1,"BKC STUDIO","CREATIVE OFFICE",-1),tn(e,70,25,17,26,16,0,"MUMBAI PLAZA","LOCAL SHOPS",-1),tn(e,-46,-50,19,18,18,0,null,null,1),tn(e,-22,-50,18,19,10,2,null,null,1),tn(e,43,-51,16,18,26,1,null,null,1),tn(e,66,-50,15,20,31,1,null,null,1),tn(e,-47,49,20,17,10,2,null,null,-1),tn(e,-23,49,15,18,13,2,null,null,-1),tn(e,46,51,21,18,21,1,null,null,-1),tn(e,68,51,16,18,16,0,null,null,-1),K(e,me(6649424),18,.16,-39,11,.3,24,!1);for(let d of[-29,-35,-43,-49])xh(e,14,d,1.05),xh(e,23,d,.85);rd(e,19,-31,Math.PI/2),rd(e,19,-45,-Math.PI/2);let l=me(12364424);K(e,l,12,.09,36,6,.18,9);for(let d of[32,40])for(let p of[9.4,14.6])yt(e,nn,p,2,d,.09,3.2);K(e,me(8608838),12,3.7,36,7,.19,10),Ft(e,"MUMBAI LOCAL","SUBURBAN RAILWAY",12,3.3,31,5.8,1,Math.PI,"#f0d5a0","#2d3327");let c=new Xe(new Nn(60,170),Ut(5936795,{roughness:.4,metalness:.17}));c.rotation.x=-Math.PI/2,c.position.set(-112,-.09,0),e.add(c),K(e,nb,-83,.42,0,.7,.84,128,!1);for(let d=-56;d<60;d+=6)K(e,nn,-83,1.02,d,.12,.7,.12,!1);K(e,nn,-83,1.35,0,.1,.1,128,!1);for(let d=-75;d<=76;d+=13)Math.abs(d)>8&&(gh(e,d,-7.7),gh(e,d,7.7),d%2===0?xh(e,d,-10.25,.75):xh(e,d,10.35,.8));for(let d of[-51,-38,-25,23,35,49])gh(e,-7.8,d),gh(e,7.8,d);ab(e,-22,12.55);for(let d of[-70,-15,38,72])rd(e,d,10.4,Math.PI);for(let d of[-64,-31,16,56]){let p=_h(e,1,ad([11514541,5930629,8088912,7092544]));p.position.set(d,.22,5.4),p.rotation.y=Math.PI/2}for(let d=0;d<24;d++){let p=d%3,x=p===0?dt(-77,85):p===1?dt(93,112):dt(-74,88),g=p===0?dt(-97,-81):p===1?dt(-63,61):dt(79,104),m=dt(8,17),_=dt(5,13),v=dt(17,51),M=Rt(d%3===1?"OfficeFloor":"ApartmentFloor",e,x,0,g);M?(M.scale.set(m/16,v/3.2,_/20),M.userData.noCollider=!0,M.traverse(E=>{E.isMesh&&(E.castShadow=!1)})):(K(e,Ho[d%3],x,v/2,g,m,v,_,!1),K(e,lb(),x,v+.4,g,m*.9,.8,_*.9,!1))}for(let d of Jt){let p=new Xe(new Ss(.51,.68,32),new cn({color:d.kind==="home"?16760180:d.kind==="work"?9365414:15853995,side:en,transparent:!0,opacity:.9}));p.rotation.x=-Math.PI/2,p.position.set(d.x,.275,d.z),e.add(p)}let u=[];for(let d=0;d<7;d++){let p=_h(e,d%3===2?1:0,d%3===2?ad([10268585,9259329,3563885]):2567721);u.push({g:p,axis:d===6?"z":"x",dir:d%2===0?1:-1,u:-75+d*23,speed:3.4+d*.38,lane:d%2===0?-3.25:3.25})}let h=ob.map((d,p)=>{let[x,g,m,_,v,M,E,S]=d,A=da(e,{shirt:v,pants:M,skin:E,hairLong:S,beard:p===1||p===10,bag:p%4===3,build:dt(.86,1.15),height:dt(.94,1.06)});return A.g.position.set(m,.24,_),A.g.rotation.y=p%2?Math.PI/2:-Math.PI/2,{...A,id:"npc"+p,name:x,role:g,baseX:m,baseZ:_,route:p<3||[4,5,7,8].includes(p)?0:dt(3,10),pace:dt(.56,1.14),direction:p%2?1:-1,wait:dt(0,4),say:"",sayUntil:0,talkPartner:null,talking:!1,seed:p}}),f=da(i,{shirt:4812389,pants:3226950,skin:11959895,bag:!0,height:1.06,build:1.05});return f.g.position.y=.24,{city:e,traffic:u,npcs:h,player:f,buildingRects:od}}function lb(){return u0||(u0=me(8753036))}function Go(i,e,t){if(Math.abs(e)>82||Math.abs(t)>61)return!1;for(let n of i)if(Math.abs(e-n.x)<n.w/2+.4&&Math.abs(t-n.z)<n.d/2+.4)return!1;return!0}var $1,pa,dt,ad,me,Ut,Q1,ft,eb,tb,zo,ma,ga,nn,nb,c0,h0,Vo,ib,cd,Ho,Jt,od,rb,ob,u0,vh=yn(()=>{Zn();oa();ko();l0();$1=0,pa=(()=>{let i=343290;return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296})(),dt=(i,e)=>i+pa()*(e-i),ad=i=>i[Math.floor(pa()*i.length)],me=(i,e=.86,t=0)=>new ut({color:i,roughness:e,metalness:t}),Ut=(i,e={})=>new ut({color:i,roughness:.86,...e}),Q1=new mn(1,1,1),ft=new mh(1,1,1,2,.12),eb=new Ai(1,20,14),tb=new Xr(1,1,1,10),zo=new eo(.5,1,8,14);ma=Ut(5207935,{metalness:.5,roughness:.23}),ga=Ut(2902352,{metalness:.5,roughness:.32}),nn=me(3357494,.5,.5),nb=me(11905686),c0=me(10065547),h0=me(16765806),Vo=me(15986138),ib=me(5391158),cd=[me(5467965),me(6653258),me(3497278)],Ho=[Ut(12891037),Ut(10399667),Ut(11178363),Ut(11838350)];for(let i=0;i<4;i++){let e=ld(512,512,(t,n,s)=>{let r=["#b9a78e","#8faaa9","#a38c75","#c29c6d"][i];t.fillStyle=r,t.fillRect(0,0,n,s);for(let a=0;a<7e3;a++)t.fillStyle=pa()<.5?"rgba(33,30,25,.055)":"rgba(245,239,221,.07)",t.fillRect(dt(0,n),dt(0,s),dt(1,5),dt(1,6));for(let a=0;a<4;a++){let o=a*128+12;t.fillStyle=i===1?"#c4d1c8":"#bdb0a0",t.fillRect(0,o+89,n,8),t.fillStyle="#8e8170",t.fillRect(0,o+98,n,4);for(let l=0;l<4;l++){let c=l*128+19;t.fillStyle=i===1?"#455c68":"#625c53",t.fillRect(c-5,o-5,100,83);let u=t.createLinearGradient(c,o,c+91,o+72);u.addColorStop(0,"#99aead"),u.addColorStop(.35,"#5b737a"),u.addColorStop(1,"#303f45"),t.fillStyle=u,t.fillRect(c,o,90,73),t.fillStyle="#2d403d",t.fillRect(c+43,o,4,73),t.fillRect(c,o+40,90,3),t.strokeStyle="#8b9a91",t.strokeRect(c,o,90,73),i===2&&(a+l)%3===0&&(t.fillStyle=["#b17b75","#cdb482","#758e8a"][l%3],t.fillRect(c+7,o+52,40,31),t.fillStyle="#c1af98",t.fillRect(c+57,o+60,29,13))}}});e.anisotropy=4,Ho[i].map=e,Ho[i].color.set(16777215),Ho[i].needsUpdate=!0}Jt=[{id:"luxHome",x:-47,z:-11.2,label:"Sea View Residence",sub:"Bandra West \xB7 home",kind:"home",path:"lux",district:"Bandra West"},{id:"midHome",x:31,z:-11.2,label:"Shanti Apartments",sub:"Andheri \xB7 home",kind:"home",path:"mid",district:"Andheri"},{id:"poorHome",x:-45,z:11.2,label:"Ganesh Chawl",sub:"Dharavi \xB7 home",kind:"home",path:"poor",district:"Dharavi"},{id:"luxWork",x:46,z:11.2,label:"BKC Studio",sub:"Brand agency",kind:"work",path:"lux",district:"BKC"},{id:"midWork",x:64,z:-11.2,label:"Lotus Office",sub:"Office & accounts",kind:"work",path:"mid",district:"Lower Parel"},{id:"poorWork",x:22,z:11.2,label:"Rafiq General Store",sub:"Shop & deliveries",kind:"work",path:"poor",district:"Dadar"},{id:"chai",x:-22,z:11.2,label:"Anita Tai\u2019s Chai",sub:"Chai \xB7 vada pav \xB7 thali",kind:"food",district:"Dadar"},{id:"park",x:20,z:-33,label:"Community Park",sub:"Rest and fresh air",kind:"park",district:"Andheri"},{id:"seafront",x:-76,z:3,label:"Sea promenade",sub:"Marine Drive-inspired",kind:"park",district:"Mumbai seafront"},{id:"station",x:12,z:35,label:"Dadar Local Station",sub:"Board a local \xB7 \u20B915",kind:"travel",district:"Dadar"},{id:"andheriStation",x:10.8,z:-36,label:"Andheri Local Station",sub:"Board a local \xB7 \u20B915",kind:"travel",district:"Andheri"}],od=[],rb=[[-25,-10.4],[52,-10.4],[-66,-10.6],[14.5,11.4],[70,-10.5],[70,11.1],[-65,11.4],[-25,11.25]];ob=[["Anita Tai","Tea stall owner",-22,10.2,13083740,6053200,11037513,!0],["Rafiq","General store owner",22,10.1,14800574,5332051,9856323,!1],["Meera","Office manager",46,10.1,10926020,3951964,11827798,!0],["Vikram","Commuter",-5,-10.1,6916220,3555651,11565654,!1],["Kabir","Neighbour",-43,10,9200978,3751749,11565141,!1],["Neha","Designer",32,-10,13418919,5464941,12420958,!0],["Sameer","Flatmate",-39,10,8885334,3557451,10184261,!1],["Pooja","Career mentor",-46,-10,12156541,6644308,12288603,!0],["Aarav","Neighbour",-52,-10,6387601,3291199,10973006,!1],["Sana","Student",16,-10,11324058,6844522,10972496,!0],["Deepak","Taxi driver",-65,10,12232576,4474946,9066555,!1],["Reena","Resident",56,-10,10063023,6447446,10186321,!0],["Ishaan","Shopper",-10,12,7509912,5594191,11895129,!1],["Arjun","Office worker",65,-10,12697005,4215392,12488288,!1],["Farah","Student",9,15,12028765,4872546,12750437,!0]]});var Bi,hd=yn(()=>{Bi=[{name:"Naaw Kantha (Olive Green)",link:"https://wearnaaw.com/product/naaw-kantha-zari-olive-green/",slug:"naaw-kantha-olive-green",source:"https://wearnaaw.com/storage/2026/08/file_00000000b3ac8211bed85a610aa01e2f-4-300x300.png",photos:["assets/naaw/naaw-kantha-olive-green.jpg"],gallery:"assets/naaw/gallery-naaw-kantha-olive-green.json",galleryCount:6,gallerySources:["https://wearnaaw.com/storage/2026/08/file_00000000b3ac8211bed85a610aa01e2f-4.png","https://wearnaaw.com/storage/2026/08/WhatsApp-Image-2026-08-02-at-1.19.53-PM-2.jpeg","https://wearnaaw.com/storage/2026/08/IMG-20260818-WA0036.jpg","https://wearnaaw.com/storage/2026/08/WhatsApp-Image-2026-08-02-at-1.19.54-PM-2.jpeg","https://wearnaaw.com/storage/2026/08/WhatsApp-Image-2026-08-02-at-1.19.53-PM-1.jpeg","https://wearnaaw.com/storage/2026/08/WhatsApp-Image-2026-08-02-at-1.19.53-PM.jpeg"]},{name:"NAAW ROOH",link:"https://wearnaaw.com/product/naaw-rooh/",slug:"naaw-rooh",source:"https://wearnaaw.com/storage/2026/07/file_00000000247c8211a5162e31ccfca8df-1-300x300.png",photos:["assets/naaw/naaw-rooh.jpg"],gallery:"assets/naaw/gallery-naaw-rooh.json",galleryCount:5,gallerySources:["https://wearnaaw.com/storage/2026/07/file_00000000247c8211a5162e31ccfca8df-1.png","https://wearnaaw.com/storage/2026/07/42.png","https://wearnaaw.com/storage/2026/07/41.png","https://wearnaaw.com/storage/2026/07/40.png","https://wearnaaw.com/storage/2026/07/WhatsApp-Image-2026-06-13-at-1.56.54-PM-Copy.jpeg"]},{name:"NAAW NEELKANTH",link:"https://wearnaaw.com/product/naaw-neelkanth/",slug:"naaw-neelkanth",source:"https://wearnaaw.com/storage/2026/07/neelkant-300x300.png",photos:["assets/naaw/naaw-neelkanth.jpg"],gallery:"assets/naaw/gallery-naaw-neelkanth.json",galleryCount:6,gallerySources:["https://wearnaaw.com/storage/2026/07/neelkant.png","https://wearnaaw.com/storage/2026/06/IMG_6830.png","https://wearnaaw.com/storage/2026/06/IMG_6833.png","https://wearnaaw.com/storage/2026/06/IMG_6831.png","https://wearnaaw.com/storage/2026/06/IMG_6832.png","https://wearnaaw.com/storage/2026/07/WhatsApp-Image-2026-06-13-at-1.56.54-PM-Copy.jpeg"]},{name:"Naaw Kantha (Tan)",link:"https://wearnaaw.com/product/naaw-kantha-zari-tan/",slug:"naaw-kantha-tan",source:"https://wearnaaw.com/storage/2026/07/Shoes-tan-1-300x300.png",photos:["assets/naaw/naaw-kantha-tan.jpg"],gallery:"assets/naaw/gallery-naaw-kantha-tan.json",galleryCount:9,gallerySources:["https://wearnaaw.com/storage/2026/07/Shoes-tan-1.png","https://wearnaaw.com/storage/2026/06/IMG_6206.JPG.jpeg","https://wearnaaw.com/storage/2026/06/IMG_6207.JPG.jpeg","https://wearnaaw.com/storage/2026/06/IMG_6208.JPG.jpeg","https://wearnaaw.com/storage/2026/06/IMG_6209.JPG.jpeg","https://wearnaaw.com/storage/2026/07/WhatsApp-Image-2026-06-13-at-1.56.54-PM-Copy.jpeg","https://wearnaaw.com/storage/2026/06/IMG_6249.JPG.jpeg","https://wearnaaw.com/storage/2026/06/IMG_6250.JPG.jpeg","https://wearnaaw.com/storage/2026/06/IMG_6251.JPG.jpeg"]},{name:"Naaw Kantha (Chocolate Brown)",link:"https://wearnaaw.com/product/naaw-kantha-zari-chocolate-brown/",slug:"naaw-kantha-chocolate-brown",source:"https://wearnaaw.com/storage/2026/07/green-1-300x300.png",photos:["assets/naaw/naaw-kantha-chocolate-brown.jpg"],gallery:"assets/naaw/gallery-naaw-kantha-chocolate-brown.json",galleryCount:7,gallerySources:["https://wearnaaw.com/storage/2026/07/green-1.png","https://wearnaaw.com/storage/2026/06/IMG_6791.png","https://wearnaaw.com/storage/2026/06/IMG_6792.png","https://wearnaaw.com/storage/2026/06/IMG_6793.png","https://wearnaaw.com/storage/2026/06/IMG_6794.png","https://wearnaaw.com/storage/2026/07/WhatsApp-Image-2026-06-13-at-1.56.54-PM-Copy.jpeg","https://wearnaaw.com/storage/2026/06/IMG_6796.png"]},{name:"Naaw Kantha (Blue)",link:"https://wearnaaw.com/product/naaw-kantha-zari/",slug:"naaw-kantha-blue",source:"https://wearnaaw.com/storage/2026/07/Untitled-design-2026-08-01T123536.193-300x300.png",photos:["assets/naaw/naaw-kantha-blue.jpg"],gallery:"assets/naaw/gallery-naaw-kantha-blue.json",galleryCount:7,gallerySources:["https://wearnaaw.com/storage/2026/07/Untitled-design-2026-08-01T123536.193.png","https://wearnaaw.com/storage/2026/06/IMG_6751.png","https://wearnaaw.com/storage/2026/06/IMG_6758.png","https://wearnaaw.com/storage/2026/06/IMG_6771.png","https://wearnaaw.com/storage/2026/06/IMG_6772.png","https://wearnaaw.com/storage/2026/07/WhatsApp-Image-2026-06-13-at-1.56.54-PM-Copy.jpeg","https://wearnaaw.com/storage/2026/06/IMG_6776.png"]},{name:"NAAW Zari Denim",link:"https://wearnaaw.com/product/naaw-zari-denim/",slug:"naaw-zari-denim",source:"https://wearnaaw.com/storage/2026/07/denim-1-300x300.png",photos:["assets/naaw/naaw-zari-denim.jpg"],gallery:"assets/naaw/gallery-naaw-zari-denim.json",galleryCount:11,gallerySources:["https://wearnaaw.com/storage/2026/07/denim-1.png","https://wearnaaw.com/storage/2026/07/IMG_7107.png","https://wearnaaw.com/storage/2026/07/IMG_7099.png","https://wearnaaw.com/storage/2026/07/IMG_7098.png","https://wearnaaw.com/storage/2026/07/IMG_7104-1.png","https://wearnaaw.com/storage/2026/07/WhatsApp-Image-2026-06-13-at-1.56.54-PM.jpeg","https://wearnaaw.com/storage/2026/07/IMG_7108.png","https://wearnaaw.com/storage/2026/07/IMG_7109-1.png","https://wearnaaw.com/storage/2026/07/IMG_7109.png","https://wearnaaw.com/storage/2026/07/IMG_7112.png","https://wearnaaw.com/storage/2026/07/IMG_7114.png"]},{name:"NAAW Zari (Mocha Brown)",link:"https://wearnaaw.com/product/naaw-zari-noir/",slug:"naaw-zari-mocha-brown",source:"https://wearnaaw.com/storage/2026/07/brown-1-300x300.png",photos:["assets/naaw/naaw-zari-mocha-brown.jpg"],gallery:"assets/naaw/gallery-naaw-zari-mocha-brown.json",galleryCount:9,gallerySources:["https://wearnaaw.com/storage/2026/07/brown-1.png","https://wearnaaw.com/storage/2026/06/IMG_6259.JPG.jpeg","https://wearnaaw.com/storage/2026/06/IMG_6261.JPG.jpeg","https://wearnaaw.com/storage/2026/06/IMG_6262.JPG.jpeg","https://wearnaaw.com/storage/2026/06/IMG_6258.JPG.jpeg","https://wearnaaw.com/storage/2026/06/IMG_6273.JPG.jpeg","https://wearnaaw.com/storage/2026/06/IMG_6272.JPG.jpeg","https://wearnaaw.com/storage/2026/06/IMG_6271.JPG.jpeg","https://wearnaaw.com/storage/2026/06/IMG_6624.png"]},{name:"NAAW Chikenkadi Purple",link:"https://wearnaaw.com/product/naaw-chikenkadi-purple/",slug:"naaw-chikenkadi-purple",source:"https://wearnaaw.com/storage/2026/07/purple-300x300.png",photos:["assets/naaw/naaw-chikenkadi-purple.jpg"],gallery:"assets/naaw/gallery-naaw-chikenkadi-purple.json",galleryCount:10,gallerySources:["https://wearnaaw.com/storage/2026/07/purple.png","https://wearnaaw.com/storage/2026/06/IMG_6255.JPG.jpeg","https://wearnaaw.com/storage/2026/06/IMG_6257.JPG.jpeg","https://wearnaaw.com/storage/2026/06/IMG_6256.JPG.jpeg","https://wearnaaw.com/storage/2026/06/IMG_6253.JPG.jpeg","https://wearnaaw.com/storage/2026/06/IMG_6623.png","https://wearnaaw.com/storage/2026/06/IMG_6270.JPG.jpeg","https://wearnaaw.com/storage/2026/06/IMG_6267.JPG.jpeg","https://wearnaaw.com/storage/2026/06/IMG_6269.JPG.jpeg","https://wearnaaw.com/storage/2026/06/IMG_6268.JPG.jpeg"]},{name:"NAAW Zari Red",link:"https://wearnaaw.com/product/naaw-zari-red/",slug:"naaw-zari-red",source:"https://wearnaaw.com/storage/2026/07/red-kausti-300x300.png",photos:["assets/naaw/naaw-zari-red.jpg"],gallery:"assets/naaw/gallery-naaw-zari-red.json",galleryCount:8,gallerySources:["https://wearnaaw.com/storage/2026/07/red-kausti.png","https://wearnaaw.com/storage/2026/06/IMG_6094.JPG.jpeg","https://wearnaaw.com/storage/2026/06/IMG_6147.png","https://wearnaaw.com/storage/2026/06/IMG_6149.png","https://wearnaaw.com/storage/2026/06/IMG_6151.png","https://wearnaaw.com/storage/2026/06/IMG_6156.png","https://wearnaaw.com/storage/2026/06/IMG_6274.JPG.jpeg","https://wearnaaw.com/storage/2026/06/IMG_6275.JPG.jpeg"]}]});function m0(i){let e=document.createElement("canvas");e.width=e.height=256;let t=e.getContext("2d");t.fillStyle="#c5c5c5",t.fillRect(0,0,256,256);let n=91812,s=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296;for(let a=0;a<17e3;a++){let o=95+Math.floor(s()*110);t.fillStyle="rgb("+o+","+o+","+o+")",t.fillRect(s()*256,s()*256,i==="mesh"?1.5:3,1.5)}if(i==="mesh")for(let a=1;a<256;a+=6)for(let o=1;o<256;o+=6)t.fillStyle="#626262",t.fillRect(o+(a%12?2:0),a,2,2);let r=new Ei(e);return r.wrapS=r.wrapT=ti,r.repeat.set(3,3),r}function xa(i,e,t,n=0,s=0,r=0){let a=new Xe(e,t);return a.position.set(n,s,r),a.castShadow=!0,a.receiveShadow=!0,i.add(a),a}function _a(i,e,t,n,s,r,a,o){let l=xa(i,new Ai(1,28,18),e,t,n,s);return l.scale.set(r,a,o),l}function as(i,e,t,n,s=24){return xa(i,new mo(new js(e.map(r=>new P(...r))),s,t,7,!1),n)}function fd(i,e,t,n=!1){let s=new js(e.map(h=>new P(h[1],h[3],h[0])),!1,"centripetal"),r=e[0][2];e=s.getPoints(36).map(h=>[h.z,Math.max(.003,h.x),r,Math.max(r+.001,h.y)]);let a=[],o=[],l=[],c=48;for(let h=0;h<e.length;h++){let[f,d,p,x]=e[h];for(let g=0;g<=c;g++){let m=g/c*Math.PI*2,_=Math.cos(m)*d*(1+.025*Math.sin(m)),v=Math.sin(m),M=n?p+(x-p)*(v>0?1:0):p+(x-p)*Math.max(0,Math.sin(m));a.push(_,M,f),o.push(g/c,h/(e.length-1))}}for(let h=0;h<e.length-1;h++)for(let f=0;f<c;f++){let d=h*(c+1)+f,p=d+c+1;l.push(d,d+1,p,d+1,p+1,p)}let u=new _t;return u.setAttribute("position",new Ye(a,3)),u.setAttribute("uv",new Ye(o,2)),u.setIndex(l),u.computeVertexNormals(),xa(i,u,t)}function Wo(i=14735559,e=1,t=!0){let n=Rt("CraftSneaker",null,0,0,0,e,0,{"Sneaker upper tint":i});if(n)return n;let s=new tt;s.scale.setScalar(e),bh||=m0("mesh"),p0||=m0("sole");let r=new ut({color:i,roughness:.83,bumpMap:bh,bumpScale:.005,map:bh}),a=new ut({color:new Le(i).multiplyScalar(.48),roughness:.65,bumpMap:p0,bumpScale:.002}),o=new ut({color:15788509,roughness:.93,bumpMap:bh,bumpScale:.003}),l=new ut({color:14339515,roughness:.9}),c=[[-.39,.008,.055,.075],[-.37,.105,.055,.18],[-.31,.135,.055,.29],[-.23,.134,.055,.318],[-.13,.119,.055,.28],[-.025,.115,.055,.233],[.09,.128,.055,.19],[.2,.151,.055,.162],[.29,.145,.055,.136],[.35,.116,.055,.105],[.385,.05,.055,.077],[.39,.005,.055,.06]];fd(s,c,r);let u=c.map(([h,f])=>[h,f*1.06+.01,.011,.067]);if(fd(s,u,d0,!0),fd(s,c.map(([h,f])=>[h,f*1.025+.01,-.011,.014]),ud,!0),_a(s,a,0,.291,-.229,.106,.021,.101),_a(s,ud,0,.302,-.23,.077,.018,.074),!t)return s;_a(s,a,0,.249,-.085,.083,.033,.118);for(let h of[-1,1]){as(s,[[h*.105,.25,-.29],[h*.114,.26,-.21],[h*.103,.236,-.11],[h*.096,.17,.07],[h*.126,.105,.24]],.009,a),as(s,[[h*.123,.073,-.34],[h*.135,.093,-.2],[h*.117,.087,-.03],[h*.138,.084,.17],[h*.144,.083,.27]],.004,l);for(let f=0;f<20;f++){let d=-.3+f*.028,p=h*(.125+.012*Math.sin(f*.27));as(s,[[p,.078,d],[p,.083,d+.012]],.0016,l,3)}for(let f=0;f<6;f++){let d=-.12+f*.042,p=.268-f*.02,x=h*(.071+f*.005),g=xa(s,new po(.009,.003,6,12),a,x,p,d);g.rotation.x=Math.PI/2}}for(let h=0;h<5;h++){let f=-.12+h*.042,d=.275-h*.02;as(s,[[-.076-h*.005,d,f],[-.026,d+.012,f+.014],[.022,d+.007,f+.028],[.081+h*.005,d-.016,f+.042]],.006,o),as(s,[[.076+h*.005,d,f],[.026,d+.014,f+.014],[-.022,d+.008,f+.028],[-.081-h*.005,d-.016,f+.042]],.006,o)}as(s,[[0,.275,-.12],[-.035,.295,-.17],[-.075,.286,-.13],[0,.275,-.12],[.07,.292,-.15],[.045,.298,-.2],[0,.275,-.12]],.0046,o,40);for(let h=0;h<9;h++){let f=-.29+h*.066;for(let d of[-1,1]){let p=xa(s,new mn(.105,.018,.031),ud,d*.062,-.013,f);p.rotation.y=d*.25}}for(let h=0;h<8;h++){let f=xa(s,new mn(.032,.02,.033),d0,0,-.014,-.26+h*.069);f.rotation.y=.55}return as(s,[[0,.26,-.354],[0,.35,-.37],[0,.36,-.34],[0,.29,-.324]],.013,a),s}function g0(i,e){let t=new tt;i.add(t),t.position.set(e*.17,-.14,.04),t.rotation.z=e*.35,_a(t,Mh,0,0,0,.07,.045,.109),_a(t,Mh,e*.016,-.13,.05,.055,.17,.058);for(let n=0;n<4;n++){let s=-.075+n*.042,r=[[0,.008,s],[-e*.064,.013,s],[-e*.101,.046,s],[-e*.088,.091,s]];as(t,r,.017,Mh,12),_a(t,cb,-e*.084,.093,s,.015,.009,.013)}return as(t,[[e*.02,.01,-.059],[e*.035,.048,-.118],[-e*.02,.101,-.122],[-e*.054,.109,-.09]],.023,Mh,14),t}function x0(i){let e=new $i;e.background=new Le(2435624),e.environment=i,e.environmentIntensity=.35,e.add(new Qs(15003126,8483687,1.1));let t=new Di(16772053,2);t.position.set(3,5,4),t.castShadow=!0,t.shadow.mapSize.set(1024,1024),t.shadow.camera.left=-2,t.shadow.camera.right=2,t.shadow.camera.top=2,t.shadow.camera.bottom=-2,e.add(t);let n=new Di(12113919,.95);n.position.set(-3,2,-3),e.add(n);let s=new tt;e.add(s);let r=null,a=new tt;s.add(a),g0(a,-1),g0(a,1);let o=new Vt(35,1,.01,10),l=1.95,c=.18,u=-.72,h=null,f=0;function d(p,x){if(r&&(!r.userData.assetName&&!r.userData.naaw&&r.traverse(g=>{g.isMesh&&g.geometry.dispose()}),s.remove(r)),x){r=new tt;let g=rs(x,.82);g.position.y=-.02,r.add(g),r.userData.naaw=x}else r=Wo(p,1,!0);s.add(r),f=0,c=.18,u=-.72,l=1.95,a.visible=!0}return{scene:e,camera:o,set:d,rotate(p,x){u+=p*.009,c=Math.max(-2.8,Math.min(2.8,c+x*.009))},zoom(p){return l=Math.max(.78,Math.min(2.8,p)),l},getZoom(){return l},sole(){c=2.45,u=-.6,a.visible=!1},grip(){c=.18,u=-.72,a.visible=!0},step(p,x,g){f=Math.min(1,f+p*2.5),s.rotation.set(c,u,0),s.position.y=(1-f)*-.37,o.aspect=x/g,o.updateProjectionMatrix(),o.position.set(0,.24,l),o.lookAt(0,.08,0)}}}var Mh,cb,d0,ud,bh,p0,Sh=yn(()=>{Zn();oa();ko();hd();Mh=new ut({color:10250570,roughness:.64}),cb=new ut({color:10976357,roughness:.47}),d0=new ut({color:15591643,roughness:.76}),ud=new ut({color:3487796,roughness:.89})});function hb(i){let e=yi(i),t=7.4;K(e,ya,0,t-.45,0,4.65,.9,202);for(let d=-76;d<80;d+=14)K(e,ya,0,3.5,d,.95,7,1.25),K(e,ya,0,6.64,d,4.35,.65,1.4);for(let d of[-.86,.86])K(e,gn,d,t+.095,0,.09,.15,202);for(let d=-100;d<101;d+=1.17)K(e,Th,0,t+.035,d,2.25,.075,.21,!1);for(let d=-74;d<79;d+=16)K(e,gn,-2.15,t+2.8,d,.12,5.5,.12),K(e,gn,0,t+5.35,d,4.4,.11,.11);K(e,gn,0,t+4.62,0,.038,.038,202,!1);for(let d of[35,-36]){K(e,ya,3.65,t+.04,d,3.1,.28,32),K(e,wh,2.26,t+.208,d,.18,.04,32,!1);for(let p=d-11;p<=d+11;p+=4)K(e,gn,4.85,t+1.75,p,.1,3.4,.1),K(e,gn,4.85,t+.65,p,.09,1.1,.1),K(e,Eh,3.7,t+3.4,p,3.3,.12,4.2);K(e,gn,4.85,t+.85,d,.075,.09,32);for(let p=0;p<26;p++){let x=.3+p*.276,g=d+8-p*.34;K(e,ya,4.85,x/2,g,1.55,x,.36,!1)}Ft(e,d>0?"DADAR  \u0926\u093E\u0926\u0930":"ANDHERI  \u0905\u0902\u0927\u0947\u0930\u0940","LOCAL PLATFORM \xB7 1",4.7,t+2.2,d-5,3.7,.76,-Math.PI/2,"#e9d9b3","#813b36")}let n=yi(i,0,t+.12,-78),s=[],r=[],a=Ut(14210503,{metalness:.25,roughness:.45}),o=Ut(7622e3,{metalness:.25,roughness:.48}),l=me(10066838,.45,.3),c=Ut(3229260,{metalness:.4,roughness:.26}),u=Ut(16774603,{emissive:16769701,emissiveIntensity:2});for(let d=0;d<3;d++){let p=yi(n,0,0,-d*9.7),x=Rt("LocalCoach",p);if(x){x.traverse(_=>{!_.isMesh&&_.name.startsWith("Door_")?s.push({obj:_,base:_.position.z,side:Math.sign(_.position.z)||1}):!_.isMesh&&_.name.startsWith("RailWheel_")&&r.push(_)});let m=new ii(16770493,8,7,1.5);m.position.set(0,2.58,0),p.add(m),d===0&&Ft(p,"MUMBAI LOCAL","SUBURBAN",0,2.95,4.77,1.36,.25,0,"#303c3f","#ededc7");continue}K(p,a,0,.28,0,2.65,.28,9.3),K(p,a,0,1.72,-4.58,2.65,3.05,.2),K(p,a,0,1.72,4.58,2.65,3.05,.2);for(let m of[-1,1]){for(let _ of[-2.65,2.65]){K(p,a,m*1.28,.98,_,.15,1.35,3.92),K(p,a,m*1.28,2.88,_,.15,.52,3.92);for(let v of[-4.55,-2.71,-.71,.71,2.71,4.55])K(p,a,m*1.28,2.14,v,.15,1.05,.18);for(let v of[-3.15,2.15])Ke(p,ft,me(5269877,.65),m*.91,.68,v,.6,.15,1.72),Ke(p,ft,me(5269877,.65),m*1.13,1.12,v,.12,.79,1.72)}for(let _ of[-3.8,-1.4,1.4,3.8])hr(p,gn,[m*.65,.38,_],[m*.65,3.02,_],.022);hr(p,gn,[m*.62,2.82,-4.28],[m*.62,2.82,4.28],.028)}K(p,me(10130307),0,.445,0,2.38,.04,8.94,!1),K(p,Ut(16772818,{emissive:16772818,emissiveIntensity:.7}),0,3.04,0,.26,.045,7.1,!1);let g=new ii(16770493,3.1,5,1.8);g.position.set(0,2.63,0),p.add(g),Ke(p,ft,l,0,3.27,0,2.62,.38,9.2),K(p,jn,0,.29,0,2.15,.35,8.7);for(let m of[-1.34,1.34]){K(p,o,m,1.04,0,.045,.56,9.18),K(p,o,m,2.89,0,.045,.17,9.18);for(let v of[-3.48,-1.96,1.96,3.48]){K(p,new ut({color:7444899,transparent:!0,opacity:.22,roughness:.18,metalness:.12,depthWrite:!1,side:en}),m,2.14,v,.022,.9,1.12,!1);for(let M of[1.96,2.16,2.36])K(p,gn,m+(m>0?.035:-.035),M,v,.035,.035,1.12,!1)}let _=yi(p,m,1.58,0);K(_,jn,0,1.27,0,.1,.12,1.46,!1);for(let v of[-1,1]){let M=K(_,a,0,0,v*.35,.08,2.38,.68);s.push({obj:M,base:v*.35,side:v}),K(_,gn,0,1.13,v*.72,.14,.08,.08)}}for(let m of[-3.1,3.1])for(let _ of[-1.04,1.04]){let v=yt(p,jn,_,.22,m,.25,.15);v.rotation.z=Math.PI/2,r.push(v)}K(p,c,0,2.31,4.67,1.91,.95,.07,!1),K(p,o,0,1.08,4.68,2.46,.42,.07,!1);for(let m of[-.87,.87])K(p,u,m,1.45,4.7,.24,.22,.06,!1);d===0&&Ft(p,"MUMBAI LOCAL","SUBURBAN",0,2.92,4.72,1.25,.3,0,"#333a39","#efe6bc"),K(p,l,0,3.51,-1.8,1.25,.25,2.2,!1)}lr("LocalCoach")||(hr(n,gn,[-.65,3.5,-1.6],[0,4.47,-3.2],.035),hr(n,gn,[0,4.47,-3.2],[.65,3.5,-4.3],.035),K(n,gn,0,4.48,-3.2,1.15,.05,.18,!1));let h=[{z:-61,d:0},{z:-26,d:11},{z:-26,d:6},{z:45,d:20},{z:45,d:8},{z:90,d:13},{z:90,d:3},{z:45,d:13},{z:45,d:8},{z:-26,d:20},{z:-26,d:6},{z:-61,d:11}],f=h.reduce((d,p)=>d+p.d,0);return{g:n,doors:s,wheels:r,route:h,total:f,clock:42,h:t,stopped:!1,station:null,eta:0,velocity:0,z:0,heading:1}}function ub(i,e){i.clock=(i.clock+e)%i.total;let t=i.clock,n=i.route[0],s=n;for(let l=1;l<i.route.length&&(s=i.route[l],!(t<=s.d));l++)t-=s.d,n=s;let r=i.z,a=Math.min(1,t/s.d),o=a*a*(3-2*a);i.z=n.z+(s.z-n.z)*o,i.velocity=(i.z-r)/Math.max(e,.001),i.stopped=n.z===s.z&&Math.abs(s.z-45)<1||n.z===s.z&&Math.abs(s.z+26)<1,i.station=i.stopped?s.z>0?"Dadar":"Andheri":null,i.g.position.z=i.z;for(let l of i.doors)l.obj.position.z+=(l.base+(i.stopped?l.side*.64:0)-l.obj.position.z)*Math.min(1,e*4);for(let l of i.wheels)l.rotation.x+=i.velocity*e*3.9;i.etas={};for(let[l,c]of[["Dadar",45],["Andheri",-26]]){let u=0;for(;u<i.total;){let h=(i.clock+u)%i.total,f=i.route[0],d=!1;for(let p=1;p<i.route.length;p++){let x=i.route[p];if(h<=x.d){d=f.z===x.z&&x.z===c;break}h-=x.d,f=x}if(d)break;u+=1}i.etas[l]=Math.ceil(u)}i.eta=i.etas.Dadar}function _0(i){let e=Oo("Rickshaw",i,2370092);if(e)return e;let t=yi(i);Ke(t,ft,jn,0,.66,0,1.23,.73,2.25),Ke(t,ft,wh,0,1.05,.57,1.18,.8,1),Ke(t,ft,jn,0,1.65,-.2,1.34,.4,1.9),Ke(t,ft,ma,0,1.43,.94,1.03,.55,.035);for(let s of[-1,1]){K(t,wh,s*.62,1.42,-.85,.075,.8,.08),K(t,jn,s*.64,1.22,-.11,.065,.64,.96);let r=yt(t,jn,s*.59,.29,-.61,.29,.18);r.rotation.z=Math.PI/2}let n=yt(t,jn,0,.29,.89,.28,.18);return n.rotation.z=Math.PI/2,K(t,Vo,0,.7,1.15,.28,.17,.07),t}function fb(i){let e=Oo("CityBus",i,10174519);if(e)return e;let t=yi(i);Ke(t,ft,M0,0,1.44,0,2.15,2.6,6.9),Ke(t,ft,Eh,0,2.85,0,2.1,.3,6.9);for(let n of[-1.082,1.082])for(let s=0;s<5;s++)K(t,ga,n,2.1,-2.5+s*1.22,.035,.91,1.05,!1);K(t,ga,0,2.18,3.46,1.79,1,.04,!1),Ft(t,"CITY BUS","\u092E\u0941\u0902\u092C\u0908",0,2.86,3.5,1.13,.28,0,"#e1d6b7","#702a28");for(let n of[-1.02,1.02])for(let s of[-2.27,2.27]){let r=yt(t,jn,n,.44,s,.43,.22);r.rotation.z=Math.PI/2}return t}function db(i,e){let t=e%9===4||e%9===7?dd[4]:e%9===5?dd[5]:dd[[0,1,0,2,0,3][e%6]],n=Rt("Pigeon",i,0,0,0,t.scale,0,t.t),s={seed:e*1.83+.37,phase:e*.71,species:t.name,land:e<14,home:y0[e%y0.length],cx:-40+e*37%80,cz:-30+e*53%60,rad:12+e*7%18,alt:(t.name==="crow"?13:8)+e%5*1.3,spd:(t.name==="crow"?.11:.17)+e%4*.015,dir:e%2?1:-1,walk:{x:0,z:0,tx:0,tz:0,t:0}};if(n){let u=[n.getObjectByName("Wing0"),n.getObjectByName("Wing1")];if(u.every(Boolean))return{g:n,wings:u,...s};n.removeFromParent()}let r=yi(i),a=me(t.t["Pigeon plumage"]),o=me(t.t["Wing feathers"]);Nt(r,a,0,0,0,.1,.09,.2,!1),Nt(r,a,0,.06,.145,.073,.074,.077,!1);let l=Ke(r,new qr(.025,.075,9),wh,0,.06,.232);l.rotation.x=Math.PI/2;let c=[];for(let u of[-1,1]){let h=yi(r,u*.06,0,0),f=Nt(h,o,u*.185,0,-.025,.23,.025,.13,!1);f.rotation.y=u*.27,c.push(h)}return Nt(r,o,0,0,-.22,.081,.026,.14,!1),{g:r,wings:c,...s}}function pb(i,e,t){let n=yi(i,e,0,t);yt(n,nn,0,1.65,0,.055,3.3),K(n,jn,0,3.38,0,.34,.86,.28);let s=[];for(let r=0;r<3;r++){let a=Ut([9122349,9206065,3570248][r],{emissive:[16724764,16763952,3276628][r],emissiveIntensity:.03});Nt(n,a,0,3.66-r*.27,.17,.11,.11,.042,!1),Nt(n,a,0,3.66-r*.27,-.17,.11,.11,.042,!1),s.push(a)}return s}function mb(i){let e=i.city,t=[];for(let r of[-8,8])for(let a of[-8,8])t.push({m:pb(e,r,a),axis:r*a>0?"x":"z"});let n=me(5658447),s=me(9664100);for(let r=-75;r<=75;r+=10)if(Math.abs(r)>13)for(let a of[-7.07,7.07]){K(e,n,r,.071,a,.64,.045,.35,!1);for(let o=0;o<6;o++)K(e,jn,r-.24+o*.095,.1,a,.035,.014,.29,!1)}for(let[r,a,o]of[[-74,10.4,Math.PI],[-14,-10.55,0],[18,11.1,Math.PI],[39,10.4,Math.PI],[-38,37,Math.PI]]){let l=yi(e,r,.25,a);if(l.rotation.y=o,Rt("VendorCart",l)){Ft(l,"\u0924\u093E\u091C\u093C\u093E \u092B\u0932","FRESH FRUIT",0,2.14,.81,2.35,.42,0,"#e0b99a","#54392b");continue}K(l,Th,0,.5,0,1.7,1,.75),K(l,Eh,0,1.04,0,1.85,.1,.91);for(let c of[-1,1])yt(l,gn,c*.8,1.72,0,.035,1.48);Ke(l,ft,M0,0,2.45,0,1.98,.14,1.2);for(let c=0;c<8;c++)Nt(l,me(c%2?13805382:9083198),-.65+c%4*.42,1.19,c>3?.23:-.13,.13,.12,.13,!1);Ft(l,"\u0924\u093E\u091C\u093C\u093E \u092B\u0932","FRESH FRUIT",0,1.91,.6,1.59,.38,0,"#f3d4aa","#54392b")}for(let r of[-48,-39,-30,-21])for(let a=0;a<3;a++){let o=34.3+a*.35;K(e,s,r,.32,o,.65,.55,.29),K(e,Th,r,.64,o,.72,.04,.33)}for(let r of[-52,-28,24,48,68]){let a=yi(e,r,0,-10.6);yt(a,ya,0,3.25,0,.085,6.5),K(a,gn,0,5.8,0,1.03,.09,.09),r<68&&hr(e,jn,[r,5.8,-10.6],[r+20,5.8,-10.6],.018)}for(let r of[-54,-50,-46,-42,-38]){let a=32.8;hr(e,gn,[r,2.9,a],[r+2,2.8,a],.015);for(let o=0;o<3;o++)K(e,me([8821638,14003850,8427433][o]),r+.2+o*.56,2.56,a,.44,.55,.025,!1)}return t}function gb(i){for(let e of i.stores.filter(t=>t.type==="cafe")){let t=e.room.group,n=e.room.w,s=e.room.d,r=n/2-2.7,a=s/2-3;for(let o=0;o<8;o++){let l=yt(t,Eh,r-.85+o%4*.2,1.29+Math.floor(o/4)*.15,a-.32,.075,.14);K(t,gn,r-.85+o%4*.2,1.4+Math.floor(o/4)*.15,a-.32,.08,.025,.08,!1)}Ke(t,ft,ma,r+1.03,1.68,a,1.12,.75,.75,!1);for(let o=0;o<3;o++)Nt(t,me(12552779),r+.71+o*.3,1.35,a,.13,.085,.16,!1);Ft(t,"FRESH \u2022 BREWED","ESPRESSO  \xB7  LATTE  \xB7  FILTER",0,2.1,s/2-.15,5.3,.83,Math.PI,"#3e3328","#e7d6b5");for(let o of[-n*.26,n*.13])for(let l of[-3.8,.4,4.6]){hr(t,jn,[o,3.88,l],[o,2.66,l],.013);let c=Ke(t,new qr(.33,.31,24,1,!0),me(5588797),o,2.6,l);c.rotation.z=Math.PI,Nt(t,Ut(16768704,{emissive:16763004,emissiveIntensity:1.25}),o,2.51,l,.1,.06,.1,!1),yt(t,me(5058071),o,.995,l,.086,.023,!1)}}}function v0(i,e=new Set,t=new Set){i.updateMatrixWorld(!0);let n=new Map,s=new Ze().copy(i.matrixWorld).invert(),r=i.position.x===0;function a(o){if(!e.has(o)){if(o.isMesh&&!Array.isArray(o.material)&&!t.has(o.material)&&!o.material.transparent&&o.material.type==="MeshStandardMaterial"){let l=o.material,c=r?Math.floor(o.matrixWorld.elements[12]/24)+":"+Math.floor(o.matrixWorld.elements[14]/24):"room",u=[c,o.geometry.uuid,l.color.getHexString(),l.roughness,l.metalness,l.map?.uuid||"",l.bumpMap?.uuid||"",l.emissive?.getHexString()||"",l.emissiveIntensity,o.castShadow,o.receiveShadow].join(":"),h=n.get(u)||[];h.push(o),n.set(u,h)}for(let l of o.children)a(l)}}a(i);for(let o of n.values()){if(o.length<4)continue;let l=o[0],c=new Qi(l.geometry,l.material,o.length);c.castShadow=l.castShadow,c.receiveShadow=l.receiveShadow;for(let u=0;u<o.length;u++)c.setMatrixAt(u,new Ze().multiplyMatrices(s,o[u].matrixWorld)),o[u].removeFromParent();c.instanceMatrix.needsUpdate=!0,c.computeBoundingSphere(),i.add(c)}}function b0(i,e){e.rail=hb(e.city),e.signals=mb(e),e.birds=Array.from({length:24},(h,f)=>db(e.city,f)),e.roadSurfaces=e.city.children.filter(h=>h.isMesh&&h.scale.x>=14&&h.scale.y<=.055&&h.material?.map&&h.position.y<.04).map(h=>h.material),e.weather={mode:"auto",wet:0},e.traffic.push({g:_0(e.city),axis:"x",dir:1,u:-52,lane:-3.25,speed:4,len:2.7},{g:_0(e.city),axis:"z",dir:-1,u:52,lane:3.25,speed:3.8,len:2.7},{g:fb(e.city),axis:"x",dir:-1,u:64,lane:3.25,speed:3.7,len:7});let t=750,n=new Float32Array(t*6);for(let h=0;h<t;h++){let f=(Math.random()-.5)*28,d=Math.random()*15,p=(Math.random()-.5)*28;n.set([f,d,p,f+.065,d+.48,p+.025],h*6)}let s=new _t;s.setAttribute("position",new Gt(n,3));let r=new Zs(s,new Ms({color:12243685,transparent:!0,opacity:.35}));r.frustumCulled=!1,r.visible=!1,i.add(r),e.rain=r,gb(e);let a=e.stores.find(h=>h.id==="naawExperience"),o=a.room.group;Ft(o,"NAAW MATERIAL STUDIO","HOLD \u2022 ROTATE \u2022 INSPECT",0,2.6,7.2,5.6,.86,Math.PI,"#1d2826","#f3e3bf");for(let h=0;h<3;h++){let f=Wo(a.items[h][2],1.4,!1);f.position.set(-1.14+h*1.14,1.37,4.5),o.add(f)}let l=new mi;for(let h=0;h<Bi.length;h++){let f=Bi[h],d=-7.65+h%5*3.82,p=h<5?2.83:1.18,x=a.room.d/2-.23,g=K(o,Th,d,p,x-.035,1.6,1.45,.08);g.userData.noCollider=!0;let m=l.load(f.photos[0]);m.colorSpace=gt,m.anisotropy=4;let _=new Xe(new Nn(1.34,1.3),new cn({map:m}));_.position.set(d,p,x-.089),_.rotation.y=Math.PI,_.userData.noCollider=!0,o.add(_),Ft(o,f.name,"",d,p-.84,x-.12,1.8,.25,Math.PI,"#25342b","#f1e7d5")}Ft(o,"OFFICIAL NAAW CATALOG","Product photography \u2022 wearnaaw.com",0,3.77,a.room.d/2-.12,8.1,.5,Math.PI,"#26372e","#eee3d4"),a.room.points.push({id:"naaw-gallery",label:"Official NAAW catalog",sub:"View every shoe photo and inspect a 3D sample",kind:"catalog",x:a.room.cx-5.1,z:8.2,store:a.id}),e.traffic.forEach(h=>{h.vel=h.speed,h.len||=3.6}),i0(e);let c=new Set([e.rail.g,...e.traffic.map(h=>h.g),...e.vehicles.map(h=>h.g),...e.npcs.map(h=>h.g),...e.birds.map(h=>h.g)]),u=new Set([...e.roadSurfaces,...e.signals.flatMap(h=>h.m)]);v0(e.city,c,u);for(let h of e.stores)v0(h.room.group);return e}function S0(i,e,t,n,s){ub(i.rail,e);let r=t%26,a=r<11?"x":r<13?"none":r<24?"z":"none";for(let h of i.signals)h.m[0].emissiveIntensity=a===h.axis?.04:1.2,h.m[1].emissiveIntensity=a==="none"?.95:.03,h.m[2].emissiveIntensity=a===h.axis?1.25:.03;let o=i.traffic;for(let h of o){let f=h.speed,d=h.axis==="x"?s.x:s.z,p=h.axis==="x"?s.z:s.x,x=(d-h.u)*h.dir-(h.len||3.6)*.5;!i.indoor&&Math.abs(p-h.lane)<1.2&&x>-.3&&x<7&&(f=Math.min(f,Math.max(0,(x-.65)*.85)));let g=h.u*h.dir<0&&Math.abs(h.u)<16&&Math.abs(h.u)>7.5,m=8.6+h.len*.5;g&&a!==h.axis&&Math.abs(h.u)<m+3.4&&(f=Math.min(f,Math.max(0,(Math.abs(h.u)-m)*1.3)));{let E=h.g.position,S=h.axis==="x"?h.dir:0,A=h.axis==="x"?0:h.dir;for(let y of[...o,...i.vehicles||[]]){if(y===h||y.axis&&y.axis!==h.axis&&Math.abs(h.u)<9.5)continue;let w=y.g.position,L=w.x-E.x,C=w.z-E.z,U=L*S+C*A,O=Math.abs(L*A-C*S),V=y.axis===h.axis||y.axis===void 0?.95:(y.len||3.6)*.5;if(O>V+.85)continue;let B=U-(h.len||3.6)*.5-(y.axis===h.axis?(y.len||3.6)*.5:1.05);B>-.4&&B<6.5&&(f=Math.min(f,Math.max(0,(B-.35)*.8)))}}h.hazardUntil&&h.hazardUntil>t&&(f=0),h.vel+=(f-h.vel)*Math.min(1,e*4),h.u+=h.dir*h.vel*e;let _=h.axis==="x"?88:66;h.u>_&&(h.u=-_),h.u<-_&&(h.u=_);let v=h.axis==="x"?h.u:h.lane,M=h.axis==="x"?h.lane:h.u;h.g.position.set(v,.04,M),h.g.rotation.y=h.axis==="x"?h.dir>0?Math.PI/2:-Math.PI/2:h.dir>0?0:Math.PI,hh(h.g,h.vel*e)}for(let h of i.birds){let f=h.seed,d=h.g.position,p,x,g,m=0;if(h.land){let[M,E]=h.home,S=M+Math.sin(f*3.1)*1.6,A=E+Math.cos(f*2.3)*.7,y=Math.hypot(s.x-d.x,s.z-d.z)<3.4||i.traffic.some(C=>Math.hypot(C.g.position.x-d.x,C.g.position.z-d.z)<3);h.fly=(h.fly||0)+((y?1:0)-(h.fly||0))*Math.min(1,e*(y?2.2:.35));let w=h.walk;w.t-=e,w.t<=0&&(w.tx=Math.sin(f+t*.37+Math.random())*1.4,w.tz=Math.cos(f*1.7+t*.29)*.6,w.t=1.5+Math.random()*3),w.x+=(w.tx-w.x)*Math.min(1,e*.8),w.z+=(w.tz-w.z)*Math.min(1,e*.8);let L=t*.5+f;p=S+w.x+Math.sin(L)*h.fly*9,g=A+w.z+Math.cos(L)*h.fly*6,x=.27+h.fly*6.5+(h.fly<.1&&Math.abs(w.tx-w.x)>.05?Math.abs(Math.sin(t*9+f))*.015:0),h.g.rotation.x=h.fly<.1?Math.max(0,Math.sin(t*(h.species==="myna"?6:3.2)+f))*.35:-.15*h.fly,m=h.fly>.08?Math.sin(t*(h.species==="crow"?9:15)+f):0}else{let M=t*h.spd*h.dir+f,E=Math.sin(t*.21+f)*.25;p=h.cx+Math.cos(M)*h.rad,g=h.cz+Math.sin(M)*h.rad*.8,x=h.alt+Math.sin(t*.4+f)*1.2,h.g.rotation.z=-h.dir*.28+E*.2,h.g.rotation.x=0,m=Math.sin(t*(h.species==="crow"?.6:1.1)+f)>(h.species==="crow"?-.1:.35)?Math.sin(t*2+f)*.12:Math.sin(t*(h.species==="crow"?8:13)+f)}let _=p-d.x,v=g-d.z;Math.hypot(_,v)>.004&&(h.g.rotation.y=Math.atan2(_,v)),d.set(p,x,g);for(let M=0;M<2;M++)h.wings[M]&&(h.wings[M].rotation.z=(M?1:-1)*m*.75)}let l=i.weather.mode,c=l==="rain"||l==="auto"&&Math.floor(t/75)%4===2;i.weather.wet+=(Number(c)-i.weather.wet)*Math.min(1,e*.65);for(let h of i.roadSurfaces)h.roughness=.77-i.weather.wet*.45,h.metalness=i.weather.wet*.17;let u=i.rain;if(u.visible=i.weather.wet>.1&&!i.indoor,u.material.opacity=i.weather.wet*.38,u.visible){u.position.set(s.x,.18,s.z);let h=u.geometry.attributes.position;for(let f=0;f<h.count;f+=2){let d=h.getY(f)-e*11;d<0&&(d+=15),h.setY(f,d),h.setY(f+1,d+.48)}h.needsUpdate=!0}}var ya,gn,jn,wh,M0,Eh,Th,yi,hr,dd,y0,w0=yn(()=>{Zn();oa();ed();vh();Sh();ya=me(9209722),gn=me(7106671,.42,.7),jn=me(2566699),wh=me(14792522),M0=me(9318447),Eh=me(14866109),Th=me(8479302),yi=(i,e=0,t=0,n=0)=>{let s=new tt;return i.add(s),s.position.set(e,t,n),s},hr=(i,e,t,n,s=.025)=>{let r=new P(...t),a=new P(...n),o=r.clone().add(a).multiplyScalar(.5),l=yt(i,e,o.x,o.y,o.z,s,r.distanceTo(a),!1);return l.quaternion.setFromUnitVectors(new P(0,1,0),a.sub(r).normalize()),l};dd=[{name:"pigeon",scale:1,t:{"Pigeon plumage":7568513,"Wing feathers":5002846,"Iridescent pigeon neck":5074016,"Bird feet":11563114}},{name:"pigeon",scale:.97,t:{"Pigeon plumage":9080722,"Wing feathers":6120038,"Iridescent pigeon neck":5918578,"Bird feet":11563114}},{name:"pigeon",scale:1.02,t:{"Pigeon plumage":6249048,"Wing feathers":4143672,"Iridescent pigeon neck":4418138,"Bird feet":10840162}},{name:"pigeon",scale:.98,t:{"Pigeon plumage":13617858,"Wing feathers":11117723,"Iridescent pigeon neck":10134426,"Bird feet":12614258}},{name:"crow",scale:1.28,t:{"Pigeon plumage":1579291,"Wing feathers":987154,"Iridescent pigeon neck":6119524,"Bird feet":2105376}},{name:"myna",scale:.82,t:{"Pigeon plumage":6965811,"Wing feathers":2760472,"Iridescent pigeon neck":1775380,"Bird feet":14201402}}],y0=[[-60,8.9],[-38,9.2],[14,-31],[22,-42],[12,30.5],[-20,-8.9],[40,9.1],[-70,-8.8]]});function T0(){let i=null,e,t,n,s,r,a=!1,o=0,l=0;function c(h,f){let d=i.createBuffer(1,3*i.sampleRate,i.sampleRate),p=d.getChannelData(0);for(let _=0;_<p.length;_++)p[_]=Math.random()*2-1;let x=i.createBufferSource(),g=i.createBiquadFilter(),m=i.createGain();return x.buffer=d,x.loop=!0,g.type="lowpass",g.frequency.value=h,m.gain.value=f,x.connect(g).connect(m).connect(e),x.start(),{g:m,f:g}}function u(h,f,d,p="sine",x=1){if(!i||!a)return;let g=i.createOscillator(),m=i.createGain(),_=i.currentTime;g.type=p,g.frequency.setValueAtTime(h,_),g.frequency.exponentialRampToValueAtTime(h*x,_+f),m.gain.setValueAtTime(.001,_),m.gain.linearRampToValueAtTime(d,_+.035),m.gain.exponentialRampToValueAtTime(.001,_+f),g.connect(m).connect(e),g.start(),g.stop(_+f+.02)}return{get enabled(){return a},async toggle(){if(!i){let h=window.AudioContext||window.webkitAudioContext;if(!h)return!1;i=new h,e=i.createGain(),e.gain.value=0,e.connect(i.destination),n=c(170,.12),s=c(1500,.017),r=c(1050,0)}return await i.resume(),a=!a,e.gain.setTargetAtTime(a?.4:0,i.currentTime,.12),a},step(h,f,d,p){if(!a||!i)return;l+=h;let x=f.indoor?.type==="cafe",g=!f.indoor,m=f.rail,_=Math.min(...f.traffic.map(M=>Math.hypot(M.g.position.x-d.x,M.g.position.z-d.z))),v=Math.hypot(m.g.position.x-d.x,m.g.position.z-d.z);n.g.gain.setTargetAtTime(g?.045+Math.max(0,1-_/18)*.2+(p?.phase==="ride"?.2:Math.max(0,1-v/30)*.09):.012,i.currentTime,.2),s.g.gain.setTargetAtTime(g?.014+f.weather.wet*.2:.009,i.currentTime,.2),r.g.gain.setTargetAtTime(x&&Math.sin(l*.6)>.5?.1:0,i.currentTime,.3),l>o&&(o=l+3+Math.random()*7,x?(u(830,.13,.045,"sine",.75),u(1190,.1,.025,"sine",.8)):g&&_<10&&Math.random()<.55?(u(310,.28,.065,"triangle",.93),u(412,.28,.035,"triangle",.95)):g&&(u(1750,.22,.025,"sine",1.45),setTimeout(()=>u(2430,.12,.019,"sine",.78),170)),(p?.phase==="ride"||v<12&&Math.abs(m.velocity)>1)&&u(83,.65,.06,"triangle",.75))},door(){u(440,.18,.05,"sine",.55)},crash(h=1){u(70,.55,.16*h,"sawtooth",.4),u(140,.3,.1*h,"square",.5),setTimeout(()=>u(1900,.18,.03,"triangle",.7),90)},horn(){u(392,.35,.07,"square",1),u(494,.35,.05,"square",1)},hit(){u(160,.12,.08,"square",.6)},pickup(){u(220,.09,.04,"sine",1.05)}}}var E0=yn(()=>{});function yb(i){if(!pd.has(i)){let e=_b.load(i);e.colorSpace=gt,e.anisotropy=8,pd.set(i,e)}return pd.get(i)}function md(i,e,t,n,s,r,a,o=0,l=!1,c=.18){let u=yb(e),h=new ut({map:u,alphaTest:l?.5:0,side:en,roughness:.7,emissive:16777215,emissiveMap:u,emissiveIntensity:c}),f=new Xe(new Nn(r,a),h);return f.position.set(t,n,s),f.rotation.y=o,f.userData.noCollider=!0,f.castShadow=!1,i.add(f),f}function vb(i,e,t,n,s,r){let a=document.createElement("canvas");a.width=512,a.height=768;let o=new Ei(a);o.colorSpace=gt,o.anisotropy=8;let l=a.getContext("2d"),c=(m,_)=>{let v=l.createLinearGradient(0,0,0,768);if(v.addColorStop(0,"#a32b2b"),v.addColorStop(1,"#6d1616"),l.fillStyle=v,l.fillRect(0,0,512,768),l.fillStyle="#f7efe4",l.fillRect(18,18,476,732),l.fillStyle="#8c2424",l.fillRect(30,30,452,708),m&&l.drawImage(m,106,60,300,151),_){let M=Math.min(420/_.width,260/_.height);l.drawImage(_,256-_.width*M/2,300,_.width*M,_.height*M)}l.fillStyle="#fbf3e8",l.textAlign="center",l.font="bold 40px system-ui",l.fillText(e[0].toUpperCase(),256,640,440),l.font="24px system-ui",l.fillText("From Gully to Globe  \u2022  wearnaaw.com",256,690,440),o.needsUpdate=!0},u=null,h=null;c();let f=new Image;f.onload=()=>{u=f,c(u,h)},f.src="assets/naaw/logo-white.png";let d=new Image;d.onload=()=>{h=d,c(u,h)},d.src="assets/naaw/cut/"+e[3]+".png";let p=new tt;p.position.set(t,n,s),p.rotation.y=r,i.add(p);let x=new Xe(new mn(1.42,2.05,.06),new ut({color:2763306,metalness:.6,roughness:.35}));x.userData.noCollider=!0,p.add(x);let g=new Xe(new Nn(1.3,1.95),new ut({map:o,emissive:16777215,emissiveMap:o,emissiveIntensity:.35,roughness:.5}));return g.position.z=.035,g.userData.noCollider=!0,p.add(g),p}function Mb(i){return i/60%24}function R0(i,e,t,n){let r=(E,S)=>E+","+S,a=(E,S)=>[Math.round(E/2),Math.round(S/2)],[o,l]=a(e.g.position.x,e.g.position.z),[c,u]=a(t,n),h=(E,S)=>Go(i.buildingRects,E*2,S*2);function f(E,S){for(let A=0;A<=4;A++)for(let y=-A;y<=A;y++)for(let w=-A;w<=A;w++)if(h(E+y,S+w))return[E+y,S+w];return[E,S]}[o,l]=f(o,l),[c,u]=f(c,u);let d=[{a:o,b:l,c:0,f:Math.hypot(c-o,u-l)}],p=new Map([[r(o,l),0]]),x=new Map,g=new Set,m=null,_=0;for(;d.length&&_++<5e3;){d.sort((A,y)=>y.f-A.f);let E=d.pop(),S=r(E.a,E.b);if(!g.has(S)){if(g.add(S),E.a===c&&E.b===u){m=S;break}for(let[A,y]of[[1,0],[-1,0],[0,1],[0,-1]]){let w=E.a+A,L=E.b+y;if(!h(w,L))continue;let C=r(w,L),U=Math.abs(w*2)<7||Math.abs(L*2)<7?1.4:1,O=E.c+U;O>=(p.get(C)??1/0)||(p.set(C,O),x.set(C,S),d.push({a:w,b:L,c:O,f:O+Math.hypot(w-c,L-u)}))}}}if(!m)return[{x:t,z:n}];let v=[],M=m;for(;M&&M!==r(o,l);){let[E,S]=M.split(",").map(Number);v.push({x:E*2,z:S*2}),M=x.get(M)}return v.reverse(),v.push({x:t,z:n}),v}function wb(i,e){let[t,n,s,r,a,o]=i.profile,l=Mb(e),c=i.seed%5*.11;return l<6+c||l>22.3+c?{id:t,activity:"home"}:l<s-1?{id:a,activity:"breakfast"}:l<s?{id:n,activity:"commute"}:l>=12+i.seed%4*.32&&l<13.1+i.seed%4*.32?{id:a,activity:"lunch"}:l<r?i.seed%5===0&&l>=14&&l<16?{id:o,activity:"shopping"}:{id:n,activity:"work"}:l<r+1.7?{id:o,activity:"shopping"}:l<21.25?{id:i.seed%3===0?"seafront":"park",activity:"evening"}:{id:t,activity:"return"}}function Ah(i,e,t,n,s=14999248,r=0,a=1){if(lr("CraftSneaker")){let d=Wo(s,a,!1);return d.rotation.y=r,d.position.set(e,t,n),i.add(d),d}let o=new tt;o.position.set(e,t,n),o.rotation.y=r,o.scale.setScalar(a),i.add(o);let l=me(s,.7),c=me(15789538,.85),u=me(s===14999248?4150604:15656919),h=new Kr;h.moveTo(-.32,.11),h.lineTo(-.33,.25),h.quadraticCurveTo(-.29,.39,-.19,.39),h.quadraticCurveTo(-.115,.35,-.08,.285),h.quadraticCurveTo(.08,.24,.18,.2),h.quadraticCurveTo(.34,.19,.35,.12),h.lineTo(-.32,.11);let f=new uo(h,{depth:.185,bevelEnabled:!0,bevelSegments:3,steps:1,bevelSize:.038,bevelThickness:.035,curveSegments:12});f.translate(0,0,-.0925),f.rotateY(-Math.PI/2),Ke(o,f,l,0,0,0),Ke(o,ft,c,0,.072,0,.29,.144,.73),Ke(o,ft,ur,0,.018,0,.27,.032,.69),Ke(o,ft,u,0,.195,-.295,.263,.06,.08),Ke(o,ft,ur,0,.365,-.17,.14,.022,.14);for(let d=0;d<5;d++)K(o,Xo,0,.29-d*.019,-.075+d*.047,.16,.013,.018,!1);for(let d of[-1,1]){let p=K(o,u,d*.128,.196,.025,.013,.034,.14,!1);p.rotation.x=-.25*d}return o}function Tb(i,e,t,n=.76){let s=Rt("CafeTable",i,e,0,t);if(s)return s.scale.set(n/.69,1,n/.69),s;yt(i,Rh,e,.74,t,n,.09),yt(i,nn,e,.34,t,.09,.65),yt(i,nn,e,.03,t,.34,.06)}function P0(i,e,t,n=0){let s=Rt("CafeChair",i,e,0,t,1,n);if(s)return s;let r=new tt;r.position.set(e,0,t),r.rotation.y=n,i.add(r),Ke(r,ft,Rh,0,.46,0,.53,.11,.52),Ke(r,ft,me(6320220),0,.83,-.21,.5,.52,.08);for(let a of[-.19,.19])for(let o of[-.18,.18])yt(r,nn,a,.22,o,.025,.42)}function L0(i,e,t,n=2.8,s=2.2,r=.52,a=0){let o=new tt;o.position.set(e,0,t),o.rotation.y=a,i.add(o);let l=Rt("RetailShelf",o);if(l)return l.scale.set(n/2.84,1,r/.58),o;for(let c=.25;c<s;c+=.57)K(o,Rh,0,c,0,n,.08,r);for(let c of[-n/2,n/2])K(o,va,c,s/2,0,.06,s,r);return o}function Ps(i,e,t,n,s){i.push({x:e,z:t,w:n,d:s})}function Ls(i,e,t,n,s,r,a,o){let l=new Xe(new Ss(.47,.61,28),new cn({color:o==="exit"?16766364:10938041,transparent:!0,opacity:.8,side:en}));l.rotation.x=-Math.PI/2,l.position.set(r,.022,a),i.add(l),e.push({id:t,label:n,sub:s,x:r,z:a,kind:o})}function Eb(i,e,t,n){let s=230+n*45,r=0,a=new tt;a.position.set(s,0,r),i.add(a),a.visible=!1,t.room={group:a,cx:s,cz:r,w:t.width,d:t.depth,rects:[],points:[],shoppers:[]};let o=t.room,l=o.w,c=o.d,u=me(t.theme),h=t.type==="shoe"||t.type==="experience",f=h?me(16118250,.82):xb,d=fa("#c6bda8","tile");d.repeat.set(5,6);let p=Ut(t.type==="experience"?9603192:11577754,{map:d,bumpMap:d,bumpScale:.013,roughness:.72});K(a,p,0,-.06,0,l,.12,c,!1),K(a,me(14801611),0,4.06,0,l,.13,c,!1),K(a,u,0,2,c/2,l,4,.22),K(a,f,-l/2,2,0,.22,4,c),K(a,f,l/2,2,0,.22,4,c);let x=c/-2;K(a,f,-l/4-.7,2,x,l/2-1.4,4,.22),K(a,f,l/4+.7,2,x,l/2-1.4,4,.22),K(a,u,0,3.65,x,3,.7,.25);let g=t.type==="experience"||t.type==="shoe"?"#edf2e6":"#f3e6c8";if(h){md(a,"assets/naaw/logo-white.png",0,3,c/2-.13,3.4,3.4*429/853,Math.PI,!0,.35);for(let S of[-1,1])md(a,"assets/naaw/logo-red.png",S*(l/2-.13),3.15,-c*.2,2.2,2.2*429/853,S*-Math.PI/2,!0,.25);K(a,u,0,.06,0,l-.6,.012,.9,!1)}else Ft(a,t.brand,t.type==="experience"?"DESIGN \u2022 TRY \u2022 FEEL THE CITY":t.type==="shoe"?"ORIGINAL SNEAKER RETAIL":t.type==="mall"?"FASHION \xB7 LIFESTYLE \xB7 FOOD":t.type==="cafe"?"FRESHLY BREWED":"LOCAL EVERYDAY ESSENTIALS",0,2.85,c/2-.16,Math.min(l-2,12),1.45,Math.PI,"#273a32",g);for(let S of[-l*.27,0,l*.27])for(let A=-c*.33;A<c*.48;A+=4)K(a,va,S,3.83,A,.75,.1,.2,!1),K(a,Ut(16774361,{emissive:16768926,emissiveIntensity:.8}),S,3.73,A,.3,.13,.18,!1);let m=new ii(16772310,45,22,1.4);m.position.set(0,3.5,0),a.add(m);let _=l/2-2.7,v=c/2-3;Rt("CheckoutCounter",a,_,0,v)||(Ke(a,ft,u,_,.6,v,3.6,1.2,1.1),Ke(a,ft,Rh,_,1.23,v,3.8,.15,1.25),K(a,ur,_-.65,1.52,v,.55,.45,.12),K(a,va,_-.65,1.3,v,.45,.08,.4),K(a,ur,_+.65,1.34,v,.24,.13,.38)),Ps(o.rects,s+_,r+v,3.8,1.3),Ls(a,o.points,t.id+"-counter","Checkout","Browse items or buy with game cash",_,v-1.9,"counter"),Ls(a,o.points,t.id+"-exit","Exit to street","Return to the neighbourhood",0,x+1.1,"exit");let M=da(a,{shirt:t.type==="experience"?2372909:7373689,pants:3948604,skin:11828311,hairLong:!0,height:1.03});M.g.position.set(_,0,v+1.15),M.g.rotation.y=Math.PI;let E={...M,name:t.staff,role:t.type==="cafe"?"Barista":t.type==="experience"?"NAAW experience guide":t.type==="shoe"?"NAAW sneaker specialist":"Retail associate",id:t.id+"-staff",indoor:t.id,baseX:s+_,baseZ:r+v+1.15,seed:100+n,say:"",sayUntil:0,local:!0,activity:"Assisting customers"};if(i.attach(M.g),E.g.visible=!1,e.npcs.push(E),t.room.staff=E,t.type==="shoe"||t.type==="experience"){let S=0;for(let A of[-1,1])for(let y=-c*.34;y<c*.35;y+=3.5){let w=L0(a,A*(l/2-1),y,2.9,2.45,.62,Math.PI/2);for(let L of[.38,.95,1.52,2.08])for(let C of[-.93,0,.93]){let U=t.items[S++%t.items.length];if(U[3]){let O=rs(U[3],.6);O.rotation.y=Math.PI/2+.32,O.position.set(C,L+.012,0),w.add(O)}else Ah(w,C,L+.04,0,U[2],Math.PI*.5,.85)}Ps(o.rects,s+A*(l/2-1),r+y,.75,3)}for(let A of[-2.7,2.7]){if(Ke(a,ft,u,A,.61,0,2.6,1.22,2.2),K(a,Xo,A,1.25,0,2.7,.08,2.3),t.items[0][3])for(let[y,w,L]of[[A<0?0:2,-.62,.5],[A<0?1:3,.55,-.7]]){let C=o0(t.items[y][3],.5);C.position.set(A+w,1.29,0),C.rotation.y=L,a.add(C)}else Ah(a,A-.62,1.29,0,t.items[0][2],.2,1.45),Ah(a,A+.52,1.29,0,t.items[1][2],-.3,1.45);Ps(o.rects,s+A,r,2.8,2.4)}if(t.type==="experience"){Ke(a,ft,Xo,-3.5,.4,-4.5,3.7,.8,1.2),K(a,ur,-3.5,.77,-5.05,3.7,.42,.18),Ps(o.rects,s-3.5,r-4.5,3.8,1.3);let A=Rt("ShoeDisplay",a,0,0,4.5,1,0);if(A?A.scale.set(2.1,1,2.4):Ke(a,ft,u,0,.65,4.5,2.9,1.3,2.9),t.items[2][3]){let y=rs(t.items[0][3],1.25);y.position.set(0,1.33,4.5),y.rotation.y=Math.PI/2+Math.PI/6,a.add(y)}else Ah(a,0,1.33,4.5,t.items[2][2],Math.PI/6,2.25);Ps(o.rects,s,r+4.5,3,3),Ft(a,"NAAW STUDIO","MATERIAL \u2022 COMFORT \u2022 PERSONAL STYLE",-l/2+.15,2.6,3.8,7,1.4,Math.PI/2,"#21352c","#eee6cf"),Ft(a,"TRY-ON LOUNGE","Find your everyday fit",-2.8,2.2,c/2-.18,5,1,Math.PI,"#24392c","#e3d5af"),Ft(a,"wearnaaw.com","INSTAGRAM  @naaw_official",l/2-.15,2.85,-5.5,6.5,1.35,-Math.PI/2,"#20352c","#f4eadb"),Ls(a,o.points,t.id+"-online","NAAW online","Website & Instagram",5.2,-5.5,"brand"),Ls(a,o.points,t.id+"-experience","Experience table","Try a sneaker, explore materials",0,2,"experience"),Ls(a,o.points,t.id+"-try","Try-on lounge","Choose your sneaker size",-3.5,-2.5,"try")}else Ls(a,o.points,t.id+"-try","Sneaker display","Inspect and try a pair",0,-2.3,"try")}else if(t.type==="cafe"){for(let S of[-l*.26,l*.13])for(let A of[-3.8,.4,4.6])Tb(a,S,A,.7),P0(a,S-.95,A,Math.PI/2),P0(a,S+.95,A,-Math.PI/2),Rt("CoffeeCup",a,S,.78,A)||yt(a,Xo,S,.87,A,.1,.22),Ps(o.rects,s+S,r+A,1.5,1.45);for(let S=0;S<3;S++)yt(a,va,_-.7+S*.38,1.55,v+.23,.13,.48);if(!Rt("EspressoMachine",a,_-.5,1.31,v+.2,1,Math.PI)){Ke(a,ft,ur,_-.5,1.73,v+.38,1.35,.85,.57);for(let S=-.45;S<=.45;S+=.45)yt(a,va,_+S,1.3,v-.1,.065,.2)}Ft(a,"COFFEE BAR","Espresso \xB7 filter \xB7 cold brew",_,2.2,c/2-.18,4.8,.85,Math.PI,"#233a30","#f5e4c8"),Ls(a,o.points,t.id+"-seat","Window seating","Sit and enjoy a coffee",-l*.26,-1.8,"seat")}else{for(let S of[-1,1])for(let A=-c*.36;A<c*.38;A+=6.4){let y=S*(l/2-3.15);K(a,u,y,1.2,A,.18,2.4,5.5,!1);let w=L0(a,y-S*1,A,4.7,2.3,.85,Math.PI/2);for(let L of[.35,.93,1.51,2.07])for(let C of[-1.7,-.53,.55,1.62]){let U=t.items[Math.abs(Math.floor(C*4+L*10))%t.items.length];Rt("FoldedGarment",w,C,L+.04,0,1,0,{"Clothing tint":U[2]})||Ke(w,ft,me(U[2]),C,L+.13,0,.56,.24,.47,!1)}Ps(o.rects,s+y-S,r+A,1,4.9),Ft(a,S===1?"LIFESTYLE":"FASHION",t.type==="market"?"LOCAL GOODS":"RETAIL BAY",y-S*.3,2.9,A,4.2,1,-S*Math.PI/2,"#e1c99d","#26382d")}for(let S of[-3,4])Rt("MallPlanter",a,0,0,S)||(Ke(a,ft,Xo,0,.48,S,3.4,.96,2.1),yt(a,me(5600845),0,1.35,S,.44,.8),Nt(a,cd[0],0,1.8,S,.68,.65,.68)),Ps(o.rects,s,r+S,3.5,2.2);Ls(a,o.points,t.id+"-browse","Shopping aisle","Browse shops and products",0,-5,"browse")}for(let S=0;S<(t.type==="mall"?5:3);S++){let A=da(i,{shirt:[10457720,5011314,10382696,6652578,12363654][S],pants:3752511,skin:[10971974,12157276,12684131][S%3],hairLong:S%2===0,build:.95}),y=s+(S%2?1.65:-1.65),w=r-c/2+3+S*2.2;A.g.position.set(y,0,w),A.g.visible=!1;let L={...A,name:["Isha","Ved","Anika","Nirav","Rohan"][S],role:"Customer",id:t.id+"-customer"+S,indoor:t.id,baseX:y,baseZ:w,seed:150+S,activity:"Browsing",say:"",sayUntil:0,local:!0,walkDir:S%2?1:-1};e.npcs.push(L),o.shoppers.push(L)}return o.points.forEach(S=>{S.x+=s,S.z+=r,S.store=t.id}),o.enter={x:s,z:r-c/2+2.4},o.exit={x:s,z:r-c/2+1.1},o}function N0(i,e){let t=e.city,n=Ut(9207921,{map:fa("#8b8378","tile")}),s=me(7830124);for(let a of[-43,56])for(let o of[-38.5,37])K(t,n,a,.05,o,a<0?73:51,.1,4.3,!1),K(t,s,a,.12,o-2.2,a<0?73:51,.14,.2,!1),K(t,s,a,.12,o+2.2,a<0?73:51,.14,.2,!1);for(let a of[-36.5,42,-12.7])K(t,n,a,.045,-25,3.5,.09,38,!1),K(t,n,a,.045,25,3.5,.09,32,!1);for(let a of[-38,37])for(let o of[-66,-36,-14,35,58,77])yt(t,nn,o,2.2,a-1.9,.055,4.4),K(t,nn,o,4.36,a-1.45,.13,.1,.93),K(t,Ut(16772027,{emissive:16765056,emissiveIntensity:.15}),o,4.25,a-1.02,.36,.11,.6,!1);for(let a of Ma){let o=a.z+(a.z<0?-1.1:1.1),l=a.z<0?1:-1,c=me(a.theme);if(!Rt(a.type==="cafe"?"CafeFront":a.type==="shoe"||a.type==="experience"?"NaawFront":"MallFront",t,a.x,0,o,1,l===1?0:Math.PI)){K(t,c,a.x,1.55,o,6.2,3.1,.4),K(t,ga,a.x,1.08,o+l*.25,1.75,2.16,.09);for(let d of[-2.02,2.02])K(t,ma,a.x+d,1.17,o+l*.255,2.05,2.12,.08)}let h=a.type==="shoe"||a.type==="experience";if(Ft(t,a.brand,a.type==="experience"?"EXPERIENCE CENTRE":a.type==="shoe"?"SNEAKER STORE":a.type==="cafe"?"COFFEE SHOP":a.type==="mall"?"MALL & FOOD COURT":"SHOPPING CENTRE",a.x,2.77,o+l*.43,5.95,.52,l===1?0:Math.PI,h?"#8c2424":"#23392f",h?"#fbf6ee":"#f2e7d0"),h){md(t,"assets/naaw/logo-patch.jpg",a.x,3.75,o+l*.5,1.9,1.9*578/1024,l===1?0:Math.PI,!1,.3);for(let[d,p]of[[-2.25,0],[2.25,1]])vb(t,a.items[p],a.x+d,1.55,o+l*.47,l===1?0:Math.PI)}let f=new Xe(new Ss(.52,.66,30),new cn({color:16764555,side:en,transparent:!0,opacity:.85}));f.rotation.x=-Math.PI/2,f.position.set(a.x,.27,a.z),t.add(f),Eb(i,e,a,Ma.indexOf(a))}let r=[];for(let[a,o,l,c,u,h]of[["car-lux",-48,-5.2,2108212,"Premium sedan","lux"],["car-rental",48,5.3,14212827,"Luxury SUV","rental"],["car-sport",-66,5.4,9980985,"Sport saloon","rental"]]){let f=_h(t,u.includes("SUV")?2:1,c);if(f.position.set(o,.045,l),f.rotation.y=Math.PI/2,u.includes("SUV")?f.scale.set(1.08,1.06,1.12):u.includes("Sport")&&f.scale.set(1.03,.86,1.13),!f.userData.assetName){K(f,va,0,.52,1.84,1.1,.27,.05,!1);for(let d=-.41;d<=.42;d+=.17)K(f,ur,d,.52,1.87,.055,.24,.045,!1);K(f,ma,0,1.49,-.2,1.08,.025,1.3,!1)}r.push({id:a,g:f,label:u,owner:h,heading:Math.PI/2,speed:0,len:3.85})}e.npcs.filter(a=>!a.indoor).forEach((a,o)=>{let l=bb[o];a.profile=l?[l[1],l[2],l[3],l[4],l[5],l[6]]:[C0[o%3],"poorWork",8,17,"coffee2","mall1"],a.activity="Out and about",a.path=[],a.targetId=null,a.idle=0});for(let a=0;a<I0.length;a++){let o=C0[a%3],l=D0(o),c=da(t,{shirt:[9994076,6650768,7438952,10383464,9080199][a%5],pants:[4543322,3751491,7431767][a%3],skin:[10709581,11829338,12815208,9724740][a%4],hairLong:a%3===1,bag:a%4===0,height:.95+a%4*.033}),u=l.x+(a%5-2)*1.2,h=l.z+(l.z>0?-1:1)*.6;c.g.position.set(u,.24,h),e.npcs.push({...c,id:"living-"+a,name:I0[a],role:["Student","Retail assistant","Office worker","Designer","Resident"][a%5],profile:[o,["station","poorWork","midWork","luxWork"][a%4],8+a%3,15+a%5,["coffee1","coffee2","coffee3"][a%3],["naawExperience","naawSneakers","mall1","mall2","bazaarCentre"][a%5]],baseX:u,baseZ:h,seed:30+a,activity:"Out and about",path:[],targetId:null,say:"",sayUntil:0,idle:0})}return e.stores=Ma,e.vehicles=r,e.indoor=null,e}function qo(i,e){for(let t of Ma){let n=t.id===e;t.room.group.visible=n,t.room.staff.g.visible=n,t.room.shoppers.forEach(s=>s.g.visible=n)}return i.indoor=e?os(e):null,i.city.visible=!e,i.indoor}function vi(i,e,t){if(!i.indoor)return Go(i.buildingRects,e,t);let n=i.indoor.room;return Math.abs(e-n.cx)>n.w/2-.45||Math.abs(t-n.cz)>n.d/2-.45?!1:!n.rects.some(s=>Math.abs(e-s.x)<s.w/2+.35&&Math.abs(t-s.z)<s.d/2+.35)}function gd(i){return i.indoor?i.indoor.room.points:Jt}function U0(i,e,t,n,s,r,a){if(e.indoor){if(i.indoor?.id!==e.indoor)return e.g.visible=!1,0;let E=os(e.indoor);if(e.g.visible=!e.walkDir||Ch(E,t)&&(Math.floor(t/75)+e.seed)%5!==0,!e.g.visible)return 0;if(r)return e.activity="Talking to you",0;if(e.local&&e.walkDir&&e.sayUntil<a){let S=e.g.position.z+e.walkDir*.54*n;if(vi(i,e.g.position.x,S)&&Math.abs(S-e.baseZ)<2.8)return e.g.position.z=S,e.g.rotation.y=e.walkDir>0?0:Math.PI,.54;e.walkDir*=-1}return 0}if(!e.profile)return e.g.visible=!0,0;let o=wb(e,t);if(r)return e.g.visible=!0,e.activity="Talking to you",0;let l=D0(o.id);if(!l)return 0;e.activity=Sb[o.activity];let c=l.x+(e.seed%5-2)*.65,u=l.z+(l.z>=0?-1:1)*.55,h=e.g.position;if(e.targetId!==o.id&&(e.targetId=o.id,e.path=R0(i,e,c,u),e.lastRoutine=o.activity,e.idle=0),Math.hypot(h.x-c,h.z-u)<1.05||!e.path.length){if(e.g.visible=o.activity!=="home",o.activity==="home")return 0;let E=a*.12+e.seed;if(o.activity==="shopping"||o.activity==="lunch"){let S=c+Math.sin(E)*1.02,A=u+Math.cos(E)*.55;if(Go(i.buildingRects,S,A)){let y=S-h.x,w=A-h.z,L=Math.hypot(y,w);if(L>.08)return h.x+=y/L*Math.min(L,n*.37),h.z+=w/L*Math.min(L,n*.37),e.g.rotation.y=Math.atan2(y,w),.37}}return 0}if(e.g.visible=!0,e.sayUntil>a)return 0;let d=e.path[0],p=d.x-h.x,x=d.z-h.z,g=Math.hypot(p,x);if(g<.3)return e.path.shift(),0;let m=.9+e.seed%4*.1,_=Math.min(g,n*m),v=h.x+p/g*_,M=h.z+x/g*_;return Go(i.buildingRects,v,M)?(h.x=v,h.z=M,e.g.rotation.y=Math.atan2(p,x),m):(e.idle+=n,e.idle>2&&(e.path=R0(i,e,c,u),e.idle=0),0)}var ur,Rh,Xo,va,xb,A0,_b,pd,R2,Ma,os,Ch,ba,C0,bb,I0,Sb,D0,F0=yn(()=>{Zn();oa();Sh();hd();ko();vh();ur=me(2172963),Rh=me(10912088),Xo=me(15524812),va=me(10855322,.35,.65),xb=me(12760996),A0=[["NAAW Zari Red",3299,11024947,"naaw-zari-red"],["NAAW Neelkanth",3499,1976387,"naaw-neelkanth"],["NAAW Rooh",3299,12619122,"naaw-rooh"],["NAAW Kantha Blue",2999,2042436,"naaw-kantha-blue"],["NAAW Kantha Tan",2999,9788220,"naaw-kantha-tan"],["NAAW Kantha Olive Green",2999,4145443,"naaw-kantha-olive-green"],["NAAW Kantha Chocolate Brown",2999,4732205,"naaw-kantha-chocolate-brown"],["NAAW Zari Denim",3299,3227730,"naaw-zari-denim"],["NAAW Zari Mocha Brown",3299,5914676,"naaw-zari-mocha-brown"],["NAAW Chikankari Purple",3299,4008555,"naaw-chikenkadi-purple"]],_b=new mi,pd=new Map;R2={"naaw-zari-red":245/118,"naaw-neelkanth":275/134,"naaw-rooh":264/128,"naaw-kantha-blue":282/119,"naaw-kantha-tan":230/116,"naaw-kantha-olive-green":255/113,"naaw-kantha-chocolate-brown":246/124,"naaw-zari-denim":242/113,"naaw-zari-mocha-brown":245/112,"naaw-chikenkadi-purple":242/114};Ma=[{id:"naawSneakers",x:-25,z:-10.4,label:"NAAW Sneakers",sub:"Sneaker retail store",kind:"store",district:"Bandra West",type:"shoe",from:10,to:22,width:16,depth:19,brand:"NAAW",theme:9184292,staff:"Zoya",items:A0},{id:"naawExperience",x:52,z:-10.4,label:"NAAW Experience Centre",sub:"Try \xB7 design \xB7 discover",kind:"store",district:"BKC",type:"experience",from:10,to:22,width:21,depth:24,brand:"NAAW EXPERIENCE",theme:9184292,staff:"Aisha",items:A0},{id:"coffee1",x:-66,z:-10.6,label:"Arabian Bean Coffee",sub:"Espresso & speciality coffee",kind:"store",district:"Bandra West",type:"cafe",from:7,to:23,width:14,depth:16,brand:"ARABIAN BEAN",theme:7099205,staff:"Ananya",items:[["Espresso",110,6705221],["Cappuccino",180,12423008],["Iced coffee",210,13349788],["Veg sandwich",160,11444340]]},{id:"coffee2",x:14.5,z:11.4,label:"Local Grounds Caf\xE9",sub:"Filter coffee \xB7 breakfast",kind:"store",district:"Dadar",type:"cafe",from:6,to:22,width:14,depth:15,brand:"LOCAL GROUNDS",theme:4615254,staff:"Riya",items:[["Filter coffee",65,5584935],["Masala chai",30,8478787],["Idli plate",95,14865590],["Cold brew",175,8679513]]},{id:"coffee3",x:70,z:-10.5,label:"Harbour Roast",sub:"Coffee & bakery",kind:"store",district:"Lower Parel",type:"cafe",from:7,to:23,width:14,depth:16,brand:"HARBOUR ROAST",theme:4349031,staff:"Dev",items:[["Americano",135,5981749],["Latte",190,14269588],["Croissant",135,14394985],["Mocha",210,8675658]]},{id:"mall1",x:70,z:11.1,label:"Mumbai Central Plaza",sub:"Shopping mall \xB7 food court",kind:"store",district:"Lower Parel",type:"mall",from:10,to:22,width:28,depth:30,brand:"MUMBAI CENTRAL PLAZA",theme:5599606,staff:"Kunal",items:[["Casual T-shirt",599,8755370],["Jeans",1499,5535115],["Sunglasses",499,4276542],["Food court meal",250,13280101]]},{id:"mall2",x:-65,z:11.4,label:"Westside Galleria Mall",sub:"Fashion \xB7 lifestyle \xB7 cinema",kind:"store",district:"Mumbai seafront",type:"mall",from:10,to:22,width:28,depth:30,brand:"WESTSIDE GALLERIA",theme:6708096,staff:"Mira",items:[["Cotton shirt",999,13090219],["Canvas bag",749,9868409],["Cinema ticket",280,14207397],["Food court thali",160,14199143]]},{id:"bazaarCentre",x:-25,z:11.25,label:"Dadar Shopping Centre",sub:"Everyday essentials \xB7 local shops",kind:"store",district:"Dadar",type:"market",from:8,to:22,width:22,depth:21,brand:"DADAR SHOPPING CENTRE",theme:9333317,staff:"Nilesh",items:[["Grocery bag",320,10984047],["Cotton socks",120,14275013],["Umbrella",250,7765646],["Phone charger",399,13222061]]}];Jt.push(...Ma);os=i=>Ma.find(e=>e.id===i),Ch=(i,e)=>e/60>=i.from&&e/60<i.to,ba=()=>{let i=new Date(Date.now()+198e5);return{minutes:i.getUTCHours()*60+i.getUTCMinutes()+i.getUTCSeconds()/60,date:i.toISOString().slice(0,10)}};C0=["luxHome","midHome","poorHome"],bb=[["Anita Tai","poorHome","chai",6,15,"bazaarCentre","park"],["Rafiq","poorHome","poorWork",8,18,"coffee2","bazaarCentre"],["Meera","luxHome","luxWork",9,18,"coffee1","naawExperience"],["Vikram","midHome","station",8,17,"coffee2","mall1"],["Kabir","poorHome","poorWork",9,17,"chai","mall2"],["Neha","midHome","midWork",9,18,"coffee3","naawSneakers"],["Sameer","poorHome","poorWork",8,16,"coffee2","bazaarCentre"],["Pooja","luxHome","luxWork",10,18,"coffee1","naawExperience"],["Aarav","luxHome","luxWork",9,17,"coffee1","mall2"],["Sana","midHome","station",8,15,"coffee3","naawSneakers"],["Deepak","poorHome","station",7,19,"chai","mall1"],["Reena","midHome","midWork",10,19,"coffee3","mall1"],["Ishaan","poorHome","poorWork",8,17,"coffee2","bazaarCentre"],["Arjun","midHome","midWork",9,18,"coffee3","mall1"],["Farah","midHome","station",8,15,"coffee2","naawExperience"]],I0=["Nikhil","Priya","Omkar","Mansi","Zain","Tara","Sahil","Nisha","Aman","Ira","Yusuf","Simran","Jay","Avni","Rohan","Zara"],Sb={home:"At home",commute:"On the way to work",breakfast:"Getting breakfast",work:"Working",lunch:"Lunch break",shopping:"Visiting shops",evening:"Evening walk",return:"Heading home"},D0=i=>Jt.find(e=>e.id===i)});var iS=fg(()=>{Zn();oa();ed();r0();w0();Sh();E0();ko();vh();F0();var oe=i=>document.getElementById(i),mt=(i,e)=>oe(i).classList.toggle("hidden",!e),Cn={lux:{title:"Luxury life",area:"Bandra West",home:"luxHome",work:"luxWork",money:2e5,wage:5400,rent:2330,job:"Brand strategist",desc:"A sea-view home, career in BKC, and expensive responsibilities."},mid:{title:"Middle-class life",area:"Andheri",home:"midHome",work:"midWork",money:35e3,wage:1600,rent:767,job:"Office executive",desc:"A rented apartment, commuting, work and family responsibilities."},poor:{title:"Low-income life",area:"Dharavi",home:"poorHome",work:"poorWork",money:2800,wage:690,rent:277,job:"Shop assistant",desc:"A modest room, small budget, community and room to grow."}},kt=i=>"\u20B9"+Math.round(i).toLocaleString("en-IN"),Hi=(i,e=0,t=100)=>Math.min(t,Math.max(e,i)),zi=i=>String(i).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),Y0="mumbai-3d-life-v1",bn=null;try{bn=JSON.parse(localStorage.getItem(Y0)||"null"),Cn[bn?.path]||(bn=null)}catch{}var Ds="mid",F=null,qt=null,An=0,kn=!1,oi=!1,lt=null,wa=!1,Aa="third",sn=null,Ot=new Set,Sa=null,xn=Math.PI/2,Ko=.13,ls=0,O0,xd=0,_d=0,Ih=0,Rn=0,k0=3,Bt,rn,Ln,X,fn,bd,ai,Xt=null,rt=null,Zo={distance:0,clear:!0,blocked:!1},mr=T0(),Ta={x:0,y:0},Yo=matchMedia("(pointer: coarse)").matches;/[?&]qa\b/.test(location.search)&&(window.__qa={get world(){return X},get state(){return F},get camera(){return Ln},get boom(){return Zo},get driving(){return qt},keys:()=>Ot});var G2=new P,$t=new P,W2=new P,X2=new P,Ea=new Map,Ab=oe("labels");function Ph(i,e,t=!1,n=""){let s=document.createElement("div");s.className="world-label"+(t?" marker "+n:"");let r=document.createElement("div");r.className="say hidden";let a=document.createElement("span");a.textContent=e,s.append(r,a),Ab.append(s);let o={el:s,bubble:r,title:a};return Ea.set(i,o),o}async function Rb(){try{Bt=new ih({antialias:!0,alpha:!1,powerPreference:"high-performance"}),Bt.setPixelRatio(Math.min(window.devicePixelRatio,Yo?1:1.35)),Bt.setSize(innerWidth,innerHeight),Bt.shadowMap.enabled=!0,Bt.shadowMap.autoUpdate=!1,Bt.shadowMap.needsUpdate=!0,Bt.shadowMap.type=oc,Bt.toneMapping=To,Bt.toneMappingExposure=1.04,Bt.outputColorSpace=gt,oe("viewport").append(Bt.domElement)}catch(r){console.error(r),mt("fatal",!0);return}rn=new $i,rn.background=new Le(12111306),rn.fog=new Xa(10266536,.009),Ln=new Vt(58,innerWidth/innerHeight,.065,240),bd=new Qs(14083563,7628378,1.2),rn.add(bd),fn=new Di(16768704,3.15),fn.position.set(-30,58,27),fn.castShadow=!0,fn.shadow.mapSize.set(Yo?1024:2048,Yo?1024:2048),fn.shadow.camera.left=-28,fn.shadow.camera.right=28,fn.shadow.camera.top=28,fn.shadow.camera.bottom=-28,fn.shadow.camera.near=1,fn.shadow.camera.far=165,fn.shadow.normalBias=.022,fn.shadow.bias=-15e-5,rn.add(fn),rn.add(fn.target);let i=new sa(Bt),e=new ph;rn.environment=i.fromScene(e,.045).texture,rn.environmentIntensity=.46,e.dispose(),i.dispose(),oe("newGame").disabled=!0,oe("loadProgress").textContent="Loading Blender model packs\u2026",await $m((r,a)=>{oe("loadProgress").textContent="Loading Blender model packs "+r+"/"+a}),oe("loadProgress").textContent="Building city\u2026",ai=x0(rn.environment),X=b0(rn,N0(rn,f0(rn)));for(let r of X.npcs)Ph(r.id,r.name);for(let r of Jt)Ph(r.id,r.label,!0,r.kind);for(let r of X.stores)for(let a of r.room.points)Ph(a.id,a.label,!0,a.kind);for(let r of X.vehicles)Ph(r.id,r.label,!0,"vehicle");X.player.g.position.set(-43,.24,-10.4),X.player.g.rotation.y=xn,cs(),Bt.domElement.addEventListener("pointerdown",r=>{r.button===0&&(Sa={x:r.clientX,y:r.clientY},Bt.domElement.setPointerCapture(r.pointerId))}),Bt.domElement.addEventListener("pointermove",r=>{if(!Sa)return;let a=r.clientX-Sa.x,o=r.clientY-Sa.y;if(Sa={x:r.clientX,y:r.clientY},Xt){ai.rotate(a,o);return}rt||(xn-=a*.0055,Ko=Hi(Ko+o*.004,-.25,.66))});for(let r of["pointerup","pointercancel","lostpointercapture"])Bt.domElement.addEventListener(r,()=>Sa=null);Bt.domElement.addEventListener("wheel",r=>{Xt&&(r.preventDefault(),oe("inspectZoom").value=ai.zoom(ai.getZoom()+r.deltaY*.0015))},{passive:!1}),Bt.domElement.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("resize",()=>{Ln.aspect=innerWidth/innerHeight,Ln.updateProjectionMatrix(),Bt.setSize(innerWidth,innerHeight)}),Cb(),oe("newGame").disabled=!1,oe("loadProgress").textContent=ch().errors.length?"Some 3D models could not load; fallback geometry enabled.":"",mt("loadProgress",ch().errors.length>0),new URLSearchParams(location.search).has("qa")&&nS();let t=new So,n=0;function s(){requestAnimationFrame(s);let r=Math.min(.045,t.getDelta());j0(r),(++n%(Yo?4:3)===0||Xt)&&(Bt.shadowMap.needsUpdate=!0),Xt?(ai.step(r,innerWidth,innerHeight),Bt.render(ai.scene,ai.camera)):Bt.render(rn,Ln)}s()}function Cb(){oe("pathGrid").innerHTML=Object.entries(Cn).map(([s,r])=>'<button class="path-card '+(s===Ds?"active":"")+'" data-path="'+s+'"><strong>'+r.title+"</strong><b>"+kt(r.money)+"</b><small>"+r.desc+"</small></button>").join(""),document.querySelectorAll("[data-path]").forEach(s=>s.onclick=()=>{Ds=s.dataset.path,document.querySelectorAll("[data-path]").forEach(a=>a.classList.toggle("active",a===s)),oe("newGame").textContent="Start "+Cn[Ds].title.toLowerCase();let r=Jt.find(a=>a.id===Cn[Ds].home);X.player.g.position.set(r.x+2.2,.24,r.z),xn=Math.PI/2,cs()}),oe("newGame").textContent="Start "+Cn[Ds].title.toLowerCase(),oe("newGame").onclick=()=>{let s=oe("name").value.trim()||"Player";bn?Wt("Start a new life?","This replaces your locally saved character.",[["Start new",()=>B0(s),!0],["Cancel",ot]]):B0(s)},bn&&mt("continueGame",!0),oe("continueGame").onclick=()=>Ib(),document.addEventListener("keydown",s=>{if(kn&&!lt&&!(s.target.matches&&s.target.matches("input,textarea"))&&/^Key[A-Z]$/.test(s.code)){Lh=(Lh+s.code.slice(3)).slice(-10);for(let r in tg)if(Lh.endsWith(r)){Lh="",ng(r);break}}if(s.target.matches("input,textarea")){s.code==="Escape"&&(s.target.blur(),lt&&Nh());return}if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space","KeyW","KeyA","KeyS","KeyD"].includes(s.code)&&s.preventDefault(),!s.repeat&&(Ot.add(s.code),!!kn)){if(Xt){(s.code==="Escape"||s.code==="KeyE")&&Md();return}if(rt){s.code==="Escape"&&rt.phase==="waiting"&&wd();return}s.code==="KeyE"&&H0(),s.code==="KeyF"&&Td(),s.code==="KeyV"&&V0(),s.code==="KeyM"&&W0(),s.code==="Escape"&&(lt?Nh():oi?ot():G0())}}),document.addEventListener("keyup",s=>Ot.delete(s.code)),window.addEventListener("blur",()=>Ot.clear()),document.querySelectorAll("[data-move]").forEach(s=>{let r=s.dataset.move;s.onpointerdown=a=>{a.preventDefault(),s.setPointerCapture(a.pointerId),Ot.add(r)};for(let a of["pointerup","pointercancel","lostpointercapture"])s.addEventListener(a,()=>Ot.delete(r))});let i=oe("joystick"),e=oe("joystickKnob"),t=null;function n(s){let r=i.getBoundingClientRect(),a=(s.clientX-r.left-r.width/2)/(r.width*.39),o=(s.clientY-r.top-r.height/2)/(r.height*.39),l=Math.max(1,Math.hypot(a,o));Ta={x:a/l,y:-o/l},e.style.transform="translate("+Ta.x*35+"px,"+-Ta.y*35+"px)"}i.onpointerdown=s=>{s.preventDefault(),t=s.pointerId,i.setPointerCapture(s.pointerId),n(s)},i.onpointermove=s=>{s.pointerId===t&&n(s)};for(let s of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(s,()=>{t=null,Ta={x:0,y:0},e.style.transform="translate(0,0)"});oe("audioToggle").onclick=async()=>{oe("audioToggle").textContent=await mr.toggle()?"\u266A Sound on":"\u266A Sound off"},oe("inspectClose").onclick=Md,oe("inspectZoom").oninput=s=>ai.zoom(Number(s.target.value)),oe("inspectSole").onclick=()=>ai.sole(),oe("inspectGrip").onclick=()=>ai.grip(),oe("inspectTry").onclick=()=>{Xt&&(X.player.shoeMat.color.setHex(Xt[2]),Xt[3]&&ua(X.player,Xt[3]),vt("mood",3),an("Inspected and tried a sample sneaker"),Md(),ht("Sample sneaker tried on"))},oe("railCancel").onclick=wd,oe("touchInteract").onclick=H0,oe("driveButton").onclick=Td,oe("camera").onclick=V0,oe("mapButton").onclick=W0,oe("journal").onclick=Yb,oe("pause").onclick=G0,oe("closeChat").onclick=Nh,oe("voice").onclick=()=>{wa=!wa,oe("voice").textContent=wa?"\u{1F50A} Voice on":"\u{1F50A} Voice",wa&&lt?.last&&$0(lt.last)},oe("chatForm").onsubmit=s=>{s.preventDefault();let r=oe("chatInput");r.value.trim()&&Q0(r.value.trim()),r.value=""}}function B0(i){let e=Cn[Ds],t=Jt.find(s=>s.id===e.home),n=ba();F={name:i,path:Ds,cash:e.money,day:1,time:n.minutes,clockMode:"live",liveDate:n.date,inventory:[],inside:null,lastStreet:null,rentals:{},energy:87,health:85,mood:75,skill:20,level:1,jobDay:0,earned:0,spent:0,debt:0,friends:{},log:[],x:t.x+2.2,z:t.z,visits:[],chats:0},xn=Math.PI/2,K0(),an("A new life begins in "+e.area+". Walk toward a person to say hello.")}function Ib(){F={...bn,friends:bn.friends||{},log:bn.log||[],visits:bn.visits||[],debt:bn.debt||0,clockMode:bn.clockMode||"live",liveDate:bn.liveDate||ba().date,inventory:bn.inventory||[],rentals:bn.rentals||{},inside:bn.inside||null},Ds=F.path,K0(),ht("Welcome back, "+F.name)}function K0(){if(rt=null,Xt=null,mt("railRide",!1),mt("inspection",!1),oi=!1,kn=!0,lt=null,qt=null,An=0,F.inside&&!os(F.inside)&&(F.inside=null),!Number.isFinite(F.x)||!Number.isFinite(F.z)){let e=Jt.find(t=>t.id===Cn[F.path].home);F.x=e.x,F.z=e.z,F.inside=null}qo(X,F.inside),F.clockMode==="live"&&Oh(),mt("modal",!1),mt("start",!1),mt("conversation",!1),Ot.clear(),X.player.g.position.set(F.x,F.inside?0:.24,F.z),!F.inside&&(Math.hypot(F.x-12,F.z-35)<4||Math.hypot(F.x-10.8,F.z+36)<4)&&(xn=-Math.PI/2),X.player.g.rotation.y=xn;let i=F.inventory?.filter(e=>e.equipped).pop();i&&(X.player.shoeMat.color.setHex(i.color),i.slug&&ua(X.player,i.slug)),cs(),on(),Jn(),ht("Welcome, "+F.name+"!")}function Jn(){if(F){F.x=X.player.g.position.x,F.z=X.player.g.position.z;try{bn=JSON.parse(JSON.stringify(F)),localStorage.setItem(Y0,JSON.stringify(bn))}catch{}}}function an(i){F&&(F.log.unshift("Day "+F.day+" \xB7 "+i),F.log=F.log.slice(0,70),Jn())}function ht(i){oe("notify").textContent=i,oe("notify").classList.add("show"),clearTimeout(O0),O0=setTimeout(()=>oe("notify").classList.remove("show"),2900)}function Pb(i){let e=Math.floor(i%1440);return String(Math.floor(e/60)).padStart(2,"0")+":"+String(e%60).padStart(2,"0")}function Oh(){if(!F||F.clockMode!=="live")return;let i=ba();if(F.liveDate&&F.liveDate!==i.date){let e=Math.min(30,Math.max(0,Math.round((Date.parse(i.date)-Date.parse(F.liveDate))/864e5)));for(let t=0;t<e;t++)Z0()}F.liveDate=i.date,F.time=i.minutes}function dr(i){if(F){if(F.clockMode==="live"){Oh(),on();return}for(F.time+=i;F.time>=1440;)F.time-=1440,Z0();on()}}function Z0(){F.day++;let i=Cn[F.path].rent,e=Math.min(i,F.cash);F.cash-=e,F.spent+=e,F.debt+=i-e,F.energy=Hi(F.energy-8),an("Daily rent and essentials "+kt(i)+(i>e?" \xB7 "+kt(i-e)+" unpaid":" charged")),ht("Day "+F.day+" \xB7 Household costs "+kt(i))}function pr(i){return i<0&&F.cash<-i?(ht("Not enough cash."),!1):(F.cash+=i,i>0?F.earned+=i:F.spent-=i,!0)}function vt(i,e){F[i]=Hi((F[i]||0)+e)}function on(){if(!F)return;oe("day").textContent=F.day,oe("clock").textContent=Pb(F.time),oe("clockMode").textContent=F.clockMode==="live"?"LIVE IST":"90\xD7 TIME",oe("cash").textContent=kt(F.cash);for(let a of["energy","health","mood"])oe(a+"Val").textContent=Math.round(F[a]),oe(a+"Bar").style.width=Hi(F[a])+"%",oe(a+"Bar").style.background=F[a]<30?"#f4a195":F[a]<55?"#ffca8b":"#a1e8b7";mt("naawLinks",X.indoor?.id==="naawExperience");let i=Cn[F.path],e=X.indoor||Lb();oe("district").textContent=(e?.district||i.area).toUpperCase(),oe("location").textContent=X.indoor?.label||e?.label||"Mumbai streets";let t=Jt.find(a=>a.id===i.work),n=Jt.find(a=>a.id===i.home),s=Math.round(Math.hypot(X.player.g.position.x-t.x,X.player.g.position.z-t.z)),r=X.indoor?["Explore "+X.indoor.label,"Walk to a display, checkout, or person. E to interact."]:qt?["Driving \xB7 "+qt.label,"W/S accelerate and brake \xB7 A/D steer \xB7 F exit"]:F.waypoint?(a=>[a.label,Math.round(Math.hypot(X.player.g.position.x-a.x,X.player.g.position.z-a.z))+" m away \xB7 Follow the blue map marker."])(Jt.find(a=>a.id===F.waypoint)||t):F.jobDay===F.day?["Explore after work","Talk to neighbours, get food, or rest at "+n.label+"."]:["Go to work",t.label+" \xB7 "+s+" m away. Follow the green map marker."];oe("objectiveTitle").textContent=r[0],oe("objectiveText").textContent=r[1],oe("career").textContent=i.job+" \xB7 Skill "+Math.round(F.skill)+"% \xB7 Level "+F.level}function Lb(){let i=X.player.g.position,e=1/0,t=null;for(let n of Jt){let s=Math.hypot(i.x-n.x,i.z-n.z);s<e&&(e=s,t=n)}return e<26?t:null}function Fh(i,e,t){let n=Math.atan2(Math.sin(e-i),Math.cos(e-i));return i+n*t}var fr=0,Dh=[];function Db(i,e,t){let n=!1;for(let s of X.npcs){if(!s.g.visible||s.indoor)continue;let r=s.g.position;if(Math.hypot(r.x-e,r.z-t)<2.4){n=!0;let o=r.x-e,l=r.z-t,c=Math.hypot(o,l)||1,u=r.x+o/c*.09,h=r.z+l/c*.09;ca(X,vi,u,h,.22,!1)&&(r.x=u,r.z=h),(!s.say||s.sayUntil<Rn)&&(s.say=["Arre dekh ke chala!","Oye! Horn toh maar!","Bhai aaram se!","Dhyan se chala na!"][Math.floor(Math.random()*4)],s.sayUntil=Rn+2.6)}}return n&&Math.abs(An)>2&&mr.horn?.(),n}function Nb(i,e){let t=Rn;if(i.lastCrash&&t-i.lastCrash<1.2)return;i.lastCrash=t,i.damage=(i.damage||0)+e,fr=Math.min(.6,.12+e*.035),mr.crash?.(Math.min(1.4,e/7));let n=X.traffic.find(r=>r.g.position.distanceTo(i.g.position)<5.2);n&&(n.hazardUntil=t+6,n.vel=0);let s=i.g.children[0];s&&i.damage>8&&(s.rotation.z=Math.min(.05,(i.damage-8)*.004),s.scale.z=Math.max(.95,1-(i.damage-8)*.002));for(let r=0;r<6;r++){let a=new Xe(new Ai(.25,8,6),new ut({color:7829367,transparent:!0,opacity:.55,depthWrite:!1}));a.position.copy(i.g.position).add(new P(Math.sin(i.heading)*1.9+(Math.random()-.5),.9,Math.cos(i.heading)*1.9+(Math.random()-.5))),a.userData.noCollider=!0,rn.add(a),Dh.push({m:a,life:2.2+Math.random()})}if(F){let r=Math.round(Math.min(25,e*1.6));F.health=Hi(F.health-r),F.mood=Hi(F.mood-6);let a=n?1500:e>7?800:0;a&&F.cash>=a&&(F.cash-=a),ht(n?"Accident! Doosri gaadi se takkar, \u20B91,500 bharpai di. Health -"+r:"Takkar ho gayi! Gaadi ko nuksaan hua. Health -"+r)}}function Ub(i){fr=Math.max(0,fr-i*1.4),fr>0&&Ln.position.add(new P((Math.random()-.5)*fr,(Math.random()-.5)*fr,(Math.random()-.5)*fr));for(let e=Dh.length-1;e>=0;e--){let t=Dh[e];t.life-=i,t.m.position.y+=i*.9,t.m.scale.multiplyScalar(1+i*.7),t.m.material.opacity=Math.max(0,t.life*.25),t.life<=0&&(rn.remove(t.m),t.m.geometry.dispose(),t.m.material.dispose(),Dh.splice(e,1))}}function Fb(){let i=X.player.g.position,e=[];for(let t of X.npcs){if(!t.g.visible||t===lt?.npc||(X.indoor?t.indoor!==X.indoor.id:t.indoor))continue;let n=t.g.position;Math.abs(n.x-i.x)<3&&Math.abs(n.z-i.z)<3&&e.push({x:n.x,z:n.z,r:.27})}return e}function Ob(i,e,t=[]){return ca(X,vi,i,e,.3,!0)&&!t.some(n=>Math.hypot(i-n.x,e-n.z)<.3+n.r)}function kb(i,e,t){let n=Fb(),s=Math.max(1,Math.ceil(Math.hypot(e,t)/.12)),r=!1;for(let a=0;a<s;a++){let o=e/s,l=t/s,c=null,u=(h,f)=>Ob(h,f,n)?!0:vi(X,h,f)?(c===null&&(c=$f(X,i.x,i.z,.3,!0,n)),c>0&&$f(X,h,f,.3,!0,n)<c-1e-4):!1;if(u(i.x+o,i.z+l)){i.x+=o,i.z+=l,r=!0;continue}if(Math.abs(o)>1e-6&&u(i.x+o,i.z)){i.x+=o,r=!0;continue}if(Math.abs(l)>1e-6&&u(i.x,i.z+l)){i.z+=l,r=!0;continue}break}return r}function Bb(){if(qt)return;let i=X.player.g.position,e=dh(X,vi,i.x,i.z);if(!e){let t=X.indoor?X.indoor.room.enter:Jt.find(n=>n.id===Cn[F?.path||"mid"].home);e=dh(X,vi,t.x,t.z)}e&&(i.x=e.x,i.z=e.z)}function cs(){X?.collision&&(Bb(),Qf(X,Ln,xn,Ko,Aa,qt,0,Zo,!0))}function j0(i){if(!X)return;Rn+=i;let e=X.player,t=Ot.has("ShiftLeft")||Ot.has("ShiftRight"),n=Number(Ot.has("KeyW")||Ot.has("ArrowUp"))-Number(Ot.has("KeyS")||Ot.has("ArrowDown")),s=Number(Ot.has("KeyD")||Ot.has("ArrowRight"))-Number(Ot.has("KeyA")||Ot.has("ArrowLeft"));n+=Ta.y,s+=Ta.x,(!kn||oi||lt||Xt||rt)&&(n=0,s=0);let r=(F&&F.energy<15?1.8:t?5:2.75)*(Uh?1.9:1),a=Math.hypot(n,s);a>0&&(n/=a,s/=a);let o=Math.sin(xn)*n+Math.cos(xn)*s,l=Math.cos(xn)*n-Math.sin(xn)*s,c=a>0;if(ls+=(c?r-ls:-ls)*Math.min(i*9,1),qt){let d=qt;if(!oi&&!lt){An=Hi(An+(n?n*i*5:-Math.sign(An)*Math.min(Math.abs(An),i*2.2)),-3.5,12),Math.abs(An)>.1&&(d.heading-=s*i*1.35*(An>0?1:-1));let p=d.g.position.x+Math.sin(d.heading)*An*i,x=d.g.position.z+Math.cos(d.heading)*An*i;s0(X,d,p,x,vi)&&!Db(d,p,x)?(d.g.position.x=p,d.g.position.z=x,hh(d.g,An*i)):(Math.abs(An)>3.2&&Nb(d,Math.abs(An)),An=0)}d.g.rotation.y=d.heading,xn=Fh(xn,d.heading,Math.min(1,i*9)),e.g.position.set(d.g.position.x,.12,d.g.position.z),c=!1,ls=0}c&&(kb(e.g.position,o*Math.max(ls,.6)*i,l*Math.max(ls,.6)*i)||(ls=Math.min(ls,.6)),e.g.rotation.y=Fh(e.g.rotation.y,Math.atan2(o,l),Math.min(1,i*10)),F&&(F.energy=Hi(F.energy-i*(t?.25:.045)),F.energy<10&&(F.mood=Hi(F.mood-i*.04))));let u=e.g.position,h=Math.abs(Math.abs(u.z)-9)<2.15||Math.abs(Math.abs(u.x)-9)<2.15;e.g.position.y+=((X.indoor?0:h?.24:.065)-e.g.position.y)*Math.min(1,i*12),yh(e,c?ls:0,i,!!lt),S0(X,i,Rn,F?.time??720,e.g.position),mr.step(i,X,e.g.position,rt),zb(i);for(let d of X.npcs)!d.indoor&&d.g.visible&&d!==lt?.npc&&d.g.position.distanceToSquared(e.g.position)>(Yo?29:42)**2&&(d.g.visible=!1);kn&&(F.clockMode==="live"?Oh():(Ih+=i*1.5,Ih>=1&&(dr(Math.floor(Ih)),Ih%=1)),_d+=i,_d>5&&(_d=0,Jn()),!oi&&!lt&&!Xt&&!rt&&J0());let f=e.g.position;if((!rt||rt.phase==="waiting")&&Qf(X,Ln,xn,Ko,Aa,qt,i,Zo),Ub(i),F){let d=F.time/60,p=Math.sin((d-5.7)/12.8*Math.PI),x=Hi(p,.035,1)*(1-X.weather.wet*.55),g=Math.max(0,1-Math.abs(p)*3);fn.intensity=X.indoor?.65:.16+x*3.05,bd.intensity=X.indoor?1.6:.33+x*.94,rn.environmentIntensity=X.indoor?.55:.24+x*.32,rn.background.copy(new Le(2438728)).lerp(new Le(11452356),Math.max(.04,x)),rn.fog.color.copy(rn.background),rn.fog.density=X.indoor?.001:.0075+X.weather.wet*.006;let m=(d-6)/12*Math.PI;fn.color.copy(new Le(16773593)).lerp(new Le(15315591),g*.55),fn.target.position.set(f.x,0,f.z),fn.position.set(f.x-Math.cos(m)*38,12+Math.max(0,p)*49,f.z+23),fn.target.updateMatrixWorld()}if(rt&&tS(i),!Xt&&!rt)Hb();else for(let d of Ea.values())d.el.style.display="none";xd+=i,xd>.16&&(xd=0,ig(oe("minimap")),kn&&on())}var z0=[["Aaj traffic bahut hai yaar.","Haan, local se jaana better hai."],["Kal milte hain chai pe!","Pakka, shaam ko milunga."],["Kaam kaisa chal raha hai?","Bas, aaj busy day tha."],["Baarish ke baad hawa mast hai.","Mumbai ka alag hi feel hai."],["Ghar ka rent phir badh gaya.","Chal, budget plan karte hain."],["Aaj vada pav khaaya?","Abhi chai stall pe jaa raha hoon."]];function zb(i){let e=F?.time??ba().minutes;for(let n of X.npcs){if(lt?.npc===n){let a=X.player.g.position;n.g.rotation.y=Fh(n.g.rotation.y,Math.atan2(a.x-n.g.position.x,a.z-n.g.position.z),Math.min(1,i*7)),yh(n,0,i,!0);continue}if(n.chatTurns){let a=Rn-n.chatTurns.start;n.say=a<2.7?n.chatTurns.lines[n.chatTurns.index===0?0:-1]||"":a<5.5&&n.chatTurns.lines[n.chatTurns.index===1?1:-1]||"",a>=5.5&&(n.chatTurns=null,n.say="",n.talkPartner=null)}n.sayUntil<=Rn&&n.say&&(n.say="",n.talkPartner=null);let r=U0(X,n,e,i,X.player.g.position,!1,Rn);if(n.sayUntil>Rn&&n.talkPartner){let a=n.talkPartner.g.position;n.g.rotation.y=Fh(n.g.rotation.y,Math.atan2(a.x-n.g.position.x,a.z-n.g.position.z),i*5)}yh(n,r,i,n.sayUntil>Rn&&!!n.say)}let t=X.npcs.filter(n=>n.g.visible&&(X.indoor?n.indoor===X.indoor.id:!n.indoor));for(let n=0;n<t.length;n++){let s=t[n];if(s.talkPartner||lt?.npc===s)continue;let r=s.g.position,a=0,o=0;for(let p=0;p<t.length;p++){if(p===n)continue;let x=t[p].g.position,g=r.x-x.x,m=r.z-x.z,_=Math.hypot(g,m);_>.005&&_<.78?(a+=g/_*(.78-_),o+=m/_*(.78-_)):_<=.005&&(a+=Math.cos(s.seed*2.2)*.3,o+=Math.sin(s.seed*2.2)*.3)}let l=X.player.g.position,c=r.x-l.x,u=r.z-l.z,h=Math.hypot(c,u);h>.02&&h<.75&&(a+=c/h*(.75-h),o+=u/h*(.75-h));let f=r.x+Math.max(-.5,Math.min(.5,a))*i,d=r.z+Math.max(-.5,Math.min(.5,o))*i;ca(X,vi,f,d,.22,!1)&&(r.x=f,r.z=d)}if(Rn>k0){k0=Rn+5+Math.random()*4;let n=[],s=X.npcs.filter(r=>r.g.visible&&(X.indoor?r.indoor===X.indoor.id:!r.indoor));for(let r=0;r<s.length;r++)for(let a=r+1;a<s.length;a++){let o=s[r],l=s[a],c=o.g.position.distanceTo(l.g.position);c<4.3&&c>1&&o.sayUntil<Rn&&l.sayUntil<Rn&&lt?.npc!==o&&lt?.npc!==l&&n.push([o,l])}if(n.length){let r=n[Math.floor(Math.random()*n.length)],a=X.indoor?.type==="experience"?["NAAW ki fitting kaafi interesting hai.","Haan, experience table pe try karke dekhte hain."]:X.indoor?.type==="cafe"?["Ek coffee aur lete hain?","Haan, aaj kaafi kaam hai."]:z0[Math.floor(Math.random()*z0.length)];for(let o=0;o<2;o++)r[o].say=o===0?a[0]:"",r[o].sayUntil=Rn+5.5,r[o].talkPartner=r[1-o],r[o].chatTurns={lines:a,index:o,start:Rn}}}}function Hb(){let i=Ln.position;for(let e of Ea.values())e.el.style.display="none";for(let e of X.npcs){if(!e.g.visible||!X.indoor&&e.indoor||X.indoor&&e.indoor!==X.indoor.id)continue;let t=Ea.get(e.id),n=e.g.position,s=i.distanceTo(n);$t.set(n.x,n.y+2.05*e.g.scale.y,n.z).project(Ln),s<25&&$t.z>-1&&$t.z<1&&Math.abs($t.x)<1.13&&Math.abs($t.y)<1.13&&(t.el.style.display="flex",t.el.style.left=($t.x*.5+.5)*innerWidth+"px",t.el.style.top=(-$t.y*.5+.5)*innerHeight+"px",t.bubble.textContent=e.say,t.bubble.classList.toggle("hidden",!e.say||lt?.npc===e),t.title.textContent=e.name+(s<8?" \xB7 "+e.activity:""),t.title.style.opacity=s>18?".7":"1")}for(let e of gd(X)){let t=Ea.get(e.id);if(!t)continue;$t.set(e.x,X.indoor?1.5:2.9,e.z).project(Ln);let n=Math.hypot(i.x-e.x,i.z-e.z),s=F&&[Cn[F.path].home,Cn[F.path].work].includes(e.id);n<(s?45:25)&&$t.z>-1&&$t.z<1&&Math.abs($t.x)<1.1&&Math.abs($t.y)<1.1&&(t.el.style.display="flex",t.el.style.left=($t.x*.5+.5)*innerWidth+"px",t.el.style.top=(-$t.y*.5+.5)*innerHeight+"px")}if(!X.indoor&&!qt)for(let e of X.vehicles){let t=Ea.get(e.id),n=e.g.position;$t.set(n.x,2,n.z).project(Ln),i.distanceTo(n)<13&&$t.z>-1&&$t.z<1&&Math.abs($t.x)<1&&Math.abs($t.y)<1&&(t.el.style.display="flex",t.el.style.left=($t.x*.5+.5)*innerWidth+"px",t.el.style.top=(-$t.y*.5+.5)*innerHeight+"px")}}function J0(){let i=X.player.g.position,e=3.25,t=null;if(qt){sn={kind:"car",obj:qt},mt("interaction",!0),oe("interactionKey").textContent="F",oe("interactName").textContent="Exit "+qt.label,oe("interactDesc").textContent="W/S drive \xB7 A/D steer";return}for(let n of X.npcs){if(!n.g.visible||!X.indoor&&n.indoor||X.indoor&&n.indoor!==X.indoor.id)continue;let s=i.distanceTo(n.g.position);s<e&&(e=s,t={kind:"npc",obj:n})}for(let n of gd(X)){let s=Math.hypot(i.x-n.x,i.z-n.z);s<3.7&&s<e&&(e=s,t={kind:"spot",obj:n})}if(!X.indoor)for(let n of X.vehicles){let s=i.distanceTo(n.g.position);s<4.2&&s<e+.5&&(e=s,t={kind:"car",obj:n})}sn=t,mt("interaction",!!sn),sn&&(oe("interactionKey").textContent=sn.kind==="car"?"F":"E",oe("interactName").textContent=sn.kind==="npc"?"Talk to "+sn.obj.name:sn.kind==="car"?"Drive "+sn.obj.label:sn.obj.label,oe("interactDesc").textContent=sn.kind==="npc"?sn.obj.activity+" \xB7 "+sn.obj.role:sn.kind==="car"?"Enter vehicle":sn.obj.sub)}function H0(){!kn||oi||lt||!sn||rt||Xt||(sn.kind==="npc"?Gb(sn.obj):sn.kind==="car"?Td():Xb(sn.obj))}function V0(){!kn||rt||Xt||(Aa=Aa==="third"?"first":"third",ht(Aa==="first"?"First-person view":"Third-person view"))}function Vb(i){let e=F.name;if(i.indoor){let t=os(i.indoor);return i.role==="Customer"?"Hi "+e+"! "+(t.type==="experience"?"Main NAAW sneakers try karne aaya hoon. Experience table dekha?":"Main yahan browse kar raha hoon. Tum kya dhoondh rahe ho?"):t.type==="experience"?"Welcome to NAAW, "+e+"! Yahan sneakers ke design, materials aur fit ko khud experience karo. Try-on lounge pe pair check kar sakte ho.":t.type==="shoe"?"Welcome to NAAW! Street, runner ya monochrome style? Display pe try karo.":t.type==="cafe"?"Hi "+e+"! Fresh coffee ya kuch breakfast? Counter pe menu hai.":"Welcome! Shopping bays browse kar sakte hain. Koi help chahiye toh batao."}return i.name==="Anita Tai"?"Aao "+e+" beta, chai loge? Garam vada pav aur thali bhi hai.":i.name==="Rafiq"?"Arre "+e+"! Dukan pe sab theek? Aaj deliveries kaafi hain.":i.name==="Meera"?"Hi "+e+", kaam aur life balance kaisa chal raha hai?":i.role==="Student"?"Hey "+e+"! College se abhi nikla. Tum kya kar rahe ho aaj?":"Arre "+e+"! Kaisa chal raha hai? Mumbai mein life set ho rahi hai kya?"}function Gb(i){lt={npc:i,messages:[],last:"",count:0},Ot.clear(),mt("conversation",!0),mt("interaction",!1),oe("npcName").textContent=i.name,oe("npcRole").textContent=i.role.toUpperCase(),oe("chatLog").innerHTML="";let e=F.friends[i.id]||0;F.friends[i.id]=e+1,F.chats++,an("Met "+i.name+" \xB7 "+i.role),Sd("npc",e?"Phir mil gaye, "+F.name+"! Batao, aaj kaisa din hai?":Vb(i)),Wb(i),oe("chatInput").focus({preventScroll:!0})}function Sd(i,e){if(!lt)return;lt.messages.push({who:i,msg:e});let t=document.createElement("div");t.className="bubble"+(i==="player"?" player":""),t.textContent=e,oe("chatLog").append(t),oe("chatLog").scrollTop=oe("chatLog").scrollHeight,i==="npc"&&(lt.last=e,wa&&$0(e))}function $0(i){if(!("speechSynthesis"in window)){ht("Natural voice unavailable. Subtitles remain available.");return}try{speechSynthesis.cancel();let e=speechSynthesis.getVoices().filter(s=>/natural|neural|premium|enhanced|google hindi|google english.*india|aditi|rishi|veena/i.test(s.name)),t=e.find(s=>s.lang.toLowerCase().startsWith("hi"))||e.find(s=>s.lang.toLowerCase()==="en-in");if(!t){wa=!1,oe("voice").textContent="Voice off",ht("No natural Indian voice installed. Dialogue stays in subtitles.");return}let n=new SpeechSynthesisUtterance(i);n.voice=t,n.lang=t.lang,n.rate=.94,n.pitch=1,speechSynthesis.speak(n)}catch{ht("Voice unavailable. Use subtitles.")}}function Wb(i){let e=i.indoor?os(i.indoor).type==="experience"?["NAAW sneakers kaise feel hote hain?","Try-on kaise karun?","Material aur style batao","NAAW website aur Instagram?"]:os(i.indoor).type==="cafe"?["Coffee menu?","Aaj ka rush kaisa hai?","Kya recommend karoge?"]:["Kaunsi items available hain?","Shopping kaise karun?","Aap kaise ho?"]:i.name==="Anita Tai"?["Ek chai dena","Thali milegi?","Aaj ka din kaisa hai?"]:i.name==="Rafiq"?["Kaam milega?","Paisa kaise bachaun?","Dukan kaisi chal rahi hai?"]:i.name==="Meera"||i.name==="Pooja"?["Career advice do","Kaam kaisa hai?","Promotion kab milega?"]:["Kaise ho?","Mumbai mein kya karein?","Aaj kya plan hai?"];e.push("Phir milte hain"),oe("quickReplies").innerHTML="";for(let t of e){let n=document.createElement("button");n.textContent=t,n.onclick=()=>Q0(t),oe("quickReplies").append(n)}}function Q0(i){if(!lt)return;Sd("player",i);let e=lt.npc,t=i.toLowerCase(),n="",s=F;if(/^(haan|ha|yes|nahi|no|aur|aur batao|kyun|kaise|why|how)[ !?.]*$/.test(t)&&lt.topic)n=lt.topic==="work"?"Agar energy low hai toh short shift lo, otherwise regular shift. Payment turant game balance mein aayegi.":lt.topic==="money"?"Apna daily ledger dekhte rehna. Rent pehle, phir transport aur meals.":lt.topic==="mumbai"?"Map mein green marker tumhara work, gold marker home hai. E dabao jab paas pahunch jao.":"Haan, dost. Aaj ka din apne hisaab se enjoy karo.";else if(e.indoor==="naawExperience"&&/website|instagram|online|social|handle/.test(t))n="NAAW ki website wearnaaw.com hai, aur Instagram par @naaw_official. Dono links centre mein Connect with NAAW section mein milenge.";else if(e.indoor&&/naaw|sneaker|shoe|try|fit|material|size|style|experience|joote/.test(t)){let r=os(e.indoor);n=r.type==="experience"?"NAAW experience mein sample sneaker ko haath mein uthao, ghumaao aur zoom karke texture aur outsole dekho. Display table pe E dabao. Official NAAW ke 10 products ki original photos gallery mein hain; 3D models interactive approximations hain.":r.type==="shoe"?"Display aur official catalog pe NAAW sneakers dekho. E se style aur fit try karo; checkout pe game cash se khareed sakte ho.":"Aisles mein walk karke items dekh sakte ho. Checkout pe E dabao."}else if(e.indoor&&/menu|coffee|shop|item|buy|shopping|purchase|recommend/.test(t))n="Aaj ke menu mein "+os(e.indoor).items.map(a=>a[0]+" "+kt(a[1])).join(", ")+". Checkout par E dabao.";else if(/bye|phir mil|alvida|चलता|चलती/.test(t))n="Bilkul, phir milenge. Apna khayal rakhna!";else if(/chai|tea|चाय/.test(t)&&e.name==="Anita Tai")pr(-15)?(vt("energy",5),vt("mood",5),n="Yeh lo garam cutting chai. \u20B915 hue beta!",an("Chai with Anita Tai")):n="Aaj paise kam hain? Koi baat nahi, paani le lo.";else if(/thali|khaana|khana|food|lunch|भूख|खाना/.test(t)&&e.name==="Anita Tai")pr(-80)?(vt("energy",20),vt("health",8),n="Lo beta, dal roti aur sabzi. \u20B980. Aaram se khaana.",an("Had a thali at Anita Tai\u2019s stall")):n="Aaj budget tight hai? Ghar ka tiffin ya sasta snack dekh lo.";else if(/job|work|kaam|naukri|काम|नौकरी/.test(t)){let r=Cn[s.path],a=Jt.find(o=>o.id===r.work);n=e.name==="Rafiq"?"Haan, regular shift le sakte ho. "+(s.path==="poor"?"Dukan ke green marker pe jao, main payment kar dunga.":"Tumhara regular kaam "+a.label+" pe hai. Apne shift ka dhyan rakhna."):"Aaj "+a.label+" jao. Green marker follow karo. Time pe shift poori karoge toh "+kt(r.wage)+" milenge."}else if(/salary|paisa|paise|money|budget|rent|पैसा|किराया/.test(t))n="Mumbai mein rent sabse bada kharcha hai. Roz ka ledger dekhte rehna, pehle zaroori bills aur khaana. Aaj cash "+kt(s.cash)+" hai, araam se plan kar.";else if(/promotion|career|skill|learn|सीख/.test(t))vt("skill",2),n="Har shift mein kuch naya seekho. Abhi tumhara skill "+Math.round(s.skill)+"% hai. 70% par career level badhega. Main free tips de sakta hoon.";else if(/mumbai|train|local|travel|ghoom|घूम|मुंबई/.test(t))n="Yahan station Dadar side mein hai. Local travel \u20B915. Shaam ko seafront ya community park bhi mast hai. Map khol ke dekh lo.";else if(/family|ghar|home|maa|घर|माँ/.test(t))n="Ghar walon se time pe baat karte rehna. Thak gaye ho toh home marker pe jaakar rest karo.";else if(/sad|tension|stress|thak|tired|dukhi|दुख/.test(t))vt("mood",4),n="Samajh sakta hoon, yaar. Kabhi kabhi Mumbai ka rush heavy lagta hai. Thodi hawa kha lo, chai pe baith ke baat karte hain.";else if(/hello|hi\b|hey|kaise|kaisa|kya haal|namaste|नमस्ते|कैसे/.test(t))n="Main theek hoon! "+(e.role==="Commuter"?"Aaj local mein rush tha.":"Aaj ka din thoda busy tha.")+" Tumhara mood kaisa hai?";else if(/plan|day|din|today|aaj|आज/.test(t))n=e.name==="Pooja"?"Aaj ek free learning session aur phir ghar. Tum apni skill aur energy balance rakho.":"Aaj kaam ke baad "+(e.name==="Kabir"?"Marine Drive jaane ka socha hai.":"chai aur thoda rest karunga.")+" Tumhare kya plans hain?";else if(/thanks|thank|shukriya|dhany|धन्यवाद/.test(t))n="Arre koi baat nahi, dost. Apna Mumbai hai!";else if(/friend|dost|दोस्त/.test(t))n="Bilkul, dost! Kabhi chai pe milte hain. Yahan roz logon se milke hi connections bante hain.";else{let r=["Haan, samjha. Main yahan ka "+e.role.toLowerCase()+" hoon. Mumbai, kaam, ghar ya daily life ke baare mein pucho na.","Achha! Tumhari baat sun raha hoon. Apne din, kaam ya Mumbai ki planning ke baare mein batao."];n=r[lt.count%r.length]}/job|work|kaam|naukri|काम/.test(t)?lt.topic="work":/salary|paisa|paise|money|budget|rent/.test(t)?lt.topic="money":/mumbai|train|local|travel|ghoom/.test(t)&&(lt.topic="mumbai"),lt.count++,s.friends[e.id]=(s.friends[e.id]||0)+1,vt("mood",.6),Sd("npc",n),on(),Jn()}function Nh(){lt&&(lt.npc.say="",lt=null),mt("conversation",!1),"speechSynthesis"in window&&speechSynthesis.cancel(),Ot.clear(),Jn()}function Xb(i){if(!F)return;let e=Cn[F.path];if(i.kind==="store"){if(!Ch(i,F.time)){Wt(i.label,"Closed right now. Open daily "+i.from+":00\u2013"+i.to+":00. Use the simulated clock in Menu to explore after hours.",[["Back to street",ot,!0]]);return}Zb(i);return}if(X.indoor){if(i.kind==="brand"){Kb();return}if(i.kind==="catalog"){Ed();return}if(i.kind==="pickup"){kh(X.indoor.items[i.item]);return}if(i.kind==="exit"){jb();return}if(i.kind==="counter"||i.kind==="browse"){Jb(X.indoor);return}if(i.kind==="try"||i.kind==="experience"){$b(X.indoor);return}if(i.kind==="seat"){vt("mood",4),vt("energy",3),ht("A relaxed coffee break."),an("Relaxed at "+X.indoor.label);return}}if(F.visits.includes(i.id)||(F.visits.push(i.id),an("Visited "+i.label)),i.kind==="home"){if(i.id!==e.home){Wt(i.label,"This is another residential building. Your home is "+Jt.find(t=>t.id===e.home).label+".",[["Back to street",ot,!0]]);return}Wt(i.label,"You\u2019re home. Rest, recover, and manage the household.",[["Rest 1 hour",()=>{dr(60),vt("energy",22),vt("mood",4),an("Rested at home"),ot(),on(),ht("Energy restored")},!0],["Sleep until tomorrow (simulated)",()=>{F.clockMode="sim";let t=1440-F.time+480;dr(t),vt("energy",65),vt("health",7),vt("mood",7),an("Slept at home"),ot(),on()},!1],["Pay bills",eg,!1],["Back to street",ot,!1]])}else if(i.kind==="work"){if(i.id!==e.work){Wt(i.label,"This is another workplace. Your current job is "+e.job+".",[["Back to street",ot,!0]]);return}if(F.jobDay===F.day){Wt(i.label,"You\u2019ve finished today\u2019s regular shift. Come back tomorrow or explore the neighbourhood.",[["Back to street",ot,!0]]);return}let t=Math.round(e.wage*(1+(F.level-1)*.2));Wt(i.label,"Your shift as "+e.job+". Earn wages and build real experience.",[["Regular shift \xB7 "+kt(t),()=>yd(420,t,20,8),!0],["Overtime \xB7 "+kt(Math.round(t*1.35)),()=>yd(540,Math.round(t*1.35),33,12),!1],["Short shift + training \xB7 "+kt(Math.round(t*.7)),()=>yd(280,Math.round(t*.7),12,18),!1],["Leave",ot,!1]])}else if(i.kind==="food")Wt(i.label,"A quick bite and a conversation. Homemade-style daily meals.",[["Cutting chai \xB7 \u20B915",()=>vd(15,6,1,5),!0],["Vada pav \xB7 \u20B930",()=>vd(30,12,2,4),!1],["Full thali \xB7 \u20B980",()=>vd(80,23,8,5),!1],["Leave",ot,!1]]);else if(i.kind==="park")Wt(i.label,"Take a peaceful break away from traffic. A walk here costs nothing.",[["Relax for 30 min",()=>{dr(30),vt("mood",12),vt("health",3),vt("energy",7),an("Relaxed at "+i.label),ot(),on(),ht("Feeling refreshed")},!0],["Keep exploring",ot,!1]]);else if(i.kind==="travel"){let t=Jt.filter(n=>[e.home,e.work,"chai","park","seafront"].includes(n.id));Wt("Mumbai Local \xB7 "+i.district,"Board a moving local train when it stops. \u20B915 game fare; destinations use a compact Mumbai-inspired map. Next local: "+(X.rail.etas?.[i.district]??0)+"s.",[...t.map(n=>[n.label+" \xB7 \u20B915",()=>eS(n,i.district),!1]),["Cancel",ot,!0]])}}function yd(i,e,t,n){if(F.energy<10){ht("You\u2019re too tired. Rest first.");return}F.jobDay=F.day,dr(i),pr(e),vt("energy",-t),vt("skill",n),vt("mood",-2),an("Finished shift. Earned "+kt(e)),F.skill>=70&&F.level<4?(F.skill=35,F.level++,an("Career level "+F.level+" unlocked!"),ht("Promotion! Daily wage increased.")):ht("Shift complete \xB7 "+kt(e)),ot(),on(),Jn()}function vd(i,e,t,n){pr(-i)&&(dr(12),vt("energy",e),vt("health",t),vt("mood",n),an("Bought food \xB7 "+kt(i)),ot(),on(),ht("Enjoy your break."))}function eg(){let i=Math.min(F.debt,F.cash);if(i<=0){ht("No payable outstanding bills.");return}F.cash-=i,F.spent+=i,F.debt-=i,an("Paid outstanding bills "+kt(i)),ot(),on(),ht("Bills paid \xB7 "+kt(i))}function Wt(i,e,t,n=""){oi=!0,Ot.clear(),mt("modal",!0),oe("modalContent").innerHTML="<h2>"+zi(i)+"</h2><p>"+zi(e)+"</p>"+n+'<div class="row" id="modalActions"></div>',t.forEach(([s,r,a])=>{let o=document.createElement("button");o.textContent=s,o.className=a?"primary":"secondary",o.onclick=r,oe("modalActions").append(o)}),oe("modalActions").querySelector("button")?.focus()}function ot(){mt("modal",!1),oi=!1,Ot.clear(),Jn()}function G0(){!kn||rt||Xt||Wt("Mumbai Life","The city follows real Mumbai time in live mode. Use the accelerated clock to experience a full routine faster. NPC routines continue while menus are open.",[["Back to game",ot,!0],[F.clockMode==="live"?"Switch to 90\xD7 simulated time":"Use real Mumbai time",()=>{F.clockMode=F.clockMode==="live"?"sim":"live",F.clockMode==="live"&&(F.liveDate=ba().date,Oh()),ot(),on(),ht(F.clockMode==="live"?"Live Mumbai clock":"Accelerated clock \xB7 90\xD7")},!1],["New life selector",()=>{qt&&Ad(),Jn(),qo(X,null),kn=!1,oi=!1,lt=null,mt("modal",!1),mt("start",!0),mt("continueGame",!0)},!1],["Weather: "+X.weather.mode+" (change)",()=>{X.weather.mode=X.weather.mode==="auto"?"rain":X.weather.mode==="rain"?"clear":"auto",ot(),ht("Weather \xB7 "+X.weather.mode)},!1],["Cheat code",qb,!1],["Save game",()=>{Jn(),ot(),ht("Game saved")},!1]])}var Uh=!1,Lh="",tg={PAISA:()=>(F.cash+=1e5,"Cheat: \u20B91,00,000 mil gaye"),TAAKAT:()=>(F.energy=100,F.health=100,F.mood=100,"Cheat: energy, health aur mood full"),TURBO:()=>(Uh=!Uh,"Cheat: turbo daud "+(Uh?"ON":"OFF")),BAARISH:()=>(X.weather.mode="rain","Cheat: baarish shuru"),DHOOP:()=>(X.weather.mode="clear","Cheat: mausam saaf"),NAAWJOOTA:()=>{let i=X.stores.find(t=>t.id==="naawSneakers"),e=new Set(F.inventory.map(t=>t.label));for(let t of i.items)e.has(t[0])||F.inventory.push({label:t[0],color:t[2],equipped:!1});return"Cheat: saare NAAW joote inventory mein"},GAADI:()=>{if(qt||X.indoor)return"Pehle bahar aao aur gaadi se utro";let i=X.vehicles[0],e=X.player.g.position,t=e.z>0?5.2:-5.2;return i.g.position.set(e.x+(e.x>70?-5:5),.045,t),i.heading=Math.PI/2,i.g.rotation.y=i.heading,"Cheat: premium car paas wali sadak pe aa gayi, F daba"},RAAT:()=>(F.clockMode="sim",F.time=1260,"Cheat: raat ho gayi"),SUBAH:()=>(F.clockMode="sim",F.time=480,"Cheat: subah ho gayi")};function ng(i){i=String(i||"").toUpperCase().replace(/[^A-Z]/g,"");let e=tg[i];if(!e||!F)return ht("Ye cheat code nahi chala"),!1;let t=e();return mr.pickup?.(),on(),Jn(),ht(t),!0}function qb(){Wt("Cheat code","Code likho aur Apply dabao. Codes: PAISA, TAAKAT, TURBO, BAARISH, DHOOP, NAAWJOOTA, GAADI, RAAT, SUBAH",[["Apply",()=>{let i=oe("cheatInput").value;ot(),ng(i)},!0],["Back",ot,!1]],'<input id="cheatInput" autocomplete="off" autocapitalize="characters" placeholder="e.g. PAISA" style="width:100%;padding:10px;border-radius:10px;font-size:16px;margin:8px 0">'),setTimeout(()=>oe("cheatInput")?.focus(),30)}function Yb(){if(!kn||rt||Xt)return;let i=Cn[F.path];Wt("Life journal",F.name+" \xB7 "+i.title+" \xB7 Day "+F.day,[["Back to game",ot,!0],["Pay outstanding bills",eg,!1],["Inventory",()=>Wt("Inventory",(F.inventory||[]).map(e=>e.label+(e.equipped?" (equipped)":"")).join(" \xB7 ")||"No purchases yet.",[["Back to game",ot,!0]]),!1]],'<div class="ledger"><div><span class="tiny">Earned</span><b>'+kt(F.earned)+'</b></div><div><span class="tiny">Spent</span><b>'+kt(F.spent)+'</b></div><div><span class="tiny">Debt</span><b>'+kt(F.debt)+'</b></div><div><span class="tiny">People met</span><b>'+Object.keys(F.friends).length+"</b></div></div><ul>"+F.log.slice(0,15).map(e=>"<li>"+zi(e)+"</li>").join("")+"</ul>")}function W0(){if(!kn||rt||Xt)return;let i=X.indoor?[]:[...X.stores,...Jt.filter(e=>e.kind==="travel")];Wt(X.indoor?X.indoor.label+" floor plan":"Neighbourhood map","Gold = home \xB7 Green = workplace \xB7 Teal = shops \xB7 Blue = selected destination. Choose a shop below to set your destination.",[["Back to streets",ot,!0],...F.waypoint?[["Clear destination",()=>{F.waypoint=null,ot(),on()},!1]]:[]],'<canvas class="map-large" id="largeMap" width="680" height="460"></canvas>'+(i.length?'<div class="shop-directory" id="shopDirectory"></div>':"")),ig(oe("largeMap"),!0);for(let e of i){let t=document.createElement("button");t.textContent=e.label+" \xB7 "+(e.kind==="travel"?"Railway":Ch(e,F.time)?"Open":"Closed"),t.onclick=()=>{F.waypoint=e.id,ot(),on(),ht("Destination set: "+e.label)},oe("shopDirectory").append(t)}}function ig(i,e=!1){if(!X||!i)return;let t=i.getContext("2d"),n=i.width,s=i.height;if(X.indoor){let u=X.indoor.room,h=n/(u.w+2),f=s/(u.d+2),d=g=>n/2+(g-u.cx)*h,p=g=>s/2+(g-u.cz)*f;t.fillStyle="#172c24",t.fillRect(0,0,n,s),t.fillStyle="#b9aa94",t.fillRect(d(u.cx-u.w/2),p(u.cz-u.d/2),u.w*h,u.d*f),t.fillStyle="#567464";for(let g of u.rects)t.fillRect(d(g.x-g.w/2),p(g.z-g.d/2),g.w*h,g.d*f);for(let g of u.points)t.fillStyle=g.kind==="exit"?"#f0bb72":"#9eebbb",t.beginPath(),t.arc(d(g.x),p(g.z),e?5:3,0,Math.PI*2),t.fill(),e&&(t.fillStyle="#20362c",t.font="13px system-ui",t.fillText(g.label,d(g.x)+8,p(g.z)));let x=X.player.g.position;t.fillStyle="#fff",t.beginPath(),t.arc(d(x.x),p(x.z),5,0,Math.PI*2),t.fill();return}let r=n/168,a=s/124,o=u=>n/2+u*r,l=u=>s/2+u*a;t.fillStyle="#1c3027",t.fillRect(0,0,n,s),t.fillStyle="#4d5a52",t.fillRect(0,l(-7.4),n,14.8*a),t.fillRect(o(-7.4),0,14.8*r,s),t.fillStyle="#65735f";for(let u of X.buildingRects)t.fillRect(o(u.x-u.w/2),l(u.z-u.d/2),u.w*r,u.d*a);t.fillStyle="#42645a",t.fillRect(0,0,4*r,s);for(let u of X.npcs){if(u.indoor||!u.g.visible)continue;let h=u.g.position;t.fillStyle="#dfe5cc",t.beginPath(),t.arc(o(h.x),l(h.z),e?3:1.55,0,Math.PI*2),t.fill()}if(F){let u=Cn[F.path];for(let h of Jt){let f=h.id===u.home,d=h.id===u.work;!e&&!f&&!d&&h.kind!=="store"&&h.kind!=="travel"||(t.fillStyle=F.waypoint===h.id?"#75b7ff":f?"#ffbf76":d?"#8de4af":h.kind==="travel"?"#d2a4e5":h.kind==="store"?"#74c7c4":"#93a995",t.beginPath(),t.arc(o(h.x),l(h.z),e?6:4,0,Math.PI*2),t.fill(),e&&(f||d||F.waypoint===h.id)&&(t.font="12px system-ui",t.fillStyle="#f4e9d6",t.fillText(h.label,Math.min(n-128,o(h.x)+8),l(h.z)-9)))}}t.strokeStyle="#a686ba",t.lineWidth=2,t.beginPath(),t.moveTo(o(0),0),t.lineTo(o(0),s),t.stroke(),t.fillStyle="#f5c9ff",t.fillRect(o(0)-2,l(X.rail.z)-4,4,8);let c=X.player.g.position;t.save(),t.translate(o(c.x),l(c.z)),t.rotate(-xn+Math.PI),t.fillStyle="#fff7e7",t.beginPath(),t.moveTo(0,-7),t.lineTo(-5,5),t.lineTo(0,2),t.lineTo(5,5),t.closePath(),t.fill(),t.restore(),t.fillStyle="#f8d99f",t.font="bold 11px system-ui",t.fillText("N",n-15,15)}function Kb(){Wt("Connect with NAAW","Explore the NAAW website or follow NAAW on Instagram. Links open in a new tab.",[["Keep exploring",ot,!0]],'<nav class="naaw-links naaw-modal" aria-label="NAAW online"><a href="https://wearnaaw.com/" target="_blank" rel="noopener noreferrer">Website \xB7 wearnaaw.com</a><a href="https://www.instagram.com/naaw_official/" target="_blank" rel="noopener noreferrer">Instagram \xB7 @naaw_official</a></nav>')}function Zb(i){qt&&Ad(),Nh(),F.lastStreet={x:X.player.g.position.x,z:X.player.g.position.z},F.inside=i.id;let e=qo(X,i.id).room;X.player.g.position.set(e.enter.x,0,e.enter.z),xn=0,Ko=.04,cs(),F.visits.includes(i.id)||F.visits.push(i.id),an("Entered "+i.label),vt("mood",2),on(),ht(i.label+" \xB7 Walk around and explore")}function jb(){let i=X.indoor;i&&(qo(X,null),F.inside=null,X.player.g.position.set(i.x,.24,i.z+(i.z>0?-1.25:1.25)),xn=i.z>0?Math.PI:0,cs(),an("Left "+i.label),on(),ht("Back on the street"))}function X0(i,e){if(F.cash<e[1]){ht("Paise kam hain: "+kt(e[1]-F.cash)+" aur chahiye. Kaam pe jaake kamao, ya Menu \u2192 Cheat code mein PAISA likho.");return}if(!pr(-e[1]))return;let t=i.type==="shoe"||i.type==="experience";if(t){for(let n of F.inventory)n.equipped=!1;X.player.shoeMat.color.setHex(e[2]),e[3]&&ua(X.player,e[3]),F.inventory.push({label:e[0],color:e[2],slug:e[3],equipped:!0})}else i.type==="cafe"?(vt("energy",9),vt("mood",6),vt("health",2)):(F.inventory.push({label:e[0],color:e[2],equipped:!1}),vt("mood",5));an("Bought "+e[0]+" for "+kt(e[1])+" at "+i.label),ot(),on(),ht(t?e[0]+" purchased and equipped":e[0]+" purchased")}function Jb(i){if(i.items[0]?.[3]){let e=new Set((F.inventory||[]).map(n=>n.label)),t=i.items.map((n,s)=>{let r=n[1]-F.cash;return'<button class="shoe-card'+(r>0?" short":"")+'" data-k="'+s+'"><img src="assets/naaw/cut/'+n[3]+'.png" alt=""><b>'+zi(n[0])+"</b><span>"+kt(n[1])+(e.has(n[0])?" \xB7 owned":"")+"</span>"+(r>0?"<small>"+kt(r)+" aur chahiye</small>":"<small>Khareed ke pehno</small>")+"</button>"}).join("");Wt(i.label,"Official NAAW designs from wearnaaw.com. Buy with game cash and wear them instantly. Game prices only, no real order.",[["Continue browsing",ot,!0]],'<div class="shoe-grid">'+t+"</div>"),document.querySelectorAll("#modalContent .shoe-card").forEach(n=>n.onclick=()=>X0(i,i.items[+n.dataset.k]));return}Wt(i.label,"Browse the in-game selection. Prices are game prices, not real orders.",[...i.items.map(e=>[e[0]+" \xB7 "+kt(e[1]),()=>X0(i,e),!1]),["Continue browsing",ot,!0]])}function $b(i){Wt(i.type==="experience"?"NAAW \xB7 Experience table":"Sneaker inspection","Pick up a pair, rotate it, inspect it from every side, or try it on. Each 3D shoe is built from its official NAAW product photo.",[...i.items.map(e=>["Pick up "+e[0].replace("NAAW ",""),()=>kh(e),!1]),["Official catalog",Ed,!1],["Keep exploring",ot,!0]])}function kh(i){mt("inspectReference",!1),ot(),Xt=i,oi=!0,Ot.clear(),mr.pickup(),ai.set(i[2],i[3]),oe("inspectTitle").textContent=i[0].replace("NAAW ","")+(i[3]?" \xB7 3D from the official photo":" \xB7 3D approximation"),oe("inspectZoom").value=ai.getZoom(),mt("inspection",!0),document.body.classList.add("inspecting")}function Md(){Xt&&(mt("inspectReference",!1),Xt=null,oi=!1,Ot.clear(),mt("inspection",!1),document.body.classList.remove("inspecting"),Jn())}var sg={"naaw-kantha-olive-green":7632714,"naaw-rooh":9140587,"naaw-neelkanth":3952751,"naaw-kantha-tan":11371096,"naaw-kantha-chocolate-brown":6768439,"naaw-kantha-blue":5798292,"naaw-zari-denim":5137530,"naaw-zari-mocha-brown":7033409,"naaw-chikenkadi-purple":6637926,"naaw-zari-red":10373955};function Ed(){Wt("NAAW \xB7 Official collection","Official product photos from wearnaaw.com. Every 3D preview is a Blender-made approximation, not a scanned product or a real purchase.",[["Back to showroom",ot,!0]],'<nav class="naaw-links naaw-modal"><a href="https://wearnaaw.com/" target="_blank" rel="noopener noreferrer">wearnaaw.com</a><a href="https://www.instagram.com/naaw_official/" target="_blank" rel="noopener noreferrer">@naaw_official</a></nav><div class="catalog-grid">'+Bi.map((i,e)=>'<article><a href="'+zi(i.link)+'" target="_blank" rel="noopener noreferrer"><img loading="eager" class="catalog-photo" src="'+zi(i.photos[0])+'" alt="'+zi(i.name)+'"></a><h3>'+zi(i.name)+'</h3><button class="secondary" data-catalog-gallery="'+e+'">View '+i.galleryCount+' official photos</button><button class="secondary" data-catalog-inspect="'+e+'">Inspect 3D approximation</button><a class="catalog-link" href="'+zi(i.link)+'" target="_blank" rel="noopener noreferrer">Official product page \u2197</a></article>').join("")+"</div>"),document.querySelectorAll("[data-catalog-gallery]").forEach(i=>i.onclick=()=>Qb(Bi[Number(i.dataset.catalogGallery)])),document.querySelectorAll("[data-catalog-inspect]").forEach(i=>i.onclick=()=>{let e=Bi[Number(i.dataset.catalogInspect)];kh([e.name,0,sg[e.slug]||13023912]),oe("inspectReference").src=e.photos[0],mt("inspectReference",!0)})}async function Qb(i){Wt(i.name,"Official photos from the NAAW product gallery.",[["Back to catalog",Ed,!0],["Inspect 3D approximation",()=>{kh([i.name,0,sg[i.slug]||13023912]),oe("inspectReference").src=i.photos[0],mt("inspectReference",!0)},!1]],'<div id="productGallery" class="product-gallery">Loading official photos\u2026</div><a class="catalog-link" href="'+zi(i.link)+'" target="_blank" rel="noopener noreferrer">Official product page \u2197</a>');let e=oe("productGallery");try{let t=await fetch(i.gallery);if(!t.ok)throw Error(t.status);let n=await t.json();if(oe("productGallery")!==e)return;e.replaceChildren();for(let s of n){let r=document.createElement("a");r.href=s.source,r.target="_blank",r.rel="noopener noreferrer";let a=document.createElement("img");a.src=s.src,a.alt=s.alt||i.name,a.loading="lazy",r.append(a),e.append(r)}}catch{oe("productGallery")===e&&(e.textContent="The local photo gallery could not load. Open the official product page below.")}}function eS(i,e="Dadar"){if(F.cash<15){ht("You need \u20B915 for a ticket.");return}ot(),rt={phase:"waiting",dest:i,station:e,elapsed:0},Ot.clear(),mt("railRide",!0),mt("railCancel",!0),mt("interaction",!1),ht("Waiting for the "+e+" local")}function wd(){!rt||rt.phase!=="waiting"||(rt=null,mt("railRide",!1),Ot.clear(),cs(),ht("Journey cancelled"))}function tS(i){let e=X.rail;if(rt.elapsed+=i,rt.phase==="waiting"){if(e.station===rt.station){if(!pr(-15)){wd();return}rt.phase="boarding",rt.elapsed=0,mr.door(),mt("railCancel",!1),oe("railLabel").textContent="Boarding the local \xB7 doors open"}else oe("railLabel").textContent="Waiting at "+rt.station+" \xB7 next local in "+(e.etas?.[rt.station]??0)+"s";return}X.player.g.visible=!1;let t=e.g.position.z-9.7,n=new P(-.22,e.h+1.95,t-1.5);if(Ln.position.copy(n),Ln.lookAt(.8,e.h+1.94,t+1.5),rt.phase==="boarding"&&!e.stopped&&(rt.phase="ride",rt.elapsed=0,oe("railLabel").textContent="On board \xB7 travelling towards "+rt.dest.label),rt.phase==="ride"&&(e.station&&e.station!==rt.station||rt.elapsed>75&&e.stopped)){let s=rt.dest;rt=null,mt("railRide",!1),dr(35),vt("energy",-4),X.player.g.position.set(s.x,.24,s.z),X.player.g.visible=Aa!=="first",an("Rode the local to "+s.label),cs(),on(),ht("Arrived \xB7 "+s.label)}}function Td(){if(!kn||oi||lt||X.indoor||rt||Xt)return;if(qt){Ad();return}let i=X.player.g.position,e=X.vehicles.find(s=>s.g.position.distanceTo(i)<4.7);if(!e){ht("Walk close to a premium car and press F.");return}let t=e.owner==="lux"&&F.path==="lux"?0:350,n=F.rentals?.[e.id]===F.day;if(t&&!n){Wt(e.label,"Rent this in-game premium vehicle for "+kt(t)+" today. No real payment.",[["Rent and drive",()=>{pr(-t)&&(F.rentals[e.id]=F.day,ot(),q0(e))},!0],["Cancel",ot,!1]]);return}q0(e)}function q0(i){qt=i,An=0,xn=i.heading,X.player.g.position.copy(i.g.position),cs(),an("Driving "+i.label),on(),J0(),ht("W/S accelerator \xB7 A/D steering \xB7 F exit")}function Ad(){if(!qt)return;let i=qt,e=i.g.position,t=null;for(let n of[2,2.35,2.7,3.3]){for(let s=0;s<12;s++){let r=i.heading+Math.PI/2+s*Math.PI/6,a=e.x+Math.sin(r)*n,o=e.z+Math.cos(r)*n;if(ca(X,vi,a,o,.32,!0)){t={x:a,z:o};break}}if(t)break}if(!t){ht("Move car away from the obstacle before exiting.");return}X.player.g.position.set(t.x,.24,t.z),qt=null,An=0,cs(),Jn(),ht("Vehicle parked")}function nS(){window.__mumbaiQA={railTime:i=>(X.rail.clock=i,j0(1/60),{station:X.rail.station,phase:rt?.phase||null}),report:()=>({assets:ch(),camera:{clear:Zo.clear,blocked:Zo.blocked,position:Ln.position.toArray()},player:X.player.g.position.toArray(),indoor:X.indoor?.id||null,ride:rt?.phase||null,driving:!!qt,collision:{city:X.collision.exterior.boxes.length,rooms:[...X.collision.rooms].map(([i,e])=>[i,e.boxes.length])},photos:Bi.length,galleryPhotos:Bi.reduce((i,e)=>i+(e.galleryCount||0),0),draws:Bt.info.render.calls,triangles:Bt.info.render.triangles}),sweep:()=>{let i=0,e=[],t=X.indoor;function n(s,r){X.indoor=s;let a=cr(X);for(let o of r){let l=dh(X,vi,o.x,o.z);if(!l){e.push({room:s?.id||"street",p:o.id,reason:"no safe anchor"});continue}let c=new P(l.x,s?1.58:1.82,l.z);for(let u=0;u<16;u++){let h=u*Math.PI/8;for(let f of[.7,1.3,2.15]){let d=new P(c.x-Math.sin(h)*5.5,c.y+f,c.z-Math.cos(h)*5.5),p=uh(a,c,d,[],.23);i++,la(a,p.position,.19)||e.push({room:s?.id||"street",p:o.id,yaw:u,position:p.position.toArray()})}}}}try{n(null,Jt);for(let s of X.stores)n(s,s.room.points)}finally{X.indoor=t}return{samples:i,failures:e.slice(0,25),failureCount:e.length}}}}window.addEventListener("beforeunload",()=>{kn&&Jn()});Rb().catch(i=>{console.error(i),mt("fatal",!0)})});iS();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

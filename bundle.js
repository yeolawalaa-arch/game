(()=>{var yn=(i,e,t)=>()=>{if(t)throw t[0];try{return i&&(e=i(i=0)),e}catch(n){throw t=[n],n}};var Qg=(i,e)=>()=>{try{return e||i((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};function ex(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function tx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Kr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function wm(){let i=Kr("canvas");return i.style.display="block",i}function Ka(...i){let e="THREE."+i.shift();jr?jr("log",e,...i):console.log(e,...i)}function Em(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Fe(...i){i=Em(i);let e="THREE."+i.shift();if(jr)jr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function je(...i){i=Em(i);let e="THREE."+i.shift();if(jr)jr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ja(...i){let e=i.join(" ");e in ap||(ap[e]=!0,Fe(...i))}function Tm(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function ui(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Dn[i&255]+Dn[i>>8&255]+Dn[i>>16&255]+Dn[i>>24&255]+"-"+Dn[e&255]+Dn[e>>8&255]+"-"+Dn[e>>16&15|64]+Dn[e>>24&255]+"-"+Dn[t&63|128]+Dn[t>>8&255]+"-"+Dn[t>>16&255]+Dn[t>>24&255]+Dn[n&255]+Dn[n>>8&255]+Dn[n>>16&255]+Dn[n>>24&255]).toLowerCase()}function lt(i,e,t){return Math.max(e,Math.min(t,i))}function df(i,e){return(i%e+e)%e}function nx(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function ix(i,e,t){return i!==e?(t-i)/(e-i):0}function Wa(i,e,t){return(1-t)*i+t*e}function sx(i,e,t,n){return Wa(i,e,1-Math.exp(-t*n))}function rx(i,e=1){return e-Math.abs(df(i,e*2)-e)}function ax(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function ox(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function lx(i,e){return i+Math.floor(Math.random()*(e-i+1))}function cx(i,e){return i+Math.random()*(e-i)}function hx(i){return i*(.5-Math.random())}function ux(i){i!==void 0&&(op=i);let e=op+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function fx(i){return i*Va}function dx(i){return i*rr}function px(i){return(i&i-1)===0&&i!==0}function mx(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function gx(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function xx(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),u=a((e+n)/2),h=r((e-n)/2),f=a((e-n)/2),d=r((n-e)/2),p=a((n-e)/2);switch(s){case"XYX":i.set(o*u,l*h,l*f,o*c);break;case"YZY":i.set(l*f,o*u,l*h,o*c);break;case"ZXZ":i.set(l*h,l*f,o*u,o*c);break;case"XZX":i.set(o*u,l*p,l*d,o*c);break;case"YXY":i.set(l*d,o*u,l*p,o*c);break;case"ZYZ":i.set(l*p,l*d,o*u,o*c);break;default:Fe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function vi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Rt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}function _x(){let i={enabled:!0,workingColorSpace:Tn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===wt&&(s.r=ss(s.r),s.g=ss(s.g),s.b=ss(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===wt&&(s.r=Xr(s.r),s.g=Xr(s.g),s.b=Xr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ds?Ya:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ja("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ja("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Tn]:{primaries:e,whitePoint:n,transfer:Ya,toXYZ:cp,fromXYZ:hp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:dt},outputColorSpaceConfig:{drawingBufferColorSpace:dt}},[dt]:{primaries:e,whitePoint:n,transfer:wt,toXYZ:cp,fromXYZ:hp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:dt}}}),i}function ss(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Xr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function ru(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?jl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Fe("Texture: Unable to serialize Texture."),{})}function lu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}function gu(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Zs.fromArray(i,r);let o=s.x*Math.abs(Zs.x)+s.y*Math.abs(Zs.y)+s.z*Math.abs(Zs.z),l=e.dot(Zs),c=t.dot(Zs),u=n.dot(Zs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}function Lx(i,e,t,n,s,r,a,o){let l;if(e.side===Rn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===bi,o),l===null)return null;Sl.copy(o),Sl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Sl);return c<t.near||c>t.far?null:{distance:c,point:Sl.clone(),object:i}}function wl(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,yl),i.getVertexPosition(l,vl),i.getVertexPosition(c,Ml);let u=Lx(i,e,t,n,yl,vl,Ml,Mp);if(u){let h=new P;Is.getBarycoord(Mp,yl,vl,Ml,h),s&&(u.uv=Is.getInterpolatedAttribute(s,o,l,c,h,new ie)),r&&(u.uv1=Is.getInterpolatedAttribute(r,o,l,c,h,new ie)),a&&(u.normal=Is.getInterpolatedAttribute(a,o,l,c,h,new P),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new P,materialIndex:0};Is.getNormal(yl,vl,Ml,f.normal),u.face=f,u.barycoord=h}return u}function Cl(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if($l.fromBufferAttribute(o,s),Ql.fromBufferAttribute(o,r),t.distanceSqToSegment($l,Ql,Tu,Pp)>n)return;Tu.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Tu);if(!(c<e.near||c>e.far))return{distance:c,point:Pp.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}function Up(i,e,t,n,s,r,a){let o=Ou.distanceSqToPoint(i);if(o<t){let l=new P;Ou.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}function mf(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,h){let f=(a-r)/c-(o-r)/(c+u)+(o-a)/u,d=(o-a)/u-(l-a)/(u+h)+(l-o)/h;f*=u,d*=u,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}function Fp(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Bx(i,e){let t=1-i;return t*t*e}function zx(i,e){return 2*(1-i)*i*e}function Hx(i,e){return i*i*e}function Xa(i,e,t,n){return Bx(i,e)+zx(i,t)+Hx(i,n)}function Gx(i,e){let t=1-i;return t*t*t*e}function Vx(i,e){let t=1-i;return 3*t*t*i*e}function Wx(i,e){return 3*(1-i)*i*i*e}function Xx(i,e){return i*i*i*e}function qa(i,e,t,n,s){return Gx(i,e)+Vx(i,t)+Wx(i,n)+Xx(i,s)}function qx(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Cm(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Jx(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let u=o,h=l;for(let f=t;f<s;f+=t){let d=i[f],p=i[f+1];d<o&&(o=d),p<l&&(l=p),d>u&&(u=d),p>h&&(h=p)}c=Math.max(u-o,h-l),c=c!==0?32767/c:0}return po(r,a,t,o,l,c,0),a}function Cm(i,e,t,n,s){let r;if(s===l_(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=kp(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=kp(a/n|0,i[a],i[a+1],r);return r&&oa(r,r.next)&&(go(r),r=r.next),r}function cr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(oa(t,t.next)||Yt(t.prev,t,t.next)===0)){if(go(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function po(i,e,t,n,s,r,a){if(!i)return;!a&&r&&n_(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Kx(i,n,s,r):Yx(i)){e.push(l.i,i.i,c.i),go(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=jx(cr(i),e),po(i,e,t,n,s,r,2)):a===2&&Zx(i,e,t,n,s,r):po(cr(i),e,t,n,s,r,1);break}}}function Yx(i){let e=i.prev,t=i,n=i.next;if(Yt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,u=Math.min(s,r,a),h=Math.min(o,l,c),f=Math.max(s,r,a),d=Math.max(o,l,c),p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=f&&p.y>=h&&p.y<=d&&Ga(s,o,r,l,a,c,p.x,p.y)&&Yt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Kx(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Yt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,h=r.y,f=a.y,d=Math.min(o,l,c),p=Math.min(u,h,f),x=Math.max(o,l,c),g=Math.max(u,h,f),m=Bu(d,p,e,t,n),_=Bu(x,g,e,t,n),M=i.prevZ,y=i.nextZ;for(;M&&M.z>=m&&y&&y.z<=_;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=g&&M!==s&&M!==a&&Ga(o,u,l,h,c,f,M.x,M.y)&&Yt(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=d&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==a&&Ga(o,u,l,h,c,f,y.x,y.y)&&Yt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=m;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=g&&M!==s&&M!==a&&Ga(o,u,l,h,c,f,M.x,M.y)&&Yt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=_;){if(y.x>=d&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==a&&Ga(o,u,l,h,c,f,y.x,y.y)&&Yt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function jx(i,e){let t=i;do{let n=t.prev,s=t.next.next;!oa(n,s)&&Pm(n,t,t.next,s)&&mo(n,s)&&mo(s,n)&&(e.push(n.i,t.i,s.i),go(t),go(t.next),t=i=s),t=t.next}while(t!==i);return cr(t)}function Zx(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&r_(a,o)){let l=Lm(a,o);a=cr(a,a.next),l=cr(l,l.next),po(a,e,t,n,s,r,0),po(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Jx(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Cm(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(s_(c))}s.sort($x);for(let r=0;r<s.length;r++)t=Qx(s[r],t);return t}function $x(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Qx(i,e){let t=e_(i,e);if(!t)return e;let n=Lm(t,i);return cr(n,n.next),cr(t,t.next)}function e_(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(oa(i,t))return t;do{if(oa(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,a=t.x<t.next.x?t:t.next,h===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Im(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let h=Math.abs(s-t.y)/(n-t.x);mo(t,i)&&(h<u||h===u&&(t.x>a.x||t.x===a.x&&t_(a,t)))&&(a=t,u=h)}t=t.next}while(t!==o);return a}function t_(i,e){return Yt(i.prev,i,e.prev)<0&&Yt(e.next,i,i.next)<0}function n_(i,e,t,n){let s=i;do s.z===0&&(s.z=Bu(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,i_(s)}function i_(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Bu(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function s_(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Im(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Ga(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Im(i,e,t,n,s,r,a,o)}function r_(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!a_(i,e)&&(mo(i,e)&&mo(e,i)&&o_(i,e)&&(Yt(i.prev,i,e.prev)||Yt(i,e.prev,e))||oa(i,e)&&Yt(i.prev,i,i.next)>0&&Yt(e.prev,e,e.next)>0)}function Yt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function oa(i,e){return i.x===e.x&&i.y===e.y}function Pm(i,e,t,n){let s=Nl(Yt(i,e,t)),r=Nl(Yt(i,e,n)),a=Nl(Yt(t,n,i)),o=Nl(Yt(t,n,e));return!!(s!==r&&a!==o||s===0&&Dl(i,t,e)||r===0&&Dl(i,n,e)||a===0&&Dl(t,i,n)||o===0&&Dl(t,e,n))}function Dl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Nl(i){return i>0?1:i<0?-1:0}function a_(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Pm(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function mo(i,e){return Yt(i.prev,i,i.next)<0?Yt(i,e,i.next)>=0&&Yt(i,i.prev,e)>=0:Yt(i,e,i.prev)<0||Yt(i,i.next,e)<0}function o_(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Lm(i,e){let t=zu(i.i,i.x,i.y),n=zu(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function kp(i,e,t,n){let s=zu(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function go(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function zu(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function l_(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}function Op(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Bp(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}function h_(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}function mr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(Fe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Fn(i){let e={};for(let t=0;t<i.length;t++){let n=mr(i[t]);for(let s in n)e[s]=n[s]}return e}function u_(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function gf(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:gt.workingColorSpace}function Ul(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function p_(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function zp(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function Nm(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}function m_(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Oi;case"vector":case"vector2":case"vector3":case"vector4":return zi;case"color":return vo;case"quaternion":return Bi;case"bool":case"boolean":return hs;case"string":return us}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function g_(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=m_(i.type);if(i.times===void 0){let t=[],n=[];Nm(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}function Hp(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}function yf(i,e,t,n){let s=E_(n);switch(t){case cf:return i*e;case Tc:return i*e/s.components*s.byteLength;case Ac:return i*e/s.components*s.byteLength;case pr:return i*e*2/s.components*s.byteLength;case Rc:return i*e*2/s.components*s.byteLength;case hf:return i*e*3/s.components*s.byteLength;case ri:return i*e*4/s.components*s.byteLength;case Cc:return i*e*4/s.components*s.byteLength;case Io:case Po:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Lo:case Do:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Pc:case Dc:return Math.max(i,16)*Math.max(e,8)/4;case Ic:case Lc:return Math.max(i,8)*Math.max(e,8)/2;case Nc:case Uc:case kc:case Oc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Fc:case Bc:case zc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Hc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Gc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Vc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Wc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Xc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case qc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Yc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Kc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case jc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Zc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Jc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case $c:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Qc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case eh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case th:case nh:case ih:return Math.ceil(i/4)*Math.ceil(e/4)*16;case sh:case rh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ah:case oh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function E_(i){switch(i){case Xn:case rf:return{byteLength:1,components:1};case ua:case af:case Wi:return{byteLength:2,components:1};case wc:case Ec:return{byteLength:2,components:4};case Ei:case Sc:case si:return{byteLength:4,components:1};case of:case lf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}var qp,Yu,Yp,Ao,_c,ca,bi,Rn,ln,Vi,tr,Ku,ju,Zu,Kp,Ps,jp,Zp,Jp,$p,Qp,em,tm,nm,Bl,zl,im,sm,rm,am,om,lm,cm,hm,um,Hl,Gl,Vl,nr,Wl,Xl,ql,Yl,yc,fm,dm,Si,Ju,$u,Qu,Ro,ef,tf,nf,Lu,pm,sf,Os,fr,vc,Mc,Co,En,hi,qr,tn,bc,dr,nn,ha,wi,Xn,rf,af,ua,Sc,Ei,si,Wi,wc,Ec,fa,of,lf,cf,hf,ri,Ui,Bs,Tc,Ac,pr,Rc,Cc,Io,Po,Lo,Do,Ic,Pc,Lc,Dc,Nc,Uc,Fc,kc,Oc,Bc,zc,Hc,Gc,Vc,Wc,Xc,qc,Yc,Kc,jc,Zc,Jc,$c,Qc,eh,th,nh,ih,sh,rh,ah,oh,ir,sr,Ol,Du,Nu,Uu,Fu,mm,uf,No,da,gm,lh,xm,ds,dt,Tn,Ya,wt,Qs,ku,_m,ym,vm,ch,Mm,bm,hh,Sm,Kl,ff,Mi,Yr,ap,jr,Am,rs,Dn,op,Va,rr,pf,ie,$n,P,iu,lp,rt,su,cp,hp,gt,Pr,jl,yx,Zr,vx,au,fn,Ht,Zl,Qn,Za,Jl,Qe,Lr,xi,Mx,bx,ws,cl,Zn,up,fp,fi,Ja,Sx,dp,Dr,$i,hl,Ua,wx,Ex,pp,mp,gp,xp,Tx,Nr,ou,Gt,Ge,Ax,Jr,Rm,Es,ul,Ae,Nn,$a,as,_i,Qi,cu,es,Ur,Fr,_p,hu,uu,fu,du,pu,mu,Is,ei,ts,yi,fl,kr,Or,Br,Ts,As,js,Fa,dl,pl,Zs,on,ml,Rx,$t,Qa,eo,Je,Cx,ka,xu,Vn,Ix,ci,_u,zr,Jn,Oa,vn,Et,$r,Bn,Qr,Px,zn,ns,yu,gl,Rs,vu,xl,Mu,ar,Kt,yp,Js,_l,vp,yl,vl,Ml,bu,bl,Mp,Sl,_e,bp,Sp,wp,Dx,Ep,El,Su,Tp,wu,to,ea,ta,Ap,Nx,no,Ls,Hr,Rp,Tl,Cp,Ux,Ba,za,os,Eu,Fx,kx,Di,$s,Ox,Al,na,Ds,$l,Ql,Ip,Ha,Rl,Tu,Pp,or,Lp,Dp,lr,io,ia,Np,Ou,Il,Pl,so,ro,An,Ns,ec,ao,xt,ls,cs,sn,sa,ti,ra,tc,Ll,Au,Ru,Cu,Fi,oo,nc,lo,ic,co,ho,uo,sc,rc,fo,aa,Hu,er,xo,c_,_o,Wt,Us,Hn,di,Fs,Dm,f_,d_,ni,ac,Ie,dn,yo,oc,lc,ki,cc,hc,uc,fc,Wn,hs,vo,Oi,dc,Bi,us,zi,Mo,Ni,pc,Um,Hi,is,Gu,la,Gr,mc,Un,hr,ur,Iu,Gp,Vp,bo,Fl,kl,Li,So,Cs,Wp,Xp,Jt,Vu,wo,Wu,ii,ks,Xu,Gi,fs,Pu,Eo,Vr,Wr,gc,xc,To,xf,x_,_f,__,y_,v_,M_,b_,S_,w_,qu,Ot,f2,vf=yn(()=>{qp=0,Yu=1,Yp=2,Ao=1,_c=2,ca=3,bi=0,Rn=1,ln=2,Vi=0,tr=1,Ku=2,ju=3,Zu=4,Kp=5,Ps=100,jp=101,Zp=102,Jp=103,$p=104,Qp=200,em=201,tm=202,nm=203,Bl=204,zl=205,im=206,sm=207,rm=208,am=209,om=210,lm=211,cm=212,hm=213,um=214,Hl=0,Gl=1,Vl=2,nr=3,Wl=4,Xl=5,ql=6,Yl=7,yc=0,fm=1,dm=2,Si=0,Ju=1,$u=2,Qu=3,Ro=4,ef=5,tf=6,nf=7,Lu="attached",pm="detached",sf=300,Os=301,fr=302,vc=303,Mc=304,Co=306,En=1e3,hi=1001,qr=1002,tn=1003,bc=1004,dr=1005,nn=1006,ha=1007,wi=1008,Xn=1009,rf=1010,af=1011,ua=1012,Sc=1013,Ei=1014,si=1015,Wi=1016,wc=1017,Ec=1018,fa=1020,of=35902,lf=35899,cf=1021,hf=1022,ri=1023,Ui=1026,Bs=1027,Tc=1028,Ac=1029,pr=1030,Rc=1031,Cc=1033,Io=33776,Po=33777,Lo=33778,Do=33779,Ic=35840,Pc=35841,Lc=35842,Dc=35843,Nc=36196,Uc=37492,Fc=37496,kc=37488,Oc=37489,Bc=37490,zc=37491,Hc=37808,Gc=37809,Vc=37810,Wc=37811,Xc=37812,qc=37813,Yc=37814,Kc=37815,jc=37816,Zc=37817,Jc=37818,$c=37819,Qc=37820,eh=37821,th=36492,nh=36494,ih=36495,sh=36283,rh=36284,ah=36285,oh=36286,ir=2300,sr=2301,Ol=2302,Du=2303,Nu=2400,Uu=2401,Fu=2402,mm=2500,uf=0,No=1,da=2,gm=3200,lh=0,xm=1,ds="",dt="srgb",Tn="srgb-linear",Ya="linear",wt="srgb",Qs=7680,ku=519,_m=512,ym=513,vm=514,ch=515,Mm=516,bm=517,hh=518,Sm=519,Kl=35044,ff="300 es",Mi=2e3,Yr=2001;ap={},jr=null;Am={[Hl]:Gl,[Vl]:ql,[Wl]:Yl,[nr]:Xl,[Gl]:Hl,[ql]:Vl,[Yl]:Wl,[Xl]:nr},rs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],op=1234567,Va=Math.PI/180,rr=180/Math.PI;pf={DEG2RAD:Va,RAD2DEG:rr,generateUUID:ui,clamp:lt,euclideanModulo:df,mapLinear:nx,inverseLerp:ix,lerp:Wa,damp:sx,pingpong:rx,smoothstep:ax,smootherstep:ox,randInt:lx,randFloat:cx,randFloatSpread:hx,seededRandom:ux,degToRad:fx,radToDeg:dx,isPowerOfTwo:px,ceilPowerOfTwo:mx,floorPowerOfTwo:gx,setQuaternionFromProperEuler:xx,normalize:Rt,denormalize:vi},ie=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$n=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],f=r[a+0],d=r[a+1],p=r[a+2],x=r[a+3];if(h!==x||l!==f||c!==d||u!==p){let g=l*f+c*d+u*p+h*x;g<0&&(f=-f,d=-d,p=-p,x=-x,g=-g);let m=1-o;if(g<.9995){let _=Math.acos(g),M=Math.sin(_);m=Math.sin(m*_)/M,o=Math.sin(o*_)/M,l=l*m+f*o,c=c*m+d*o,u=u*m+p*o,h=h*m+x*o}else{l=l*m+f*o,c=c*m+d*o,u=u*m+p*o,h=h*m+x*o;let _=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=_,c*=_,u*=_,h*=_}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return e[t]=o*p+u*h+l*d-c*f,e[t+1]=l*p+u*f+c*h-o*d,e[t+2]=c*p+u*d+o*f-l*h,e[t+3]=u*p-o*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),h=o(r/2),f=l(n/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"YXZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"ZXY":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"ZYX":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"YZX":this._x=f*u*h+c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h-f*d*p;break;case"XZY":this._x=f*u*h-c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h+f*d*p;break;default:Fe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+o+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>h){let d=2*Math.sqrt(1+n-o-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>h){let d=2*Math.sqrt(1+o-n-h);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(lt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(lp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(lp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),h=2*(r*n-a*t);return this.x=t+l*c+a*h-o*u,this.y=n+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return iu.copy(this).projectOnVector(e),this.sub(iu)}reflect(e){return this.sub(iu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},iu=new P,lp=new $n,rt=class i{constructor(e,t,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],p=n[8],x=s[0],g=s[3],m=s[6],_=s[1],M=s[4],y=s[7],E=s[2],S=s[5],A=s[8];return r[0]=a*x+o*_+l*E,r[3]=a*g+o*M+l*S,r[6]=a*m+o*y+l*A,r[1]=c*x+u*_+h*E,r[4]=c*g+u*M+h*S,r[7]=c*m+u*y+h*A,r[2]=f*x+d*_+p*E,r[5]=f*g+d*M+p*S,r[8]=f*m+d*y+p*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,f=o*l-u*r,d=c*r-a*l,p=t*h+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=h*x,e[1]=(s*c-u*n)*x,e[2]=(o*n-s*a)*x,e[3]=f*x,e[4]=(u*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(su.makeScale(e,t)),this}rotate(e){return this.premultiply(su.makeRotation(-e)),this}translate(e,t){return this.premultiply(su.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},su=new rt,cp=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hp=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);gt=_x();jl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Pr===void 0&&(Pr=Kr("canvas")),Pr.width=e.width,Pr.height=e.height;let s=Pr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Pr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Kr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ss(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ss(t[n]/255)*255):t[n]=ss(t[n]);return{data:t,width:e.width,height:e.height}}else return Fe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},yx=0,Zr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:yx++}),this.uuid=ui(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ru(s[a].image)):r.push(ru(s[a]))}else r=ru(s);n.url=r}return t||(e.images[this.uuid]=n),n}};vx=0,au=new P,fn=class i extends rs{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=hi,s=hi,r=nn,a=wi,o=ri,l=Xn,c=i.DEFAULT_ANISOTROPY,u=ds){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vx++}),this.uuid=ui(),this.name="",this.source=new Zr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ie(0,0),this.repeat=new ie(1,1),this.center=new ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(au).x}get height(){return this.source.getSize(au).y}get depth(){return this.source.getSize(au).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Fe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Fe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==sf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case En:e.x=e.x-Math.floor(e.x);break;case hi:e.x=e.x<0?0:1;break;case qr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case En:e.y=e.y-Math.floor(e.y);break;case hi:e.y=e.y<0?0:1;break;case qr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=sf;fn.DEFAULT_ANISOTROPY=1;Ht=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,y=(d+1)/2,E=(m+1)/2,S=(u+f)/4,A=(h+x)/4,v=(p+g)/4;return M>y&&M>E?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=S/n,r=A/n):y>E?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=S/s,r=v/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=A/r,s=v/r),this.set(n,s,r,t),this}let _=Math.sqrt((g-p)*(g-p)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(h-x)/_,this.z=(f-u)/_,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this.w=lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this.w=lt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Zl=class extends rs{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ht(0,0,e,t),this.scissorTest=!1,this.viewport=new Ht(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:n.depth},r=new fn(s),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:nn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Zr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qn=class extends Zl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Za=class extends fn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Jl=class extends fn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Qe=class i{constructor(e,t,n,s,r,a,o,l,c,u,h,f,d,p,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,h,f,d,p,x,g)}set(e,t,n,s,r,a,o,l,c,u,h,f,d,p,x,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=f,m[3]=d,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Lr.setFromMatrixColumn(e,0).length(),r=1/Lr.setFromMatrixColumn(e,1).length(),a=1/Lr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=a*u,d=a*h,p=o*u,x=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+p*c,t[5]=f-x*c,t[9]=-o*l,t[2]=x-f*c,t[6]=p+d*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*u,d=l*h,p=c*u,x=c*h;t[0]=f+x*o,t[4]=p*o-d,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=d*o-p,t[6]=x+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*u,d=l*h,p=c*u,x=c*h;t[0]=f-x*o,t[4]=-a*h,t[8]=p+d*o,t[1]=d+p*o,t[5]=a*u,t[9]=x-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*u,d=a*h,p=o*u,x=o*h;t[0]=l*u,t[4]=p*c-d,t[8]=f*c+x,t[1]=l*h,t[5]=x*c+f,t[9]=d*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,d=a*c,p=o*l,x=o*c;t[0]=l*u,t[4]=x-f*h,t[8]=p*h+d,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=d*h+p,t[10]=f-x*h}else if(e.order==="XZY"){let f=a*l,d=a*c,p=o*l,x=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+x,t[5]=a*u,t[9]=d*h-p,t[2]=p*h-d,t[6]=o*u,t[10]=x*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Mx,e,bx)}lookAt(e,t,n){let s=this.elements;return Zn.subVectors(e,t),Zn.lengthSq()===0&&(Zn.z=1),Zn.normalize(),ws.crossVectors(n,Zn),ws.lengthSq()===0&&(Math.abs(n.z)===1?Zn.x+=1e-4:Zn.z+=1e-4,Zn.normalize(),ws.crossVectors(n,Zn)),ws.normalize(),cl.crossVectors(Zn,ws),s[0]=ws.x,s[4]=cl.x,s[8]=Zn.x,s[1]=ws.y,s[5]=cl.y,s[9]=Zn.y,s[2]=ws.z,s[6]=cl.z,s[10]=Zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],p=n[2],x=n[6],g=n[10],m=n[14],_=n[3],M=n[7],y=n[11],E=n[15],S=s[0],A=s[4],v=s[8],w=s[12],L=s[1],C=s[5],N=s[9],k=s[13],z=s[2],B=s[6],G=s[10],V=s[14],J=s[3],Q=s[7],re=s[11],ge=s[15];return r[0]=a*S+o*L+l*z+c*J,r[4]=a*A+o*C+l*B+c*Q,r[8]=a*v+o*N+l*G+c*re,r[12]=a*w+o*k+l*V+c*ge,r[1]=u*S+h*L+f*z+d*J,r[5]=u*A+h*C+f*B+d*Q,r[9]=u*v+h*N+f*G+d*re,r[13]=u*w+h*k+f*V+d*ge,r[2]=p*S+x*L+g*z+m*J,r[6]=p*A+x*C+g*B+m*Q,r[10]=p*v+x*N+g*G+m*re,r[14]=p*w+x*k+g*V+m*ge,r[3]=_*S+M*L+y*z+E*J,r[7]=_*A+M*C+y*B+E*Q,r[11]=_*v+M*N+y*G+E*re,r[15]=_*w+M*k+y*V+E*ge,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],p=e[3],x=e[7],g=e[11],m=e[15],_=l*d-c*f,M=o*d-c*h,y=o*f-l*h,E=a*d-c*u,S=a*f-l*u,A=a*h-o*u;return t*(x*_-g*M+m*y)-n*(p*_-g*E+m*S)+s*(p*M-x*E+m*A)-r*(p*y-x*S+g*A)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],p=e[12],x=e[13],g=e[14],m=e[15],_=t*o-n*a,M=t*l-s*a,y=t*c-r*a,E=n*l-s*o,S=n*c-r*o,A=s*c-r*l,v=u*x-h*p,w=u*g-f*p,L=u*m-d*p,C=h*g-f*x,N=h*m-d*x,k=f*m-d*g,z=_*k-M*N+y*C+E*L-S*w+A*v;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/z;return e[0]=(o*k-l*N+c*C)*B,e[1]=(s*N-n*k-r*C)*B,e[2]=(x*A-g*S+m*E)*B,e[3]=(f*S-h*A-d*E)*B,e[4]=(l*L-a*k-c*w)*B,e[5]=(t*k-s*L+r*w)*B,e[6]=(g*y-p*A-m*M)*B,e[7]=(u*A-f*y+d*M)*B,e[8]=(a*N-o*L+c*v)*B,e[9]=(n*L-t*N-r*v)*B,e[10]=(p*S-x*y+m*_)*B,e[11]=(h*y-u*S-d*_)*B,e[12]=(o*w-a*C-l*v)*B,e[13]=(t*C-n*w+s*v)*B,e[14]=(x*M-p*E-g*_)*B,e[15]=(u*E-h*M+f*_)*B,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,h=o+o,f=r*c,d=r*u,p=r*h,x=a*u,g=a*h,m=o*h,_=l*c,M=l*u,y=l*h,E=n.x,S=n.y,A=n.z;return s[0]=(1-(x+m))*E,s[1]=(d+y)*E,s[2]=(p-M)*E,s[3]=0,s[4]=(d-y)*S,s[5]=(1-(f+m))*S,s[6]=(g+_)*S,s[7]=0,s[8]=(p+M)*A,s[9]=(g-_)*A,s[10]=(1-(f+x))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinant();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Lr.set(s[0],s[1],s[2]).length(),o=Lr.set(s[4],s[5],s[6]).length(),l=Lr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),xi.copy(this);let c=1/a,u=1/o,h=1/l;return xi.elements[0]*=c,xi.elements[1]*=c,xi.elements[2]*=c,xi.elements[4]*=u,xi.elements[5]*=u,xi.elements[6]*=u,xi.elements[8]*=h,xi.elements[9]*=h,xi.elements[10]*=h,t.setFromRotationMatrix(xi),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Mi,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===Mi)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Yr)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Mi,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===Mi)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===Yr)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Lr=new P,xi=new Qe,Mx=new P(0,0,0),bx=new P(1,1,1),ws=new P,cl=new P,Zn=new P,up=new Qe,fp=new $n,fi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-lt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(lt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-lt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(lt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Fe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return up.makeRotationFromQuaternion(e),this.setFromRotationMatrix(up,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return fp.setFromEuler(this),this.setFromQuaternion(fp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fi.DEFAULT_ORDER="XYZ";Ja=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Sx=0,dp=new P,Dr=new $n,$i=new Qe,hl=new P,Ua=new P,wx=new P,Ex=new $n,pp=new P(1,0,0),mp=new P(0,1,0),gp=new P(0,0,1),xp={type:"added"},Tx={type:"removed"},Nr={type:"childadded",child:null},ou={type:"childremoved",child:null},Gt=class i extends rs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sx++}),this.uuid=ui(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new P,t=new fi,n=new $n,s=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Qe},normalMatrix:{value:new rt}}),this.matrix=new Qe,this.matrixWorld=new Qe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ja,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Dr.setFromAxisAngle(e,t),this.quaternion.multiply(Dr),this}rotateOnWorldAxis(e,t){return Dr.setFromAxisAngle(e,t),this.quaternion.premultiply(Dr),this}rotateX(e){return this.rotateOnAxis(pp,e)}rotateY(e){return this.rotateOnAxis(mp,e)}rotateZ(e){return this.rotateOnAxis(gp,e)}translateOnAxis(e,t){return dp.copy(e).applyQuaternion(this.quaternion),this.position.add(dp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(pp,e)}translateY(e){return this.translateOnAxis(mp,e)}translateZ(e){return this.translateOnAxis(gp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4($i.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?hl.copy(e):hl.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ua.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$i.lookAt(Ua,hl,this.up):$i.lookAt(hl,Ua,this.up),this.quaternion.setFromRotationMatrix($i),s&&($i.extractRotation(s.matrixWorld),Dr.setFromRotationMatrix($i),this.quaternion.premultiply(Dr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xp),Nr.child=e,this.dispatchEvent(Nr),Nr.child=null):je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Tx),ou.child=e,this.dispatchEvent(ou),ou.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),$i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),$i.multiply(e.parent.matrixWorld)),e.applyMatrix4($i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xp),Nr.child=e,this.dispatchEvent(Nr),Nr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ua,e,wx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ua,Ex,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),f=a(e.skeletons),d=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),e.pivot!==null&&(this.pivot=e.pivot.clone()),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Gt.DEFAULT_UP=new P(0,1,0);Gt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Ge=class extends Gt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ax={type:"move"},Jr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ge,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ge,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ge,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ax)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ge;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Rm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Es={h:0,s:0,l:0},ul={h:0,s:0,l:0};Ae=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=dt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=gt.workingColorSpace){return this.r=e,this.g=t,this.b=n,gt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=gt.workingColorSpace){if(e=df(e,1),t=lt(t,0,1),n=lt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=lu(a,r,e+1/3),this.g=lu(a,r,e),this.b=lu(a,r,e-1/3)}return gt.colorSpaceToWorking(this,s),this}setStyle(e,t=dt){function n(r){r!==void 0&&parseFloat(r)<1&&Fe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Fe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Fe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=dt){let n=Rm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Fe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ss(e.r),this.g=ss(e.g),this.b=ss(e.b),this}copyLinearToSRGB(e){return this.r=Xr(e.r),this.g=Xr(e.g),this.b=Xr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=dt){return gt.workingToColorSpace(Nn.copy(this),e),Math.round(lt(Nn.r*255,0,255))*65536+Math.round(lt(Nn.g*255,0,255))*256+Math.round(lt(Nn.b*255,0,255))}getHexString(e=dt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.workingToColorSpace(Nn.copy(this),t);let n=Nn.r,s=Nn.g,r=Nn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=gt.workingColorSpace){return gt.workingToColorSpace(Nn.copy(this),t),e.r=Nn.r,e.g=Nn.g,e.b=Nn.b,e}getStyle(e=dt){gt.workingToColorSpace(Nn.copy(this),e);let t=Nn.r,n=Nn.g,s=Nn.b;return e!==dt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Es),this.setHSL(Es.h+e,Es.s+t,Es.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Es),e.getHSL(ul);let n=Wa(Es.h,ul.h,t),s=Wa(Es.s,ul.s,t),r=Wa(Es.l,ul.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Nn=new Ae;Ae.NAMES=Rm;$a=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ae(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},as=class extends Gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fi,this.environmentIntensity=1,this.environmentRotation=new fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},_i=new P,Qi=new P,cu=new P,es=new P,Ur=new P,Fr=new P,_p=new P,hu=new P,uu=new P,fu=new P,du=new Ht,pu=new Ht,mu=new Ht,Is=class i{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),_i.subVectors(e,t),s.cross(_i);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){_i.subVectors(s,t),Qi.subVectors(n,t),cu.subVectors(e,t);let a=_i.dot(_i),o=_i.dot(Qi),l=_i.dot(cu),c=Qi.dot(Qi),u=Qi.dot(cu),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(c*l-o*u)*f,p=(a*u-o*l)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,es)===null?!1:es.x>=0&&es.y>=0&&es.x+es.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,es)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,es.x),l.addScaledVector(a,es.y),l.addScaledVector(o,es.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return du.setScalar(0),pu.setScalar(0),mu.setScalar(0),du.fromBufferAttribute(e,t),pu.fromBufferAttribute(e,n),mu.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(du,r.x),a.addScaledVector(pu,r.y),a.addScaledVector(mu,r.z),a}static isFrontFacing(e,t,n,s){return _i.subVectors(n,t),Qi.subVectors(e,t),_i.cross(Qi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _i.subVectors(this.c,this.b),Qi.subVectors(this.a,this.b),_i.cross(Qi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Ur.subVectors(s,n),Fr.subVectors(r,n),hu.subVectors(e,n);let l=Ur.dot(hu),c=Fr.dot(hu);if(l<=0&&c<=0)return t.copy(n);uu.subVectors(e,s);let u=Ur.dot(uu),h=Fr.dot(uu);if(u>=0&&h<=u)return t.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(n).addScaledVector(Ur,a);fu.subVectors(e,r);let d=Ur.dot(fu),p=Fr.dot(fu);if(p>=0&&d<=p)return t.copy(r);let x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Fr,o);let g=u*p-d*h;if(g<=0&&h-u>=0&&d-p>=0)return _p.subVectors(r,s),o=(h-u)/(h-u+(d-p)),t.copy(s).addScaledVector(_p,o);let m=1/(g+x+f);return a=x*m,o=f*m,t.copy(n).addScaledVector(Ur,a).addScaledVector(Fr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ei=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(yi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(yi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=yi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,yi):yi.fromBufferAttribute(r,a),yi.applyMatrix4(e.matrixWorld),this.expandByPoint(yi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),fl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),fl.copy(n.boundingBox)),fl.applyMatrix4(e.matrixWorld),this.union(fl)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,yi),yi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Fa),dl.subVectors(this.max,Fa),kr.subVectors(e.a,Fa),Or.subVectors(e.b,Fa),Br.subVectors(e.c,Fa),Ts.subVectors(Or,kr),As.subVectors(Br,Or),js.subVectors(kr,Br);let t=[0,-Ts.z,Ts.y,0,-As.z,As.y,0,-js.z,js.y,Ts.z,0,-Ts.x,As.z,0,-As.x,js.z,0,-js.x,-Ts.y,Ts.x,0,-As.y,As.x,0,-js.y,js.x,0];return!gu(t,kr,Or,Br,dl)||(t=[1,0,0,0,1,0,0,0,1],!gu(t,kr,Or,Br,dl))?!1:(pl.crossVectors(Ts,As),t=[pl.x,pl.y,pl.z],gu(t,kr,Or,Br,dl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,yi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(yi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ts[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ts[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ts[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ts[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ts[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ts[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ts[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ts[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ts),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ts=[new P,new P,new P,new P,new P,new P,new P,new P],yi=new P,fl=new ei,kr=new P,Or=new P,Br=new P,Ts=new P,As=new P,js=new P,Fa=new P,dl=new P,pl=new P,Zs=new P;on=new P,ml=new ie,Rx=0,$t=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Rx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Kl,this.updateRanges=[],this.gpuType=si,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ml.fromBufferAttribute(this,t),ml.applyMatrix3(e),this.setXY(t,ml.x,ml.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix3(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix4(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyNormalMatrix(e),this.setXYZ(t,on.x,on.y,on.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.transformDirection(e),this.setXYZ(t,on.x,on.y,on.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=vi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Rt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=vi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=vi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=vi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=vi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array),s=Rt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array),s=Rt(s,this.array),r=Rt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Kl&&(e.usage=this.usage),e}},Qa=class extends $t{constructor(e,t,n){super(new Uint16Array(e),t,n)}},eo=class extends $t{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Je=class extends $t{constructor(e,t,n){super(new Float32Array(e),t,n)}},Cx=new ei,ka=new P,xu=new P,Vn=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Cx.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ka.subVectors(e,this.center);let t=ka.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ka,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(xu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ka.copy(e.center).add(xu)),this.expandByPoint(ka.copy(e.center).sub(xu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ix=0,ci=new Qe,_u=new Gt,zr=new P,Jn=new ei,Oa=new ei,vn=new P,Et=class i extends rs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ix++}),this.uuid=ui(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ex(e)?eo:Qa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new rt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ci.makeRotationFromQuaternion(e),this.applyMatrix4(ci),this}rotateX(e){return ci.makeRotationX(e),this.applyMatrix4(ci),this}rotateY(e){return ci.makeRotationY(e),this.applyMatrix4(ci),this}rotateZ(e){return ci.makeRotationZ(e),this.applyMatrix4(ci),this}translate(e,t,n){return ci.makeTranslation(e,t,n),this.applyMatrix4(ci),this}scale(e,t,n){return ci.makeScale(e,t,n),this.applyMatrix4(ci),this}lookAt(e){return _u.lookAt(e),_u.updateMatrix(),this.applyMatrix4(_u.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zr).negate(),this.translate(zr.x,zr.y,zr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Je(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Fe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ei);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Jn.setFromBufferAttribute(r),this.morphTargetsRelative?(vn.addVectors(this.boundingBox.min,Jn.min),this.boundingBox.expandByPoint(vn),vn.addVectors(this.boundingBox.max,Jn.max),this.boundingBox.expandByPoint(vn)):(this.boundingBox.expandByPoint(Jn.min),this.boundingBox.expandByPoint(Jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(Jn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Oa.setFromBufferAttribute(o),this.morphTargetsRelative?(vn.addVectors(Jn.min,Oa.min),Jn.expandByPoint(vn),vn.addVectors(Jn.max,Oa.max),Jn.expandByPoint(vn)):(Jn.expandByPoint(Oa.min),Jn.expandByPoint(Oa.max))}Jn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)vn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(vn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)vn.fromBufferAttribute(o,c),l&&(zr.fromBufferAttribute(e,c),vn.add(zr)),s=Math.max(s,n.distanceToSquared(vn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new $t(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let v=0;v<n.count;v++)o[v]=new P,l[v]=new P;let c=new P,u=new P,h=new P,f=new ie,d=new ie,p=new ie,x=new P,g=new P;function m(v,w,L){c.fromBufferAttribute(n,v),u.fromBufferAttribute(n,w),h.fromBufferAttribute(n,L),f.fromBufferAttribute(r,v),d.fromBufferAttribute(r,w),p.fromBufferAttribute(r,L),u.sub(c),h.sub(c),d.sub(f),p.sub(f);let C=1/(d.x*p.y-p.x*d.y);isFinite(C)&&(x.copy(u).multiplyScalar(p.y).addScaledVector(h,-d.y).multiplyScalar(C),g.copy(h).multiplyScalar(d.x).addScaledVector(u,-p.x).multiplyScalar(C),o[v].add(x),o[w].add(x),o[L].add(x),l[v].add(g),l[w].add(g),l[L].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let v=0,w=_.length;v<w;++v){let L=_[v],C=L.start,N=L.count;for(let k=C,z=C+N;k<z;k+=3)m(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let M=new P,y=new P,E=new P,S=new P;function A(v){E.fromBufferAttribute(s,v),S.copy(E);let w=o[v];M.copy(w),M.sub(E.multiplyScalar(E.dot(w))).normalize(),y.crossVectors(S,w);let C=y.dot(l[v])<0?-1:1;a.setXYZW(v,M.x,M.y,M.z,C)}for(let v=0,w=_.length;v<w;++v){let L=_[v],C=L.start,N=L.count;for(let k=C,z=C+N;k<z;k+=3)A(e.getX(k+0)),A(e.getX(k+1)),A(e.getX(k+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new $t(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new P,r=new P,a=new P,o=new P,l=new P,c=new P,u=new P,h=new P;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),x=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,g),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),o.add(u),l.add(u),c.add(u),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)vn.fromBufferAttribute(e,t),vn.normalize(),e.setXYZ(t,vn.x,vn.y,vn.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,h=o.normalized,f=new c.constructor(l.length*u),d=0,p=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*u;for(let m=0;m<u;m++)f[p++]=c[d++]}return new $t(f,u,h)}if(this.index===null)return Fe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=e(f,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},$r=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Kl,this.updateRanges=[],this.version=0,this.uuid=ui()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ui()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ui()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Bn=new P,Qr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.applyMatrix4(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.applyNormalMatrix(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.transformDirection(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=vi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Rt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=vi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=vi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=vi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=vi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array),s=Rt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array),s=Rt(s,this.array),r=Rt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Ka("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new $t(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ka("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Px=0,zn=class extends rs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Px++}),this.uuid=ui(),this.name="",this.type="Material",this.blending=tr,this.side=bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bl,this.blendDst=zl,this.blendEquation=Ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ae(0,0,0),this.blendAlpha=0,this.depthFunc=nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ku,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qs,this.stencilZFail=Qs,this.stencilZPass=Qs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Fe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Fe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==tr&&(n.blending=this.blending),this.side!==bi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Bl&&(n.blendSrc=this.blendSrc),this.blendDst!==zl&&(n.blendDst=this.blendDst),this.blendEquation!==Ps&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==nr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ku&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Qs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Qs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Qs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ns=new P,yu=new P,gl=new P,Rs=new P,vu=new P,xl=new P,Mu=new P,ar=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ns)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ns.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ns.copy(this.origin).addScaledVector(this.direction,t),ns.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){yu.copy(e).add(t).multiplyScalar(.5),gl.copy(t).sub(e).normalize(),Rs.copy(this.origin).sub(yu);let r=e.distanceTo(t)*.5,a=-this.direction.dot(gl),o=Rs.dot(this.direction),l=-Rs.dot(gl),c=Rs.lengthSq(),u=Math.abs(1-a*a),h,f,d,p;if(u>0)if(h=a*l-o,f=a*o-l,p=r*u,h>=0)if(f>=-p)if(f<=p){let x=1/u;h*=x,f*=x,d=h*(h+a*f+2*o)+f*(a*h+f+2*l)+c}else f=r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f<=-p?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=p?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(yu).addScaledVector(gl,f),d}intersectSphere(e,t){ns.subVectors(e.center,this.origin);let n=ns.dot(this.direction),s=ns.dot(ns)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ns)!==null}intersectTriangle(e,t,n,s,r){vu.subVectors(t,e),xl.subVectors(n,e),Mu.crossVectors(vu,xl);let a=this.direction.dot(Mu),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Rs.subVectors(this.origin,e);let l=o*this.direction.dot(xl.crossVectors(Rs,xl));if(l<0)return null;let c=o*this.direction.dot(vu.cross(Rs));if(c<0||l+c>a)return null;let u=-o*Rs.dot(Mu);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Kt=class extends zn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.combine=yc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},yp=new Qe,Js=new ar,_l=new Vn,vp=new P,yl=new P,vl=new P,Ml=new P,bu=new P,bl=new P,Mp=new P,Sl=new P,_e=class extends Gt{constructor(e=new Et,t=new Kt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){bl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],h=r[l];u!==0&&(bu.fromBufferAttribute(h,e),a?bl.addScaledVector(bu,u):bl.addScaledVector(bu.sub(t),u))}t.add(bl)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_l.copy(n.boundingSphere),_l.applyMatrix4(r),Js.copy(e.ray).recast(e.near),!(_l.containsPoint(Js.origin)===!1&&(Js.intersectSphere(_l,vp)===null||Js.origin.distanceToSquared(vp)>(e.far-e.near)**2))&&(yp.copy(r).invert(),Js.copy(e.ray).applyMatrix4(yp),!(n.boundingBox!==null&&Js.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Js)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=f.length;p<x;p++){let g=f[p],m=a[g.materialIndex],_=Math.max(g.start,d.start),M=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let y=_,E=M;y<E;y+=3){let S=o.getX(y),A=o.getX(y+1),v=o.getX(y+2);s=wl(this,m,e,n,c,u,h,S,A,v),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let _=o.getX(g),M=o.getX(g+1),y=o.getX(g+2);s=wl(this,a,e,n,c,u,h,_,M,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=f.length;p<x;p++){let g=f[p],m=a[g.materialIndex],_=Math.max(g.start,d.start),M=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let y=_,E=M;y<E;y+=3){let S=y,A=y+1,v=y+2;s=wl(this,m,e,n,c,u,h,S,A,v),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let _=g,M=g+1,y=g+2;s=wl(this,a,e,n,c,u,h,_,M,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};bp=new P,Sp=new Ht,wp=new Ht,Dx=new P,Ep=new Qe,El=new P,Su=new Vn,Tp=new Qe,wu=new ar,to=class extends _e{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Lu,this.bindMatrix=new Qe,this.bindMatrixInverse=new Qe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ei),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,El),this.boundingBox.expandByPoint(El)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Vn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,El),this.boundingSphere.expandByPoint(El)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Su.copy(this.boundingSphere),Su.applyMatrix4(s),e.ray.intersectsSphere(Su)!==!1&&(Tp.copy(s).invert(),wu.copy(e.ray).applyMatrix4(Tp),!(this.boundingBox!==null&&wu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,wu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ht,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Lu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===pm?this.bindMatrixInverse.copy(this.bindMatrix).invert():Fe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Sp.fromBufferAttribute(s.attributes.skinIndex,e),wp.fromBufferAttribute(s.attributes.skinWeight,e),bp.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=wp.getComponent(r);if(a!==0){let o=Sp.getComponent(r);Ep.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Dx.copy(bp).applyMatrix4(Ep),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},ea=class extends Gt{constructor(){super(),this.isBone=!0,this.type="Bone"}},ta=class extends fn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=tn,u=tn,h,f){super(null,a,o,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ap=new Qe,Nx=new Qe,no=class i{constructor(e=[],t=[]){this.uuid=ui(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Fe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Qe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Qe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Nx;Ap.multiplyMatrices(o,t[r]),Ap.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ta(t,e,e,ri,si);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(Fe("Skeleton: No bone found with UUID:",r),a=new ea),this.bones.push(a),this.boneInverses.push(new Qe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},Ls=class extends $t{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Hr=new Qe,Rp=new Qe,Tl=[],Cp=new ei,Ux=new Qe,Ba=new _e,za=new Vn,os=class extends _e{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ls(new Float32Array(n*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ux)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ei),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Hr),Cp.copy(e.boundingBox).applyMatrix4(Hr),this.boundingBox.union(Cp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Vn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Hr),za.copy(e.boundingSphere).applyMatrix4(Hr),this.boundingSphere.union(za)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=e.previousInstanceMatrix.clone()),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Ba.geometry=this.geometry,Ba.material=this.material,Ba.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),za.copy(this.boundingSphere),za.applyMatrix4(n),e.ray.intersectsSphere(za)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Hr),Rp.multiplyMatrices(n,Hr),Ba.matrixWorld=Rp,Ba.raycast(e,Tl);for(let a=0,o=Tl.length;a<o;a++){let l=Tl[a];l.instanceId=r,l.object=this,t.push(l)}Tl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ls(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ta(new Float32Array(s*this.count),s,this.count,Tc,si));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Eu=new P,Fx=new P,kx=new rt,Di=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Eu.subVectors(n,t).cross(Fx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Eu),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||kx.getNormalMatrix(e),s=this.coplanarPoint(Eu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},$s=new Vn,Ox=new ie(.5,.5),Al=new P,na=class{constructor(e=new Di,t=new Di,n=new Di,s=new Di,r=new Di,a=new Di){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Mi,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],d=r[7],p=r[8],x=r[9],g=r[10],m=r[11],_=r[12],M=r[13],y=r[14],E=r[15];if(s[0].setComponents(c-a,d-u,m-p,E-_).normalize(),s[1].setComponents(c+a,d+u,m+p,E+_).normalize(),s[2].setComponents(c+o,d+h,m+x,E+M).normalize(),s[3].setComponents(c-o,d-h,m-x,E-M).normalize(),n)s[4].setComponents(l,f,g,y).normalize(),s[5].setComponents(c-l,d-f,m-g,E-y).normalize();else if(s[4].setComponents(c-l,d-f,m-g,E-y).normalize(),t===Mi)s[5].setComponents(c+l,d+f,m+g,E+y).normalize();else if(t===Yr)s[5].setComponents(l,f,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),$s.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),$s.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere($s)}intersectsSprite(e){$s.center.set(0,0,0);let t=Ox.distanceTo(e.center);return $s.radius=.7071067811865476+t,$s.applyMatrix4(e.matrixWorld),this.intersectsSphere($s)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Al.x=s.normal.x>0?e.max.x:e.min.x,Al.y=s.normal.y>0?e.max.y:e.min.y,Al.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Al)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ds=class extends zn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ae(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},$l=new P,Ql=new P,Ip=new Qe,Ha=new ar,Rl=new Vn,Tu=new P,Pp=new P,or=class extends Gt{constructor(e=new Et,t=new Ds){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)$l.fromBufferAttribute(t,s-1),Ql.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=$l.distanceTo(Ql);e.setAttribute("lineDistance",new Je(n,1))}else Fe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Rl.copy(n.boundingSphere),Rl.applyMatrix4(s),Rl.radius+=r,e.ray.intersectsSphere(Rl)===!1)return;Ip.copy(s).invert(),Ha.copy(e.ray).applyMatrix4(Ip);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let x=d,g=p-1;x<g;x+=c){let m=u.getX(x),_=u.getX(x+1),M=Cl(this,e,Ha,l,m,_,x);M&&t.push(M)}if(this.isLineLoop){let x=u.getX(p-1),g=u.getX(d),m=Cl(this,e,Ha,l,x,g,p-1);m&&t.push(m)}}else{let d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let x=d,g=p-1;x<g;x+=c){let m=Cl(this,e,Ha,l,x,x+1,x);m&&t.push(m)}if(this.isLineLoop){let x=Cl(this,e,Ha,l,p-1,d,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};Lp=new P,Dp=new P,lr=class extends or{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Lp.fromBufferAttribute(t,s),Dp.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Lp.distanceTo(Dp);e.setAttribute("lineDistance",new Je(n,1))}else Fe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},io=class extends or{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ia=class extends zn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ae(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Np=new Qe,Ou=new ar,Il=new Vn,Pl=new P,so=class extends Gt{constructor(e=new Et,t=new ia){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Il.copy(n.boundingSphere),Il.applyMatrix4(s),Il.radius+=r,e.ray.intersectsSphere(Il)===!1)return;Np.copy(s).invert(),Ou.copy(e.ray).applyMatrix4(Np);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=f,x=d;p<x;p++){let g=c.getX(p);Pl.fromBufferAttribute(h,g),Up(Pl,g,l,s,e,t,this)}}else{let f=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let p=f,x=d;p<x;p++)Pl.fromBufferAttribute(h,p),Up(Pl,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};ro=class extends fn{constructor(e=[],t=Os,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},An=class extends fn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ns=class extends fn{constructor(e,t,n=Ei,s,r,a,o=tn,l=tn,c,u=Ui,h=1){if(u!==Ui&&u!==Bs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Zr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ec=class extends Ns{constructor(e,t=Ei,n=Os,s,r,a=tn,o=tn,l,c=Ui){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ao=class extends fn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},xt=class i extends Et{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],f=0,d=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Je(c,3)),this.setAttribute("normal",new Je(u,3)),this.setAttribute("uv",new Je(h,2));function p(x,g,m,_,M,y,E,S,A,v,w){let L=y/A,C=E/v,N=y/2,k=E/2,z=S/2,B=A+1,G=v+1,V=0,J=0,Q=new P;for(let re=0;re<G;re++){let ge=re*C-k;for(let ye=0;ye<B;ye++){let Ke=ye*L-N;Q[x]=Ke*_,Q[g]=ge*M,Q[m]=z,c.push(Q.x,Q.y,Q.z),Q[x]=0,Q[g]=0,Q[m]=S>0?1:-1,u.push(Q.x,Q.y,Q.z),h.push(ye/A),h.push(1-re/v),V+=1}}for(let re=0;re<v;re++)for(let ge=0;ge<A;ge++){let ye=f+ge+B*re,Ke=f+ge+B*(re+1),vt=f+(ge+1)+B*(re+1),Ct=f+(ge+1)+B*re;l.push(ye,Ke,Ct),l.push(Ke,vt,Ct),J+=6}o.addGroup(d,J,w),d+=J,f+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},ls=class i extends Et{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],u=t/2,h=Math.PI/2*e,f=t,d=2*h+f,p=n*2+r,x=s+1,g=new P,m=new P;for(let _=0;_<=p;_++){let M=0,y=0,E=0,S=0;if(_<=n){let w=_/n,L=w*Math.PI/2;y=-u-e*Math.cos(L),E=e*Math.sin(L),S=-e*Math.cos(L),M=w*h}else if(_<=n+r){let w=(_-n)/r;y=-u+w*t,E=e,S=0,M=h+w*f}else{let w=(_-n-r)/n,L=w*Math.PI/2;y=u+e*Math.sin(L),E=e*Math.cos(L),S=e*Math.sin(L),M=h+f+w*h}let A=Math.max(0,Math.min(1,M/d)),v=0;_===0?v=.5/s:_===p&&(v=-.5/s);for(let w=0;w<=s;w++){let L=w/s,C=L*Math.PI*2,N=Math.sin(C),k=Math.cos(C);m.x=-E*k,m.y=y,m.z=E*N,o.push(m.x,m.y,m.z),g.set(-E*k,S,E*N),g.normalize(),l.push(g.x,g.y,g.z),c.push(L+v,A)}if(_>0){let w=(_-1)*x;for(let L=0;L<s;L++){let C=w+L,N=w+L+1,k=_*x+L,z=_*x+L+1;a.push(C,N,k),a.push(N,z,k)}}}this.setIndex(a),this.setAttribute("position",new Je(o,3)),this.setAttribute("normal",new Je(l,3)),this.setAttribute("uv",new Je(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},cs=class i extends Et{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new P,u=new ie;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let d=n+h/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[f]/e+1)/2,u.y=(a[f+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Je(a,3)),this.setAttribute("normal",new Je(o,3)),this.setAttribute("uv",new Je(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},sn=class i extends Et{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],p=0,x=[],g=n/2,m=0;_(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new Je(h,3)),this.setAttribute("normal",new Je(f,3)),this.setAttribute("uv",new Je(d,2));function _(){let y=new P,E=new P,S=0,A=(t-e)/n;for(let v=0;v<=r;v++){let w=[],L=v/r,C=L*(t-e)+e;for(let N=0;N<=s;N++){let k=N/s,z=k*l+o,B=Math.sin(z),G=Math.cos(z);E.x=C*B,E.y=-L*n+g,E.z=C*G,h.push(E.x,E.y,E.z),y.set(B,A,G).normalize(),f.push(y.x,y.y,y.z),d.push(k,1-L),w.push(p++)}x.push(w)}for(let v=0;v<s;v++)for(let w=0;w<r;w++){let L=x[w][v],C=x[w+1][v],N=x[w+1][v+1],k=x[w][v+1];(e>0||w!==0)&&(u.push(L,C,k),S+=3),(t>0||w!==r-1)&&(u.push(C,N,k),S+=3)}c.addGroup(m,S,0),m+=S}function M(y){let E=p,S=new ie,A=new P,v=0,w=y===!0?e:t,L=y===!0?1:-1;for(let N=1;N<=s;N++)h.push(0,g*L,0),f.push(0,L,0),d.push(.5,.5),p++;let C=p;for(let N=0;N<=s;N++){let z=N/s*l+o,B=Math.cos(z),G=Math.sin(z);A.x=w*G,A.y=g*L,A.z=w*B,h.push(A.x,A.y,A.z),f.push(0,L,0),S.x=B*.5+.5,S.y=G*.5*L+.5,d.push(S.x,S.y),p++}for(let N=0;N<s;N++){let k=E+N,z=C+N;y===!0?u.push(z,z+1,k):u.push(z+1,z,k),v+=3}c.addGroup(m,v,y===!0?1:2),m+=v}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},sa=class i extends sn{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ti=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Fe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],f=n[s+1]-u,d=(a-u)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ie:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new P,s=[],r=[],a=[],o=new P,l=new Qe;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new P)}r[0]=new P,a[0]=new P;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(lt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(lt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ra=class extends ti{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ie){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},tc=class extends ra{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};Ll=new P,Au=new mf,Ru=new mf,Cu=new mf,Fi=class extends ti{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new P){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(Ll.subVectors(s[0],s[1]).add(s[0]),c=Ll);let h=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Ll.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Ll),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(h),d),x=Math.pow(h.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(u),d);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),Au.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,p,x,g),Ru.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,p,x,g),Cu.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,p,x,g)}else this.curveType==="catmullrom"&&(Au.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),Ru.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),Cu.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(Au.calc(l),Ru.calc(l),Cu.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new P().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};oo=class extends ti{constructor(e=new ie,t=new ie,n=new ie,s=new ie){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ie){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(qa(e,s.x,r.x,a.x,o.x),qa(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},nc=class extends ti{constructor(e=new P,t=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(qa(e,s.x,r.x,a.x,o.x),qa(e,s.y,r.y,a.y,o.y),qa(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},lo=class extends ti{constructor(e=new ie,t=new ie){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ie){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ie){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ic=class extends ti{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},co=class extends ti{constructor(e=new ie,t=new ie,n=new ie){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ie){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Xa(e,s.x,r.x,a.x),Xa(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ho=class extends ti{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Xa(e,s.x,r.x,a.x),Xa(e,s.y,r.y,a.y),Xa(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},uo=class extends ti{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ie){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return n.set(Fp(o,l.x,c.x,u.x,h.x),Fp(o,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ie().fromArray(s))}return this}},sc=Object.freeze({__proto__:null,ArcCurve:tc,CatmullRomCurve3:Fi,CubicBezierCurve:oo,CubicBezierCurve3:nc,EllipseCurve:ra,LineCurve:lo,LineCurve3:ic,QuadraticBezierCurve:co,QuadraticBezierCurve3:ho,SplineCurve:uo}),rc=class extends ti{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new sc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new sc[s.type]().fromJSON(s))}return this}},fo=class extends rc{constructor(e){super(),this.type="Path",this.currentPoint=new ie,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new lo(this.currentPoint.clone(),new ie(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new co(this.currentPoint.clone(),new ie(e,t),new ie(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new oo(this.currentPoint.clone(),new ie(e,t),new ie(n,s),new ie(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new uo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new ra(e,t,n,s,r,a,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},aa=class extends fo{constructor(e){super(e),this.uuid=ui(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new fo().fromJSON(s))}return this}};Hu=class{static triangulate(e,t,n=2){return qx(e,t,n)}},er=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Op(e),Bp(n,e);let a=e.length;t.forEach(Op);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Bp(n,t[l]);let o=Hu.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};xo=class i extends Et{constructor(e=new aa([new ie(.5,.5),new ie(-.5,.5),new ie(-.5,-.5),new ie(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Je(s,3)),this.setAttribute("uv",new Je(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:c_,M,y=!1,E,S,A,v;if(m){M=m.getSpacedPoints(u),y=!0,f=!1;let te=m.isCatmullRomCurve3?m.closed:!1;E=m.computeFrenetFrames(u,te),S=new P,A=new P,v=new P}f||(g=0,d=0,p=0,x=0);let w=o.extractPoints(c),L=w.shape,C=w.holes;if(!er.isClockWise(L)){L=L.reverse();for(let te=0,ae=C.length;te<ae;te++){let ne=C[te];er.isClockWise(ne)&&(C[te]=ne.reverse())}}function k(te){let ne=10000000000000001e-36,ve=te[0];for(let I=1;I<=te.length;I++){let Ve=I%te.length,we=te[Ve],qe=we.x-ve.x,de=we.y-ve.y,R=qe*qe+de*de,b=Math.max(Math.abs(we.x),Math.abs(we.y),Math.abs(ve.x),Math.abs(ve.y)),F=ne*b*b;if(R<=F){te.splice(Ve,1),I--;continue}ve=we}}k(L),C.forEach(k);let z=C.length,B=L;for(let te=0;te<z;te++){let ae=C[te];L=L.concat(ae)}function G(te,ae,ne){return ae||je("ExtrudeGeometry: vec does not exist"),te.clone().addScaledVector(ae,ne)}let V=L.length;function J(te,ae,ne){let ve,I,Ve,we=te.x-ae.x,qe=te.y-ae.y,de=ne.x-te.x,R=ne.y-te.y,b=we*we+qe*qe,F=we*R-qe*de;if(Math.abs(F)>Number.EPSILON){let K=Math.sqrt(b),ee=Math.sqrt(de*de+R*R),j=ae.x-qe/K,Ce=ae.y+we/K,pe=ne.x-R/ee,Be=ne.y+de/ee,Ye=((pe-j)*R-(Be-Ce)*de)/(we*R-qe*de);ve=j+we*Ye-te.x,I=Ce+qe*Ye-te.y;let se=ve*ve+I*I;if(se<=2)return new ie(ve,I);Ve=Math.sqrt(se/2)}else{let K=!1;we>Number.EPSILON?de>Number.EPSILON&&(K=!0):we<-Number.EPSILON?de<-Number.EPSILON&&(K=!0):Math.sign(qe)===Math.sign(R)&&(K=!0),K?(ve=-qe,I=we,Ve=Math.sqrt(b)):(ve=we,I=qe,Ve=Math.sqrt(b/2))}return new ie(ve/Ve,I/Ve)}let Q=[];for(let te=0,ae=B.length,ne=ae-1,ve=te+1;te<ae;te++,ne++,ve++)ne===ae&&(ne=0),ve===ae&&(ve=0),Q[te]=J(B[te],B[ne],B[ve]);let re=[],ge,ye=Q.concat();for(let te=0,ae=z;te<ae;te++){let ne=C[te];ge=[];for(let ve=0,I=ne.length,Ve=I-1,we=ve+1;ve<I;ve++,Ve++,we++)Ve===I&&(Ve=0),we===I&&(we=0),ge[ve]=J(ne[ve],ne[Ve],ne[we]);re.push(ge),ye=ye.concat(ge)}let Ke;if(g===0)Ke=er.triangulateShape(B,C);else{let te=[],ae=[];for(let ne=0;ne<g;ne++){let ve=ne/g,I=d*Math.cos(ve*Math.PI/2),Ve=p*Math.sin(ve*Math.PI/2)+x;for(let we=0,qe=B.length;we<qe;we++){let de=G(B[we],Q[we],Ve);Xe(de.x,de.y,-I),ve===0&&te.push(de)}for(let we=0,qe=z;we<qe;we++){let de=C[we];ge=re[we];let R=[];for(let b=0,F=de.length;b<F;b++){let K=G(de[b],ge[b],Ve);Xe(K.x,K.y,-I),ve===0&&R.push(K)}ve===0&&ae.push(R)}}Ke=er.triangulateShape(te,ae)}let vt=Ke.length,Ct=p+x;for(let te=0;te<V;te++){let ae=f?G(L[te],ye[te],Ct):L[te];y?(A.copy(E.normals[0]).multiplyScalar(ae.x),S.copy(E.binormals[0]).multiplyScalar(ae.y),v.copy(M[0]).add(A).add(S),Xe(v.x,v.y,v.z)):Xe(ae.x,ae.y,0)}for(let te=1;te<=u;te++)for(let ae=0;ae<V;ae++){let ne=f?G(L[ae],ye[ae],Ct):L[ae];y?(A.copy(E.normals[te]).multiplyScalar(ne.x),S.copy(E.binormals[te]).multiplyScalar(ne.y),v.copy(M[te]).add(A).add(S),Xe(v.x,v.y,v.z)):Xe(ne.x,ne.y,h/u*te)}for(let te=g-1;te>=0;te--){let ae=te/g,ne=d*Math.cos(ae*Math.PI/2),ve=p*Math.sin(ae*Math.PI/2)+x;for(let I=0,Ve=B.length;I<Ve;I++){let we=G(B[I],Q[I],ve);Xe(we.x,we.y,h+ne)}for(let I=0,Ve=C.length;I<Ve;I++){let we=C[I];ge=re[I];for(let qe=0,de=we.length;qe<de;qe++){let R=G(we[qe],ge[qe],ve);y?Xe(R.x,R.y+M[u-1].y,M[u-1].x+ne):Xe(R.x,R.y,h+ne)}}}$(),ue();function $(){let te=s.length/3;if(f){let ae=0,ne=V*ae;for(let ve=0;ve<vt;ve++){let I=Ke[ve];He(I[2]+ne,I[1]+ne,I[0]+ne)}ae=u+g*2,ne=V*ae;for(let ve=0;ve<vt;ve++){let I=Ke[ve];He(I[0]+ne,I[1]+ne,I[2]+ne)}}else{for(let ae=0;ae<vt;ae++){let ne=Ke[ae];He(ne[2],ne[1],ne[0])}for(let ae=0;ae<vt;ae++){let ne=Ke[ae];He(ne[0]+V*u,ne[1]+V*u,ne[2]+V*u)}}n.addGroup(te,s.length/3-te,0)}function ue(){let te=s.length/3,ae=0;fe(B,ae),ae+=B.length;for(let ne=0,ve=C.length;ne<ve;ne++){let I=C[ne];fe(I,ae),ae+=I.length}n.addGroup(te,s.length/3-te,1)}function fe(te,ae){let ne=te.length;for(;--ne>=0;){let ve=ne,I=ne-1;I<0&&(I=te.length-1);for(let Ve=0,we=u+g*2;Ve<we;Ve++){let qe=V*Ve,de=V*(Ve+1),R=ae+ve+qe,b=ae+I+qe,F=ae+I+de,K=ae+ve+de;Ze(R,b,F,K)}}}function Xe(te,ae,ne){l.push(te),l.push(ae),l.push(ne)}function He(te,ae,ne){It(te),It(ae),It(ne);let ve=s.length/3,I=_.generateTopUV(n,s,ve-3,ve-2,ve-1);it(I[0]),it(I[1]),it(I[2])}function Ze(te,ae,ne,ve){It(te),It(ae),It(ve),It(ae),It(ne),It(ve);let I=s.length/3,Ve=_.generateSideWallUV(n,s,I-6,I-3,I-2,I-1);it(Ve[0]),it(Ve[1]),it(Ve[3]),it(Ve[1]),it(Ve[2]),it(Ve[3])}function It(te){s.push(l[te*3+0]),s.push(l[te*3+1]),s.push(l[te*3+2])}function it(te){r.push(te.x),r.push(te.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return h_(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new sc[s.type]().fromJSON(s)),new i(n,e.options)}},c_={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],u=e[s*3+1];return[new ie(r,a),new ie(o,l),new ie(c,u)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],h=e[n*3+2],f=e[s*3],d=e[s*3+1],p=e[s*3+2],x=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new ie(a,1-l),new ie(c,1-h),new ie(f,1-p),new ie(x,1-m)]:[new ie(o,1-l),new ie(u,1-h),new ie(d,1-p),new ie(g,1-m)]}};_o=class i extends Et{constructor(e=[new ie(0,-.5),new ie(.5,0),new ie(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=lt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/t,h=new P,f=new ie,d=new P,p=new P,x=new P,g=0,m=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:g=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,d.x=m*1,d.y=-g,d.z=m*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:g=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,d.x=m*1,d.y=-g,d.z=m*0,p.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(p)}for(let _=0;_<=t;_++){let M=n+_*u*s,y=Math.sin(M),E=Math.cos(M);for(let S=0;S<=e.length-1;S++){h.x=e[S].x*y,h.y=e[S].y,h.z=e[S].x*E,a.push(h.x,h.y,h.z),f.x=_/t,f.y=S/(e.length-1),o.push(f.x,f.y);let A=l[3*S+0]*y,v=l[3*S+1],w=l[3*S+0]*E;c.push(A,v,w)}}for(let _=0;_<t;_++)for(let M=0;M<e.length-1;M++){let y=M+_*e.length,E=y,S=y+e.length,A=y+e.length+1,v=y+1;r.push(E,S,v),r.push(A,v,S)}this.setIndex(r),this.setAttribute("position",new Je(a,3)),this.setAttribute("uv",new Je(o,2)),this.setAttribute("normal",new Je(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Wt=class i extends Et{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,h=e/o,f=t/l,d=[],p=[],x=[],g=[];for(let m=0;m<u;m++){let _=m*f-a;for(let M=0;M<c;M++){let y=M*h-r;p.push(y,-_,0),x.push(0,0,1),g.push(M/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){let M=_+c*m,y=_+c*(m+1),E=_+1+c*(m+1),S=_+1+c*m;d.push(M,y,S),d.push(y,E,S)}this.setIndex(d),this.setAttribute("position",new Je(p,3)),this.setAttribute("normal",new Je(x,3)),this.setAttribute("uv",new Je(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Us=class i extends Et{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],u=[],h=e,f=(t-e)/s,d=new P,p=new ie;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){let m=r+g/n*a;d.x=h*Math.cos(m),d.y=h*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,u.push(p.x,p.y)}h+=f}for(let x=0;x<s;x++){let g=x*(n+1);for(let m=0;m<n;m++){let _=m+g,M=_,y=_+n+1,E=_+n+2,S=_+1;o.push(M,y,S),o.push(y,E,S)}}this.setIndex(o),this.setAttribute("position",new Je(l,3)),this.setAttribute("normal",new Je(c,3)),this.setAttribute("uv",new Je(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Hn=class i extends Et{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],h=new P,f=new P,d=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let _=[],M=m/n,y=0;m===0&&a===0?y=.5/t:m===n&&l===Math.PI&&(y=-.5/t);for(let E=0;E<=t;E++){let S=E/t;h.x=-e*Math.cos(s+S*r)*Math.sin(a+M*o),h.y=e*Math.cos(a+M*o),h.z=e*Math.sin(s+S*r)*Math.sin(a+M*o),p.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),g.push(S+y,1-M),_.push(c++)}u.push(_)}for(let m=0;m<n;m++)for(let _=0;_<t;_++){let M=u[m][_+1],y=u[m][_],E=u[m+1][_],S=u[m+1][_+1];(m!==0||a>0)&&d.push(M,y,S),(m!==n-1||l<Math.PI)&&d.push(y,E,S)}this.setIndex(d),this.setAttribute("position",new Je(p,3)),this.setAttribute("normal",new Je(x,3)),this.setAttribute("uv",new Je(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},di=class i extends Et{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],h=[],f=new P,d=new P,p=new P;for(let x=0;x<=n;x++){let g=a+x/n*o;for(let m=0;m<=s;m++){let _=m/s*r;d.x=(e+t*Math.cos(g))*Math.cos(_),d.y=(e+t*Math.cos(g))*Math.sin(_),d.z=t*Math.sin(g),c.push(d.x,d.y,d.z),f.x=e*Math.cos(_),f.y=e*Math.sin(_),p.subVectors(d,f).normalize(),u.push(p.x,p.y,p.z),h.push(m/s),h.push(x/n)}}for(let x=1;x<=n;x++)for(let g=1;g<=s;g++){let m=(s+1)*x+g-1,_=(s+1)*(x-1)+g-1,M=(s+1)*(x-1)+g,y=(s+1)*x+g;l.push(m,_,y),l.push(_,M,y)}this.setIndex(l),this.setAttribute("position",new Je(c,3)),this.setAttribute("normal",new Je(u,3)),this.setAttribute("uv",new Je(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Fs=class i extends Et{constructor(e=new ho(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new P,l=new P,c=new ie,u=new P,h=[],f=[],d=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Je(h,3)),this.setAttribute("normal",new Je(f,3)),this.setAttribute("uv",new Je(d,2));function x(){for(let M=0;M<t;M++)g(M);g(r===!1?t:0),_(),m()}function g(M){u=e.getPointAt(M/t,u);let y=a.normals[M],E=a.binormals[M];for(let S=0;S<=s;S++){let A=S/s*Math.PI*2,v=Math.sin(A),w=-Math.cos(A);l.x=w*y.x+v*E.x,l.y=w*y.y+v*E.y,l.z=w*y.z+v*E.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,h.push(o.x,o.y,o.z)}}function m(){for(let M=1;M<=t;M++)for(let y=1;y<=s;y++){let E=(s+1)*(M-1)+(y-1),S=(s+1)*M+(y-1),A=(s+1)*M+y,v=(s+1)*(M-1)+y;p.push(E,S,v),p.push(S,A,v)}}function _(){for(let M=0;M<=t;M++)for(let y=0;y<=s;y++)c.x=M/t,c.y=y/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new sc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};Dm={clone:mr,merge:Fn},f_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,d_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ni=class extends zn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=f_,this.fragmentShader=d_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=mr(e.uniforms),this.uniformsGroups=u_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ac=class extends ni{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ie=class extends zn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lh,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},dn=class extends Ie{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ie(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return lt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ae(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ae(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ae(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},yo=class extends zn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lh,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.combine=yc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},oc=class extends zn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},lc=class extends zn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};ki=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},cc=class extends ki{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nu,endingEnd:Nu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Uu:r=e,o=2*t-n;break;case Fu:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Uu:a=e,l=2*n-t;break;case Fu:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),x=p*p,g=x*p,m=-f*g+2*f*x-f*p,_=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*p+1,M=(-1-d)*g+(1.5+d)*x+.5*p,y=d*g-d*x;for(let E=0;E!==o;++E)r[E]=m*a[u+E]+_*a[c+E]+M*a[l+E]+y*a[h+E];return r}},hc=class extends ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),h=1-u;for(let f=0;f!==o;++f)r[f]=a[c+f]*h+a[l+f]*u;return r}},uc=class extends ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},fc=class extends ki{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.settings||this.DefaultSettings_,h=u.inTangents,f=u.outTangents;if(!h||!f){let x=(n-t)/(s-t),g=1-x;for(let m=0;m!==o;++m)r[m]=a[c+m]*g+a[l+m]*x;return r}let d=o*2,p=e-1;for(let x=0;x!==o;++x){let g=a[c+x],m=a[l+x],_=p*d+x*2,M=f[_],y=f[_+1],E=e*d+x*2,S=h[E],A=h[E+1],v=(n-t)/(s-t),w,L,C,N,k;for(let z=0;z<8;z++){w=v*v,L=w*v,C=1-v,N=C*C,k=N*C;let G=k*t+3*N*v*M+3*C*w*S+L*s-n;if(Math.abs(G)<1e-10)break;let V=3*N*(M-t)+6*C*v*(S-M)+3*w*(s-S);if(Math.abs(V)<1e-10)break;v=v-G/V,v=Math.max(0,Math.min(1,v))}r[x]=k*g+3*N*v*y+3*C*w*A+L*m}return r}},Wn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ul(t,this.TimeBufferType),this.values=Ul(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ul(e.times,Array),values:Ul(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new uc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new hc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new cc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new fc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.settings=this.settings),t}setInterpolation(e){let t;switch(e){case ir:t=this.InterpolantFactoryMethodDiscrete;break;case sr:t=this.InterpolantFactoryMethodLinear;break;case Ol:t=this.InterpolantFactoryMethodSmooth;break;case Du:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Fe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ir;case this.InterpolantFactoryMethodLinear:return sr;case this.InterpolantFactoryMethodSmooth:return Ol;case this.InterpolantFactoryMethodBezier:return Du}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(je("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(je("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){je("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){je("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&tx(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){je("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ol,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let h=o*n,f=h-n,d=h+n;for(let p=0;p!==n;++p){let x=t[h+p];if(x!==t[f+p]||x!==t[d+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Wn.prototype.ValueTypeName="";Wn.prototype.TimeBufferType=Float32Array;Wn.prototype.ValueBufferType=Float32Array;Wn.prototype.DefaultInterpolation=sr;hs=class extends Wn{constructor(e,t,n){super(e,t,n)}};hs.prototype.ValueTypeName="bool";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=ir;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;vo=class extends Wn{constructor(e,t,n,s){super(e,t,n,s)}};vo.prototype.ValueTypeName="color";Oi=class extends Wn{constructor(e,t,n,s){super(e,t,n,s)}};Oi.prototype.ValueTypeName="number";dc=class extends ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)$n.slerpFlat(r,0,a,c-o,a,c,l);return r}},Bi=class extends Wn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new dc(this.times,this.values,this.getValueSize(),e)}};Bi.prototype.ValueTypeName="quaternion";Bi.prototype.InterpolantFactoryMethodSmooth=void 0;us=class extends Wn{constructor(e,t,n){super(e,t,n)}};us.prototype.ValueTypeName="string";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=ir;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;zi=class extends Wn{constructor(e,t,n,s){super(e,t,n,s)}};zi.prototype.ValueTypeName="vector";Mo=class{constructor(e="",t=-1,n=[],s=mm){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=ui(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(g_(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Wn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let u=p_(l);l=zp(l,1,u),c=zp(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Oi(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],u=c.name.match(r);if(u&&u.length>1){let h=u[1],f=s[h];f||(s[h]=f=[]),f.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}static parseAnimation(e,t){if(Fe("AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return je("AnimationClip: No animation in JSONLoader data."),null;let n=function(h,f,d,p,x){if(d.length!==0){let g=[],m=[];Nm(d,g,m,p),g.length!==0&&x.push(new h(f,g,m))}},s=[],r=e.name||"default",a=e.fps||30,o=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let h=0;h<c.length;h++){let f=c[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},p;for(p=0;p<f.length;p++)if(f[p].morphTargets)for(let x=0;x<f[p].morphTargets.length;x++)d[f[p].morphTargets[x]]=-1;for(let x in d){let g=[],m=[];for(let _=0;_!==f[p].morphTargets.length;++_){let M=f[p];g.push(M.time),m.push(M.morphTarget===x?1:0)}s.push(new Oi(".morphTargetInfluence["+x+"]",g,m))}l=d.length*a}else{let d=".bones["+t[h].name+"]";n(zi,d+".position",f,"pos",s),n(Bi,d+".quaternion",f,"rot",s),n(zi,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,l,s,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};Ni={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Hp(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Hp(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};pc=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],p=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Um=new pc,Hi=class{constructor(e){this.manager=e!==void 0?e:Um,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Hi.DEFAULT_MATERIAL_NAME="__DEFAULT";is={},Gu=class extends Error{constructor(e,t){super(e),this.response=t}},la=class extends Hi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ni.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(is[e]!==void 0){is[e].push({onLoad:t,onProgress:n,onError:s});return}is[e]=[],is[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Fe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=is[e],h=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0,x=0,g=new ReadableStream({start(m){_();function _(){h.read().then(({done:M,value:y})=>{if(M)m.close();else{x+=y.byteLength;let E=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:d});for(let S=0,A=u.length;S<A;S++){let v=u[S];v.onProgress&&v.onProgress(E)}m.enqueue(y),_()}},M=>{m.error(M)})}}});return new Response(g)}else throw new Gu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{Ni.add(`file:${e}`,c);let u=is[e];delete is[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(c)}}).catch(c=>{let u=is[e];if(u===void 0)throw this.manager.itemError(e),c;delete is[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Gr=new WeakMap,mc=class extends Hi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ni.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=Gr.get(a);h===void 0&&(h=[],Gr.set(a,h)),h.push({onLoad:t,onError:s})}return a}let o=Kr("img");function l(){u(),t&&t(this);let h=Gr.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}Gr.delete(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),Ni.remove(`image:${e}`);let f=Gr.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(h)}Gr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ni.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}},Un=class extends Hi{constructor(e){super(e)}load(e,t,n,s){let r=new fn,a=new mc(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},hr=class extends Gt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ae(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ur=class extends hr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ae(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Iu=new Qe,Gp=new P,Vp=new P,bo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ie(512,512),this.mapType=Xn,this.map=null,this.mapPass=null,this.matrix=new Qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new na,this._frameExtents=new ie(1,1),this._viewportCount=1,this._viewports=[new Ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Gp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Gp),Vp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Vp),t.updateMatrixWorld(),Iu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Iu,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===Yr||t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Iu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Fl=new P,kl=new $n,Li=new P,So=class extends Gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qe,this.projectionMatrix=new Qe,this.projectionMatrixInverse=new Qe,this.coordinateSystem=Mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Fl,kl,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fl,kl,Li.set(1,1,1)).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorld.decompose(Fl,kl,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fl,kl,Li.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Cs=new P,Wp=new ie,Xp=new ie,Jt=class extends So{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=rr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Va*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return rr*2*Math.atan(Math.tan(Va*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Cs.x,Cs.y).multiplyScalar(-e/Cs.z),Cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Cs.x,Cs.y).multiplyScalar(-e/Cs.z)}getViewSize(e,t){return this.getViewBounds(e,Wp,Xp),t.subVectors(Xp,Wp)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Va*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Vu=class extends bo{constructor(){super(new Jt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=rr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},wo=class extends hr{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.target=new Gt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Vu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Wu=class extends bo{constructor(){super(new Jt(90,1,.5,500)),this.isPointLightShadow=!0}},ii=class extends hr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Wu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ks=class extends So{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Xu=class extends bo{constructor(){super(new ks(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Gi=class extends hr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.target=new Gt,this.shadow=new Xu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},fs=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Pu=new WeakMap,Eo=class extends Hi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Fe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Fe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ni.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{if(Pu.has(a)===!0)s&&s(Pu.get(a)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(c),r.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ni.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Pu.set(l,c),Ni.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Ni.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Vr=-90,Wr=1,gc=class extends Gt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Jt(Vr,Wr,e,t);s.layers=this.layers,this.add(s);let r=new Jt(Vr,Wr,e,t);r.layers=this.layers,this.add(r);let a=new Jt(Vr,Wr,e,t);a.layers=this.layers,this.add(a);let o=new Jt(Vr,Wr,e,t);o.layers=this.layers,this.add(o);let l=new Jt(Vr,Wr,e,t);l.layers=this.layers,this.add(l);let c=new Jt(Vr,Wr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Mi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Yr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},xc=class extends Jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},To=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Fe("THREE.Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}},xf="\\[\\]\\.:\\/",x_=new RegExp("["+xf+"]","g"),_f="[^"+xf+"]",__="[^"+xf.replace("\\.","")+"]",y_=/((?:WC+[\/:])*)/.source.replace("WC",_f),v_=/(WCOD+)?/.source.replace("WCOD",__),M_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_f),b_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_f),S_=new RegExp("^"+y_+v_+M_+b_+"$"),w_=["material","materials","bones","map"],qu=class{constructor(e,t,n){let s=n||Ot.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ot=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(x_,"")}static parseTrackName(e){let t=S_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);w_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Fe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;je("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ot.Composite=qu;Ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ot.prototype.GetterByBindingType=[Ot.prototype._getValue_direct,Ot.prototype._getValue_array,Ot.prototype._getValue_arrayElement,Ot.prototype._getValue_toArray];Ot.prototype.SetterByBindingTypeAndVersioning=[[Ot.prototype._setValue_direct,Ot.prototype._setValue_direct_setNeedsUpdate,Ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_array,Ot.prototype._setValue_array_setNeedsUpdate,Ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_arrayElement,Ot.prototype._setValue_arrayElement_setNeedsUpdate,Ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_fromArray,Ot.prototype._setValue_fromArray_setNeedsUpdate,Ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];f2=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"183"}}));typeof window<"u"&&(window.__THREE__?Fe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="183")});function s0(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function C_(i){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,h=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,o),h.length===0)i.bufferSubData(c,0,u);else{h.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<h.length;d++){let p=h[f],x=h[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++f,h[f]=x)}h.length=f+1;for(let d=0,p=h.length;d<p;d++){let x=h[d];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}function hv(i,e,t,n,s,r){let a=new Ae(0),o=s===!0?0:1,l,c,u=null,h=0,f=null;function d(_){let M=_.isScene===!0?_.background:null;if(M&&M.isTexture){let y=_.backgroundBlurriness>0;M=e.get(M,y)}return M}function p(_){let M=!1,y=d(_);y===null?g(a,o):y&&y.isColor&&(g(y,1),M=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(_,M){let y=d(M);y&&(y.isCubeTexture||y.mapping===Co)?(c===void 0&&(c=new _e(new xt(1,1,1),new ni({name:"BackgroundCubeMaterial",uniforms:mr(qi.backgroundCube.uniforms),vertexShader:qi.backgroundCube.vertexShader,fragmentShader:qi.backgroundCube.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,S,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),gr.copy(M.backgroundRotation),gr.x*=-1,gr.y*=-1,gr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(gr.y*=-1,gr.z*=-1),c.material.uniforms.envMap.value=y,c.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(cv.makeRotationFromEuler(gr)),c.material.toneMapped=gt.getTransfer(y.colorSpace)!==wt,(u!==y||h!==y.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=y,h=y.version,f=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new _e(new Wt(2,2),new ni({name:"BackgroundMaterial",uniforms:mr(qi.background.uniforms),vertexShader:qi.background.vertexShader,fragmentShader:qi.background.fragmentShader,side:bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=gt.getTransfer(y.colorSpace)!==wt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||h!==y.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=y,h=y.version,f=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function g(_,M){_.getRGB(uh,gf(i)),t.buffers.color.setClear(uh.r,uh.g,uh.b,M,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,M=1){a.set(_),o=M,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,g(a,o)},render:p,addToRenderList:x,dispose:m}}function uv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(C,N,k,z,B){let G=!1,V=h(C,z,k,N);r!==V&&(r=V,c(r.object)),G=d(C,z,k,B),G&&p(C,z,k,B),B!==null&&e.update(B,i.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,y(C,N,k,z),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return i.createVertexArray()}function c(C){return i.bindVertexArray(C)}function u(C){return i.deleteVertexArray(C)}function h(C,N,k,z){let B=z.wireframe===!0,G=n[N.id];G===void 0&&(G={},n[N.id]=G);let V=C.isInstancedMesh===!0?C.id:0,J=G[V];J===void 0&&(J={},G[V]=J);let Q=J[k.id];Q===void 0&&(Q={},J[k.id]=Q);let re=Q[B];return re===void 0&&(re=f(l()),Q[B]=re),re}function f(C){let N=[],k=[],z=[];for(let B=0;B<t;B++)N[B]=0,k[B]=0,z[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:k,attributeDivisors:z,object:C,attributes:{},index:null}}function d(C,N,k,z){let B=r.attributes,G=N.attributes,V=0,J=k.getAttributes();for(let Q in J)if(J[Q].location>=0){let ge=B[Q],ye=G[Q];if(ye===void 0&&(Q==="instanceMatrix"&&C.instanceMatrix&&(ye=C.instanceMatrix),Q==="instanceColor"&&C.instanceColor&&(ye=C.instanceColor)),ge===void 0||ge.attribute!==ye||ye&&ge.data!==ye.data)return!0;V++}return r.attributesNum!==V||r.index!==z}function p(C,N,k,z){let B={},G=N.attributes,V=0,J=k.getAttributes();for(let Q in J)if(J[Q].location>=0){let ge=G[Q];ge===void 0&&(Q==="instanceMatrix"&&C.instanceMatrix&&(ge=C.instanceMatrix),Q==="instanceColor"&&C.instanceColor&&(ge=C.instanceColor));let ye={};ye.attribute=ge,ge&&ge.data&&(ye.data=ge.data),B[Q]=ye,V++}r.attributes=B,r.attributesNum=V,r.index=z}function x(){let C=r.newAttributes;for(let N=0,k=C.length;N<k;N++)C[N]=0}function g(C){m(C,0)}function m(C,N){let k=r.newAttributes,z=r.enabledAttributes,B=r.attributeDivisors;k[C]=1,z[C]===0&&(i.enableVertexAttribArray(C),z[C]=1),B[C]!==N&&(i.vertexAttribDivisor(C,N),B[C]=N)}function _(){let C=r.newAttributes,N=r.enabledAttributes;for(let k=0,z=N.length;k<z;k++)N[k]!==C[k]&&(i.disableVertexAttribArray(k),N[k]=0)}function M(C,N,k,z,B,G,V){V===!0?i.vertexAttribIPointer(C,N,k,B,G):i.vertexAttribPointer(C,N,k,z,B,G)}function y(C,N,k,z){x();let B=z.attributes,G=k.getAttributes(),V=N.defaultAttributeValues;for(let J in G){let Q=G[J];if(Q.location>=0){let re=B[J];if(re===void 0&&(J==="instanceMatrix"&&C.instanceMatrix&&(re=C.instanceMatrix),J==="instanceColor"&&C.instanceColor&&(re=C.instanceColor)),re!==void 0){let ge=re.normalized,ye=re.itemSize,Ke=e.get(re);if(Ke===void 0)continue;let vt=Ke.buffer,Ct=Ke.type,$=Ke.bytesPerElement,ue=Ct===i.INT||Ct===i.UNSIGNED_INT||re.gpuType===Sc;if(re.isInterleavedBufferAttribute){let fe=re.data,Xe=fe.stride,He=re.offset;if(fe.isInstancedInterleavedBuffer){for(let Ze=0;Ze<Q.locationSize;Ze++)m(Q.location+Ze,fe.meshPerAttribute);C.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let Ze=0;Ze<Q.locationSize;Ze++)g(Q.location+Ze);i.bindBuffer(i.ARRAY_BUFFER,vt);for(let Ze=0;Ze<Q.locationSize;Ze++)M(Q.location+Ze,ye/Q.locationSize,Ct,ge,Xe*$,(He+ye/Q.locationSize*Ze)*$,ue)}else{if(re.isInstancedBufferAttribute){for(let fe=0;fe<Q.locationSize;fe++)m(Q.location+fe,re.meshPerAttribute);C.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let fe=0;fe<Q.locationSize;fe++)g(Q.location+fe);i.bindBuffer(i.ARRAY_BUFFER,vt);for(let fe=0;fe<Q.locationSize;fe++)M(Q.location+fe,ye/Q.locationSize,Ct,ge,ye*$,ye/Q.locationSize*fe*$,ue)}}else if(V!==void 0){let ge=V[J];if(ge!==void 0)switch(ge.length){case 2:i.vertexAttrib2fv(Q.location,ge);break;case 3:i.vertexAttrib3fv(Q.location,ge);break;case 4:i.vertexAttrib4fv(Q.location,ge);break;default:i.vertexAttrib1fv(Q.location,ge)}}}}_()}function E(){w();for(let C in n){let N=n[C];for(let k in N){let z=N[k];for(let B in z){let G=z[B];for(let V in G)u(G[V].object),delete G[V];delete z[B]}}delete n[C]}}function S(C){if(n[C.id]===void 0)return;let N=n[C.id];for(let k in N){let z=N[k];for(let B in z){let G=z[B];for(let V in G)u(G[V].object),delete G[V];delete z[B]}}delete n[C.id]}function A(C){for(let N in n){let k=n[N];for(let z in k){let B=k[z];if(B[C.id]===void 0)continue;let G=B[C.id];for(let V in G)u(G[V].object),delete G[V];delete B[C.id]}}}function v(C){for(let N in n){let k=n[N],z=C.isInstancedMesh===!0?C.id:0,B=k[z];if(B!==void 0){for(let G in B){let V=B[G];for(let J in V)u(V[J].object),delete V[J];delete B[G]}delete k[z],Object.keys(k).length===0&&delete n[N]}}}function w(){L(),a=!0,r!==s&&(r=s,c(r.object))}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:w,resetDefaultState:L,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfObject:v,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function fv(i,e,t){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function a(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function o(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let d=0;for(let p=0;p<h;p++)d+=u[p];t.update(d,n,1)}function l(c,u,h,f){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<c.length;p++)a(c[p],u[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,u,0,f,0,h);let p=0;for(let x=0;x<h;x++)p+=u[x]*f[x];t.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function dv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==ri&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let v=A===Wi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Xn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==si&&!v)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Fe("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:y,maxSamples:E,samples:S}}function pv(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Di,o=new rt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let p=h.clippingPlanes,x=h.clipIntersection,g=h.clipShadows,m=i.get(h);if(!s||p===null||p.length===0||r&&!g)r?u(null):c();else{let _=r?0:n,M=_*4,y=m.clippingState||null;l.value=y,y=u(p,f,M,d);for(let E=0;E!==M;++E)y[E]=t[E];m.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,p){let x=h!==null?h.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=d+x*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let M=0,y=d;M!==x;++M,y+=4)a.copy(h[M]).applyMatrix4(_,o),a.normal.toArray(g,y),g[y+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function xv(i){let e=[],t=[],n=[],s=i,r=i-zs+1+Fm.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-zs?l=Fm[a-i+zs-1]:a===0&&(l=0),t.push(l);let c=1/(o-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,p=6,x=3,g=2,m=1,_=new Float32Array(x*p*d),M=new Float32Array(g*p*d),y=new Float32Array(m*p*d);for(let S=0;S<d;S++){let A=S%3*2/3-1,v=S>2?0:-1,w=[A,v,0,A+2/3,v,0,A+2/3,v+1,0,A,v,0,A+2/3,v+1,0,A,v+1,0];_.set(w,x*p*S),M.set(f,g*p*S);let L=[S,S,S,S,S,S];y.set(L,m*p*S)}let E=new Et;E.setAttribute("position",new $t(_,x)),E.setAttribute("uv",new $t(M,g)),E.setAttribute("faceIndex",new $t(y,m)),n.push(new _e(E,null)),s>zs&&s--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function Om(i,e,t){let n=new Qn(i,e,t);return n.texture.mapping=Co,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function pa(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function _v(i,e,t){return new ni({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:mv,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:mh(),fragmentShader:`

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
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function yv(i,e,t){let n=new Float32Array(_r),s=new P(0,1,0);return new ni({name:"SphericalGaussianBlur",defines:{n:_r,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:mh(),fragmentShader:`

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
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function Bm(){return new ni({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:mh(),fragmentShader:`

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
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function zm(){return new ni({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:mh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function mh(){return`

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
	`}function vv(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===vc||d===Mc)if(e.has(f)){let p=e.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let x=new dh(p.height);return x.fromEquirectangularTexture(i,f),e.set(f,x),f.addEventListener("dispose",c),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture){let d=f.mapping,p=d===vc||d===Mc,x=d===Os||d===fr;if(p||x){let g=t.get(f),m=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new ga(i)),g=p?n.fromEquirectangular(f,g):n.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),g.texture;if(g!==void 0)return g.texture;{let _=f.image;return p&&_&&_.height>0||x&&_&&l(_)?(n===null&&(n=new ga(i)),g=p?n.fromEquirectangular(f):n.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),f.addEventListener("dispose",u),g.texture):null}}}return f}function o(f,d){return d===vc?f.mapping=Os:d===Mc&&(f.mapping=fr),f}function l(f){let d=0,p=6;for(let x=0;x<p;x++)f[x]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function Mv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ja("WebGLRenderer: "+n+" extension not supported."),s}}}function bv(i,e,t,n){let s={},r=new WeakMap;function a(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let p in f.attributes)e.remove(f.attributes[p]);f.removeEventListener("dispose",a),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(h,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function l(h){let f=h.attributes;for(let d in f)e.update(f[d],i.ARRAY_BUFFER)}function c(h){let f=[],d=h.index,p=h.attributes.position,x=0;if(p===void 0)return;if(d!==null){let _=d.array;x=d.version;for(let M=0,y=_.length;M<y;M+=3){let E=_[M+0],S=_[M+1],A=_[M+2];f.push(E,S,S,A,A,E)}}else{let _=p.array;x=p.version;for(let M=0,y=_.length/3-1;M<y;M+=3){let E=M+0,S=M+1,A=M+2;f.push(E,S,S,A,A,E)}}let g=new(p.count>=65535?eo:Qa)(f,1);g.version=x;let m=r.get(h);m&&e.remove(m),r.set(h,g)}function u(h){let f=r.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&c(h)}else c(h);return r.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function Sv(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*a),t.update(d,n,1)}function c(f,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,f*a,p),t.update(d,n,p))}function u(f,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];t.update(g,n,1)}function h(f,d,p,x){if(p===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<f.length;m++)c(f[m]/a,d[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,p);let m=0;for(let _=0;_<p;_++)m+=d[_]*x[_];t.update(m,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function wv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:je("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Ev(i,e,t){let n=new WeakMap,s=new Ht;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(o);if(f===void 0||f.count!==h){let w=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],M=0;d===!0&&(M=1),p===!0&&(M=2),x===!0&&(M=3);let y=o.attributes.position.count*M,E=1;y>e.maxTextureSize&&(E=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let S=new Float32Array(y*E*4*h),A=new Za(S,y,E,h);A.type=si,A.needsUpdate=!0;let v=M*4;for(let L=0;L<h;L++){let C=g[L],N=m[L],k=_[L],z=y*E*4*L;for(let B=0;B<C.count;B++){let G=B*v;d===!0&&(s.fromBufferAttribute(C,B),S[z+G+0]=s.x,S[z+G+1]=s.y,S[z+G+2]=s.z,S[z+G+3]=0),p===!0&&(s.fromBufferAttribute(N,B),S[z+G+4]=s.x,S[z+G+5]=s.y,S[z+G+6]=s.z,S[z+G+7]=0),x===!0&&(s.fromBufferAttribute(k,B),S[z+G+8]=s.x,S[z+G+9]=s.y,S[z+G+10]=s.z,S[z+G+11]=k.itemSize===4?s.w:1)}}f={count:h,texture:A,size:new ie(y,E)},n.set(o,f),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Tv(i,e,t,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,h=c.geometry,f=e.get(c,h);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}function Rv(i,e,t,n,s){let r=new Qn(e,t,{type:i,depthBuffer:n,stencilBuffer:s}),a=new Qn(e,t,{type:Wi,depthBuffer:!1,stencilBuffer:!1}),o=new Et;o.setAttribute("position",new Je([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new Je([0,2,0,0,2,0],2));let l=new ac({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new _e(o,l),u=new ks(-1,1,1,-1,0,1),h=null,f=null,d=!1,p,x=null,g=[],m=!1;this.setSize=function(_,M){r.setSize(_,M),a.setSize(_,M);for(let y=0;y<g.length;y++){let E=g[y];E.setSize&&E.setSize(_,M)}},this.setEffects=function(_){g=_,m=g.length>0&&g[0].isRenderPass===!0;let M=r.width,y=r.height;for(let E=0;E<g.length;E++){let S=g[E];S.setSize&&S.setSize(M,y)}},this.begin=function(_,M){if(d||_.toneMapping===Si&&g.length===0)return!1;if(x=M,M!==null){let y=M.width,E=M.height;(r.width!==y||r.height!==E)&&this.setSize(y,E)}return m===!1&&_.setRenderTarget(r),p=_.toneMapping,_.toneMapping=Si,!0},this.hasRenderPass=function(){return m},this.end=function(_,M){_.toneMapping=p,d=!0;let y=r,E=a;for(let S=0;S<g.length;S++){let A=g[S];if(A.enabled!==!1&&(A.render(_,E,y,M),A.needsSwap!==!1)){let v=y;y=E,E=v}}if(h!==_.outputColorSpace||f!==_.toneMapping){h=_.outputColorSpace,f=_.toneMapping,l.defines={},gt.getTransfer(h)===wt&&(l.defines.SRGB_TRANSFER="");let S=Av[f];S&&(l.defines[S]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=y.texture,_.setRenderTarget(x),_.render(c,u),x=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){r.dispose(),a.dispose(),o.dispose(),l.dispose()}}function xa(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Hm[s];if(r===void 0&&(r=new Float32Array(s),Hm[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function pn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function mn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function gh(i,e){let t=Gm[e];t===void 0&&(t=new Int32Array(e),Gm[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Cv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Iv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;i.uniform2fv(this.addr,e),mn(t,e)}}function Pv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(pn(t,e))return;i.uniform3fv(this.addr,e),mn(t,e)}}function Lv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;i.uniform4fv(this.addr,e),mn(t,e)}}function Dv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(pn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,n))return;Xm.set(n),i.uniformMatrix2fv(this.addr,!1,Xm),mn(t,n)}}function Nv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(pn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,n))return;Wm.set(n),i.uniformMatrix3fv(this.addr,!1,Wm),mn(t,n)}}function Uv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(pn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,n))return;Vm.set(n),i.uniformMatrix4fv(this.addr,!1,Vm),mn(t,n)}}function Fv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function kv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;i.uniform2iv(this.addr,e),mn(t,e)}}function Ov(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;i.uniform3iv(this.addr,e),mn(t,e)}}function Bv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;i.uniform4iv(this.addr,e),mn(t,e)}}function zv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Hv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;i.uniform2uiv(this.addr,e),mn(t,e)}}function Gv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;i.uniform3uiv(this.addr,e),mn(t,e)}}function Vv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;i.uniform4uiv(this.addr,e),mn(t,e)}}function Wv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Af.compareFunction=t.isReversedDepthBuffer()?hh:ch,r=Af):r=r0,t.setTexture2D(e||r,s)}function Xv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||o0,s)}function qv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||l0,s)}function Yv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||a0,s)}function Kv(i){switch(i){case 5126:return Cv;case 35664:return Iv;case 35665:return Pv;case 35666:return Lv;case 35674:return Dv;case 35675:return Nv;case 35676:return Uv;case 5124:case 35670:return Fv;case 35667:case 35671:return kv;case 35668:case 35672:return Ov;case 35669:case 35673:return Bv;case 5125:return zv;case 36294:return Hv;case 36295:return Gv;case 36296:return Vv;case 35678:case 36198:case 36298:case 36306:case 35682:return Wv;case 35679:case 36299:case 36307:return Xv;case 35680:case 36300:case 36308:case 36293:return qv;case 36289:case 36303:case 36311:case 36292:return Yv}}function jv(i,e){i.uniform1fv(this.addr,e)}function Zv(i,e){let t=xa(e,this.size,2);i.uniform2fv(this.addr,t)}function Jv(i,e){let t=xa(e,this.size,3);i.uniform3fv(this.addr,t)}function $v(i,e){let t=xa(e,this.size,4);i.uniform4fv(this.addr,t)}function Qv(i,e){let t=xa(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function eM(i,e){let t=xa(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function tM(i,e){let t=xa(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function nM(i,e){i.uniform1iv(this.addr,e)}function iM(i,e){i.uniform2iv(this.addr,e)}function sM(i,e){i.uniform3iv(this.addr,e)}function rM(i,e){i.uniform4iv(this.addr,e)}function aM(i,e){i.uniform1uiv(this.addr,e)}function oM(i,e){i.uniform2uiv(this.addr,e)}function lM(i,e){i.uniform3uiv(this.addr,e)}function cM(i,e){i.uniform4uiv(this.addr,e)}function hM(i,e,t){let n=this.cache,s=e.length,r=gh(t,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Af:a=r0;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function uM(i,e,t){let n=this.cache,s=e.length,r=gh(t,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||o0,r[a])}function fM(i,e,t){let n=this.cache,s=e.length,r=gh(t,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||l0,r[a])}function dM(i,e,t){let n=this.cache,s=e.length,r=gh(t,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||a0,r[a])}function pM(i){switch(i){case 5126:return jv;case 35664:return Zv;case 35665:return Jv;case 35666:return $v;case 35674:return Qv;case 35675:return eM;case 35676:return tM;case 5124:case 35670:return nM;case 35667:case 35671:return iM;case 35668:case 35672:return sM;case 35669:case 35673:return rM;case 5125:return aM;case 36294:return oM;case 36295:return lM;case 36296:return cM;case 35678:case 36198:case 36298:case 36306:case 35682:return hM;case 35679:case 36299:case 36307:return uM;case 35680:case 36300:case 36308:case 36293:return fM;case 36289:case 36303:case 36311:case 36292:return dM}}function qm(i,e){i.seq.push(e),i.map[e.id]=e}function mM(i,e,t){let n=i.name,s=n.length;for(Ef.lastIndex=0;;){let r=Ef.exec(n),a=Ef.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){qm(t,c===void 0?new Rf(o,i,e):new Cf(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new If(o),qm(t,h)),t=h}}}function Ym(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}function _M(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}function yM(i){gt._getMatrix(Km,gt.workingColorSpace,i);let e=`mat3( ${Km.elements.map(t=>t.toFixed(4))} )`;switch(gt.getTransfer(i)){case Ya:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return Fe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function jm(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+_M(i.getShaderSource(e),o)}else return r}function vM(i,e){let t=yM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function bM(i,e){let t=MM[e];return t===void 0?(Fe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function SM(){gt.getLuminanceCoefficients(fh);let i=fh.x.toFixed(4),e=fh.y.toFixed(4),t=fh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ko).join(`
`)}function EM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function TM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ko(i){return i!==""}function Zm(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Jm(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Pf(i){return i.replace(AM,CM)}function CM(i,e){let t=ct[e];if(t===void 0){let n=RM.get(e);if(n!==void 0)t=ct[n],Fe('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Pf(t)}function $m(i){return i.replace(IM,PM)}function PM(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Qm(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function DM(i){return LM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function UM(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":NM[i.envMapMode]||"ENVMAP_TYPE_CUBE"}function kM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":FM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function BM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":OM[i.combine]||"ENVMAP_BLENDING_NONE"}function zM(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function HM(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=DM(t),c=UM(t),u=kM(t),h=BM(t),f=zM(t),d=wM(t),p=EM(r),x=s.createProgram(),g,m,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ko).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ko).join(`
`),m.length>0&&(m+=`
`)):(g=[Qm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ko).join(`
`),m=[Qm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Si?"#define TONE_MAPPING":"",t.toneMapping!==Si?ct.tonemapping_pars_fragment:"",t.toneMapping!==Si?bM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,vM("linearToOutputTexel",t.outputColorSpace),SM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ko).join(`
`)),a=Pf(a),a=Zm(a,t),a=Jm(a,t),o=Pf(o),o=Zm(o,t),o=Jm(o,t),a=$m(a),o=$m(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===ff?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ff?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=_+g+a,y=_+m+o,E=Ym(s,s.VERTEX_SHADER,M),S=Ym(s,s.FRAGMENT_SHADER,y);s.attachShader(x,E),s.attachShader(x,S),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(C){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(x)||"",k=s.getShaderInfoLog(E)||"",z=s.getShaderInfoLog(S)||"",B=N.trim(),G=k.trim(),V=z.trim(),J=!0,Q=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,E,S);else{let re=jm(s,E,"vertex"),ge=jm(s,S,"fragment");je("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+B+`
`+re+`
`+ge)}else B!==""?Fe("WebGLProgram: Program Info Log:",B):(G===""||V==="")&&(Q=!1);Q&&(C.diagnostics={runnable:J,programLog:B,vertexShader:{log:G,prefix:g},fragmentShader:{log:V,prefix:m}})}s.deleteShader(E),s.deleteShader(S),v=new ma(s,x),w=TM(s,x)}let v;this.getUniforms=function(){return v===void 0&&A(this),v};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(x,gM)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=xM++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=S,this}function VM(i,e,t,n,s,r){let a=new Ja,o=new Lf,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,f=n.precision,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){return l.add(v),v===0?"uv":`uv${v}`}function x(v,w,L,C,N){let k=C.fog,z=N.geometry,B=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?C.environment:null,G=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,V=e.get(v.envMap||B,G),J=V&&V.mapping===Co?V.image.height:null,Q=d[v.type];v.precision!==null&&(f=n.getMaxPrecision(v.precision),f!==v.precision&&Fe("WebGLProgram.getParameters:",v.precision,"not supported, using",f,"instead."));let re=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,ge=re!==void 0?re.length:0,ye=0;z.morphAttributes.position!==void 0&&(ye=1),z.morphAttributes.normal!==void 0&&(ye=2),z.morphAttributes.color!==void 0&&(ye=3);let Ke,vt,Ct,$;if(Q){let At=qi[Q];Ke=At.vertexShader,vt=At.fragmentShader}else Ke=v.vertexShader,vt=v.fragmentShader,o.update(v),Ct=o.getVertexShaderID(v),$=o.getFragmentShaderID(v);let ue=i.getRenderTarget(),fe=i.state.buffers.depth.getReversed(),Xe=N.isInstancedMesh===!0,He=N.isBatchedMesh===!0,Ze=!!v.map,It=!!v.matcap,it=!!V,te=!!v.aoMap,ae=!!v.lightMap,ne=!!v.bumpMap,ve=!!v.normalMap,I=!!v.displacementMap,Ve=!!v.emissiveMap,we=!!v.metalnessMap,qe=!!v.roughnessMap,de=v.anisotropy>0,R=v.clearcoat>0,b=v.dispersion>0,F=v.iridescence>0,K=v.sheen>0,ee=v.transmission>0,j=de&&!!v.anisotropyMap,Ce=R&&!!v.clearcoatMap,pe=R&&!!v.clearcoatNormalMap,Be=R&&!!v.clearcoatRoughnessMap,Ye=F&&!!v.iridescenceMap,se=F&&!!v.iridescenceThicknessMap,ce=K&&!!v.sheenColorMap,Pe=K&&!!v.sheenRoughnessMap,De=!!v.specularMap,Ee=!!v.specularColorMap,ut=!!v.specularIntensityMap,U=ee&&!!v.transmissionMap,xe=ee&&!!v.thicknessMap,he=!!v.gradientMap,Re=!!v.alphaMap,oe=v.alphaTest>0,Z=!!v.alphaHash,Le=!!v.extensions,tt=Si;v.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(tt=i.toneMapping);let zt={shaderID:Q,shaderType:v.type,shaderName:v.name,vertexShader:Ke,fragmentShader:vt,defines:v.defines,customVertexShaderID:Ct,customFragmentShaderID:$,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:f,batching:He,batchingColor:He&&N._colorsTexture!==null,instancing:Xe,instancingColor:Xe&&N.instanceColor!==null,instancingMorph:Xe&&N.morphTexture!==null,outputColorSpace:ue===null?i.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:Tn,alphaToCoverage:!!v.alphaToCoverage,map:Ze,matcap:It,envMap:it,envMapMode:it&&V.mapping,envMapCubeUVHeight:J,aoMap:te,lightMap:ae,bumpMap:ne,normalMap:ve,displacementMap:I,emissiveMap:Ve,normalMapObjectSpace:ve&&v.normalMapType===xm,normalMapTangentSpace:ve&&v.normalMapType===lh,metalnessMap:we,roughnessMap:qe,anisotropy:de,anisotropyMap:j,clearcoat:R,clearcoatMap:Ce,clearcoatNormalMap:pe,clearcoatRoughnessMap:Be,dispersion:b,iridescence:F,iridescenceMap:Ye,iridescenceThicknessMap:se,sheen:K,sheenColorMap:ce,sheenRoughnessMap:Pe,specularMap:De,specularColorMap:Ee,specularIntensityMap:ut,transmission:ee,transmissionMap:U,thicknessMap:xe,gradientMap:he,opaque:v.transparent===!1&&v.blending===tr&&v.alphaToCoverage===!1,alphaMap:Re,alphaTest:oe,alphaHash:Z,combine:v.combine,mapUv:Ze&&p(v.map.channel),aoMapUv:te&&p(v.aoMap.channel),lightMapUv:ae&&p(v.lightMap.channel),bumpMapUv:ne&&p(v.bumpMap.channel),normalMapUv:ve&&p(v.normalMap.channel),displacementMapUv:I&&p(v.displacementMap.channel),emissiveMapUv:Ve&&p(v.emissiveMap.channel),metalnessMapUv:we&&p(v.metalnessMap.channel),roughnessMapUv:qe&&p(v.roughnessMap.channel),anisotropyMapUv:j&&p(v.anisotropyMap.channel),clearcoatMapUv:Ce&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:pe&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Be&&p(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Ye&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:se&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:ce&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:Pe&&p(v.sheenRoughnessMap.channel),specularMapUv:De&&p(v.specularMap.channel),specularColorMapUv:Ee&&p(v.specularColorMap.channel),specularIntensityMapUv:ut&&p(v.specularIntensityMap.channel),transmissionMapUv:U&&p(v.transmissionMap.channel),thicknessMapUv:xe&&p(v.thicknessMap.channel),alphaMapUv:Re&&p(v.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(ve||de),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!z.attributes.uv&&(Ze||Re),fog:!!k,useFog:v.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||z.attributes.normal===void 0&&ve===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:fe,skinning:N.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:ge,morphTextureStride:ye,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:tt,decodeVideoTexture:Ze&&v.map.isVideoTexture===!0&&gt.getTransfer(v.map.colorSpace)===wt,decodeVideoTextureEmissive:Ve&&v.emissiveMap.isVideoTexture===!0&&gt.getTransfer(v.emissiveMap.colorSpace)===wt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===ln,flipSided:v.side===Rn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Le&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&v.extensions.multiDraw===!0||He)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return zt.vertexUv1s=l.has(1),zt.vertexUv2s=l.has(2),zt.vertexUv3s=l.has(3),l.clear(),zt}function g(v){let w=[];if(v.shaderID?w.push(v.shaderID):(w.push(v.customVertexShaderID),w.push(v.customFragmentShaderID)),v.defines!==void 0)for(let L in v.defines)w.push(L),w.push(v.defines[L]);return v.isRawShaderMaterial===!1&&(m(w,v),_(w,v),w.push(i.outputColorSpace)),w.push(v.customProgramCacheKey),w.join()}function m(v,w){v.push(w.precision),v.push(w.outputColorSpace),v.push(w.envMapMode),v.push(w.envMapCubeUVHeight),v.push(w.mapUv),v.push(w.alphaMapUv),v.push(w.lightMapUv),v.push(w.aoMapUv),v.push(w.bumpMapUv),v.push(w.normalMapUv),v.push(w.displacementMapUv),v.push(w.emissiveMapUv),v.push(w.metalnessMapUv),v.push(w.roughnessMapUv),v.push(w.anisotropyMapUv),v.push(w.clearcoatMapUv),v.push(w.clearcoatNormalMapUv),v.push(w.clearcoatRoughnessMapUv),v.push(w.iridescenceMapUv),v.push(w.iridescenceThicknessMapUv),v.push(w.sheenColorMapUv),v.push(w.sheenRoughnessMapUv),v.push(w.specularMapUv),v.push(w.specularColorMapUv),v.push(w.specularIntensityMapUv),v.push(w.transmissionMapUv),v.push(w.thicknessMapUv),v.push(w.combine),v.push(w.fogExp2),v.push(w.sizeAttenuation),v.push(w.morphTargetsCount),v.push(w.morphAttributeCount),v.push(w.numDirLights),v.push(w.numPointLights),v.push(w.numSpotLights),v.push(w.numSpotLightMaps),v.push(w.numHemiLights),v.push(w.numRectAreaLights),v.push(w.numDirLightShadows),v.push(w.numPointLightShadows),v.push(w.numSpotLightShadows),v.push(w.numSpotLightShadowsWithMaps),v.push(w.numLightProbes),v.push(w.shadowMapType),v.push(w.toneMapping),v.push(w.numClippingPlanes),v.push(w.numClipIntersection),v.push(w.depthPacking)}function _(v,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),v.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),v.push(a.mask)}function M(v){let w=d[v.type],L;if(w){let C=qi[w];L=Dm.clone(C.uniforms)}else L=v.uniforms;return L}function y(v,w){let L=u.get(w);return L!==void 0?++L.usedTimes:(L=new HM(i,w,v,s),c.push(L),u.set(w,L)),L}function E(v){if(--v.usedTimes===0){let w=c.indexOf(v);c[w]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function S(v){o.remove(v)}function A(){o.dispose()}return{getParameters:x,getProgramCacheKey:g,getUniforms:M,acquireProgram:y,releaseProgram:E,releaseShaderCache:S,programs:c,dispose:A}}function WM(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function XM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function e0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function t0(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,p,x,g,m){let _=i[e];return _===void 0?(_={id:f.id,object:f,geometry:d,material:p,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:g,group:m},i[e]=_):(_.id=f.id,_.object=f,_.geometry=d,_.material=p,_.materialVariant=a(f),_.groupOrder=x,_.renderOrder=f.renderOrder,_.z=g,_.group=m),e++,_}function l(f,d,p,x,g,m){let _=o(f,d,p,x,g,m);p.transmission>0?n.push(_):p.transparent===!0?s.push(_):t.push(_)}function c(f,d,p,x,g,m){let _=o(f,d,p,x,g,m);p.transmission>0?n.unshift(_):p.transparent===!0?s.unshift(_):t.unshift(_)}function u(f,d){t.length>1&&t.sort(f||XM),n.length>1&&n.sort(d||e0),s.length>1&&s.sort(d||e0)}function h(){for(let f=e,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function qM(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new t0,i.set(n,[a])):s>=r.length?(a=new t0,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function YM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new Ae};break;case"SpotLight":t={position:new P,direction:new P,color:new Ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new Ae,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new Ae,groundColor:new Ae};break;case"RectAreaLight":t={color:new Ae,position:new P,halfWidth:new P,halfHeight:new P};break}return i[e.id]=t,t}}}function KM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}function ZM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function JM(i){let e=new YM,t=KM(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);let s=new P,r=new Qe,a=new Qe;function o(c){let u=0,h=0,f=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,p=0,x=0,g=0,m=0,_=0,M=0,y=0,E=0,S=0,A=0;c.sort(ZM);for(let w=0,L=c.length;w<L;w++){let C=c[w],N=C.color,k=C.intensity,z=C.distance,B=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===pr?B=C.shadow.map.texture:B=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)u+=N.r*k,h+=N.g*k,f+=N.b*k;else if(C.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(C.sh.coefficients[G],k);A++}else if(C.isDirectionalLight){let G=e.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let V=C.shadow,J=t.get(C);J.shadowIntensity=V.intensity,J.shadowBias=V.bias,J.shadowNormalBias=V.normalBias,J.shadowRadius=V.radius,J.shadowMapSize=V.mapSize,n.directionalShadow[d]=J,n.directionalShadowMap[d]=B,n.directionalShadowMatrix[d]=C.shadow.matrix,_++}n.directional[d]=G,d++}else if(C.isSpotLight){let G=e.get(C);G.position.setFromMatrixPosition(C.matrixWorld),G.color.copy(N).multiplyScalar(k),G.distance=z,G.coneCos=Math.cos(C.angle),G.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),G.decay=C.decay,n.spot[x]=G;let V=C.shadow;if(C.map&&(n.spotLightMap[E]=C.map,E++,V.updateMatrices(C),C.castShadow&&S++),n.spotLightMatrix[x]=V.matrix,C.castShadow){let J=t.get(C);J.shadowIntensity=V.intensity,J.shadowBias=V.bias,J.shadowNormalBias=V.normalBias,J.shadowRadius=V.radius,J.shadowMapSize=V.mapSize,n.spotShadow[x]=J,n.spotShadowMap[x]=B,y++}x++}else if(C.isRectAreaLight){let G=e.get(C);G.color.copy(N).multiplyScalar(k),G.halfWidth.set(C.width*.5,0,0),G.halfHeight.set(0,C.height*.5,0),n.rectArea[g]=G,g++}else if(C.isPointLight){let G=e.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),G.distance=C.distance,G.decay=C.decay,C.castShadow){let V=C.shadow,J=t.get(C);J.shadowIntensity=V.intensity,J.shadowBias=V.bias,J.shadowNormalBias=V.normalBias,J.shadowRadius=V.radius,J.shadowMapSize=V.mapSize,J.shadowCameraNear=V.camera.near,J.shadowCameraFar=V.camera.far,n.pointShadow[p]=J,n.pointShadowMap[p]=B,n.pointShadowMatrix[p]=C.shadow.matrix,M++}n.point[p]=G,p++}else if(C.isHemisphereLight){let G=e.get(C);G.skyColor.copy(C.color).multiplyScalar(k),G.groundColor.copy(C.groundColor).multiplyScalar(k),n.hemi[m]=G,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Me.LTC_FLOAT_1,n.rectAreaLTC2=Me.LTC_FLOAT_2):(n.rectAreaLTC1=Me.LTC_HALF_1,n.rectAreaLTC2=Me.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let v=n.hash;(v.directionalLength!==d||v.pointLength!==p||v.spotLength!==x||v.rectAreaLength!==g||v.hemiLength!==m||v.numDirectionalShadows!==_||v.numPointShadows!==M||v.numSpotShadows!==y||v.numSpotMaps!==E||v.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=y+E-S,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=A,v.directionalLength=d,v.pointLength=p,v.spotLength=x,v.rectAreaLength=g,v.hemiLength=m,v.numDirectionalShadows=_,v.numPointShadows=M,v.numSpotShadows=y,v.numSpotMaps=E,v.numLightProbes=A,n.version=jM++)}function l(c,u){let h=0,f=0,d=0,p=0,x=0,g=u.matrixWorldInverse;for(let m=0,_=c.length;m<_;m++){let M=c[m];if(M.isDirectionalLight){let y=n.directional[h];y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),h++}else if(M.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),d++}else if(M.isRectAreaLight){let y=n.rectArea[p];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),p++}else if(M.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(g),x++}}}return{setup:o,setupView:l,state:n}}function n0(i){let e=new JM(i),t=[],n=[];function s(u){c.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function a(u){n.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function $M(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new n0(i),e.set(s,[o])):r>=a.length?(o=new n0(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}function ib(i,e,t){let n=new na,s=new ie,r=new ie,a=new Ht,o=new oc,l=new lc,c={},u=t.maxTextureSize,h={[bi]:Rn,[Rn]:bi,[ln]:ln},f=new ni({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ie},radius:{value:4}},vertexShader:QM,fragmentShader:eb}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new Et;p.setAttribute("position",new $t(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new _e(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ao;let m=this.type;this.render=function(S,A,v){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===_c&&(Fe("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Ao);let w=i.getRenderTarget(),L=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Vi),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let k=m!==this.type;k&&A.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(B=>B.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,B=S.length;z<B;z++){let G=S[z],V=G.shadow;if(V===void 0){Fe("WebGLShadowMap:",G,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let J=V.getFrameExtents();s.multiply(J),r.copy(V.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/J.x),s.x=r.x*J.x,V.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/J.y),s.y=r.y*J.y,V.mapSize.y=r.y));let Q=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=Q,V.map===null||k===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===ca){if(G.isPointLight){Fe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Qn(s.x,s.y,{format:pr,type:Wi,minFilter:nn,magFilter:nn,generateMipmaps:!1}),V.map.texture.name=G.name+".shadowMap",V.map.depthTexture=new Ns(s.x,s.y,si),V.map.depthTexture.name=G.name+".shadowMapDepth",V.map.depthTexture.format=Ui,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=tn,V.map.depthTexture.magFilter=tn}else G.isPointLight?(V.map=new dh(s.x),V.map.depthTexture=new ec(s.x,Ei)):(V.map=new Qn(s.x,s.y),V.map.depthTexture=new Ns(s.x,s.y,Ei)),V.map.depthTexture.name=G.name+".shadowMap",V.map.depthTexture.format=Ui,this.type===Ao?(V.map.depthTexture.compareFunction=Q?hh:ch,V.map.depthTexture.minFilter=nn,V.map.depthTexture.magFilter=nn):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=tn,V.map.depthTexture.magFilter=tn);V.camera.updateProjectionMatrix()}let re=V.map.isWebGLCubeRenderTarget?6:1;for(let ge=0;ge<re;ge++){if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,ge),i.clear();else{ge===0&&(i.setRenderTarget(V.map),i.clear());let ye=V.getViewport(ge);a.set(r.x*ye.x,r.y*ye.y,r.x*ye.z,r.y*ye.w),N.viewport(a)}if(G.isPointLight){let ye=V.camera,Ke=V.matrix,vt=G.distance||ye.far;vt!==ye.far&&(ye.far=vt,ye.updateProjectionMatrix()),Fo.setFromMatrixPosition(G.matrixWorld),ye.position.copy(Fo),Tf.copy(ye.position),Tf.add(tb[ge]),ye.up.copy(nb[ge]),ye.lookAt(Tf),ye.updateMatrixWorld(),Ke.makeTranslation(-Fo.x,-Fo.y,-Fo.z),i0.multiplyMatrices(ye.projectionMatrix,ye.matrixWorldInverse),V._frustum.setFromProjectionMatrix(i0,ye.coordinateSystem,ye.reversedDepth)}else V.updateMatrices(G);n=V.getFrustum(),y(A,v,V.camera,G,this.type)}V.isPointLightShadow!==!0&&this.type===ca&&_(V,v),V.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(w,L,C)};function _(S,A){let v=e.update(x);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Qn(s.x,s.y,{format:pr,type:Wi})),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(A,null,v,f,x,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(A,null,v,d,x,null)}function M(S,A,v,w){let L=null,C=v.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)L=C;else if(L=v.isPointLight===!0?l:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let N=L.uuid,k=A.uuid,z=c[N];z===void 0&&(z={},c[N]=z);let B=z[k];B===void 0&&(B=L.clone(),z[k]=B,A.addEventListener("dispose",E)),L=B}if(L.visible=A.visible,L.wireframe=A.wireframe,w===ca?L.side=A.shadowSide!==null?A.shadowSide:A.side:L.side=A.shadowSide!==null?A.shadowSide:h[A.side],L.alphaMap=A.alphaMap,L.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,L.map=A.map,L.clipShadows=A.clipShadows,L.clippingPlanes=A.clippingPlanes,L.clipIntersection=A.clipIntersection,L.displacementMap=A.displacementMap,L.displacementScale=A.displacementScale,L.displacementBias=A.displacementBias,L.wireframeLinewidth=A.wireframeLinewidth,L.linewidth=A.linewidth,v.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let N=i.properties.get(L);N.light=v}return L}function y(S,A,v,w,L){if(S.visible===!1)return;if(S.layers.test(A.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&L===ca)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,S.matrixWorld);let k=e.update(S),z=S.material;if(Array.isArray(z)){let B=k.groups;for(let G=0,V=B.length;G<V;G++){let J=B[G],Q=z[J.materialIndex];if(Q&&Q.visible){let re=M(S,Q,w,L);S.onBeforeShadow(i,S,A,v,k,re,J),i.renderBufferDirect(v,null,k,re,S,J),S.onAfterShadow(i,S,A,v,k,re,J)}}}else if(z.visible){let B=M(S,z,w,L);S.onBeforeShadow(i,S,A,v,k,B,null),i.renderBufferDirect(v,null,k,B,S,null),S.onAfterShadow(i,S,A,v,k,B,null)}}let N=S.children;for(let k=0,z=N.length;k<z;k++)y(N[k],A,v,w,L)}function E(S){S.target.removeEventListener("dispose",E);for(let v in c){let w=c[v],L=S.target.uuid;L in w&&(w[L].dispose(),delete w[L])}}}function sb(i,e){function t(){let U=!1,xe=new Ht,he=null,Re=new Ht(0,0,0,0);return{setMask:function(oe){he!==oe&&!U&&(i.colorMask(oe,oe,oe,oe),he=oe)},setLocked:function(oe){U=oe},setClear:function(oe,Z,Le,tt,zt){zt===!0&&(oe*=tt,Z*=tt,Le*=tt),xe.set(oe,Z,Le,tt),Re.equals(xe)===!1&&(i.clearColor(oe,Z,Le,tt),Re.copy(xe))},reset:function(){U=!1,he=null,Re.set(-1,0,0,0)}}}function n(){let U=!1,xe=!1,he=null,Re=null,oe=null;return{setReversed:function(Z){if(xe!==Z){let Le=e.get("EXT_clip_control");Z?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),xe=Z;let tt=oe;oe=null,this.setClear(tt)}},getReversed:function(){return xe},setTest:function(Z){Z?ue(i.DEPTH_TEST):fe(i.DEPTH_TEST)},setMask:function(Z){he!==Z&&!U&&(i.depthMask(Z),he=Z)},setFunc:function(Z){if(xe&&(Z=Am[Z]),Re!==Z){switch(Z){case Hl:i.depthFunc(i.NEVER);break;case Gl:i.depthFunc(i.ALWAYS);break;case Vl:i.depthFunc(i.LESS);break;case nr:i.depthFunc(i.LEQUAL);break;case Wl:i.depthFunc(i.EQUAL);break;case Xl:i.depthFunc(i.GEQUAL);break;case ql:i.depthFunc(i.GREATER);break;case Yl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Re=Z}},setLocked:function(Z){U=Z},setClear:function(Z){oe!==Z&&(oe=Z,xe&&(Z=1-Z),i.clearDepth(Z))},reset:function(){U=!1,he=null,Re=null,oe=null,xe=!1}}}function s(){let U=!1,xe=null,he=null,Re=null,oe=null,Z=null,Le=null,tt=null,zt=null;return{setTest:function(At){U||(At?ue(i.STENCIL_TEST):fe(i.STENCIL_TEST))},setMask:function(At){xe!==At&&!U&&(i.stencilMask(At),xe=At)},setFunc:function(At,Zi,Ji){(he!==At||Re!==Zi||oe!==Ji)&&(i.stencilFunc(At,Zi,Ji),he=At,Re=Zi,oe=Ji)},setOp:function(At,Zi,Ji){(Z!==At||Le!==Zi||tt!==Ji)&&(i.stencilOp(At,Zi,Ji),Z=At,Le=Zi,tt=Ji)},setLocked:function(At){U=At},setClear:function(At){zt!==At&&(i.clearStencil(At),zt=At)},reset:function(){U=!1,xe=null,he=null,Re=null,oe=null,Z=null,Le=null,tt=null,zt=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap,u={},h={},f=new WeakMap,d=[],p=null,x=!1,g=null,m=null,_=null,M=null,y=null,E=null,S=null,A=new Ae(0,0,0),v=0,w=!1,L=null,C=null,N=null,k=null,z=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,V=0,J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(J)[1]),G=V>=1):J.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),G=V>=2);let Q=null,re={},ge=i.getParameter(i.SCISSOR_BOX),ye=i.getParameter(i.VIEWPORT),Ke=new Ht().fromArray(ge),vt=new Ht().fromArray(ye);function Ct(U,xe,he,Re){let oe=new Uint8Array(4),Z=i.createTexture();i.bindTexture(U,Z),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Le=0;Le<he;Le++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(xe,0,i.RGBA,1,1,Re,0,i.RGBA,i.UNSIGNED_BYTE,oe):i.texImage2D(xe+Le,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,oe);return Z}let $={};$[i.TEXTURE_2D]=Ct(i.TEXTURE_2D,i.TEXTURE_2D,1),$[i.TEXTURE_CUBE_MAP]=Ct(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[i.TEXTURE_2D_ARRAY]=Ct(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),$[i.TEXTURE_3D]=Ct(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ue(i.DEPTH_TEST),a.setFunc(nr),ne(!1),ve(Yu),ue(i.CULL_FACE),te(Vi);function ue(U){u[U]!==!0&&(i.enable(U),u[U]=!0)}function fe(U){u[U]!==!1&&(i.disable(U),u[U]=!1)}function Xe(U,xe){return h[U]!==xe?(i.bindFramebuffer(U,xe),h[U]=xe,U===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=xe),U===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=xe),!0):!1}function He(U,xe){let he=d,Re=!1;if(U){he=f.get(xe),he===void 0&&(he=[],f.set(xe,he));let oe=U.textures;if(he.length!==oe.length||he[0]!==i.COLOR_ATTACHMENT0){for(let Z=0,Le=oe.length;Z<Le;Z++)he[Z]=i.COLOR_ATTACHMENT0+Z;he.length=oe.length,Re=!0}}else he[0]!==i.BACK&&(he[0]=i.BACK,Re=!0);Re&&i.drawBuffers(he)}function Ze(U){return p!==U?(i.useProgram(U),p=U,!0):!1}let It={[Ps]:i.FUNC_ADD,[jp]:i.FUNC_SUBTRACT,[Zp]:i.FUNC_REVERSE_SUBTRACT};It[Jp]=i.MIN,It[$p]=i.MAX;let it={[Qp]:i.ZERO,[em]:i.ONE,[tm]:i.SRC_COLOR,[Bl]:i.SRC_ALPHA,[om]:i.SRC_ALPHA_SATURATE,[rm]:i.DST_COLOR,[im]:i.DST_ALPHA,[nm]:i.ONE_MINUS_SRC_COLOR,[zl]:i.ONE_MINUS_SRC_ALPHA,[am]:i.ONE_MINUS_DST_COLOR,[sm]:i.ONE_MINUS_DST_ALPHA,[lm]:i.CONSTANT_COLOR,[cm]:i.ONE_MINUS_CONSTANT_COLOR,[hm]:i.CONSTANT_ALPHA,[um]:i.ONE_MINUS_CONSTANT_ALPHA};function te(U,xe,he,Re,oe,Z,Le,tt,zt,At){if(U===Vi){x===!0&&(fe(i.BLEND),x=!1);return}if(x===!1&&(ue(i.BLEND),x=!0),U!==Kp){if(U!==g||At!==w){if((m!==Ps||y!==Ps)&&(i.blendEquation(i.FUNC_ADD),m=Ps,y=Ps),At)switch(U){case tr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ku:i.blendFunc(i.ONE,i.ONE);break;case ju:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Zu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:je("WebGLState: Invalid blending: ",U);break}else switch(U){case tr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ku:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ju:je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zu:je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:je("WebGLState: Invalid blending: ",U);break}_=null,M=null,E=null,S=null,A.set(0,0,0),v=0,g=U,w=At}return}oe=oe||xe,Z=Z||he,Le=Le||Re,(xe!==m||oe!==y)&&(i.blendEquationSeparate(It[xe],It[oe]),m=xe,y=oe),(he!==_||Re!==M||Z!==E||Le!==S)&&(i.blendFuncSeparate(it[he],it[Re],it[Z],it[Le]),_=he,M=Re,E=Z,S=Le),(tt.equals(A)===!1||zt!==v)&&(i.blendColor(tt.r,tt.g,tt.b,zt),A.copy(tt),v=zt),g=U,w=!1}function ae(U,xe){U.side===ln?fe(i.CULL_FACE):ue(i.CULL_FACE);let he=U.side===Rn;xe&&(he=!he),ne(he),U.blending===tr&&U.transparent===!1?te(Vi):te(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let Re=U.stencilWrite;o.setTest(Re),Re&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Ve(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ue(i.SAMPLE_ALPHA_TO_COVERAGE):fe(i.SAMPLE_ALPHA_TO_COVERAGE)}function ne(U){L!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),L=U)}function ve(U){U!==qp?(ue(i.CULL_FACE),U!==C&&(U===Yu?i.cullFace(i.BACK):U===Yp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):fe(i.CULL_FACE),C=U}function I(U){U!==N&&(G&&i.lineWidth(U),N=U)}function Ve(U,xe,he){U?(ue(i.POLYGON_OFFSET_FILL),(k!==xe||z!==he)&&(k=xe,z=he,a.getReversed()&&(xe=-xe),i.polygonOffset(xe,he))):fe(i.POLYGON_OFFSET_FILL)}function we(U){U?ue(i.SCISSOR_TEST):fe(i.SCISSOR_TEST)}function qe(U){U===void 0&&(U=i.TEXTURE0+B-1),Q!==U&&(i.activeTexture(U),Q=U)}function de(U,xe,he){he===void 0&&(Q===null?he=i.TEXTURE0+B-1:he=Q);let Re=re[he];Re===void 0&&(Re={type:void 0,texture:void 0},re[he]=Re),(Re.type!==U||Re.texture!==xe)&&(Q!==he&&(i.activeTexture(he),Q=he),i.bindTexture(U,xe||$[U]),Re.type=U,Re.texture=xe)}function R(){let U=re[Q];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function b(){try{i.compressedTexImage2D(...arguments)}catch(U){je("WebGLState:",U)}}function F(){try{i.compressedTexImage3D(...arguments)}catch(U){je("WebGLState:",U)}}function K(){try{i.texSubImage2D(...arguments)}catch(U){je("WebGLState:",U)}}function ee(){try{i.texSubImage3D(...arguments)}catch(U){je("WebGLState:",U)}}function j(){try{i.compressedTexSubImage2D(...arguments)}catch(U){je("WebGLState:",U)}}function Ce(){try{i.compressedTexSubImage3D(...arguments)}catch(U){je("WebGLState:",U)}}function pe(){try{i.texStorage2D(...arguments)}catch(U){je("WebGLState:",U)}}function Be(){try{i.texStorage3D(...arguments)}catch(U){je("WebGLState:",U)}}function Ye(){try{i.texImage2D(...arguments)}catch(U){je("WebGLState:",U)}}function se(){try{i.texImage3D(...arguments)}catch(U){je("WebGLState:",U)}}function ce(U){Ke.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),Ke.copy(U))}function Pe(U){vt.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),vt.copy(U))}function De(U,xe){let he=c.get(xe);he===void 0&&(he=new WeakMap,c.set(xe,he));let Re=he.get(U);Re===void 0&&(Re=i.getUniformBlockIndex(xe,U.name),he.set(U,Re))}function Ee(U,xe){let Re=c.get(xe).get(U);l.get(xe)!==Re&&(i.uniformBlockBinding(xe,Re,U.__bindingPointIndex),l.set(xe,Re))}function ut(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},Q=null,re={},h={},f=new WeakMap,d=[],p=null,x=!1,g=null,m=null,_=null,M=null,y=null,E=null,S=null,A=new Ae(0,0,0),v=0,w=!1,L=null,C=null,N=null,k=null,z=null,Ke.set(0,0,i.canvas.width,i.canvas.height),vt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ue,disable:fe,bindFramebuffer:Xe,drawBuffers:He,useProgram:Ze,setBlending:te,setMaterial:ae,setFlipSided:ne,setCullFace:ve,setLineWidth:I,setPolygonOffset:Ve,setScissorTest:we,activeTexture:qe,bindTexture:de,unbindTexture:R,compressedTexImage2D:b,compressedTexImage3D:F,texImage2D:Ye,texImage3D:se,updateUBOMapping:De,uniformBlockBinding:Ee,texStorage2D:pe,texStorage3D:Be,texSubImage2D:K,texSubImage3D:ee,compressedTexSubImage2D:j,compressedTexSubImage3D:Ce,scissor:ce,viewport:Pe,reset:ut}}function rb(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ie,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,b){return d?new OffscreenCanvas(R,b):Kr("canvas")}function x(R,b,F){let K=1,ee=de(R);if((ee.width>F||ee.height>F)&&(K=F/Math.max(ee.width,ee.height)),K<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let j=Math.floor(K*ee.width),Ce=Math.floor(K*ee.height);h===void 0&&(h=p(j,Ce));let pe=b?p(j,Ce):h;return pe.width=j,pe.height=Ce,pe.getContext("2d").drawImage(R,0,0,j,Ce),Fe("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+j+"x"+Ce+")."),pe}else return"data"in R&&Fe("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),R;return R}function g(R){return R.generateMipmaps}function m(R){i.generateMipmap(R)}function _(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(R,b,F,K,ee=!1){if(R!==null){if(i[R]!==void 0)return i[R];Fe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let j=b;if(b===i.RED&&(F===i.FLOAT&&(j=i.R32F),F===i.HALF_FLOAT&&(j=i.R16F),F===i.UNSIGNED_BYTE&&(j=i.R8)),b===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(j=i.R8UI),F===i.UNSIGNED_SHORT&&(j=i.R16UI),F===i.UNSIGNED_INT&&(j=i.R32UI),F===i.BYTE&&(j=i.R8I),F===i.SHORT&&(j=i.R16I),F===i.INT&&(j=i.R32I)),b===i.RG&&(F===i.FLOAT&&(j=i.RG32F),F===i.HALF_FLOAT&&(j=i.RG16F),F===i.UNSIGNED_BYTE&&(j=i.RG8)),b===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(j=i.RG8UI),F===i.UNSIGNED_SHORT&&(j=i.RG16UI),F===i.UNSIGNED_INT&&(j=i.RG32UI),F===i.BYTE&&(j=i.RG8I),F===i.SHORT&&(j=i.RG16I),F===i.INT&&(j=i.RG32I)),b===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(j=i.RGB8UI),F===i.UNSIGNED_SHORT&&(j=i.RGB16UI),F===i.UNSIGNED_INT&&(j=i.RGB32UI),F===i.BYTE&&(j=i.RGB8I),F===i.SHORT&&(j=i.RGB16I),F===i.INT&&(j=i.RGB32I)),b===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),F===i.UNSIGNED_INT&&(j=i.RGBA32UI),F===i.BYTE&&(j=i.RGBA8I),F===i.SHORT&&(j=i.RGBA16I),F===i.INT&&(j=i.RGBA32I)),b===i.RGB&&(F===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),F===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),b===i.RGBA){let Ce=ee?Ya:gt.getTransfer(K);F===i.FLOAT&&(j=i.RGBA32F),F===i.HALF_FLOAT&&(j=i.RGBA16F),F===i.UNSIGNED_BYTE&&(j=Ce===wt?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function y(R,b){let F;return R?b===null||b===Ei||b===fa?F=i.DEPTH24_STENCIL8:b===si?F=i.DEPTH32F_STENCIL8:b===ua&&(F=i.DEPTH24_STENCIL8,Fe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ei||b===fa?F=i.DEPTH_COMPONENT24:b===si?F=i.DEPTH_COMPONENT32F:b===ua&&(F=i.DEPTH_COMPONENT16),F}function E(R,b){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==tn&&R.minFilter!==nn?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function S(R){let b=R.target;b.removeEventListener("dispose",S),v(b),b.isVideoTexture&&u.delete(b)}function A(R){let b=R.target;b.removeEventListener("dispose",A),L(b)}function v(R){let b=n.get(R);if(b.__webglInit===void 0)return;let F=R.source,K=f.get(F);if(K){let ee=K[b.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&w(R),Object.keys(K).length===0&&f.delete(F)}n.remove(R)}function w(R){let b=n.get(R);i.deleteTexture(b.__webglTexture);let F=R.source,K=f.get(F);delete K[b.__cacheKey],a.memory.textures--}function L(R){let b=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(b.__webglFramebuffer[K]))for(let ee=0;ee<b.__webglFramebuffer[K].length;ee++)i.deleteFramebuffer(b.__webglFramebuffer[K][ee]);else i.deleteFramebuffer(b.__webglFramebuffer[K]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[K])}else{if(Array.isArray(b.__webglFramebuffer))for(let K=0;K<b.__webglFramebuffer.length;K++)i.deleteFramebuffer(b.__webglFramebuffer[K]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let K=0;K<b.__webglColorRenderbuffer.length;K++)b.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[K]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let F=R.textures;for(let K=0,ee=F.length;K<ee;K++){let j=n.get(F[K]);j.__webglTexture&&(i.deleteTexture(j.__webglTexture),a.memory.textures--),n.remove(F[K])}n.remove(R)}let C=0;function N(){C=0}function k(){let R=C;return R>=s.maxTextures&&Fe("WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),C+=1,R}function z(R){let b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function B(R,b){let F=n.get(R);if(R.isVideoTexture&&we(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&F.__version!==R.version){let K=R.image;if(K===null)Fe("WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)Fe("WebGLRenderer: Texture marked for update but image is incomplete");else{$(F,R,b);return}}else R.isExternalTexture&&(F.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+b)}function G(R,b){let F=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&F.__version!==R.version){$(F,R,b);return}else R.isExternalTexture&&(F.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+b)}function V(R,b){let F=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&F.__version!==R.version){$(F,R,b);return}t.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+b)}function J(R,b){let F=n.get(R);if(R.isCubeDepthTexture!==!0&&R.version>0&&F.__version!==R.version){ue(F,R,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+b)}let Q={[En]:i.REPEAT,[hi]:i.CLAMP_TO_EDGE,[qr]:i.MIRRORED_REPEAT},re={[tn]:i.NEAREST,[bc]:i.NEAREST_MIPMAP_NEAREST,[dr]:i.NEAREST_MIPMAP_LINEAR,[nn]:i.LINEAR,[ha]:i.LINEAR_MIPMAP_NEAREST,[wi]:i.LINEAR_MIPMAP_LINEAR},ge={[_m]:i.NEVER,[Sm]:i.ALWAYS,[ym]:i.LESS,[ch]:i.LEQUAL,[vm]:i.EQUAL,[hh]:i.GEQUAL,[Mm]:i.GREATER,[bm]:i.NOTEQUAL};function ye(R,b){if(b.type===si&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===nn||b.magFilter===ha||b.magFilter===dr||b.magFilter===wi||b.minFilter===nn||b.minFilter===ha||b.minFilter===dr||b.minFilter===wi)&&Fe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,Q[b.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Q[b.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Q[b.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,re[b.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,re[b.minFilter]),b.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,ge[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===tn||b.minFilter!==dr&&b.minFilter!==wi||b.type===si&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let F=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Ke(R,b){let F=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",S));let K=b.source,ee=f.get(K);ee===void 0&&(ee={},f.set(K,ee));let j=z(b);if(j!==R.__cacheKey){ee[j]===void 0&&(ee[j]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,F=!0),ee[j].usedTimes++;let Ce=ee[R.__cacheKey];Ce!==void 0&&(ee[R.__cacheKey].usedTimes--,Ce.usedTimes===0&&w(b)),R.__cacheKey=j,R.__webglTexture=ee[j].texture}return F}function vt(R,b,F){return Math.floor(Math.floor(R/F)/b)}function Ct(R,b,F,K){let j=R.updateRanges;if(j.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,F,K,b.data);else{j.sort((se,ce)=>se.start-ce.start);let Ce=0;for(let se=1;se<j.length;se++){let ce=j[Ce],Pe=j[se],De=ce.start+ce.count,Ee=vt(Pe.start,b.width,4),ut=vt(ce.start,b.width,4);Pe.start<=De+1&&Ee===ut&&vt(Pe.start+Pe.count-1,b.width,4)===Ee?ce.count=Math.max(ce.count,Pe.start+Pe.count-ce.start):(++Ce,j[Ce]=Pe)}j.length=Ce+1;let pe=i.getParameter(i.UNPACK_ROW_LENGTH),Be=i.getParameter(i.UNPACK_SKIP_PIXELS),Ye=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let se=0,ce=j.length;se<ce;se++){let Pe=j[se],De=Math.floor(Pe.start/4),Ee=Math.ceil(Pe.count/4),ut=De%b.width,U=Math.floor(De/b.width),xe=Ee,he=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,ut),i.pixelStorei(i.UNPACK_SKIP_ROWS,U),t.texSubImage2D(i.TEXTURE_2D,0,ut,U,xe,he,F,K,b.data)}R.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,pe),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Be),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ye)}}function $(R,b,F){let K=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(K=i.TEXTURE_3D);let ee=Ke(R,b),j=b.source;t.bindTexture(K,R.__webglTexture,i.TEXTURE0+F);let Ce=n.get(j);if(j.version!==Ce.__version||ee===!0){t.activeTexture(i.TEXTURE0+F);let pe=gt.getPrimaries(gt.workingColorSpace),Be=b.colorSpace===ds?null:gt.getPrimaries(b.colorSpace),Ye=b.colorSpace===ds||pe===Be?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye);let se=x(b.image,!1,s.maxTextureSize);se=qe(b,se);let ce=r.convert(b.format,b.colorSpace),Pe=r.convert(b.type),De=M(b.internalFormat,ce,Pe,b.colorSpace,b.isVideoTexture);ye(K,b);let Ee,ut=b.mipmaps,U=b.isVideoTexture!==!0,xe=Ce.__version===void 0||ee===!0,he=j.dataReady,Re=E(b,se);if(b.isDepthTexture)De=y(b.format===Bs,b.type),xe&&(U?t.texStorage2D(i.TEXTURE_2D,1,De,se.width,se.height):t.texImage2D(i.TEXTURE_2D,0,De,se.width,se.height,0,ce,Pe,null));else if(b.isDataTexture)if(ut.length>0){U&&xe&&t.texStorage2D(i.TEXTURE_2D,Re,De,ut[0].width,ut[0].height);for(let oe=0,Z=ut.length;oe<Z;oe++)Ee=ut[oe],U?he&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,Ee.width,Ee.height,ce,Pe,Ee.data):t.texImage2D(i.TEXTURE_2D,oe,De,Ee.width,Ee.height,0,ce,Pe,Ee.data);b.generateMipmaps=!1}else U?(xe&&t.texStorage2D(i.TEXTURE_2D,Re,De,se.width,se.height),he&&Ct(b,se,ce,Pe)):t.texImage2D(i.TEXTURE_2D,0,De,se.width,se.height,0,ce,Pe,se.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){U&&xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Re,De,ut[0].width,ut[0].height,se.depth);for(let oe=0,Z=ut.length;oe<Z;oe++)if(Ee=ut[oe],b.format!==ri)if(ce!==null)if(U){if(he)if(b.layerUpdates.size>0){let Le=yf(Ee.width,Ee.height,b.format,b.type);for(let tt of b.layerUpdates){let zt=Ee.data.subarray(tt*Le/Ee.data.BYTES_PER_ELEMENT,(tt+1)*Le/Ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,tt,Ee.width,Ee.height,1,ce,zt)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,Ee.width,Ee.height,se.depth,ce,Ee.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,oe,De,Ee.width,Ee.height,se.depth,0,Ee.data,0,0);else Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?he&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,Ee.width,Ee.height,se.depth,ce,Pe,Ee.data):t.texImage3D(i.TEXTURE_2D_ARRAY,oe,De,Ee.width,Ee.height,se.depth,0,ce,Pe,Ee.data)}else{U&&xe&&t.texStorage2D(i.TEXTURE_2D,Re,De,ut[0].width,ut[0].height);for(let oe=0,Z=ut.length;oe<Z;oe++)Ee=ut[oe],b.format!==ri?ce!==null?U?he&&t.compressedTexSubImage2D(i.TEXTURE_2D,oe,0,0,Ee.width,Ee.height,ce,Ee.data):t.compressedTexImage2D(i.TEXTURE_2D,oe,De,Ee.width,Ee.height,0,Ee.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?he&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,Ee.width,Ee.height,ce,Pe,Ee.data):t.texImage2D(i.TEXTURE_2D,oe,De,Ee.width,Ee.height,0,ce,Pe,Ee.data)}else if(b.isDataArrayTexture)if(U){if(xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Re,De,se.width,se.height,se.depth),he)if(b.layerUpdates.size>0){let oe=yf(se.width,se.height,b.format,b.type);for(let Z of b.layerUpdates){let Le=se.data.subarray(Z*oe/se.data.BYTES_PER_ELEMENT,(Z+1)*oe/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Z,se.width,se.height,1,ce,Pe,Le)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,ce,Pe,se.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,De,se.width,se.height,se.depth,0,ce,Pe,se.data);else if(b.isData3DTexture)U?(xe&&t.texStorage3D(i.TEXTURE_3D,Re,De,se.width,se.height,se.depth),he&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,ce,Pe,se.data)):t.texImage3D(i.TEXTURE_3D,0,De,se.width,se.height,se.depth,0,ce,Pe,se.data);else if(b.isFramebufferTexture){if(xe)if(U)t.texStorage2D(i.TEXTURE_2D,Re,De,se.width,se.height);else{let oe=se.width,Z=se.height;for(let Le=0;Le<Re;Le++)t.texImage2D(i.TEXTURE_2D,Le,De,oe,Z,0,ce,Pe,null),oe>>=1,Z>>=1}}else if(ut.length>0){if(U&&xe){let oe=de(ut[0]);t.texStorage2D(i.TEXTURE_2D,Re,De,oe.width,oe.height)}for(let oe=0,Z=ut.length;oe<Z;oe++)Ee=ut[oe],U?he&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,ce,Pe,Ee):t.texImage2D(i.TEXTURE_2D,oe,De,ce,Pe,Ee);b.generateMipmaps=!1}else if(U){if(xe){let oe=de(se);t.texStorage2D(i.TEXTURE_2D,Re,De,oe.width,oe.height)}he&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ce,Pe,se)}else t.texImage2D(i.TEXTURE_2D,0,De,ce,Pe,se);g(b)&&m(K),Ce.__version=j.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function ue(R,b,F){if(b.image.length!==6)return;let K=Ke(R,b),ee=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+F);let j=n.get(ee);if(ee.version!==j.__version||K===!0){t.activeTexture(i.TEXTURE0+F);let Ce=gt.getPrimaries(gt.workingColorSpace),pe=b.colorSpace===ds?null:gt.getPrimaries(b.colorSpace),Be=b.colorSpace===ds||Ce===pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be);let Ye=b.isCompressedTexture||b.image[0].isCompressedTexture,se=b.image[0]&&b.image[0].isDataTexture,ce=[];for(let Z=0;Z<6;Z++)!Ye&&!se?ce[Z]=x(b.image[Z],!0,s.maxCubemapSize):ce[Z]=se?b.image[Z].image:b.image[Z],ce[Z]=qe(b,ce[Z]);let Pe=ce[0],De=r.convert(b.format,b.colorSpace),Ee=r.convert(b.type),ut=M(b.internalFormat,De,Ee,b.colorSpace),U=b.isVideoTexture!==!0,xe=j.__version===void 0||K===!0,he=ee.dataReady,Re=E(b,Pe);ye(i.TEXTURE_CUBE_MAP,b);let oe;if(Ye){U&&xe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Re,ut,Pe.width,Pe.height);for(let Z=0;Z<6;Z++){oe=ce[Z].mipmaps;for(let Le=0;Le<oe.length;Le++){let tt=oe[Le];b.format!==ri?De!==null?U?he&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Le,0,0,tt.width,tt.height,De,tt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Le,ut,tt.width,tt.height,0,tt.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Le,0,0,tt.width,tt.height,De,Ee,tt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Le,ut,tt.width,tt.height,0,De,Ee,tt.data)}}}else{if(oe=b.mipmaps,U&&xe){oe.length>0&&Re++;let Z=de(ce[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Re,ut,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(se){U?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,ce[Z].width,ce[Z].height,De,Ee,ce[Z].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,ut,ce[Z].width,ce[Z].height,0,De,Ee,ce[Z].data);for(let Le=0;Le<oe.length;Le++){let zt=oe[Le].image[Z].image;U?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Le+1,0,0,zt.width,zt.height,De,Ee,zt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Le+1,ut,zt.width,zt.height,0,De,Ee,zt.data)}}else{U?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,De,Ee,ce[Z]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,ut,De,Ee,ce[Z]);for(let Le=0;Le<oe.length;Le++){let tt=oe[Le];U?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Le+1,0,0,De,Ee,tt.image[Z]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Le+1,ut,De,Ee,tt.image[Z])}}}g(b)&&m(i.TEXTURE_CUBE_MAP),j.__version=ee.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function fe(R,b,F,K,ee,j){let Ce=r.convert(F.format,F.colorSpace),pe=r.convert(F.type),Be=M(F.internalFormat,Ce,pe,F.colorSpace),Ye=n.get(b),se=n.get(F);if(se.__renderTarget=b,!Ye.__hasExternalTextures){let ce=Math.max(1,b.width>>j),Pe=Math.max(1,b.height>>j);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,j,Be,ce,Pe,b.depth,0,Ce,pe,null):t.texImage2D(ee,j,Be,ce,Pe,0,Ce,pe,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),Ve(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,ee,se.__webglTexture,0,I(b)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,ee,se.__webglTexture,j),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Xe(R,b,F){if(i.bindRenderbuffer(i.RENDERBUFFER,R),b.depthBuffer){let K=b.depthTexture,ee=K&&K.isDepthTexture?K.type:null,j=y(b.stencilBuffer,ee),Ce=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ve(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,I(b),j,b.width,b.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,I(b),j,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,j,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ce,i.RENDERBUFFER,R)}else{let K=b.textures;for(let ee=0;ee<K.length;ee++){let j=K[ee],Ce=r.convert(j.format,j.colorSpace),pe=r.convert(j.type),Be=M(j.internalFormat,Ce,pe,j.colorSpace);Ve(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,I(b),Be,b.width,b.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,I(b),Be,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Be,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function He(R,b,F){let K=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ee=n.get(b.depthTexture);if(ee.__renderTarget=b,(!ee.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),K){if(ee.__webglInit===void 0&&(ee.__webglInit=!0,b.depthTexture.addEventListener("dispose",S)),ee.__webglTexture===void 0){ee.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture),ye(i.TEXTURE_CUBE_MAP,b.depthTexture);let Ye=r.convert(b.depthTexture.format),se=r.convert(b.depthTexture.type),ce;b.depthTexture.format===Ui?ce=i.DEPTH_COMPONENT24:b.depthTexture.format===Bs&&(ce=i.DEPTH24_STENCIL8);for(let Pe=0;Pe<6;Pe++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,ce,b.width,b.height,0,Ye,se,null)}}else B(b.depthTexture,0);let j=ee.__webglTexture,Ce=I(b),pe=K?i.TEXTURE_CUBE_MAP_POSITIVE_X+F:i.TEXTURE_2D,Be=b.depthTexture.format===Bs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===Ui)Ve(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Be,pe,j,0,Ce):i.framebufferTexture2D(i.FRAMEBUFFER,Be,pe,j,0);else if(b.depthTexture.format===Bs)Ve(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Be,pe,j,0,Ce):i.framebufferTexture2D(i.FRAMEBUFFER,Be,pe,j,0);else throw new Error("Unknown depthTexture format")}function Ze(R){let b=n.get(R),F=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){let K=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),K){let ee=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,K.removeEventListener("dispose",ee)};K.addEventListener("dispose",ee),b.__depthDisposeCallback=ee}b.__boundDepthTexture=K}if(R.depthTexture&&!b.__autoAllocateDepthBuffer)if(F)for(let K=0;K<6;K++)He(b.__webglFramebuffer[K],R,K);else{let K=R.texture.mipmaps;K&&K.length>0?He(b.__webglFramebuffer[0],R,0):He(b.__webglFramebuffer,R,0)}else if(F){b.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[K]),b.__webglDepthbuffer[K]===void 0)b.__webglDepthbuffer[K]=i.createRenderbuffer(),Xe(b.__webglDepthbuffer[K],R,!1);else{let ee=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=b.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,j)}}else{let K=R.texture.mipmaps;if(K&&K.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Xe(b.__webglDepthbuffer,R,!1);else{let ee=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,j)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function It(R,b,F){let K=n.get(R);b!==void 0&&fe(K.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&Ze(R)}function it(R){let b=R.texture,F=n.get(R),K=n.get(b);R.addEventListener("dispose",A);let ee=R.textures,j=R.isWebGLCubeRenderTarget===!0,Ce=ee.length>1;if(Ce||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=b.version,a.memory.textures++),j){F.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(b.mipmaps&&b.mipmaps.length>0){F.__webglFramebuffer[pe]=[];for(let Be=0;Be<b.mipmaps.length;Be++)F.__webglFramebuffer[pe][Be]=i.createFramebuffer()}else F.__webglFramebuffer[pe]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){F.__webglFramebuffer=[];for(let pe=0;pe<b.mipmaps.length;pe++)F.__webglFramebuffer[pe]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(Ce)for(let pe=0,Be=ee.length;pe<Be;pe++){let Ye=n.get(ee[pe]);Ye.__webglTexture===void 0&&(Ye.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&Ve(R)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let pe=0;pe<ee.length;pe++){let Be=ee[pe];F.__webglColorRenderbuffer[pe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[pe]);let Ye=r.convert(Be.format,Be.colorSpace),se=r.convert(Be.type),ce=M(Be.internalFormat,Ye,se,Be.colorSpace,R.isXRRenderTarget===!0),Pe=I(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Pe,ce,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,F.__webglColorRenderbuffer[pe])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),Xe(F.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(j){t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),ye(i.TEXTURE_CUBE_MAP,b);for(let pe=0;pe<6;pe++)if(b.mipmaps&&b.mipmaps.length>0)for(let Be=0;Be<b.mipmaps.length;Be++)fe(F.__webglFramebuffer[pe][Be],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Be);else fe(F.__webglFramebuffer[pe],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);g(b)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ce){for(let pe=0,Be=ee.length;pe<Be;pe++){let Ye=ee[pe],se=n.get(Ye),ce=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ce=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ce,se.__webglTexture),ye(ce,Ye),fe(F.__webglFramebuffer,R,Ye,i.COLOR_ATTACHMENT0+pe,ce,0),g(Ye)&&m(ce)}t.unbindTexture()}else{let pe=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(pe=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(pe,K.__webglTexture),ye(pe,b),b.mipmaps&&b.mipmaps.length>0)for(let Be=0;Be<b.mipmaps.length;Be++)fe(F.__webglFramebuffer[Be],R,b,i.COLOR_ATTACHMENT0,pe,Be);else fe(F.__webglFramebuffer,R,b,i.COLOR_ATTACHMENT0,pe,0);g(b)&&m(pe),t.unbindTexture()}R.depthBuffer&&Ze(R)}function te(R){let b=R.textures;for(let F=0,K=b.length;F<K;F++){let ee=b[F];if(g(ee)){let j=_(R),Ce=n.get(ee).__webglTexture;t.bindTexture(j,Ce),m(j),t.unbindTexture()}}}let ae=[],ne=[];function ve(R){if(R.samples>0){if(Ve(R)===!1){let b=R.textures,F=R.width,K=R.height,ee=i.COLOR_BUFFER_BIT,j=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ce=n.get(R),pe=b.length>1;if(pe)for(let Ye=0;Ye<b.length;Ye++)t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ye,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ye,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer);let Be=R.texture.mipmaps;Be&&Be.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Ye=0;Ye<b.length;Ye++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),pe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[Ye]);let se=n.get(b[Ye]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,se,0)}i.blitFramebuffer(0,0,F,K,0,0,F,K,ee,i.NEAREST),l===!0&&(ae.length=0,ne.length=0,ae.push(i.COLOR_ATTACHMENT0+Ye),R.depthBuffer&&R.resolveDepthBuffer===!1&&(ae.push(j),ne.push(j),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ne)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ae))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pe)for(let Ye=0;Ye<b.length;Ye++){t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ye,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[Ye]);let se=n.get(b[Ye]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ye,i.TEXTURE_2D,se,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let b=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function I(R){return Math.min(s.maxSamples,R.samples)}function Ve(R){let b=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function we(R){let b=a.render.frame;u.get(R)!==b&&(u.set(R,b),R.update())}function qe(R,b){let F=R.colorSpace,K=R.format,ee=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||F!==Tn&&F!==ds&&(gt.getTransfer(F)===wt?(K!==ri||ee!==Xn)&&Fe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):je("WebGLTextures: Unsupported texture color space:",F)),b}function de(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=N,this.setTexture2D=B,this.setTexture2DArray=G,this.setTexture3D=V,this.setTextureCube=J,this.rebindTextures=It,this.setupRenderTarget=it,this.updateRenderTargetMipmap=te,this.updateMultisampleRenderTarget=ve,this.setupDepthRenderbuffer=Ze,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=Ve,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function ab(i,e){function t(n,s=ds){let r,a=gt.getTransfer(s);if(n===Xn)return i.UNSIGNED_BYTE;if(n===wc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ec)return i.UNSIGNED_SHORT_5_5_5_1;if(n===of)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===lf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===rf)return i.BYTE;if(n===af)return i.SHORT;if(n===ua)return i.UNSIGNED_SHORT;if(n===Sc)return i.INT;if(n===Ei)return i.UNSIGNED_INT;if(n===si)return i.FLOAT;if(n===Wi)return i.HALF_FLOAT;if(n===cf)return i.ALPHA;if(n===hf)return i.RGB;if(n===ri)return i.RGBA;if(n===Ui)return i.DEPTH_COMPONENT;if(n===Bs)return i.DEPTH_STENCIL;if(n===Tc)return i.RED;if(n===Ac)return i.RED_INTEGER;if(n===pr)return i.RG;if(n===Rc)return i.RG_INTEGER;if(n===Cc)return i.RGBA_INTEGER;if(n===Io||n===Po||n===Lo||n===Do)if(a===wt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Io)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Do)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Io)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Po)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Lo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Do)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ic||n===Pc||n===Lc||n===Dc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ic)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Pc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Lc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Dc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Nc||n===Uc||n===Fc||n===kc||n===Oc||n===Bc||n===zc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Nc||n===Uc)return a===wt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Fc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===kc)return r.COMPRESSED_R11_EAC;if(n===Oc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Bc)return r.COMPRESSED_RG11_EAC;if(n===zc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Hc||n===Gc||n===Vc||n===Wc||n===Xc||n===qc||n===Yc||n===Kc||n===jc||n===Zc||n===Jc||n===$c||n===Qc||n===eh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Hc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Gc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Vc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Wc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Xc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===qc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Yc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Kc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===jc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Zc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Jc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===$c)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Qc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===eh)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===th||n===nh||n===ih)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===th)return a===wt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===nh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ih)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===sh||n===rh||n===ah||n===oh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===sh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===rh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ah)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===oh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===fa?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}function hb(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,gf(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,_,M,y){m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),h(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,_,M):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Rn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Rn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let _=e.get(m),M=_.envMap,y=_.envMapRotation;M&&(g.envMap.value=M,xr.copy(y),xr.x*=-1,xr.y*=-1,xr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(xr.y*=-1,xr.z*=-1),g.envMapRotation.value.setFromMatrix4(cb.makeRotationFromEuler(xr)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,_,M){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=M*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,_){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Rn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let _=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ub(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,M){let y=M.program;n.uniformBlockBinding(_,y)}function c(_,M){let y=s[_.id];y===void 0&&(p(_),y=u(_),s[_.id]=y,_.addEventListener("dispose",g));let E=M.program;n.updateUBOMapping(_,E);let S=e.render.frame;r[_.id]!==S&&(f(_),r[_.id]=S)}function u(_){let M=h();_.__bindingPointIndex=M;let y=i.createBuffer(),E=_.__size,S=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,E,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,y),y}function h(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return je("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let M=s[_.id],y=_.uniforms,E=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let S=0,A=y.length;S<A;S++){let v=Array.isArray(y[S])?y[S]:[y[S]];for(let w=0,L=v.length;w<L;w++){let C=v[w];if(d(C,S,w,E)===!0){let N=C.__offset,k=Array.isArray(C.value)?C.value:[C.value],z=0;for(let B=0;B<k.length;B++){let G=k[B],V=x(G);typeof G=="number"||typeof G=="boolean"?(C.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,N+z,C.__data)):G.isMatrix3?(C.__data[0]=G.elements[0],C.__data[1]=G.elements[1],C.__data[2]=G.elements[2],C.__data[3]=0,C.__data[4]=G.elements[3],C.__data[5]=G.elements[4],C.__data[6]=G.elements[5],C.__data[7]=0,C.__data[8]=G.elements[6],C.__data[9]=G.elements[7],C.__data[10]=G.elements[8],C.__data[11]=0):(G.toArray(C.__data,z),z+=V.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(_,M,y,E){let S=_.value,A=M+"_"+y;if(E[A]===void 0)return typeof S=="number"||typeof S=="boolean"?E[A]=S:E[A]=S.clone(),!0;{let v=E[A];if(typeof S=="number"||typeof S=="boolean"){if(v!==S)return E[A]=S,!0}else if(v.equals(S)===!1)return v.copy(S),!0}return!1}function p(_){let M=_.uniforms,y=0,E=16;for(let A=0,v=M.length;A<v;A++){let w=Array.isArray(M[A])?M[A]:[M[A]];for(let L=0,C=w.length;L<C;L++){let N=w[L],k=Array.isArray(N.value)?N.value:[N.value];for(let z=0,B=k.length;z<B;z++){let G=k[z],V=x(G),J=y%E,Q=J%V.boundary,re=J+Q;y+=Q,re!==0&&E-re<V.storage&&(y+=E-re),N.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=y,y+=V.storage}}}let S=y%E;return S>0&&(y+=E-S),_.__size=y,_.__cache={},this}function x(_){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=48,M.storage=48):_.isMatrix4?(M.boundary=64,M.storage=64):_.isTexture?Fe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Fe("WebGLRenderer: Unsupported uniform value type.",_),M}function g(_){let M=_.target;M.removeEventListener("dispose",g);let y=a.indexOf(M.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function m(){for(let _ in s)i.deleteBuffer(s[_]);a=[],s={},r={}}return{bind:l,update:c,dispose:m}}function db(){return Xi===null&&(Xi=new ta(fb,16,16,pr,Wi),Xi.name="DFG_LUT",Xi.minFilter=nn,Xi.magFilter=nn,Xi.wrapS=hi,Xi.wrapT=hi,Xi.generateMipmaps=!1,Xi.needsUpdate=!0),Xi}var I_,P_,L_,D_,N_,U_,F_,k_,O_,B_,z_,H_,G_,V_,W_,X_,q_,Y_,K_,j_,Z_,J_,$_,Q_,ey,ty,ny,iy,sy,ry,ay,oy,ly,cy,hy,uy,fy,dy,py,my,gy,xy,_y,yy,vy,My,by,Sy,wy,Ey,Ty,Ay,Ry,Cy,Iy,Py,Ly,Dy,Ny,Uy,Fy,ky,Oy,By,zy,Hy,Gy,Vy,Wy,Xy,qy,Yy,Ky,jy,Zy,Jy,$y,Qy,e1,t1,n1,i1,s1,r1,a1,o1,l1,c1,h1,u1,f1,d1,p1,m1,g1,x1,_1,y1,v1,M1,b1,S1,w1,E1,T1,A1,R1,C1,I1,P1,L1,D1,N1,U1,F1,k1,O1,B1,z1,H1,G1,V1,W1,X1,q1,Y1,K1,j1,Z1,J1,$1,Q1,ev,tv,nv,iv,sv,rv,av,ov,lv,ct,Me,qi,uh,gr,cv,zs,Fm,_r,mv,Uo,km,Mf,bf,Sf,wf,gv,ga,dh,Av,r0,Af,a0,o0,l0,Hm,Gm,Vm,Wm,Xm,Rf,Cf,If,Ef,ma,gM,xM,Km,MM,fh,AM,RM,IM,LM,NM,FM,OM,GM,Lf,Df,jM,QM,eb,tb,nb,i0,Fo,Tf,ob,lb,Nf,Uf,xr,cb,fb,Xi,ph,qn=yn(()=>{vf();vf();I_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,P_=`#ifdef USE_ALPHAHASH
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
#endif`,L_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,D_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,N_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,U_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,F_=`#ifdef USE_AOMAP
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
#endif`,k_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,O_=`#ifdef USE_BATCHING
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
#endif`,B_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,z_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,H_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,G_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,V_=`#ifdef USE_IRIDESCENCE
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
#endif`,W_=`#ifdef USE_BUMPMAP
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
#endif`,X_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,q_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Y_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,K_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,j_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Z_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,J_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,$_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Q_=`#define PI 3.141592653589793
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
} // validated`,ey=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ty=`vec3 transformedNormal = objectNormal;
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
#endif`,ny=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,iy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ry=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ay="gl_FragColor = linearToOutputTexel( gl_FragColor );",oy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ly=`#ifdef USE_ENVMAP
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
#endif`,cy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,hy=`#ifdef USE_ENVMAP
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
#endif`,uy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fy=`#ifdef USE_ENVMAP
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
#endif`,dy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,py=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,my=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xy=`#ifdef USE_GRADIENTMAP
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
}`,_y=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,My=`uniform bool receiveShadow;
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
#endif`,by=`#ifdef USE_ENVMAP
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
#endif`,Sy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ey=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ty=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ay=`PhysicalMaterial material;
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
#endif`,Ry=`uniform sampler2D dfgLUT;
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
}`,Cy=`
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
#endif`,Iy=`#if defined( RE_IndirectDiffuse )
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
#endif`,Py=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ly=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Dy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ny=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Uy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ky=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Oy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,By=`#if defined( USE_POINTS_UV )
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
#endif`,zy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Vy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Wy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xy=`#ifdef USE_MORPHTARGETS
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
#endif`,qy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ky=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,jy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,$y=`#ifdef USE_NORMALMAP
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
#endif`,Qy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,e1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,t1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,n1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,i1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,s1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,r1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,a1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,o1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,l1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,c1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,h1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,u1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,f1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,d1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,p1=`float getShadowMask() {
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
}`,m1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,g1=`#ifdef USE_SKINNING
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
#endif`,x1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_1=`#ifdef USE_SKINNING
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
#endif`,y1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,v1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,M1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,b1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,S1=`#ifdef USE_TRANSMISSION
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
#endif`,w1=`#ifdef USE_TRANSMISSION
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
#endif`,E1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,C1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,I1=`uniform sampler2D t2D;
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
}`,P1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,L1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,D1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U1=`#include <common>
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
}`,F1=`#if DEPTH_PACKING == 3200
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
}`,k1=`#define DISTANCE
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
}`,O1=`#define DISTANCE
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
}`,B1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,z1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H1=`uniform float scale;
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
}`,G1=`uniform vec3 diffuse;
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
}`,V1=`#include <common>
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
}`,W1=`uniform vec3 diffuse;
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
}`,X1=`#define LAMBERT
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
}`,q1=`#define LAMBERT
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
}`,Y1=`#define MATCAP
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
}`,K1=`#define MATCAP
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
}`,j1=`#define NORMAL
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
}`,Z1=`#define NORMAL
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
}`,J1=`#define PHONG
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
}`,$1=`#define PHONG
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
}`,Q1=`#define STANDARD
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
}`,ev=`#define STANDARD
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
}`,tv=`#define TOON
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
}`,nv=`#define TOON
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
}`,iv=`uniform float size;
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
}`,sv=`uniform vec3 diffuse;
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
}`,rv=`#include <common>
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
}`,av=`uniform vec3 color;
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
}`,ov=`uniform float rotation;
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
}`,lv=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:I_,alphahash_pars_fragment:P_,alphamap_fragment:L_,alphamap_pars_fragment:D_,alphatest_fragment:N_,alphatest_pars_fragment:U_,aomap_fragment:F_,aomap_pars_fragment:k_,batching_pars_vertex:O_,batching_vertex:B_,begin_vertex:z_,beginnormal_vertex:H_,bsdfs:G_,iridescence_fragment:V_,bumpmap_pars_fragment:W_,clipping_planes_fragment:X_,clipping_planes_pars_fragment:q_,clipping_planes_pars_vertex:Y_,clipping_planes_vertex:K_,color_fragment:j_,color_pars_fragment:Z_,color_pars_vertex:J_,color_vertex:$_,common:Q_,cube_uv_reflection_fragment:ey,defaultnormal_vertex:ty,displacementmap_pars_vertex:ny,displacementmap_vertex:iy,emissivemap_fragment:sy,emissivemap_pars_fragment:ry,colorspace_fragment:ay,colorspace_pars_fragment:oy,envmap_fragment:ly,envmap_common_pars_fragment:cy,envmap_pars_fragment:hy,envmap_pars_vertex:uy,envmap_physical_pars_fragment:by,envmap_vertex:fy,fog_vertex:dy,fog_pars_vertex:py,fog_fragment:my,fog_pars_fragment:gy,gradientmap_pars_fragment:xy,lightmap_pars_fragment:_y,lights_lambert_fragment:yy,lights_lambert_pars_fragment:vy,lights_pars_begin:My,lights_toon_fragment:Sy,lights_toon_pars_fragment:wy,lights_phong_fragment:Ey,lights_phong_pars_fragment:Ty,lights_physical_fragment:Ay,lights_physical_pars_fragment:Ry,lights_fragment_begin:Cy,lights_fragment_maps:Iy,lights_fragment_end:Py,logdepthbuf_fragment:Ly,logdepthbuf_pars_fragment:Dy,logdepthbuf_pars_vertex:Ny,logdepthbuf_vertex:Uy,map_fragment:Fy,map_pars_fragment:ky,map_particle_fragment:Oy,map_particle_pars_fragment:By,metalnessmap_fragment:zy,metalnessmap_pars_fragment:Hy,morphinstance_vertex:Gy,morphcolor_vertex:Vy,morphnormal_vertex:Wy,morphtarget_pars_vertex:Xy,morphtarget_vertex:qy,normal_fragment_begin:Yy,normal_fragment_maps:Ky,normal_pars_fragment:jy,normal_pars_vertex:Zy,normal_vertex:Jy,normalmap_pars_fragment:$y,clearcoat_normal_fragment_begin:Qy,clearcoat_normal_fragment_maps:e1,clearcoat_pars_fragment:t1,iridescence_pars_fragment:n1,opaque_fragment:i1,packing:s1,premultiplied_alpha_fragment:r1,project_vertex:a1,dithering_fragment:o1,dithering_pars_fragment:l1,roughnessmap_fragment:c1,roughnessmap_pars_fragment:h1,shadowmap_pars_fragment:u1,shadowmap_pars_vertex:f1,shadowmap_vertex:d1,shadowmask_pars_fragment:p1,skinbase_vertex:m1,skinning_pars_vertex:g1,skinning_vertex:x1,skinnormal_vertex:_1,specularmap_fragment:y1,specularmap_pars_fragment:v1,tonemapping_fragment:M1,tonemapping_pars_fragment:b1,transmission_fragment:S1,transmission_pars_fragment:w1,uv_pars_fragment:E1,uv_pars_vertex:T1,uv_vertex:A1,worldpos_vertex:R1,background_vert:C1,background_frag:I1,backgroundCube_vert:P1,backgroundCube_frag:L1,cube_vert:D1,cube_frag:N1,depth_vert:U1,depth_frag:F1,distance_vert:k1,distance_frag:O1,equirect_vert:B1,equirect_frag:z1,linedashed_vert:H1,linedashed_frag:G1,meshbasic_vert:V1,meshbasic_frag:W1,meshlambert_vert:X1,meshlambert_frag:q1,meshmatcap_vert:Y1,meshmatcap_frag:K1,meshnormal_vert:j1,meshnormal_frag:Z1,meshphong_vert:J1,meshphong_frag:$1,meshphysical_vert:Q1,meshphysical_frag:ev,meshtoon_vert:tv,meshtoon_frag:nv,points_vert:iv,points_frag:sv,shadow_vert:rv,shadow_frag:av,sprite_vert:ov,sprite_frag:lv},Me={common:{diffuse:{value:new Ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new Ae(16777215)},opacity:{value:1},center:{value:new ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},qi={basic:{uniforms:Fn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:Fn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Ae(0)},envMapIntensity:{value:1}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:Fn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Ae(0)},specular:{value:new Ae(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:Fn([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new Ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:Fn([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new Ae(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:Fn([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:Fn([Me.points,Me.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:Fn([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:Fn([Me.common,Me.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:Fn([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:Fn([Me.sprite,Me.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distance:{uniforms:Fn([Me.common,Me.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distance_vert,fragmentShader:ct.distance_frag},shadow:{uniforms:Fn([Me.lights,Me.fog,{color:{value:new Ae(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};qi.physical={uniforms:Fn([qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new Ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new Ae(0)},specularColor:{value:new Ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};uh={r:0,b:0,g:0},gr=new fi,cv=new Qe;zs=4,Fm=[.125,.215,.35,.446,.526,.582],_r=20,mv=256,Uo=new ks,km=new Ae,Mf=null,bf=0,Sf=0,wf=!1,gv=new P,ga=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=gv}=r;Mf=this._renderer.getRenderTarget(),bf=this._renderer.getActiveCubeFace(),Sf=this._renderer.getActiveMipmapLevel(),wf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Mf,bf,Sf),this._renderer.xr.enabled=wf,e.scissorTest=!1,pa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Os||e.mapping===fr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Mf=this._renderer.getRenderTarget(),bf=this._renderer.getActiveCubeFace(),Sf=this._renderer.getActiveMipmapLevel(),wf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:nn,minFilter:nn,generateMipmaps:!1,type:Wi,format:ri,colorSpace:Tn,depthBuffer:!1},s=Om(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Om(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=xv(r)),this._blurMaterial=yv(r,e,t),this._ggxMaterial=_v(r,e,t)}return s}_compileMaterial(e){let t=new _e(new Et,e);this._renderer.compile(t,Uo)}_sceneToCubeUV(e,t,n,s,r){let l=new Jt(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(km),h.toneMapping=Si,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new _e(new xt,new Kt({name:"PMREM.Background",side:Rn,depthWrite:!1,depthTest:!1})));let x=this._backgroundBox,g=x.material,m=!1,_=e.background;_?_.isColor&&(g.color.copy(_),e.background=null,m=!0):(g.color.copy(km),m=!0);for(let M=0;M<6;M++){let y=M%3;y===0?(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[M],r.y,r.z)):y===1?(l.up.set(0,0,c[M]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[M],r.z)):(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[M]));let E=this._cubeSize;pa(s,y*E,M>2?E:0,E,E),h.setRenderTarget(s),m&&h.render(x,l),h.render(e,l)}h.toneMapping=d,h.autoClear=f,e.background=_}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Os||e.mapping===fr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=zm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Bm());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;pa(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Uo)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let l=a.uniforms,c=n/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),h=Math.sqrt(c*c-u*u),f=0+c*1.25,d=h*f,{_lodMax:p}=this,x=this._sizeLods[n],g=3*x*(n>p-zs?n-p+zs:0),m=4*(this._cubeSize-x);l.envMap.value=e.texture,l.roughness.value=d,l.mipInt.value=p-t,pa(r,g,m,3*x,2*x),s.setRenderTarget(r),s.render(o,Uo),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=p-n,pa(e,g,m,3*x,2*x),s.setRenderTarget(e),s.render(o,Uo)}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&je("blur direction must be either latitudinal or longitudinal!");let u=3,h=this._lodMeshes[s];h.material=c;let f=c.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*_r-1),x=r/p,g=isFinite(r)?1+Math.floor(u*x):_r;g>_r&&Fe(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${_r}`);let m=[],_=0;for(let A=0;A<_r;++A){let v=A/x,w=Math.exp(-v*v/2);m.push(w),A===0?_+=w:A<g&&(_+=2*w)}for(let A=0;A<m.length;A++)m[A]=m[A]/_;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=m,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:M}=this;f.dTheta.value=p,f.mipInt.value=M-n;let y=this._sizeLods[s],E=3*y*(s>M-zs?s-M+zs:0),S=4*(this._cubeSize-y);pa(t,E,S,3*y,2*y),l.setRenderTarget(t),l.render(h,Uo)}};dh=class extends Qn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ro(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new xt(5,5,5),r=new ni({name:"CubemapFromEquirect",uniforms:mr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Rn,blending:Vi});r.uniforms.tEquirect.value=t;let a=new _e(s,r),o=t.minFilter;return t.minFilter===wi&&(t.minFilter=nn),new gc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}};Av={[Ju]:"LINEAR_TONE_MAPPING",[$u]:"REINHARD_TONE_MAPPING",[Qu]:"CINEON_TONE_MAPPING",[Ro]:"ACES_FILMIC_TONE_MAPPING",[tf]:"AGX_TONE_MAPPING",[nf]:"NEUTRAL_TONE_MAPPING",[ef]:"CUSTOM_TONE_MAPPING"};r0=new fn,Af=new Ns(1,1),a0=new Za,o0=new Jl,l0=new ro,Hm=[],Gm=[],Vm=new Float32Array(16),Wm=new Float32Array(9),Xm=new Float32Array(4);Rf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Kv(t.type)}},Cf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=pM(t.type)}},If=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Ef=/(\w+)(\])?(\[|\.)?/g;ma=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);mM(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};gM=37297,xM=0;Km=new rt;MM={[Ju]:"Linear",[$u]:"Reinhard",[Qu]:"Cineon",[Ro]:"ACESFilmic",[tf]:"AgX",[nf]:"Neutral",[ef]:"Custom"};fh=new P;AM=/^[ \t]*#include +<([\w\d./]+)>/gm;RM=new Map;IM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;LM={[Ao]:"SHADOWMAP_TYPE_PCF",[ca]:"SHADOWMAP_TYPE_VSM"};NM={[Os]:"ENVMAP_TYPE_CUBE",[fr]:"ENVMAP_TYPE_CUBE",[Co]:"ENVMAP_TYPE_CUBE_UV"};FM={[fr]:"ENVMAP_MODE_REFRACTION"};OM={[yc]:"ENVMAP_BLENDING_MULTIPLY",[fm]:"ENVMAP_BLENDING_MIX",[dm]:"ENVMAP_BLENDING_ADD"};GM=0,Lf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Df(e),t.set(e,n)),n}},Df=class{constructor(e){this.id=GM++,this.code=e,this.usedTimes=0}};jM=0;QM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,eb=`uniform sampler2D shadow_pass;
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
}`,tb=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],nb=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],i0=new Qe,Fo=new P,Tf=new P;ob=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lb=`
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

}`,Nf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ao(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ni({vertexShader:ob,fragmentShader:lb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new _e(new Wt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Uf=class extends rs{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,p=null,x=typeof XRWebGLBinding<"u",g=new Nf,m={},_=t.getContextAttributes(),M=null,y=null,E=[],S=[],A=new ie,v=null,w=new Jt;w.viewport=new Ht;let L=new Jt;L.viewport=new Ht;let C=[w,L],N=new xc,k=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ue=E[$];return ue===void 0&&(ue=new Jr,E[$]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function($){let ue=E[$];return ue===void 0&&(ue=new Jr,E[$]=ue),ue.getGripSpace()},this.getHand=function($){let ue=E[$];return ue===void 0&&(ue=new Jr,E[$]=ue),ue.getHandSpace()};function B($){let ue=S.indexOf($.inputSource);if(ue===-1)return;let fe=E[ue];fe!==void 0&&(fe.update($.inputSource,$.frame,c||a),fe.dispatchEvent({type:$.type,data:$.inputSource}))}function G(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",V);for(let $=0;$<E.length;$++){let ue=S[$];ue!==null&&(S[$]=null,E[$].disconnect(ue))}k=null,z=null,g.reset();for(let $ in m)delete m[$];e.setRenderTarget(M),d=null,f=null,h=null,s=null,y=null,Ct.stop(),n.isPresenting=!1,e.setPixelRatio(v),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&Fe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&Fe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",G),s.addEventListener("inputsourceschange",V),_.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let fe=null,Xe=null,He=null;_.depth&&(He=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=_.stencil?Bs:Ui,Xe=_.stencil?fa:Ei);let Ze={colorFormat:t.RGBA8,depthFormat:He,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Ze),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new Qn(f.textureWidth,f.textureHeight,{format:ri,type:Xn,depthTexture:new Ns(f.textureWidth,f.textureHeight,Xe,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let fe={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,fe),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Qn(d.framebufferWidth,d.framebufferHeight,{format:ri,type:Xn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ct.setContext(s),Ct.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function V($){for(let ue=0;ue<$.removed.length;ue++){let fe=$.removed[ue],Xe=S.indexOf(fe);Xe>=0&&(S[Xe]=null,E[Xe].disconnect(fe))}for(let ue=0;ue<$.added.length;ue++){let fe=$.added[ue],Xe=S.indexOf(fe);if(Xe===-1){for(let Ze=0;Ze<E.length;Ze++)if(Ze>=S.length){S.push(fe),Xe=Ze;break}else if(S[Ze]===null){S[Ze]=fe,Xe=Ze;break}if(Xe===-1)break}let He=E[Xe];He&&He.connect(fe)}}let J=new P,Q=new P;function re($,ue,fe){J.setFromMatrixPosition(ue.matrixWorld),Q.setFromMatrixPosition(fe.matrixWorld);let Xe=J.distanceTo(Q),He=ue.projectionMatrix.elements,Ze=fe.projectionMatrix.elements,It=He[14]/(He[10]-1),it=He[14]/(He[10]+1),te=(He[9]+1)/He[5],ae=(He[9]-1)/He[5],ne=(He[8]-1)/He[0],ve=(Ze[8]+1)/Ze[0],I=It*ne,Ve=It*ve,we=Xe/(-ne+ve),qe=we*-ne;if(ue.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(qe),$.translateZ(we),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),He[10]===-1)$.projectionMatrix.copy(ue.projectionMatrix),$.projectionMatrixInverse.copy(ue.projectionMatrixInverse);else{let de=It+we,R=it+we,b=I-qe,F=Ve+(Xe-qe),K=te*it/R*de,ee=ae*it/R*de;$.projectionMatrix.makePerspective(b,F,K,ee,de,R),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function ge($,ue){ue===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ue.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let ue=$.near,fe=$.far;g.texture!==null&&(g.depthNear>0&&(ue=g.depthNear),g.depthFar>0&&(fe=g.depthFar)),N.near=L.near=w.near=ue,N.far=L.far=w.far=fe,(k!==N.near||z!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),k=N.near,z=N.far),N.layers.mask=$.layers.mask|6,w.layers.mask=N.layers.mask&-5,L.layers.mask=N.layers.mask&-3;let Xe=$.parent,He=N.cameras;ge(N,Xe);for(let Ze=0;Ze<He.length;Ze++)ge(He[Ze],Xe);He.length===2?re(N,w,L):N.projectionMatrix.copy(w.projectionMatrix),ye($,N,Xe)};function ye($,ue,fe){fe===null?$.matrix.copy(ue.matrixWorld):($.matrix.copy(fe.matrixWorld),$.matrix.invert(),$.matrix.multiply(ue.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ue.projectionMatrix),$.projectionMatrixInverse.copy(ue.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=rr*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function($){l=$,f!==null&&(f.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function($){return m[$]};let Ke=null;function vt($,ue){if(u=ue.getViewerPose(c||a),p=ue,u!==null){let fe=u.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let Xe=!1;fe.length!==N.cameras.length&&(N.cameras.length=0,Xe=!0);for(let it=0;it<fe.length;it++){let te=fe[it],ae=null;if(d!==null)ae=d.getViewport(te);else{let ve=h.getViewSubImage(f,te);ae=ve.viewport,it===0&&(e.setRenderTargetTextures(y,ve.colorTexture,ve.depthStencilTexture),e.setRenderTarget(y))}let ne=C[it];ne===void 0&&(ne=new Jt,ne.layers.enable(it),ne.viewport=new Ht,C[it]=ne),ne.matrix.fromArray(te.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(te.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(ae.x,ae.y,ae.width,ae.height),it===0&&(N.matrix.copy(ne.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Xe===!0&&N.cameras.push(ne)}let He=s.enabledFeatures;if(He&&He.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let it=h.getDepthInformation(fe[0]);it&&it.isValid&&it.texture&&g.init(it,s.renderState)}if(He&&He.includes("camera-access")&&x){e.state.unbindTexture(),h=n.getBinding();for(let it=0;it<fe.length;it++){let te=fe[it].camera;if(te){let ae=m[te];ae||(ae=new ao,m[te]=ae);let ne=h.getCameraImage(te);ae.sourceTexture=ne}}}}for(let fe=0;fe<E.length;fe++){let Xe=S[fe],He=E[fe];Xe!==null&&He!==void 0&&He.update(Xe,ue,c||a)}Ke&&Ke($,ue),ue.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ue}),p=null}let Ct=new s0;Ct.setAnimationLoop(vt),this.setAnimationLoop=function($){Ke=$},this.dispose=function(){}}},xr=new fi,cb=new Qe;fb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Xi=null;ph=class{constructor(e={}){let{canvas:t=wm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Xn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=d,g=new Set([Cc,Rc,Ac]),m=new Set([Xn,Ei,ua,fa,wc,Ec]),_=new Uint32Array(4),M=new Int32Array(4),y=null,E=null,S=[],A=[],v=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,L=!1;this._outputColorSpace=dt;let C=0,N=0,k=null,z=-1,B=null,G=new Ht,V=new Ht,J=null,Q=new Ae(0),re=0,ge=t.width,ye=t.height,Ke=1,vt=null,Ct=null,$=new Ht(0,0,ge,ye),ue=new Ht(0,0,ge,ye),fe=!1,Xe=new na,He=!1,Ze=!1,It=new Qe,it=new P,te=new Ht,ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ne=!1;function ve(){return k===null?Ke:1}let I=n;function Ve(T,O){return t.getContext(T,O)}try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"183"}`),t.addEventListener("webglcontextlost",Le,!1),t.addEventListener("webglcontextrestored",tt,!1),t.addEventListener("webglcontextcreationerror",zt,!1),I===null){let O="webgl2";if(I=Ve(O,T),I===null)throw Ve(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw je("WebGLRenderer: "+T.message),T}let we,qe,de,R,b,F,K,ee,j,Ce,pe,Be,Ye,se,ce,Pe,De,Ee,ut,U,xe,he,Re;function oe(){we=new Mv(I),we.init(),xe=new ab(I,we),qe=new dv(I,we,e,xe),de=new sb(I,we),qe.reversedDepthBuffer&&f&&de.buffers.depth.setReversed(!0),R=new wv(I),b=new WM,F=new rb(I,we,de,b,qe,xe,R),K=new vv(w),ee=new C_(I),he=new uv(I,ee),j=new bv(I,ee,R,he),Ce=new Tv(I,j,ee,he,R),Ee=new Ev(I,qe,F),ce=new pv(b),pe=new VM(w,K,we,qe,he,ce),Be=new hb(w,b),Ye=new qM,se=new $M(we),De=new hv(w,K,de,Ce,p,l),Pe=new ib(w,Ce,qe),Re=new ub(I,R,qe,de),ut=new fv(I,we,R),U=new Sv(I,we,R),R.programs=pe.programs,w.capabilities=qe,w.extensions=we,w.properties=b,w.renderLists=Ye,w.shadowMap=Pe,w.state=de,w.info=R}oe(),x!==Xn&&(v=new Rv(x,t.width,t.height,s,r));let Z=new Uf(w,I);this.xr=Z,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let T=we.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=we.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Ke},this.setPixelRatio=function(T){T!==void 0&&(Ke=T,this.setSize(ge,ye,!1))},this.getSize=function(T){return T.set(ge,ye)},this.setSize=function(T,O,Y=!0){if(Z.isPresenting){Fe("WebGLRenderer: Can't change size while VR device is presenting.");return}ge=T,ye=O,t.width=Math.floor(T*Ke),t.height=Math.floor(O*Ke),Y===!0&&(t.style.width=T+"px",t.style.height=O+"px"),v!==null&&v.setSize(t.width,t.height),this.setViewport(0,0,T,O)},this.getDrawingBufferSize=function(T){return T.set(ge*Ke,ye*Ke).floor()},this.setDrawingBufferSize=function(T,O,Y){ge=T,ye=O,Ke=Y,t.width=Math.floor(T*Y),t.height=Math.floor(O*Y),this.setViewport(0,0,T,O)},this.setEffects=function(T){if(x===Xn){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let O=0;O<T.length;O++)if(T[O].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}v.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(G)},this.getViewport=function(T){return T.copy($)},this.setViewport=function(T,O,Y,X){T.isVector4?$.set(T.x,T.y,T.z,T.w):$.set(T,O,Y,X),de.viewport(G.copy($).multiplyScalar(Ke).round())},this.getScissor=function(T){return T.copy(ue)},this.setScissor=function(T,O,Y,X){T.isVector4?ue.set(T.x,T.y,T.z,T.w):ue.set(T,O,Y,X),de.scissor(V.copy(ue).multiplyScalar(Ke).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(T){de.setScissorTest(fe=T)},this.setOpaqueSort=function(T){vt=T},this.setTransparentSort=function(T){Ct=T},this.getClearColor=function(T){return T.copy(De.getClearColor())},this.setClearColor=function(){De.setClearColor(...arguments)},this.getClearAlpha=function(){return De.getClearAlpha()},this.setClearAlpha=function(){De.setClearAlpha(...arguments)},this.clear=function(T=!0,O=!0,Y=!0){let X=0;if(T){let W=!1;if(k!==null){let be=k.texture.format;W=g.has(be)}if(W){let be=k.texture.type,Te=m.has(be),Se=De.getClearColor(),Ne=De.getClearAlpha(),ke=Se.r,st=Se.g,ft=Se.b;Te?(_[0]=ke,_[1]=st,_[2]=ft,_[3]=Ne,I.clearBufferuiv(I.COLOR,0,_)):(M[0]=ke,M[1]=st,M[2]=ft,M[3]=Ne,I.clearBufferiv(I.COLOR,0,M))}else X|=I.COLOR_BUFFER_BIT}O&&(X|=I.DEPTH_BUFFER_BIT),Y&&(X|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&I.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Le,!1),t.removeEventListener("webglcontextrestored",tt,!1),t.removeEventListener("webglcontextcreationerror",zt,!1),De.dispose(),Ye.dispose(),se.dispose(),b.dispose(),K.dispose(),Ce.dispose(),he.dispose(),Re.dispose(),pe.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",$d),Z.removeEventListener("sessionend",Qd),Ys.stop()};function Le(T){T.preventDefault(),Ka("WebGLRenderer: Context Lost."),L=!0}function tt(){Ka("WebGLRenderer: Context Restored."),L=!1;let T=R.autoReset,O=Pe.enabled,Y=Pe.autoUpdate,X=Pe.needsUpdate,W=Pe.type;oe(),R.autoReset=T,Pe.enabled=O,Pe.autoUpdate=Y,Pe.needsUpdate=X,Pe.type=W}function zt(T){je("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function At(T){let O=T.target;O.removeEventListener("dispose",At),Zi(O)}function Zi(T){Ji(T),b.remove(T)}function Ji(T){let O=b.get(T).programs;O!==void 0&&(O.forEach(function(Y){pe.releaseProgram(Y)}),T.isShaderMaterial&&pe.releaseShaderCache(T))}this.renderBufferDirect=function(T,O,Y,X,W,be){O===null&&(O=ae);let Te=W.isMesh&&W.matrixWorld.determinant()<0,Se=Yg(T,O,Y,X,W);de.setMaterial(X,Te);let Ne=Y.index,ke=1;if(X.wireframe===!0){if(Ne=j.getWireframeAttribute(Y),Ne===void 0)return;ke=2}let st=Y.drawRange,ft=Y.attributes.position,ze=st.start*ke,Pt=(st.start+st.count)*ke;be!==null&&(ze=Math.max(ze,be.start*ke),Pt=Math.min(Pt,(be.start+be.count)*ke)),Ne!==null?(ze=Math.max(ze,0),Pt=Math.min(Pt,Ne.count)):ft!=null&&(ze=Math.max(ze,0),Pt=Math.min(Pt,ft.count));let en=Pt-ze;if(en<0||en===1/0)return;he.setup(W,X,Se,Y,Ne);let Zt,Lt=ut;if(Ne!==null&&(Zt=ee.get(Ne),Lt=U,Lt.setIndex(Zt)),W.isMesh)X.wireframe===!0?(de.setLineWidth(X.wireframeLinewidth*ve()),Lt.setMode(I.LINES)):Lt.setMode(I.TRIANGLES);else if(W.isLine){let Ln=X.linewidth;Ln===void 0&&(Ln=1),de.setLineWidth(Ln*ve()),W.isLineSegments?Lt.setMode(I.LINES):W.isLineLoop?Lt.setMode(I.LINE_LOOP):Lt.setMode(I.LINE_STRIP)}else W.isPoints?Lt.setMode(I.POINTS):W.isSprite&&Lt.setMode(I.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)ja("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Lt.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(we.get("WEBGL_multi_draw"))Lt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Ln=W._multiDrawStarts,Ue=W._multiDrawCounts,jn=W._multiDrawCount,Mt=Ne?ee.get(Ne).bytesPerElement:1,gi=b.get(X).currentProgram.getUniforms();for(let Pi=0;Pi<jn;Pi++)gi.setValue(I,"_gl_DrawID",Pi),Lt.render(Ln[Pi]/Mt,Ue[Pi])}else if(W.isInstancedMesh)Lt.renderInstances(ze,en,W.count);else if(Y.isInstancedBufferGeometry){let Ln=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ue=Math.min(Y.instanceCount,Ln);Lt.renderInstances(ze,en,Ue)}else Lt.render(ze,en)};function Jd(T,O,Y){T.transparent===!0&&T.side===ln&&T.forceSinglePass===!1?(T.side=Rn,T.needsUpdate=!0,ll(T,O,Y),T.side=bi,T.needsUpdate=!0,ll(T,O,Y),T.side=ln):ll(T,O,Y)}this.compile=function(T,O,Y=null){Y===null&&(Y=T),E=se.get(Y),E.init(O),A.push(E),Y.traverseVisible(function(W){W.isLight&&W.layers.test(O.layers)&&(E.pushLight(W),W.castShadow&&E.pushShadow(W))}),T!==Y&&T.traverseVisible(function(W){W.isLight&&W.layers.test(O.layers)&&(E.pushLight(W),W.castShadow&&E.pushShadow(W))}),E.setupLights();let X=new Set;return T.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let be=W.material;if(be)if(Array.isArray(be))for(let Te=0;Te<be.length;Te++){let Se=be[Te];Jd(Se,Y,W),X.add(Se)}else Jd(be,Y,W),X.add(be)}),E=A.pop(),X},this.compileAsync=function(T,O,Y=null){let X=this.compile(T,O,Y);return new Promise(W=>{function be(){if(X.forEach(function(Te){b.get(Te).currentProgram.isReady()&&X.delete(Te)}),X.size===0){W(T);return}setTimeout(be,10)}we.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let tu=null;function qg(T){tu&&tu(T)}function $d(){Ys.stop()}function Qd(){Ys.start()}let Ys=new s0;Ys.setAnimationLoop(qg),typeof self<"u"&&Ys.setContext(self),this.setAnimationLoop=function(T){tu=T,Z.setAnimationLoop(T),T===null?Ys.stop():Ys.start()},Z.addEventListener("sessionstart",$d),Z.addEventListener("sessionend",Qd),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0){je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;let Y=Z.enabled===!0&&Z.isPresenting===!0,X=v!==null&&(k===null||Y)&&v.begin(w,k);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(v===null||v.isCompositing()===!1)&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(O),O=Z.getCamera()),T.isScene===!0&&T.onBeforeRender(w,T,O,k),E=se.get(T,A.length),E.init(O),A.push(E),It.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),Xe.setFromProjectionMatrix(It,Mi,O.reversedDepth),Ze=this.localClippingEnabled,He=ce.init(this.clippingPlanes,Ze),y=Ye.get(T,S.length),y.init(),S.push(y),Z.enabled===!0&&Z.isPresenting===!0){let Te=w.xr.getDepthSensingMesh();Te!==null&&nu(Te,O,-1/0,w.sortObjects)}nu(T,O,0,w.sortObjects),y.finish(),w.sortObjects===!0&&y.sort(vt,Ct),ne=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,ne&&De.addToRenderList(y,T),this.info.render.frame++,He===!0&&ce.beginShadows();let W=E.state.shadowsArray;if(Pe.render(W,T,O),He===!0&&ce.endShadows(),this.info.autoReset===!0&&this.info.reset(),(X&&v.hasRenderPass())===!1){let Te=y.opaque,Se=y.transmissive;if(E.setupLights(),O.isArrayCamera){let Ne=O.cameras;if(Se.length>0)for(let ke=0,st=Ne.length;ke<st;ke++){let ft=Ne[ke];tp(Te,Se,T,ft)}ne&&De.render(T);for(let ke=0,st=Ne.length;ke<st;ke++){let ft=Ne[ke];ep(y,T,ft,ft.viewport)}}else Se.length>0&&tp(Te,Se,T,O),ne&&De.render(T),ep(y,T,O)}k!==null&&N===0&&(F.updateMultisampleRenderTarget(k),F.updateRenderTargetMipmap(k)),X&&v.end(w),T.isScene===!0&&T.onAfterRender(w,T,O),he.resetDefaultState(),z=-1,B=null,A.pop(),A.length>0?(E=A[A.length-1],He===!0&&ce.setGlobalState(w.clippingPlanes,E.state.camera)):E=null,S.pop(),S.length>0?y=S[S.length-1]:y=null};function nu(T,O,Y,X){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)Y=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(O);else if(T.isLight)E.pushLight(T),T.castShadow&&E.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Xe.intersectsSprite(T)){X&&te.setFromMatrixPosition(T.matrixWorld).applyMatrix4(It);let Te=Ce.update(T),Se=T.material;Se.visible&&y.push(T,Te,Se,Y,te.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Xe.intersectsObject(T))){let Te=Ce.update(T),Se=T.material;if(X&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),te.copy(T.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),te.copy(Te.boundingSphere.center)),te.applyMatrix4(T.matrixWorld).applyMatrix4(It)),Array.isArray(Se)){let Ne=Te.groups;for(let ke=0,st=Ne.length;ke<st;ke++){let ft=Ne[ke],ze=Se[ft.materialIndex];ze&&ze.visible&&y.push(T,Te,ze,Y,te.z,ft)}}else Se.visible&&y.push(T,Te,Se,Y,te.z,null)}}let be=T.children;for(let Te=0,Se=be.length;Te<Se;Te++)nu(be[Te],O,Y,X)}function ep(T,O,Y,X){let{opaque:W,transmissive:be,transparent:Te}=T;E.setupLightsView(Y),He===!0&&ce.setGlobalState(w.clippingPlanes,Y),X&&de.viewport(G.copy(X)),W.length>0&&ol(W,O,Y),be.length>0&&ol(be,O,Y),Te.length>0&&ol(Te,O,Y),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function tp(T,O,Y,X){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[X.id]===void 0){let ze=we.has("EXT_color_buffer_half_float")||we.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[X.id]=new Qn(1,1,{generateMipmaps:!0,type:ze?Wi:Xn,minFilter:wi,samples:qe.samples,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:gt.workingColorSpace})}let be=E.state.transmissionRenderTarget[X.id],Te=X.viewport||G;be.setSize(Te.z*w.transmissionResolutionScale,Te.w*w.transmissionResolutionScale);let Se=w.getRenderTarget(),Ne=w.getActiveCubeFace(),ke=w.getActiveMipmapLevel();w.setRenderTarget(be),w.getClearColor(Q),re=w.getClearAlpha(),re<1&&w.setClearColor(16777215,.5),w.clear(),ne&&De.render(Y);let st=w.toneMapping;w.toneMapping=Si;let ft=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),E.setupLightsView(X),He===!0&&ce.setGlobalState(w.clippingPlanes,X),ol(T,Y,X),F.updateMultisampleRenderTarget(be),F.updateRenderTargetMipmap(be),we.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let Pt=0,en=O.length;Pt<en;Pt++){let Zt=O[Pt],{object:Lt,geometry:Ln,material:Ue,group:jn}=Zt;if(Ue.side===ln&&Lt.layers.test(X.layers)){let Mt=Ue.side;Ue.side=Rn,Ue.needsUpdate=!0,np(Lt,Y,X,Ln,Ue,jn),Ue.side=Mt,Ue.needsUpdate=!0,ze=!0}}ze===!0&&(F.updateMultisampleRenderTarget(be),F.updateRenderTargetMipmap(be))}w.setRenderTarget(Se,Ne,ke),w.setClearColor(Q,re),ft!==void 0&&(X.viewport=ft),w.toneMapping=st}function ol(T,O,Y){let X=O.isScene===!0?O.overrideMaterial:null;for(let W=0,be=T.length;W<be;W++){let Te=T[W],{object:Se,geometry:Ne,group:ke}=Te,st=Te.material;st.allowOverride===!0&&X!==null&&(st=X),Se.layers.test(Y.layers)&&np(Se,O,Y,Ne,st,ke)}}function np(T,O,Y,X,W,be){T.onBeforeRender(w,O,Y,X,W,be),T.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),W.onBeforeRender(w,O,Y,X,T,be),W.transparent===!0&&W.side===ln&&W.forceSinglePass===!1?(W.side=Rn,W.needsUpdate=!0,w.renderBufferDirect(Y,O,X,W,T,be),W.side=bi,W.needsUpdate=!0,w.renderBufferDirect(Y,O,X,W,T,be),W.side=ln):w.renderBufferDirect(Y,O,X,W,T,be),T.onAfterRender(w,O,Y,X,W,be)}function ll(T,O,Y){O.isScene!==!0&&(O=ae);let X=b.get(T),W=E.state.lights,be=E.state.shadowsArray,Te=W.state.version,Se=pe.getParameters(T,W.state,be,O,Y),Ne=pe.getProgramCacheKey(Se),ke=X.programs;X.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?O.environment:null,X.fog=O.fog;let st=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;X.envMap=K.get(T.envMap||X.environment,st),X.envMapRotation=X.environment!==null&&T.envMap===null?O.environmentRotation:T.envMapRotation,ke===void 0&&(T.addEventListener("dispose",At),ke=new Map,X.programs=ke);let ft=ke.get(Ne);if(ft!==void 0){if(X.currentProgram===ft&&X.lightsStateVersion===Te)return sp(T,Se),ft}else Se.uniforms=pe.getUniforms(T),T.onBeforeCompile(Se,w),ft=pe.acquireProgram(Se,Ne),ke.set(Ne,ft),X.uniforms=Se.uniforms;let ze=X.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(ze.clippingPlanes=ce.uniform),sp(T,Se),X.needsLights=jg(T),X.lightsStateVersion=Te,X.needsLights&&(ze.ambientLightColor.value=W.state.ambient,ze.lightProbe.value=W.state.probe,ze.directionalLights.value=W.state.directional,ze.directionalLightShadows.value=W.state.directionalShadow,ze.spotLights.value=W.state.spot,ze.spotLightShadows.value=W.state.spotShadow,ze.rectAreaLights.value=W.state.rectArea,ze.ltc_1.value=W.state.rectAreaLTC1,ze.ltc_2.value=W.state.rectAreaLTC2,ze.pointLights.value=W.state.point,ze.pointLightShadows.value=W.state.pointShadow,ze.hemisphereLights.value=W.state.hemi,ze.directionalShadowMatrix.value=W.state.directionalShadowMatrix,ze.spotLightMatrix.value=W.state.spotLightMatrix,ze.spotLightMap.value=W.state.spotLightMap,ze.pointShadowMatrix.value=W.state.pointShadowMatrix),X.currentProgram=ft,X.uniformsList=null,ft}function ip(T){if(T.uniformsList===null){let O=T.currentProgram.getUniforms();T.uniformsList=ma.seqWithValue(O.seq,T.uniforms)}return T.uniformsList}function sp(T,O){let Y=b.get(T);Y.outputColorSpace=O.outputColorSpace,Y.batching=O.batching,Y.batchingColor=O.batchingColor,Y.instancing=O.instancing,Y.instancingColor=O.instancingColor,Y.instancingMorph=O.instancingMorph,Y.skinning=O.skinning,Y.morphTargets=O.morphTargets,Y.morphNormals=O.morphNormals,Y.morphColors=O.morphColors,Y.morphTargetsCount=O.morphTargetsCount,Y.numClippingPlanes=O.numClippingPlanes,Y.numIntersection=O.numClipIntersection,Y.vertexAlphas=O.vertexAlphas,Y.vertexTangents=O.vertexTangents,Y.toneMapping=O.toneMapping}function Yg(T,O,Y,X,W){O.isScene!==!0&&(O=ae),F.resetTextureUnits();let be=O.fog,Te=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?O.environment:null,Se=k===null?w.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:Tn,Ne=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,ke=K.get(X.envMap||Te,Ne),st=X.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,ft=!!Y.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),ze=!!Y.morphAttributes.position,Pt=!!Y.morphAttributes.normal,en=!!Y.morphAttributes.color,Zt=Si;X.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(Zt=w.toneMapping);let Lt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Ln=Lt!==void 0?Lt.length:0,Ue=b.get(X),jn=E.state.lights;if(He===!0&&(Ze===!0||T!==B)){let _n=T===B&&X.id===z;ce.setState(X,T,_n)}let Mt=!1;X.version===Ue.__version?(Ue.needsLights&&Ue.lightsStateVersion!==jn.state.version||Ue.outputColorSpace!==Se||W.isBatchedMesh&&Ue.batching===!1||!W.isBatchedMesh&&Ue.batching===!0||W.isBatchedMesh&&Ue.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Ue.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Ue.instancing===!1||!W.isInstancedMesh&&Ue.instancing===!0||W.isSkinnedMesh&&Ue.skinning===!1||!W.isSkinnedMesh&&Ue.skinning===!0||W.isInstancedMesh&&Ue.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Ue.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Ue.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Ue.instancingMorph===!1&&W.morphTexture!==null||Ue.envMap!==ke||X.fog===!0&&Ue.fog!==be||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==ce.numPlanes||Ue.numIntersection!==ce.numIntersection)||Ue.vertexAlphas!==st||Ue.vertexTangents!==ft||Ue.morphTargets!==ze||Ue.morphNormals!==Pt||Ue.morphColors!==en||Ue.toneMapping!==Zt||Ue.morphTargetsCount!==Ln)&&(Mt=!0):(Mt=!0,Ue.__version=X.version);let gi=Ue.currentProgram;Mt===!0&&(gi=ll(X,O,W));let Pi=!1,Ks=!1,Cr=!1,kt=gi.getUniforms(),wn=Ue.uniforms;if(de.useProgram(gi.program)&&(Pi=!0,Ks=!0,Cr=!0),X.id!==z&&(z=X.id,Ks=!0),Pi||B!==T){de.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),kt.setValue(I,"projectionMatrix",T.projectionMatrix),kt.setValue(I,"viewMatrix",T.matrixWorldInverse);let Ss=kt.map.cameraPosition;Ss!==void 0&&Ss.setValue(I,it.setFromMatrixPosition(T.matrixWorld)),qe.logarithmicDepthBuffer&&kt.setValue(I,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&kt.setValue(I,"isOrthographic",T.isOrthographicCamera===!0),B!==T&&(B=T,Ks=!0,Cr=!0)}if(Ue.needsLights&&(jn.state.directionalShadowMap.length>0&&kt.setValue(I,"directionalShadowMap",jn.state.directionalShadowMap,F),jn.state.spotShadowMap.length>0&&kt.setValue(I,"spotShadowMap",jn.state.spotShadowMap,F),jn.state.pointShadowMap.length>0&&kt.setValue(I,"pointShadowMap",jn.state.pointShadowMap,F)),W.isSkinnedMesh){kt.setOptional(I,W,"bindMatrix"),kt.setOptional(I,W,"bindMatrixInverse");let _n=W.skeleton;_n&&(_n.boneTexture===null&&_n.computeBoneTexture(),kt.setValue(I,"boneTexture",_n.boneTexture,F))}W.isBatchedMesh&&(kt.setOptional(I,W,"batchingTexture"),kt.setValue(I,"batchingTexture",W._matricesTexture,F),kt.setOptional(I,W,"batchingIdTexture"),kt.setValue(I,"batchingIdTexture",W._indirectTexture,F),kt.setOptional(I,W,"batchingColorTexture"),W._colorsTexture!==null&&kt.setValue(I,"batchingColorTexture",W._colorsTexture,F));let bs=Y.morphAttributes;if((bs.position!==void 0||bs.normal!==void 0||bs.color!==void 0)&&Ee.update(W,Y,gi),(Ks||Ue.receiveShadow!==W.receiveShadow)&&(Ue.receiveShadow=W.receiveShadow,kt.setValue(I,"receiveShadow",W.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&O.environment!==null&&(wn.envMapIntensity.value=O.environmentIntensity),wn.dfgLUT!==void 0&&(wn.dfgLUT.value=db()),Ks&&(kt.setValue(I,"toneMappingExposure",w.toneMappingExposure),Ue.needsLights&&Kg(wn,Cr),be&&X.fog===!0&&Be.refreshFogUniforms(wn,be),Be.refreshMaterialUniforms(wn,X,Ke,ye,E.state.transmissionRenderTarget[T.id]),ma.upload(I,ip(Ue),wn,F)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(ma.upload(I,ip(Ue),wn,F),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&kt.setValue(I,"center",W.center),kt.setValue(I,"modelViewMatrix",W.modelViewMatrix),kt.setValue(I,"normalMatrix",W.normalMatrix),kt.setValue(I,"modelMatrix",W.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let _n=X.uniformsGroups;for(let Ss=0,Ir=_n.length;Ss<Ir;Ss++){let rp=_n[Ss];Re.update(rp,gi),Re.bind(rp,gi)}}return gi}function Kg(T,O){T.ambientLightColor.needsUpdate=O,T.lightProbe.needsUpdate=O,T.directionalLights.needsUpdate=O,T.directionalLightShadows.needsUpdate=O,T.pointLights.needsUpdate=O,T.pointLightShadows.needsUpdate=O,T.spotLights.needsUpdate=O,T.spotLightShadows.needsUpdate=O,T.rectAreaLights.needsUpdate=O,T.hemisphereLights.needsUpdate=O}function jg(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(T,O,Y){let X=b.get(T);X.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),b.get(T.texture).__webglTexture=O,b.get(T.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:Y,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,O){let Y=b.get(T);Y.__webglFramebuffer=O,Y.__useDefaultFramebuffer=O===void 0};let Zg=I.createFramebuffer();this.setRenderTarget=function(T,O=0,Y=0){k=T,C=O,N=Y;let X=null,W=!1,be=!1;if(T){let Se=b.get(T);if(Se.__useDefaultFramebuffer!==void 0){de.bindFramebuffer(I.FRAMEBUFFER,Se.__webglFramebuffer),G.copy(T.viewport),V.copy(T.scissor),J=T.scissorTest,de.viewport(G),de.scissor(V),de.setScissorTest(J),z=-1;return}else if(Se.__webglFramebuffer===void 0)F.setupRenderTarget(T);else if(Se.__hasExternalTextures)F.rebindTextures(T,b.get(T.texture).__webglTexture,b.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let st=T.depthTexture;if(Se.__boundDepthTexture!==st){if(st!==null&&b.has(st)&&(T.width!==st.image.width||T.height!==st.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");F.setupDepthRenderbuffer(T)}}let Ne=T.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(be=!0);let ke=b.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(ke[O])?X=ke[O][Y]:X=ke[O],W=!0):T.samples>0&&F.useMultisampledRTT(T)===!1?X=b.get(T).__webglMultisampledFramebuffer:Array.isArray(ke)?X=ke[Y]:X=ke,G.copy(T.viewport),V.copy(T.scissor),J=T.scissorTest}else G.copy($).multiplyScalar(Ke).floor(),V.copy(ue).multiplyScalar(Ke).floor(),J=fe;if(Y!==0&&(X=Zg),de.bindFramebuffer(I.FRAMEBUFFER,X)&&de.drawBuffers(T,X),de.viewport(G),de.scissor(V),de.setScissorTest(J),W){let Se=b.get(T.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+O,Se.__webglTexture,Y)}else if(be){let Se=O;for(let Ne=0;Ne<T.textures.length;Ne++){let ke=b.get(T.textures[Ne]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Ne,ke.__webglTexture,Y,Se)}}else if(T!==null&&Y!==0){let Se=b.get(T.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Se.__webglTexture,Y)}z=-1},this.readRenderTargetPixels=function(T,O,Y,X,W,be,Te,Se=0){if(!(T&&T.isWebGLRenderTarget)){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=b.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Te!==void 0&&(Ne=Ne[Te]),Ne){de.bindFramebuffer(I.FRAMEBUFFER,Ne);try{let ke=T.textures[Se],st=ke.format,ft=ke.type;if(T.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Se),!qe.textureFormatReadable(st)){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!qe.textureTypeReadable(ft)){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=T.width-X&&Y>=0&&Y<=T.height-W&&I.readPixels(O,Y,X,W,xe.convert(st),xe.convert(ft),be)}finally{let ke=k!==null?b.get(k).__webglFramebuffer:null;de.bindFramebuffer(I.FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(T,O,Y,X,W,be,Te,Se=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=b.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Te!==void 0&&(Ne=Ne[Te]),Ne)if(O>=0&&O<=T.width-X&&Y>=0&&Y<=T.height-W){de.bindFramebuffer(I.FRAMEBUFFER,Ne);let ke=T.textures[Se],st=ke.format,ft=ke.type;if(T.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Se),!qe.textureFormatReadable(st))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!qe.textureTypeReadable(ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ze=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,ze),I.bufferData(I.PIXEL_PACK_BUFFER,be.byteLength,I.STREAM_READ),I.readPixels(O,Y,X,W,xe.convert(st),xe.convert(ft),0);let Pt=k!==null?b.get(k).__webglFramebuffer:null;de.bindFramebuffer(I.FRAMEBUFFER,Pt);let en=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Tm(I,en,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,ze),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,be),I.deleteBuffer(ze),I.deleteSync(en),be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,O=null,Y=0){let X=Math.pow(2,-Y),W=Math.floor(T.image.width*X),be=Math.floor(T.image.height*X),Te=O!==null?O.x:0,Se=O!==null?O.y:0;F.setTexture2D(T,0),I.copyTexSubImage2D(I.TEXTURE_2D,Y,0,0,Te,Se,W,be),de.unbindTexture()};let Jg=I.createFramebuffer(),$g=I.createFramebuffer();this.copyTextureToTexture=function(T,O,Y=null,X=null,W=0,be=0){let Te,Se,Ne,ke,st,ft,ze,Pt,en,Zt=T.isCompressedTexture?T.mipmaps[be]:T.image;if(Y!==null)Te=Y.max.x-Y.min.x,Se=Y.max.y-Y.min.y,Ne=Y.isBox3?Y.max.z-Y.min.z:1,ke=Y.min.x,st=Y.min.y,ft=Y.isBox3?Y.min.z:0;else{let wn=Math.pow(2,-W);Te=Math.floor(Zt.width*wn),Se=Math.floor(Zt.height*wn),T.isDataArrayTexture?Ne=Zt.depth:T.isData3DTexture?Ne=Math.floor(Zt.depth*wn):Ne=1,ke=0,st=0,ft=0}X!==null?(ze=X.x,Pt=X.y,en=X.z):(ze=0,Pt=0,en=0);let Lt=xe.convert(O.format),Ln=xe.convert(O.type),Ue;O.isData3DTexture?(F.setTexture3D(O,0),Ue=I.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(F.setTexture2DArray(O,0),Ue=I.TEXTURE_2D_ARRAY):(F.setTexture2D(O,0),Ue=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,O.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,O.unpackAlignment);let jn=I.getParameter(I.UNPACK_ROW_LENGTH),Mt=I.getParameter(I.UNPACK_IMAGE_HEIGHT),gi=I.getParameter(I.UNPACK_SKIP_PIXELS),Pi=I.getParameter(I.UNPACK_SKIP_ROWS),Ks=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Zt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Zt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,ke),I.pixelStorei(I.UNPACK_SKIP_ROWS,st),I.pixelStorei(I.UNPACK_SKIP_IMAGES,ft);let Cr=T.isDataArrayTexture||T.isData3DTexture,kt=O.isDataArrayTexture||O.isData3DTexture;if(T.isDepthTexture){let wn=b.get(T),bs=b.get(O),_n=b.get(wn.__renderTarget),Ss=b.get(bs.__renderTarget);de.bindFramebuffer(I.READ_FRAMEBUFFER,_n.__webglFramebuffer),de.bindFramebuffer(I.DRAW_FRAMEBUFFER,Ss.__webglFramebuffer);for(let Ir=0;Ir<Ne;Ir++)Cr&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,b.get(T).__webglTexture,W,ft+Ir),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,b.get(O).__webglTexture,be,en+Ir)),I.blitFramebuffer(ke,st,Te,Se,ze,Pt,Te,Se,I.DEPTH_BUFFER_BIT,I.NEAREST);de.bindFramebuffer(I.READ_FRAMEBUFFER,null),de.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(W!==0||T.isRenderTargetTexture||b.has(T)){let wn=b.get(T),bs=b.get(O);de.bindFramebuffer(I.READ_FRAMEBUFFER,Jg),de.bindFramebuffer(I.DRAW_FRAMEBUFFER,$g);for(let _n=0;_n<Ne;_n++)Cr?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,wn.__webglTexture,W,ft+_n):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,wn.__webglTexture,W),kt?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,bs.__webglTexture,be,en+_n):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,bs.__webglTexture,be),W!==0?I.blitFramebuffer(ke,st,Te,Se,ze,Pt,Te,Se,I.COLOR_BUFFER_BIT,I.NEAREST):kt?I.copyTexSubImage3D(Ue,be,ze,Pt,en+_n,ke,st,Te,Se):I.copyTexSubImage2D(Ue,be,ze,Pt,ke,st,Te,Se);de.bindFramebuffer(I.READ_FRAMEBUFFER,null),de.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else kt?T.isDataTexture||T.isData3DTexture?I.texSubImage3D(Ue,be,ze,Pt,en,Te,Se,Ne,Lt,Ln,Zt.data):O.isCompressedArrayTexture?I.compressedTexSubImage3D(Ue,be,ze,Pt,en,Te,Se,Ne,Lt,Zt.data):I.texSubImage3D(Ue,be,ze,Pt,en,Te,Se,Ne,Lt,Ln,Zt):T.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,be,ze,Pt,Te,Se,Lt,Ln,Zt.data):T.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,be,ze,Pt,Zt.width,Zt.height,Lt,Zt.data):I.texSubImage2D(I.TEXTURE_2D,be,ze,Pt,Te,Se,Lt,Ln,Zt);I.pixelStorei(I.UNPACK_ROW_LENGTH,jn),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Mt),I.pixelStorei(I.UNPACK_SKIP_PIXELS,gi),I.pixelStorei(I.UNPACK_SKIP_ROWS,Pi),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ks),be===0&&O.generateMipmaps&&I.generateMipmap(Ue),de.unbindTexture()},this.initRenderTarget=function(T){b.get(T).__webglFramebuffer===void 0&&F.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?F.setTextureCube(T,0):T.isData3DTexture?F.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?F.setTexture2DArray(T,0):F.setTexture2D(T,0),de.unbindTexture()},this.resetState=function(){C=0,N=0,k=null,de.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=gt._getUnpackColorSpace()}}});function Ff(i,e){if(e===uf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===da||e===No){let t=i.getIndex();if(t===null){let a=[],o=i.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===da)for(let a=1;a<=n;a++)s.push(t.getX(0)),s.push(t.getX(a)),s.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(s.push(t.getX(a)),s.push(t.getX(a+1)),s.push(t.getX(a+2))):(s.push(t.getX(a+2)),s.push(t.getX(a+1)),s.push(t.getX(a)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var c0=yn(()=>{qn()});function h0(i){let e=new Map,t=new Map,n=i.clone();return u0(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function u0(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)u0(i.children[n],e.children[n],t)}var f0=yn(()=>{});function pb(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function rn(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}function xb(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Ie({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:bi})),i.DefaultMaterial}function yr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Yi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function _b(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;a.push(f)}if(s){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;o.push(f)}if(r){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],f=c[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function yb(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function vb(i){let e,t=i.extensions&&i.extensions[pt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Bf(t.attributes):e=i.indices+":"+Bf(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Bf(i.targets[n]);return e}function Bf(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function cd(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Mb(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}function Sb(i,e,t){let n=e.attributes,s=new ei;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new P(l[0],l[1],l[2]),new P(c[0],c[1],c[2])),o.normalized){let u=cd(_a[o.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new P,l=new P;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){let x=cd(_a[f.componentType]);l.multiplyScalar(x)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new Vn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function g0(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(let a in n){let o=ld[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return gt.workingColorSpace!==Tn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${gt.workingColorSpace}" not supported.`),Yi(i,e),Sb(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?_b(i,e.targets,t):i})}var xh,pt,zf,Hf,Gf,Vf,Wf,Xf,qf,Yf,Kf,jf,Zf,Jf,$f,Qf,ed,td,_h,nd,x0,Oo,d0,id,sd,rd,ad,yh,mb,od,pi,_a,p0,m0,kf,ld,Hs,gb,Of,bb,hd,_0=yn(()=>{qn();c0();f0();xh=class extends Hi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Vf(t)}),this.register(function(t){return new Wf(t)}),this.register(function(t){return new Qf(t)}),this.register(function(t){return new ed(t)}),this.register(function(t){return new td(t)}),this.register(function(t){return new qf(t)}),this.register(function(t){return new Yf(t)}),this.register(function(t){return new Kf(t)}),this.register(function(t){return new jf(t)}),this.register(function(t){return new Gf(t)}),this.register(function(t){return new Zf(t)}),this.register(function(t){return new Xf(t)}),this.register(function(t){return new $f(t)}),this.register(function(t){return new Jf(t)}),this.register(function(t){return new zf(t)}),this.register(function(t){return new _h(t,pt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new _h(t,pt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new nd(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=fs.extractUrlBase(e);a=fs.resolveURL(c,this.path)}else a=fs.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new la(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===x0){try{a[pt.KHR_BINARY_GLTF]=new id(e)}catch(h){s&&s(h);return}r=JSON.parse(a[pt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new hd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case pt.KHR_MATERIALS_UNLIT:a[h]=new Hf;break;case pt.KHR_DRACO_MESH_COMPRESSION:a[h]=new sd(r,this.dracoLoader);break;case pt.KHR_TEXTURE_TRANSFORM:a[h]=new rd;break;case pt.KHR_MESH_QUANTIZATION:a[h]=new ad;break;default:f.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};pt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},zf=class{constructor(e){this.parser=e,this.name=pt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new Ae(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],Tn);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Gi(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new ii(u),c.distance=h;break;case"spot":c=new wo(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Yi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},Hf=class{constructor(){this.name=pt.KHR_MATERIALS_UNLIT}getMaterialType(){return Kt}extendParams(e,t,n){let s=[];e.color=new Ae(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Tn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,dt))}return Promise.all(s)}},Gf=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Vf=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return rn(this.parser,e,this.name)!==null?dn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ie(r,r)}return Promise.all(s)}},Wf=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return rn(this.parser,e,this.name)!==null?dn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Xf=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return rn(this.parser,e,this.name)!==null?dn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},qf=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_SHEEN}getMaterialType(e){return rn(this.parser,e,this.name)!==null?dn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Ae(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Tn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,dt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},Yf=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return rn(this.parser,e,this.name)!==null?dn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},Kf=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_VOLUME}getMaterialType(e){return rn(this.parser,e,this.name)!==null?dn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ae().setRGB(r[0],r[1],r[2],Tn),Promise.all(s)}},jf=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_IOR}getMaterialType(e){return rn(this.parser,e,this.name)!==null?dn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5),Promise.resolve()}},Zf=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return rn(this.parser,e,this.name)!==null?dn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ae().setRGB(r[0],r[1],r[2],Tn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,dt)),Promise.all(s)}},Jf=class{constructor(e){this.parser=e,this.name=pt.EXT_MATERIALS_BUMP}getMaterialType(e){return rn(this.parser,e,this.name)!==null?dn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},$f=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return rn(this.parser,e,this.name)!==null?dn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},Qf=class{constructor(e){this.parser=e,this.name=pt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},ed=class{constructor(e){this.parser=e,this.name=pt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},td=class{constructor(e){this.parser=e,this.name=pt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},_h=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=s.byteOffset||0,c=s.byteLength||0,u=s.count,h=s.byteStride,f=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,f,s.mode,s.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(d),u,h,f,s.mode,s.filter),d})})}else return null}},nd=class{constructor(e){this.name=pt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==pi.TRIANGLES&&c.mode!==pi.TRIANGLE_STRIP&&c.mode!==pi.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(u=>(l[c]=u,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],f=c[0].count,d=[];for(let p of h){let x=new Qe,g=new P,m=new $n,_=new P(1,1,1),M=new os(p.geometry,p.material,f);for(let y=0;y<f;y++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,y),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,y),l.SCALE&&_.fromBufferAttribute(l.SCALE,y),M.setMatrixAt(y,x.compose(g,m,_));for(let y in l)if(y==="_COLOR_0"){let E=l[y];M.instanceColor=new Ls(E.array,E.itemSize,E.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&p.geometry.setAttribute(y,l[y]);Gt.prototype.copy.call(M,p),this.parser.assignFinalMaterial(M),d.push(M)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},x0="glTF",Oo=12,d0={JSON:1313821514,BIN:5130562},id=class{constructor(e){this.name=pt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Oo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==x0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Oo,r=new DataView(e,Oo),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===d0.JSON){let c=new Uint8Array(e,Oo+a,o);this.content=n.decode(c)}else if(l===d0.BIN){let c=Oo+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},sd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=pt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let u in a){let h=ld[u]||u.toLowerCase();o[h]=a[u]}for(let u in e.attributes){let h=ld[u]||u.toLowerCase();if(a[u]!==void 0){let f=n.accessors[e.attributes[u]],d=_a[f.componentType];c[h]=d.name,l[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){s.decodeDracoFile(u,function(d){for(let p in d.attributes){let x=d.attributes[p],g=l[p];g!==void 0&&(x.normalized=g)}h(d)},o,c,Tn,f)})})}},rd=class{constructor(){this.name=pt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},ad=class{constructor(){this.name=pt.KHR_MESH_QUANTIZATION}},yh=class extends ki{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,u=s-t,h=(n-t)/u,f=h*h,d=f*h,p=e*c,x=p-c,g=-2*d+3*f,m=d-f,_=1-g,M=m-f+h;for(let y=0;y!==o;y++){let E=a[x+y+o],S=a[x+y+l]*u,A=a[p+y+o],v=a[p+y]*u;r[y]=_*E+M*S+g*A+m*v}return r}},mb=new $n,od=class extends yh{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return mb.fromArray(r).normalize().toArray(r),r}},pi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},_a={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},p0={9728:tn,9729:nn,9984:bc,9985:ha,9986:dr,9987:wi},m0={33071:hi,33648:qr,10497:En},kf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ld={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Hs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},gb={CUBICSPLINE:void 0,LINEAR:sr,STEP:ir},Of={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};bb=new Qe,hd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new pb,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?this.textureLoader=new Un(this.options.manager):this.textureLoader=new Eo(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new la(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return yr(r,o,s),Yi(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,u]of a.children.entries())r(u,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[pt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(fs.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=kf[s.type],o=_a[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new $t(c,a,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=kf[s.type],c=_a[s.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,x,g;if(d&&d!==h){let m=Math.floor(f/d),_="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,M=t.cache.get(_);M||(x=new c(o,m*d,s.count*d/u),M=new $r(x,d/u),t.cache.add(_,M)),g=new Qr(M,l,f%d/u,p)}else o===null?x=new c(s.count*l):x=new c(o,f,s.count*l),g=new $t(x,l,p);if(s.sparse!==void 0){let m=kf.SCALAR,_=_a[s.sparse.indices.componentType],M=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,E=new _(a[1],M,s.sparse.count*m),S=new c(a[2],y,s.sparse.count*l);o!==null&&(g=new $t(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let A=0,v=E.length;A<v;A++){let w=E[A];if(g.setX(w,S[A*l]),l>=2&&g.setY(w,S[A*l+1]),l>=3&&g.setZ(w,S[A*l+2]),l>=4&&g.setW(w,S[A*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let f=(r.samplers||{})[a.sampler]||{};return u.magFilter=p0[f.magFilter]||nn,u.minFilter=p0[f.minFilter]||wi,u.wrapS=m0[f.wrapS]||En,u.wrapT=m0[f.wrapT]||En,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==tn&&u.minFilter!==nn,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let a=s.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(h){c=!0;let f=new Blob([h],{type:a.mimeType});return l=o.createObjectURL(f),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(l).then(function(h){return new Promise(function(f,d){let p=f;t.isImageBitmapLoader===!0&&(p=function(x){let g=new fn(x);g.needsUpdate=!0,f(g)}),t.load(fs.resolveURL(h,r.path),p,void 0,d)})}).then(function(h){return c===!0&&o.revokeObjectURL(l),Yi(h,a),h.userData.mimeType=a.mimeType||Mb(a.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[pt.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[pt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[pt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new ia,zn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Ds,zn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Ie}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},c=[];if(l[pt.KHR_MATERIALS_UNLIT]){let h=s[pt.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),c.push(h.extendParams(o,r,t))}else{let h=r.pbrMetallicRoughness||{};if(o.color=new Ae(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],Tn),o.opacity=f[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",h.baseColorTexture,dt)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=ln);let u=r.alphaMode||Of.OPAQUE;if(u===Of.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===Of.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Kt&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new ie(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;o.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&a!==Kt&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Kt){let h=r.emissiveFactor;o.emissive=new Ae().setRGB(h[0],h[1],h[2],Tn)}return r.emissiveTexture!==void 0&&a!==Kt&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,dt)),Promise.all(c).then(function(){let h=new a(o);return r.name&&(h.name=r.name),Yi(h,r),t.associations.set(h,{materials:e}),r.extensions&&yr(s,h,r),h})}createUniqueName(e){let t=Ot.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[pt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return g0(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],u=vb(c),h=s[u];if(h)a.push(h.promise);else{let f;c.extensions&&c.extensions[pt.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=g0(new Et,c,t),s[u]={primitive:c,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let u=a[l].material===void 0?xb(this.cache):this.getDependency("material",a[l].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let d=0,p=u.length;d<p;d++){let x=u[d],g=a[d],m,_=c[d];if(g.mode===pi.TRIANGLES||g.mode===pi.TRIANGLE_STRIP||g.mode===pi.TRIANGLE_FAN||g.mode===void 0)m=r.isSkinnedMesh===!0?new to(x,_):new _e(x,_),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),g.mode===pi.TRIANGLE_STRIP?m.geometry=Ff(m.geometry,No):g.mode===pi.TRIANGLE_FAN&&(m.geometry=Ff(m.geometry,da));else if(g.mode===pi.LINES)m=new lr(x,_);else if(g.mode===pi.LINE_STRIP)m=new or(x,_);else if(g.mode===pi.LINE_LOOP)m=new io(x,_);else if(g.mode===pi.POINTS)m=new so(x,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&yb(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),Yi(m,r),g.extensions&&yr(s,m,g),t.assignFinalMaterial(m),h.push(m)}for(let d=0,p=h.length;d<p;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return r.extensions&&yr(s,h[0],r),h[0];let f=new Ge;r.extensions&&yr(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,p=h.length;d<p;d++)f.add(h[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Jt(pf.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new ks(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Yi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],l=[];for(let c=0,u=a.length;c<u;c++){let h=a[c];if(h){o.push(h);let f=new Qe;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new no(o,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],u=[];for(let h=0,f=s.channels.length;h<f;h++){let d=s.channels[h],p=s.samplers[d.sampler],x=d.target,g=x.node,m=s.parameters!==void 0?s.parameters[p.input]:p.input,_=s.parameters!==void 0?s.parameters[p.output]:p.output;x.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",_)),c.push(p),u.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let f=h[0],d=h[1],p=h[2],x=h[3],g=h[4],m=[];for(let M=0,y=f.length;M<y;M++){let E=f[M],S=d[M],A=p[M],v=x[M],w=g[M];if(E===void 0)continue;E.updateMatrix&&E.updateMatrix();let L=n._createAnimationTracks(E,S,A,v,w);if(L)for(let C=0;C<L.length;C++)m.push(L[C])}let _=new Mo(r,void 0,m);return Yi(_,s),_})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,u=o.length;c<u;c++)a.push(n.getDependency("node",o[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let u=c[0],h=c[1],f=c[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,bb)});for(let d=0,p=h.length;d<p;d++)u.add(h[d]);if(u.userData.pivot!==void 0&&h.length>0){let d=u.userData.pivot,p=h[0];u.pivot=new P().fromArray(d),u.position.x-=d[0],u.position.y-=d[1],u.position.z-=d[2],p.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let u;if(r.isBone===!0?u=new ea:c.length>1?u=new Ge:c.length===1?u=c[0]:u=new Gt,u!==c[0])for(let h=0,f=c.length;h<f;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=a),Yi(u,r),r.extensions&&yr(n,u,r),r.matrix!==void 0){let h=new Qe;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Ge;n.name&&(r.name=s.createUniqueName(n.name)),Yi(r,n),n.extensions&&yr(t,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let u=0,h=l.length;u<h;u++){let f=l[u];f.parent!==null?r.add(h0(f)):r.add(f)}let c=u=>{let h=new Map;for(let[f,d]of s.associations)(f instanceof zn||f instanceof fn)&&h.set(f,d);return u.traverse(f=>{let d=s.associations.get(f);d!=null&&h.set(f,d)}),h};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,l=[];Hs[r.path]===Hs.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(o);let c;switch(Hs[r.path]){case Hs.weights:c=Oi;break;case Hs.rotation:c=Bi;break;case Hs.translation:case Hs.scale:c=zi;break;default:n.itemSize===1?c=Oi:c=zi;break}let u=s.interpolation!==void 0?gb[s.interpolation]:sr,h=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){let p=new c(l[f]+"."+Hs[r.path],t.array,h,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(p),a.push(p)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=cd(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Bi?od:yh;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}});function mi(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Bo.copy(e),Bo[n]=0,Bo.normalize();let c=.5*a/(a+o),u=1-Bo.angleTo(i)/l;return Math.sign(Bo[t])===1?u*c:o/(a+o)+c+c*(1-u)}var Bo,Ti,ud=yn(()=>{qn();Bo=new P;Ti=class i extends xt{constructor(e=1,t=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new P,c=new P,u=new P(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,p=h.length/6,x=new P,g=.5/a;for(let m=0,_=0;m<h.length;m+=3,_+=2)switch(l.fromArray(h,m),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),h[m+0]=u.x*Math.sign(l.x)+c.x*r,h[m+1]=u.y*Math.sign(l.y)+c.y*r,h[m+2]=u.z*Math.sign(l.z)+c.z*r,f[m+0]=c.x,f[m+1]=c.y,f[m+2]=c.z,Math.floor(m/p)){case 0:x.set(1,0,0),d[_+0]=mi(x,c,"z","y",r,n),d[_+1]=1-mi(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),d[_+0]=1-mi(x,c,"z","y",r,n),d[_+1]=1-mi(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),d[_+0]=1-mi(x,c,"x","z",r,e),d[_+1]=mi(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),d[_+0]=1-mi(x,c,"x","z",r,e),d[_+1]=1-mi(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),d[_+0]=1-mi(x,c,"x","y",r,e),d[_+1]=1-mi(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),d[_+0]=mi(x,c,"x","y",r,e),d[_+1]=1-mi(x,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}}});async function A0(i=()=>{}){let e=new xh,t=0;return await Promise.all(y0.map(async n=>{try{let s=await e.loadAsync("assets/"+n+".glb?v="+wb);for(let r of s.scene.children)r.traverse(a=>{a.isMesh&&(a.castShadow=!0,a.receiveShadow=!0,a.material?.map&&(a.material.map.anisotropy=4),a.material?.normalMap&&(a.material.normalMap.anisotropy=4))}),zo.set(r.name,r)}catch(s){dd.push(n),console.error("GLB unavailable:",n,s)}finally{i(++t,y0.length)}})),{loaded:[...zo.keys()],errors:[...dd]}}function bh(){return{loaded:[...zo.keys()],errors:[...dd]}}function R0(i,e,t=!1){let n=i.uuid+":"+e;if(!t&&fd.has(n))return fd.get(n);let s=i.clone();return s.color.setHex(e),t||fd.set(n,s),s}function Dt(i,e=null,t=0,n=0,s=0,r=1,a=0,o={}){let l=zo.get(i);if(!l)return null;let c=l.clone(!0);return c.name=i,c.userData.assetName=i,c.position.set(t,n,s),c.scale.setScalar(r),c.rotation.y=a,c.traverse(u=>{if(u.isMesh){let h=f=>{let d=Object.entries(o).find(([p])=>f.name.startsWith(p));return d?R0(f,d[1]):f};u.material=Array.isArray(u.material)?u.material.map(h):h(u.material),u.castShadow=!0,u.receiveShadow=!0}}),e&&e.add(c),c}function C0(i){let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d"),n=new Ae(i);t.fillStyle="#"+n.getHexString(),t.fillRect(0,0,128,128);for(let r=0;r<2600;r++){let a=Math.random()*40-20;t.fillStyle="rgba("+(a>0?255:0)+","+(a>0?255:0)+","+(a>0?255:0)+","+Math.abs(a)/260+")",t.fillRect(Math.random()*128,Math.random()*128,2,1)}for(let r=0;r<128;r+=4)t.fillStyle="rgba(0,0,0,.05)",t.fillRect(0,r,128,1);let s=new An(e);return s.wrapS=s.wrapT=En,s.repeat.set(2,2),s.colorSpace=dt,s}function Ab(i=Mh[I0++%Mh.length]){let e=new Ge,t=new Ie({color:16777215,map:C0(i),roughness:.88}),n=new Ie({color:new Ae(i).multiplyScalar(.55),roughness:.7}),s=new Ie({color:12170150,metalness:.8,roughness:.35}),r=(c,u,h,f,d,p=1,x=1,g=1)=>{let m=new _e(c,u);return m.position.set(h,f,d),m.scale.set(p,x,g),m.castShadow=!0,m.userData.noCollider=!0,e.add(m),m};r(Eb,t,0,.31,-.205),r(Tb,t,0,.21,-.29);let a=new xt(1,1,1);r(a,s,0,.3,-.317,.22,.008,.006),r(a,s,0,.52,-.205,.26,.01,.155),r(a,n,0,.1,-.205,.31,.03,.16);let o=r(new di(.04,.009,6,14,Math.PI),n,0,.525,-.19);o.rotation.y=Math.PI/2,r(new sn(.04,.04,.12,12),n,.16,.2,-.2);for(let c of[-1,1]){let u=new Fi([new P(c*.09,.5,-.15),new P(c*.12,.55,-.04),new P(c*.13,.52,.06),new P(c*.125,.36,.115),new P(c*.11,.16,.1)]);r(new Fs(u,16,.017,6,!1),n,0,0,0,1,1,1).scale.set(1,1,1)}vh||=(()=>{let c=new Un().load("assets/naaw/logo-patch.jpg");return c.colorSpace=dt,c})();let l=r(new Wt(.11,.062),new Ie({map:vh,roughness:.8}),0,.21,-.3155);return l.rotation.y=Math.PI,e}function Cb(i,e){let t=new Ge,n=new Ie({color:16777215,map:C0(e),roughness:.85}),s=new Ie({color:new Ae(e).multiplyScalar(.5),roughness:.65}),r=new Ie({color:13222576,metalness:.8,roughness:.3}),a=(l,c,u,h,f)=>{let d=new _e(l,c);return d.position.set(u,h,f),d.castShadow=!0,d.userData.noCollider=!0,t.add(d),d},o=(l,c=.012)=>a(new Fs(new Fi(l.map(u=>new P(...u))),24,c,6,!1),s,0,0,0);if(i==="sling")a(new Ti(.24,.15,.07,3,.03),n,-.13,.28,.13),a(new xt(.2,.006,.004),r,-.13,.33,.166),o([[-.24,.26,.12],[-.18,.42,.13],[0,.54,.12],[.13,.58,.02],[.12,.55,-.1],[-.02,.4,-.14],[-.2,.26,-.02]],.014);else if(i==="tote"){a(new Ti(.34,.36,.11,3,.03),n,.27,.06,0);for(let l of[-.035,.035])o([[.27,.23,l],[.24,.42,l],[.21,.55,l*.6],[.18,.57,0]],.011);a(new Wt(.12,.068),new Ie({map:vh,roughness:.8}),.441,.08,0).rotation.y=Math.PI/2}else a(new Ti(.32,.25,.1,3,.03),n,.24,.1,0),a(new Ti(.33,.16,.025,3,.012),s,.24,.16,.06).rotation.x=-.05,a(new xt(.04,.05,.006),r,.24,.1,.075),o([[.11,.18,0],[.06,.4,.06],[0,.58,.04],[-.12,.56,-.02],[-.16,.4,-.12],[-.05,.22,-.1],[.11,.18,-.02]],.013);return t}function Ib(i=v0[Rb++%v0.length],e){return vh||=(()=>{let t=new Un().load("assets/naaw/logo-patch.jpg");return t.colorSpace=dt,t})(),i==="backpack"?Ab(e):Cb(i,e??Mh[I0++%Mh.length])}function Pb(i){let e=new Ge;for(let n of[-1,1]){let s=new _e(new di(.019,.0035,6,16),M0);s.position.set(n*.039,.009,.094),e.add(s)}let t=new _e(new xt(.03,.004,.004),M0);t.position.set(0,.012,.096),e.add(t),i.add(e)}function Lb(i,e){let t=new Ie({color:e,roughness:.8}),n=new _e(new Hn(.1,18,10,0,Math.PI*2,0,Math.PI/2),t);n.position.set(0,.075,-.01),n.scale.set(1,.75,1.05),i.add(n);let s=new _e(new sn(.075,.075,.01,18,1,!1,-Math.PI/2,Math.PI),t);s.position.set(0,.078,.07),s.scale.set(1,1,.9),i.add(s)}function pd(i,e,t){let n=document.createElement("canvas");n.width=n.height=i;let s=n.getContext("2d");e(s,i);let r=new An(n);return r.wrapS=r.wrapT=En,r.repeat.set(t,t),r}function Fb(){return Db||=pd(128,(i,e)=>{i.fillStyle="#bdbdbd",i.fillRect(0,0,e,e);for(let t=0;t<5e3;t++){let n=170+Math.random()*60|0;i.fillStyle="rgba("+n+","+n+","+n+",.35)",i.fillRect(Math.random()*e,Math.random()*e,1.5,1.5)}},6)}function b0(){return Nb||=pd(128,(i,e)=>{i.fillStyle="#d8d8d8",i.fillRect(0,0,e,e);for(let t=0;t<e;t+=2)i.fillStyle="rgba(0,0,0,"+(t%4?.06:.12)+")",i.fillRect(0,t,e,1);for(let t=0;t<e;t+=2)i.fillStyle="rgba(255,255,255,.07)",i.fillRect(t,0,1,e);for(let t=0;t<900;t++)i.fillStyle="rgba(0,0,0,.05)",i.fillRect(Math.random()*e,Math.random()*e,3,1)},10)}function S0(){return Ub||=pd(128,(i,e)=>{i.fillStyle="#cfcfcf",i.fillRect(0,0,e,e);for(let t=-e;t<e*2;t+=3)i.strokeStyle="rgba(0,0,0,.13)",i.beginPath(),i.moveTo(t,0),i.lineTo(t+e,e),i.stroke();for(let t=0;t<1500;t++){let n=Math.random()<.5?255:0;i.fillStyle="rgba("+n+","+n+","+n+",.08)",i.fillRect(Math.random()*e,Math.random()*e,2,1)}},12)}function w0(i){let e=i.name||"";if(/skin/i.test(e)){let t=new dn({color:i.color,roughness:.58,sheen:.35,sheenRoughness:.6,sheenColor:new Ae(16762024),bumpMap:Fb(),bumpScale:.002});return t.name=e,t}if(/clothing|shirt|sleeve|cloth/i.test(e)){let t=new Ie({color:i.color,roughness:.93,map:b0(),bumpMap:b0(),bumpScale:.004});return t.name=e,t}if(/trouser|denim|pants/i.test(e)){let t=new Ie({color:i.color,roughness:.9,map:S0(),bumpMap:S0(),bumpScale:.004});return t.name=e,t}if(/hair|beard/i.test(e)){let t=new dn({color:i.color,roughness:.45,sheen:.6,sheenColor:new Ae(7035466)});return t.name=e,t}return i}function P0(i,e,t,n){let s=Dt("Civilian",i,0,0,0,1,0,{"Clothing tint":e.shirt||4678507,"Trouser tint":e.pants||4015944,"Skin tint":e.skin||11827025});if(!s)return null;let r=h=>s.getObjectByName(h),a=r("Hip"),o=r("Head");if(!a||!o)return s.removeFromParent(),null;let l=[0,1].map(h=>({shoulder:r("Shoulder"+h),elbow:r("Elbow"+h)})),c=[0,1].map(h=>({thigh:r("Thigh"+h),knee:r("Knee"+h)}));if(l.some(h=>!h.shoulder||!h.elbow)||c.some(h=>!h.thigh||!h.knee))return s.removeFromParent(),null;for(let[h,f]of[["LongHair",e.hairLong],["Beard",e.beard],["Bag",e.bag]]){let d=r(h);d&&(d.visible=!!f)}{let h=r("Bag"),f=e.bag||ya()<.55;h&&(h.visible=f,h.children.forEach(p=>p.visible=!1),f&&h.add(Ib(e.bagStyle,e.bagColor)));let d=[1446671,2038292,2957848,3877404,7170662,1709072][Math.floor(ya()*6)];s.traverse(p=>{p.isMesh&&(Array.isArray(p.material)?p.material:[p.material]).forEach((g,m)=>{if(/hair/i.test(g.name||"")&&!g.userData.varied){let _=g.clone();_.color.setHex(d),_.userData.varied=!0,Array.isArray(p.material)?p.material[m]=_:p.material=_}})}),s.traverse(p=>{p.isMesh&&!p.userData.naaw&&(Array.isArray(p.material)?p.material=p.material.map(w0):p.material=w0(p.material))}),ya()<.22&&Pb(o),!e.hairLong&&ya()<.16&&Lb(o,[9184292,2042426,15262420,4016687][Math.floor(ya()*4)]),e.build??=.93+ya()*.18}let u=null;return s.traverse(h=>{if(h.isMesh){let f=d=>d.name.startsWith("Shoe tint")?(u||=R0(d,e.shoe??T0[kb++%T0.length],!0),u):d;h.material=Array.isArray(h.material)?h.material.map(f):f(h.material)}}),s.scale.set(n*(e.build||1),n,n),{g:s,hip:a,head:o,arms:l,legs:c,shoeMat:u||new Ie({color:3290162}),eyes:[r("EyeL"),r("EyeR")].filter(Boolean),mouth:r("Mouth"),phase:t,walk:0,opts:e,blender:!0}}function Ho(i,e,t){let n=Dt(i,e,0,0,0,1,0,{CarPaintTint:t});if(!n)return null;let s=[];return n.traverse(r=>{!r.isMesh&&r.name.startsWith("Wheel_")&&s.push(r)}),n.userData.wheels=s,n}function Sh(i,e){for(let t of i.userData.wheels||[])t.rotation.x+=e/.33}var wb,y0,zo,fd,dd,vr,Eb,Tb,vh,Mh,I0,v0,Rb,M0,Db,Nb,Ub,E0,ya,T0,kb,va=yn(()=>{qn();_0();ud();wb="blender-20261222-v2",y0=["architecture","storefronts","road-cars","road-transit","rail","people-wildlife","street-props","sneaker","interior-props"],zo=new Map,fd=new Map,dd=[];vr=i=>zo.has(i);Eb=new Ti(.3,.42,.15,4,.06),Tb=new Ti(.24,.18,.05,3,.03),vh=null;Mh=[2042426,4016687,5906207,2829099,7034947,9184292],I0=0;v0=["backpack","sling","tote","messenger","backpack","tote"],Rb=0;M0=new Ie({color:1710618,roughness:.4,metalness:.3});E0=7,ya=()=>(E0=Math.imul(E0,1664525)+1013904223>>>0)/4294967296,T0=[1976387,11024947,9788220,4928624,4868646,4732205,3227730,9402982,14273974,12619122],kb=0});function Bb(i){if(!i.geometry||(i.geometry.boundingBox||i.geometry.computeBoundingBox(),!i.geometry.boundingBox))return null;let e=i.geometry.boundingBox.clone().applyMatrix4(i.matrixWorld);return[e.min.x,e.min.y,e.min.z,e.max.x,e.max.y,e.max.z]}function D0(i){return i&&i.every(Number.isFinite)&&i[4]>.31&&i[4]-i[1]>.025&&i[3]-i[0]>.012&&i[5]-i[2]>.012}function N0(i){let e=new Set([i.player.g,i.rail.g,...i.npcs.map(n=>n.g),...i.traffic.map(n=>n.g),...i.vehicles.map(n=>n.g),...i.birds.map(n=>n.g)]);function t(n){let s=new md,r=new Set;n.updateWorldMatrix(!0,!0);function a(o){if(!(e.has(o)||o.userData.noCollider)){if(o.isMesh&&!o.material?.isMeshBasicMaterial&&!o.material?.transparent&&o.geometry){let l=o,c=null;for(let u=0;u<5&&l&&!(/RainTree|OrganicTree|StreetLamp|CastLamp/.test(l.name||"")&&(c=l,/RainTree|StreetLamp/.test(l.name)));u++,l=l.parent);if(c){let u=new P;c.getWorldPosition(u);let h=/Lamp/.test(c.name)?.16:.24,f=u.x.toFixed(2)+","+u.z.toFixed(2);r.has(f)||(r.add(f),s.add([u.x-h,0,u.z-h,u.x+h,2.4,u.z+h]))}else{let u=Bb(o);D0(u)&&s.add(u)}}for(let l of o.children)a(l)}}return a(n),s}return i.collision={exterior:t(i.city),rooms:new Map(i.stores.map(n=>[n.id,t(n.room.group)]))},i.collision}function Mr(i,e=i.indoor?.id||null){return e?i.collision.rooms.get(e):i.collision.exterior}function Hb(i,e,t,n=.2){let s=0,r=1,a=[i.x,i.y,i.z],o=[e.x,e.y,e.z];for(let l=0;l<3;l++){let c=t[l]-n,u=t[l+3]+n,h=o[l]-a[l];if(Math.abs(h)<ms){if(a[l]<c||a[l]>u)return null;continue}let f=(c-a[l])/h,d=(u-a[l])/h;if(f>d&&([f,d]=[d,f]),s=Math.max(s,f),r=Math.min(r,d),s>r)return null}return s>=0&&s<=1?s:null}function Gb(i){let e=i.g.position,t=i.g.scale,n=i.g.rotation.y,s=(i.len>=6?1.08:i.len<3?.69:.96)*t.x,r=(i.len||3.85)*.5*t.z,a=Math.abs(Math.cos(n))*s+Math.abs(Math.sin(n))*r,o=Math.abs(Math.sin(n))*s+Math.abs(Math.cos(n))*r;return[e.x-a,e.y,e.z-o,e.x+a,e.y+(i.len>=6?2.95:1.8)*t.y,e.z+o]}function Eh(i,e=null){return i.indoor?[]:[...i.traffic,...i.vehicles].filter(t=>t!==e).map(Gb)}function wh(i,e,t,n=[],s=.24){let r=t.clone().sub(e),a=r.length();if(a<ms)return{position:e.clone(),distance:0,blocked:!1};let o=1;for(let c of[...Vb(i,e,t,s),...n]){let u=Hb(e,t,c,s);u!==null&&(o=Math.min(o,u))}let l=Math.max(0,Math.min(a,o*a-(o<1?.045:0)));return{position:e.clone().addScaledVector(r,l/a),distance:l,blocked:o<1}}function Ma(i,e,t=.2,n=[]){return![...i.query(e.x-t,e.z-t,e.x+t,e.z+t),...n].some(s=>zb(e,s,t))}function ba(i,e,t,n,s=.3,r=!0){if(!e(i,t,n))return!1;let a=Mr(i);if(!a)return!0;let o={x:t,y:0,z:n};return![...a.query(t-s,n-s,t+s,n+s),...r?Eh(i):[]].some(c=>c[1]<1.25&&c[4]>.4&&t>c[0]-s&&t<c[3]+s&&n>c[2]-s&&n<c[5]+s)}function gd(i,e,t,n=.3,s=!0,r=[]){let a=Mr(i),o=0,l=[...a?a.query(e-n,t-n,e+n,t+n):[],...s?Eh(i):[]];for(let c of l){if(!(c[1]<1.25&&c[4]>.4))continue;let u=Math.min(e-(c[0]-n),c[3]+n-e),h=Math.min(t-(c[2]-n),c[5]+n-t);u>0&&h>0&&(o+=Math.min(u,h))}for(let c of r){let u=Math.hypot(e-c.x,t-c.z),h=n+(c.r||.28);u<h&&(o+=h-u)}return o}function Th(i,e,t,n){let s=Mr(i),r=(a,o)=>ba(i,e,a,o,.36,!1)&&Ma(s,new P(a,i.indoor?1.58:1.82,o),.245);if(r(t,n))return{x:t,z:n};for(let a=.2;a<=7;a+=.2){let o=Math.max(12,Math.ceil(2*Math.PI*a/.27));for(let l=0;l<o;l++){let c=l*2*Math.PI/o,u=t+Wb(c)*a,h=n+Xb(c)*a;if(r(u,h))return{x:u,z:h}}}return null}function U0(i,e,t,n,s){if(i.indoor||!s(i,t,n))return!1;let r=Mr(i),a=e.heading,o=Math.sin(a),l=Math.cos(a),c=e.g.scale,u=.9*c.x,h=1.82*c.z,f=[...r.query(t-3,n-3,t+3,n+3),...Eh(i,e)];for(let d of[-u,0,u])for(let p of[-h,0,h]){let x=t+l*d+o*p,g=n-o*d+l*p;if(!s(i,x,g)||f.some(m=>m[1]<1.5&&m[4]>.3&&x>m[0]-.08&&x<m[3]+.08&&g>m[2]-.08&&g<m[5]+.08))return!1}return!0}function xd(i,e,t,n,s,r,a,o,l=!1){let c=i.player.g.position,u=Mr(i),h=s==="first"&&!r,f=new P(c.x,c.y+(r?1.85:1.58),c.z),d=Eh(i,r);if(!Ma(u,f,.23,d)){let A=f.clone();e:for(let v of[.23,.42,.65,.9,1.2,1.55])for(let w=0;w<12;w++){let L=w*Math.PI/6,C=A.clone().add(new P(Math.sin(L)*v,Math.min(.3,v*.2),Math.cos(L)*v));if(Ma(u,C,.25,d)){f.copy(C);break e}}}let p=r?7:h?0:i.indoor?3.65:4.7,x=r?1.9:i.indoor?.78:1.12+n*1.55,g=new P(f.x-Math.sin(t)*p,f.y+(h?0:x),f.z-Math.cos(t)*p),m=wh(u,f,g,d,.23);if(!h&&!r&&m.distance<1.6)for(let[A,v]of[[1.2,0],[2.2,0],[1.4,.55],[1.4,-.55],[2.6,.9],[2.6,-.9],[3.2,0]]){let w=t+v,L=new P(f.x-Math.sin(w)*p*.82,f.y+x+A,f.z-Math.cos(w)*p*.82),C=wh(u,f,L,d,.23);if(C.distance>m.distance+.25&&(m=C,g.copy(L)),m.distance>2.4)break}let _=l?m.distance:Math.min(m.distance,o.distance+(m.distance-o.distance)*Math.min(1,a*7)),M=g.clone().sub(f),y=M.length();e.position.copy(y>ms?f.clone().addScaledVector(M,_/y):f);let E=h||_<.42;i.player.g.visible=!E&&!r,E&&!r&&e.position.copy(f);let S=new P(f.x+Math.sin(t)*(E?7:2.9),f.y+(E?-n*3.5:-.24-n*.42),f.z+Math.cos(t)*(E?7:2.9));return e.lookAt(S),o.distance=_,o.blocked=m.blocked,o.clear=Ma(u,e.position,.19,d),o}var Ob,ms,Gs,L0,md,zb,Vb,Wb,Xb,_d=yn(()=>{qn();Ob=5,ms=1e-5,Gs=i=>Math.floor(i/Ob),L0=(i,e)=>i+","+e;md=class{constructor(){this.boxes=[],this.cells=new Map}add(e){if(!D0(e))return;let t=this.boxes.length;this.boxes.push(e);for(let n=Gs(e[0]);n<=Gs(e[3]);n++)for(let s=Gs(e[2]);s<=Gs(e[5]);s++){let r=L0(n,s),a=this.cells.get(r);a||this.cells.set(r,a=[]),a.push(t)}}query(e,t,n,s){let r=new Set;for(let a=Gs(e);a<=Gs(n);a++)for(let o=Gs(t);o<=Gs(s);o++)for(let l of this.cells.get(L0(a,o))||[])r.add(l);return[...r].map(a=>this.boxes[a])}};zb=(i,e,t=0)=>i.x>e[0]-t+ms&&i.x<e[3]+t-ms&&i.y>e[1]-t+ms&&i.y<e[4]+t-ms&&i.z>e[2]-t+ms&&i.z<e[5]+t-ms;Vb=(i,e,t,n)=>i.query(Math.min(e.x,t.x)-n,Math.min(e.z,t.z)-n,Math.max(e.x,t.x)+n,Math.max(e.z,t.z)+n);Wb=Math.cos,Xb=Math.sin});function Sa(i){return new yo({color:0,emissive:16777215,emissiveIntensity:i})}var Ah,F0=yn(()=>{qn();Ah=class extends as{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new xt;e.deleteAttribute("uv");let t=new Ie({side:Rn}),n=new Ie,s=new ii(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new _e(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new os(e,n,6),o=new Gt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new _e(e,Sa(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new _e(e,Sa(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new _e(e,Sa(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let h=new _e(e,Sa(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);let f=new _e(e,Sa(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let d=new _e(e,Sa(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}}});var yd,k0=yn(()=>{yd={"naaw-chikenkadi-purple":{a:2.123,t:[.265,.407,.46,.478,.496,.496,.513,.522,.54,.549,.566,.602,.619,.637,.681,.699,.717,.761,.77,.805,.823,.885,.92,.92,.947,.982,.973,.885,.805,.761,.735,.726,.726,.743,.814,.903,.912,.876,.929,.938,.221],b:[.221,.168,.15,.133,.106,.106,.097,.035,.044,.062,.062,.062,.053,.053,.053,.053,.053,.053,.044,.044,.053,.053,.053,.053,.053,.053,.053,.053,.053,.053,.053,.053,.053,.053,.053,.053,.053,.018,.062,.08,.133]},"naaw-kantha-blue":{a:2.37,t:[.229,.373,.415,.441,.458,.466,.483,.492,.517,.534,.551,.576,.619,.653,.686,.72,.737,.771,.805,.822,.881,.907,.949,.966,1,1,.966,.907,.847,.805,.771,.746,.737,.754,.814,.864,.898,.898,.839,.653,.254],b:[.178,.093,.068,.068,.059,.051,.076,.11,.034,.102,.102,.068,.093,.076,.059,.059,.059,.059,.076,.076,.076,.076,.076,.076,.051,.051,.051,.076,.076,.034,.042,.051,.034,.034,.034,.025,.034,.017,0,0,.144]},"naaw-kantha-chocolate-brown":{a:1.984,t:[.22,.407,.455,.472,.488,.504,.512,.528,.545,.569,.593,.61,.65,.675,.691,.724,.748,.78,.797,.829,.854,.894,.911,.943,.967,1,.951,.878,.724,.691,.675,.675,.675,.707,.797,.829,.854,.837,.724,.553,.179],b:[.22,.187,.163,.138,.13,.041,.065,.073,.098,.089,.089,.081,.081,.081,.073,.073,.073,.081,.081,.081,.081,.081,.081,.081,.081,.081,.081,.081,.081,.081,.081,.081,.081,.081,.057,.033,.081,.089,.089,.114,.171]},"naaw-kantha-olive-green":{a:2.257,t:[.232,.384,.438,.455,.482,.491,.5,.509,.527,.536,.571,.589,.607,.643,.679,.714,.732,.777,.795,.83,.857,.866,.938,.929,.964,.991,.938,.848,.768,.732,.696,.679,.688,.714,.804,.875,.893,.893,.857,.625,.161],b:[.214,.071,.08,.08,.062,.045,.027,.018,.018,.009,.009,0,0,0,0,0,0,0,0,0,0,.009,.009,.009,.009,0,0,0,0,0,0,0,0,0,0,0,.009,.018,.027,.054,.107]},"naaw-kantha-tan":{a:1.983,t:[.235,.435,.452,.461,.487,.496,.504,.522,.53,.565,.591,.617,.652,.67,.696,.73,.765,.783,.835,.843,.878,.896,.939,.974,1,.974,.93,.843,.704,.687,.67,.661,.678,.739,.826,.835,.852,.835,.713,.522,.148],b:[.191,.122,.104,.026,.052,.052,.07,.07,.061,.061,.061,.052,.052,.052,.052,.052,.052,.052,.061,.061,.061,.061,.061,.061,.061,.061,.061,.061,.061,.052,.052,.052,.052,.052,.052,.052,.017,.061,.061,.078,.113]},"naaw-neelkanth":{a:2.052,t:[.256,.383,.414,.429,.429,.444,.459,.474,.489,.511,.526,.549,.571,.617,.654,.677,.82,.835,.992,.895,.857,.857,.887,.895,.895,.91,.925,.917,.729,.707,.692,.692,.714,.812,.85,.857,.872,.857,.774,.586,.188],b:[.18,.068,.09,.09,.008,.03,.06,.06,.053,.053,.045,.045,.045,.045,.045,.053,.045,.053,.053,.053,.053,.053,.053,.053,.053,.053,.053,.06,.06,.06,.06,.06,.06,.06,.068,.068,.068,.045,.03,.105,.135]},"naaw-rooh":{a:2.062,t:[.268,.362,.417,.433,.449,.449,.457,.472,.488,.496,.52,.543,.575,.606,.638,.661,.693,.717,.748,.787,.811,.85,.89,.913,.945,.992,.961,.921,.85,.724,.693,.661,.669,.693,.74,.811,.835,.843,.811,.63,.197],b:[.181,.039,.047,.047,.055,.055,.047,.039,.031,.024,.008,.008,.008,0,0,0,0,0,0,0,0,0,.008,.008,.008,.008,.008,.016,.016,.016,.024,.024,.024,.024,.024,.031,.031,.039,.047,.039,.134]},"naaw-zari-denim":{a:2.142,t:[.232,.393,.464,.482,.509,.5,.518,.527,.536,.554,.571,.607,.625,.643,.679,.705,.723,.759,.777,.812,.83,.884,.929,.929,.955,.991,.982,.884,.804,.768,.741,.732,.741,.759,.839,.92,.92,.884,.938,.946,.152],b:[.232,.188,.152,.134,.125,.107,.098,.036,.054,.054,.054,.062,.062,.062,.062,.054,.054,.054,.054,.054,.062,.054,.062,.062,.062,.054,.054,.054,.054,.054,.054,.054,.054,.054,.054,.054,.036,0,.071,.089,.125]},"naaw-zari-mocha-brown":{a:2.188,t:[.279,.405,.459,.486,.495,.495,.514,.523,.541,.559,.577,.613,.622,.658,.676,.712,.739,.766,.793,.811,.847,.901,.928,.928,.946,.982,.991,.91,.802,.766,.748,.739,.739,.757,.811,.91,.928,.892,.973,.955,.126],b:[.243,.18,.153,.135,.117,.099,.09,.036,.045,.063,.054,.045,.045,.036,.036,.036,.027,.027,.027,.036,.036,.036,.036,.036,.036,.036,.036,.036,.036,.036,.036,.036,.036,.045,.045,.045,.027,0,.063,.081,.126]},"naaw-zari-red":{a:2.076,t:[.385,.419,.47,.504,.513,.513,.521,.538,.547,.564,.573,.615,.632,.658,.692,.718,.752,.769,.812,.829,.863,.915,.94,.949,.966,1,.949,.872,.803,.778,.752,.752,.761,.778,.855,.949,.949,.923,.957,.966,.932],b:[.291,.197,.179,.162,.137,.017,.043,.068,.068,.077,.085,.077,.085,.085,.077,.077,.077,.077,.077,.077,.077,.077,.077,.077,.077,.077,.077,.077,.077,.077,.077,.077,.077,.077,.085,.06,.06,.043,.034,.111,.162]}}});function Yb(i){if(!Md.has(i)){let e=qb.load("assets/naaw/tex/"+i+".jpg");e.colorSpace=dt,e.anisotropy=8,Md.set(i,new Ie({map:e,roughness:.68,metalness:0}))}return Md.get(i)}function Kb(i){if(vd.has(i))return vd.get(i);let e=yd[i],t=e.t.length-1,n=30,s=1,r=1/e.a,a=.37*s,o=Math.min(...e.b),l=[],c=[],u=[],h=m=>m.map((_,M)=>(m[Math.max(0,M-1)]+2*_+m[Math.min(m.length-1,M+1)])/4),f=h(e.t),d=h(e.b);for(let m=0;m<=t;m++){let _=m/t,M=f[m],y=d[m],E=Math.max(.004,(M-y)/2)*r,S=((M+y)/2-o)*r,A=Math.abs(2*_-1),v=Math.pow(Math.max(0,1-Math.pow(A,3.2)),1/3.2),w=1+.1*Math.cos((_-.3)*Math.PI*1.4)-.08*Math.max(0,_-.7),L=a*.5*v*w;for(let C=0;C<=n;C++){let N=C/n*Math.PI*2,k=Math.cos(N),z=Math.sin(N),B=S+E*Math.sign(z)*Math.pow(Math.abs(z),.5),G=(B-(S-E))/(2*E||1),V=L*(1-.38*Math.max(0,G-.4))*Math.sign(k)*Math.pow(Math.abs(k),.42);l.push(V,B,(.5-_)*s);let J=Math.min(M-.035,Math.max(y+.02,B/r+o));c.push(Math.min(.985,Math.max(.015,_)),J)}}for(let m=0;m<t;m++)for(let _=0;_<n;_++){let M=m*(n+1)+_,y=M+n+1;u.push(M,y,M+1,y,y+1,M+1)}let p=new Et;p.setAttribute("position",new Je(l,3)),p.setAttribute("uv",new Je(c,2)),p.setIndex(u),p.computeVertexNormals();let x=Math.round(.74*t),g=(f[x]-o)*r-.012;return p.userData.collar={y:g,z:(.5-.74)*s,len:.3*s,w:a*.3},vd.set(i,p),p}function gs(i,e=.3){let t=Kb(i),n=new _e(t,Yb(i));n.scale.setScalar(e),n.castShadow=!0,n.receiveShadow=!0,n.userData.naaw=i;let s=t.userData.collar,r=new _e(Zb,jb);return r.rotation.x=-Math.PI/2,r.position.set(0,s.y,s.z),r.scale.set(s.w,s.len/2,1),r.userData.noCollider=!0,n.add(r),n}function Rh(i,e=.34){let t=new Ge,n=gs(i,e),s=gs(i,e);return n.position.set(-e*.2,0,e*.06),s.position.set(e*.2,0,-e*.06),s.scale.x*=-1,t.add(n,s),t.userData.naaw=i,t}function wa(i,e){if(i?.legs){for(let[t,n]of i.legs.entries()){let s=n.knee;if(!s)continue;if(s.userData.naawShoe){let a=s.userData.naawShoe,o=gs(e,.27);o.position.copy(a.position),o.scale.x*=Math.sign(a.scale.x),s.remove(a),s.add(o),s.userData.naawShoe=o;continue}s.traverse(a=>{a.isMesh&&a!==s.userData.naawShoe&&(Array.isArray(a.material)?a.material:[a.material]).some(l=>/Shoe tint|EVA sole/i.test(l.name||""))&&(a.visible=!1)});let r=gs(e,.27);r.position.set(0,-.456,.044),t===1&&(r.scale.x*=-1),s.add(r),s.userData.naawShoe=r}i.naawSlug=e}}var bd,vd,Md,qb,jb,Zb,Go=yn(()=>{qn();k0();bd=Object.keys(yd),vd=new Map,Md=new Map,qb=new Un;jb=new Ie({color:2827553,roughness:.9}),Zb=new cs(1,28)});function Oe(i,e,t,n,s,r,a=1,o=1,l=1,c=!0){let u=new _e(e,t);return u.position.set(n,s,r),u.scale.set(a,o,l),u.castShadow=c,u.receiveShadow=!0,i.add(u),u}function q(i,e,t,n,s,r,a,o,l=!0){return Oe(i,Td,e,t,n,s,r,a,o,l)}function Bt(i,e,t,n,s,r,a,o,l=!0){return Oe(i,$b,e,t,n,s,r,a,o,l)}function yt(i,e,t,n,s,r,a,o=!0){return Oe(i,Qb,e,t,n,s,r,a,r,o)}function Ta(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e;let s=n.getContext("2d");t(s,i,e);let r=new An(n);return r.colorSpace=dt,r.anisotropy=4,r}function br(i,e){let t=Ta(256,256,(n,s,r)=>{n.fillStyle=i,n.fillRect(0,0,s,r);for(let a=0;a<13e3;a++){let o=_t(0,s),l=_t(0,r),c=Ea()<.5?"0,0,0":"255,255,255";n.fillStyle="rgba("+c+","+_t(.015,.15)+")",n.fillRect(o,l,_t(1,4),_t(1,3))}if(e==="tile"){n.strokeStyle="#665e544b",n.lineWidth=1;for(let a=0;a<=256;a+=32){n.beginPath(),n.moveTo(0,a),n.lineTo(256,a),n.stroke();for(let o=0;o<=256;o+=64){let l=o+(a%64?32:0);n.beginPath(),n.moveTo(l,a),n.lineTo(l,a+32),n.stroke()}}}});return t.wrapS=t.wrapT=En,t}function nS(i,e,t="#e9b962",n="#22251e"){return Ta(640,192,(s,r,a)=>{s.fillStyle=t,s.fillRect(0,0,r,a),s.fillStyle=n,s.textAlign="center",s.textBaseline="middle",s.font="bold 54px system-ui",s.fillText(i,r/2,71,r-20),s.font="bold 25px system-ui",s.fillText(e,r/2,136,r-20)})}function Xt(i,e,t,n,s,r,a,o,l=0,c,u){if(a>=2.5&&o>=.3&&vr("SignBoard")){let d=Dt("SignBoard",i,n-Math.sin(l)*.095,s,r-Math.cos(l)*.095,1,l);d.scale.set(a/6.2,o/.82,.65),d.userData.noCollider=!0}let h=new Kt({map:nS(e,t,c,u)}),f=new _e(new Wt(a,o),h);return f.position.set(n,s,r),f.rotation.y=l,i.add(f),f}function cn(i,e,t,n,s,r,a,o,l,c=1){{let m=t+c*(s/2);o&&iS.some(([_,M])=>Math.abs(_-e)<n/2+6&&Math.abs(M-m)<3.5)&&(o=null,l=null)}let u=a===1?"OfficeFloor":a===2?"ChawlFloor":"ApartmentFloor";if(vr(u)){let m=new Ge;m.position.set(e,0,t),m.userData.building=!0,i.add(m);let _=Math.max(2,Math.round(r/3.2)),M=r/_;for(let E=0;E<_;E++)Dt(E===0?"OfficeFloor":u,m,0,E*M,0,1,c<0?Math.PI:0).scale.set(n/16,M/3.2,s/20);let y=Dt("RoofServices",m,0,r,0);if(y&&y.scale.set(n/16,1,s/20),Ed.push({x:e,z:t,w:n+.36,d:s+.36}),o){let E=t+c*(s/2+.46);Xt(i,o,l,e,2.38,E,Math.min(n-1.15,8.5),.76,c===1?0:Math.PI,"#2d3e3b","#f1dfbd")}return m}let h=me(a===1?11188666:a===2?10916735:13747376),f=me(8356989),d=Wo[a],p=new _e(new xt(n,r,s),[h,h,f,f,d,d]);p.position.set(e,r/2,t),p.castShadow=!0,p.receiveShadow=!0,i.add(p),Ed.push({x:e,z:t,w:n+.4,d:s+.4});let x=t+c*(s/2+.05),g=me(a===1?13489619:a===2?10650989:13482143);q(i,g,e,.52,x,n,1.04,.23);for(let m=3.5;m<r-.8;m+=3.15)if(q(i,g,e,m,x+c*.15,n,.15,.4,!1),a!==3)for(let _=-n/2+1.8;_<n/2-.8;_+=3.9)q(i,g,e+_,m-.18,x+c*.4,2.8,.12,.7,!1),q(i,hn,e+_,m+.22,x+c*.67,2.7,.045,.08,!1);for(let m=-n/2+1.3;m<n/2;m+=4.8)q(i,g,e+m,r/2,x+c*.14,.2,r,.35,!1);if(o&&(q(i,me(2637363),e,2.2,x+c*.26,Math.min(n-1,9),1.06,.28),Xt(i,o,l,e,2.2,x+c*.415,Math.min(n-1.15,8.7),.92,c===1?0:Math.PI,a===1?"#c9ded6":"#efd5a1","#22372a"),q(i,Ra,e,.95,x+c*.17,1.7,1.9,.1,!1)),a===3){q(i,me(7162168),e,2.7,x+c*.85,n,.16,1.7);for(let m=-n/2+.5;m<n/2;m+=1.4)q(i,me(16767114),e+m,2.71,x+c*.85,.65,.19,1.7,!1)}return a!==1&&(yt(i,me(4215370),e+n/3,r+.6,t,1.05,1.2),q(i,g,e-n/3,r+.45,t,2,.9,2)),p}function Ch(i,e,t){Dt("StreetLamp",i,e,0,t)||(yt(i,hn,e,2.8,t,.075,5.6),q(i,hn,e,5.56,t+.54,.12,.12,1.2),q(i,We(16772028,{emissive:16768902,emissiveIntensity:.35}),e,5.43,t+1.08,.45,.12,.7,!1))}function Ih(i,e,t,n=1){if(!Dt("RainTree",i,e,0,t,n,Ea()*Math.PI*2)){yt(i,tS,e,1.2*n,t,.15*n,2.4*n);for(let s=0;s<9;s++)Bt(i,wd(Lh),e+_t(-.85,.85)*n,2.65*n+_t(-.15,.9)*n,t+_t(-.85,.85)*n,_t(.52,.91)*n,_t(.53,.94)*n,_t(.53,.91)*n)}}function Sd(i,e,t,n=0){let s=Dt("Bench",i,e,.24,t,1,n);if(s)return s;let r=new Ge;r.position.set(e,0,t),r.rotation.y=n,i.add(r);let a=me(7824714);q(r,a,0,.53,0,2,.13,.58),q(r,a,0,.95,-.25,2,.44,.12);for(let o of[-.7,.7])q(r,hn,o,.25,0,.13,.5,.5)}function sS(i,e,t){let n=Dt("VendorCart",i,e,.24,t,1,Math.PI);if(n)return Xt(n,"ANITA TAI","CHAI \u2022 VADA PAV",0,2.17,.8,2.57,.42,0,"#633e31","#f1d7a4"),n;let s=new Ge;s.position.set(e,0,t),i.add(s),q(s,me(5390387),0,.65,0,2.7,1.3,1.1),q(s,me(10976069),0,1.39,0,3,.12,1.4);for(let r of[-1.25,1.25])for(let a of[-.5,.5])yt(s,hn,r,2,a,.04,1.4);q(s,me(9195584),0,2.65,0,3.2,.13,1.7),Xt(s,"ANITA TAI","CHAI \u2022 VADA PAV",0,2.34,-.84,2.8,.49,Math.PI,"#ead195","#35291d");for(let r=0;r<6;r++)yt(s,me(11451321,.28,.64),-1+r*.4,1.55,.1,.11,.26);return s}function Ph(i,e=0,t=2370600){let n=Ho(e===0?"Taxi":e===2?"SUV":"Sedan",i,t);if(n)return n;let s=new Ge;i.add(s);let r=me(t,.38,.4),a=me(1448215),o=me(9148562,.4,.7),l=me(16105270,.45,.3),c=We(2637640,{roughness:.2,metalness:.5}),u=e===0;Oe(s,et,r,0,.53,0,1.7,.72,3.6),Oe(s,et,u?l:r,0,1.14,-.2,1.52,.72,1.88),Oe(s,et,c,0,1.22,.73,1.34,.42,.055),Oe(s,et,c,0,1.22,-1.13,1.33,.42,.055);for(let h of[-.768,.768])Oe(s,et,c,h,1.2,-.22,.04,.4,1.55),q(s,u?l:r,h,1.22,-.22,.05,.43,.06,!1),q(s,hn,h,.68,.48,.05,.06,.2,!1);u&&(q(s,l,0,1.58,-.2,.57,.13,.3),Xt(s,"TAXI","",0,1.59,-.35,.57,.13,Math.PI,"#ffda58","#151c16"));for(let h of[-.83,.83])for(let f of[-1.17,1.17]){let d=yt(s,a,h,.33,f,.33,.22);d.rotation.z=Math.PI/2;let p=yt(s,o,h+(h>0?.13:-.13),.33,f,.14,.02,!1);p.rotation.z=Math.PI/2}for(let h of[-.55,.55])q(s,Xo,h,.61,1.82,.32,.2,.035,!1),q(s,me(11613222),h,.63,-1.82,.25,.17,.035,!1);return q(s,hn,0,.27,1.83,1.55,.13,.08,!1),q(s,hn,0,.27,-1.83,1.55,.13,.08,!1),s}function xs(i,e={}){let t=P0(i,e,_t(0,6),e.height||_t(.94,1.09));if(t)return wa(t,e.naaw||bd[Jb++%bd.length]),t;let n=new Ge;i.add(n);let s=me(e.skin||11827025),r=me(e.hair||2105886),a=me(e.shirt||4678507),o=me(e.pants||4015944),l=me(e.shoe??[1976387,11024947,9788220,4928624,3227730,14273974][Math.floor(Ea()*6)]),c=me(15196111),u=me(3157288),h=e.build||1,f=new Ge;f.position.y=.92,n.add(f),Bt(f,o,0,0,0,.21*h,.14,.12);let d=new _o([new ie(.11,0),new ie(.169,.055),new ie(.176,.16),new ie(.187,.29),new ie(.221,.42),new ie(.22,.5),new ie(.176,.54),new ie(.082,.57),new ie(.069,.58)],24),p=new _e(d,a);p.scale.set(h,1,.73),p.position.set(0,.015,0),p.castShadow=!0,f.add(p),yt(f,s,0,.62,0,.071,.13);let x=new Ge;x.position.set(0,.785,0),f.add(x),Bt(x,s,0,0,0,.118,.155,.116),Bt(x,s,0,-.068,.032,.093,.08,.1);let g=Oe(x,new Hn(1,14,8,0,Math.PI*2,0,Math.PI*.58),r,0,.045,-.007,.123,.12,.122);g.rotation.y=.4,e.hairLong&&(Bt(x,r,0,-.02,-.075,.13,.18,.069),Bt(x,r,0,-.17,-.086,.1,.17,.062));for(let S of[-.105,.105])Bt(x,s,S,-.01,0,.031,.051,.029);let m=[];for(let S of[-.045,.045])m.push(Bt(x,c,S,.01,.103,.025,.013,.013,!1)),m.push(Bt(x,u,S,.01,.115,.011,.012,.006,!1)),q(x,r,S,.036,.108,.043,.008,.006,!1);Bt(x,s,0,-.021,.12,.023,.033,.032,!1);let _=Bt(x,me(7948344),0,-.067,.105,.041,.009,.011,!1);e.beard&&Bt(x,r,0,-.09,.025,.083,.047,.08,!1);let M=[],y=[];for(let S of[-1,1]){let A=new Ge;A.position.set(S*.112*h,-.015,0),f.add(A);let v=Oe(A,Vo,o,0,-.21,0,.165,.205,.17),w=new Ge;w.position.y=-.41,A.add(w),Oe(w,Vo,o,0,-.175,0,.132,.18,.14),Bt(w,l,0,-.377,.07,.084,.07,.145),M.push({thigh:A,knee:w});let L=new Ge;L.position.set(S*.214*h,.48,0),f.add(L),L.rotation.z=S*.045,Oe(L,Vo,a,0,-.09,0,.115,.105,.12),Oe(L,Vo,s,0,-.22,0,.09,.1,.094);let C=new Ge;C.position.y=-.28,L.add(C),Oe(C,Vo,s,0,-.105,0,.088,.115,.091),Bt(C,s,0,-.235,0,.053,.076,.038),y.push({shoulder:L,elbow:C})}if(e.bag){Oe(f,et,me(3488043),0,.32,-.16,.26,.38,.17);for(let S of[-1,1])Oe(f,et,hn,S*.12,.32,.12,.035,.42,.024,!1)}let E=e.height||_t(.94,1.09);return n.scale.setScalar(E),{g:n,hip:f,head:x,legs:M,arms:y,shoeMat:l,eyes:m,mouth:_,phase:_t(0,6),walk:0,opts:e}}function qo(i,e,t,n=!1){let s=Math.min(1.35,e/2.1);i.walk+=(s-i.walk)*Math.min(1,t*7);let r=Math.min(1,i.walk),a=Math.max(0,i.walk-1)/.35;i.phase+=t*(e>.05?3+e*2.2:1.6),i.idle=(i.idle||0)+t;let o=i.phase;for(let l=0;l<2;l++){let c=l?-1:1,u=o+(l?Math.PI:0),h=Math.sin(u);i.legs[l].thigh.rotation.x=h*(.48+.22*a)*r-.04*a,i.legs[l].knee.rotation.x=r*(.08+(.62+.5*a)*Math.max(0,Math.sin(u-1.2)))+(1-r)*.03,i.arms[l].shoulder.rotation.x=-h*(.42+.25*a)*r+(1-r)*Math.sin(i.idle*1.3+l)*.02,i.arms[l].elbow.rotation.x=-(.18+.55*a+Math.max(0,-h)*.25*r),i.arms[l].shoulder.rotation.z=c*(.06+.03*a)+(1-r)*c*.02}i.hip.position.y=.92+Math.abs(Math.cos(o))*r*.032-.015*a+(1-r)*Math.sin(i.idle*1.6)*.004,i.hip.rotation.y=Math.sin(o)*.09*r,i.hip.rotation.x=.05*a+.02*r,i.hip.position.x=Math.sin(o)*r*.014+(1-r)*Math.sin(i.idle*.4)*.012,i.hip.rotation.z=(1-r)*Math.sin(i.idle*.4)*.012,i.head.rotation.z=n?Math.sin(o*.38)*.044:Math.sin(i.idle*.23)*.02,i.head.rotation.x=n?Math.sin(o*.69)*.04:-.03*a,i.head.rotation.y=n?Math.sin(i.idle*.7)*.08:r<.1?Math.sin(i.idle*.31+i.phase*.01)*.35*Math.max(0,Math.sin(i.idle*.11)):0,i.mouth&&(i.mouth.scale.y=i.blender?n?1+Math.abs(Math.sin(o*3.7))*1.7:1:n?.009+Math.abs(Math.sin(o*3.7))*.016:.009);for(let l of i.eyes||[])l.visible=!(i.idle%4.3<.12);if(n){let l=i.arms[1];l.shoulder.rotation.x=-.35+Math.sin(o*.65)*.18,l.elbow.rotation.x=-.75+Math.sin(o*1.1)*.2,l.shoulder.rotation.z=-.12}if(i.shake>0){i.shake-=t;let l=i.arms[1],c=i.shake;l.shoulder.rotation.x=-.95+Math.sin(c*22)*.09,l.elbow.rotation.x=-.45,l.shoulder.rotation.z=-.05}}function H0(i){let e=new Ge;i.add(e);let t=br("#9e9789","dirt");t.repeat.set(32,24);let n=new _e(new Wt(190,144),We(12104354,{map:t}));n.rotation.x=-Math.PI/2,n.receiveShadow=!0,e.add(n);let s=br("#575b56");s.repeat.set(30,3);let r=We(8816775,{map:s,bumpMap:s,bumpScale:.022,roughness:.79});q(e,r,0,.015,0,172,.04,14.8,!1),q(e,r,0,.02,0,14.8,.05,130,!1);let a=br("#bbb1a0","tile");a.repeat.set(28,2);let o=We(12695720,{map:a,bumpMap:a,bumpScale:.018,roughness:.87});for(let d of[-9,9])q(e,o,0,.125,d,170,.23,3.7,!1),q(e,O0,0,.23,d>0?7.2:-7.2,170,.22,.24,!1);for(let d of[-9,9])q(e,o,d,.125,0,3.7,.23,130,!1),q(e,O0,d>0?7.2:-7.2,.23,0,.24,.22,130,!1);for(let d=-78;d<82;d+=8)Math.abs(d)>10&&q(e,B0,d,.05,0,3.5,.015,.13,!1);for(let d=-57;d<60;d+=8)Math.abs(d)>10&&q(e,B0,0,.05,d,.13,.015,3.5,!1);for(let d of[-8.5,8.5])for(let p=-5.9;p<=6.2;p+=1.3)q(e,Xo,d,.06,p,2.6,.015,.65,!1);for(let d of[-8.5,8.5])for(let p=-5.9;p<=6.2;p+=1.3)q(e,Xo,p,.06,d,.65,.015,2.6,!1);cn(e,-47,-24,17,24,26,1,"SEA VIEW","RESIDENCE",1),cn(e,-67,-24,15,24,16,0,"WESTSIDE","RESIDENCE",1),cn(e,-25,-24,17,24,14,0,"BANDRA MARKET","BAKERY & GROCERIES",1),cn(e,31,-22,18,20,17,0,"SHANTI","APARTMENTS",1),cn(e,52,-24,16,24,25,1,"LOTUS","OFFICE ANNEX",1),cn(e,69,-24,13,24,21,1,"LOTUS OFFICE","ACCOUNTS",1),cn(e,-45,23,20,20,9.5,2,"GANESH CHAWL","COMMUNITY HOUSING",-1),cn(e,-66,23,16,22,12,2,"SHREE SADAN","LOCAL HOMES",-1),cn(e,-25,22,14,19,13,3,"DADAR BAZAAR","FRESH PRODUCE",-1),cn(e,23,23,14,22,8,3,"RAFIQ STORE","GENERAL & PROVISIONS",-1),cn(e,46,26,20,28,27,1,"BKC STUDIO","CREATIVE OFFICE",-1),cn(e,70,25,17,26,16,0,"MUMBAI PLAZA","LOCAL SHOPS",-1),cn(e,-46,-50,19,18,18,0,null,null,1),cn(e,-22,-50,18,19,10,2,null,null,1),cn(e,43,-51,16,18,26,1,null,null,1),cn(e,66,-50,15,20,31,1,null,null,1),cn(e,-47,49,20,17,10,2,null,null,-1),cn(e,-23,49,15,18,13,2,null,null,-1),cn(e,46,51,21,18,21,1,null,null,-1),cn(e,68,51,16,18,16,0,null,null,-1),q(e,me(6649424),18,.16,-39,11,.3,24,!1);for(let d of[-29,-35,-43,-49])Ih(e,14,d,1.05),Ih(e,23,d,.85);Sd(e,19,-31,Math.PI/2),Sd(e,19,-45,-Math.PI/2);let l=me(12364424);q(e,l,12,.09,36,6,.18,9);for(let d of[32,40])for(let p of[9.4,14.6])yt(e,hn,p,2,d,.09,3.2);q(e,me(8608838),12,3.7,36,7,.19,10),Xt(e,"MUMBAI LOCAL","SUBURBAN RAILWAY",12,3.3,31,5.8,1,Math.PI,"#f0d5a0","#2d3327");let c=new _e(new Wt(60,170),We(5936795,{roughness:.4,metalness:.17}));c.rotation.x=-Math.PI/2,c.position.set(-112,-.09,0),e.add(c),q(e,eS,-83,.42,0,.7,.84,128,!1);for(let d=-56;d<60;d+=6)q(e,hn,-83,1.02,d,.12,.7,.12,!1);q(e,hn,-83,1.35,0,.1,.1,128,!1);for(let d=-75;d<=76;d+=13)Math.abs(d)>8&&(Ch(e,d,-7.7),Ch(e,d,7.7),d%2===0?Ih(e,d,-10.25,.75):Ih(e,d,10.35,.8));for(let d of[-51,-38,-25,23,35,49])Ch(e,-7.8,d),Ch(e,7.8,d);sS(e,-22,12.55);for(let d of[-70,-15,38,72])Sd(e,d,10.4,Math.PI);for(let d of[-64,-31,16,56]){let p=Ph(e,1,wd([11514541,5930629,8088912,7092544]));p.position.set(d,.22,5.4),p.rotation.y=Math.PI/2}for(let d=0;d<24;d++){let p=d%3,x=p===0?_t(-77,85):p===1?_t(93,112):_t(-74,88),g=p===0?_t(-97,-81):p===1?_t(-63,61):_t(79,104),m=_t(8,17),_=_t(5,13),M=_t(17,51),y=Dt(d%3===1?"OfficeFloor":"ApartmentFloor",e,x,0,g);y?(y.scale.set(m/16,M/3.2,_/20),y.userData.noCollider=!0,y.traverse(E=>{E.isMesh&&(E.castShadow=!1)})):(q(e,Wo[d%3],x,M/2,g,m,M,_,!1),q(e,aS(),x,M+.4,g,m*.9,.8,_*.9,!1))}for(let d of jt){let p=new _e(new Us(.51,.68,32),new Kt({color:d.kind==="home"?16760180:d.kind==="work"?9365414:15853995,side:ln,transparent:!0,opacity:.9}));p.rotation.x=-Math.PI/2,p.position.set(d.x,.275,d.z),e.add(p)}let u=[];for(let d=0;d<7;d++){let p=Ph(e,d%3===2?1:0,d%3===2?wd([10268585,9259329,3563885]):2567721);u.push({g:p,axis:d===6?"z":"x",dir:d%2===0?1:-1,u:-75+d*23,speed:3.4+d*.38,lane:d%2===0?-3.25:3.25})}let h=rS.map((d,p)=>{let[x,g,m,_,M,y,E,S]=d,A=xs(e,{shirt:M,pants:y,skin:E,hairLong:S,beard:p===1||p===10,bag:p%4===3,build:_t(.86,1.15),height:_t(.94,1.06)});return A.g.position.set(m,.24,_),A.g.rotation.y=p%2?Math.PI/2:-Math.PI/2,{...A,id:"npc"+p,name:x,role:g,baseX:m,baseZ:_,route:p<3||[4,5,7,8].includes(p)?0:_t(3,10),pace:_t(.56,1.14),direction:p%2?1:-1,wait:_t(0,4),say:"",sayUntil:0,talkPartner:null,talking:!1,seed:p}}),f=xs(i,{shirt:4812389,pants:3226950,skin:11959895,bag:!0,height:1.06,build:1.05});return f.g.position.y=.24,{city:e,traffic:u,npcs:h,player:f,buildingRects:Ed}}function aS(){return z0||(z0=me(8753036))}function Yo(i,e,t){if(Math.abs(e)>82||Math.abs(t)>61)return!1;for(let n of i)if(Math.abs(e-n.x)<n.w/2+.4&&Math.abs(t-n.z)<n.d/2+.4)return!1;return!0}var Jb,Ea,_t,wd,me,We,Td,et,$b,Qb,Vo,Aa,Ra,hn,eS,O0,B0,Xo,tS,Lh,Wo,jt,Ed,iS,rS,z0,Ko=yn(()=>{qn();va();Go();ud();Jb=0,Ea=(()=>{let i=343290;return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296})(),_t=(i,e)=>i+Ea()*(e-i),wd=i=>i[Math.floor(Ea()*i.length)],me=(i,e=.86,t=0)=>new Ie({color:i,roughness:e,metalness:t}),We=(i,e={})=>new Ie({color:i,roughness:.86,...e}),Td=new xt(1,1,1),et=new Ti(1,1,1,2,.12),$b=new Hn(1,20,14),Qb=new sn(1,1,1,10),Vo=new ls(.5,1,8,14);Aa=We(5207935,{metalness:.5,roughness:.23}),Ra=We(2902352,{metalness:.5,roughness:.32}),hn=me(3357494,.5,.5),eS=me(11905686),O0=me(10065547),B0=me(16765806),Xo=me(15986138),tS=me(5391158),Lh=[me(5467965),me(6653258),me(3497278)],Wo=[We(12891037),We(10399667),We(11178363),We(11838350)];for(let i=0;i<4;i++){let e=Ta(512,512,(t,n,s)=>{let r=["#b9a78e","#8faaa9","#a38c75","#c29c6d"][i];t.fillStyle=r,t.fillRect(0,0,n,s);for(let a=0;a<7e3;a++)t.fillStyle=Ea()<.5?"rgba(33,30,25,.055)":"rgba(245,239,221,.07)",t.fillRect(_t(0,n),_t(0,s),_t(1,5),_t(1,6));for(let a=0;a<4;a++){let o=a*128+12;t.fillStyle=i===1?"#c4d1c8":"#bdb0a0",t.fillRect(0,o+89,n,8),t.fillStyle="#8e8170",t.fillRect(0,o+98,n,4);for(let l=0;l<4;l++){let c=l*128+19;t.fillStyle=i===1?"#455c68":"#625c53",t.fillRect(c-5,o-5,100,83);let u=t.createLinearGradient(c,o,c+91,o+72);u.addColorStop(0,"#99aead"),u.addColorStop(.35,"#5b737a"),u.addColorStop(1,"#303f45"),t.fillStyle=u,t.fillRect(c,o,90,73),t.fillStyle="#2d403d",t.fillRect(c+43,o,4,73),t.fillRect(c,o+40,90,3),t.strokeStyle="#8b9a91",t.strokeRect(c,o,90,73),i===2&&(a+l)%3===0&&(t.fillStyle=["#b17b75","#cdb482","#758e8a"][l%3],t.fillRect(c+7,o+52,40,31),t.fillStyle="#c1af98",t.fillRect(c+57,o+60,29,13))}}});e.anisotropy=4,Wo[i].map=e,Wo[i].color.set(16777215),Wo[i].needsUpdate=!0}jt=[{id:"luxHome",x:-47,z:-11.2,label:"Sea View Residence",sub:"Bandra West \xB7 home",kind:"home",path:"lux",district:"Bandra West"},{id:"midHome",x:31,z:-11.2,label:"Shanti Apartments",sub:"Andheri \xB7 home",kind:"home",path:"mid",district:"Andheri"},{id:"poorHome",x:-45,z:11.2,label:"Ganesh Chawl",sub:"Dharavi \xB7 home",kind:"home",path:"poor",district:"Dharavi"},{id:"luxWork",x:46,z:11.2,label:"BKC Studio",sub:"Brand agency",kind:"work",path:"lux",district:"BKC"},{id:"midWork",x:64,z:-11.2,label:"Lotus Office",sub:"Office & accounts",kind:"work",path:"mid",district:"Lower Parel"},{id:"poorWork",x:22,z:11.2,label:"Rafiq General Store",sub:"Shop & deliveries",kind:"work",path:"poor",district:"Dadar"},{id:"chai",x:-22,z:11.2,label:"Anita Tai\u2019s Chai",sub:"Chai \xB7 vada pav \xB7 thali",kind:"food",district:"Dadar"},{id:"park",x:20,z:-33,label:"Community Park",sub:"Rest and fresh air",kind:"park",district:"Andheri"},{id:"seafront",x:-76,z:3,label:"Sea promenade",sub:"Marine Drive-inspired",kind:"park",district:"Mumbai seafront"},{id:"station",x:12,z:35,label:"Dadar Local Station",sub:"Board a local \xB7 \u20B915",kind:"travel",district:"Dadar"},{id:"andheriStation",x:10.8,z:-36,label:"Andheri Local Station",sub:"Board a local \xB7 \u20B915",kind:"travel",district:"Andheri"}],Ed=[],iS=[[-25,-10.4],[52,-10.4],[-66,-10.6],[14.5,11.4],[70,-10.5],[70,11.1],[-65,11.4],[-25,11.25]];rS=[["Anita Tai","Tea stall owner",-22,10.2,13083740,6053200,11037513,!0],["Rafiq","General store owner",22,10.1,14800574,5332051,9856323,!1],["Meera","Office manager",46,10.1,10926020,3951964,11827798,!0],["Vikram","Commuter",-5,-10.1,6916220,3555651,11565654,!1],["Kabir","Neighbour",-43,10,9200978,3751749,11565141,!1],["Neha","Designer",32,-10,13418919,5464941,12420958,!0],["Sameer","Flatmate",-39,10,8885334,3557451,10184261,!1],["Pooja","Career mentor",-46,-10,12156541,6644308,12288603,!0],["Aarav","Neighbour",-52,-10,6387601,3291199,10973006,!1],["Sana","Student",16,-10,11324058,6844522,10972496,!0],["Deepak","Taxi driver",-65,10,12232576,4474946,9066555,!1],["Reena","Resident",56,-10,10063023,6447446,10186321,!0],["Ishaan","Shopper",-10,12,7509912,5594191,11895129,!1],["Arjun","Office worker",65,-10,12697005,4215392,12488288,!1],["Farah","Student",9,15,12028765,4872546,12750437,!0]]});var Ki,Ad=yn(()=>{Ki=[{name:"Naaw Kantha (Olive Green)",link:"https://wearnaaw.com/product/naaw-kantha-zari-olive-green/",slug:"naaw-kantha-olive-green",source:"https://wearnaaw.com/storage/2026/08/file_00000000b3ac8211bed85a610aa01e2f-4-300x300.png",photos:["assets/naaw/naaw-kantha-olive-green.jpg"],gallery:"assets/naaw/gallery-naaw-kantha-olive-green.json",galleryCount:6,gallerySources:["https://wearnaaw.com/storage/2026/08/file_00000000b3ac8211bed85a610aa01e2f-4.png","https://wearnaaw.com/storage/2026/08/WhatsApp-Image-2026-08-02-at-1.19.53-PM-2.jpeg","https://wearnaaw.com/storage/2026/08/IMG-20260818-WA0036.jpg","https://wearnaaw.com/storage/2026/08/WhatsApp-Image-2026-08-02-at-1.19.54-PM-2.jpeg","https://wearnaaw.com/storage/2026/08/WhatsApp-Image-2026-08-02-at-1.19.53-PM-1.jpeg","https://wearnaaw.com/storage/2026/08/WhatsApp-Image-2026-08-02-at-1.19.53-PM.jpeg"]},{name:"NAAW ROOH",link:"https://wearnaaw.com/product/naaw-rooh/",slug:"naaw-rooh",source:"https://wearnaaw.com/storage/2026/07/file_00000000247c8211a5162e31ccfca8df-1-300x300.png",photos:["assets/naaw/naaw-rooh.jpg"],gallery:"assets/naaw/gallery-naaw-rooh.json",galleryCount:5,gallerySources:["https://wearnaaw.com/storage/2026/07/file_00000000247c8211a5162e31ccfca8df-1.png","https://wearnaaw.com/storage/2026/07/42.png","https://wearnaaw.com/storage/2026/07/41.png","https://wearnaaw.com/storage/2026/07/40.png","https://wearnaaw.com/storage/2026/07/WhatsApp-Image-2026-06-13-at-1.56.54-PM-Copy.jpeg"]},{name:"NAAW NEELKANTH",link:"https://wearnaaw.com/product/naaw-neelkanth/",slug:"naaw-neelkanth",source:"https://wearnaaw.com/storage/2026/07/neelkant-300x300.png",photos:["assets/naaw/naaw-neelkanth.jpg"],gallery:"assets/naaw/gallery-naaw-neelkanth.json",galleryCount:6,gallerySources:["https://wearnaaw.com/storage/2026/07/neelkant.png","https://wearnaaw.com/storage/2026/06/IMG_6830.png","https://wearnaaw.com/storage/2026/06/IMG_6833.png","https://wearnaaw.com/storage/2026/06/IMG_6831.png","https://wearnaaw.com/storage/2026/06/IMG_6832.png","https://wearnaaw.com/storage/2026/07/WhatsApp-Image-2026-06-13-at-1.56.54-PM-Copy.jpeg"]},{name:"Naaw Kantha (Tan)",link:"https://wearnaaw.com/product/naaw-kantha-zari-tan/",slug:"naaw-kantha-tan",source:"https://wearnaaw.com/storage/2026/07/Shoes-tan-1-300x300.png",photos:["assets/naaw/naaw-kantha-tan.jpg"],gallery:"assets/naaw/gallery-naaw-kantha-tan.json",galleryCount:9,gallerySources:["https://wearnaaw.com/storage/2026/07/Shoes-tan-1.png","https://wearnaaw.com/storage/2026/06/IMG_6206.JPG.jpeg","https://wearnaaw.com/storage/2026/06/IMG_6207.JPG.jpeg","https://wearnaaw.com/storage/2026/06/IMG_6208.JPG.jpeg","https://wearnaaw.com/storage/2026/06/IMG_6209.JPG.jpeg","https://wearnaaw.com/storage/2026/07/WhatsApp-Image-2026-06-13-at-1.56.54-PM-Copy.jpeg","https://wearnaaw.com/storage/2026/06/IMG_6249.JPG.jpeg","https://wearnaaw.com/storage/2026/06/IMG_6250.JPG.jpeg","https://wearnaaw.com/storage/2026/06/IMG_6251.JPG.jpeg"]},{name:"Naaw Kantha (Chocolate Brown)",link:"https://wearnaaw.com/product/naaw-kantha-zari-chocolate-brown/",slug:"naaw-kantha-chocolate-brown",source:"https://wearnaaw.com/storage/2026/07/green-1-300x300.png",photos:["assets/naaw/naaw-kantha-chocolate-brown.jpg"],gallery:"assets/naaw/gallery-naaw-kantha-chocolate-brown.json",galleryCount:7,gallerySources:["https://wearnaaw.com/storage/2026/07/green-1.png","https://wearnaaw.com/storage/2026/06/IMG_6791.png","https://wearnaaw.com/storage/2026/06/IMG_6792.png","https://wearnaaw.com/storage/2026/06/IMG_6793.png","https://wearnaaw.com/storage/2026/06/IMG_6794.png","https://wearnaaw.com/storage/2026/07/WhatsApp-Image-2026-06-13-at-1.56.54-PM-Copy.jpeg","https://wearnaaw.com/storage/2026/06/IMG_6796.png"]},{name:"Naaw Kantha (Blue)",link:"https://wearnaaw.com/product/naaw-kantha-zari/",slug:"naaw-kantha-blue",source:"https://wearnaaw.com/storage/2026/07/Untitled-design-2026-08-01T123536.193-300x300.png",photos:["assets/naaw/naaw-kantha-blue.jpg"],gallery:"assets/naaw/gallery-naaw-kantha-blue.json",galleryCount:7,gallerySources:["https://wearnaaw.com/storage/2026/07/Untitled-design-2026-08-01T123536.193.png","https://wearnaaw.com/storage/2026/06/IMG_6751.png","https://wearnaaw.com/storage/2026/06/IMG_6758.png","https://wearnaaw.com/storage/2026/06/IMG_6771.png","https://wearnaaw.com/storage/2026/06/IMG_6772.png","https://wearnaaw.com/storage/2026/07/WhatsApp-Image-2026-06-13-at-1.56.54-PM-Copy.jpeg","https://wearnaaw.com/storage/2026/06/IMG_6776.png"]},{name:"NAAW Zari Denim",link:"https://wearnaaw.com/product/naaw-zari-denim/",slug:"naaw-zari-denim",source:"https://wearnaaw.com/storage/2026/07/denim-1-300x300.png",photos:["assets/naaw/naaw-zari-denim.jpg"],gallery:"assets/naaw/gallery-naaw-zari-denim.json",galleryCount:11,gallerySources:["https://wearnaaw.com/storage/2026/07/denim-1.png","https://wearnaaw.com/storage/2026/07/IMG_7107.png","https://wearnaaw.com/storage/2026/07/IMG_7099.png","https://wearnaaw.com/storage/2026/07/IMG_7098.png","https://wearnaaw.com/storage/2026/07/IMG_7104-1.png","https://wearnaaw.com/storage/2026/07/WhatsApp-Image-2026-06-13-at-1.56.54-PM.jpeg","https://wearnaaw.com/storage/2026/07/IMG_7108.png","https://wearnaaw.com/storage/2026/07/IMG_7109-1.png","https://wearnaaw.com/storage/2026/07/IMG_7109.png","https://wearnaaw.com/storage/2026/07/IMG_7112.png","https://wearnaaw.com/storage/2026/07/IMG_7114.png"]},{name:"NAAW Zari (Mocha Brown)",link:"https://wearnaaw.com/product/naaw-zari-noir/",slug:"naaw-zari-mocha-brown",source:"https://wearnaaw.com/storage/2026/07/brown-1-300x300.png",photos:["assets/naaw/naaw-zari-mocha-brown.jpg"],gallery:"assets/naaw/gallery-naaw-zari-mocha-brown.json",galleryCount:9,gallerySources:["https://wearnaaw.com/storage/2026/07/brown-1.png","https://wearnaaw.com/storage/2026/06/IMG_6259.JPG.jpeg","https://wearnaaw.com/storage/2026/06/IMG_6261.JPG.jpeg","https://wearnaaw.com/storage/2026/06/IMG_6262.JPG.jpeg","https://wearnaaw.com/storage/2026/06/IMG_6258.JPG.jpeg","https://wearnaaw.com/storage/2026/06/IMG_6273.JPG.jpeg","https://wearnaaw.com/storage/2026/06/IMG_6272.JPG.jpeg","https://wearnaaw.com/storage/2026/06/IMG_6271.JPG.jpeg","https://wearnaaw.com/storage/2026/06/IMG_6624.png"]},{name:"NAAW Chikenkadi Purple",link:"https://wearnaaw.com/product/naaw-chikenkadi-purple/",slug:"naaw-chikenkadi-purple",source:"https://wearnaaw.com/storage/2026/07/purple-300x300.png",photos:["assets/naaw/naaw-chikenkadi-purple.jpg"],gallery:"assets/naaw/gallery-naaw-chikenkadi-purple.json",galleryCount:10,gallerySources:["https://wearnaaw.com/storage/2026/07/purple.png","https://wearnaaw.com/storage/2026/06/IMG_6255.JPG.jpeg","https://wearnaaw.com/storage/2026/06/IMG_6257.JPG.jpeg","https://wearnaaw.com/storage/2026/06/IMG_6256.JPG.jpeg","https://wearnaaw.com/storage/2026/06/IMG_6253.JPG.jpeg","https://wearnaaw.com/storage/2026/06/IMG_6623.png","https://wearnaaw.com/storage/2026/06/IMG_6270.JPG.jpeg","https://wearnaaw.com/storage/2026/06/IMG_6267.JPG.jpeg","https://wearnaaw.com/storage/2026/06/IMG_6269.JPG.jpeg","https://wearnaaw.com/storage/2026/06/IMG_6268.JPG.jpeg"]},{name:"NAAW Zari Red",link:"https://wearnaaw.com/product/naaw-zari-red/",slug:"naaw-zari-red",source:"https://wearnaaw.com/storage/2026/07/red-kausti-300x300.png",photos:["assets/naaw/naaw-zari-red.jpg"],gallery:"assets/naaw/gallery-naaw-zari-red.json",galleryCount:8,gallerySources:["https://wearnaaw.com/storage/2026/07/red-kausti.png","https://wearnaaw.com/storage/2026/06/IMG_6094.JPG.jpeg","https://wearnaaw.com/storage/2026/06/IMG_6147.png","https://wearnaaw.com/storage/2026/06/IMG_6149.png","https://wearnaaw.com/storage/2026/06/IMG_6151.png","https://wearnaaw.com/storage/2026/06/IMG_6156.png","https://wearnaaw.com/storage/2026/06/IMG_6274.JPG.jpeg","https://wearnaaw.com/storage/2026/06/IMG_6275.JPG.jpeg"]}]});function W0(i){let e=document.createElement("canvas");e.width=e.height=256;let t=e.getContext("2d");t.fillStyle="#c5c5c5",t.fillRect(0,0,256,256);let n=91812,s=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296;for(let a=0;a<17e3;a++){let o=95+Math.floor(s()*110);t.fillStyle="rgb("+o+","+o+","+o+")",t.fillRect(s()*256,s()*256,i==="mesh"?1.5:3,1.5)}if(i==="mesh")for(let a=1;a<256;a+=6)for(let o=1;o<256;o+=6)t.fillStyle="#626262",t.fillRect(o+(a%12?2:0),a,2,2);let r=new An(e);return r.wrapS=r.wrapT=En,r.repeat.set(3,3),r}function Ca(i,e,t,n=0,s=0,r=0){let a=new _e(e,t);return a.position.set(n,s,r),a.castShadow=!0,a.receiveShadow=!0,i.add(a),a}function Cd(i,e,t,n,s,r,a,o){let l=Ca(i,new Hn(1,28,18),e,t,n,s);return l.scale.set(r,a,o),l}function Sr(i,e,t,n,s=24){return Ca(i,new Fs(new Fi(e.map(r=>new P(...r))),s,t,7,!1),n)}function Id(i,e,t,n=!1){let s=new Fi(e.map(h=>new P(h[1],h[3],h[0])),!1,"centripetal"),r=e[0][2];e=s.getPoints(36).map(h=>[h.z,Math.max(.003,h.x),r,Math.max(r+.001,h.y)]);let a=[],o=[],l=[],c=48;for(let h=0;h<e.length;h++){let[f,d,p,x]=e[h];for(let g=0;g<=c;g++){let m=g/c*Math.PI*2,_=Math.cos(m)*d*(1+.025*Math.sin(m)),M=Math.sin(m),y=n?p+(x-p)*(M>0?1:0):p+(x-p)*Math.max(0,Math.sin(m));a.push(_,y,f),o.push(g/c,h/(e.length-1))}}for(let h=0;h<e.length-1;h++)for(let f=0;f<c;f++){let d=h*(c+1)+f,p=d+c+1;l.push(d,d+1,p,d+1,p+1,p)}let u=new Et;return u.setAttribute("position",new Je(a,3)),u.setAttribute("uv",new Je(o,2)),u.setIndex(l),u.computeVertexNormals(),Ca(i,u,t)}function jo(i=14735559,e=1,t=!0){let n=Dt("CraftSneaker",null,0,0,0,e,0,{"Sneaker upper tint":i});if(n)return n;let s=new Ge;s.scale.setScalar(e),Dh||=W0("mesh"),V0||=W0("sole");let r=new Ie({color:i,roughness:.83,bumpMap:Dh,bumpScale:.005,map:Dh}),a=new Ie({color:new Ae(i).multiplyScalar(.48),roughness:.65,bumpMap:V0,bumpScale:.002}),o=new Ie({color:15788509,roughness:.93,bumpMap:Dh,bumpScale:.003}),l=new Ie({color:14339515,roughness:.9}),c=[[-.39,.008,.055,.075],[-.37,.105,.055,.18],[-.31,.135,.055,.29],[-.23,.134,.055,.318],[-.13,.119,.055,.28],[-.025,.115,.055,.233],[.09,.128,.055,.19],[.2,.151,.055,.162],[.29,.145,.055,.136],[.35,.116,.055,.105],[.385,.05,.055,.077],[.39,.005,.055,.06]];Id(s,c,r);let u=c.map(([h,f])=>[h,f*1.06+.01,.011,.067]);if(Id(s,u,G0,!0),Id(s,c.map(([h,f])=>[h,f*1.025+.01,-.011,.014]),Rd,!0),Cd(s,a,0,.291,-.229,.106,.021,.101),Cd(s,Rd,0,.302,-.23,.077,.018,.074),!t)return s;Cd(s,a,0,.249,-.085,.083,.033,.118);for(let h of[-1,1]){Sr(s,[[h*.105,.25,-.29],[h*.114,.26,-.21],[h*.103,.236,-.11],[h*.096,.17,.07],[h*.126,.105,.24]],.009,a),Sr(s,[[h*.123,.073,-.34],[h*.135,.093,-.2],[h*.117,.087,-.03],[h*.138,.084,.17],[h*.144,.083,.27]],.004,l);for(let f=0;f<20;f++){let d=-.3+f*.028,p=h*(.125+.012*Math.sin(f*.27));Sr(s,[[p,.078,d],[p,.083,d+.012]],.0016,l,3)}for(let f=0;f<6;f++){let d=-.12+f*.042,p=.268-f*.02,x=h*(.071+f*.005),g=Ca(s,new di(.009,.003,6,12),a,x,p,d);g.rotation.x=Math.PI/2}}for(let h=0;h<5;h++){let f=-.12+h*.042,d=.275-h*.02;Sr(s,[[-.076-h*.005,d,f],[-.026,d+.012,f+.014],[.022,d+.007,f+.028],[.081+h*.005,d-.016,f+.042]],.006,o),Sr(s,[[.076+h*.005,d,f],[.026,d+.014,f+.014],[-.022,d+.008,f+.028],[-.081-h*.005,d-.016,f+.042]],.006,o)}Sr(s,[[0,.275,-.12],[-.035,.295,-.17],[-.075,.286,-.13],[0,.275,-.12],[.07,.292,-.15],[.045,.298,-.2],[0,.275,-.12]],.0046,o,40);for(let h=0;h<9;h++){let f=-.29+h*.066;for(let d of[-1,1]){let p=Ca(s,new xt(.105,.018,.031),Rd,d*.062,-.013,f);p.rotation.y=d*.25}}for(let h=0;h<8;h++){let f=Ca(s,new xt(.032,.02,.033),G0,0,-.014,-.26+h*.069);f.rotation.y=.55}return Sr(s,[[0,.26,-.354],[0,.35,-.37],[0,.36,-.34],[0,.29,-.324]],.013,a),s}function _s(i,e,t,n,s=q0){let r=new P(...e),a=new P(...t),o=a.clone().sub(r),l=o.length(),c=new _e(new ls(n,Math.max(.001,l),6,12),s);return c.position.copy(r).add(a).multiplyScalar(.5),c.quaternion.setFromUnitVectors(new P(0,1,0),o.normalize()),c.castShadow=!0,i.add(c),c}function X0(i,e){let t=new Ge;i.add(t);let n=e<0?-.17:.2,s=e;t.position.set(0,0,n);let r=new _e(new Hn(1,24,16),q0);r.scale.set(.085,.026,.05),r.position.set(-s*.01,-.055,0),r.castShadow=!0,t.add(r);for(let a=0;a<4;a++){let o=-.033+a*.022,l=a===0||a===3?.85:1,c=.0115-(a===3?.0018:0),u=[s*.075,-.055,o],h=[s*.125,-.045,o],f=[s*.158,-.005*l,o],d=[s*.165,.04*l,o],p=[s*.155,.068*l,o];_s(t,u,h,c),_s(t,h,f,c*.95),_s(t,f,d,c*.88),_s(t,d,p,c*.8);let x=new _e(new Hn(1,10,8),oS);x.scale.set(.004,.009,.0075),x.position.set(s*.168,.06*l,o),t.add(x)}return _s(t,[-s*.06,-.06,.03],[-s*.12,-.03,.045],.015),_s(t,[-s*.12,-.03,.045],[-s*.158,.02,.04],.013),_s(t,[-s*.158,.02,.04],[-s*.16,.055,.03],.012),_s(t,[-s*.01,-.07,.035],[-s*.03,-.15,.14],.038),_s(t,[-s*.03,-.15,.14],[-s*.08,-.27,.3],.046),t}function Y0(i){let e=new as;e.environment=i,e.environmentIntensity=.35,e.add(new ur(15003126,8483687,1.1));let t=new Gi(16772053,2);t.position.set(3,5,4),t.castShadow=!0,t.shadow.mapSize.set(1024,1024),t.shadow.camera.left=-2,t.shadow.camera.right=2,t.shadow.camera.top=2,t.shadow.camera.bottom=-2,e.add(t);let n=new Gi(12113919,.95);n.position.set(-3,2,-3),e.add(n);let s=new Ge;e.add(s);{let p=document.createElement("canvas");p.width=16,p.height=512;let x=p.getContext("2d"),g=x.createLinearGradient(0,0,0,512);g.addColorStop(0,"#f7f1e8"),g.addColorStop(.62,"#efe4d6"),g.addColorStop(1,"#d9c4ad"),x.fillStyle=g,x.fillRect(0,0,16,512);let m=new An(p);m.colorSpace=dt,e.background=m;let _=new Un().load("assets/naaw/logo-red.png");_.colorSpace=dt;let M=new _e(new Wt(2.3,2.3*429/853),new Kt({map:_,transparent:!0,opacity:.9}));M.position.set(0,.78,-2.6),M.scale.setScalar(.8),e.add(M);let y=new _e(new sn(.62,.66,.06,64),new Ie({color:9184292,roughness:.45}));y.position.set(0,-.62,0),y.receiveShadow=!0,e.add(y);let E=new _e(new cs(3,64),new Ie({color:15128517,roughness:.9}));E.rotation.x=-Math.PI/2,E.position.y=-.655,E.receiveShadow=!0,e.add(E)}let r=null,a=new Ge;s.add(a),X0(a,-1),X0(a,1);let o=new Jt(35,1,.01,10),l=1.95,c=.18,u=-.72,h=null,f=0;function d(p,x){if(r&&(!r.userData.assetName&&!r.userData.naaw&&r.traverse(g=>{g.isMesh&&g.geometry.dispose()}),s.remove(r)),x){r=new Ge;let g=gs(x,.82);g.position.y=-.02,r.add(g),r.userData.naaw=x}else r=jo(p,1,!0);s.add(r),f=0,c=.18,u=-.72,l=1.95,a.visible=!0}return{scene:e,camera:o,set:d,rotate(p,x){u+=p*.009,c=Math.max(-2.8,Math.min(2.8,c+x*.009))},zoom(p){return l=Math.max(.78,Math.min(2.8,p)),l},getZoom(){return l},sole(){c=2.45,u=-.6,a.visible=!1},grip(){c=.18,u=-.72,a.visible=!0},step(p,x,g){f=Math.min(1,f+p*2.5),s.rotation.set(c,u,0),s.position.y=(1-f)*-.37,o.aspect=x/g,o.updateProjectionMatrix(),o.position.set(0,.24,l),o.lookAt(0,.08,0)}}}var pT,mT,G0,Rd,Dh,V0,q0,oS,Nh=yn(()=>{qn();va();Go();Ad();pT=new Ie({color:10250570,roughness:.64}),mT=new Ie({color:10976357,roughness:.47}),G0=new Ie({color:15591643,roughness:.76}),Rd=new Ie({color:3487796,roughness:.89});q0=new dn({color:11696728,roughness:.55,sheen:.15,sheenColor:new Ae(16765624),clearcoat:.05}),oS=new Ie({color:14199448,roughness:.35})});function lS(i){let e=Ai(i),t=7.4;q(e,Ia,0,t-.45,0,4.65,.9,202);for(let d=-76;d<80;d+=14)q(e,Ia,0,3.5,d,.95,7,1.25),q(e,Ia,0,6.64,d,4.35,.65,1.4);for(let d of[-.86,.86])q(e,Mn,d,t+.095,0,.09,.15,202);for(let d=-100;d<101;d+=1.17)q(e,Fh,0,t+.035,d,2.25,.075,.21,!1);for(let d=-74;d<79;d+=16)q(e,Mn,-2.15,t+2.8,d,.12,5.5,.12),q(e,Mn,0,t+5.35,d,4.4,.11,.11);q(e,Mn,0,t+4.62,0,.038,.038,202,!1);for(let d of[35,-36]){q(e,Ia,3.65,t+.04,d,3.1,.28,32),q(e,Uh,2.26,t+.208,d,.18,.04,32,!1);for(let p=d-11;p<=d+11;p+=4)q(e,Mn,4.85,t+1.75,p,.1,3.4,.1),q(e,Mn,4.85,t+.65,p,.09,1.1,.1),q(e,kh,3.7,t+3.4,p,3.3,.12,4.2);q(e,Mn,4.85,t+.85,d,.075,.09,32);for(let p=0;p<26;p++){let x=.3+p*.276,g=d+8-p*.34;q(e,Ia,4.85,x/2,g,1.55,x,.36,!1)}Xt(e,d>0?"DADAR  \u0926\u093E\u0926\u0930":"ANDHERI  \u0905\u0902\u0927\u0947\u0930\u0940","LOCAL PLATFORM \xB7 1",4.7,t+2.2,d-5,3.7,.76,-Math.PI/2,"#e9d9b3","#813b36")}let n=Ai(i,0,t+.12,-78),s=[],r=[],a=We(14210503,{metalness:.25,roughness:.45}),o=We(7622e3,{metalness:.25,roughness:.48}),l=me(10066838,.45,.3),c=We(3229260,{metalness:.4,roughness:.26}),u=We(16774603,{emissive:16769701,emissiveIntensity:2});for(let d=0;d<3;d++){let p=Ai(n,0,0,-d*9.7),x=Dt("LocalCoach",p);if(x){x.traverse(_=>{!_.isMesh&&_.name.startsWith("Door_")?s.push({obj:_,base:_.position.z,side:Math.sign(_.position.z)||1}):!_.isMesh&&_.name.startsWith("RailWheel_")&&r.push(_)});let m=new ii(16770493,8,7,1.5);m.position.set(0,2.58,0),p.add(m),d===0&&Xt(p,"MUMBAI LOCAL","SUBURBAN",0,2.95,4.77,1.36,.25,0,"#303c3f","#ededc7");continue}q(p,a,0,.28,0,2.65,.28,9.3),q(p,a,0,1.72,-4.58,2.65,3.05,.2),q(p,a,0,1.72,4.58,2.65,3.05,.2);for(let m of[-1,1]){for(let _ of[-2.65,2.65]){q(p,a,m*1.28,.98,_,.15,1.35,3.92),q(p,a,m*1.28,2.88,_,.15,.52,3.92);for(let M of[-4.55,-2.71,-.71,.71,2.71,4.55])q(p,a,m*1.28,2.14,M,.15,1.05,.18);for(let M of[-3.15,2.15])Oe(p,et,me(5269877,.65),m*.91,.68,M,.6,.15,1.72),Oe(p,et,me(5269877,.65),m*1.13,1.12,M,.12,.79,1.72)}for(let _ of[-3.8,-1.4,1.4,3.8])wr(p,Mn,[m*.65,.38,_],[m*.65,3.02,_],.022);wr(p,Mn,[m*.62,2.82,-4.28],[m*.62,2.82,4.28],.028)}q(p,me(10130307),0,.445,0,2.38,.04,8.94,!1),q(p,We(16772818,{emissive:16772818,emissiveIntensity:.7}),0,3.04,0,.26,.045,7.1,!1);let g=new ii(16770493,3.1,5,1.8);g.position.set(0,2.63,0),p.add(g),Oe(p,et,l,0,3.27,0,2.62,.38,9.2),q(p,ai,0,.29,0,2.15,.35,8.7);for(let m of[-1.34,1.34]){q(p,o,m,1.04,0,.045,.56,9.18),q(p,o,m,2.89,0,.045,.17,9.18);for(let M of[-3.48,-1.96,1.96,3.48]){q(p,new Ie({color:7444899,transparent:!0,opacity:.22,roughness:.18,metalness:.12,depthWrite:!1,side:ln}),m,2.14,M,.022,.9,1.12,!1);for(let y of[1.96,2.16,2.36])q(p,Mn,m+(m>0?.035:-.035),y,M,.035,.035,1.12,!1)}let _=Ai(p,m,1.58,0);q(_,ai,0,1.27,0,.1,.12,1.46,!1);for(let M of[-1,1]){let y=q(_,a,0,0,M*.35,.08,2.38,.68);s.push({obj:y,base:M*.35,side:M}),q(_,Mn,0,1.13,M*.72,.14,.08,.08)}}for(let m of[-3.1,3.1])for(let _ of[-1.04,1.04]){let M=yt(p,ai,_,.22,m,.25,.15);M.rotation.z=Math.PI/2,r.push(M)}q(p,c,0,2.31,4.67,1.91,.95,.07,!1),q(p,o,0,1.08,4.68,2.46,.42,.07,!1);for(let m of[-.87,.87])q(p,u,m,1.45,4.7,.24,.22,.06,!1);d===0&&Xt(p,"MUMBAI LOCAL","SUBURBAN",0,2.92,4.72,1.25,.3,0,"#333a39","#efe6bc"),q(p,l,0,3.51,-1.8,1.25,.25,2.2,!1)}vr("LocalCoach")||(wr(n,Mn,[-.65,3.5,-1.6],[0,4.47,-3.2],.035),wr(n,Mn,[0,4.47,-3.2],[.65,3.5,-4.3],.035),q(n,Mn,0,4.48,-3.2,1.15,.05,.18,!1));let h=[{z:-61,d:0},{z:-26,d:11},{z:-26,d:6},{z:45,d:20},{z:45,d:8},{z:90,d:13},{z:90,d:3},{z:45,d:13},{z:45,d:8},{z:-26,d:20},{z:-26,d:6},{z:-61,d:11}],f=h.reduce((d,p)=>d+p.d,0);return{g:n,doors:s,wheels:r,route:h,total:f,clock:42,h:t,stopped:!1,station:null,eta:0,velocity:0,z:0,heading:1}}function cS(i,e){i.clock=(i.clock+e)%i.total;let t=i.clock,n=i.route[0],s=n;for(let l=1;l<i.route.length&&(s=i.route[l],!(t<=s.d));l++)t-=s.d,n=s;let r=i.z,a=Math.min(1,t/s.d),o=a*a*(3-2*a);i.z=n.z+(s.z-n.z)*o,i.velocity=(i.z-r)/Math.max(e,.001),i.stopped=n.z===s.z&&Math.abs(s.z-45)<1||n.z===s.z&&Math.abs(s.z+26)<1,i.station=i.stopped?s.z>0?"Dadar":"Andheri":null,i.g.position.z=i.z;for(let l of i.doors)l.obj.position.z+=(l.base+(i.stopped?l.side*.64:0)-l.obj.position.z)*Math.min(1,e*4);for(let l of i.wheels)l.rotation.x+=i.velocity*e*3.9;i.etas={};for(let[l,c]of[["Dadar",45],["Andheri",-26]]){let u=0;for(;u<i.total;){let h=(i.clock+u)%i.total,f=i.route[0],d=!1;for(let p=1;p<i.route.length;p++){let x=i.route[p];if(h<=x.d){d=f.z===x.z&&x.z===c;break}h-=x.d,f=x}if(d)break;u+=1}i.etas[l]=Math.ceil(u)}i.eta=i.etas.Dadar}function K0(i){let e=Ho("Rickshaw",i,2370092);if(e)return e;let t=Ai(i);Oe(t,et,ai,0,.66,0,1.23,.73,2.25),Oe(t,et,Uh,0,1.05,.57,1.18,.8,1),Oe(t,et,ai,0,1.65,-.2,1.34,.4,1.9),Oe(t,et,Aa,0,1.43,.94,1.03,.55,.035);for(let s of[-1,1]){q(t,Uh,s*.62,1.42,-.85,.075,.8,.08),q(t,ai,s*.64,1.22,-.11,.065,.64,.96);let r=yt(t,ai,s*.59,.29,-.61,.29,.18);r.rotation.z=Math.PI/2}let n=yt(t,ai,0,.29,.89,.28,.18);return n.rotation.z=Math.PI/2,q(t,Xo,0,.7,1.15,.28,.17,.07),t}function hS(i){let e=Ho("CityBus",i,10174519);if(e)return e;let t=Ai(i);Oe(t,et,Z0,0,1.44,0,2.15,2.6,6.9),Oe(t,et,kh,0,2.85,0,2.1,.3,6.9);for(let n of[-1.082,1.082])for(let s=0;s<5;s++)q(t,Ra,n,2.1,-2.5+s*1.22,.035,.91,1.05,!1);q(t,Ra,0,2.18,3.46,1.79,1,.04,!1),Xt(t,"CITY BUS","\u092E\u0941\u0902\u092C\u0908",0,2.86,3.5,1.13,.28,0,"#e1d6b7","#702a28");for(let n of[-1.02,1.02])for(let s of[-2.27,2.27]){let r=yt(t,ai,n,.44,s,.43,.22);r.rotation.z=Math.PI/2}return t}function uS(i,e){let t=e%9===4||e%9===7?Pd[4]:e%9===5?Pd[5]:Pd[[0,1,0,2,0,3][e%6]],n=Dt("Pigeon",i,0,0,0,t.scale,0,t.t),s={seed:e*1.83+.37,phase:e*.71,species:t.name,land:e<14,home:Ld[e%Ld.length],cx:-40+e*37%80,cz:-30+e*53%60,rad:12+e*7%18,alt:(t.name==="crow"?13:8)+e%5*1.3,spd:(t.name==="crow"?.11:.17)+e%4*.015,dir:e%2?1:-1,walk:{x:0,z:0,tx:0,tz:0,t:0}};if(n){let u=[n.getObjectByName("Wing0"),n.getObjectByName("Wing1")];if(u.every(Boolean))return{g:n,wings:u,...s};n.removeFromParent()}let r=Ai(i),a=me(t.t["Pigeon plumage"]),o=me(t.t["Wing feathers"]);Bt(r,a,0,0,0,.1,.09,.2,!1),Bt(r,a,0,.06,.145,.073,.074,.077,!1);let l=Oe(r,new sa(.025,.075,9),Uh,0,.06,.232);l.rotation.x=Math.PI/2;let c=[];for(let u of[-1,1]){let h=Ai(r,u*.06,0,0),f=Bt(h,o,u*.185,0,-.025,.23,.025,.13,!1);f.rotation.y=u*.27,c.push(h)}return Bt(r,o,0,0,-.22,.081,.026,.14,!1),{g:r,wings:c,...s}}function fS(i,e,t){let n=Ai(i,e,0,t);yt(n,hn,0,1.65,0,.055,3.3),q(n,ai,0,3.38,0,.34,.86,.28);let s=[];for(let r=0;r<3;r++){let a=We([9122349,9206065,3570248][r],{emissive:[16724764,16763952,3276628][r],emissiveIntensity:.03});Bt(n,a,0,3.66-r*.27,.17,.11,.11,.042,!1),Bt(n,a,0,3.66-r*.27,-.17,.11,.11,.042,!1),s.push(a)}return s}function dS(i){let e=i.city,t=[];for(let r of[-8,8])for(let a of[-8,8])t.push({m:fS(e,r,a),axis:r*a>0?"x":"z"});let n=me(5658447),s=me(9664100);for(let r=-75;r<=75;r+=10)if(Math.abs(r)>13)for(let a of[-7.07,7.07]){q(e,n,r,.071,a,.64,.045,.35,!1);for(let o=0;o<6;o++)q(e,ai,r-.24+o*.095,.1,a,.035,.014,.29,!1)}for(let[r,a,o]of[[-74,10.4,Math.PI],[-14,-10.55,0],[18,11.1,Math.PI],[39,10.4,Math.PI],[-38,37,Math.PI]]){let l=Ai(e,r,.25,a);if(l.rotation.y=o,Dt("VendorCart",l)){Xt(l,"\u0924\u093E\u091C\u093C\u093E \u092B\u0932","FRESH FRUIT",0,2.14,.81,2.35,.42,0,"#e0b99a","#54392b");continue}q(l,Fh,0,.5,0,1.7,1,.75),q(l,kh,0,1.04,0,1.85,.1,.91);for(let c of[-1,1])yt(l,Mn,c*.8,1.72,0,.035,1.48);Oe(l,et,Z0,0,2.45,0,1.98,.14,1.2);for(let c=0;c<8;c++)Bt(l,me(c%2?13805382:9083198),-.65+c%4*.42,1.19,c>3?.23:-.13,.13,.12,.13,!1);Xt(l,"\u0924\u093E\u091C\u093C\u093E \u092B\u0932","FRESH FRUIT",0,1.91,.6,1.59,.38,0,"#f3d4aa","#54392b")}for(let r of[-48,-39,-30,-21])for(let a=0;a<3;a++){let o=34.3+a*.35;q(e,s,r,.32,o,.65,.55,.29),q(e,Fh,r,.64,o,.72,.04,.33)}for(let r of[-52,-28,24,48,68]){let a=Ai(e,r,0,-10.6);yt(a,Ia,0,3.25,0,.085,6.5),q(a,Mn,0,5.8,0,1.03,.09,.09),r<68&&wr(e,ai,[r,5.8,-10.6],[r+20,5.8,-10.6],.018)}for(let r of[-54,-50,-46,-42,-38]){let a=32.8;wr(e,Mn,[r,2.9,a],[r+2,2.8,a],.015);for(let o=0;o<3;o++)q(e,me([8821638,14003850,8427433][o]),r+.2+o*.56,2.56,a,.44,.55,.025,!1)}return t}function pS(i){for(let e of i.stores.filter(t=>t.type==="cafe")){let t=e.room.group,n=e.room.w,s=e.room.d,r=n/2-2.7,a=s/2-3;for(let o=0;o<8;o++){let l=yt(t,kh,r-.85+o%4*.2,1.29+Math.floor(o/4)*.15,a-.32,.075,.14);q(t,Mn,r-.85+o%4*.2,1.4+Math.floor(o/4)*.15,a-.32,.08,.025,.08,!1)}Oe(t,et,Aa,r+1.03,1.68,a,1.12,.75,.75,!1);for(let o=0;o<3;o++)Bt(t,me(12552779),r+.71+o*.3,1.35,a,.13,.085,.16,!1);Xt(t,"FRESH \u2022 BREWED","ESPRESSO  \xB7  LATTE  \xB7  FILTER",0,2.1,s/2-.15,5.3,.83,Math.PI,"#3e3328","#e7d6b5");for(let o of[-n*.26,n*.13])for(let l of[-3.8,.4,4.6]){wr(t,ai,[o,3.88,l],[o,2.66,l],.013);let c=Oe(t,new sa(.33,.31,24,1,!0),me(5588797),o,2.6,l);c.rotation.z=Math.PI,Bt(t,We(16768704,{emissive:16763004,emissiveIntensity:1.25}),o,2.51,l,.1,.06,.1,!1),yt(t,me(5058071),o,.995,l,.086,.023,!1)}}}function j0(i,e=new Set,t=new Set){i.updateMatrixWorld(!0);let n=new Map,s=new Qe().copy(i.matrixWorld).invert(),r=i.position.x===0;function a(o){if(!e.has(o)){if(o.isMesh&&!Array.isArray(o.material)&&!t.has(o.material)&&!o.material.transparent&&o.material.type==="MeshStandardMaterial"){let l=o.material,c=r?Math.floor(o.matrixWorld.elements[12]/24)+":"+Math.floor(o.matrixWorld.elements[14]/24):"room",u=[c,o.geometry.uuid,l.color.getHexString(),l.roughness,l.metalness,l.map?.uuid||"",l.bumpMap?.uuid||"",l.emissive?.getHexString()||"",l.emissiveIntensity,o.castShadow,o.receiveShadow].join(":"),h=n.get(u)||[];h.push(o),n.set(u,h)}for(let l of o.children)a(l)}}a(i);for(let o of n.values()){if(o.length<4)continue;let l=o[0],c=new os(l.geometry,l.material,o.length);c.castShadow=l.castShadow,c.receiveShadow=l.receiveShadow;for(let u=0;u<o.length;u++)c.setMatrixAt(u,new Qe().multiplyMatrices(s,o[u].matrixWorld)),o[u].removeFromParent();c.instanceMatrix.needsUpdate=!0,c.computeBoundingSphere(),i.add(c)}}function mS(i){let e=(a,o,l)=>{let c=document.createElement("canvas");c.width=128,c.height=512;let u=c.getContext("2d");u.fillStyle=o,u.fillRect(0,0,128,512);for(let f=0;f<64;f++)for(let d=0;d<8;d++){let p=Math.random()<.32;u.fillStyle=p?"rgba(255,226,160,"+(.55+Math.random()*.4)+")":l,u.fillRect(4+d*15.5,4+f*8,11,5)}let h=new An(c);return h.colorSpace=dt,h.wrapS=h.wrapT=En,h},t=[["#6f7f8c","rgba(40,60,80,.9)"],["#b9b2a6","rgba(50,62,70,.85)"],["#3d4a57","rgba(90,130,160,.8)"],["#d8d2c4","rgba(70,80,90,.8)"]].map(([a,o])=>{let l=e(0,a,o);return new Ie({map:l,emissiveMap:l,emissive:16777215,emissiveIntensity:.18,roughness:.35,metalness:.35})}),n=new Ie({color:5922659,roughness:.8}),s=0,r=(a,o)=>{let l=30+s*53%110,c=10+s*17%9,u=10+s*29%9,h=t[s%t.length].clone();h.map=h.map.clone(),h.map.repeat.set(Math.max(1,c/10),Math.max(1,l/40)),h.map.needsUpdate=!0,h.emissiveMap=h.map;let f=new _e(new xt(c,l,u),[h,h,n,n,h,h]);if(f.position.set(a,l/2,o),f.userData.noCollider=!0,i.add(f),s%3===0){let d=new _e(new sn(.15,.15,6,6),n);d.position.set(a,l+3,o),i.add(d)}s++};for(let a=-70;a<=150;a+=19)for(let o of[-82,-104,-128,80,102,126])r(a+a*7%5,o+a*3%7);for(let a=-60;a<=60;a+=18)for(let o of[100,122,146])r(o+a*5%6,a)}function J0(i,e){mS(e.city),e.rail=lS(e.city),e.signals=dS(e),e.birds=Array.from({length:24},(h,f)=>uS(e.city,f)),e.roadSurfaces=e.city.children.filter(h=>h.isMesh&&h.scale.x>=14&&h.scale.y<=.055&&h.material?.map&&h.position.y<.04).map(h=>h.material),e.weather={mode:"auto",wet:0},e.traffic.push({g:K0(e.city),axis:"x",dir:1,u:-52,lane:-3.25,speed:4,len:2.7},{g:K0(e.city),axis:"z",dir:-1,u:52,lane:3.25,speed:3.8,len:2.7},{g:hS(e.city),axis:"x",dir:-1,u:64,lane:3.25,speed:3.7,len:7});let t=750,n=new Float32Array(t*6);for(let h=0;h<t;h++){let f=(Math.random()-.5)*28,d=Math.random()*15,p=(Math.random()-.5)*28;n.set([f,d,p,f+.065,d+.48,p+.025],h*6)}let s=new Et;s.setAttribute("position",new $t(n,3));let r=new lr(s,new Ds({color:12243685,transparent:!0,opacity:.35}));r.frustumCulled=!1,r.visible=!1,i.add(r),e.rain=r,pS(e);let a=e.stores.find(h=>h.id==="naawExperience"),o=a.room.group;Xt(o,"NAAW MATERIAL STUDIO","HOLD \u2022 ROTATE \u2022 INSPECT",0,.62,3.02,2.7,.42,Math.PI,"#8c2424","#fbf3e8");for(let h=0;h<3;h++){if(a.items[h][3])continue;let f=jo(a.items[h][2],1.4,!1);f.position.set(-1.14+h*1.14,1.37,4.5),o.add(f)}let l=new Un;for(let h=0;h<Ki.length;h++){let f=Ki[h],d=-7.65+h%5*3.82,p=h<5?2.83:1.18,x=a.room.d/2-.23,g=q(o,Fh,d,p,x-.035,1.6,1.45,.08);g.userData.noCollider=!0;let m=l.load(f.photos[0]);m.colorSpace=dt,m.anisotropy=4;let _=new _e(new Wt(1.34,1.3),new Kt({map:m}));_.position.set(d,p,x-.089),_.rotation.y=Math.PI,_.userData.noCollider=!0,o.add(_),Xt(o,f.name,"",d,p-.84,x-.12,1.8,.25,Math.PI,"#25342b","#f1e7d5")}Xt(o,"OFFICIAL NAAW CATALOG","Product photography \u2022 wearnaaw.com",0,3.77,a.room.d/2-.12,8.1,.5,Math.PI,"#26372e","#eee3d4"),a.room.points.push({id:"naaw-gallery",label:"Official NAAW catalog",sub:"View every shoe photo and inspect a 3D sample",kind:"catalog",x:a.room.cx-5.1,z:8.2,store:a.id}),e.traffic.forEach(h=>{h.vel=h.speed,h.len||=3.6}),N0(e);let c=new Set([e.rail.g,...e.traffic.map(h=>h.g),...e.vehicles.map(h=>h.g),...e.npcs.map(h=>h.g),...e.birds.map(h=>h.g)]),u=new Set([...e.roadSurfaces,...e.signals.flatMap(h=>h.m)]);j0(e.city,c,u);for(let h of e.stores)j0(h.room.group);return e}function $0(i,e,t,n,s){cS(i.rail,e);let r=t%26,a=r<11?"x":r<13?"none":r<24?"z":"none";for(let h of i.signals)h.m[0].emissiveIntensity=a===h.axis?.04:1.2,h.m[1].emissiveIntensity=a==="none"?.95:.03,h.m[2].emissiveIntensity=a===h.axis?1.25:.03;let o=i.traffic;for(let h of o){let f=h.speed,d=h.axis==="x"?s.x:s.z,p=h.axis==="x"?s.z:s.x,x=(d-h.u)*h.dir-(h.len||3.6)*.5;!i.indoor&&Math.abs(p-h.lane)<1.2&&x>-.3&&x<7&&(f=Math.min(f,Math.max(0,(x-.65)*.85)));let g=h.u*h.dir<0&&Math.abs(h.u)<16&&Math.abs(h.u)>7.5,m=8.6+h.len*.5;g&&a!==h.axis&&Math.abs(h.u)<m+3.4&&(f=Math.min(f,Math.max(0,(Math.abs(h.u)-m)*1.3)));{let E=h.g.position,S=h.axis==="x"?h.dir:0,A=h.axis==="x"?0:h.dir;for(let v of[...o,...i.vehicles||[]]){if(v===h||v.axis&&v.axis!==h.axis&&Math.abs(h.u)<9.5)continue;let w=v.g.position,L=w.x-E.x,C=w.z-E.z,N=L*S+C*A,k=Math.abs(L*A-C*S),z=v.axis===h.axis||v.axis===void 0?.95:(v.len||3.6)*.5;if(k>z+.85)continue;let B=N-(h.len||3.6)*.5-(v.axis===h.axis?(v.len||3.6)*.5:1.05);B>-.4&&B<6.5&&(f=Math.min(f,Math.max(0,(B-.35)*.8)))}}h.hazardUntil&&h.hazardUntil>t&&(f=0),h.vel+=(f-h.vel)*Math.min(1,e*4),h.u+=h.dir*h.vel*e;let _=h.axis==="x"?88:66;h.u>_&&(h.u=-_),h.u<-_&&(h.u=_);let M=h.axis==="x"?h.u:h.lane,y=h.axis==="x"?h.lane:h.u;h.g.position.set(M,.04,y),h.g.rotation.y=h.axis==="x"?h.dir>0?Math.PI/2:-Math.PI/2:h.dir>0?0:Math.PI,Sh(h.g,h.vel*e)}for(let h of i.birds){let f=h.seed,d=h.g.position,p,x,g,m=0;if(h.land){let[y,E]=h.home,S=y+Math.sin(f*3.1)*1.6,A=E+Math.cos(f*2.3)*.7,v=Math.hypot(s.x-d.x,s.z-d.z)<3.4||i.traffic.some(C=>Math.hypot(C.g.position.x-d.x,C.g.position.z-d.z)<3)||!(n>390&&n<1110)||(Math.floor(t/150)+Ld.indexOf(h.home))%3!==0;h.fly=(h.fly||0)+((v?1:0)-(h.fly||0))*Math.min(1,e*(v?2.2:.35));let w=h.walk;w.t-=e,w.t<=0&&(w.tx=Math.sin(f+t*.37+Math.random())*1.4,w.tz=Math.cos(f*1.7+t*.29)*.6,w.t=1.5+Math.random()*3),w.x+=(w.tx-w.x)*Math.min(1,e*.8),w.z+=(w.tz-w.z)*Math.min(1,e*.8);let L=t*.5+f;p=S+w.x+Math.sin(L)*h.fly*9,g=A+w.z+Math.cos(L)*h.fly*6,x=.27+h.fly*6.5+(h.fly<.1&&Math.abs(w.tx-w.x)>.05?Math.abs(Math.sin(t*9+f))*.015:0),h.g.rotation.x=h.fly<.1?Math.pow(Math.max(0,Math.sin(t*(h.species==="myna"?5:2.6)+f)),3)*.22:-.15*h.fly,h.g.visible=h.fly<.93,m=h.fly>.08?Math.sin(t*(h.species==="crow"?9:15)+f):0}else{h.g.visible=n>360&&n<1140;let y=t*h.spd*h.dir+f,E=Math.sin(t*.21+f)*.25;p=h.cx+Math.cos(y)*h.rad,g=h.cz+Math.sin(y)*h.rad*.8,x=h.alt+Math.sin(t*.4+f)*1.2,h.g.rotation.z=-h.dir*.28+E*.2,h.g.rotation.x=0,m=Math.sin(t*(h.species==="crow"?.6:1.1)+f)>(h.species==="crow"?-.1:.35)?Math.sin(t*2+f)*.12:Math.sin(t*(h.species==="crow"?8:13)+f)}let _=p-d.x,M=g-d.z;Math.hypot(_,M)>.004&&(h.g.rotation.y=Math.atan2(_,M)),d.set(p,x,g);for(let y=0;y<2;y++)h.wings[y]&&(h.wings[y].rotation.z=(y?1:-1)*m*.75)}let l=i.weather.mode,c=l==="rain"||l==="auto"&&Math.floor(t/75)%4===2;i.weather.wet+=(Number(c)-i.weather.wet)*Math.min(1,e*.65);for(let h of i.roadSurfaces)h.roughness=.77-i.weather.wet*.45,h.metalness=i.weather.wet*.17;let u=i.rain;if(u.visible=i.weather.wet>.1&&!i.indoor,u.material.opacity=i.weather.wet*.38,u.visible){u.position.set(s.x,.18,s.z);let h=u.geometry.attributes.position;for(let f=0;f<h.count;f+=2){let d=h.getY(f)-e*11;d<0&&(d+=15),h.setY(f,d),h.setY(f+1,d+.48)}h.needsUpdate=!0}}var Ia,Mn,ai,Uh,Z0,kh,Fh,Ai,wr,Pd,Ld,Q0=yn(()=>{qn();va();_d();Ko();Nh();Ia=me(9209722),Mn=me(7106671,.42,.7),ai=me(2566699),Uh=me(14792522),Z0=me(9318447),kh=me(14866109),Fh=me(8479302),Ai=(i,e=0,t=0,n=0)=>{let s=new Ge;return i.add(s),s.position.set(e,t,n),s},wr=(i,e,t,n,s=.025)=>{let r=new P(...t),a=new P(...n),o=r.clone().add(a).multiplyScalar(.5),l=yt(i,e,o.x,o.y,o.z,s,r.distanceTo(a),!1);return l.quaternion.setFromUnitVectors(new P(0,1,0),a.sub(r).normalize()),l};Pd=[{name:"pigeon",scale:1,t:{"Pigeon plumage":7568513,"Wing feathers":5002846,"Iridescent pigeon neck":5074016,"Bird feet":11563114}},{name:"pigeon",scale:.97,t:{"Pigeon plumage":9080722,"Wing feathers":6120038,"Iridescent pigeon neck":5918578,"Bird feet":11563114}},{name:"pigeon",scale:1.02,t:{"Pigeon plumage":6249048,"Wing feathers":4143672,"Iridescent pigeon neck":4418138,"Bird feet":10840162}},{name:"pigeon",scale:.98,t:{"Pigeon plumage":13617858,"Wing feathers":11117723,"Iridescent pigeon neck":10134426,"Bird feet":12614258}},{name:"crow",scale:1.28,t:{"Pigeon plumage":1579291,"Wing feathers":987154,"Iridescent pigeon neck":6119524,"Bird feet":2105376}},{name:"myna",scale:.82,t:{"Pigeon plumage":6965811,"Wing feathers":2760472,"Iridescent pigeon neck":1775380,"Bird feet":14201402}}],Ld=[[-60,8.9],[-38,9.2],[14,-31],[22,-42],[12,30.5],[-20,-8.9],[40,9.1],[-70,-8.8]]});function eg(){let i=null,e,t,n,s,r,a=!1,o=0,l=0;function c(h,f){let d=i.createBuffer(1,3*i.sampleRate,i.sampleRate),p=d.getChannelData(0);for(let _=0;_<p.length;_++)p[_]=Math.random()*2-1;let x=i.createBufferSource(),g=i.createBiquadFilter(),m=i.createGain();return x.buffer=d,x.loop=!0,g.type="lowpass",g.frequency.value=h,m.gain.value=f,x.connect(g).connect(m).connect(e),x.start(),{g:m,f:g}}function u(h,f,d,p="sine",x=1){if(!i||!a)return;let g=i.createOscillator(),m=i.createGain(),_=i.currentTime;g.type=p,g.frequency.setValueAtTime(h,_),g.frequency.exponentialRampToValueAtTime(h*x,_+f),m.gain.setValueAtTime(.001,_),m.gain.linearRampToValueAtTime(d,_+.035),m.gain.exponentialRampToValueAtTime(.001,_+f),g.connect(m).connect(e),g.start(),g.stop(_+f+.02)}return{get enabled(){return a},async toggle(){if(!i){let h=window.AudioContext||window.webkitAudioContext;if(!h)return!1;i=new h,e=i.createGain(),e.gain.value=0,e.connect(i.destination),n=c(170,.12),s=c(1500,.017),r=c(1050,0)}return await i.resume(),a=!a,e.gain.setTargetAtTime(a?.4:0,i.currentTime,.12),a},step(h,f,d,p){if(!a||!i)return;l+=h;let x=f.indoor?.type==="cafe",g=!f.indoor,m=f.rail,_=Math.min(...f.traffic.map(y=>Math.hypot(y.g.position.x-d.x,y.g.position.z-d.z))),M=Math.hypot(m.g.position.x-d.x,m.g.position.z-d.z);n.g.gain.setTargetAtTime(g?.045+Math.max(0,1-_/18)*.2+(p?.phase==="ride"?.2:Math.max(0,1-M/30)*.09):.012,i.currentTime,.2),s.g.gain.setTargetAtTime(g?.014+f.weather.wet*.2:.009,i.currentTime,.2),r.g.gain.setTargetAtTime(x&&Math.sin(l*.6)>.5?.1:0,i.currentTime,.3),l>o&&(o=l+3+Math.random()*7,x?(u(830,.13,.045,"sine",.75),u(1190,.1,.025,"sine",.8)):g&&_<10&&Math.random()<.55?(u(310,.28,.065,"triangle",.93),u(412,.28,.035,"triangle",.95)):g&&(u(1750,.22,.025,"sine",1.45),setTimeout(()=>u(2430,.12,.019,"sine",.78),170)),(p?.phase==="ride"||M<12&&Math.abs(m.velocity)>1)&&u(83,.65,.06,"triangle",.75))},door(){u(440,.18,.05,"sine",.55)},crash(h=1){u(70,.55,.16*h,"sawtooth",.4),u(140,.3,.1*h,"square",.5),setTimeout(()=>u(1900,.18,.03,"triangle",.7),90)},horn(){u(392,.35,.07,"square",1),u(494,.35,.05,"square",1)},hit(){u(160,.12,.08,"square",.6)},pickup(){u(220,.09,.04,"sine",1.05)}}}var tg=yn(()=>{});function Bh(i=14042420){let e=new Ge,t=new Ie({color:i,roughness:.35,metalness:.3}),n=new Ie({color:1842204,roughness:.8}),s=new Ie({color:14277081,metalness:.9,roughness:.2}),r=new Ie({color:2761760,roughness:.7}),a=(o,l,c,u,h,f=0,d=0)=>{let p=new _e(o,l);return p.position.set(c,u,h),p.rotation.set(f,0,d),p.castShadow=!0,e.add(p),p};for(let o of[-.62,.6]){let l=a(new di(.2,.065,10,24),n,0,.27,o,0,0);l.rotation.y=Math.PI/2;let c=a(new sn(.1,.1,.1,16),s,0,.27,o,0,Math.PI/2)}return a(new ls(.2,.7,6,14),t,0,.48,-.18,Math.PI/2),a(new xt(.34,.1,.62),r,0,.72,-.25),a(new xt(.3,.5,.12),t,0,.62,.42,-.25),a(new sn(.025,.025,.7,8),s,0,1,.5,0,Math.PI/2),a(new sn(.075,.075,.06,16),new Ie({color:16774872,emissive:16773312,emissiveIntensity:.6}),0,.95,.6,Math.PI/2),a(new xt(.06,.6,.06),s,0,.7,.5,-.3),e}function sg(i){let e=document.createElement("canvas");e.width=256,e.height=256;let t=e.getContext("2d");t.fillStyle=i.color,t.fillRect(0,0,256,256),t.fillStyle="#fff",t.font="bold 44px system-ui",t.textAlign="center",t.fillText(i.name.split(" ")[0].toUpperCase(),128,120),t.font="bold 30px system-ui",t.fillText(i.name.split(" ")[1]?.toUpperCase()||"",128,168);let n=new An(e);n.colorSpace=dt;let s=new Ie({map:n,roughness:.6}),r=new _e(new xt(.46,.42,.42),s);return r.castShadow=!0,r}function rg(i){let e=document.createElement("div");e.style.cssText="position:fixed;inset:0;z-index:60;background:#05070a;display:flex;flex-direction:column;align-items:center;justify-content:center;font-family:system-ui;color:#fff",e.innerHTML='<div style="font-size:13px;letter-spacing:.2em;opacity:.7">'+Oh+'</div><canvas width="420" height="640" style="max-width:94vw;max-height:76vh;border-radius:14px;background:#2b2f33;touch-action:none"></canvas><div style="margin-top:10px;display:flex;gap:10px"><button data-a="l" style="padding:14px 26px;font-size:20px;border-radius:12px">\u25C0</button><button data-a="x" style="padding:14px 18px;border-radius:12px">Exit</button><button data-a="r" style="padding:14px 26px;font-size:20px;border-radius:12px">\u25B6</button></div><div style="font-size:12px;opacity:.6;margin-top:6px">A/D or \u2190 \u2192 to switch lanes \xB7 Esc to quit</div>',document.body.append(e);let t=e.querySelector("canvas"),n=t.getContext("2d"),s=1,r=[],a=0,o=0,l=260,c=!0,u=+localStorage.getItem("playbox-best")||0,h,f=performance.now(),d=0,p=y=>70+y*140,x=y=>{y.code==="ArrowLeft"||y.code==="KeyA"?s=Math.max(0,s-1):y.code==="ArrowRight"||y.code==="KeyD"?s=Math.min(2,s+1):y.code==="Escape"?m():!c&&(y.code==="Space"||y.code==="Enter")&&g(),y.stopPropagation(),y.preventDefault()};function g(){r=[],a=0,o=0,l=260,c=!0,s=1}function m(){cancelAnimationFrame(h),removeEventListener("keydown",x,!0),e.remove(),i?.(Math.floor(u))}e.querySelectorAll("button").forEach(y=>y.onclick=()=>{let E=y.dataset.a;E==="l"?s=Math.max(0,s-1):E==="r"?s=Math.min(2,s+1):m(),!c&&E!=="x"&&g()}),addEventListener("keydown",x,!0);function _(y,E,S,A){n.save(),n.translate(y,E),A?(n.fillStyle="#1d1d1d",n.fillRect(-36,-52,72,104),n.fillStyle="#f2c91c",n.fillRect(-34,-50,68,58),n.fillStyle="#2a6b3a",n.fillRect(-34,8,68,40)):(n.fillStyle=S,n.beginPath(),n.roundRect(-34,-56,68,112,14),n.fill(),n.fillStyle="rgba(160,200,230,.8)",n.fillRect(-26,-36,52,22),n.fillRect(-26,20,52,18)),n.restore()}function M(y){let E=Math.min(.05,(y-f)/1e3);f=y,h=requestAnimationFrame(M),n.fillStyle="#34383c",n.fillRect(0,0,420,640),n.fillStyle="#c9c2b2",n.fillRect(0,0,14,640),n.fillRect(406,0,14,640),a+=E;let S=a*l%80;n.fillStyle="#e9e3d4";for(let A of[140,280])for(let v=-80+S;v<640;v+=80)n.fillRect(A-3,v,6,40);if(c){o+=E*10,l+=E*6,d-=E,d<=0&&(d=Math.max(.45,1.2-a*.01),r.push({l:Math.floor(Math.random()*3),y:-70,c:["#d64534","#2f6db5","#e8e8e8","#262626","#3f7d4b"][Math.floor(Math.random()*5)]}));for(let A of r)A.y+=l*E;r=r.filter(A=>A.y<720),r.some(A=>A.l===s&&Math.abs(A.y-560)<100)&&(c=!1,u=Math.max(u,o),localStorage.setItem("playbox-best",Math.floor(u)))}for(let A of r)_(p(A.l),A.y,A.c,!1);_(p(s),560,"",!0),n.fillStyle="#fff",n.font="bold 22px system-ui",n.fillText("MUMBAI RUSH",18,34),n.font="16px system-ui",n.fillText("Score "+Math.floor(o)+"   Best "+Math.floor(u),18,58),c||(n.fillStyle="rgba(0,0,0,.6)",n.fillRect(0,250,420,140),n.fillStyle="#fff",n.font="bold 30px system-ui",n.textAlign="center",n.fillText("TAKKAR!",210,300),n.font="16px system-ui",n.fillText("Space / \u25C0 \u25B6 to play again",210,340),n.textAlign="left")}h=requestAnimationFrame(M)}function ag(i,e,t=[]){let n=[...t.map(r=>({...r,me:!0}))],s=i.filter(r=>!r.indoor&&r.name).slice(0,40);for(let r=0;r<s.length;r++){let a=s[r],o=a.lastRoutine||"evening",l=ng[o]||ng.evening,c=l[(Math.floor(e/45)+r)%l.length],u=gS[a.targetId]||"",h=(r*37+Math.floor(e))%180+2;n.push({who:a.name,role:a.role,text:c+(u?" \xB7 @ "+u:""),ago:h<60?h+"m":Math.floor(h/60)+"h",likes:(a.seed*13|0)%97+3,id:a.id})}return n.slice(0,18)}var Zo,ig,Jo,Dd,Oh,gS,ng,Nd=yn(()=>{qn();Zo=[{id:"khaana",name:"Khaana Express",color:"#d64534",menu:[["Vada pav combo",90,18,3,6],["Chicken biryani",320,40,4,12],["Paneer thali",260,38,6,10],["Masala dosa",150,26,4,8],["Margherita pizza",420,36,1,12]]},{id:"swaad",name:"Swaad Now",color:"#f08a1c",menu:[["Pav bhaji",180,30,3,10],["Butter chicken + naan",380,42,3,12],["Veg hakka noodles",210,28,2,9],["Cold coffee",140,12,0,8],["Gulab jamun (4 pc)",120,10,0,9]]}],ig=[["Bike",49,1.9],["Auto",89,1.4],["Cab",199,1.1]],Jo="SawaariGo",Dd="Chaupal",Oh="PlayBox 5";gS={coffee1:"Arabian Bean",coffee2:"Local Grounds",coffee3:"Harbour Roast",mall1:"Mumbai Central Plaza",mall2:"Westside Galleria",naawSneakers:"NAAW Sneakers",naawExperience:"NAAW Experience Centre",bazaarCentre:"Dadar Shopping Centre",station:"Dadar station",park:"the park",seafront:"Sea promenade"},ng={commute:["Local mein aaj bhi jagah nahi mili \u{1F605}","Traffic ne aaj phir late kara diya","Morning commute, earphones in \u{1F3A7}"],work:["Kaam full on chal raha hai","Meeting pe meeting...","Aaj ka target almost done \u2705"],lunch:["Lunch break! Kuch tasty mila","Dabba time \u{1F371}","Vada pav break, best break"],shopping:["Thodi shopping ho gayi \u{1F6CD}\uFE0F","Naye NAAW sneakers try kiye, mast fit!","Window shopping bas \u{1F604}"],evening:["Sunset dekha aaj, Mumbai \u2764\uFE0F","Chai aur dost, bas aur kya chahiye","Evening walk done"],return:["Ghar pahunch gaye, ab aaram","Long day, ab chill"],home:["Ghar pe hi hoon aaj"]}});function yS(i){if(!Ud.has(i)){let e=_S.load(i);e.colorSpace=dt,e.anisotropy=8,Ud.set(i,e)}return Ud.get(i)}function Qo(i,e,t,n,s,r,a,o=0,l=!1,c=.18){let u=yS(e),h=new Ie({map:u,alphaTest:l?.5:0,side:ln,roughness:.7,emissive:16777215,emissiveMap:u,emissiveIntensity:c}),f=new _e(new Wt(r,a),h);return f.position.set(t,n,s),f.rotation.y=o,f.userData.noCollider=!0,f.castShadow=!1,i.add(f),f}function vS(i,e,t,n,s){let r=new Ge;r.position.set(t,0,n),r.rotation.y=s,i.add(r);let a=We(9184292,{roughness:.5}),o=We(16513008,{emissive:16774108,emissiveIntensity:.55,roughness:.9}),l=We(1907997,{metalness:.7,roughness:.3}),c=new Ie({color:13624296,transparent:!0,opacity:.16,roughness:.05,metalness:.2,depthWrite:!1}),u=(d,p,x,g,m,_,M)=>{let y=new _e(Td,d);return y.position.set(p,x,g),y.scale.set(m,_,M),y.castShadow=!0,y.receiveShadow=!0,r.add(y),y};u(a,0,.3,0,1.7,.6,.7),u(o,0,1.35,-.33,1.62,1.5,.04),u(o,0,2.1,0,1.7,.06,.7);for(let d of[-.84,.84])u(l,d,1.35,0,.04,1.55,.7);u(l,0,2.13,.34,1.72,.05,.04),u(l,0,.6,.34,1.72,.04,.04);let h=new _e(new Wt(1.64,1.5),c);h.position.set(0,1.35,.35),h.userData.noCollider=!0,r.add(h),e.forEach((d,p)=>{let x=p?.4:-.4,g=new _e(new sn(.2,.22,p?.32:.18,24),We(15920355,{roughness:.6}));if(g.position.set(x,.6+(p?.16:.09),-.02),r.add(g),d?.[3]){let m=Rh(d[3],.3);m.position.set(x,.6+(p?.32:.18),-.02),m.rotation.y=Math.PI/2+(p?-.5:.5),r.add(m)}});let f=Qo(r,"assets/naaw/logo-red.png",0,1.85,-.3,.7,.7*429/853,0,!0,.2);return r}function MS(i,e,t,n){let s=t.path,r=s==="lux",a=s==="poor",o=r?14:a?8:11,l=r?12:a?8:10,c={id:"home-"+t.id,homeOf:t.id,x:t.x,z:t.z,label:t.label+" \xB7 Your home",sub:"Home",kind:"homeRoom",type:"home",district:t.district,from:0,to:24,width:o,depth:l,items:[],theme:7032378,staff:""},u=-260-n*40,h=0,f=new Ge;f.position.set(u,0,h),i.add(f),f.visible=!1,c.room={group:f,cx:u,cz:h,w:o,d:l,rects:[],points:[],shoppers:[],enter:{x:u,z:h-l/2+1.4}};let d=c.room,p=br(r?"#d9d2c6":"#9c7a5a",r?"tile":"dirt");p.repeat.set(4,4),q(f,We(r?14867407:11109731,{map:p,roughness:r?.35:.7}),0,-.06,0,o,.12,l,!1),q(f,me(15854819),0,3.06,0,o,.12,l,!1);let x=me(r?15327699:a?10466216:14205861,.9);for(let[J,Q,re,ge]of[[0,l/2,o,.2],[-o/2,0,.2,l],[o/2,0,.2,l]])q(f,x,J,1.5,Q,re,3,ge);q(f,x,-o/4-.6,1.5,-l/2,o/2-1.2,3,.2),q(f,x,o/4+.6,1.5,-l/2,o/2-1.2,3,.2),q(f,x,0,2.6,-l/2,2.4,.8,.2);let g=Ta(512,256,(J,Q,re)=>{let ge=J.createLinearGradient(0,0,0,re);ge.addColorStop(0,"#8fc0e0"),ge.addColorStop(1,"#f3d9b5"),J.fillStyle=ge,J.fillRect(0,0,Q,re);for(let ye=0;ye<26;ye++){let Ke=14+Math.random()*30,vt=40+Math.random()*150;J.fillStyle="rgba(60,70,85,"+(.5+Math.random()*.4)+")",J.fillRect(ye*20,re-vt,Ke,vt)}r&&(J.fillStyle="#5a969b",J.fillRect(0,re-30,Q,30))}),m=new _e(new Wt(r?4.2:2.2,1.5),new Kt({map:g}));m.position.set(0,1.7,l/2-.11),m.rotation.y=Math.PI,f.add(m),q(f,me(3881787),0,1.7,l/2-.12,(r?4.2:2.2)+.12,1.62,.04,!1);let _=new ii(16770756,r?40:24,16,1.4);_.position.set(0,2.8,0),f.add(_);let M=We(r?9077112:a?8085061:5204602,{roughness:.95}),y=-o/2+2.2,E=.5;Oe(f,et,M,y,.25,E,2.4,.5,.95),Oe(f,et,M,y,.72,E-.38,2.4,.6,.25);for(let J of[-1,1])Oe(f,et,M,y+J*1.12,.5,E,.22,.5,.95);for(let J of[-.55,.55])Oe(f,et,We(14472131),y+J,.58,E+.05,1,.16,.75);Yn(d.rects,u+y,h+E,2.7,1.1),oi(f,d.points,c.id+"-sofa","Sofa","Chill karo, aaram",y,E+1.25,"sofa");let S=new _e(new Wt(3,2),We(9184292,{roughness:1}));S.rotation.x=-Math.PI/2,S.position.set(y,.005,E+1.6),f.add(S);let A=l/2-.5;q(f,We(2827810,{roughness:.6}),y,.3,A,2.2,.6,.45);let v=q(f,We(855826,{roughness:.2,metalness:.4}),y,1.3,A+.05,1.9,1.1,.06),w=new _e(new Wt(1.82,1.02),new Kt({map:Ta(512,288,(J,Q,re)=>{let ge=J.createLinearGradient(0,0,Q,re);ge.addColorStop(0,"#14324a"),ge.addColorStop(1,"#521f2a"),J.fillStyle=ge,J.fillRect(0,0,Q,re),J.fillStyle="#fff",J.font="bold 44px system-ui",J.textAlign="center",J.fillText("PlayBox 5",Q/2,re/2),J.font="22px system-ui",J.fillText("Press E to play Mumbai Rush",Q/2,re/2+42)})}));w.position.set(y,1.3,A+.02),w.rotation.y=Math.PI,f.add(w);let L=new Ge;L.position.set(y+.75,.66,A-.02),f.add(L),Oe(L,et,We(15987699,{roughness:.3}),0,.14,0,.1,.32,.24),Oe(L,et,We(1118481,{roughness:.3}),0,.14,0,.06,.3,.2);let C=new Ge;C.position.set(y,.47,E+1.2),f.add(C),Oe(C,et,We(1710618,{roughness:.4}),0,0,0,.16,.04,.09);for(let J of[-1,1])Oe(C,et,We(1710618,{roughness:.4}),J*.07,-.005,.03,.05,.04,.08);q(f,We(7032378,{roughness:.5}),y,.22,E+1.2,1.1,.44,.6),Yn(d.rects,u+y,h+E+1.2,1.2,.7),Yn(d.rects,u+y,h+A,2.3,.6),oi(f,d.points,c.id+"-console","PlayBox 5","Game khelo: Mumbai Rush",y+1.3,A-1.1,"console");let N=o/2-1.6,k=l/2-1.8;q(f,We(5981750),N,.25,k,1.8,.5,2.1),Oe(f,et,We(15921128),N,.58,k,1.7,.18,2),Oe(f,et,We(r?9184292:6127510),N,.68,k-.25,1.74,.08,1.3);for(let J of[-.42,.42])Oe(f,et,We(16777215),N+J,.75,k+.75,.6,.14,.36);q(f,We(5981750),N,.75,k+1.03,1.8,1,.08),Yn(d.rects,u+N,h+k,1.9,2.2),oi(f,d.points,c.id+"-bed","Bed","So jao, subah tak",N-1.3,k-.4,"bed");let z=o/2-.6,B=-l/2+2.2;q(f,We(15262682),z,.45,B,1,.9,2.6),q(f,We(3881787,{roughness:.3}),z,.91,B,1.02,.04,2.62),yt(f,We(2236962),z,.95,B-.5,.12,.04),yt(f,We(2236962),z,.95,B-.05,.12,.04),q(f,We(14277081,{metalness:.5,roughness:.3}),z,.95,B+.9,.9,1.9,.7),Yn(d.rects,u+z,h+B,1.1,2.8),oi(f,d.points,c.id+"-kitchen","Kitchen","Khaana banao (\u20B960)",z-1.2,B,"kitchen");for(let[J,Q]of[[-o/2+.5,l/2-.6],[o/2-.5,-l/2+.6]]){yt(f,We(8018500),J,.25,Q,.22,.5);for(let re=0;re<7;re++)Bt(f,bS(Lh),J+Math.sin(re)*.18,.7+re*.08,Q+Math.cos(re)*.18,.18,.22,.18)}let G=new Ge;G.position.set(-o/2+.5,0,-l/2+1.2),f.add(G),q(G,We(7032378),0,.35,0,.4,.7,1.1),Fd.slice(0,3).forEach((J,Q)=>{let re=gs(J[3],.3);re.rotation.y=Math.PI/2,re.position.set(0,.72,-.35+Q*.35),G.add(re)}),Yn(d.rects,u-o/2+.5,h-l/2+1.2,.5,1.2),oi(f,d.points,c.id+"-exit","Exit home","Bahar jao",0,-l/2+.9,"exit");let V={g:new Ge};return f.add(V.g),c.room.staff=V,c}function SS(i){return i/60%24}function og(i,e,t,n){let r=(E,S)=>E+","+S,a=(E,S)=>[Math.round(E/2),Math.round(S/2)],[o,l]=a(e.g.position.x,e.g.position.z),[c,u]=a(t,n),h=(E,S)=>Yo(i.buildingRects,E*2,S*2);function f(E,S){for(let A=0;A<=4;A++)for(let v=-A;v<=A;v++)for(let w=-A;w<=A;w++)if(h(E+v,S+w))return[E+v,S+w];return[E,S]}[o,l]=f(o,l),[c,u]=f(c,u);let d=[{a:o,b:l,c:0,f:Math.hypot(c-o,u-l)}],p=new Map([[r(o,l),0]]),x=new Map,g=new Set,m=null,_=0;for(;d.length&&_++<5e3;){d.sort((A,v)=>v.f-A.f);let E=d.pop(),S=r(E.a,E.b);if(!g.has(S)){if(g.add(S),E.a===c&&E.b===u){m=S;break}for(let[A,v]of[[1,0],[-1,0],[0,1],[0,-1]]){let w=E.a+A,L=E.b+v;if(!h(w,L))continue;let C=r(w,L),N=Math.abs(w*2)<7||Math.abs(L*2)<7?1.4:1,k=E.c+N;k>=(p.get(C)??1/0)||(p.set(C,k),x.set(C,S),d.push({a:w,b:L,c:k,f:k+Math.hypot(w-c,L-u)}))}}}if(!m)return[{x:t,z:n}];let M=[],y=m;for(;y&&y!==r(o,l);){let[E,S]=y.split(",").map(Number);M.push({x:E*2,z:S*2}),y=x.get(y)}return M.reverse(),M.push({x:t,z:n}),M}function TS(i,e){let[t,n,s,r,a,o]=i.profile,l=SS(e),c=i.seed%5*.11;return l<6+c||l>22.3+c?{id:t,activity:"home"}:l<s-1?{id:a,activity:"breakfast"}:l<s?{id:n,activity:"commute"}:l>=12+i.seed%4*.32&&l<13.1+i.seed%4*.32?{id:a,activity:"lunch"}:l<r?i.seed%5===0&&l>=14&&l<16?{id:o,activity:"shopping"}:{id:n,activity:"work"}:l<r+1.7?{id:o,activity:"shopping"}:l<21.25?{id:i.seed%3===0?"seafront":"park",activity:"evening"}:{id:t,activity:"return"}}function zh(i,e,t,n,s=14999248,r=0,a=1){if(vr("CraftSneaker")){let d=jo(s,a,!1);return d.rotation.y=r,d.position.set(e,t,n),i.add(d),d}let o=new Ge;o.position.set(e,t,n),o.rotation.y=r,o.scale.setScalar(a),i.add(o);let l=me(s,.7),c=me(15789538,.85),u=me(s===14999248?4150604:15656919),h=new aa;h.moveTo(-.32,.11),h.lineTo(-.33,.25),h.quadraticCurveTo(-.29,.39,-.19,.39),h.quadraticCurveTo(-.115,.35,-.08,.285),h.quadraticCurveTo(.08,.24,.18,.2),h.quadraticCurveTo(.34,.19,.35,.12),h.lineTo(-.32,.11);let f=new xo(h,{depth:.185,bevelEnabled:!0,bevelSegments:3,steps:1,bevelSize:.038,bevelThickness:.035,curveSegments:12});f.translate(0,0,-.0925),f.rotateY(-Math.PI/2),Oe(o,f,l,0,0,0),Oe(o,et,c,0,.072,0,.29,.144,.73),Oe(o,et,Er,0,.018,0,.27,.032,.69),Oe(o,et,u,0,.195,-.295,.263,.06,.08),Oe(o,et,Er,0,.365,-.17,.14,.022,.14);for(let d=0;d<5;d++)q(o,$o,0,.29-d*.019,-.075+d*.047,.16,.013,.018,!1);for(let d of[-1,1]){let p=q(o,u,d*.128,.196,.025,.013,.034,.14,!1);p.rotation.x=-.25*d}return o}function AS(i,e,t,n=.76){let s=Dt("CafeTable",i,e,0,t);if(s)return s.scale.set(n/.69,1,n/.69),s;yt(i,Hh,e,.74,t,n,.09),yt(i,hn,e,.34,t,.09,.65),yt(i,hn,e,.03,t,.34,.06)}function hg(i,e,t,n=0){let s=Dt("CafeChair",i,e,0,t,1,n);if(s)return s;let r=new Ge;r.position.set(e,0,t),r.rotation.y=n,i.add(r),Oe(r,et,Hh,0,.46,0,.53,.11,.52),Oe(r,et,me(6320220),0,.83,-.21,.5,.52,.08);for(let a of[-.19,.19])for(let o of[-.18,.18])yt(r,hn,a,.22,o,.025,.42)}function ug(i,e,t,n=2.8,s=2.2,r=.52,a=0){let o=new Ge;o.position.set(e,0,t),o.rotation.y=a,i.add(o);let l=Dt("RetailShelf",o);if(l)return l.scale.set(n/2.84,1,r/.58),o;for(let c=.25;c<s;c+=.57)q(o,Hh,0,c,0,n,.08,r);for(let c of[-n/2,n/2])q(o,Pa,c,s/2,0,.06,s,r);return o}function Yn(i,e,t,n,s){i.push({x:e,z:t,w:n,d:s})}function oi(i,e,t,n,s,r,a,o){let l=new _e(new Us(.47,.61,28),new Kt({color:o==="exit"?16766364:10938041,transparent:!0,opacity:.8,side:ln}));l.rotation.x=-Math.PI/2,l.position.set(r,.022,a),i.add(l),e.push({id:t,label:n,sub:s,x:r,z:a,kind:o})}function RS(i,e,t,n){let s=230+n*45,r=0,a=new Ge;a.position.set(s,0,r),i.add(a),a.visible=!1,t.room={group:a,cx:s,cz:r,w:t.width,d:t.depth,rects:[],points:[],shoppers:[]};let o=t.room,l=o.w,c=o.d,u=me(t.theme),h=t.type==="shoe"||t.type==="experience",f=h?me(16118250,.82):xS,d=br("#c6bda8","tile");d.repeat.set(5,6);let p=We(t.type==="experience"?9603192:11577754,{map:d,bumpMap:d,bumpScale:.013,roughness:.72});q(a,p,0,-.06,0,l,.12,c,!1),q(a,me(14801611),0,4.06,0,l,.13,c,!1),q(a,u,0,2,c/2,l,4,.22),q(a,f,-l/2,2,0,.22,4,c),q(a,f,l/2,2,0,.22,4,c);let x=c/-2;q(a,f,-l/4-.7,2,x,l/2-1.4,4,.22),q(a,f,l/4+.7,2,x,l/2-1.4,4,.22),q(a,u,0,3.65,x,3,.7,.25);let g=t.type==="experience"||t.type==="shoe"?"#edf2e6":"#f3e6c8";if(h){t.type==="shoe"?Qo(a,"assets/naaw/logo-white.png",0,3,c/2-.13,3.4,3.4*429/853,Math.PI,!0,.35):Qo(a,"assets/naaw/logo-white.png",0,3.55,-c/2+.14,2,2*429/853,0,!0,.35);for(let S of[-1,1])Qo(a,"assets/naaw/logo-red.png",S*(l/2-.13),3.15,-c*.2,2.2,2.2*429/853,S*-Math.PI/2,!0,.25);q(a,u,0,.06,0,l-.6,.012,.9,!1)}else Xt(a,t.brand,t.type==="experience"?"DESIGN \u2022 TRY \u2022 FEEL THE CITY":t.type==="shoe"?"ORIGINAL SNEAKER RETAIL":t.type==="mall"?"FASHION \xB7 LIFESTYLE \xB7 FOOD":t.type==="cafe"?"FRESHLY BREWED":"LOCAL EVERYDAY ESSENTIALS",0,2.85,c/2-.16,Math.min(l-2,12),1.45,Math.PI,"#273a32",g);for(let S of[-l*.27,0,l*.27])for(let A=-c*.33;A<c*.48;A+=4)q(a,Pa,S,3.83,A,.75,.1,.2,!1),q(a,We(16774361,{emissive:16768926,emissiveIntensity:.8}),S,3.73,A,.3,.13,.18,!1);let m=new ii(16772310,45,22,1.4);m.position.set(0,3.5,0),a.add(m);let _=l/2-2.7,M=c/2-3;Dt("CheckoutCounter",a,_,0,M)||(Oe(a,et,u,_,.6,M,3.6,1.2,1.1),Oe(a,et,Hh,_,1.23,M,3.8,.15,1.25),q(a,Er,_-.65,1.52,M,.55,.45,.12),q(a,Pa,_-.65,1.3,M,.45,.08,.4),q(a,Er,_+.65,1.34,M,.24,.13,.38)),Yn(o.rects,s+_,r+M,3.8,1.3),oi(a,o.points,t.id+"-counter","Checkout","Browse items or buy with game cash",_,M-1.9,"counter"),oi(a,o.points,t.id+"-exit","Exit to street","Return to the neighbourhood",0,x+1.1,"exit");let y=xs(a,{shirt:t.type==="experience"?2372909:7373689,pants:3948604,skin:11828311,hairLong:!0,height:1.03});y.g.position.set(_,0,M+1.15),y.g.rotation.y=Math.PI;let E={...y,name:t.staff,role:t.type==="cafe"?"Barista":t.type==="experience"?"NAAW experience guide":t.type==="shoe"?"NAAW sneaker specialist":"Retail associate",id:t.id+"-staff",indoor:t.id,baseX:s+_,baseZ:r+M+1.15,seed:100+n,say:"",sayUntil:0,local:!0,activity:"Assisting customers"};if(i.attach(y.g),E.g.visible=!1,e.npcs.push(E),t.room.staff=E,t.type==="shoe"||t.type==="experience"){let S=0;for(let A of[-1,1])for(let v=-c*.34;v<c*.35;v+=3.5){let w=ug(a,A*(l/2-1),v,2.9,2.45,.62,Math.PI/2);for(let L of[.38,.95,1.52,2.08])for(let C of[-.93,0,.93]){let N=t.items[S++%t.items.length];if(N[3]){let k=gs(N[3],.6);k.rotation.y=Math.PI/2+.32,k.position.set(C,L+.012,0),w.add(k)}else zh(w,C,L+.04,0,N[2],Math.PI*.5,.85)}Yn(o.rects,s+A*(l/2-1),r+v,.75,3)}for(let A of[-2.7,2.7]){if(Oe(a,et,u,A,.61,0,2.6,1.22,2.2),q(a,$o,A,1.25,0,2.7,.08,2.3),t.items[0][3])for(let[v,w,L]of[[A<0?0:2,-.62,.5],[A<0?1:3,.55,-.7]]){let C=Rh(t.items[v][3],.5);C.position.set(A+w,1.29,0),C.rotation.y=L,a.add(C)}else zh(a,A-.62,1.29,0,t.items[0][2],.2,1.45),zh(a,A+.52,1.29,0,t.items[1][2],-.3,1.45);Yn(o.rects,s+A,r,2.8,2.4)}if(t.type==="experience"){Oe(a,et,$o,-3.5,.4,-4.5,3.7,.8,1.2),q(a,Er,-3.5,.77,-5.05,3.7,.42,.18),Yn(o.rects,s-3.5,r-4.5,3.8,1.3);let A=Dt("ShoeDisplay",a,0,0,4.5,1,0);if(A?A.scale.set(2.1,1,2.4):Oe(a,et,u,0,.65,4.5,2.9,1.3,2.9),t.items[2][3])for(let v=0;v<3;v++){let w=Rh(t.items[v*3][3],.42);w.position.set(-1+v*1,1.33,4.5),w.rotation.y=Math.PI/2+(v-1)*.35,a.add(w)}else zh(a,0,1.33,4.5,t.items[2][2],Math.PI/6,2.25);Yn(o.rects,s,r+4.5,3,3),Xt(a,"NAAW STUDIO","MATERIAL \u2022 COMFORT \u2022 PERSONAL STYLE",-l/2+.15,2.6,3.8,7,1.4,Math.PI/2,"#21352c","#eee6cf"),Xt(a,"wearnaaw.com","INSTAGRAM  @naaw_official",l/2-.15,2.85,-5.5,6.5,1.35,-Math.PI/2,"#20352c","#f4eadb"),oi(a,o.points,t.id+"-online","NAAW online","Website & Instagram",5.2,-5.5,"brand"),oi(a,o.points,t.id+"-experience","Experience table","Try a sneaker, explore materials",0,2,"experience"),oi(a,o.points,t.id+"-try","Try-on lounge","Choose your sneaker size",-3.5,-2.5,"try")}else oi(a,o.points,t.id+"-try","Sneaker display","Inspect and try a pair",0,-2.3,"try")}else if(t.type==="cafe"){for(let S of[-l*.26,l*.13])for(let A of[-3.8,.4,4.6])AS(a,S,A,.7),hg(a,S-.95,A,Math.PI/2),hg(a,S+.95,A,-Math.PI/2),Dt("CoffeeCup",a,S,.78,A)||yt(a,$o,S,.87,A,.1,.22),Yn(o.rects,s+S,r+A,1.5,1.45);for(let S=0;S<3;S++)yt(a,Pa,_-.7+S*.38,1.55,M+.23,.13,.48);if(!Dt("EspressoMachine",a,_-.5,1.31,M+.2,1,Math.PI)){Oe(a,et,Er,_-.5,1.73,M+.38,1.35,.85,.57);for(let S=-.45;S<=.45;S+=.45)yt(a,Pa,_+S,1.3,M-.1,.065,.2)}Xt(a,"COFFEE BAR","Espresso \xB7 filter \xB7 cold brew",_,2.2,c/2-.18,4.8,.85,Math.PI,"#233a30","#f5e4c8"),oi(a,o.points,t.id+"-seat","Window seating","Sit and enjoy a coffee",-l*.26,-1.8,"seat")}else{for(let S of[-1,1])for(let A=-c*.36;A<c*.38;A+=6.4){let v=S*(l/2-3.15);q(a,u,v,1.2,A,.18,2.4,5.5,!1);let w=ug(a,v-S*1,A,4.7,2.3,.85,Math.PI/2);for(let L of[.35,.93,1.51,2.07])for(let C of[-1.7,-.53,.55,1.62]){let N=t.items[Math.abs(Math.floor(C*4+L*10))%t.items.length];Dt("FoldedGarment",w,C,L+.04,0,1,0,{"Clothing tint":N[2]})||Oe(w,et,me(N[2]),C,L+.13,0,.56,.24,.47,!1)}Yn(o.rects,s+v-S,r+A,1,4.9),Xt(a,S===1?"LIFESTYLE":"FASHION",t.type==="market"?"LOCAL GOODS":"RETAIL BAY",v-S*.3,2.9,A,4.2,1,-S*Math.PI/2,"#e1c99d","#26382d")}for(let S of[-3,4])Dt("MallPlanter",a,0,0,S)||(Oe(a,et,$o,0,.48,S,3.4,.96,2.1),yt(a,me(5600845),0,1.35,S,.44,.8),Bt(a,Lh[0],0,1.8,S,.68,.65,.68)),Yn(o.rects,s,r+S,3.5,2.2);oi(a,o.points,t.id+"-browse","Shopping aisle","Browse shops and products",0,-5,"browse")}for(let S=0;S<(t.type==="mall"?5:3);S++){let A=xs(i,{shirt:[10457720,5011314,10382696,6652578,12363654][S],pants:3752511,skin:[10971974,12157276,12684131][S%3],hairLong:S%2===0,build:.95}),v=s+(S%2?1.65:-1.65),w=r-c/2+3+S*2.2;A.g.position.set(v,0,w),A.g.visible=!1;let L={...A,name:["Isha","Ved","Anika","Nirav","Rohan"][S],role:"Customer",id:t.id+"-customer"+S,indoor:t.id,baseX:v,baseZ:w,seed:150+S,activity:"Browsing",say:"",sayUntil:0,local:!0,walkDir:S%2?1:-1};e.npcs.push(L),o.shoppers.push(L)}return o.points.forEach(S=>{S.x+=s,S.z+=r,S.store=t.id}),o.enter={x:s,z:r-c/2+2.4},o.exit={x:s,z:r-c/2+1.1},o}function dg(i,e){let t=e.city,n=We(9207921,{map:br("#8b8378","tile")}),s=me(7830124);for(let a of[-43,56])for(let o of[-38.5,37])q(t,n,a,.05,o,a<0?73:51,.1,4.3,!1),q(t,s,a,.12,o-2.2,a<0?73:51,.14,.2,!1),q(t,s,a,.12,o+2.2,a<0?73:51,.14,.2,!1);for(let a of[-36.5,42,-12.7])q(t,n,a,.045,-25,3.5,.09,38,!1),q(t,n,a,.045,25,3.5,.09,32,!1);for(let a of[-38,37])for(let o of[-66,-36,-14,35,58,77])yt(t,hn,o,2.2,a-1.9,.055,4.4),q(t,hn,o,4.36,a-1.45,.13,.1,.93),q(t,We(16772027,{emissive:16765056,emissiveIntensity:.15}),o,4.25,a-1.02,.36,.11,.6,!1);for(let a of Tr){let o=a.z+(a.z<0?-1.1:1.1),l=a.z<0?1:-1,c=me(a.theme);if(!Dt(a.type==="cafe"?"CafeFront":a.type==="shoe"||a.type==="experience"?"NaawFront":"MallFront",t,a.x,0,o,1,l===1?0:Math.PI)){q(t,c,a.x,1.55,o,6.2,3.1,.4),q(t,Ra,a.x,1.08,o+l*.25,1.75,2.16,.09);for(let d of[-2.02,2.02])q(t,Aa,a.x+d,1.17,o+l*.255,2.05,2.12,.08)}let h=a.type==="shoe"||a.type==="experience";if(Xt(t,a.brand,a.type==="experience"?"EXPERIENCE CENTRE":a.type==="shoe"?"SNEAKER STORE":a.type==="cafe"?"COFFEE SHOP":a.type==="mall"?"MALL & FOOD COURT":"SHOPPING CENTRE",a.x,2.77,o+l*.43,5.95,.52,l===1?0:Math.PI,h?"#8c2424":"#23392f",h?"#fbf6ee":"#f2e7d0"),h){Qo(t,"assets/naaw/logo-patch.jpg",a.x,3.75,o+l*.5,1.9,1.9*578/1024,l===1?0:Math.PI,!1,.3);for(let[d,p]of[[-2.3,0],[2.3,1]])vS(t,[a.items[p],a.items[p+2]],a.x+d,o+l*.62,l===1?0:Math.PI)}let f=new _e(new Us(.52,.66,30),new Kt({color:16764555,side:ln,transparent:!0,opacity:.85}));f.rotation.x=-Math.PI/2,f.position.set(a.x,.27,a.z),t.add(f),RS(i,e,a,Tr.indexOf(a))}let r=[];for(let[a,o,l,c,u,h]of[["bike-poor",-40,5.6,3108277,"Scooter","poor"],["bike-rent1",22,-5.6,14042420,"Scooter","rental"],["bike-rent2",-58,-5.6,15921906,"Scooter","rental"],["bike-rent3",62,5.6,2829099,"Scooter","rental"]]){let f=Bh(c);t.add(f),f.position.set(o,.045,l),f.rotation.y=Math.PI/2,r.push({id:a,g:f,label:u,owner:h,heading:Math.PI/2,speed:0,len:1.9,bike:!0})}for(let[a,o,l,c,u,h]of[["car-lux",-48,-5.2,2108212,"Premium sedan","lux"],["car-rental",48,5.3,14212827,"Luxury SUV","rental"],["car-sport",-66,5.4,9980985,"Sport saloon","rental"],["car-mid",36,-5.3,6122878,"Family hatchback","mid"],["car-rent4",-20,5.3,9184292,"Sport coupe","rental"],["car-rent5",70,-5.3,2047275,"Luxury SUV","rental"],["car-rent6",-74,-5.3,13223096,"Executive sedan","rental"],["car-rent7",4,-5.3,2894892,"Grand tourer","rental"]]){let f=Ph(t,u.includes("SUV")?2:1,c);if(f.position.set(o,.045,l),f.rotation.y=Math.PI/2,u.includes("SUV")?f.scale.set(1.08,1.06,1.12):u.includes("Sport")&&f.scale.set(1.03,.86,1.13),!f.userData.assetName){q(f,Pa,0,.52,1.84,1.1,.27,.05,!1);for(let d=-.41;d<=.42;d+=.17)q(f,Er,d,.52,1.87,.055,.24,.045,!1);q(f,Aa,0,1.49,-.2,1.08,.025,1.3,!1)}r.push({id:a,g:f,label:u,owner:h,heading:Math.PI/2,speed:0,len:3.85})}e.npcs.filter(a=>!a.indoor).forEach((a,o)=>{let l=wS[o];a.profile=l?[l[1],l[2],l[3],l[4],l[5],l[6]]:[lg[o%3],"poorWork",8,17,"coffee2","mall1"],a.activity="Out and about",a.path=[],a.targetId=null,a.idle=0});for(let a=0;a<cg.length;a++){let o=lg[a%3],l=fg(o),c=xs(t,{shirt:[9994076,6650768,7438952,10383464,9080199][a%5],pants:[4543322,3751491,7431767][a%3],skin:[10709581,11829338,12815208,9724740][a%4],hairLong:a%3===1,bag:a%4===0,height:.95+a%4*.033}),u=l.x+(a%5-2)*1.2,h=l.z+(l.z>0?-1:1)*.6;c.g.position.set(u,.24,h),e.npcs.push({...c,id:"living-"+a,name:cg[a],role:["Student","Retail assistant","Office worker","Designer","Resident"][a%5],profile:[o,["station","poorWork","midWork","luxWork"][a%4],8+a%3,15+a%5,["coffee1","coffee2","coffee3"][a%3],["naawExperience","naawSneakers","mall1","mall2","bazaarCentre"][a%5]],baseX:u,baseZ:h,seed:30+a,activity:"Out and about",path:[],targetId:null,say:"",sayUntil:0,idle:0})}return["luxHome","midHome","poorHome"].forEach((a,o)=>{let l=jt.find(c=>c.id===a);l&&Tr.push(MS(i,e,l,o))}),e.stores=Tr,e.vehicles=r,e.indoor=null,e}function el(i,e){for(let t of Tr){let n=t.id===e;t.room.group.visible=n,t.room.staff.g.visible=n,t.room.shoppers.forEach(s=>s.g.visible=n)}return i.indoor=e?ys(e):null,i.city.visible=!e,i.indoor}function Ri(i,e,t){if(!i.indoor)return Yo(i.buildingRects,e,t);let n=i.indoor.room;return Math.abs(e-n.cx)>n.w/2-.45||Math.abs(t-n.cz)>n.d/2-.45?!1:!n.rects.some(s=>Math.abs(e-s.x)<s.w/2+.35&&Math.abs(t-s.z)<s.d/2+.35)}function kd(i){return i.indoor?i.indoor.room.points:jt}function pg(i,e,t,n,s,r,a){if(e.indoor){if(i.indoor?.id!==e.indoor)return e.g.visible=!1,0;let E=ys(e.indoor);if(e.g.visible=!e.walkDir||Gh(E,t)&&(Math.floor(t/75)+e.seed)%5!==0,!e.g.visible)return 0;if(r)return e.activity="Talking to you",0;if(e.local&&e.walkDir&&e.sayUntil<a){let S=e.g.position.z+e.walkDir*.54*n;if(Ri(i,e.g.position.x,S)&&Math.abs(S-e.baseZ)<2.8)return e.g.position.z=S,e.g.rotation.y=e.walkDir>0?0:Math.PI,.54;e.walkDir*=-1}return 0}if(!e.profile)return e.g.visible=!0,0;let o=TS(e,t);if(r)return e.g.visible=!0,e.activity="Talking to you",0;let l=fg(o.id);if(!l)return 0;e.activity=ES[o.activity];let c=l.x+(e.seed%5-2)*.65,u=l.z+(l.z>=0?-1:1)*.55,h=e.g.position;if(e.targetId!==o.id&&(e.targetId=o.id,e.path=og(i,e,c,u),e.lastRoutine=o.activity,e.idle=0),Math.hypot(h.x-c,h.z-u)<1.05||!e.path.length){if(e.g.visible=o.activity!=="home",o.activity==="home")return 0;let E=a*.12+e.seed;if(o.activity==="shopping"||o.activity==="lunch"){let S=c+Math.sin(E)*1.02,A=u+Math.cos(E)*.55;if(Yo(i.buildingRects,S,A)){let v=S-h.x,w=A-h.z,L=Math.hypot(v,w);if(L>.08)return h.x+=v/L*Math.min(L,n*.37),h.z+=w/L*Math.min(L,n*.37),e.g.rotation.y=Math.atan2(v,w),.37}}return 0}if(e.g.visible=!0,e.sayUntil>a)return 0;let d=e.path[0],p=d.x-h.x,x=d.z-h.z,g=Math.hypot(p,x);if(g<.3)return e.path.shift(),0;let m=.9+e.seed%4*.1,_=Math.min(g,n*m),M=h.x+p/g*_,y=h.z+x/g*_;return Yo(i.buildingRects,M,y)?(h.x=M,h.z=y,e.g.rotation.y=Math.atan2(p,x),m):(e.idle+=n,e.idle>2&&(e.path=og(i,e,c,u),e.idle=0),0)}var Er,Hh,$o,Pa,xS,Fd,_S,Ud,OT,bS,Tr,ys,Gh,La,lg,wS,cg,ES,fg,mg=yn(()=>{qn();va();Nh();Ad();Go();Nd();Ko();Er=me(2172963),Hh=me(10912088),$o=me(15524812),Pa=me(10855322,.35,.65),xS=me(12760996),Fd=[["NAAW Zari Red",3299,11024947,"naaw-zari-red"],["NAAW Neelkanth",3499,1976387,"naaw-neelkanth"],["NAAW Rooh",3299,12619122,"naaw-rooh"],["NAAW Kantha Blue",2999,2042436,"naaw-kantha-blue"],["NAAW Kantha Tan",2999,9788220,"naaw-kantha-tan"],["NAAW Kantha Olive Green",2999,4145443,"naaw-kantha-olive-green"],["NAAW Kantha Chocolate Brown",2999,4732205,"naaw-kantha-chocolate-brown"],["NAAW Zari Denim",3299,3227730,"naaw-zari-denim"],["NAAW Zari Mocha Brown",3299,5914676,"naaw-zari-mocha-brown"],["NAAW Chikankari Purple",3299,4008555,"naaw-chikenkadi-purple"]],_S=new Un,Ud=new Map;OT={"naaw-zari-red":245/118,"naaw-neelkanth":275/134,"naaw-rooh":264/128,"naaw-kantha-blue":282/119,"naaw-kantha-tan":230/116,"naaw-kantha-olive-green":255/113,"naaw-kantha-chocolate-brown":246/124,"naaw-zari-denim":242/113,"naaw-zari-mocha-brown":245/112,"naaw-chikenkadi-purple":242/114};bS=i=>i[Math.floor(Math.random()*i.length)],Tr=[{id:"naawSneakers",x:-25,z:-10.4,label:"NAAW Sneakers",sub:"Sneaker retail store",kind:"store",district:"Bandra West",type:"shoe",from:10,to:22,width:16,depth:19,brand:"NAAW",theme:9184292,staff:"Zoya",items:Fd},{id:"naawExperience",x:52,z:-10.4,label:"NAAW Experience Centre",sub:"Try \xB7 design \xB7 discover",kind:"store",district:"BKC",type:"experience",from:10,to:22,width:21,depth:24,brand:"NAAW EXPERIENCE",theme:9184292,staff:"Aisha",items:Fd},{id:"coffee1",x:-66,z:-10.6,label:"Arabian Bean Coffee",sub:"Espresso & speciality coffee",kind:"store",district:"Bandra West",type:"cafe",from:7,to:23,width:14,depth:16,brand:"ARABIAN BEAN",theme:7099205,staff:"Ananya",items:[["Espresso",110,6705221],["Cappuccino",180,12423008],["Iced coffee",210,13349788],["Veg sandwich",160,11444340]]},{id:"coffee2",x:14.5,z:11.4,label:"Local Grounds Caf\xE9",sub:"Filter coffee \xB7 breakfast",kind:"store",district:"Dadar",type:"cafe",from:6,to:22,width:14,depth:15,brand:"LOCAL GROUNDS",theme:4615254,staff:"Riya",items:[["Filter coffee",65,5584935],["Masala chai",30,8478787],["Idli plate",95,14865590],["Cold brew",175,8679513]]},{id:"coffee3",x:70,z:-10.5,label:"Harbour Roast",sub:"Coffee & bakery",kind:"store",district:"Lower Parel",type:"cafe",from:7,to:23,width:14,depth:16,brand:"HARBOUR ROAST",theme:4349031,staff:"Dev",items:[["Americano",135,5981749],["Latte",190,14269588],["Croissant",135,14394985],["Mocha",210,8675658]]},{id:"mall1",x:70,z:11.1,label:"Mumbai Central Plaza",sub:"Shopping mall \xB7 food court",kind:"store",district:"Lower Parel",type:"mall",from:10,to:22,width:28,depth:30,brand:"MUMBAI CENTRAL PLAZA",theme:5599606,staff:"Kunal",items:[["Casual T-shirt",599,8755370],["Jeans",1499,5535115],["Sunglasses",499,4276542],["Food court meal",250,13280101]]},{id:"mall2",x:-65,z:11.4,label:"Westside Galleria Mall",sub:"Fashion \xB7 lifestyle \xB7 cinema",kind:"store",district:"Mumbai seafront",type:"mall",from:10,to:22,width:28,depth:30,brand:"WESTSIDE GALLERIA",theme:6708096,staff:"Mira",items:[["Cotton shirt",999,13090219],["Canvas bag",749,9868409],["Cinema ticket",280,14207397],["Food court thali",160,14199143]]},{id:"bazaarCentre",x:-25,z:11.25,label:"Dadar Shopping Centre",sub:"Everyday essentials \xB7 local shops",kind:"store",district:"Dadar",type:"market",from:8,to:22,width:22,depth:21,brand:"DADAR SHOPPING CENTRE",theme:9333317,staff:"Nilesh",items:[["Grocery bag",320,10984047],["Cotton socks",120,14275013],["Umbrella",250,7765646],["Phone charger",399,13222061]]}];jt.push(...Tr);ys=i=>Tr.find(e=>e.id===i),Gh=(i,e)=>e/60>=i.from&&e/60<i.to,La=()=>{let i=new Date(Date.now()+198e5);return{minutes:i.getUTCHours()*60+i.getUTCMinutes()+i.getUTCSeconds()/60,date:i.toISOString().slice(0,10)}};lg=["luxHome","midHome","poorHome"],wS=[["Anita Tai","poorHome","chai",6,15,"bazaarCentre","park"],["Rafiq","poorHome","poorWork",8,18,"coffee2","bazaarCentre"],["Meera","luxHome","luxWork",9,18,"coffee1","naawExperience"],["Vikram","midHome","station",8,17,"coffee2","mall1"],["Kabir","poorHome","poorWork",9,17,"chai","mall2"],["Neha","midHome","midWork",9,18,"coffee3","naawSneakers"],["Sameer","poorHome","poorWork",8,16,"coffee2","bazaarCentre"],["Pooja","luxHome","luxWork",10,18,"coffee1","naawExperience"],["Aarav","luxHome","luxWork",9,17,"coffee1","mall2"],["Sana","midHome","station",8,15,"coffee3","naawSneakers"],["Deepak","poorHome","station",7,19,"chai","mall1"],["Reena","midHome","midWork",10,19,"coffee3","mall1"],["Ishaan","poorHome","poorWork",8,17,"coffee2","bazaarCentre"],["Arjun","midHome","midWork",9,18,"coffee3","mall1"],["Farah","midHome","station",8,15,"coffee2","naawExperience"]],cg=["Nikhil","Priya","Omkar","Mansi","Zain","Tara","Sahil","Nisha","Aman","Ira","Yusuf","Simran","Jay","Avni","Rohan","Zara"],ES={home:"At home",commute:"On the way to work",breakfast:"Getting breakfast",work:"Working",lunch:"Lunch break",shopping:"Visiting shops",evening:"Evening walk",return:"Heading home"},fg=i=>jt.find(e=>e.id===i)});var h2=Qg(()=>{qn();va();_d();F0();Q0();Nh();tg();Go();Nd();Ko();Ko();mg();var le=i=>document.getElementById(i),bt=(i,e)=>le(i).classList.toggle("hidden",!e),On={lux:{title:"Luxury life",area:"Bandra West",home:"luxHome",work:"luxWork",money:2e5,wage:5400,rent:2330,job:"Brand strategist",desc:"A sea-view home, career in BKC, and expensive responsibilities."},mid:{title:"Middle-class life",area:"Andheri",home:"midHome",work:"midWork",money:35e3,wage:1600,rent:767,job:"Office executive",desc:"A rented apartment, commuting, work and family responsibilities."},poor:{title:"Low-income life",area:"Dharavi",home:"poorHome",work:"poorWork",money:2800,wage:690,rent:277,job:"Shop assistant",desc:"A modest room, small budget, community and room to grow."}},St=i=>"\u20B9"+Math.round(i).toLocaleString("en-IN"),Ci=(i,e=0,t=100)=>Math.min(t,Math.max(e,i)),li=i=>String(i).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),Cg="mumbai-3d-life-v1",In=null;try{In=JSON.parse(localStorage.getItem(Cg)||"null"),On[In?.path]||(In=null)}catch{}var Ws="mid",D=null,mt=null,kn=0,Pn=!1,Sn=!1,ot=null,tl=!0,Rr="third",un=null,Tt=new Set,Da=null,bn=Math.PI/2,sl=.13,vs=0,gg,Od=0,Bd=0,Vh=0,Cn=0,xg=3,qt,Qt,xn,H,gn,qd,Gn,Vt=null,ht=null,rl={distance:0,clear:!0,blocked:!1},qs=eg(),Xs={x:0,y:0},nl=matchMedia("(pointer: coarse)").matches;/[?&]qa\b/.test(location.search)&&(window.__qa={get world(){return H},get state(){return D},get camera(){return xn},get boom(){return rl},get driving(){return mt},keys:()=>Tt});var tA=new P,an=new P,nA=new P,iA=new P,Na=new Map,CS=le("labels");function Wh(i,e,t=!1,n=""){let s=document.createElement("div");s.className="world-label"+(t?" marker "+n:"");let r=document.createElement("div");r.className="say hidden";let a=document.createElement("span");a.textContent=e,s.append(r,a),CS.append(s);let o={el:s,bubble:r,title:a};return Na.set(i,o),o}async function IS(){try{qt=new ph({antialias:!0,alpha:!1,powerPreference:"high-performance"}),qt.setPixelRatio(Math.min(window.devicePixelRatio,nl?1:1.35)),qt.setSize(innerWidth,innerHeight),qt.shadowMap.enabled=!0,qt.shadowMap.autoUpdate=!1,qt.shadowMap.needsUpdate=!0,qt.shadowMap.type=_c,qt.toneMapping=Ro,qt.toneMappingExposure=1.04,qt.outputColorSpace=dt,le("viewport").append(qt.domElement)}catch(r){console.error(r),bt("fatal",!0);return}Qt=new as,Qt.background=new Ae(12111306),Qt.fog=new $a(10266536,.009),xn=new Jt(58,innerWidth/innerHeight,.065,420),qd=new ur(14083563,7628378,1.2),Qt.add(qd),gn=new Gi(16768704,3.15),gn.position.set(-30,58,27),gn.castShadow=!0,gn.shadow.mapSize.set(nl?1024:2048,nl?1024:2048),gn.shadow.camera.left=-28,gn.shadow.camera.right=28,gn.shadow.camera.top=28,gn.shadow.camera.bottom=-28,gn.shadow.camera.near=1,gn.shadow.camera.far=165,gn.shadow.normalBias=.022,gn.shadow.bias=-15e-5,Qt.add(gn),Qt.add(gn.target);let i=new ga(qt),e=new Ah;Qt.environment=i.fromScene(e,.045).texture,Qt.environmentIntensity=.46,e.dispose(),i.dispose(),le("newGame").disabled=!0,le("loadProgress").textContent="Loading Blender model packs\u2026",await A0((r,a)=>{le("loadProgress").textContent="Loading Blender model packs "+r+"/"+a}),le("loadProgress").textContent="Building city\u2026",Gn=Y0(Qt.environment),H=J0(Qt,dg(Qt,H0(Qt))),e2();for(let r of H.npcs)Wh(r.id,r.name);for(let r of jt)Wh(r.id,r.label,!0,r.kind);for(let r of H.stores)for(let a of r.room.points)Wh(a.id,a.label,!0,a.kind);for(let r of H.vehicles)Wh(r.id,r.label,!0,"vehicle");H.player.g.position.set(-43,.24,-10.4),H.player.g.rotation.y=bn,ji(),qt.domElement.addEventListener("pointerdown",r=>{r.button===0&&(Da={x:r.clientX,y:r.clientY},qt.domElement.setPointerCapture(r.pointerId))}),qt.domElement.addEventListener("pointermove",r=>{if(!Da)return;let a=r.clientX-Da.x,o=r.clientY-Da.y;if(Da={x:r.clientX,y:r.clientY},Vt){Gn.rotate(a,o);return}ht||(bn-=a*.0055,sl=Ci(sl+o*.004,-.25,.66))});for(let r of["pointerup","pointercancel","lostpointercapture"])qt.domElement.addEventListener(r,()=>Da=null);qt.domElement.addEventListener("wheel",r=>{Vt&&(r.preventDefault(),le("inspectZoom").value=Gn.zoom(Gn.getZoom()+r.deltaY*.0015))},{passive:!1}),qt.domElement.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("resize",()=>{xn.aspect=innerWidth/innerHeight,xn.updateProjectionMatrix(),qt.setSize(innerWidth,innerHeight)}),PS(),le("newGame").disabled=!1,le("loadProgress").textContent=bh().errors.length?"Some 3D models could not load; fallback geometry enabled.":"",bt("loadProgress",bh().errors.length>0),new URLSearchParams(location.search).has("qa")&&c2();let t=new To,n=0;function s(){requestAnimationFrame(s);let r=Math.min(.045,t.getDelta());Lg(r),(++n%(nl?4:3)===0||Vt)&&(qt.shadowMap.needsUpdate=!0),Vt?(Gn.step(r,innerWidth,innerHeight),qt.render(Gn.scene,Gn.camera)):qt.render(Qt,xn)}s()}function PS(){le("pathGrid").innerHTML=Object.entries(On).map(([s,r])=>'<button class="path-card '+(s===Ws?"active":"")+'" data-path="'+s+'"><strong>'+r.title+"</strong><b>"+St(r.money)+"</b><small>"+r.desc+"</small></button>").join(""),document.querySelectorAll("[data-path]").forEach(s=>s.onclick=()=>{Ws=s.dataset.path,document.querySelectorAll("[data-path]").forEach(a=>a.classList.toggle("active",a===s)),le("newGame").textContent="Start "+On[Ws].title.toLowerCase();let r=jt.find(a=>a.id===On[Ws].home);H.player.g.position.set(r.x+2.2,.24,r.z),bn=Math.PI/2,ji()}),le("newGame").textContent="Start "+On[Ws].title.toLowerCase(),le("newGame").onclick=()=>{let s=le("name").value.trim()||"Player";In?Nt("Start a new life?","This replaces your locally saved character.",[["Start new",()=>_g(s),!0],["Cancel",nt]]):_g(s)},In&&bt("continueGame",!0),le("continueGame").onclick=()=>LS(),document.addEventListener("keydown",s=>{if(Vt&&!(s.target.matches&&s.target.matches("input,textarea"))){let r=s.code,a={ArrowLeft:[-28,0],KeyA:[-28,0],ArrowRight:[28,0],KeyD:[28,0],ArrowUp:[0,-28],KeyW:[0,-28],ArrowDown:[0,28],KeyS:[0,28]}[r];if(a){Gn.rotate(a[0],a[1]),s.preventDefault();return}if(r==="Equal"||r==="NumpadAdd"||r==="Minus"||r==="NumpadSubtract"){let o=Gn.zoom(Gn.getZoom()+(r==="Minus"||r==="NumpadSubtract"?.15:-.15));le("inspectZoom").value=o,s.preventDefault();return}}if(Pn&&!ot&&!(s.target.matches&&s.target.matches("input,textarea"))&&/^Key[A-Z]$/.test(s.code)){Xh=(Xh+s.code.slice(3)).slice(-10);for(let r in Og)if(Xh.endsWith(r)){Xh="",Bg(r);break}}if(s.code==="Space"&&Pn&&!Sn&&!ot&&!mt&&!Vt&&Vs===0&&!(s.target.matches&&s.target.matches("input,textarea"))&&(il=3.3,D&&(D.energy=Ci(D.energy-.3))),s.target.matches("input,textarea")){s.code==="Escape"&&(s.target.blur(),ot&&Yh());return}if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space","KeyW","KeyA","KeyS","KeyD"].includes(s.code)&&s.preventDefault(),!s.repeat&&(Tt.add(s.code),!!Pn)){if(Vt){(s.code==="Escape"||s.code==="KeyE")&&Xd();return}if(ht){s.code==="Escape"&&ht.phase==="waiting"&&Kd();return}s.code==="KeyE"&&vg(),s.code==="KeyF"&&jd(),s.code==="KeyV"&&Mg(),s.code==="KeyM"&&Eg(),s.code==="KeyP"&&!s.target.matches?.("input,textarea")&&al(),s.code==="Escape"&&(ot?Yh():Sn?nt():bg())}}),document.addEventListener("keyup",s=>Tt.delete(s.code)),window.addEventListener("blur",()=>Tt.clear()),document.querySelectorAll("[data-move]").forEach(s=>{let r=s.dataset.move;s.onpointerdown=a=>{a.preventDefault(),s.setPointerCapture(a.pointerId),Tt.add(r)};for(let a of["pointerup","pointercancel","lostpointercapture"])s.addEventListener(a,()=>Tt.delete(r))});let i=le("joystick"),e=le("joystickKnob"),t=null;function n(s){let r=i.getBoundingClientRect(),a=(s.clientX-r.left-r.width/2)/(r.width*.39),o=(s.clientY-r.top-r.height/2)/(r.height*.39),l=Math.max(1,Math.hypot(a,o));Xs={x:a/l,y:-o/l},e.style.transform="translate("+Xs.x*35+"px,"+-Xs.y*35+"px)"}i.onpointerdown=s=>{s.preventDefault(),t=s.pointerId,i.setPointerCapture(s.pointerId),n(s)},i.onpointermove=s=>{s.pointerId===t&&n(s)};for(let s of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(s,()=>{t=null,Xs={x:0,y:0},e.style.transform="translate(0,0)"});le("audioToggle").onclick=async()=>{le("audioToggle").textContent=await qs.toggle()?"\u266A Sound on":"\u266A Sound off"},le("inspectClose").onclick=Xd,le("inspectZoom").oninput=s=>Gn.zoom(Number(s.target.value)),le("inspectSole").onclick=()=>Gn.sole(),le("inspectGrip").onclick=()=>Gn.grip(),le("inspectTry").onclick=()=>{Vt&&(H.player.shoeMat.color.setHex(Vt[2]),Vt[3]&&wa(H.player,Vt[3]),at("mood",3),Ut("Inspected and tried a sample sneaker"),Xd(),$e("Sample sneaker tried on"))},le("railCancel").onclick=Kd,le("touchInteract").onclick=vg,le("driveButton").onclick=jd,le("camera").onclick=Mg,le("mapButton").onclick=Eg,le("journal").onclick=n2,le("phoneButton")&&(le("phoneButton").onclick=al),le("pause").onclick=bg,le("closeChat").onclick=Yh,le("voice").onclick=()=>{tl=!tl,le("voice").textContent=tl?"\u{1F50A} Voice on":"\u{1F50A} Voice",tl&&ot?.last&&Ng(ot.last)},le("chatForm").onsubmit=s=>{s.preventDefault();let r=le("chatInput");r.value.trim()&&Ug(r.value.trim()),r.value=""}}function _g(i){let e=On[Ws],t=jt.find(s=>s.id===e.home),n=La();D={name:i,path:Ws,cash:e.money,day:1,time:n.minutes,clockMode:"live",liveDate:n.date,inventory:[],inside:null,lastStreet:null,rentals:{},energy:87,health:85,mood:75,skill:20,level:1,jobDay:0,earned:0,spent:0,debt:0,friends:{},log:[],x:t.x+2.2,z:t.z,visits:[],chats:0},bn=Math.PI/2,Ig(),Ut("A new life begins in "+e.area+". Walk toward a person to say hello.")}function LS(){D={...In,friends:In.friends||{},log:In.log||[],visits:In.visits||[],debt:In.debt||0,clockMode:In.clockMode||"live",liveDate:In.liveDate||La().date,inventory:In.inventory||[],rentals:In.rentals||{},inside:In.inside||null},Ws=D.path,Ig(),$e("Welcome back, "+D.name)}function Ig(){if(ht=null,Vt=null,bt("railRide",!1),bt("inspection",!1),Sn=!1,Pn=!0,ot=null,mt=null,kn=0,D.inside&&!ys(D.inside)&&(D.inside=null),!Number.isFinite(D.x)||!Number.isFinite(D.z)){let e=jt.find(t=>t.id===On[D.path].home);D.x=e.x,D.z=e.z,D.inside=null}el(H,D.inside),D.clockMode==="live"&&Jh(),bt("modal",!1),bt("start",!1),bt("conversation",!1),Tt.clear(),H.player.g.position.set(D.x,D.inside?0:.24,D.z),!D.inside&&(Math.hypot(D.x-12,D.z-35)<4||Math.hypot(D.x-10.8,D.z+36)<4)&&(bn=-Math.PI/2),H.player.g.rotation.y=bn;let i=D.inventory?.filter(e=>e.equipped).pop();i&&(H.player.shoeMat.color.setHex(i.color),i.slug&&wa(H.player,i.slug)),ji(),Ft(),Kn(),$e("Welcome, "+D.name+"!")}function Kn(){if(D){D.x=H.player.g.position.x,D.z=H.player.g.position.z;try{In=JSON.parse(JSON.stringify(D)),localStorage.setItem(Cg,JSON.stringify(In))}catch{}}}function Ut(i){D&&(D.log.unshift("Day "+D.day+" \xB7 "+i),D.log=D.log.slice(0,70),Kn())}function $e(i){le("notify").textContent=i,le("notify").classList.add("show"),clearTimeout(gg),gg=setTimeout(()=>le("notify").classList.remove("show"),2900)}function DS(i){let e=Math.floor(i%1440);return String(Math.floor(e/60)).padStart(2,"0")+":"+String(e%60).padStart(2,"0")}function Jh(){if(!D||D.clockMode!=="live")return;let i=La();if(D.liveDate&&D.liveDate!==i.date){let e=Math.min(30,Math.max(0,Math.round((Date.parse(i.date)-Date.parse(D.liveDate))/864e5)));for(let t=0;t<e;t++)Pg()}D.liveDate=i.date,D.time=i.minutes}function Ii(i){if(D){if(D.clockMode==="live"){Jh(),Ft();return}for(D.time+=i;D.time>=1440;)D.time-=1440,Pg();Ft()}}function Pg(){D.day++;let i=On[D.path].rent,e=Math.min(i,D.cash);D.cash-=e,D.spent+=e,D.debt+=i-e,D.energy=Ci(D.energy-8),Ut("Daily rent and essentials "+St(i)+(i>e?" \xB7 "+St(i-e)+" unpaid":" charged")),$e("Day "+D.day+" \xB7 Household costs "+St(i))}function Ms(i){return i<0&&D.cash<-i?($e("Not enough cash."),!1):(D.cash+=i,i>0?D.earned+=i:D.spent-=i,!0)}function at(i,e){D[i]=Ci((D[i]||0)+e)}function Ft(){if(!D)return;le("day").textContent=D.day,le("clock").textContent=DS(D.time),le("clockMode").textContent=D.clockMode==="live"?"LIVE IST":"90\xD7 TIME",le("cash").textContent=St(D.cash);for(let a of["energy","health","mood"])le(a+"Val").textContent=Math.round(D[a]),le(a+"Bar").style.width=Ci(D[a])+"%",le(a+"Bar").style.background=D[a]<30?"#f4a195":D[a]<55?"#ffca8b":"#a1e8b7";bt("naawLinks",H.indoor?.id==="naawExperience");let i=On[D.path],e=H.indoor||NS();le("district").textContent=(e?.district||i.area).toUpperCase(),le("location").textContent=H.indoor?.label||e?.label||"Mumbai streets";let t=jt.find(a=>a.id===i.work),n=jt.find(a=>a.id===i.home),s=Math.round(Math.hypot(H.player.g.position.x-t.x,H.player.g.position.z-t.z)),r=H.indoor?["Explore "+H.indoor.label,"Walk to a display, checkout, or person. E to interact."]:mt?["Driving \xB7 "+mt.label,"W/S accelerate and brake \xB7 A/D steer \xB7 F exit"]:D.waypoint?(a=>[a.label,Math.round(Math.hypot(H.player.g.position.x-a.x,H.player.g.position.z-a.z))+" m away \xB7 Follow the blue map marker."])(jt.find(a=>a.id===D.waypoint)||t):D.jobDay===D.day?["Explore after work","Talk to neighbours, get food, or rest at "+n.label+"."]:["Go to work",t.label+" \xB7 "+s+" m away. Follow the green map marker."];le("objectiveTitle").textContent=r[0],le("objectiveText").textContent=r[1],le("career").textContent=i.job+" \xB7 Skill "+Math.round(D.skill)+"% \xB7 Level "+D.level}function NS(){let i=H.player.g.position,e=1/0,t=null;for(let n of jt){let s=Math.hypot(i.x-n.x,i.z-n.z);s<e&&(e=s,t=n)}return e<26?t:null}function jh(i,e,t){let n=Math.atan2(Math.sin(e-i),Math.cos(e-i));return i+n*t}var Ar=0,qh=[];function US(i,e,t){let n=!1;for(let s of H.npcs){if(!s.g.visible||s.indoor)continue;let r=s.g.position;if(Math.hypot(r.x-e,r.z-t)<2.4){n=!0;let o=r.x-e,l=r.z-t,c=Math.hypot(o,l)||1,u=r.x+o/c*.09,h=r.z+l/c*.09;ba(H,Ri,u,h,.22,!1)&&(r.x=u,r.z=h),(!s.say||s.sayUntil<Cn)&&(s.say=["Arre dekh ke chala!","Oye! Horn toh maar!","Bhai aaram se!","Dhyan se chala na!"][Math.floor(Math.random()*4)],s.sayUntil=Cn+2.6)}}return n&&Math.abs(kn)>2&&qs.horn?.(),n}function FS(i,e){let t=Cn;if(i.lastCrash&&t-i.lastCrash<1.2)return;i.lastCrash=t,i.damage=(i.damage||0)+e,Ar=Math.min(.6,.12+e*.035),qs.crash?.(Math.min(1.4,e/7));let n=H.traffic.find(r=>r.g.position.distanceTo(i.g.position)<5.2);n&&(n.hazardUntil=t+6,n.vel=0);let s=i.g.children[0];s&&i.damage>8&&(s.rotation.z=Math.min(.05,(i.damage-8)*.004),s.scale.z=Math.max(.95,1-(i.damage-8)*.002));for(let r=0;r<6;r++){let a=new _e(new Hn(.25,8,6),new Ie({color:7829367,transparent:!0,opacity:.55,depthWrite:!1}));a.position.copy(i.g.position).add(new P(Math.sin(i.heading)*1.9+(Math.random()-.5),.9,Math.cos(i.heading)*1.9+(Math.random()-.5))),a.userData.noCollider=!0,Qt.add(a),qh.push({m:a,life:2.2+Math.random()})}if(D){let r=Math.round(Math.min(25,e*1.6));D.health=Ci(D.health-r),D.mood=Ci(D.mood-6);let a=n?1500:e>7?800:0;a&&D.cash>=a&&(D.cash-=a),$e(n?"Accident! Doosri gaadi se takkar, \u20B91,500 bharpai di. Health -"+r:"Takkar ho gayi! Gaadi ko nuksaan hua. Health -"+r)}}function kS(i){Ar=Math.max(0,Ar-i*1.4),Ar>0&&xn.position.add(new P((Math.random()-.5)*Ar,(Math.random()-.5)*Ar,(Math.random()-.5)*Ar));for(let e=qh.length-1;e>=0;e--){let t=qh[e];t.life-=i,t.m.position.y+=i*.9,t.m.scale.multiplyScalar(1+i*.7),t.m.material.opacity=Math.max(0,t.life*.25),t.life<=0&&(Qt.remove(t.m),t.m.geometry.dispose(),t.m.material.dispose(),qh.splice(e,1))}}function OS(){let i=H.player.g.position,e=[];for(let t of H.npcs){if(!t.g.visible||t===ot?.npc||(H.indoor?t.indoor!==H.indoor.id:t.indoor))continue;let n=t.g.position;Math.abs(n.x-i.x)<3&&Math.abs(n.z-i.z)<3&&e.push({x:n.x,z:n.z,r:.27})}if(!H.indoor)for(let t of $h){if(!t.g.visible)continue;let n=t.g.position;Math.abs(n.x-i.x)<3&&Math.abs(n.z-i.z)<3&&Math.abs(n.y-i.y)<2&&e.push({x:n.x,z:n.z,r:.27})}return e}function BS(i,e,t=[]){return ba(H,Ri,i,e,.3,!0)&&!t.some(n=>Math.hypot(i-n.x,e-n.z)<.3+n.r)}function zS(i,e,t){let n=OS(),s=Math.max(1,Math.ceil(Math.hypot(e,t)/.12)),r=!1;for(let a=0;a<s;a++){let o=e/s,l=t/s,c=null,u=(h,f)=>BS(h,f,n)?!0:Ri(H,h,f)?(c===null&&(c=gd(H,i.x,i.z,.3,!0,n)),c>0&&gd(H,h,f,.3,!0,n)<c-1e-4):!1;if(u(i.x+o,i.z+l)){i.x+=o,i.z+=l,r=!0;continue}if(Math.abs(o)>1e-6&&u(i.x+o,i.z)){i.x+=o,r=!0;continue}if(Math.abs(l)>1e-6&&u(i.x,i.z+l)){i.z+=l,r=!0;continue}break}return r}function HS(){if(mt)return;let i=H.player.g.position,e=Th(H,Ri,i.x,i.z);if(!e){let t=H.indoor?H.indoor.room.enter:jt.find(n=>n.id===On[D?.path||"mid"].home);e=Th(H,Ri,t.x,t.z)}e&&(i.x=e.x,i.z=e.z)}function ji(){H?.collision&&(HS(),xd(H,xn,bn,sl,Rr,mt,0,rl,!0))}function Lg(i){if(!H)return;Cn+=i;let e=H.player,t=Tt.has("ShiftLeft")||Tt.has("ShiftRight"),n=Number(Tt.has("KeyW")||Tt.has("ArrowUp"))-Number(Tt.has("KeyS")||Tt.has("ArrowDown")),s=Number(Tt.has("KeyD")||Tt.has("ArrowRight"))-Number(Tt.has("KeyA")||Tt.has("ArrowLeft"));n+=Xs.y,s+=Xs.x,(!Pn||Sn||ot||Vt||ht)&&(n=0,s=0),Math.hypot(Xs.x,Xs.y)>.92&&(t=!0),Gd=t&&(n||s)?Gd+i:0;let r=(D&&D.energy<15?1.8:t?Gd>1.2?6.9:5:2.75)*(Kh?1.9:1),a=Math.hypot(n,s);a>0&&(n/=a,s/=a);let o=Math.sin(bn)*n+Math.cos(bn)*s,l=Math.cos(bn)*n-Math.sin(bn)*s,c=a>0;if(vs+=(c?r-vs:-vs)*Math.min(i*9,1),mt){let d=mt;if(!Sn&&!ot){kn=Ci(kn+(n?n*i*5:-Math.sign(kn)*Math.min(Math.abs(kn),i*2.2)),-3.5,12),Math.abs(kn)>.1&&(d.heading-=s*i*1.35*(kn>0?1:-1));let p=d.g.position.x+Math.sin(d.heading)*kn*i,x=d.g.position.z+Math.cos(d.heading)*kn*i;U0(H,d,p,x,Ri)&&!US(d,p,x)?(d.g.position.x=p,d.g.position.z=x,Sh(d.g,kn*i)):(Math.abs(kn)>3.2&&FS(d,Math.abs(kn)),kn=0)}d.g.rotation.y=d.heading,bn=jh(bn,d.heading,Math.min(1,i*9)),e.g.position.set(d.g.position.x,.12,d.g.position.z),c=!1,vs=0}c&&(zS(e.g.position,o*Math.max(vs,.6)*i,l*Math.max(vs,.6)*i)||(vs=Math.min(vs,.6)),e.g.rotation.y=jh(e.g.rotation.y,Math.atan2(o,l),Math.min(1,i*10)),D&&(D.energy=Ci(D.energy-i*(t?.25:.045)),D.energy<10&&(D.mood=Ci(D.mood-i*.04))));let u=e.g.position,h=Math.abs(Math.abs(u.z)-9)<2.15||Math.abs(Math.abs(u.x)-9)<2.15;if(Vd+=((H.indoor?0:h?.24:.065)-Vd)*Math.min(1,i*12),(Vs>0||il>0)&&(Vs+=il*i,il-=9.8*i,Vs<=0&&(Vs=0,il=0)),e.g.position.y=Vd+Vs,qo(e,c?vs:0,i,!!ot),Vs>0){let d=Math.min(1,Vs*4);e.legs.forEach((p,x)=>{p.thigh.rotation.x=-.55*d+(x?.15:-.1),p.knee.rotation.x=.9*d}),e.arms.forEach(p=>{p.shoulder.rotation.x=-.6*d,p.shoulder.rotation.z*=1+d})}$0(H,i,Cn,D?.time??720,e.g.position),qs.step(i,H,e.g.position,ht),GS(i);for(let d of H.npcs)!d.indoor&&d.g.visible&&d!==ot?.npc&&d.g.position.distanceToSquared(e.g.position)>(nl?50:80)**2&&(d.g.visible=!1);Pn&&(D.clockMode==="live"?Jh():(Vh+=i*1.5,Vh>=1&&(Ii(Math.floor(Vh)),Vh%=1)),Bd+=i,Bd>5&&(Bd=0,Kn()),!Sn&&!ot&&!Vt&&!ht&&Dg());let f=e.g.position;if((!ht||ht.phase==="waiting")&&xd(H,xn,bn,sl,Rr,mt,i,rl),mt&&mt.bike){let d=H.player;d.g.visible=!0,d.g.position.set(mt.g.position.x+Math.sin(mt.heading)*-.15,.33,mt.g.position.z+Math.cos(mt.heading)*-.15),d.g.rotation.y=mt.heading,d.legs.forEach(p=>{p.thigh.rotation.x=-1.25,p.knee.rotation.x=1.25}),d.arms.forEach(p=>{p.shoulder.rotation.x=-1.05,p.elbow.rotation.x=-.35})}if(mt&&!mt.bike&&Rr==="first"){let d=mt,p=d.heading,x=Math.sin(p),g=Math.cos(p),m=Math.cos(p),_=-Math.sin(p),M=d.g.scale.y||1;if(xn.position.set(d.g.position.x-m*.36+x*-.05,1.16*M,d.g.position.z-_*.36+g*-.05),xn.lookAt(xn.position.x+x*6,1,xn.position.z+g*6),!d.cockpit){let y=new Ge,E=new Ie({color:1776413,roughness:.6}),S=new Ie({color:9079434,metalness:.7,roughness:.3}),A=new _e(new xt(1.5,.28,.45),E);A.position.set(0,.92,.62),y.add(A);let v=new _e(new di(.17,.025,10,28),E);v.position.set(-.36,1,.42),v.rotation.x=-.35,y.add(v);let w=new _e(new sn(.05,.05,.04,16),S);w.position.copy(v.position),w.rotation.x=Math.PI/2-.35,y.add(w);let L=new _e(new cs(.07,24),new Ie({color:1053720,emissive:2780415,emissiveIntensity:.5}));L.position.set(-.36,1.06,.62),L.rotation.y=Math.PI,y.add(L);let C=new _e(new Wt(.3,.18),new Ie({color:724498,emissive:3824250,emissiveIntensity:.6}));C.position.set(.05,1.08,.6),C.rotation.y=Math.PI,y.add(C);for(let k of[-1,1]){let z=new _e(new xt(.06,.7,.06),E);z.position.set(k*.68,1.35,.55),z.rotation.x=-.5,y.add(z)}let N=new _e(new xt(1.4,.04,1.6),E);N.position.set(0,1.62,-.2),y.add(N),d.g.add(y),d.cockpit=y,d.cockpitWheel=v}d.cockpit.visible=!0,d.cockpitWheel.rotation.z=-(Tt.has("KeyA")||Tt.has("ArrowLeft")?-.6:Tt.has("KeyD")||Tt.has("ArrowRight")?.6:0)}else mt?.cockpit&&(mt.cockpit.visible=!1);if(kS(i),$h.length&&t2(i),Pn&&!Sn&&ZS(i),D){let d=D.time/60,p=Math.sin((d-5.7)/12.8*Math.PI),x=Ci(p,.035,1)*(1-H.weather.wet*.55),g=Math.max(0,1-Math.abs(p)*3);gn.intensity=H.indoor?.65:.16+x*3.05,qd.intensity=H.indoor?1.6:.33+x*.94,Qt.environmentIntensity=H.indoor?.55:.24+x*.32,Qt.background.copy(new Ae(2438728)).lerp(new Ae(11452356),Math.max(.04,x)),Qt.fog.color.copy(Qt.background),Qt.fog.density=H.indoor?.001:.0075+H.weather.wet*.006;let m=(d-6)/12*Math.PI;gn.color.copy(new Ae(16773593)).lerp(new Ae(15315591),g*.55),gn.target.position.set(f.x,0,f.z),gn.position.set(f.x-Math.cos(m)*38,12+Math.max(0,p)*49,f.z+23),gn.target.updateMatrixWorld()}if(ht&&l2(i),!Vt&&!ht)VS();else for(let d of Na.values())d.el.style.display="none";Od+=i,Od>.16&&(Od=0,Vg(le("minimap")),Pn&&Ft())}var yg=[["Aaj traffic bahut hai yaar.","Haan, local se jaana better hai."],["Kal milte hain chai pe!","Pakka, shaam ko milunga."],["Kaam kaisa chal raha hai?","Bas, aaj busy day tha."],["Baarish ke baad hawa mast hai.","Mumbai ka alag hi feel hai."],["Ghar ka rent phir badh gaya.","Chal, budget plan karte hain."],["Aaj vada pav khaaya?","Abhi chai stall pe jaa raha hoon."]];function GS(i){let e=D?.time??La().minutes;for(let n of H.npcs){if(ot?.npc===n){let a=H.player.g.position;n.g.rotation.y=jh(n.g.rotation.y,Math.atan2(a.x-n.g.position.x,a.z-n.g.position.z),Math.min(1,i*7)),qo(n,0,i,!0);continue}if(n.chatTurns){let a=Cn-n.chatTurns.start;n.say=a<2.7?n.chatTurns.lines[n.chatTurns.index===0?0:-1]||"":a<5.5&&n.chatTurns.lines[n.chatTurns.index===1?1:-1]||"",a>=5.5&&(n.chatTurns=null,n.say="",n.talkPartner=null)}n.sayUntil<=Cn&&n.say&&(n.say="",n.talkPartner=null);let r=pg(H,n,e,i,H.player.g.position,!1,Cn);if(n.sayUntil>Cn&&n.talkPartner){let a=n.talkPartner.g.position;n.g.rotation.y=jh(n.g.rotation.y,Math.atan2(a.x-n.g.position.x,a.z-n.g.position.z),i*5)}qo(n,r,i,n.sayUntil>Cn&&!!n.say)}let t=H.npcs.filter(n=>n.g.visible&&(H.indoor?n.indoor===H.indoor.id:!n.indoor));for(let n=0;n<t.length;n++){let s=t[n];if(s.talkPartner||ot?.npc===s)continue;let r=s.g.position,a=0,o=0;for(let p=0;p<t.length;p++){if(p===n)continue;let x=t[p].g.position,g=r.x-x.x,m=r.z-x.z,_=Math.hypot(g,m);_>.005&&_<.78?(a+=g/_*(.78-_),o+=m/_*(.78-_)):_<=.005&&(a+=Math.cos(s.seed*2.2)*.3,o+=Math.sin(s.seed*2.2)*.3)}let l=H.player.g.position,c=r.x-l.x,u=r.z-l.z,h=Math.hypot(c,u);h>.02&&h<.75&&(a+=c/h*(.75-h),o+=u/h*(.75-h));let f=r.x+Math.max(-2.2,Math.min(2.2,a*4))*i,d=r.z+Math.max(-2.2,Math.min(2.2,o*4))*i;for(let p=0;p<t.length;p++){if(p===n)continue;let x=t[p].g.position,g=f-x.x,m=d-x.z,_=Math.hypot(g,m);_<.56&&_>1e-4&&(f+=g/_*(.56-_)*.5,d+=m/_*(.56-_)*.5)}{let p=f-l.x,x=d-l.z,g=Math.hypot(p,x);g<.6&&g>1e-4&&(f+=p/g*(.6-g),d+=x/g*(.6-g))}ba(H,Ri,f,d,.22,!1)&&(r.x=f,r.z=d)}if(Cn>xg){xg=Cn+5+Math.random()*4;let n=[],s=H.npcs.filter(r=>r.g.visible&&(H.indoor?r.indoor===H.indoor.id:!r.indoor));for(let r=0;r<s.length;r++)for(let a=r+1;a<s.length;a++){let o=s[r],l=s[a],c=o.g.position.distanceTo(l.g.position);c<4.3&&c>1&&o.sayUntil<Cn&&l.sayUntil<Cn&&ot?.npc!==o&&ot?.npc!==l&&n.push([o,l])}if(n.length){let r=n[Math.floor(Math.random()*n.length)],a=H.indoor?.type==="experience"?["NAAW ki fitting kaafi interesting hai.","Haan, experience table pe try karke dekhte hain."]:H.indoor?.type==="cafe"?["Ek coffee aur lete hain?","Haan, aaj kaafi kaam hai."]:yg[Math.floor(Math.random()*yg.length)];for(let o=0;o<2;o++)r[o].say=o===0?a[0]:"",r[o].sayUntil=Cn+5.5,r[o].talkPartner=r[1-o],r[o].chatTurns={lines:a,index:o,start:Cn}}}}function VS(){let i=xn.position;for(let e of Na.values())e.el.style.display="none";for(let e of H.npcs){if(!e.g.visible||!H.indoor&&e.indoor||H.indoor&&e.indoor!==H.indoor.id)continue;let t=Na.get(e.id),n=e.g.position,s=i.distanceTo(n);an.set(n.x,n.y+2.05*e.g.scale.y,n.z).project(xn),s<25&&an.z>-1&&an.z<1&&Math.abs(an.x)<1.13&&Math.abs(an.y)<1.13&&(t.el.style.display="flex",t.el.style.left=(an.x*.5+.5)*innerWidth+"px",t.el.style.top=(-an.y*.5+.5)*innerHeight+"px",t.bubble.textContent=e.say,t.bubble.classList.toggle("hidden",!e.say||ot?.npc===e),t.title.textContent=e.name+(s<8?" \xB7 "+e.activity:""),t.title.style.opacity=s>18?".7":"1")}for(let e of kd(H)){let t=Na.get(e.id);if(!t)continue;an.set(e.x,H.indoor?1.5:2.9,e.z).project(xn);let n=Math.hypot(i.x-e.x,i.z-e.z),s=D&&[On[D.path].home,On[D.path].work].includes(e.id);n<(s?45:25)&&an.z>-1&&an.z<1&&Math.abs(an.x)<1.1&&Math.abs(an.y)<1.1&&(t.el.style.display="flex",t.el.style.left=(an.x*.5+.5)*innerWidth+"px",t.el.style.top=(-an.y*.5+.5)*innerHeight+"px")}if(!H.indoor&&!mt)for(let e of H.vehicles){let t=Na.get(e.id),n=e.g.position;an.set(n.x,2,n.z).project(xn),i.distanceTo(n)<13&&an.z>-1&&an.z<1&&Math.abs(an.x)<1&&Math.abs(an.y)<1&&(t.el.style.display="flex",t.el.style.left=(an.x*.5+.5)*innerWidth+"px",t.el.style.top=(-an.y*.5+.5)*innerHeight+"px")}}function Dg(){let i=H.player.g.position,e=3.25,t=null;if(mt){un={kind:"car",obj:mt},bt("interaction",!0),le("interactionKey").textContent="F",le("interactName").textContent="Exit "+mt.label,le("interactDesc").textContent="W/S drive \xB7 A/D steer";return}for(let n of H.npcs){if(!n.g.visible||!H.indoor&&n.indoor||H.indoor&&n.indoor!==H.indoor.id)continue;let s=i.distanceTo(n.g.position);s<e&&(e=s,t={kind:"npc",obj:n})}for(let n of kd(H)){let s=Math.hypot(i.x-n.x,i.z-n.z);s<3.7&&s<e&&(e=s,t={kind:"spot",obj:n})}if(!H.indoor)for(let n of H.vehicles){let s=i.distanceTo(n.g.position);s<4.2&&s<e+.5&&(e=s,t={kind:"car",obj:n})}un=t,bt("interaction",!!un),un&&(le("interactionKey").textContent=un.kind==="car"?"F":"E",le("interactName").textContent=un.kind==="npc"?"Talk to "+un.obj.name:un.kind==="car"?"Drive "+un.obj.label:un.obj.label,le("interactDesc").textContent=un.kind==="npc"?un.obj.activity+" \xB7 "+un.obj.role:un.kind==="car"?"Enter vehicle":un.obj.sub)}function vg(){!Pn||Sn||ot||!un||ht||Vt||(un.kind==="npc"?XS(un.obj):un.kind==="car"?jd():Fg(un.obj))}function Mg(){!Pn||ht||Vt||(Rr=Rr==="third"?"first":"third",$e(Rr==="first"?mt&&!mt.bike?"Driver seat view":"First-person view":"Third-person view"))}function WS(i){let e=D.name;if(i.indoor){let t=ys(i.indoor);return i.role==="Customer"?"Hi "+e+"! "+(t.type==="experience"?"Main NAAW sneakers try karne aaya hoon. Experience table dekha?":"Main yahan browse kar raha hoon. Tum kya dhoondh rahe ho?"):t.type==="experience"?"Welcome to NAAW, "+e+"! Yahan sneakers ke design, materials aur fit ko khud experience karo. Try-on lounge pe pair check kar sakte ho.":t.type==="shoe"?"Welcome to NAAW! Street, runner ya monochrome style? Display pe try karo.":t.type==="cafe"?"Hi "+e+"! Fresh coffee ya kuch breakfast? Counter pe menu hai.":"Welcome! Shopping bays browse kar sakte hain. Koi help chahiye toh batao."}return i.name==="Anita Tai"?"Aao "+e+" beta, chai loge? Garam vada pav aur thali bhi hai.":i.name==="Rafiq"?"Arre "+e+"! Dukan pe sab theek? Aaj deliveries kaafi hain.":i.name==="Meera"?"Hi "+e+", kaam aur life balance kaisa chal raha hai?":i.role==="Student"?"Hey "+e+"! College se abhi nikla. Tum kya kar rahe ho aaj?":"Arre "+e+"! Kaisa chal raha hai? Mumbai mein life set ho rahi hai kya?"}function XS(i){ot={npc:i,messages:[],last:"",count:0},i.shake=1.6,H.player.shake=1.6;{let t=H.player.g.position,n=i.g.position;H.player.g.rotation.y=Math.atan2(n.x-t.x,n.z-t.z)}Tt.clear(),bt("conversation",!0),bt("interaction",!1),le("npcName").textContent=i.name,le("npcRole").textContent=i.role.toUpperCase(),le("chatLog").innerHTML="";let e=D.friends[i.id]||0;D.friends[i.id]=e+1,D.chats++,Ut("Met "+i.name+" \xB7 "+i.role),Yd("npc",e?"Phir mil gaye, "+D.name+"! Batao, aaj kaisa din hai?":WS(i)),YS(i),le("chatInput").focus({preventScroll:!0})}function Yd(i,e){if(!ot)return;ot.messages.push({who:i,msg:e});let t=document.createElement("div");t.className="bubble"+(i==="player"?" player":""),t.textContent=e,le("chatLog").append(t),le("chatLog").scrollTop=le("chatLog").scrollHeight,i==="npc"&&(ot.last=e,tl&&Ng(e))}function qS(i){let e=speechSynthesis.getVoices();if(!e.length)return null;let t=e.filter(r=>/en-IN|hi-IN/i.test(r.lang)||/india|hindi|हिन्दी|rishi|veena|lekha|isha|kiyara|neerja|prabhat|madhur|swara/i.test(r.name)),n=r=>(/natural|neural|online|premium|enhanced|google/i.test(r.name)?4:0)+(/en-IN/i.test(r.lang)?2:0)+(i===null?0:i===/female|veena|lekha|isha|kiyara|neerja|swara|google/i.test(r.name)?3:0);return(t.length?t:e.filter(r=>/^en/i.test(r.lang))).slice().sort((r,a)=>n(a)-n(r))[0]||e[0]}function Ng(i){if(!("speechSynthesis"in window)){$e("Voice unavailable on this device. Subtitles stay on.");return}try{speechSynthesis.cancel();let e=ot?.npc,t=e?!!(e.opts?.hairLong??e.hairLong):null,n=qS(t);if(!n){$e("No voice installed. Subtitles stay on.");return}let s=(e?.seed||3)%1,r=/female|veena|lekha|isha|kiyara|neerja|swara|google/i.test(n.name),a=.92+(e?.seed||1)*7.3%1*.2;t===!1&&r&&(a=.72),t&&!r&&(a=1.18);let o=.9+(e?.seed||1)*3.1%1*.12;String(i).replace(/([.!?])\s+/g,"$1|").split("|").filter(Boolean).forEach((c,u)=>{let h=new SpeechSynthesisUtterance(c.trim());h.voice=n,h.lang=n.lang,h.rate=o*(u?1:.97),h.pitch=a,h.volume=1,speechSynthesis.speak(h)})}catch{$e("Voice unavailable. Subtitles stay on.")}}function YS(i){let e=i.indoor?ys(i.indoor).type==="experience"?["NAAW sneakers kaise feel hote hain?","Try-on kaise karun?","Material aur style batao","NAAW website aur Instagram?"]:ys(i.indoor).type==="cafe"?["Coffee menu?","Aaj ka rush kaisa hai?","Kya recommend karoge?"]:["Kaunsi items available hain?","Shopping kaise karun?","Aap kaise ho?"]:i.name==="Anita Tai"?["Ek chai dena","Thali milegi?","Aaj ka din kaisa hai?"]:i.name==="Rafiq"?["Kaam milega?","Paisa kaise bachaun?","Dukan kaisi chal rahi hai?"]:i.name==="Meera"||i.name==="Pooja"?["Career advice do","Kaam kaisa hai?","Promotion kab milega?"]:["Kaise ho?","Mumbai mein kya karein?","Aaj kya plan hai?"];e.push("Phir milte hain"),le("quickReplies").innerHTML="";for(let t of e){let n=document.createElement("button");n.textContent=t,n.onclick=()=>Ug(t),le("quickReplies").append(n)}}function Ug(i){if(!ot)return;Yd("player",i);let e=ot.npc,t=i.toLowerCase(),n="",s=D;if(/^(haan|ha|yes|nahi|no|aur|aur batao|kyun|kaise|why|how)[ !?.]*$/.test(t)&&ot.topic)n=ot.topic==="work"?"Agar energy low hai toh short shift lo, otherwise regular shift. Payment turant game balance mein aayegi.":ot.topic==="money"?"Apna daily ledger dekhte rehna. Rent pehle, phir transport aur meals.":ot.topic==="mumbai"?"Map mein green marker tumhara work, gold marker home hai. E dabao jab paas pahunch jao.":"Haan, dost. Aaj ka din apne hisaab se enjoy karo.";else if(e.indoor==="naawExperience"&&/website|instagram|online|social|handle/.test(t))n="NAAW ki website wearnaaw.com hai, aur Instagram par @naaw_official. Dono links centre mein Connect with NAAW section mein milenge.";else if(e.indoor&&/naaw|sneaker|shoe|try|fit|material|size|style|experience|joote/.test(t)){let r=ys(e.indoor);n=r.type==="experience"?"NAAW experience mein sample sneaker ko haath mein uthao, ghumaao aur zoom karke texture aur outsole dekho. Display table pe E dabao. Official NAAW ke 10 products ki original photos gallery mein hain; 3D models interactive approximations hain.":r.type==="shoe"?"Display aur official catalog pe NAAW sneakers dekho. E se style aur fit try karo; checkout pe game cash se khareed sakte ho.":"Aisles mein walk karke items dekh sakte ho. Checkout pe E dabao."}else if(e.indoor&&/menu|coffee|shop|item|buy|shopping|purchase|recommend/.test(t))n="Aaj ke menu mein "+ys(e.indoor).items.map(a=>a[0]+" "+St(a[1])).join(", ")+". Checkout par E dabao.";else if(/bye|phir mil|alvida|चलता|चलती/.test(t))n="Bilkul, phir milenge. Apna khayal rakhna!";else if(/chai|tea|चाय/.test(t)&&e.name==="Anita Tai")Ms(-15)?(at("energy",5),at("mood",5),n="Yeh lo garam cutting chai. \u20B915 hue beta!",Ut("Chai with Anita Tai")):n="Aaj paise kam hain? Koi baat nahi, paani le lo.";else if(/thali|khaana|khana|food|lunch|भूख|खाना/.test(t)&&e.name==="Anita Tai")Ms(-80)?(at("energy",20),at("health",8),n="Lo beta, dal roti aur sabzi. \u20B980. Aaram se khaana.",Ut("Had a thali at Anita Tai\u2019s stall")):n="Aaj budget tight hai? Ghar ka tiffin ya sasta snack dekh lo.";else if(/job|work|kaam|naukri|काम|नौकरी/.test(t)){let r=On[s.path],a=jt.find(o=>o.id===r.work);n=e.name==="Rafiq"?"Haan, regular shift le sakte ho. "+(s.path==="poor"?"Dukan ke green marker pe jao, main payment kar dunga.":"Tumhara regular kaam "+a.label+" pe hai. Apne shift ka dhyan rakhna."):"Aaj "+a.label+" jao. Green marker follow karo. Time pe shift poori karoge toh "+St(r.wage)+" milenge."}else if(/salary|paisa|paise|money|budget|rent|पैसा|किराया/.test(t))n="Mumbai mein rent sabse bada kharcha hai. Roz ka ledger dekhte rehna, pehle zaroori bills aur khaana. Aaj cash "+St(s.cash)+" hai, araam se plan kar.";else if(/promotion|career|skill|learn|सीख/.test(t))at("skill",2),n="Har shift mein kuch naya seekho. Abhi tumhara skill "+Math.round(s.skill)+"% hai. 70% par career level badhega. Main free tips de sakta hoon.";else if(/mumbai|train|local|travel|ghoom|घूम|मुंबई/.test(t))n="Yahan station Dadar side mein hai. Local travel \u20B915. Shaam ko seafront ya community park bhi mast hai. Map khol ke dekh lo.";else if(/family|ghar|home|maa|घर|माँ/.test(t))n="Ghar walon se time pe baat karte rehna. Thak gaye ho toh home marker pe jaakar rest karo.";else if(/sad|tension|stress|thak|tired|dukhi|दुख/.test(t))at("mood",4),n="Samajh sakta hoon, yaar. Kabhi kabhi Mumbai ka rush heavy lagta hai. Thodi hawa kha lo, chai pe baith ke baat karte hain.";else if(/hello|hi\b|hey|kaise|kaisa|kya haal|namaste|नमस्ते|कैसे/.test(t))n="Main theek hoon! "+(e.role==="Commuter"?"Aaj local mein rush tha.":"Aaj ka din thoda busy tha.")+" Tumhara mood kaisa hai?";else if(/plan|day|din|today|aaj|आज/.test(t))n=e.name==="Pooja"?"Aaj ek free learning session aur phir ghar. Tum apni skill aur energy balance rakho.":"Aaj kaam ke baad "+(e.name==="Kabir"?"Marine Drive jaane ka socha hai.":"chai aur thoda rest karunga.")+" Tumhare kya plans hain?";else if(/thanks|thank|shukriya|dhany|धन्यवाद/.test(t))n="Arre koi baat nahi, dost. Apna Mumbai hai!";else if(/friend|dost|दोस्त/.test(t))n="Bilkul, dost! Kabhi chai pe milte hain. Yahan roz logon se milke hi connections bante hain.";else{let r=["Haan, samjha. Main yahan ka "+e.role.toLowerCase()+" hoon. Mumbai, kaam, ghar ya daily life ke baare mein pucho na.","Achha! Tumhari baat sun raha hoon. Apne din, kaam ya Mumbai ki planning ke baare mein batao."];n=r[ot.count%r.length]}/job|work|kaam|naukri|काम/.test(t)?ot.topic="work":/salary|paisa|paise|money|budget|rent/.test(t)?ot.topic="money":/mumbai|train|local|travel|ghoom/.test(t)&&(ot.topic="mumbai"),ot.count++,s.friends[e.id]=(s.friends[e.id]||0)+1,at("mood",.6),Yd("npc",n),Ft(),Kn()}function Yh(){ot&&(ot.npc.say="",ot=null),bt("conversation",!1),"speechSynthesis"in window&&speechSynthesis.cancel(),Tt.clear(),Kn()}function Fg(i){if(!D)return;let e=On[D.path];if(i.kind==="store"){if(!Gh(i,D.time)){Nt(i.label,"Closed right now. Open daily "+i.from+":00\u2013"+i.to+":00. Use the simulated clock in Menu to explore after hours.",[["Back to street",nt,!0]]);return}Tg(i);return}if(H.indoor){if(i.kind==="brand"){i2();return}if(i.kind==="catalog"){Zd();return}if(i.kind==="pickup"){Qh(H.indoor.items[i.item]);return}if(i.kind==="exit"){Wg();return}if(i.kind==="counter"||i.kind==="browse"){s2(H.indoor);return}if(i.kind==="try"||i.kind==="experience"){r2(H.indoor);return}if(i.kind==="seat"){at("mood",4),at("energy",3),$e("A relaxed coffee break."),Ut("Relaxed at "+H.indoor.label);return}if(["sofa","bed","kitchen","console"].includes(i.kind)){QS(i.kind);return}}if(D.visits.includes(i.id)||(D.visits.push(i.id),Ut("Visited "+i.label)),i.kind==="home"){if(i.id!==e.home){Nt(i.label,"This is another residential building. Your home is "+jt.find(t=>t.id===e.home).label+".",[["Back to street",nt,!0]]);return}Nt(i.label,"You\u2019re home. Rest, recover, and manage the household.",[["Ghar ke andar jao",()=>{nt();let t=H.stores.find(n=>n.homeOf===i.id);t&&Tg(t)},!0],["Rest 1 hour",()=>{Ii(60),at("energy",22),at("mood",4),Ut("Rested at home"),nt(),Ft(),$e("Energy restored")},!1],["Sleep until tomorrow (simulated)",()=>{D.clockMode="sim";let t=1440-D.time+480;Ii(t),at("energy",65),at("health",7),at("mood",7),Ut("Slept at home"),nt(),Ft()},!1],["Pay bills",kg,!1],["Back to street",nt,!1]])}else if(i.kind==="work"){if(i.id!==e.work){Nt(i.label,"This is another workplace. Your current job is "+e.job+".",[["Back to street",nt,!0]]);return}if(D.jobDay===D.day){Nt(i.label,"You\u2019ve finished today\u2019s regular shift. Come back tomorrow or explore the neighbourhood.",[["Back to street",nt,!0]]);return}let t=Math.round(e.wage*(1+(D.level-1)*.2));Nt(i.label,"Your shift as "+e.job+". Earn wages and build real experience.",[["Regular shift \xB7 "+St(t),()=>zd(420,t,20,8),!0],["Overtime \xB7 "+St(Math.round(t*1.35)),()=>zd(540,Math.round(t*1.35),33,12),!1],["Short shift + training \xB7 "+St(Math.round(t*.7)),()=>zd(280,Math.round(t*.7),12,18),!1],["Leave",nt,!1]])}else if(i.kind==="food")Nt(i.label,"A quick bite and a conversation. Homemade-style daily meals.",[["Cutting chai \xB7 \u20B915",()=>Hd(15,6,1,5),!0],["Vada pav \xB7 \u20B930",()=>Hd(30,12,2,4),!1],["Full thali \xB7 \u20B980",()=>Hd(80,23,8,5),!1],["Leave",nt,!1]]);else if(i.kind==="park")Nt(i.label,"Take a peaceful break away from traffic. A walk here costs nothing.",[["Relax for 30 min",()=>{Ii(30),at("mood",12),at("health",3),at("energy",7),Ut("Relaxed at "+i.label),nt(),Ft(),$e("Feeling refreshed")},!0],["Keep exploring",nt,!1]]);else if(i.kind==="travel"){if(!D.ticket||D.ticket.day!==D.day){Nt("Ticket window \xB7 "+i.label,"Local/metro ka ticket lo. Ticket aaj ke din ke liye valid hai.",[["Second class \xB7 \u20B910",()=>Wd("Second class",10,i),!0],["First class \xB7 \u20B9105",()=>Wd("First class",105,i),!1],["Day pass \xB7 \u20B940",()=>Wd("Day pass",40,i),!1],["Cancel",nt,!1]]);return}let t=jt.filter(n=>[e.home,e.work,"chai","park","seafront"].includes(n.id));Nt("Mumbai Local \xB7 "+i.district,"Ticket: "+(D.ticket?.cls||"")+". Platform pe jaao, local rukte hi chadh jao. Next local: "+(H.rail.etas?.[i.district]??0)+"s.",[...t.map(n=>[n.label,()=>o2(n,i.district),!1]),["Cancel",nt,!0]])}}function zd(i,e,t,n){if(D.energy<10){$e("You\u2019re too tired. Rest first.");return}D.jobDay=D.day,Ii(i),Ms(e),at("energy",-t),at("skill",n),at("mood",-2),Ut("Finished shift. Earned "+St(e)),D.skill>=70&&D.level<4?(D.skill=35,D.level++,Ut("Career level "+D.level+" unlocked!"),$e("Promotion! Daily wage increased.")):$e("Shift complete \xB7 "+St(e)),nt(),Ft(),Kn()}function Hd(i,e,t,n){Ms(-i)&&(Ii(12),at("energy",e),at("health",t),at("mood",n),Ut("Bought food \xB7 "+St(i)),nt(),Ft(),$e("Enjoy your break."))}function kg(){let i=Math.min(D.debt,D.cash);if(i<=0){$e("No payable outstanding bills.");return}D.cash-=i,D.spent+=i,D.debt-=i,Ut("Paid outstanding bills "+St(i)),nt(),Ft(),$e("Bills paid \xB7 "+St(i))}function Nt(i,e,t,n=""){Sn=!0,Tt.clear(),bt("modal",!0),le("modalContent").innerHTML="<h2>"+li(i)+"</h2><p>"+li(e)+"</p>"+n+'<div class="row" id="modalActions"></div>',t.forEach(([s,r,a])=>{let o=document.createElement("button");o.textContent=s,o.className=a?"primary":"secondary",o.onclick=r,le("modalActions").append(o)}),le("modalActions").querySelector("button")?.focus()}function nt(){bt("modal",!1),Sn=!1,Tt.clear(),Kn()}function bg(){!Pn||ht||Vt||Nt("Mumbai Life","The city follows real Mumbai time in live mode. Use the accelerated clock to experience a full routine faster. NPC routines continue while menus are open.",[["Back to game",nt,!0],[D.clockMode==="live"?"Switch to 90\xD7 simulated time":"Use real Mumbai time",()=>{D.clockMode=D.clockMode==="live"?"sim":"live",D.clockMode==="live"&&(D.liveDate=La().date,Jh()),nt(),Ft(),$e(D.clockMode==="live"?"Live Mumbai clock":"Accelerated clock \xB7 90\xD7")},!1],["New life selector",()=>{mt&&eu(),Kn(),el(H,null),Pn=!1,Sn=!1,ot=null,bt("modal",!1),bt("start",!0),bt("continueGame",!0)},!1],["Weather: "+H.weather.mode+" (change)",()=>{H.weather.mode=H.weather.mode==="auto"?"rain":H.weather.mode==="rain"?"clear":"auto",nt(),$e("Weather \xB7 "+H.weather.mode)},!1],["Cheat code",KS,!1],["Save game",()=>{Kn(),nt(),$e("Game saved")},!1]])}var Kh=!1,Xh="",Gd=0,Vs=0,il=0,Vd=.24,Og={PAISA:()=>(D.cash+=1e5,"Cheat: \u20B91,00,000 mil gaye"),TAAKAT:()=>(D.energy=100,D.health=100,D.mood=100,"Cheat: energy, health aur mood full"),TURBO:()=>(Kh=!Kh,"Cheat: turbo daud "+(Kh?"ON":"OFF")),BAARISH:()=>(H.weather.mode="rain","Cheat: baarish shuru"),DHOOP:()=>(H.weather.mode="clear","Cheat: mausam saaf"),NAAWJOOTA:()=>{let i=H.stores.find(t=>t.id==="naawSneakers"),e=new Set(D.inventory.map(t=>t.label));for(let t of i.items)e.has(t[0])||D.inventory.push({label:t[0],color:t[2],equipped:!1});return"Cheat: saare NAAW joote inventory mein"},GAADI:()=>{if(mt||H.indoor)return"Pehle bahar aao aur gaadi se utro";let i=H.vehicles[0],e=H.player.g.position,t=e.z>0?5.2:-5.2;return i.g.position.set(e.x+(e.x>70?-5:5),.045,t),i.heading=Math.PI/2,i.g.rotation.y=i.heading,"Cheat: premium car paas wali sadak pe aa gayi, F daba"},RAAT:()=>(D.clockMode="sim",D.time=1260,"Cheat: raat ho gayi"),SUBAH:()=>(D.clockMode="sim",D.time=480,"Cheat: subah ho gayi")};function Bg(i){i=String(i||"").toUpperCase().replace(/[^A-Z]/g,"");let e=Og[i];if(!e||!D)return $e("Ye cheat code nahi chala"),!1;let t=e();return qs.pickup?.(),Ft(),Kn(),$e(t),!0}function KS(){Nt("Cheat code","Code likho aur Apply dabao. Codes: PAISA, TAAKAT, TURBO, BAARISH, DHOOP, NAAWJOOTA, GAADI, RAAT, SUBAH",[["Apply",()=>{let i=le("cheatInput").value;nt(),Bg(i)},!0],["Back",nt,!1]],'<input id="cheatInput" autocomplete="off" autocapitalize="characters" placeholder="e.g. PAISA" style="width:100%;padding:10px;border-radius:10px;font-size:16px;margin:8px 0">'),setTimeout(()=>le("cheatInput")?.focus(),30)}var Zh=[];function al(){!Pn||ht||Vt||ot||Nt("Phone","Apps on your phone. Everything is paid with game cash.",[["\u{1F354} "+Zo[0].name,()=>Sg(Zo[0]),!1],["\u{1F35B} "+Zo[1].name,()=>Sg(Zo[1]),!1],["\u{1F6F5} "+Jo,Hg,!1],["\u{1F4AC} "+Dd,Gg,!1],["Close",nt,!0]])}function Sg(i){Nt(i.name,"Order to wherever you are. A rider brings it on a scooter.",[...i.menu.map(e=>[e[0]+" \xB7 "+St(e[1]),()=>jS(i,e),!1]),["Back",al,!0]])}function jS(i,e){if(D.cash<e[1]){$e("Paise kam hain: "+St(e[1]-D.cash)+" aur chahiye");return}D.cash-=e[1],D.spent=(D.spent||0)+e[1],nt(),Ft(),Ut("Ordered "+e[0]+" on "+i.name);let t=H.indoor?14:9;$e(i.name+": order confirmed. Rider "+t+" second mein pahunchega.");let n={app:i,item:e,t,rider:null};Zh.push(n),H.indoor||zg(n)}function zg(i){let e=H.player.g.position,t=e.z>0?1:-1,n=new Ge,s=Bh(i.app.id==="khaana"?14042420:15763996);n.add(s);let r=xs(n,{shirt:i.app.id==="khaana"?14042420:15763996,pants:2830131,skin:10709581,height:1});r.g.position.set(0,.28,-.2),r.legs.forEach(l=>{l.thigh.rotation.x=-1.25,l.knee.rotation.x=1.3}),r.arms.forEach(l=>{l.shoulder.rotation.x=-1,l.elbow.rotation.x=-.4});let a=new _e(new Hn(.15,16,12),new Ie({color:15921906,roughness:.3}));r.head.add(a),a.position.y=.04;let o=sg(i.app);o.position.set(0,1.05,-.62),n.add(o),n.position.set(e.x-30,.04,t*3.25),Qt.add(n),i.rider={g:n,r,box:o}}function ZS(i){for(let e of[...Zh]){if(e.t-=i,H.indoor){e.t<=0&&wg(e);continue}if(!e.rider){e.t<5&&zg(e);continue}let t=e.rider.g,n=H.player.g.position,s=n.x-t.position.x,r=n.z-t.position.z,a=Math.hypot(s,r);if(a>1.8){let o=Math.min(9,a*1.2);t.position.x+=s/a*o*i,t.position.z+=r/a*o*i,t.rotation.y=Math.atan2(s,r)}else e.rider.r.shake=1.4,H.player.shake=1.4,wg(e)}}function wg(i){Zh=Zh.filter(t=>t!==i);let e=i.item;if(at("energy",e[2]),at("health",e[3]),at("mood",e[4]),Ft(),qs.pickup?.(),$e(i.app.name+": "+e[0]+" aa gaya! Enjoy \u{1F60B}"),Ut("Food delivered: "+e[0]),i.rider){let t=i.rider.g;setTimeout(()=>{Qt.remove(t)},2600)}}function Hg(){let i=jt.filter(e=>e.label&&!/^naaw-/.test(e.id)).slice(0,14);Nt(Jo,"Kahan jaana hai? Choose a destination, then a ride.",[...i.map(e=>[e.label,()=>JS(e),!1]),["Back",al,!0]])}function JS(i){let e=H.player.g.position,t=Math.max(.6,Math.hypot(i.x-e.x,i.z-e.z)/18);Nt(Jo+" \u2192 "+i.label,"About "+t.toFixed(1)+" km.",[...ig.map(([n,s,r])=>{let a=Math.round(s+t*s*.35);return[n+" \xB7 "+St(a),()=>$S(i,n,a,t*r*4),!1]}),["Back",Hg,!0]])}function $S(i,e,t,n){if(D.cash<t){$e("Paise kam hain: "+St(t-D.cash)+" aur chahiye");return}mt&&eu(),H.indoor&&Wg(),D.cash-=t,nt();let s=document.createElement("div");s.style.cssText="position:fixed;inset:0;z-index:55;background:rgba(10,12,14,.0);transition:background .8s;display:flex;align-items:center;justify-content:center;color:#fff;font:600 20px system-ui",s.textContent=e+" se "+i.label+" ja rahe hain\u2026",document.body.append(s),requestAnimationFrame(()=>s.style.background="rgba(10,12,14,.92)"),Sn=!0,setTimeout(()=>{let r=i.z+(i.z>0?-1.6:1.6);H.player.g.position.set(i.x,.24,r),Ii(Math.round(n)),ji(),Ft(),Ut(Jo+" "+e+" to "+i.label+" \xB7 "+St(t)),s.style.background="rgba(10,12,14,0)",setTimeout(()=>{s.remove(),Sn=!1,$e("Pahunch gaye: "+i.label)},800)},2600)}function Gg(){let e='<div class="feed">'+ag(H.npcs,D.time,D.posts||[]).map(t=>'<div class="post'+(t.me?" me":"")+'"><b>'+li(t.me?D.name:t.who)+"</b> <small>"+(t.me?"you":li(t.role||""))+" \xB7 "+t.ago+"</small><p>"+li(t.text)+"</p><small>\u2764 "+t.likes+"</small></div>").join("")+'</div><input id="postInput" maxlength="140" placeholder="Kuch post karo\u2026" style="width:100%;padding:10px;border-radius:10px;font-size:15px;margin-top:8px">';Nt(Dd,"Neighbourhood feed. Har insaan apni life post karta hai.",[["Post",()=>{let t=le("postInput").value.trim();t&&(D.posts=[{text:t,ago:"now",likes:Math.floor(3+Math.random()*40)},...D.posts||[]].slice(0,10),at("mood",2),Kn(),Gg())},!0],["Back",al,!1]],e)}function QS(i){if(i==="sofa")Ii(30),at("mood",8),at("energy",6),Ft(),$e("Sofa pe chill kiya \u{1F60C}"),Ut("Chilled at home");else if(i==="bed")D.clockMode="sim",Ii(Math.max(60,1440-D.time+480)),at("energy",65),at("health",7),at("mood",7),Ft(),$e("Achhi neend ho gayi. Good morning!"),Ut("Slept at home");else if(i==="kitchen"){if(!Ms(-60))return;Ii(25),at("energy",20),at("health",4),Ft(),$e("Ghar ka khaana bana ke khaaya \u{1F372}"),Ut("Cooked at home")}else i==="console"&&(Sn=!0,Tt.clear(),rg(e=>{Sn=!1,at("mood",10),Ft(),$e(Oh+" \xB7 best score "+e),Ut("Played "+Oh)}))}function Wd(i,e,t){Ms(-e)&&(D.ticket={cls:i,day:D.day},Ut("Bought "+i+" ticket \xB7 "+St(e)),Ft(),nt(),$e(i+" ticket mil gaya \xB7 "+St(e)),setTimeout(()=>Fg(t),250))}var $h=[];function e2(){for(let e of[35,-36])for(let t=0;t<14;t++){let n=xs(H.city,{shirt:[14209216,6058120,9067082,4612172,12034682,3093824][t%6],pants:[3093824,4868676,3425370][t%3],skin:[10709581,11829338,12815208,9263936][t%4],hairLong:t%3===0,bag:t%2===0});n.g.position.set(3+t*7%5*.38,7.58,e-12+t*1.75+t*13%5*.2),n.g.rotation.y=-Math.PI/2+(t%5-2)*.25,n.phase=t,n.idleSeed=t,$h.push(n)}}function t2(i){let e=(D?.time??720)/60,t=e>8&&e<11||e>17&&e<21,n=e<5.5||e>23.5;$h.forEach((s,r)=>{s.g.visible=!n&&(t||r%2===0),s.g.visible&&s.g.position.distanceToSquared(H.player.g.position)<3600&&qo(s,0,i,r%4===0&&Math.sin(Cn*.3+r)>.3)})}function n2(){if(!Pn||ht||Vt)return;let i=On[D.path];Nt("Life journal",D.name+" \xB7 "+i.title+" \xB7 Day "+D.day,[["Back to game",nt,!0],["Pay outstanding bills",kg,!1],["Inventory",()=>Nt("Inventory",(D.inventory||[]).map(e=>e.label+(e.equipped?" (equipped)":"")).join(" \xB7 ")||"No purchases yet.",[["Back to game",nt,!0]]),!1]],'<div class="ledger"><div><span class="tiny">Earned</span><b>'+St(D.earned)+'</b></div><div><span class="tiny">Spent</span><b>'+St(D.spent)+'</b></div><div><span class="tiny">Debt</span><b>'+St(D.debt)+'</b></div><div><span class="tiny">People met</span><b>'+Object.keys(D.friends).length+"</b></div></div><ul>"+D.log.slice(0,15).map(e=>"<li>"+li(e)+"</li>").join("")+"</ul>")}function Eg(){if(!Pn||ht||Vt)return;let i=H.indoor?[]:[...H.stores,...jt.filter(e=>e.kind==="travel")];Nt(H.indoor?H.indoor.label+" floor plan":"Neighbourhood map","Gold = home \xB7 Green = workplace \xB7 Teal = shops \xB7 Blue = selected destination. Choose a shop below to set your destination.",[["Back to streets",nt,!0],...D.waypoint?[["Clear destination",()=>{D.waypoint=null,nt(),Ft()},!1]]:[]],'<canvas class="map-large" id="largeMap" width="680" height="460"></canvas>'+(i.length?'<div class="shop-directory" id="shopDirectory"></div>':"")),Vg(le("largeMap"),!0);for(let e of i){let t=document.createElement("button");t.textContent=e.label+" \xB7 "+(e.kind==="travel"?"Railway":Gh(e,D.time)?"Open":"Closed"),t.onclick=()=>{D.waypoint=e.id,nt(),Ft(),$e("Destination set: "+e.label)},le("shopDirectory").append(t)}}function Vg(i,e=!1){if(!H||!i)return;let t=i.getContext("2d"),n=i.width,s=i.height;if(H.indoor){let u=H.indoor.room,h=n/(u.w+2),f=s/(u.d+2),d=g=>n/2+(g-u.cx)*h,p=g=>s/2+(g-u.cz)*f;t.fillStyle="#172c24",t.fillRect(0,0,n,s),t.fillStyle="#b9aa94",t.fillRect(d(u.cx-u.w/2),p(u.cz-u.d/2),u.w*h,u.d*f),t.fillStyle="#567464";for(let g of u.rects)t.fillRect(d(g.x-g.w/2),p(g.z-g.d/2),g.w*h,g.d*f);for(let g of u.points)t.fillStyle=g.kind==="exit"?"#f0bb72":"#9eebbb",t.beginPath(),t.arc(d(g.x),p(g.z),e?5:3,0,Math.PI*2),t.fill(),e&&(t.fillStyle="#20362c",t.font="13px system-ui",t.fillText(g.label,d(g.x)+8,p(g.z)));let x=H.player.g.position;t.fillStyle="#fff",t.beginPath(),t.arc(d(x.x),p(x.z),5,0,Math.PI*2),t.fill();return}let r=n/168,a=s/124,o=u=>n/2+u*r,l=u=>s/2+u*a;t.fillStyle="#1c3027",t.fillRect(0,0,n,s),t.fillStyle="#4d5a52",t.fillRect(0,l(-7.4),n,14.8*a),t.fillRect(o(-7.4),0,14.8*r,s),t.fillStyle="#65735f";for(let u of H.buildingRects)t.fillRect(o(u.x-u.w/2),l(u.z-u.d/2),u.w*r,u.d*a);t.fillStyle="#42645a",t.fillRect(0,0,4*r,s);for(let u of H.npcs){if(u.indoor||!u.g.visible)continue;let h=u.g.position;t.fillStyle="#dfe5cc",t.beginPath(),t.arc(o(h.x),l(h.z),e?3:1.55,0,Math.PI*2),t.fill()}if(D){let u=On[D.path];for(let h of jt){let f=h.id===u.home,d=h.id===u.work;!e&&!f&&!d&&h.kind!=="store"&&h.kind!=="travel"||(t.fillStyle=D.waypoint===h.id?"#75b7ff":f?"#ffbf76":d?"#8de4af":h.kind==="travel"?"#d2a4e5":h.kind==="store"?"#74c7c4":"#93a995",t.beginPath(),t.arc(o(h.x),l(h.z),e?6:4,0,Math.PI*2),t.fill(),e&&(f||d||D.waypoint===h.id)&&(t.font="12px system-ui",t.fillStyle="#f4e9d6",t.fillText(h.label,Math.min(n-128,o(h.x)+8),l(h.z)-9)))}}t.strokeStyle="#a686ba",t.lineWidth=2,t.beginPath(),t.moveTo(o(0),0),t.lineTo(o(0),s),t.stroke(),t.fillStyle="#f5c9ff",t.fillRect(o(0)-2,l(H.rail.z)-4,4,8);let c=H.player.g.position;t.save(),t.translate(o(c.x),l(c.z)),t.rotate(-bn+Math.PI),t.fillStyle="#fff7e7",t.beginPath(),t.moveTo(0,-7),t.lineTo(-5,5),t.lineTo(0,2),t.lineTo(5,5),t.closePath(),t.fill(),t.restore(),t.fillStyle="#f8d99f",t.font="bold 11px system-ui",t.fillText("N",n-15,15)}function i2(){Nt("Connect with NAAW","Explore the NAAW website or follow NAAW on Instagram. Links open in a new tab.",[["Keep exploring",nt,!0]],'<nav class="naaw-links naaw-modal" aria-label="NAAW online"><a href="https://wearnaaw.com/" target="_blank" rel="noopener noreferrer">Website \xB7 wearnaaw.com</a><a href="https://www.instagram.com/naaw_official/" target="_blank" rel="noopener noreferrer">Instagram \xB7 @naaw_official</a></nav>')}function Tg(i){mt&&eu(),Yh(),D.lastStreet={x:H.player.g.position.x,z:H.player.g.position.z},D.inside=i.id;let e=el(H,i.id).room;H.player.g.position.set(e.enter.x,0,e.enter.z),bn=0,sl=.04,ji(),D.visits.includes(i.id)||D.visits.push(i.id),Ut("Entered "+i.label),at("mood",2),Ft(),$e(i.label+" \xB7 Walk around and explore")}function Wg(){let i=H.indoor;i&&(el(H,null),D.inside=null,H.player.g.position.set(i.x,.24,i.z+(i.z>0?-1.25:1.25)),bn=i.z>0?Math.PI:0,ji(),Ut("Left "+i.label),Ft(),$e("Back on the street"))}function Ag(i,e){if(D.cash<e[1]){$e("Paise kam hain: "+St(e[1]-D.cash)+" aur chahiye. Kaam pe jaake kamao, ya Menu \u2192 Cheat code mein PAISA likho.");return}if(!Ms(-e[1]))return;let t=i.type==="shoe"||i.type==="experience";if(t){for(let n of D.inventory)n.equipped=!1;H.player.shoeMat.color.setHex(e[2]),e[3]&&wa(H.player,e[3]),D.inventory.push({label:e[0],color:e[2],slug:e[3],equipped:!0})}else i.type==="cafe"?(at("energy",9),at("mood",6),at("health",2)):(D.inventory.push({label:e[0],color:e[2],equipped:!1}),at("mood",5));Ut("Bought "+e[0]+" for "+St(e[1])+" at "+i.label),nt(),Ft(),$e(t?e[0]+" purchased and equipped":e[0]+" purchased")}function s2(i){if(i.items[0]?.[3]){let e=new Set((D.inventory||[]).map(n=>n.label)),t=i.items.map((n,s)=>{let r=n[1]-D.cash;return'<button class="shoe-card'+(r>0?" short":"")+'" data-k="'+s+'"><img src="assets/naaw/cut/'+n[3]+'.png" alt=""><b>'+li(n[0])+"</b><span>"+St(n[1])+(e.has(n[0])?" \xB7 owned":"")+"</span>"+(r>0?"<small>"+St(r)+" aur chahiye</small>":"<small>Khareed ke pehno</small>")+"</button>"}).join("");Nt(i.label,"Official NAAW designs from wearnaaw.com. Buy with game cash and wear them instantly. Game prices only, no real order.",[["Continue browsing",nt,!0]],'<div class="shoe-grid">'+t+"</div>"),document.querySelectorAll("#modalContent .shoe-card").forEach(n=>n.onclick=()=>Ag(i,i.items[+n.dataset.k]));return}Nt(i.label,"Browse the in-game selection. Prices are game prices, not real orders.",[...i.items.map(e=>[e[0]+" \xB7 "+St(e[1]),()=>Ag(i,e),!1]),["Continue browsing",nt,!0]])}function r2(i){Nt(i.type==="experience"?"NAAW \xB7 Experience table":"Sneaker inspection","Pick up a pair, rotate it, inspect it from every side, or try it on. Each 3D shoe is built from its official NAAW product photo.",[...i.items.map(e=>["Pick up "+e[0].replace("NAAW ",""),()=>Qh(e),!1]),["Official catalog",Zd,!1],["Keep exploring",nt,!0]])}function Qh(i){bt("inspectReference",!1),nt(),Vt=i,Sn=!0,Tt.clear(),qs.pickup(),Gn.set(i[2],i[3]),le("inspectTitle").textContent=i[0].replace("NAAW ","")+(i[3]?" \xB7 3D from the official photo":" \xB7 3D approximation"),le("inspectZoom").value=Gn.getZoom(),bt("inspection",!0),document.body.classList.add("inspecting")}function Xd(){Vt&&(bt("inspectReference",!1),Vt=null,Sn=!1,Tt.clear(),bt("inspection",!1),document.body.classList.remove("inspecting"),Kn())}var Xg={"naaw-kantha-olive-green":7632714,"naaw-rooh":9140587,"naaw-neelkanth":3952751,"naaw-kantha-tan":11371096,"naaw-kantha-chocolate-brown":6768439,"naaw-kantha-blue":5798292,"naaw-zari-denim":5137530,"naaw-zari-mocha-brown":7033409,"naaw-chikenkadi-purple":6637926,"naaw-zari-red":10373955};function Zd(){Nt("NAAW \xB7 Official collection","Official product photos from wearnaaw.com. Every 3D preview is a Blender-made approximation, not a scanned product or a real purchase.",[["Back to showroom",nt,!0]],'<nav class="naaw-links naaw-modal"><a href="https://wearnaaw.com/" target="_blank" rel="noopener noreferrer">wearnaaw.com</a><a href="https://www.instagram.com/naaw_official/" target="_blank" rel="noopener noreferrer">@naaw_official</a></nav><div class="catalog-grid">'+Ki.map((i,e)=>'<article><a href="'+li(i.link)+'" target="_blank" rel="noopener noreferrer"><img loading="eager" class="catalog-photo" src="'+li(i.photos[0])+'" alt="'+li(i.name)+'"></a><h3>'+li(i.name)+'</h3><button class="secondary" data-catalog-gallery="'+e+'">View '+i.galleryCount+' official photos</button><button class="secondary" data-catalog-inspect="'+e+'">Inspect 3D approximation</button><a class="catalog-link" href="'+li(i.link)+'" target="_blank" rel="noopener noreferrer">Official product page \u2197</a></article>').join("")+"</div>"),document.querySelectorAll("[data-catalog-gallery]").forEach(i=>i.onclick=()=>a2(Ki[Number(i.dataset.catalogGallery)])),document.querySelectorAll("[data-catalog-inspect]").forEach(i=>i.onclick=()=>{let e=Ki[Number(i.dataset.catalogInspect)];Qh([e.name,0,Xg[e.slug]||13023912]),le("inspectReference").src=e.photos[0],bt("inspectReference",!0)})}async function a2(i){Nt(i.name,"Official photos from the NAAW product gallery.",[["Back to catalog",Zd,!0],["Inspect 3D approximation",()=>{Qh([i.name,0,Xg[i.slug]||13023912]),le("inspectReference").src=i.photos[0],bt("inspectReference",!0)},!1]],'<div id="productGallery" class="product-gallery">Loading official photos\u2026</div><a class="catalog-link" href="'+li(i.link)+'" target="_blank" rel="noopener noreferrer">Official product page \u2197</a>');let e=le("productGallery");try{let t=await fetch(i.gallery);if(!t.ok)throw Error(t.status);let n=await t.json();if(le("productGallery")!==e)return;e.replaceChildren();for(let s of n){let r=document.createElement("a");r.href=s.source,r.target="_blank",r.rel="noopener noreferrer";let a=document.createElement("img");a.src=s.src,a.alt=s.alt||i.name,a.loading="lazy",r.append(a),e.append(r)}}catch{le("productGallery")===e&&(e.textContent="The local photo gallery could not load. Open the official product page below.")}}function o2(i,e="Dadar"){if(D.cash<15){$e("You need \u20B915 for a ticket.");return}nt(),ht={phase:"waiting",dest:i,station:e,elapsed:0},Tt.clear(),bt("railRide",!0),bt("railCancel",!0),bt("interaction",!1),$e("Waiting for the "+e+" local")}function Kd(){!ht||ht.phase!=="waiting"||(ht=null,bt("railRide",!1),Tt.clear(),ji(),$e("Journey cancelled"))}function l2(i){let e=H.rail;if(ht.elapsed+=i,ht.phase==="waiting"){if(e.station===ht.station){if(!(D.ticket&&D.ticket.day===D.day)&&!Ms(-15)){Kd();return}ht.phase="boarding",ht.elapsed=0,qs.door(),bt("railCancel",!1),le("railLabel").textContent="Boarding the local \xB7 doors open"}else le("railLabel").textContent="Waiting at "+ht.station+" \xB7 next local in "+(e.etas?.[ht.station]??0)+"s";return}H.player.g.visible=!1;let t=e.g.position.z-9.7,n=new P(-.22,e.h+1.95,t-1.5);if(xn.position.copy(n),xn.lookAt(.8,e.h+1.94,t+1.5),ht.phase==="boarding"&&!e.stopped&&(ht.phase="ride",ht.elapsed=0,le("railLabel").textContent="On board \xB7 travelling towards "+ht.dest.label),ht.phase==="ride"&&(e.station&&e.station!==ht.station||ht.elapsed>75&&e.stopped)){let s=ht.dest;ht=null,bt("railRide",!1),Ii(35),at("energy",-4),H.player.g.position.set(s.x,.24,s.z),H.player.g.visible=Rr!=="first",Ut("Rode the local to "+s.label),ji(),Ft(),$e("Arrived \xB7 "+s.label)}}function jd(){if(!Pn||Sn||ot||H.indoor||ht||Vt)return;if(mt){eu();return}let i=H.player.g.position,e=H.vehicles.find(s=>s.g.position.distanceTo(i)<4.7);if(!e){$e("Kisi gaadi ya scooter ke paas jaake F dabao. Map pe apni gaadi ghar ke paas hai.");return}let t=e.owner===D.path?0:e.bike?80:350,n=D.rentals?.[e.id]===D.day;if(t&&!n){Nt(e.label,"Ye gaadi aaj ke liye "+St(t)+" mein rent karo (game cash). Apni gaadi free hai.",[["Rent and drive",()=>{Ms(-t)&&(D.rentals[e.id]=D.day,nt(),Rg(e))},!0],["Cancel",nt,!1]]);return}Rg(e)}function Rg(i){mt=i,kn=0,bn=i.heading,H.player.g.position.copy(i.g.position),ji(),Ut("Driving "+i.label),Ft(),Dg(),$e("W/S accelerator \xB7 A/D steering \xB7 F exit")}function eu(){if(!mt)return;let i=mt,e=i.g.position,t=null;for(let n of[2,2.35,2.7,3.3]){for(let s=0;s<12;s++){let r=i.heading+Math.PI/2+s*Math.PI/6,a=e.x+Math.sin(r)*n,o=e.z+Math.cos(r)*n;if(ba(H,Ri,a,o,.32,!0)){t={x:a,z:o};break}}if(t)break}if(!t){$e("Move car away from the obstacle before exiting.");return}H.player.g.position.set(t.x,.24,t.z),mt=null,kn=0,ji(),Kn(),$e("Vehicle parked")}function c2(){window.__mumbaiQA={railTime:i=>(H.rail.clock=i,Lg(1/60),{station:H.rail.station,phase:ht?.phase||null}),report:()=>({assets:bh(),camera:{clear:rl.clear,blocked:rl.blocked,position:xn.position.toArray()},player:H.player.g.position.toArray(),indoor:H.indoor?.id||null,ride:ht?.phase||null,driving:!!mt,collision:{city:H.collision.exterior.boxes.length,rooms:[...H.collision.rooms].map(([i,e])=>[i,e.boxes.length])},photos:Ki.length,galleryPhotos:Ki.reduce((i,e)=>i+(e.galleryCount||0),0),draws:qt.info.render.calls,triangles:qt.info.render.triangles}),sweep:()=>{let i=0,e=[],t=H.indoor;function n(s,r){H.indoor=s;let a=Mr(H);for(let o of r){let l=Th(H,Ri,o.x,o.z);if(!l){e.push({room:s?.id||"street",p:o.id,reason:"no safe anchor"});continue}let c=new P(l.x,s?1.58:1.82,l.z);for(let u=0;u<16;u++){let h=u*Math.PI/8;for(let f of[.7,1.3,2.15]){let d=new P(c.x-Math.sin(h)*5.5,c.y+f,c.z-Math.cos(h)*5.5),p=wh(a,c,d,[],.23);i++,Ma(a,p.position,.19)||e.push({room:s?.id||"street",p:o.id,yaw:u,position:p.position.toArray()})}}}}try{n(null,jt);for(let s of H.stores)n(s,s.room.points)}finally{H.indoor=t}return{samples:i,failures:e.slice(0,25),failureCount:e.length}}}}window.addEventListener("beforeunload",()=>{Pn&&Kn()});IS().catch(i=>{console.error(i),bt("fatal",!0)})});h2();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

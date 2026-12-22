(()=>{var Mn=(i,e,t)=>()=>{if(t)throw t[0];try{return i&&(e=i(i=0)),e}catch(n){throw t=[n],n}};var nx=(i,e)=>()=>{try{return e||i((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};function ix(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function sx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function jr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Em(){let i=jr("canvas");return i.style.display="block",i}function ja(...i){let e="THREE."+i.shift();Zr?Zr("log",e,...i):console.log(e,...i)}function Tm(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Fe(...i){i=Tm(i);let e="THREE."+i.shift();if(Zr)Zr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function je(...i){i=Tm(i);let e="THREE."+i.shift();if(Zr)Zr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Za(...i){let e=i.join(" ");e in op||(op[e]=!0,Fe(...i))}function Am(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function ui(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Nn[i&255]+Nn[i>>8&255]+Nn[i>>16&255]+Nn[i>>24&255]+"-"+Nn[e&255]+Nn[e>>8&255]+"-"+Nn[e>>16&15|64]+Nn[e>>24&255]+"-"+Nn[t&63|128]+Nn[t>>8&255]+"-"+Nn[t>>16&255]+Nn[t>>24&255]+Nn[n&255]+Nn[n>>8&255]+Nn[n>>16&255]+Nn[n>>24&255]).toLowerCase()}function lt(i,e,t){return Math.max(e,Math.min(t,i))}function pf(i,e){return(i%e+e)%e}function rx(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function ax(i,e,t){return i!==e?(t-i)/(e-i):0}function Xa(i,e,t){return(1-t)*i+t*e}function ox(i,e,t,n){return Xa(i,e,1-Math.exp(-t*n))}function lx(i,e=1){return e-Math.abs(pf(i,e*2)-e)}function cx(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function hx(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function ux(i,e){return i+Math.floor(Math.random()*(e-i+1))}function fx(i,e){return i+Math.random()*(e-i)}function dx(i){return i*(.5-Math.random())}function px(i){i!==void 0&&(lp=i);let e=lp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function mx(i){return i*Wa}function gx(i){return i*ar}function xx(i){return(i&i-1)===0&&i!==0}function _x(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function yx(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function vx(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),u=a((e+n)/2),h=r((e-n)/2),f=a((e-n)/2),d=r((n-e)/2),p=a((n-e)/2);switch(s){case"XYX":i.set(o*u,l*h,l*f,o*c);break;case"YZY":i.set(l*f,o*u,l*h,o*c);break;case"ZXZ":i.set(l*h,l*f,o*u,o*c);break;case"XZX":i.set(o*u,l*p,l*d,o*c);break;case"YXY":i.set(l*d,o*u,l*p,o*c);break;case"ZYZ":i.set(l*p,l*d,o*u,o*c);break;default:Fe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function vi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Rt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}function Mx(){let i={enabled:!0,workingColorSpace:Cn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===wt&&(s.r=ss(s.r),s.g=ss(s.g),s.b=ss(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===wt&&(s.r=qr(s.r),s.g=qr(s.g),s.b=qr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ds?Ka:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Za("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Za("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Cn]:{primaries:e,whitePoint:n,transfer:Ka,toXYZ:hp,fromXYZ:up,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:dt},outputColorSpaceConfig:{drawingBufferColorSpace:dt}},[dt]:{primaries:e,whitePoint:n,transfer:wt,toXYZ:hp,fromXYZ:up,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:dt}}}),i}function ss(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function qr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function au(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Zl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Fe("Texture: Unable to serialize Texture."),{})}function cu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}function xu(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Js.fromArray(i,r);let o=s.x*Math.abs(Js.x)+s.y*Math.abs(Js.y)+s.z*Math.abs(Js.z),l=e.dot(Js),c=t.dot(Js),u=n.dot(Js);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}function Ux(i,e,t,n,s,r,a,o){let l;if(e.side===Pn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===bi,o),l===null)return null;wl.copy(o),wl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(wl);return c<t.near||c>t.far?null:{distance:c,point:wl.clone(),object:i}}function El(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,vl),i.getVertexPosition(l,Ml),i.getVertexPosition(c,bl);let u=Ux(i,e,t,n,vl,Ml,bl,bp);if(u){let h=new P;Ps.getBarycoord(bp,vl,Ml,bl,h),s&&(u.uv=Ps.getInterpolatedAttribute(s,o,l,c,h,new ie)),r&&(u.uv1=Ps.getInterpolatedAttribute(r,o,l,c,h,new ie)),a&&(u.normal=Ps.getInterpolatedAttribute(a,o,l,c,h,new P),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new P,materialIndex:0};Ps.getNormal(vl,Ml,bl,f.normal),u.face=f,u.barycoord=h}return u}function Il(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Ql.fromBufferAttribute(o,s),ec.fromBufferAttribute(o,r),t.distanceSqToSegment(Ql,ec,Au,Lp)>n)return;Au.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Au);if(!(c<e.near||c>e.far))return{distance:c,point:Lp.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}function Fp(i,e,t,n,s,r,a){let o=Bu.distanceSqToPoint(i);if(o<t){let l=new P;Bu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}function gf(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,h){let f=(a-r)/c-(o-r)/(c+u)+(o-a)/u,d=(o-a)/u-(l-a)/(u+h)+(l-o)/h;f*=u,d*=u,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}function kp(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Gx(i,e){let t=1-i;return t*t*e}function Vx(i,e){return 2*(1-i)*i*e}function Wx(i,e){return i*i*e}function qa(i,e,t,n){return Gx(i,e)+Vx(i,t)+Wx(i,n)}function Xx(i,e){let t=1-i;return t*t*t*e}function qx(i,e){let t=1-i;return 3*t*t*i*e}function Yx(i,e){return 3*(1-i)*i*i*e}function Kx(i,e){return i*i*i*e}function Ya(i,e,t,n,s){return Xx(i,e)+qx(i,t)+Yx(i,n)+Kx(i,s)}function jx(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Im(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=e_(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let u=o,h=l;for(let f=t;f<s;f+=t){let d=i[f],p=i[f+1];d<o&&(o=d),p<l&&(l=p),d>u&&(u=d),p>h&&(h=p)}c=Math.max(u-o,h-l),c=c!==0?32767/c:0}return mo(r,a,t,o,l,c,0),a}function Im(i,e,t,n,s){let r;if(s===u_(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Op(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Op(a/n|0,i[a],i[a+1],r);return r&&la(r,r.next)&&(xo(r),r=r.next),r}function hr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(la(t,t.next)||Kt(t.prev,t,t.next)===0)){if(xo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function mo(i,e,t,n,s,r,a){if(!i)return;!a&&r&&r_(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Jx(i,n,s,r):Zx(i)){e.push(l.i,i.i,c.i),xo(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=$x(hr(i),e),mo(i,e,t,n,s,r,2)):a===2&&Qx(i,e,t,n,s,r):mo(hr(i),e,t,n,s,r,1);break}}}function Zx(i){let e=i.prev,t=i,n=i.next;if(Kt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,u=Math.min(s,r,a),h=Math.min(o,l,c),f=Math.max(s,r,a),d=Math.max(o,l,c),p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=f&&p.y>=h&&p.y<=d&&Va(s,o,r,l,a,c,p.x,p.y)&&Kt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Jx(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Kt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,h=r.y,f=a.y,d=Math.min(o,l,c),p=Math.min(u,h,f),x=Math.max(o,l,c),g=Math.max(u,h,f),m=zu(d,p,e,t,n),_=zu(x,g,e,t,n),v=i.prevZ,y=i.nextZ;for(;v&&v.z>=m&&y&&y.z<=_;){if(v.x>=d&&v.x<=x&&v.y>=p&&v.y<=g&&v!==s&&v!==a&&Va(o,u,l,h,c,f,v.x,v.y)&&Kt(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=d&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==a&&Va(o,u,l,h,c,f,y.x,y.y)&&Kt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=m;){if(v.x>=d&&v.x<=x&&v.y>=p&&v.y<=g&&v!==s&&v!==a&&Va(o,u,l,h,c,f,v.x,v.y)&&Kt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=d&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==a&&Va(o,u,l,h,c,f,y.x,y.y)&&Kt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function $x(i,e){let t=i;do{let n=t.prev,s=t.next.next;!la(n,s)&&Lm(n,t,t.next,s)&&go(n,s)&&go(s,n)&&(e.push(n.i,t.i,s.i),xo(t),xo(t.next),t=i=s),t=t.next}while(t!==i);return hr(t)}function Qx(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&l_(a,o)){let l=Dm(a,o);a=hr(a,a.next),l=hr(l,l.next),mo(a,e,t,n,s,r,0),mo(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function e_(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Im(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(o_(c))}s.sort(t_);for(let r=0;r<s.length;r++)t=n_(s[r],t);return t}function t_(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function n_(i,e){let t=i_(i,e);if(!t)return e;let n=Dm(t,i);return hr(n,n.next),hr(t,t.next)}function i_(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(la(i,t))return t;do{if(la(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,a=t.x<t.next.x?t:t.next,h===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Pm(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let h=Math.abs(s-t.y)/(n-t.x);go(t,i)&&(h<u||h===u&&(t.x>a.x||t.x===a.x&&s_(a,t)))&&(a=t,u=h)}t=t.next}while(t!==o);return a}function s_(i,e){return Kt(i.prev,i,e.prev)<0&&Kt(e.next,i,i.next)<0}function r_(i,e,t,n){let s=i;do s.z===0&&(s.z=zu(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,a_(s)}function a_(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function zu(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function o_(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Pm(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Va(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Pm(i,e,t,n,s,r,a,o)}function l_(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!c_(i,e)&&(go(i,e)&&go(e,i)&&h_(i,e)&&(Kt(i.prev,i,e.prev)||Kt(i,e.prev,e))||la(i,e)&&Kt(i.prev,i,i.next)>0&&Kt(e.prev,e,e.next)>0)}function Kt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function la(i,e){return i.x===e.x&&i.y===e.y}function Lm(i,e,t,n){let s=Ul(Kt(i,e,t)),r=Ul(Kt(i,e,n)),a=Ul(Kt(t,n,i)),o=Ul(Kt(t,n,e));return!!(s!==r&&a!==o||s===0&&Nl(i,t,e)||r===0&&Nl(i,n,e)||a===0&&Nl(t,i,n)||o===0&&Nl(t,e,n))}function Nl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ul(i){return i>0?1:i<0?-1:0}function c_(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Lm(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function go(i,e){return Kt(i.prev,i,i.next)<0?Kt(i,e,i.next)>=0&&Kt(i,i.prev,e)>=0:Kt(i,e,i.prev)<0||Kt(i,i.next,e)<0}function h_(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Dm(i,e){let t=Hu(i.i,i.x,i.y),n=Hu(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Op(i,e,t,n){let s=Hu(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function xo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Hu(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function u_(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}function Bp(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function zp(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}function d_(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}function gr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(Fe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function kn(i){let e={};for(let t=0;t<i.length;t++){let n=gr(i[t]);for(let s in n)e[s]=n[s]}return e}function p_(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function xf(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:gt.workingColorSpace}function Fl(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function x_(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Hp(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function Um(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}function __(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Oi;case"vector":case"vector2":case"vector3":case"vector4":return zi;case"color":return Mo;case"quaternion":return Bi;case"bool":case"boolean":return hs;case"string":return us}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function y_(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=__(i.type);if(i.times===void 0){let t=[],n=[];Um(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}function Gp(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}function vf(i,e,t,n){let s=R_(n);switch(t){case hf:return i*e;case Ac:return i*e/s.components*s.byteLength;case Rc:return i*e/s.components*s.byteLength;case mr:return i*e*2/s.components*s.byteLength;case Cc:return i*e*2/s.components*s.byteLength;case uf:return i*e*3/s.components*s.byteLength;case ri:return i*e*4/s.components*s.byteLength;case Ic:return i*e*4/s.components*s.byteLength;case Po:case Lo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Do:case No:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Lc:case Nc:return Math.max(i,16)*Math.max(e,8)/4;case Pc:case Dc:return Math.max(i,8)*Math.max(e,8)/2;case Uc:case Fc:case Oc:case Bc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case kc:case zc:case Hc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Gc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Vc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Wc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Xc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case qc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Yc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Kc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case jc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Zc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Jc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case $c:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Qc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case eh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case th:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case nh:case ih:case sh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case rh:case ah:return Math.ceil(i/4)*Math.ceil(e/4)*8;case oh:case lh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function R_(i){switch(i){case qn:case af:return{byteLength:1,components:1};case fa:case of:case Wi:return{byteLength:2,components:1};case Ec:case Tc:return{byteLength:2,components:4};case Ei:case wc:case si:return{byteLength:4,components:1};case lf:case cf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}var Yp,Ku,Kp,Ro,yc,ha,bi,Pn,ln,Vi,nr,ju,Zu,Ju,jp,Ls,Zp,Jp,$p,Qp,em,tm,nm,im,zl,Hl,sm,rm,am,om,lm,cm,hm,um,fm,Gl,Vl,Wl,ir,Xl,ql,Yl,Kl,vc,dm,pm,Si,$u,Qu,ef,Co,tf,nf,sf,Du,mm,rf,Bs,dr,Mc,bc,Io,Rn,hi,Yr,nn,Sc,pr,sn,ua,wi,qn,af,of,fa,wc,Ei,si,Wi,Ec,Tc,da,lf,cf,hf,uf,ri,Ui,zs,Ac,Rc,mr,Cc,Ic,Po,Lo,Do,No,Pc,Lc,Dc,Nc,Uc,Fc,kc,Oc,Bc,zc,Hc,Gc,Vc,Wc,Xc,qc,Yc,Kc,jc,Zc,Jc,$c,Qc,eh,th,nh,ih,sh,rh,ah,oh,lh,sr,rr,Bl,Nu,Uu,Fu,ku,gm,ff,Uo,pa,xm,ch,_m,ds,dt,Cn,Ka,wt,er,Ou,ym,vm,Mm,hh,bm,Sm,uh,wm,jl,df,Mi,Kr,op,Zr,Rm,rs,Nn,lp,Wa,ar,mf,ie,Qn,P,su,cp,rt,ru,hp,up,gt,Lr,Zl,bx,Jr,Sx,ou,fn,Ht,Jl,ei,Ja,$l,Qe,Dr,xi,wx,Ex,Es,hl,Jn,fp,dp,fi,$a,Tx,pp,Nr,$i,ul,Fa,Ax,Rx,mp,gp,xp,_p,Cx,Ur,lu,Gt,Ge,Ix,$r,Cm,Ts,fl,Ae,Un,Qa,as,_i,Qi,hu,es,Fr,kr,yp,uu,fu,du,pu,mu,gu,Ps,Hn,ts,yi,dl,Or,Br,zr,As,Rs,Zs,ka,pl,ml,Js,on,gl,Px,Qt,eo,to,$e,Lx,Oa,_u,Wn,Dx,ci,yu,Hr,$n,Ba,bn,Et,Qr,zn,ea,Nx,Gn,ns,vu,xl,Cs,Mu,_l,bu,or,jt,vp,$s,yl,Mp,vl,Ml,bl,Su,Sl,bp,wl,me,Sp,wp,Ep,Fx,Tp,Tl,wu,Ap,Eu,no,ta,na,Rp,kx,io,Ds,Gr,Cp,Al,Ip,Ox,za,Ha,os,Tu,Bx,zx,Di,Qs,Hx,Rl,ia,Ns,Ql,ec,Pp,Ga,Cl,Au,Lp,lr,Dp,Np,cr,so,sa,Up,Bu,Pl,Ll,ro,ao,In,Us,tc,oo,xt,ls,cs,Zt,ra,ti,aa,nc,Dl,Ru,Cu,Iu,Fi,lo,ic,co,sc,ho,uo,fo,rc,ac,po,oa,Gu,tr,_o,f_,yo,Xt,Fs,Sn,di,ks,Nm,m_,g_,ni,oc,Me,dn,vo,lc,cc,ki,hc,uc,fc,dc,Xn,hs,Mo,Oi,pc,Bi,us,zi,bo,Ni,mc,Fm,Hi,is,Vu,ca,Vr,gc,Fn,ur,fr,Pu,Vp,Wp,So,kl,Ol,Li,wo,Is,Xp,qp,$t,Wu,Eo,Xu,ii,Os,qu,Gi,fs,Lu,To,Wr,Xr,xc,_c,Ao,_f,v_,yf,M_,b_,S_,w_,E_,T_,A_,Yu,Ot,g2,Mf=Mn(()=>{Yp=0,Ku=1,Kp=2,Ro=1,yc=2,ha=3,bi=0,Pn=1,ln=2,Vi=0,nr=1,ju=2,Zu=3,Ju=4,jp=5,Ls=100,Zp=101,Jp=102,$p=103,Qp=104,em=200,tm=201,nm=202,im=203,zl=204,Hl=205,sm=206,rm=207,am=208,om=209,lm=210,cm=211,hm=212,um=213,fm=214,Gl=0,Vl=1,Wl=2,ir=3,Xl=4,ql=5,Yl=6,Kl=7,vc=0,dm=1,pm=2,Si=0,$u=1,Qu=2,ef=3,Co=4,tf=5,nf=6,sf=7,Du="attached",mm="detached",rf=300,Bs=301,dr=302,Mc=303,bc=304,Io=306,Rn=1e3,hi=1001,Yr=1002,nn=1003,Sc=1004,pr=1005,sn=1006,ua=1007,wi=1008,qn=1009,af=1010,of=1011,fa=1012,wc=1013,Ei=1014,si=1015,Wi=1016,Ec=1017,Tc=1018,da=1020,lf=35902,cf=35899,hf=1021,uf=1022,ri=1023,Ui=1026,zs=1027,Ac=1028,Rc=1029,mr=1030,Cc=1031,Ic=1033,Po=33776,Lo=33777,Do=33778,No=33779,Pc=35840,Lc=35841,Dc=35842,Nc=35843,Uc=36196,Fc=37492,kc=37496,Oc=37488,Bc=37489,zc=37490,Hc=37491,Gc=37808,Vc=37809,Wc=37810,Xc=37811,qc=37812,Yc=37813,Kc=37814,jc=37815,Zc=37816,Jc=37817,$c=37818,Qc=37819,eh=37820,th=37821,nh=36492,ih=36494,sh=36495,rh=36283,ah=36284,oh=36285,lh=36286,sr=2300,rr=2301,Bl=2302,Nu=2303,Uu=2400,Fu=2401,ku=2402,gm=2500,ff=0,Uo=1,pa=2,xm=3200,ch=0,_m=1,ds="",dt="srgb",Cn="srgb-linear",Ka="linear",wt="srgb",er=7680,Ou=519,ym=512,vm=513,Mm=514,hh=515,bm=516,Sm=517,uh=518,wm=519,jl=35044,df="300 es",Mi=2e3,Kr=2001;op={},Zr=null;Rm={[Gl]:Vl,[Wl]:Yl,[Xl]:Kl,[ir]:ql,[Vl]:Gl,[Yl]:Wl,[Kl]:Xl,[ql]:ir},rs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],lp=1234567,Wa=Math.PI/180,ar=180/Math.PI;mf={DEG2RAD:Wa,RAD2DEG:ar,generateUUID:ui,clamp:lt,euclideanModulo:pf,mapLinear:rx,inverseLerp:ax,lerp:Xa,damp:ox,pingpong:lx,smoothstep:cx,smootherstep:hx,randInt:ux,randFloat:fx,randFloatSpread:dx,seededRandom:px,degToRad:mx,radToDeg:gx,isPowerOfTwo:xx,ceilPowerOfTwo:_x,floorPowerOfTwo:yx,setQuaternionFromProperEuler:vx,normalize:Rt,denormalize:vi},ie=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Qn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],f=r[a+0],d=r[a+1],p=r[a+2],x=r[a+3];if(h!==x||l!==f||c!==d||u!==p){let g=l*f+c*d+u*p+h*x;g<0&&(f=-f,d=-d,p=-p,x=-x,g=-g);let m=1-o;if(g<.9995){let _=Math.acos(g),v=Math.sin(_);m=Math.sin(m*_)/v,o=Math.sin(o*_)/v,l=l*m+f*o,c=c*m+d*o,u=u*m+p*o,h=h*m+x*o}else{l=l*m+f*o,c=c*m+d*o,u=u*m+p*o,h=h*m+x*o;let _=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=_,c*=_,u*=_,h*=_}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return e[t]=o*p+u*h+l*d-c*f,e[t+1]=l*p+u*f+c*h-o*d,e[t+2]=c*p+u*d+o*f-l*h,e[t+3]=u*p-o*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),h=o(r/2),f=l(n/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"YXZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"ZXY":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"ZYX":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"YZX":this._x=f*u*h+c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h-f*d*p;break;case"XZY":this._x=f*u*h-c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h+f*d*p;break;default:Fe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+o+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>h){let d=2*Math.sqrt(1+n-o-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>h){let d=2*Math.sqrt(1+o-n-h);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(lt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(cp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(cp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),h=2*(r*n-a*t);return this.x=t+l*c+a*h-o*u,this.y=n+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return su.copy(this).projectOnVector(e),this.sub(su)}reflect(e){return this.sub(su.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},su=new P,cp=new Qn,rt=class i{constructor(e,t,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],p=n[8],x=s[0],g=s[3],m=s[6],_=s[1],v=s[4],y=s[7],E=s[2],S=s[5],T=s[8];return r[0]=a*x+o*_+l*E,r[3]=a*g+o*v+l*S,r[6]=a*m+o*y+l*T,r[1]=c*x+u*_+h*E,r[4]=c*g+u*v+h*S,r[7]=c*m+u*y+h*T,r[2]=f*x+d*_+p*E,r[5]=f*g+d*v+p*S,r[8]=f*m+d*y+p*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,f=o*l-u*r,d=c*r-a*l,p=t*h+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=h*x,e[1]=(s*c-u*n)*x,e[2]=(o*n-s*a)*x,e[3]=f*x,e[4]=(u*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(ru.makeScale(e,t)),this}rotate(e){return this.premultiply(ru.makeRotation(-e)),this}translate(e,t){return this.premultiply(ru.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ru=new rt,hp=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),up=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);gt=Mx();Zl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Lr===void 0&&(Lr=jr("canvas")),Lr.width=e.width,Lr.height=e.height;let s=Lr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Lr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=jr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ss(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ss(t[n]/255)*255):t[n]=ss(t[n]);return{data:t,width:e.width,height:e.height}}else return Fe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},bx=0,Jr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:bx++}),this.uuid=ui(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(au(s[a].image)):r.push(au(s[a]))}else r=au(s);n.url=r}return t||(e.images[this.uuid]=n),n}};Sx=0,ou=new P,fn=class i extends rs{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=hi,s=hi,r=sn,a=wi,o=ri,l=qn,c=i.DEFAULT_ANISOTROPY,u=ds){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sx++}),this.uuid=ui(),this.name="",this.source=new Jr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ie(0,0),this.repeat=new ie(1,1),this.center=new ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ou).x}get height(){return this.source.getSize(ou).y}get depth(){return this.source.getSize(ou).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Fe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Fe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==rf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Rn:e.x=e.x-Math.floor(e.x);break;case hi:e.x=e.x<0?0:1;break;case Yr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Rn:e.y=e.y-Math.floor(e.y);break;case hi:e.y=e.y<0?0:1;break;case Yr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=rf;fn.DEFAULT_ANISOTROPY=1;Ht=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,y=(d+1)/2,E=(m+1)/2,S=(u+f)/4,T=(h+x)/4,M=(p+g)/4;return v>y&&v>E?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=S/n,r=T/n):y>E?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=S/s,r=M/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=T/r,s=M/r),this.set(n,s,r,t),this}let _=Math.sqrt((g-p)*(g-p)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(h-x)/_,this.z=(f-u)/_,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this.w=lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this.w=lt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Jl=class extends rs{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:sn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ht(0,0,e,t),this.scissorTest=!1,this.viewport=new Ht(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:n.depth},r=new fn(s),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:sn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Jr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ei=class extends Jl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ja=class extends fn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},$l=class extends fn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Qe=class i{constructor(e,t,n,s,r,a,o,l,c,u,h,f,d,p,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,h,f,d,p,x,g)}set(e,t,n,s,r,a,o,l,c,u,h,f,d,p,x,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=f,m[3]=d,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Dr.setFromMatrixColumn(e,0).length(),r=1/Dr.setFromMatrixColumn(e,1).length(),a=1/Dr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=a*u,d=a*h,p=o*u,x=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+p*c,t[5]=f-x*c,t[9]=-o*l,t[2]=x-f*c,t[6]=p+d*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*u,d=l*h,p=c*u,x=c*h;t[0]=f+x*o,t[4]=p*o-d,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=d*o-p,t[6]=x+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*u,d=l*h,p=c*u,x=c*h;t[0]=f-x*o,t[4]=-a*h,t[8]=p+d*o,t[1]=d+p*o,t[5]=a*u,t[9]=x-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*u,d=a*h,p=o*u,x=o*h;t[0]=l*u,t[4]=p*c-d,t[8]=f*c+x,t[1]=l*h,t[5]=x*c+f,t[9]=d*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,d=a*c,p=o*l,x=o*c;t[0]=l*u,t[4]=x-f*h,t[8]=p*h+d,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=d*h+p,t[10]=f-x*h}else if(e.order==="XZY"){let f=a*l,d=a*c,p=o*l,x=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+x,t[5]=a*u,t[9]=d*h-p,t[2]=p*h-d,t[6]=o*u,t[10]=x*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(wx,e,Ex)}lookAt(e,t,n){let s=this.elements;return Jn.subVectors(e,t),Jn.lengthSq()===0&&(Jn.z=1),Jn.normalize(),Es.crossVectors(n,Jn),Es.lengthSq()===0&&(Math.abs(n.z)===1?Jn.x+=1e-4:Jn.z+=1e-4,Jn.normalize(),Es.crossVectors(n,Jn)),Es.normalize(),hl.crossVectors(Jn,Es),s[0]=Es.x,s[4]=hl.x,s[8]=Jn.x,s[1]=Es.y,s[5]=hl.y,s[9]=Jn.y,s[2]=Es.z,s[6]=hl.z,s[10]=Jn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],p=n[2],x=n[6],g=n[10],m=n[14],_=n[3],v=n[7],y=n[11],E=n[15],S=s[0],T=s[4],M=s[8],w=s[12],L=s[1],C=s[5],N=s[9],k=s[13],H=s[2],O=s[6],G=s[10],V=s[14],J=s[3],Q=s[7],re=s[11],xe=s[15];return r[0]=a*S+o*L+l*H+c*J,r[4]=a*T+o*C+l*O+c*Q,r[8]=a*M+o*N+l*G+c*re,r[12]=a*w+o*k+l*V+c*xe,r[1]=u*S+h*L+f*H+d*J,r[5]=u*T+h*C+f*O+d*Q,r[9]=u*M+h*N+f*G+d*re,r[13]=u*w+h*k+f*V+d*xe,r[2]=p*S+x*L+g*H+m*J,r[6]=p*T+x*C+g*O+m*Q,r[10]=p*M+x*N+g*G+m*re,r[14]=p*w+x*k+g*V+m*xe,r[3]=_*S+v*L+y*H+E*J,r[7]=_*T+v*C+y*O+E*Q,r[11]=_*M+v*N+y*G+E*re,r[15]=_*w+v*k+y*V+E*xe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],p=e[3],x=e[7],g=e[11],m=e[15],_=l*d-c*f,v=o*d-c*h,y=o*f-l*h,E=a*d-c*u,S=a*f-l*u,T=a*h-o*u;return t*(x*_-g*v+m*y)-n*(p*_-g*E+m*S)+s*(p*v-x*E+m*T)-r*(p*y-x*S+g*T)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],p=e[12],x=e[13],g=e[14],m=e[15],_=t*o-n*a,v=t*l-s*a,y=t*c-r*a,E=n*l-s*o,S=n*c-r*o,T=s*c-r*l,M=u*x-h*p,w=u*g-f*p,L=u*m-d*p,C=h*g-f*x,N=h*m-d*x,k=f*m-d*g,H=_*k-v*N+y*C+E*L-S*w+T*M;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/H;return e[0]=(o*k-l*N+c*C)*O,e[1]=(s*N-n*k-r*C)*O,e[2]=(x*T-g*S+m*E)*O,e[3]=(f*S-h*T-d*E)*O,e[4]=(l*L-a*k-c*w)*O,e[5]=(t*k-s*L+r*w)*O,e[6]=(g*y-p*T-m*v)*O,e[7]=(u*T-f*y+d*v)*O,e[8]=(a*N-o*L+c*M)*O,e[9]=(n*L-t*N-r*M)*O,e[10]=(p*S-x*y+m*_)*O,e[11]=(h*y-u*S-d*_)*O,e[12]=(o*w-a*C-l*M)*O,e[13]=(t*C-n*w+s*M)*O,e[14]=(x*v-p*E-g*_)*O,e[15]=(u*E-h*v+f*_)*O,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,h=o+o,f=r*c,d=r*u,p=r*h,x=a*u,g=a*h,m=o*h,_=l*c,v=l*u,y=l*h,E=n.x,S=n.y,T=n.z;return s[0]=(1-(x+m))*E,s[1]=(d+y)*E,s[2]=(p-v)*E,s[3]=0,s[4]=(d-y)*S,s[5]=(1-(f+m))*S,s[6]=(g+_)*S,s[7]=0,s[8]=(p+v)*T,s[9]=(g-_)*T,s[10]=(1-(f+x))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinant();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Dr.set(s[0],s[1],s[2]).length(),o=Dr.set(s[4],s[5],s[6]).length(),l=Dr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),xi.copy(this);let c=1/a,u=1/o,h=1/l;return xi.elements[0]*=c,xi.elements[1]*=c,xi.elements[2]*=c,xi.elements[4]*=u,xi.elements[5]*=u,xi.elements[6]*=u,xi.elements[8]*=h,xi.elements[9]*=h,xi.elements[10]*=h,t.setFromRotationMatrix(xi),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Mi,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===Mi)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Kr)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Mi,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===Mi)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===Kr)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Dr=new P,xi=new Qe,wx=new P(0,0,0),Ex=new P(1,1,1),Es=new P,hl=new P,Jn=new P,fp=new Qe,dp=new Qn,fi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-lt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(lt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-lt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(lt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Fe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return fp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(fp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return dp.setFromEuler(this),this.setFromQuaternion(dp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fi.DEFAULT_ORDER="XYZ";$a=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Tx=0,pp=new P,Nr=new Qn,$i=new Qe,ul=new P,Fa=new P,Ax=new P,Rx=new Qn,mp=new P(1,0,0),gp=new P(0,1,0),xp=new P(0,0,1),_p={type:"added"},Cx={type:"removed"},Ur={type:"childadded",child:null},lu={type:"childremoved",child:null},Gt=class i extends rs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tx++}),this.uuid=ui(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new P,t=new fi,n=new Qn,s=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Qe},normalMatrix:{value:new rt}}),this.matrix=new Qe,this.matrixWorld=new Qe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $a,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Nr.setFromAxisAngle(e,t),this.quaternion.multiply(Nr),this}rotateOnWorldAxis(e,t){return Nr.setFromAxisAngle(e,t),this.quaternion.premultiply(Nr),this}rotateX(e){return this.rotateOnAxis(mp,e)}rotateY(e){return this.rotateOnAxis(gp,e)}rotateZ(e){return this.rotateOnAxis(xp,e)}translateOnAxis(e,t){return pp.copy(e).applyQuaternion(this.quaternion),this.position.add(pp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(mp,e)}translateY(e){return this.translateOnAxis(gp,e)}translateZ(e){return this.translateOnAxis(xp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4($i.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ul.copy(e):ul.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Fa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$i.lookAt(Fa,ul,this.up):$i.lookAt(ul,Fa,this.up),this.quaternion.setFromRotationMatrix($i),s&&($i.extractRotation(s.matrixWorld),Nr.setFromRotationMatrix($i),this.quaternion.premultiply(Nr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(_p),Ur.child=e,this.dispatchEvent(Ur),Ur.child=null):je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Cx),lu.child=e,this.dispatchEvent(lu),lu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),$i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),$i.multiply(e.parent.matrixWorld)),e.applyMatrix4($i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(_p),Ur.child=e,this.dispatchEvent(Ur),Ur.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fa,e,Ax),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fa,Rx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),f=a(e.skeletons),d=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),e.pivot!==null&&(this.pivot=e.pivot.clone()),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Gt.DEFAULT_UP=new P(0,1,0);Gt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Ge=class extends Gt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ix={type:"move"},$r=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ge,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ge,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ge,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ix)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ge;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Cm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ts={h:0,s:0,l:0},fl={h:0,s:0,l:0};Ae=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=dt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=gt.workingColorSpace){return this.r=e,this.g=t,this.b=n,gt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=gt.workingColorSpace){if(e=pf(e,1),t=lt(t,0,1),n=lt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=cu(a,r,e+1/3),this.g=cu(a,r,e),this.b=cu(a,r,e-1/3)}return gt.colorSpaceToWorking(this,s),this}setStyle(e,t=dt){function n(r){r!==void 0&&parseFloat(r)<1&&Fe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Fe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Fe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=dt){let n=Cm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Fe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ss(e.r),this.g=ss(e.g),this.b=ss(e.b),this}copyLinearToSRGB(e){return this.r=qr(e.r),this.g=qr(e.g),this.b=qr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=dt){return gt.workingToColorSpace(Un.copy(this),e),Math.round(lt(Un.r*255,0,255))*65536+Math.round(lt(Un.g*255,0,255))*256+Math.round(lt(Un.b*255,0,255))}getHexString(e=dt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.workingToColorSpace(Un.copy(this),t);let n=Un.r,s=Un.g,r=Un.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=gt.workingColorSpace){return gt.workingToColorSpace(Un.copy(this),t),e.r=Un.r,e.g=Un.g,e.b=Un.b,e}getStyle(e=dt){gt.workingToColorSpace(Un.copy(this),e);let t=Un.r,n=Un.g,s=Un.b;return e!==dt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ts),this.setHSL(Ts.h+e,Ts.s+t,Ts.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ts),e.getHSL(fl);let n=Xa(Ts.h,fl.h,t),s=Xa(Ts.s,fl.s,t),r=Xa(Ts.l,fl.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Un=new Ae;Ae.NAMES=Cm;Qa=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ae(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},as=class extends Gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fi,this.environmentIntensity=1,this.environmentRotation=new fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},_i=new P,Qi=new P,hu=new P,es=new P,Fr=new P,kr=new P,yp=new P,uu=new P,fu=new P,du=new P,pu=new Ht,mu=new Ht,gu=new Ht,Ps=class i{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),_i.subVectors(e,t),s.cross(_i);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){_i.subVectors(s,t),Qi.subVectors(n,t),hu.subVectors(e,t);let a=_i.dot(_i),o=_i.dot(Qi),l=_i.dot(hu),c=Qi.dot(Qi),u=Qi.dot(hu),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(c*l-o*u)*f,p=(a*u-o*l)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,es)===null?!1:es.x>=0&&es.y>=0&&es.x+es.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,es)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,es.x),l.addScaledVector(a,es.y),l.addScaledVector(o,es.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return pu.setScalar(0),mu.setScalar(0),gu.setScalar(0),pu.fromBufferAttribute(e,t),mu.fromBufferAttribute(e,n),gu.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(pu,r.x),a.addScaledVector(mu,r.y),a.addScaledVector(gu,r.z),a}static isFrontFacing(e,t,n,s){return _i.subVectors(n,t),Qi.subVectors(e,t),_i.cross(Qi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _i.subVectors(this.c,this.b),Qi.subVectors(this.a,this.b),_i.cross(Qi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Fr.subVectors(s,n),kr.subVectors(r,n),uu.subVectors(e,n);let l=Fr.dot(uu),c=kr.dot(uu);if(l<=0&&c<=0)return t.copy(n);fu.subVectors(e,s);let u=Fr.dot(fu),h=kr.dot(fu);if(u>=0&&h<=u)return t.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(n).addScaledVector(Fr,a);du.subVectors(e,r);let d=Fr.dot(du),p=kr.dot(du);if(p>=0&&d<=p)return t.copy(r);let x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(kr,o);let g=u*p-d*h;if(g<=0&&h-u>=0&&d-p>=0)return yp.subVectors(r,s),o=(h-u)/(h-u+(d-p)),t.copy(s).addScaledVector(yp,o);let m=1/(g+x+f);return a=x*m,o=f*m,t.copy(n).addScaledVector(Fr,a).addScaledVector(kr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Hn=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(yi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(yi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=yi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,yi):yi.fromBufferAttribute(r,a),yi.applyMatrix4(e.matrixWorld),this.expandByPoint(yi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),dl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),dl.copy(n.boundingBox)),dl.applyMatrix4(e.matrixWorld),this.union(dl)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,yi),yi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ka),pl.subVectors(this.max,ka),Or.subVectors(e.a,ka),Br.subVectors(e.b,ka),zr.subVectors(e.c,ka),As.subVectors(Br,Or),Rs.subVectors(zr,Br),Zs.subVectors(Or,zr);let t=[0,-As.z,As.y,0,-Rs.z,Rs.y,0,-Zs.z,Zs.y,As.z,0,-As.x,Rs.z,0,-Rs.x,Zs.z,0,-Zs.x,-As.y,As.x,0,-Rs.y,Rs.x,0,-Zs.y,Zs.x,0];return!xu(t,Or,Br,zr,pl)||(t=[1,0,0,0,1,0,0,0,1],!xu(t,Or,Br,zr,pl))?!1:(ml.crossVectors(As,Rs),t=[ml.x,ml.y,ml.z],xu(t,Or,Br,zr,pl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,yi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(yi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ts[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ts[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ts[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ts[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ts[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ts[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ts[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ts[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ts),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ts=[new P,new P,new P,new P,new P,new P,new P,new P],yi=new P,dl=new Hn,Or=new P,Br=new P,zr=new P,As=new P,Rs=new P,Zs=new P,ka=new P,pl=new P,ml=new P,Js=new P;on=new P,gl=new ie,Px=0,Qt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Px++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=jl,this.updateRanges=[],this.gpuType=si,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)gl.fromBufferAttribute(this,t),gl.applyMatrix3(e),this.setXY(t,gl.x,gl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix3(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix4(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyNormalMatrix(e),this.setXYZ(t,on.x,on.y,on.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.transformDirection(e),this.setXYZ(t,on.x,on.y,on.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=vi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Rt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=vi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=vi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=vi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=vi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array),s=Rt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array),s=Rt(s,this.array),r=Rt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==jl&&(e.usage=this.usage),e}},eo=class extends Qt{constructor(e,t,n){super(new Uint16Array(e),t,n)}},to=class extends Qt{constructor(e,t,n){super(new Uint32Array(e),t,n)}},$e=class extends Qt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Lx=new Hn,Oa=new P,_u=new P,Wn=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Lx.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Oa.subVectors(e,this.center);let t=Oa.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Oa,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(_u.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Oa.copy(e.center).add(_u)),this.expandByPoint(Oa.copy(e.center).sub(_u))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Dx=0,ci=new Qe,yu=new Gt,Hr=new P,$n=new Hn,Ba=new Hn,bn=new P,Et=class i extends rs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Dx++}),this.uuid=ui(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ix(e)?to:eo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new rt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ci.makeRotationFromQuaternion(e),this.applyMatrix4(ci),this}rotateX(e){return ci.makeRotationX(e),this.applyMatrix4(ci),this}rotateY(e){return ci.makeRotationY(e),this.applyMatrix4(ci),this}rotateZ(e){return ci.makeRotationZ(e),this.applyMatrix4(ci),this}translate(e,t,n){return ci.makeTranslation(e,t,n),this.applyMatrix4(ci),this}scale(e,t,n){return ci.makeScale(e,t,n),this.applyMatrix4(ci),this}lookAt(e){return yu.lookAt(e),yu.updateMatrix(),this.applyMatrix4(yu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hr).negate(),this.translate(Hr.x,Hr.y,Hr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new $e(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Fe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];$n.setFromBufferAttribute(r),this.morphTargetsRelative?(bn.addVectors(this.boundingBox.min,$n.min),this.boundingBox.expandByPoint(bn),bn.addVectors(this.boundingBox.max,$n.max),this.boundingBox.expandByPoint(bn)):(this.boundingBox.expandByPoint($n.min),this.boundingBox.expandByPoint($n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if($n.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ba.setFromBufferAttribute(o),this.morphTargetsRelative?(bn.addVectors($n.min,Ba.min),$n.expandByPoint(bn),bn.addVectors($n.max,Ba.max),$n.expandByPoint(bn)):($n.expandByPoint(Ba.min),$n.expandByPoint(Ba.max))}$n.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)bn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(bn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)bn.fromBufferAttribute(o,c),l&&(Hr.fromBufferAttribute(e,c),bn.add(Hr)),s=Math.max(s,n.distanceToSquared(bn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let M=0;M<n.count;M++)o[M]=new P,l[M]=new P;let c=new P,u=new P,h=new P,f=new ie,d=new ie,p=new ie,x=new P,g=new P;function m(M,w,L){c.fromBufferAttribute(n,M),u.fromBufferAttribute(n,w),h.fromBufferAttribute(n,L),f.fromBufferAttribute(r,M),d.fromBufferAttribute(r,w),p.fromBufferAttribute(r,L),u.sub(c),h.sub(c),d.sub(f),p.sub(f);let C=1/(d.x*p.y-p.x*d.y);isFinite(C)&&(x.copy(u).multiplyScalar(p.y).addScaledVector(h,-d.y).multiplyScalar(C),g.copy(h).multiplyScalar(d.x).addScaledVector(u,-p.x).multiplyScalar(C),o[M].add(x),o[w].add(x),o[L].add(x),l[M].add(g),l[w].add(g),l[L].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let M=0,w=_.length;M<w;++M){let L=_[M],C=L.start,N=L.count;for(let k=C,H=C+N;k<H;k+=3)m(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let v=new P,y=new P,E=new P,S=new P;function T(M){E.fromBufferAttribute(s,M),S.copy(E);let w=o[M];v.copy(w),v.sub(E.multiplyScalar(E.dot(w))).normalize(),y.crossVectors(S,w);let C=y.dot(l[M])<0?-1:1;a.setXYZW(M,v.x,v.y,v.z,C)}for(let M=0,w=_.length;M<w;++M){let L=_[M],C=L.start,N=L.count;for(let k=C,H=C+N;k<H;k+=3)T(e.getX(k+0)),T(e.getX(k+1)),T(e.getX(k+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Qt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new P,r=new P,a=new P,o=new P,l=new P,c=new P,u=new P,h=new P;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),x=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,g),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),o.add(u),l.add(u),c.add(u),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)bn.fromBufferAttribute(e,t),bn.normalize(),e.setXYZ(t,bn.x,bn.y,bn.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,h=o.normalized,f=new c.constructor(l.length*u),d=0,p=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*u;for(let m=0;m<u;m++)f[p++]=c[d++]}return new Qt(f,u,h)}if(this.index===null)return Fe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=e(f,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=jl,this.updateRanges=[],this.version=0,this.uuid=ui()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ui()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ui()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},zn=new P,ea=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)zn.fromBufferAttribute(this,t),zn.applyMatrix4(e),this.setXYZ(t,zn.x,zn.y,zn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)zn.fromBufferAttribute(this,t),zn.applyNormalMatrix(e),this.setXYZ(t,zn.x,zn.y,zn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)zn.fromBufferAttribute(this,t),zn.transformDirection(e),this.setXYZ(t,zn.x,zn.y,zn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=vi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Rt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=vi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=vi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=vi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=vi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array),s=Rt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array),s=Rt(s,this.array),r=Rt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){ja("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Qt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ja("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Nx=0,Gn=class extends rs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nx++}),this.uuid=ui(),this.name="",this.type="Material",this.blending=nr,this.side=bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zl,this.blendDst=Hl,this.blendEquation=Ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ae(0,0,0),this.blendAlpha=0,this.depthFunc=ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ou,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=er,this.stencilZFail=er,this.stencilZPass=er,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Fe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Fe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==nr&&(n.blending=this.blending),this.side!==bi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==zl&&(n.blendSrc=this.blendSrc),this.blendDst!==Hl&&(n.blendDst=this.blendDst),this.blendEquation!==Ls&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ir&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ou&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==er&&(n.stencilFail=this.stencilFail),this.stencilZFail!==er&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==er&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ns=new P,vu=new P,xl=new P,Cs=new P,Mu=new P,_l=new P,bu=new P,or=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ns)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ns.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ns.copy(this.origin).addScaledVector(this.direction,t),ns.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){vu.copy(e).add(t).multiplyScalar(.5),xl.copy(t).sub(e).normalize(),Cs.copy(this.origin).sub(vu);let r=e.distanceTo(t)*.5,a=-this.direction.dot(xl),o=Cs.dot(this.direction),l=-Cs.dot(xl),c=Cs.lengthSq(),u=Math.abs(1-a*a),h,f,d,p;if(u>0)if(h=a*l-o,f=a*o-l,p=r*u,h>=0)if(f>=-p)if(f<=p){let x=1/u;h*=x,f*=x,d=h*(h+a*f+2*o)+f*(a*h+f+2*l)+c}else f=r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f<=-p?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=p?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(vu).addScaledVector(xl,f),d}intersectSphere(e,t){ns.subVectors(e.center,this.origin);let n=ns.dot(this.direction),s=ns.dot(ns)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ns)!==null}intersectTriangle(e,t,n,s,r){Mu.subVectors(t,e),_l.subVectors(n,e),bu.crossVectors(Mu,_l);let a=this.direction.dot(bu),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Cs.subVectors(this.origin,e);let l=o*this.direction.dot(_l.crossVectors(Cs,_l));if(l<0)return null;let c=o*this.direction.dot(Mu.cross(Cs));if(c<0||l+c>a)return null;let u=-o*Cs.dot(bu);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},jt=class extends Gn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.combine=vc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},vp=new Qe,$s=new or,yl=new Wn,Mp=new P,vl=new P,Ml=new P,bl=new P,Su=new P,Sl=new P,bp=new P,wl=new P,me=class extends Gt{constructor(e=new Et,t=new jt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Sl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],h=r[l];u!==0&&(Su.fromBufferAttribute(h,e),a?Sl.addScaledVector(Su,u):Sl.addScaledVector(Su.sub(t),u))}t.add(Sl)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),yl.copy(n.boundingSphere),yl.applyMatrix4(r),$s.copy(e.ray).recast(e.near),!(yl.containsPoint($s.origin)===!1&&($s.intersectSphere(yl,Mp)===null||$s.origin.distanceToSquared(Mp)>(e.far-e.near)**2))&&(vp.copy(r).invert(),$s.copy(e.ray).applyMatrix4(vp),!(n.boundingBox!==null&&$s.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,$s)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=f.length;p<x;p++){let g=f[p],m=a[g.materialIndex],_=Math.max(g.start,d.start),v=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let y=_,E=v;y<E;y+=3){let S=o.getX(y),T=o.getX(y+1),M=o.getX(y+2);s=El(this,m,e,n,c,u,h,S,T,M),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let _=o.getX(g),v=o.getX(g+1),y=o.getX(g+2);s=El(this,a,e,n,c,u,h,_,v,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=f.length;p<x;p++){let g=f[p],m=a[g.materialIndex],_=Math.max(g.start,d.start),v=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let y=_,E=v;y<E;y+=3){let S=y,T=y+1,M=y+2;s=El(this,m,e,n,c,u,h,S,T,M),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let _=g,v=g+1,y=g+2;s=El(this,a,e,n,c,u,h,_,v,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};Sp=new P,wp=new Ht,Ep=new Ht,Fx=new P,Tp=new Qe,Tl=new P,wu=new Wn,Ap=new Qe,Eu=new or,no=class extends me{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Du,this.bindMatrix=new Qe,this.bindMatrixInverse=new Qe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Hn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Tl),this.boundingBox.expandByPoint(Tl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Wn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Tl),this.boundingSphere.expandByPoint(Tl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wu.copy(this.boundingSphere),wu.applyMatrix4(s),e.ray.intersectsSphere(wu)!==!1&&(Ap.copy(s).invert(),Eu.copy(e.ray).applyMatrix4(Ap),!(this.boundingBox!==null&&Eu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Eu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ht,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Du?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===mm?this.bindMatrixInverse.copy(this.bindMatrix).invert():Fe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;wp.fromBufferAttribute(s.attributes.skinIndex,e),Ep.fromBufferAttribute(s.attributes.skinWeight,e),Sp.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=Ep.getComponent(r);if(a!==0){let o=wp.getComponent(r);Tp.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Fx.copy(Sp).applyMatrix4(Tp),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},ta=class extends Gt{constructor(){super(),this.isBone=!0,this.type="Bone"}},na=class extends fn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=nn,u=nn,h,f){super(null,a,o,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Rp=new Qe,kx=new Qe,io=class i{constructor(e=[],t=[]){this.uuid=ui(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Fe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Qe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Qe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:kx;Rp.multiplyMatrices(o,t[r]),Rp.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new na(t,e,e,ri,si);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(Fe("Skeleton: No bone found with UUID:",r),a=new ta),this.bones.push(a),this.boneInverses.push(new Qe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},Ds=class extends Qt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Gr=new Qe,Cp=new Qe,Al=[],Ip=new Hn,Ox=new Qe,za=new me,Ha=new Wn,os=class extends me{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ds(new Float32Array(n*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ox)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Hn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Gr),Ip.copy(e.boundingBox).applyMatrix4(Gr),this.boundingBox.union(Ip)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Wn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Gr),Ha.copy(e.boundingSphere).applyMatrix4(Gr),this.boundingSphere.union(Ha)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=e.previousInstanceMatrix.clone()),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(za.geometry=this.geometry,za.material=this.material,za.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ha.copy(this.boundingSphere),Ha.applyMatrix4(n),e.ray.intersectsSphere(Ha)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Gr),Cp.multiplyMatrices(n,Gr),za.matrixWorld=Cp,za.raycast(e,Al);for(let a=0,o=Al.length;a<o;a++){let l=Al[a];l.instanceId=r,l.object=this,t.push(l)}Al.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ds(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new na(new Float32Array(s*this.count),s,this.count,Ac,si));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Tu=new P,Bx=new P,zx=new rt,Di=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Tu.subVectors(n,t).cross(Bx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Tu),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||zx.getNormalMatrix(e),s=this.coplanarPoint(Tu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Qs=new Wn,Hx=new ie(.5,.5),Rl=new P,ia=class{constructor(e=new Di,t=new Di,n=new Di,s=new Di,r=new Di,a=new Di){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Mi,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],d=r[7],p=r[8],x=r[9],g=r[10],m=r[11],_=r[12],v=r[13],y=r[14],E=r[15];if(s[0].setComponents(c-a,d-u,m-p,E-_).normalize(),s[1].setComponents(c+a,d+u,m+p,E+_).normalize(),s[2].setComponents(c+o,d+h,m+x,E+v).normalize(),s[3].setComponents(c-o,d-h,m-x,E-v).normalize(),n)s[4].setComponents(l,f,g,y).normalize(),s[5].setComponents(c-l,d-f,m-g,E-y).normalize();else if(s[4].setComponents(c-l,d-f,m-g,E-y).normalize(),t===Mi)s[5].setComponents(c+l,d+f,m+g,E+y).normalize();else if(t===Kr)s[5].setComponents(l,f,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Qs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Qs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Qs)}intersectsSprite(e){Qs.center.set(0,0,0);let t=Hx.distanceTo(e.center);return Qs.radius=.7071067811865476+t,Qs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Qs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Rl.x=s.normal.x>0?e.max.x:e.min.x,Rl.y=s.normal.y>0?e.max.y:e.min.y,Rl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Rl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ns=class extends Gn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ae(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ql=new P,ec=new P,Pp=new Qe,Ga=new or,Cl=new Wn,Au=new P,Lp=new P,lr=class extends Gt{constructor(e=new Et,t=new Ns){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Ql.fromBufferAttribute(t,s-1),ec.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ql.distanceTo(ec);e.setAttribute("lineDistance",new $e(n,1))}else Fe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Cl.copy(n.boundingSphere),Cl.applyMatrix4(s),Cl.radius+=r,e.ray.intersectsSphere(Cl)===!1)return;Pp.copy(s).invert(),Ga.copy(e.ray).applyMatrix4(Pp);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let x=d,g=p-1;x<g;x+=c){let m=u.getX(x),_=u.getX(x+1),v=Il(this,e,Ga,l,m,_,x);v&&t.push(v)}if(this.isLineLoop){let x=u.getX(p-1),g=u.getX(d),m=Il(this,e,Ga,l,x,g,p-1);m&&t.push(m)}}else{let d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let x=d,g=p-1;x<g;x+=c){let m=Il(this,e,Ga,l,x,x+1,x);m&&t.push(m)}if(this.isLineLoop){let x=Il(this,e,Ga,l,p-1,d,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};Dp=new P,Np=new P,cr=class extends lr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Dp.fromBufferAttribute(t,s),Np.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Dp.distanceTo(Np);e.setAttribute("lineDistance",new $e(n,1))}else Fe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},so=class extends lr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},sa=class extends Gn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ae(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Up=new Qe,Bu=new or,Pl=new Wn,Ll=new P,ro=class extends Gt{constructor(e=new Et,t=new sa){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Pl.copy(n.boundingSphere),Pl.applyMatrix4(s),Pl.radius+=r,e.ray.intersectsSphere(Pl)===!1)return;Up.copy(s).invert(),Bu.copy(e.ray).applyMatrix4(Up);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=f,x=d;p<x;p++){let g=c.getX(p);Ll.fromBufferAttribute(h,g),Fp(Ll,g,l,s,e,t,this)}}else{let f=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let p=f,x=d;p<x;p++)Ll.fromBufferAttribute(h,p),Fp(Ll,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};ao=class extends fn{constructor(e=[],t=Bs,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},In=class extends fn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Us=class extends fn{constructor(e,t,n=Ei,s,r,a,o=nn,l=nn,c,u=Ui,h=1){if(u!==Ui&&u!==zs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Jr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},tc=class extends Us{constructor(e,t=Ei,n=Bs,s,r,a=nn,o=nn,l,c=Ui){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},oo=class extends fn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},xt=class i extends Et{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],f=0,d=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new $e(c,3)),this.setAttribute("normal",new $e(u,3)),this.setAttribute("uv",new $e(h,2));function p(x,g,m,_,v,y,E,S,T,M,w){let L=y/T,C=E/M,N=y/2,k=E/2,H=S/2,O=T+1,G=M+1,V=0,J=0,Q=new P;for(let re=0;re<G;re++){let xe=re*C-k;for(let ye=0;ye<O;ye++){let Ke=ye*L-N;Q[x]=Ke*_,Q[g]=xe*v,Q[m]=H,c.push(Q.x,Q.y,Q.z),Q[x]=0,Q[g]=0,Q[m]=S>0?1:-1,u.push(Q.x,Q.y,Q.z),h.push(ye/T),h.push(1-re/M),V+=1}}for(let re=0;re<M;re++)for(let xe=0;xe<T;xe++){let ye=f+xe+O*re,Ke=f+xe+O*(re+1),vt=f+(xe+1)+O*(re+1),Ct=f+(xe+1)+O*re;l.push(ye,Ke,Ct),l.push(Ke,vt,Ct),J+=6}o.addGroup(d,J,w),d+=J,f+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},ls=class i extends Et{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],u=t/2,h=Math.PI/2*e,f=t,d=2*h+f,p=n*2+r,x=s+1,g=new P,m=new P;for(let _=0;_<=p;_++){let v=0,y=0,E=0,S=0;if(_<=n){let w=_/n,L=w*Math.PI/2;y=-u-e*Math.cos(L),E=e*Math.sin(L),S=-e*Math.cos(L),v=w*h}else if(_<=n+r){let w=(_-n)/r;y=-u+w*t,E=e,S=0,v=h+w*f}else{let w=(_-n-r)/n,L=w*Math.PI/2;y=u+e*Math.sin(L),E=e*Math.cos(L),S=e*Math.sin(L),v=h+f+w*h}let T=Math.max(0,Math.min(1,v/d)),M=0;_===0?M=.5/s:_===p&&(M=-.5/s);for(let w=0;w<=s;w++){let L=w/s,C=L*Math.PI*2,N=Math.sin(C),k=Math.cos(C);m.x=-E*k,m.y=y,m.z=E*N,o.push(m.x,m.y,m.z),g.set(-E*k,S,E*N),g.normalize(),l.push(g.x,g.y,g.z),c.push(L+M,T)}if(_>0){let w=(_-1)*x;for(let L=0;L<s;L++){let C=w+L,N=w+L+1,k=_*x+L,H=_*x+L+1;a.push(C,N,k),a.push(N,H,k)}}}this.setIndex(a),this.setAttribute("position",new $e(o,3)),this.setAttribute("normal",new $e(l,3)),this.setAttribute("uv",new $e(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},cs=class i extends Et{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new P,u=new ie;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let d=n+h/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[f]/e+1)/2,u.y=(a[f+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new $e(a,3)),this.setAttribute("normal",new $e(o,3)),this.setAttribute("uv",new $e(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Zt=class i extends Et{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],p=0,x=[],g=n/2,m=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new $e(h,3)),this.setAttribute("normal",new $e(f,3)),this.setAttribute("uv",new $e(d,2));function _(){let y=new P,E=new P,S=0,T=(t-e)/n;for(let M=0;M<=r;M++){let w=[],L=M/r,C=L*(t-e)+e;for(let N=0;N<=s;N++){let k=N/s,H=k*l+o,O=Math.sin(H),G=Math.cos(H);E.x=C*O,E.y=-L*n+g,E.z=C*G,h.push(E.x,E.y,E.z),y.set(O,T,G).normalize(),f.push(y.x,y.y,y.z),d.push(k,1-L),w.push(p++)}x.push(w)}for(let M=0;M<s;M++)for(let w=0;w<r;w++){let L=x[w][M],C=x[w+1][M],N=x[w+1][M+1],k=x[w][M+1];(e>0||w!==0)&&(u.push(L,C,k),S+=3),(t>0||w!==r-1)&&(u.push(C,N,k),S+=3)}c.addGroup(m,S,0),m+=S}function v(y){let E=p,S=new ie,T=new P,M=0,w=y===!0?e:t,L=y===!0?1:-1;for(let N=1;N<=s;N++)h.push(0,g*L,0),f.push(0,L,0),d.push(.5,.5),p++;let C=p;for(let N=0;N<=s;N++){let H=N/s*l+o,O=Math.cos(H),G=Math.sin(H);T.x=w*G,T.y=g*L,T.z=w*O,h.push(T.x,T.y,T.z),f.push(0,L,0),S.x=O*.5+.5,S.y=G*.5*L+.5,d.push(S.x,S.y),p++}for(let N=0;N<s;N++){let k=E+N,H=C+N;y===!0?u.push(H,H+1,k):u.push(H+1,H,k),M+=3}c.addGroup(m,M,y===!0?1:2),m+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ra=class i extends Zt{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ti=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Fe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],f=n[s+1]-u,d=(a-u)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ie:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new P,s=[],r=[],a=[],o=new P,l=new Qe;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new P)}r[0]=new P,a[0]=new P;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(lt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(lt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},aa=class extends ti{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ie){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},nc=class extends aa{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};Dl=new P,Ru=new gf,Cu=new gf,Iu=new gf,Fi=class extends ti{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new P){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(Dl.subVectors(s[0],s[1]).add(s[0]),c=Dl);let h=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Dl.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Dl),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(h),d),x=Math.pow(h.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(u),d);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),Ru.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,p,x,g),Cu.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,p,x,g),Iu.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,p,x,g)}else this.curveType==="catmullrom"&&(Ru.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),Cu.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),Iu.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(Ru.calc(l),Cu.calc(l),Iu.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new P().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};lo=class extends ti{constructor(e=new ie,t=new ie,n=new ie,s=new ie){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ie){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ya(e,s.x,r.x,a.x,o.x),Ya(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ic=class extends ti{constructor(e=new P,t=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ya(e,s.x,r.x,a.x,o.x),Ya(e,s.y,r.y,a.y,o.y),Ya(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},co=class extends ti{constructor(e=new ie,t=new ie){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ie){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ie){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sc=class extends ti{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ho=class extends ti{constructor(e=new ie,t=new ie,n=new ie){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ie){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(qa(e,s.x,r.x,a.x),qa(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},uo=class extends ti{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(qa(e,s.x,r.x,a.x),qa(e,s.y,r.y,a.y),qa(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fo=class extends ti{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ie){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return n.set(kp(o,l.x,c.x,u.x,h.x),kp(o,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ie().fromArray(s))}return this}},rc=Object.freeze({__proto__:null,ArcCurve:nc,CatmullRomCurve3:Fi,CubicBezierCurve:lo,CubicBezierCurve3:ic,EllipseCurve:aa,LineCurve:co,LineCurve3:sc,QuadraticBezierCurve:ho,QuadraticBezierCurve3:uo,SplineCurve:fo}),ac=class extends ti{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new rc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new rc[s.type]().fromJSON(s))}return this}},po=class extends ac{constructor(e){super(),this.type="Path",this.currentPoint=new ie,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new co(this.currentPoint.clone(),new ie(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new ho(this.currentPoint.clone(),new ie(e,t),new ie(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new lo(this.currentPoint.clone(),new ie(e,t),new ie(n,s),new ie(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new fo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new aa(e,t,n,s,r,a,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},oa=class extends po{constructor(e){super(e),this.uuid=ui(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new po().fromJSON(s))}return this}};Gu=class{static triangulate(e,t,n=2){return jx(e,t,n)}},tr=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Bp(e),zp(n,e);let a=e.length;t.forEach(Bp);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,zp(n,t[l]);let o=Gu.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};_o=class i extends Et{constructor(e=new oa([new ie(.5,.5),new ie(-.5,.5),new ie(-.5,-.5),new ie(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new $e(s,3)),this.setAttribute("uv",new $e(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:f_,v,y=!1,E,S,T,M;if(m){v=m.getSpacedPoints(u),y=!0,f=!1;let te=m.isCatmullRomCurve3?m.closed:!1;E=m.computeFrenetFrames(u,te),S=new P,T=new P,M=new P}f||(g=0,d=0,p=0,x=0);let w=o.extractPoints(c),L=w.shape,C=w.holes;if(!tr.isClockWise(L)){L=L.reverse();for(let te=0,ae=C.length;te<ae;te++){let ne=C[te];tr.isClockWise(ne)&&(C[te]=ne.reverse())}}function k(te){let ne=10000000000000001e-36,ve=te[0];for(let I=1;I<=te.length;I++){let Ve=I%te.length,Ee=te[Ve],qe=Ee.x-ve.x,de=Ee.y-ve.y,R=qe*qe+de*de,b=Math.max(Math.abs(Ee.x),Math.abs(Ee.y),Math.abs(ve.x),Math.abs(ve.y)),F=ne*b*b;if(R<=F){te.splice(Ve,1),I--;continue}ve=Ee}}k(L),C.forEach(k);let H=C.length,O=L;for(let te=0;te<H;te++){let ae=C[te];L=L.concat(ae)}function G(te,ae,ne){return ae||je("ExtrudeGeometry: vec does not exist"),te.clone().addScaledVector(ae,ne)}let V=L.length;function J(te,ae,ne){let ve,I,Ve,Ee=te.x-ae.x,qe=te.y-ae.y,de=ne.x-te.x,R=ne.y-te.y,b=Ee*Ee+qe*qe,F=Ee*R-qe*de;if(Math.abs(F)>Number.EPSILON){let K=Math.sqrt(b),ee=Math.sqrt(de*de+R*R),j=ae.x-qe/K,Ie=ae.y+Ee/K,pe=ne.x-R/ee,Be=ne.y+de/ee,Ye=((pe-j)*R-(Be-Ie)*de)/(Ee*R-qe*de);ve=j+Ee*Ye-te.x,I=Ie+qe*Ye-te.y;let se=ve*ve+I*I;if(se<=2)return new ie(ve,I);Ve=Math.sqrt(se/2)}else{let K=!1;Ee>Number.EPSILON?de>Number.EPSILON&&(K=!0):Ee<-Number.EPSILON?de<-Number.EPSILON&&(K=!0):Math.sign(qe)===Math.sign(R)&&(K=!0),K?(ve=-qe,I=Ee,Ve=Math.sqrt(b)):(ve=Ee,I=qe,Ve=Math.sqrt(b/2))}return new ie(ve/Ve,I/Ve)}let Q=[];for(let te=0,ae=O.length,ne=ae-1,ve=te+1;te<ae;te++,ne++,ve++)ne===ae&&(ne=0),ve===ae&&(ve=0),Q[te]=J(O[te],O[ne],O[ve]);let re=[],xe,ye=Q.concat();for(let te=0,ae=H;te<ae;te++){let ne=C[te];xe=[];for(let ve=0,I=ne.length,Ve=I-1,Ee=ve+1;ve<I;ve++,Ve++,Ee++)Ve===I&&(Ve=0),Ee===I&&(Ee=0),xe[ve]=J(ne[ve],ne[Ve],ne[Ee]);re.push(xe),ye=ye.concat(xe)}let Ke;if(g===0)Ke=tr.triangulateShape(O,C);else{let te=[],ae=[];for(let ne=0;ne<g;ne++){let ve=ne/g,I=d*Math.cos(ve*Math.PI/2),Ve=p*Math.sin(ve*Math.PI/2)+x;for(let Ee=0,qe=O.length;Ee<qe;Ee++){let de=G(O[Ee],Q[Ee],Ve);Xe(de.x,de.y,-I),ve===0&&te.push(de)}for(let Ee=0,qe=H;Ee<qe;Ee++){let de=C[Ee];xe=re[Ee];let R=[];for(let b=0,F=de.length;b<F;b++){let K=G(de[b],xe[b],Ve);Xe(K.x,K.y,-I),ve===0&&R.push(K)}ve===0&&ae.push(R)}}Ke=tr.triangulateShape(te,ae)}let vt=Ke.length,Ct=p+x;for(let te=0;te<V;te++){let ae=f?G(L[te],ye[te],Ct):L[te];y?(T.copy(E.normals[0]).multiplyScalar(ae.x),S.copy(E.binormals[0]).multiplyScalar(ae.y),M.copy(v[0]).add(T).add(S),Xe(M.x,M.y,M.z)):Xe(ae.x,ae.y,0)}for(let te=1;te<=u;te++)for(let ae=0;ae<V;ae++){let ne=f?G(L[ae],ye[ae],Ct):L[ae];y?(T.copy(E.normals[te]).multiplyScalar(ne.x),S.copy(E.binormals[te]).multiplyScalar(ne.y),M.copy(v[te]).add(T).add(S),Xe(M.x,M.y,M.z)):Xe(ne.x,ne.y,h/u*te)}for(let te=g-1;te>=0;te--){let ae=te/g,ne=d*Math.cos(ae*Math.PI/2),ve=p*Math.sin(ae*Math.PI/2)+x;for(let I=0,Ve=O.length;I<Ve;I++){let Ee=G(O[I],Q[I],ve);Xe(Ee.x,Ee.y,h+ne)}for(let I=0,Ve=C.length;I<Ve;I++){let Ee=C[I];xe=re[I];for(let qe=0,de=Ee.length;qe<de;qe++){let R=G(Ee[qe],xe[qe],ve);y?Xe(R.x,R.y+v[u-1].y,v[u-1].x+ne):Xe(R.x,R.y,h+ne)}}}$(),ue();function $(){let te=s.length/3;if(f){let ae=0,ne=V*ae;for(let ve=0;ve<vt;ve++){let I=Ke[ve];He(I[2]+ne,I[1]+ne,I[0]+ne)}ae=u+g*2,ne=V*ae;for(let ve=0;ve<vt;ve++){let I=Ke[ve];He(I[0]+ne,I[1]+ne,I[2]+ne)}}else{for(let ae=0;ae<vt;ae++){let ne=Ke[ae];He(ne[2],ne[1],ne[0])}for(let ae=0;ae<vt;ae++){let ne=Ke[ae];He(ne[0]+V*u,ne[1]+V*u,ne[2]+V*u)}}n.addGroup(te,s.length/3-te,0)}function ue(){let te=s.length/3,ae=0;fe(O,ae),ae+=O.length;for(let ne=0,ve=C.length;ne<ve;ne++){let I=C[ne];fe(I,ae),ae+=I.length}n.addGroup(te,s.length/3-te,1)}function fe(te,ae){let ne=te.length;for(;--ne>=0;){let ve=ne,I=ne-1;I<0&&(I=te.length-1);for(let Ve=0,Ee=u+g*2;Ve<Ee;Ve++){let qe=V*Ve,de=V*(Ve+1),R=ae+ve+qe,b=ae+I+qe,F=ae+I+de,K=ae+ve+de;Je(R,b,F,K)}}}function Xe(te,ae,ne){l.push(te),l.push(ae),l.push(ne)}function He(te,ae,ne){It(te),It(ae),It(ne);let ve=s.length/3,I=_.generateTopUV(n,s,ve-3,ve-2,ve-1);it(I[0]),it(I[1]),it(I[2])}function Je(te,ae,ne,ve){It(te),It(ae),It(ve),It(ae),It(ne),It(ve);let I=s.length/3,Ve=_.generateSideWallUV(n,s,I-6,I-3,I-2,I-1);it(Ve[0]),it(Ve[1]),it(Ve[3]),it(Ve[1]),it(Ve[2]),it(Ve[3])}function It(te){s.push(l[te*3+0]),s.push(l[te*3+1]),s.push(l[te*3+2])}function it(te){r.push(te.x),r.push(te.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return d_(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new rc[s.type]().fromJSON(s)),new i(n,e.options)}},f_={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],u=e[s*3+1];return[new ie(r,a),new ie(o,l),new ie(c,u)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],h=e[n*3+2],f=e[s*3],d=e[s*3+1],p=e[s*3+2],x=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new ie(a,1-l),new ie(c,1-h),new ie(f,1-p),new ie(x,1-m)]:[new ie(o,1-l),new ie(u,1-h),new ie(d,1-p),new ie(g,1-m)]}};yo=class i extends Et{constructor(e=[new ie(0,-.5),new ie(.5,0),new ie(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=lt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/t,h=new P,f=new ie,d=new P,p=new P,x=new P,g=0,m=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:g=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,d.x=m*1,d.y=-g,d.z=m*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:g=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,d.x=m*1,d.y=-g,d.z=m*0,p.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(p)}for(let _=0;_<=t;_++){let v=n+_*u*s,y=Math.sin(v),E=Math.cos(v);for(let S=0;S<=e.length-1;S++){h.x=e[S].x*y,h.y=e[S].y,h.z=e[S].x*E,a.push(h.x,h.y,h.z),f.x=_/t,f.y=S/(e.length-1),o.push(f.x,f.y);let T=l[3*S+0]*y,M=l[3*S+1],w=l[3*S+0]*E;c.push(T,M,w)}}for(let _=0;_<t;_++)for(let v=0;v<e.length-1;v++){let y=v+_*e.length,E=y,S=y+e.length,T=y+e.length+1,M=y+1;r.push(E,S,M),r.push(T,M,S)}this.setIndex(r),this.setAttribute("position",new $e(a,3)),this.setAttribute("uv",new $e(o,2)),this.setAttribute("normal",new $e(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Xt=class i extends Et{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,h=e/o,f=t/l,d=[],p=[],x=[],g=[];for(let m=0;m<u;m++){let _=m*f-a;for(let v=0;v<c;v++){let y=v*h-r;p.push(y,-_,0),x.push(0,0,1),g.push(v/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){let v=_+c*m,y=_+c*(m+1),E=_+1+c*(m+1),S=_+1+c*m;d.push(v,y,S),d.push(y,E,S)}this.setIndex(d),this.setAttribute("position",new $e(p,3)),this.setAttribute("normal",new $e(x,3)),this.setAttribute("uv",new $e(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Fs=class i extends Et{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],u=[],h=e,f=(t-e)/s,d=new P,p=new ie;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){let m=r+g/n*a;d.x=h*Math.cos(m),d.y=h*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,u.push(p.x,p.y)}h+=f}for(let x=0;x<s;x++){let g=x*(n+1);for(let m=0;m<n;m++){let _=m+g,v=_,y=_+n+1,E=_+n+2,S=_+1;o.push(v,y,S),o.push(y,E,S)}}this.setIndex(o),this.setAttribute("position",new $e(l,3)),this.setAttribute("normal",new $e(c,3)),this.setAttribute("uv",new $e(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Sn=class i extends Et{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],h=new P,f=new P,d=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let _=[],v=m/n,y=0;m===0&&a===0?y=.5/t:m===n&&l===Math.PI&&(y=-.5/t);for(let E=0;E<=t;E++){let S=E/t;h.x=-e*Math.cos(s+S*r)*Math.sin(a+v*o),h.y=e*Math.cos(a+v*o),h.z=e*Math.sin(s+S*r)*Math.sin(a+v*o),p.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),g.push(S+y,1-v),_.push(c++)}u.push(_)}for(let m=0;m<n;m++)for(let _=0;_<t;_++){let v=u[m][_+1],y=u[m][_],E=u[m+1][_],S=u[m+1][_+1];(m!==0||a>0)&&d.push(v,y,S),(m!==n-1||l<Math.PI)&&d.push(y,E,S)}this.setIndex(d),this.setAttribute("position",new $e(p,3)),this.setAttribute("normal",new $e(x,3)),this.setAttribute("uv",new $e(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},di=class i extends Et{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],h=[],f=new P,d=new P,p=new P;for(let x=0;x<=n;x++){let g=a+x/n*o;for(let m=0;m<=s;m++){let _=m/s*r;d.x=(e+t*Math.cos(g))*Math.cos(_),d.y=(e+t*Math.cos(g))*Math.sin(_),d.z=t*Math.sin(g),c.push(d.x,d.y,d.z),f.x=e*Math.cos(_),f.y=e*Math.sin(_),p.subVectors(d,f).normalize(),u.push(p.x,p.y,p.z),h.push(m/s),h.push(x/n)}}for(let x=1;x<=n;x++)for(let g=1;g<=s;g++){let m=(s+1)*x+g-1,_=(s+1)*(x-1)+g-1,v=(s+1)*(x-1)+g,y=(s+1)*x+g;l.push(m,_,y),l.push(_,v,y)}this.setIndex(l),this.setAttribute("position",new $e(c,3)),this.setAttribute("normal",new $e(u,3)),this.setAttribute("uv",new $e(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},ks=class i extends Et{constructor(e=new uo(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new P,l=new P,c=new ie,u=new P,h=[],f=[],d=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new $e(h,3)),this.setAttribute("normal",new $e(f,3)),this.setAttribute("uv",new $e(d,2));function x(){for(let v=0;v<t;v++)g(v);g(r===!1?t:0),_(),m()}function g(v){u=e.getPointAt(v/t,u);let y=a.normals[v],E=a.binormals[v];for(let S=0;S<=s;S++){let T=S/s*Math.PI*2,M=Math.sin(T),w=-Math.cos(T);l.x=w*y.x+M*E.x,l.y=w*y.y+M*E.y,l.z=w*y.z+M*E.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,h.push(o.x,o.y,o.z)}}function m(){for(let v=1;v<=t;v++)for(let y=1;y<=s;y++){let E=(s+1)*(v-1)+(y-1),S=(s+1)*v+(y-1),T=(s+1)*v+y,M=(s+1)*(v-1)+y;p.push(E,S,M),p.push(S,T,M)}}function _(){for(let v=0;v<=t;v++)for(let y=0;y<=s;y++)c.x=v/t,c.y=y/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new rc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};Nm={clone:gr,merge:kn},m_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,g_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ni=class extends Gn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=m_,this.fragmentShader=g_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=gr(e.uniforms),this.uniformsGroups=p_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},oc=class extends ni{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Me=class extends Gn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ch,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},dn=class extends Me{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ie(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return lt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ae(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ae(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ae(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},vo=class extends Gn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ch,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.combine=vc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},lc=class extends Gn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},cc=class extends Gn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};ki=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},hc=class extends ki{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Uu,endingEnd:Uu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Fu:r=e,o=2*t-n;break;case ku:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Fu:a=e,l=2*n-t;break;case ku:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),x=p*p,g=x*p,m=-f*g+2*f*x-f*p,_=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*p+1,v=(-1-d)*g+(1.5+d)*x+.5*p,y=d*g-d*x;for(let E=0;E!==o;++E)r[E]=m*a[u+E]+_*a[c+E]+v*a[l+E]+y*a[h+E];return r}},uc=class extends ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),h=1-u;for(let f=0;f!==o;++f)r[f]=a[c+f]*h+a[l+f]*u;return r}},fc=class extends ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},dc=class extends ki{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.settings||this.DefaultSettings_,h=u.inTangents,f=u.outTangents;if(!h||!f){let x=(n-t)/(s-t),g=1-x;for(let m=0;m!==o;++m)r[m]=a[c+m]*g+a[l+m]*x;return r}let d=o*2,p=e-1;for(let x=0;x!==o;++x){let g=a[c+x],m=a[l+x],_=p*d+x*2,v=f[_],y=f[_+1],E=e*d+x*2,S=h[E],T=h[E+1],M=(n-t)/(s-t),w,L,C,N,k;for(let H=0;H<8;H++){w=M*M,L=w*M,C=1-M,N=C*C,k=N*C;let G=k*t+3*N*M*v+3*C*w*S+L*s-n;if(Math.abs(G)<1e-10)break;let V=3*N*(v-t)+6*C*M*(S-v)+3*w*(s-S);if(Math.abs(V)<1e-10)break;M=M-G/V,M=Math.max(0,Math.min(1,M))}r[x]=k*g+3*N*M*y+3*C*w*T+L*m}return r}},Xn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Fl(t,this.TimeBufferType),this.values=Fl(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Fl(e.times,Array),values:Fl(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new fc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new uc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new hc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new dc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.settings=this.settings),t}setInterpolation(e){let t;switch(e){case sr:t=this.InterpolantFactoryMethodDiscrete;break;case rr:t=this.InterpolantFactoryMethodLinear;break;case Bl:t=this.InterpolantFactoryMethodSmooth;break;case Nu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Fe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return sr;case this.InterpolantFactoryMethodLinear:return rr;case this.InterpolantFactoryMethodSmooth:return Bl;case this.InterpolantFactoryMethodBezier:return Nu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(je("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(je("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){je("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){je("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&sx(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){je("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Bl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let h=o*n,f=h-n,d=h+n;for(let p=0;p!==n;++p){let x=t[h+p];if(x!==t[f+p]||x!==t[d+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Xn.prototype.ValueTypeName="";Xn.prototype.TimeBufferType=Float32Array;Xn.prototype.ValueBufferType=Float32Array;Xn.prototype.DefaultInterpolation=rr;hs=class extends Xn{constructor(e,t,n){super(e,t,n)}};hs.prototype.ValueTypeName="bool";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=sr;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;Mo=class extends Xn{constructor(e,t,n,s){super(e,t,n,s)}};Mo.prototype.ValueTypeName="color";Oi=class extends Xn{constructor(e,t,n,s){super(e,t,n,s)}};Oi.prototype.ValueTypeName="number";pc=class extends ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)Qn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Bi=class extends Xn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new pc(this.times,this.values,this.getValueSize(),e)}};Bi.prototype.ValueTypeName="quaternion";Bi.prototype.InterpolantFactoryMethodSmooth=void 0;us=class extends Xn{constructor(e,t,n){super(e,t,n)}};us.prototype.ValueTypeName="string";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=sr;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;zi=class extends Xn{constructor(e,t,n,s){super(e,t,n,s)}};zi.prototype.ValueTypeName="vector";bo=class{constructor(e="",t=-1,n=[],s=gm){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=ui(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(y_(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Xn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let u=x_(l);l=Hp(l,1,u),c=Hp(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Oi(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],u=c.name.match(r);if(u&&u.length>1){let h=u[1],f=s[h];f||(s[h]=f=[]),f.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}static parseAnimation(e,t){if(Fe("AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return je("AnimationClip: No animation in JSONLoader data."),null;let n=function(h,f,d,p,x){if(d.length!==0){let g=[],m=[];Um(d,g,m,p),g.length!==0&&x.push(new h(f,g,m))}},s=[],r=e.name||"default",a=e.fps||30,o=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let h=0;h<c.length;h++){let f=c[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},p;for(p=0;p<f.length;p++)if(f[p].morphTargets)for(let x=0;x<f[p].morphTargets.length;x++)d[f[p].morphTargets[x]]=-1;for(let x in d){let g=[],m=[];for(let _=0;_!==f[p].morphTargets.length;++_){let v=f[p];g.push(v.time),m.push(v.morphTarget===x?1:0)}s.push(new Oi(".morphTargetInfluence["+x+"]",g,m))}l=d.length*a}else{let d=".bones["+t[h].name+"]";n(zi,d+".position",f,"pos",s),n(Bi,d+".quaternion",f,"rot",s),n(zi,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,l,s,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};Ni={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Gp(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Gp(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};mc=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],p=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Fm=new mc,Hi=class{constructor(e){this.manager=e!==void 0?e:Fm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Hi.DEFAULT_MATERIAL_NAME="__DEFAULT";is={},Vu=class extends Error{constructor(e,t){super(e),this.response=t}},ca=class extends Hi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ni.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(is[e]!==void 0){is[e].push({onLoad:t,onProgress:n,onError:s});return}is[e]=[],is[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Fe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=is[e],h=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0,x=0,g=new ReadableStream({start(m){_();function _(){h.read().then(({done:v,value:y})=>{if(v)m.close();else{x+=y.byteLength;let E=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:d});for(let S=0,T=u.length;S<T;S++){let M=u[S];M.onProgress&&M.onProgress(E)}m.enqueue(y),_()}},v=>{m.error(v)})}}});return new Response(g)}else throw new Vu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{Ni.add(`file:${e}`,c);let u=is[e];delete is[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(c)}}).catch(c=>{let u=is[e];if(u===void 0)throw this.manager.itemError(e),c;delete is[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Vr=new WeakMap,gc=class extends Hi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ni.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=Vr.get(a);h===void 0&&(h=[],Vr.set(a,h)),h.push({onLoad:t,onError:s})}return a}let o=jr("img");function l(){u(),t&&t(this);let h=Vr.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}Vr.delete(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),Ni.remove(`image:${e}`);let f=Vr.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(h)}Vr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ni.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}},Fn=class extends Hi{constructor(e){super(e)}load(e,t,n,s){let r=new fn,a=new gc(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},ur=class extends Gt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ae(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},fr=class extends ur{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ae(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Pu=new Qe,Vp=new P,Wp=new P,So=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ie(512,512),this.mapType=qn,this.map=null,this.mapPass=null,this.matrix=new Qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ia,this._frameExtents=new ie(1,1),this._viewportCount=1,this._viewports=[new Ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Vp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Vp),Wp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Wp),t.updateMatrixWorld(),Pu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Pu,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===Kr||t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Pu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},kl=new P,Ol=new Qn,Li=new P,wo=class extends Gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qe,this.projectionMatrix=new Qe,this.projectionMatrixInverse=new Qe,this.coordinateSystem=Mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(kl,Ol,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(kl,Ol,Li.set(1,1,1)).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorld.decompose(kl,Ol,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(kl,Ol,Li.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Is=new P,Xp=new ie,qp=new ie,$t=class extends wo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ar*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Wa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ar*2*Math.atan(Math.tan(Wa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Is.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Is.x,Is.y).multiplyScalar(-e/Is.z),Is.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Is.x,Is.y).multiplyScalar(-e/Is.z)}getViewSize(e,t){return this.getViewBounds(e,Xp,qp),t.subVectors(qp,Xp)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Wa*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Wu=class extends So{constructor(){super(new $t(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ar*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Eo=class extends ur{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.target=new Gt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Wu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Xu=class extends So{constructor(){super(new $t(90,1,.5,500)),this.isPointLightShadow=!0}},ii=class extends ur{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Xu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Os=class extends wo{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},qu=class extends So{constructor(){super(new Os(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Gi=class extends ur{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.target=new Gt,this.shadow=new qu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},fs=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Lu=new WeakMap,To=class extends Hi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Fe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Fe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ni.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{if(Lu.has(a)===!0)s&&s(Lu.get(a)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(c),r.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ni.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Lu.set(l,c),Ni.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Ni.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Wr=-90,Xr=1,xc=class extends Gt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new $t(Wr,Xr,e,t);s.layers=this.layers,this.add(s);let r=new $t(Wr,Xr,e,t);r.layers=this.layers,this.add(r);let a=new $t(Wr,Xr,e,t);a.layers=this.layers,this.add(a);let o=new $t(Wr,Xr,e,t);o.layers=this.layers,this.add(o);let l=new $t(Wr,Xr,e,t);l.layers=this.layers,this.add(l);let c=new $t(Wr,Xr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Mi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Kr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},_c=class extends $t{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},Ao=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Fe("THREE.Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}},_f="\\[\\]\\.:\\/",v_=new RegExp("["+_f+"]","g"),yf="[^"+_f+"]",M_="[^"+_f.replace("\\.","")+"]",b_=/((?:WC+[\/:])*)/.source.replace("WC",yf),S_=/(WCOD+)?/.source.replace("WCOD",M_),w_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yf),E_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yf),T_=new RegExp("^"+b_+S_+w_+E_+"$"),A_=["material","materials","bones","map"],Yu=class{constructor(e,t,n){let s=n||Ot.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ot=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(v_,"")}static parseTrackName(e){let t=T_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);A_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Fe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;je("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ot.Composite=Yu;Ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ot.prototype.GetterByBindingType=[Ot.prototype._getValue_direct,Ot.prototype._getValue_array,Ot.prototype._getValue_arrayElement,Ot.prototype._getValue_toArray];Ot.prototype.SetterByBindingTypeAndVersioning=[[Ot.prototype._setValue_direct,Ot.prototype._setValue_direct_setNeedsUpdate,Ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_array,Ot.prototype._setValue_array_setNeedsUpdate,Ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_arrayElement,Ot.prototype._setValue_arrayElement_setNeedsUpdate,Ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_fromArray,Ot.prototype._setValue_fromArray_setNeedsUpdate,Ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];g2=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"183"}}));typeof window<"u"&&(window.__THREE__?Fe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="183")});function r0(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function L_(i){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,h=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,o),h.length===0)i.bufferSubData(c,0,u);else{h.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<h.length;d++){let p=h[f],x=h[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++f,h[f]=x)}h.length=f+1;for(let d=0,p=h.length;d<p;d++){let x=h[d];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}function dv(i,e,t,n,s,r){let a=new Ae(0),o=s===!0?0:1,l,c,u=null,h=0,f=null;function d(_){let v=_.isScene===!0?_.background:null;if(v&&v.isTexture){let y=_.backgroundBlurriness>0;v=e.get(v,y)}return v}function p(_){let v=!1,y=d(_);y===null?g(a,o):y&&y.isColor&&(g(y,1),v=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(_,v){let y=d(v);y&&(y.isCubeTexture||y.mapping===Io)?(c===void 0&&(c=new me(new xt(1,1,1),new ni({name:"BackgroundCubeMaterial",uniforms:gr(qi.backgroundCube.uniforms),vertexShader:qi.backgroundCube.vertexShader,fragmentShader:qi.backgroundCube.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,S,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),xr.copy(v.backgroundRotation),xr.x*=-1,xr.y*=-1,xr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(xr.y*=-1,xr.z*=-1),c.material.uniforms.envMap.value=y,c.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(fv.makeRotationFromEuler(xr)),c.material.toneMapped=gt.getTransfer(y.colorSpace)!==wt,(u!==y||h!==y.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=y,h=y.version,f=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new me(new Xt(2,2),new ni({name:"BackgroundMaterial",uniforms:gr(qi.background.uniforms),vertexShader:qi.background.vertexShader,fragmentShader:qi.background.fragmentShader,side:bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=gt.getTransfer(y.colorSpace)!==wt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||h!==y.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=y,h=y.version,f=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function g(_,v){_.getRGB(fh,xf(i)),t.buffers.color.setClear(fh.r,fh.g,fh.b,v,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,v=1){a.set(_),o=v,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,g(a,o)},render:p,addToRenderList:x,dispose:m}}function pv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(C,N,k,H,O){let G=!1,V=h(C,H,k,N);r!==V&&(r=V,c(r.object)),G=d(C,H,k,O),G&&p(C,H,k,O),O!==null&&e.update(O,i.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,y(C,N,k,H),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return i.createVertexArray()}function c(C){return i.bindVertexArray(C)}function u(C){return i.deleteVertexArray(C)}function h(C,N,k,H){let O=H.wireframe===!0,G=n[N.id];G===void 0&&(G={},n[N.id]=G);let V=C.isInstancedMesh===!0?C.id:0,J=G[V];J===void 0&&(J={},G[V]=J);let Q=J[k.id];Q===void 0&&(Q={},J[k.id]=Q);let re=Q[O];return re===void 0&&(re=f(l()),Q[O]=re),re}function f(C){let N=[],k=[],H=[];for(let O=0;O<t;O++)N[O]=0,k[O]=0,H[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:k,attributeDivisors:H,object:C,attributes:{},index:null}}function d(C,N,k,H){let O=r.attributes,G=N.attributes,V=0,J=k.getAttributes();for(let Q in J)if(J[Q].location>=0){let xe=O[Q],ye=G[Q];if(ye===void 0&&(Q==="instanceMatrix"&&C.instanceMatrix&&(ye=C.instanceMatrix),Q==="instanceColor"&&C.instanceColor&&(ye=C.instanceColor)),xe===void 0||xe.attribute!==ye||ye&&xe.data!==ye.data)return!0;V++}return r.attributesNum!==V||r.index!==H}function p(C,N,k,H){let O={},G=N.attributes,V=0,J=k.getAttributes();for(let Q in J)if(J[Q].location>=0){let xe=G[Q];xe===void 0&&(Q==="instanceMatrix"&&C.instanceMatrix&&(xe=C.instanceMatrix),Q==="instanceColor"&&C.instanceColor&&(xe=C.instanceColor));let ye={};ye.attribute=xe,xe&&xe.data&&(ye.data=xe.data),O[Q]=ye,V++}r.attributes=O,r.attributesNum=V,r.index=H}function x(){let C=r.newAttributes;for(let N=0,k=C.length;N<k;N++)C[N]=0}function g(C){m(C,0)}function m(C,N){let k=r.newAttributes,H=r.enabledAttributes,O=r.attributeDivisors;k[C]=1,H[C]===0&&(i.enableVertexAttribArray(C),H[C]=1),O[C]!==N&&(i.vertexAttribDivisor(C,N),O[C]=N)}function _(){let C=r.newAttributes,N=r.enabledAttributes;for(let k=0,H=N.length;k<H;k++)N[k]!==C[k]&&(i.disableVertexAttribArray(k),N[k]=0)}function v(C,N,k,H,O,G,V){V===!0?i.vertexAttribIPointer(C,N,k,O,G):i.vertexAttribPointer(C,N,k,H,O,G)}function y(C,N,k,H){x();let O=H.attributes,G=k.getAttributes(),V=N.defaultAttributeValues;for(let J in G){let Q=G[J];if(Q.location>=0){let re=O[J];if(re===void 0&&(J==="instanceMatrix"&&C.instanceMatrix&&(re=C.instanceMatrix),J==="instanceColor"&&C.instanceColor&&(re=C.instanceColor)),re!==void 0){let xe=re.normalized,ye=re.itemSize,Ke=e.get(re);if(Ke===void 0)continue;let vt=Ke.buffer,Ct=Ke.type,$=Ke.bytesPerElement,ue=Ct===i.INT||Ct===i.UNSIGNED_INT||re.gpuType===wc;if(re.isInterleavedBufferAttribute){let fe=re.data,Xe=fe.stride,He=re.offset;if(fe.isInstancedInterleavedBuffer){for(let Je=0;Je<Q.locationSize;Je++)m(Q.location+Je,fe.meshPerAttribute);C.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let Je=0;Je<Q.locationSize;Je++)g(Q.location+Je);i.bindBuffer(i.ARRAY_BUFFER,vt);for(let Je=0;Je<Q.locationSize;Je++)v(Q.location+Je,ye/Q.locationSize,Ct,xe,Xe*$,(He+ye/Q.locationSize*Je)*$,ue)}else{if(re.isInstancedBufferAttribute){for(let fe=0;fe<Q.locationSize;fe++)m(Q.location+fe,re.meshPerAttribute);C.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let fe=0;fe<Q.locationSize;fe++)g(Q.location+fe);i.bindBuffer(i.ARRAY_BUFFER,vt);for(let fe=0;fe<Q.locationSize;fe++)v(Q.location+fe,ye/Q.locationSize,Ct,xe,ye*$,ye/Q.locationSize*fe*$,ue)}}else if(V!==void 0){let xe=V[J];if(xe!==void 0)switch(xe.length){case 2:i.vertexAttrib2fv(Q.location,xe);break;case 3:i.vertexAttrib3fv(Q.location,xe);break;case 4:i.vertexAttrib4fv(Q.location,xe);break;default:i.vertexAttrib1fv(Q.location,xe)}}}}_()}function E(){w();for(let C in n){let N=n[C];for(let k in N){let H=N[k];for(let O in H){let G=H[O];for(let V in G)u(G[V].object),delete G[V];delete H[O]}}delete n[C]}}function S(C){if(n[C.id]===void 0)return;let N=n[C.id];for(let k in N){let H=N[k];for(let O in H){let G=H[O];for(let V in G)u(G[V].object),delete G[V];delete H[O]}}delete n[C.id]}function T(C){for(let N in n){let k=n[N];for(let H in k){let O=k[H];if(O[C.id]===void 0)continue;let G=O[C.id];for(let V in G)u(G[V].object),delete G[V];delete O[C.id]}}}function M(C){for(let N in n){let k=n[N],H=C.isInstancedMesh===!0?C.id:0,O=k[H];if(O!==void 0){for(let G in O){let V=O[G];for(let J in V)u(V[J].object),delete V[J];delete O[G]}delete k[H],Object.keys(k).length===0&&delete n[N]}}}function w(){L(),a=!0,r!==s&&(r=s,c(r.object))}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:w,resetDefaultState:L,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfObject:M,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function mv(i,e,t){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function a(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function o(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let d=0;for(let p=0;p<h;p++)d+=u[p];t.update(d,n,1)}function l(c,u,h,f){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<c.length;p++)a(c[p],u[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,u,0,f,0,h);let p=0;for(let x=0;x<h;x++)p+=u[x]*f[x];t.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function gv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(T){return!(T!==ri&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){let M=T===Wi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==qn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==si&&!M)}function l(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Fe("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:y,maxSamples:E,samples:S}}function xv(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Di,o=new rt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let p=h.clippingPlanes,x=h.clipIntersection,g=h.clipShadows,m=i.get(h);if(!s||p===null||p.length===0||r&&!g)r?u(null):c();else{let _=r?0:n,v=_*4,y=m.clippingState||null;l.value=y,y=u(p,f,v,d);for(let E=0;E!==v;++E)y[E]=t[E];m.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,p){let x=h!==null?h.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=d+x*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let v=0,y=d;v!==x;++v,y+=4)a.copy(h[v]).applyMatrix4(_,o),a.normal.toArray(g,y),g[y+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function vv(i){let e=[],t=[],n=[],s=i,r=i-Hs+1+km.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-Hs?l=km[a-i+Hs-1]:a===0&&(l=0),t.push(l);let c=1/(o-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,p=6,x=3,g=2,m=1,_=new Float32Array(x*p*d),v=new Float32Array(g*p*d),y=new Float32Array(m*p*d);for(let S=0;S<d;S++){let T=S%3*2/3-1,M=S>2?0:-1,w=[T,M,0,T+2/3,M,0,T+2/3,M+1,0,T,M,0,T+2/3,M+1,0,T,M+1,0];_.set(w,x*p*S),v.set(f,g*p*S);let L=[S,S,S,S,S,S];y.set(L,m*p*S)}let E=new Et;E.setAttribute("position",new Qt(_,x)),E.setAttribute("uv",new Qt(v,g)),E.setAttribute("faceIndex",new Qt(y,m)),n.push(new me(E,null)),s>Hs&&s--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function Bm(i,e,t){let n=new ei(i,e,t);return n.texture.mapping=Io,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ma(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Mv(i,e,t){return new ni({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:_v,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:gh(),fragmentShader:`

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
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function bv(i,e,t){let n=new Float32Array(yr),s=new P(0,1,0);return new ni({name:"SphericalGaussianBlur",defines:{n:yr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:gh(),fragmentShader:`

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
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function zm(){return new ni({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:gh(),fragmentShader:`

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
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function Hm(){return new ni({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:gh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function gh(){return`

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
	`}function Sv(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Mc||d===bc)if(e.has(f)){let p=e.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let x=new ph(p.height);return x.fromEquirectangularTexture(i,f),e.set(f,x),f.addEventListener("dispose",c),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture){let d=f.mapping,p=d===Mc||d===bc,x=d===Bs||d===dr;if(p||x){let g=t.get(f),m=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new xa(i)),g=p?n.fromEquirectangular(f,g):n.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),g.texture;if(g!==void 0)return g.texture;{let _=f.image;return p&&_&&_.height>0||x&&_&&l(_)?(n===null&&(n=new xa(i)),g=p?n.fromEquirectangular(f):n.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),f.addEventListener("dispose",u),g.texture):null}}}return f}function o(f,d){return d===Mc?f.mapping=Bs:d===bc&&(f.mapping=dr),f}function l(f){let d=0,p=6;for(let x=0;x<p;x++)f[x]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function wv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Za("WebGLRenderer: "+n+" extension not supported."),s}}}function Ev(i,e,t,n){let s={},r=new WeakMap;function a(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let p in f.attributes)e.remove(f.attributes[p]);f.removeEventListener("dispose",a),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(h,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function l(h){let f=h.attributes;for(let d in f)e.update(f[d],i.ARRAY_BUFFER)}function c(h){let f=[],d=h.index,p=h.attributes.position,x=0;if(p===void 0)return;if(d!==null){let _=d.array;x=d.version;for(let v=0,y=_.length;v<y;v+=3){let E=_[v+0],S=_[v+1],T=_[v+2];f.push(E,S,S,T,T,E)}}else{let _=p.array;x=p.version;for(let v=0,y=_.length/3-1;v<y;v+=3){let E=v+0,S=v+1,T=v+2;f.push(E,S,S,T,T,E)}}let g=new(p.count>=65535?to:eo)(f,1);g.version=x;let m=r.get(h);m&&e.remove(m),r.set(h,g)}function u(h){let f=r.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&c(h)}else c(h);return r.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function Tv(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*a),t.update(d,n,1)}function c(f,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,f*a,p),t.update(d,n,p))}function u(f,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];t.update(g,n,1)}function h(f,d,p,x){if(p===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<f.length;m++)c(f[m]/a,d[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,p);let m=0;for(let _=0;_<p;_++)m+=d[_]*x[_];t.update(m,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Av(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:je("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Rv(i,e,t){let n=new WeakMap,s=new Ht;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(o);if(f===void 0||f.count!==h){let w=function(){T.dispose(),n.delete(o),o.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],v=0;d===!0&&(v=1),p===!0&&(v=2),x===!0&&(v=3);let y=o.attributes.position.count*v,E=1;y>e.maxTextureSize&&(E=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let S=new Float32Array(y*E*4*h),T=new Ja(S,y,E,h);T.type=si,T.needsUpdate=!0;let M=v*4;for(let L=0;L<h;L++){let C=g[L],N=m[L],k=_[L],H=y*E*4*L;for(let O=0;O<C.count;O++){let G=O*M;d===!0&&(s.fromBufferAttribute(C,O),S[H+G+0]=s.x,S[H+G+1]=s.y,S[H+G+2]=s.z,S[H+G+3]=0),p===!0&&(s.fromBufferAttribute(N,O),S[H+G+4]=s.x,S[H+G+5]=s.y,S[H+G+6]=s.z,S[H+G+7]=0),x===!0&&(s.fromBufferAttribute(k,O),S[H+G+8]=s.x,S[H+G+9]=s.y,S[H+G+10]=s.z,S[H+G+11]=k.itemSize===4?s.w:1)}}f={count:h,texture:T,size:new ie(y,E)},n.set(o,f),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Cv(i,e,t,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,h=c.geometry,f=e.get(c,h);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}function Pv(i,e,t,n,s){let r=new ei(e,t,{type:i,depthBuffer:n,stencilBuffer:s}),a=new ei(e,t,{type:Wi,depthBuffer:!1,stencilBuffer:!1}),o=new Et;o.setAttribute("position",new $e([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new $e([0,2,0,0,2,0],2));let l=new oc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new me(o,l),u=new Os(-1,1,1,-1,0,1),h=null,f=null,d=!1,p,x=null,g=[],m=!1;this.setSize=function(_,v){r.setSize(_,v),a.setSize(_,v);for(let y=0;y<g.length;y++){let E=g[y];E.setSize&&E.setSize(_,v)}},this.setEffects=function(_){g=_,m=g.length>0&&g[0].isRenderPass===!0;let v=r.width,y=r.height;for(let E=0;E<g.length;E++){let S=g[E];S.setSize&&S.setSize(v,y)}},this.begin=function(_,v){if(d||_.toneMapping===Si&&g.length===0)return!1;if(x=v,v!==null){let y=v.width,E=v.height;(r.width!==y||r.height!==E)&&this.setSize(y,E)}return m===!1&&_.setRenderTarget(r),p=_.toneMapping,_.toneMapping=Si,!0},this.hasRenderPass=function(){return m},this.end=function(_,v){_.toneMapping=p,d=!0;let y=r,E=a;for(let S=0;S<g.length;S++){let T=g[S];if(T.enabled!==!1&&(T.render(_,E,y,v),T.needsSwap!==!1)){let M=y;y=E,E=M}}if(h!==_.outputColorSpace||f!==_.toneMapping){h=_.outputColorSpace,f=_.toneMapping,l.defines={},gt.getTransfer(h)===wt&&(l.defines.SRGB_TRANSFER="");let S=Iv[f];S&&(l.defines[S]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=y.texture,_.setRenderTarget(x),_.render(c,u),x=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){r.dispose(),a.dispose(),o.dispose(),l.dispose()}}function _a(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Gm[s];if(r===void 0&&(r=new Float32Array(s),Gm[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function pn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function mn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function xh(i,e){let t=Vm[e];t===void 0&&(t=new Int32Array(e),Vm[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Lv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Dv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;i.uniform2fv(this.addr,e),mn(t,e)}}function Nv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(pn(t,e))return;i.uniform3fv(this.addr,e),mn(t,e)}}function Uv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;i.uniform4fv(this.addr,e),mn(t,e)}}function Fv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(pn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,n))return;qm.set(n),i.uniformMatrix2fv(this.addr,!1,qm),mn(t,n)}}function kv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(pn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,n))return;Xm.set(n),i.uniformMatrix3fv(this.addr,!1,Xm),mn(t,n)}}function Ov(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(pn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,n))return;Wm.set(n),i.uniformMatrix4fv(this.addr,!1,Wm),mn(t,n)}}function Bv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function zv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;i.uniform2iv(this.addr,e),mn(t,e)}}function Hv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;i.uniform3iv(this.addr,e),mn(t,e)}}function Gv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;i.uniform4iv(this.addr,e),mn(t,e)}}function Vv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Wv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;i.uniform2uiv(this.addr,e),mn(t,e)}}function Xv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;i.uniform3uiv(this.addr,e),mn(t,e)}}function qv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;i.uniform4uiv(this.addr,e),mn(t,e)}}function Yv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Rf.compareFunction=t.isReversedDepthBuffer()?uh:hh,r=Rf):r=a0,t.setTexture2D(e||r,s)}function Kv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||l0,s)}function jv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||c0,s)}function Zv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||o0,s)}function Jv(i){switch(i){case 5126:return Lv;case 35664:return Dv;case 35665:return Nv;case 35666:return Uv;case 35674:return Fv;case 35675:return kv;case 35676:return Ov;case 5124:case 35670:return Bv;case 35667:case 35671:return zv;case 35668:case 35672:return Hv;case 35669:case 35673:return Gv;case 5125:return Vv;case 36294:return Wv;case 36295:return Xv;case 36296:return qv;case 35678:case 36198:case 36298:case 36306:case 35682:return Yv;case 35679:case 36299:case 36307:return Kv;case 35680:case 36300:case 36308:case 36293:return jv;case 36289:case 36303:case 36311:case 36292:return Zv}}function $v(i,e){i.uniform1fv(this.addr,e)}function Qv(i,e){let t=_a(e,this.size,2);i.uniform2fv(this.addr,t)}function eM(i,e){let t=_a(e,this.size,3);i.uniform3fv(this.addr,t)}function tM(i,e){let t=_a(e,this.size,4);i.uniform4fv(this.addr,t)}function nM(i,e){let t=_a(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function iM(i,e){let t=_a(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function sM(i,e){let t=_a(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function rM(i,e){i.uniform1iv(this.addr,e)}function aM(i,e){i.uniform2iv(this.addr,e)}function oM(i,e){i.uniform3iv(this.addr,e)}function lM(i,e){i.uniform4iv(this.addr,e)}function cM(i,e){i.uniform1uiv(this.addr,e)}function hM(i,e){i.uniform2uiv(this.addr,e)}function uM(i,e){i.uniform3uiv(this.addr,e)}function fM(i,e){i.uniform4uiv(this.addr,e)}function dM(i,e,t){let n=this.cache,s=e.length,r=xh(t,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Rf:a=a0;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function pM(i,e,t){let n=this.cache,s=e.length,r=xh(t,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||l0,r[a])}function mM(i,e,t){let n=this.cache,s=e.length,r=xh(t,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||c0,r[a])}function gM(i,e,t){let n=this.cache,s=e.length,r=xh(t,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||o0,r[a])}function xM(i){switch(i){case 5126:return $v;case 35664:return Qv;case 35665:return eM;case 35666:return tM;case 35674:return nM;case 35675:return iM;case 35676:return sM;case 5124:case 35670:return rM;case 35667:case 35671:return aM;case 35668:case 35672:return oM;case 35669:case 35673:return lM;case 5125:return cM;case 36294:return hM;case 36295:return uM;case 36296:return fM;case 35678:case 36198:case 36298:case 36306:case 35682:return dM;case 35679:case 36299:case 36307:return pM;case 35680:case 36300:case 36308:case 36293:return mM;case 36289:case 36303:case 36311:case 36292:return gM}}function Ym(i,e){i.seq.push(e),i.map[e.id]=e}function _M(i,e,t){let n=i.name,s=n.length;for(Tf.lastIndex=0;;){let r=Tf.exec(n),a=Tf.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Ym(t,c===void 0?new Cf(o,i,e):new If(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new Pf(o),Ym(t,h)),t=h}}}function Km(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}function MM(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}function bM(i){gt._getMatrix(jm,gt.workingColorSpace,i);let e=`mat3( ${jm.elements.map(t=>t.toFixed(4))} )`;switch(gt.getTransfer(i)){case Ka:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return Fe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Zm(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+MM(i.getShaderSource(e),o)}else return r}function SM(i,e){let t=bM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function EM(i,e){let t=wM[e];return t===void 0?(Fe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function TM(){gt.getLuminanceCoefficients(dh);let i=dh.x.toFixed(4),e=dh.y.toFixed(4),t=dh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function AM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Oo).join(`
`)}function RM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function CM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Oo(i){return i!==""}function Jm(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function $m(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Lf(i){return i.replace(IM,LM)}function LM(i,e){let t=ct[e];if(t===void 0){let n=PM.get(e);if(n!==void 0)t=ct[n],Fe('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Lf(t)}function Qm(i){return i.replace(DM,NM)}function NM(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function e0(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function FM(i){return UM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function OM(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":kM[i.envMapMode]||"ENVMAP_TYPE_CUBE"}function zM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":BM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function GM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":HM[i.combine]||"ENVMAP_BLENDING_NONE"}function VM(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function WM(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=FM(t),c=OM(t),u=zM(t),h=GM(t),f=VM(t),d=AM(t),p=RM(r),x=s.createProgram(),g,m,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Oo).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Oo).join(`
`),m.length>0&&(m+=`
`)):(g=[e0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Oo).join(`
`),m=[e0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Si?"#define TONE_MAPPING":"",t.toneMapping!==Si?ct.tonemapping_pars_fragment:"",t.toneMapping!==Si?EM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,SM("linearToOutputTexel",t.outputColorSpace),TM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Oo).join(`
`)),a=Lf(a),a=Jm(a,t),a=$m(a,t),o=Lf(o),o=Jm(o,t),o=$m(o,t),a=Qm(a),o=Qm(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===df?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===df?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=_+g+a,y=_+m+o,E=Km(s,s.VERTEX_SHADER,v),S=Km(s,s.FRAGMENT_SHADER,y);s.attachShader(x,E),s.attachShader(x,S),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function T(C){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(x)||"",k=s.getShaderInfoLog(E)||"",H=s.getShaderInfoLog(S)||"",O=N.trim(),G=k.trim(),V=H.trim(),J=!0,Q=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,E,S);else{let re=Zm(s,E,"vertex"),xe=Zm(s,S,"fragment");je("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+O+`
`+re+`
`+xe)}else O!==""?Fe("WebGLProgram: Program Info Log:",O):(G===""||V==="")&&(Q=!1);Q&&(C.diagnostics={runnable:J,programLog:O,vertexShader:{log:G,prefix:g},fragmentShader:{log:V,prefix:m}})}s.deleteShader(E),s.deleteShader(S),M=new ga(s,x),w=CM(s,x)}let M;this.getUniforms=function(){return M===void 0&&T(this),M};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(x,yM)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=vM++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=S,this}function qM(i,e,t,n,s,r){let a=new $a,o=new Df,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,f=n.precision,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(M){return l.add(M),M===0?"uv":`uv${M}`}function x(M,w,L,C,N){let k=C.fog,H=N.geometry,O=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?C.environment:null,G=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,V=e.get(M.envMap||O,G),J=V&&V.mapping===Io?V.image.height:null,Q=d[M.type];M.precision!==null&&(f=n.getMaxPrecision(M.precision),f!==M.precision&&Fe("WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let re=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,xe=re!==void 0?re.length:0,ye=0;H.morphAttributes.position!==void 0&&(ye=1),H.morphAttributes.normal!==void 0&&(ye=2),H.morphAttributes.color!==void 0&&(ye=3);let Ke,vt,Ct,$;if(Q){let At=qi[Q];Ke=At.vertexShader,vt=At.fragmentShader}else Ke=M.vertexShader,vt=M.fragmentShader,o.update(M),Ct=o.getVertexShaderID(M),$=o.getFragmentShaderID(M);let ue=i.getRenderTarget(),fe=i.state.buffers.depth.getReversed(),Xe=N.isInstancedMesh===!0,He=N.isBatchedMesh===!0,Je=!!M.map,It=!!M.matcap,it=!!V,te=!!M.aoMap,ae=!!M.lightMap,ne=!!M.bumpMap,ve=!!M.normalMap,I=!!M.displacementMap,Ve=!!M.emissiveMap,Ee=!!M.metalnessMap,qe=!!M.roughnessMap,de=M.anisotropy>0,R=M.clearcoat>0,b=M.dispersion>0,F=M.iridescence>0,K=M.sheen>0,ee=M.transmission>0,j=de&&!!M.anisotropyMap,Ie=R&&!!M.clearcoatMap,pe=R&&!!M.clearcoatNormalMap,Be=R&&!!M.clearcoatRoughnessMap,Ye=F&&!!M.iridescenceMap,se=F&&!!M.iridescenceThicknessMap,ce=K&&!!M.sheenColorMap,Pe=K&&!!M.sheenRoughnessMap,De=!!M.specularMap,Te=!!M.specularColorMap,ut=!!M.specularIntensityMap,U=ee&&!!M.transmissionMap,_e=ee&&!!M.thicknessMap,he=!!M.gradientMap,Ce=!!M.alphaMap,le=M.alphaTest>0,Z=!!M.alphaHash,Le=!!M.extensions,tt=Si;M.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(tt=i.toneMapping);let zt={shaderID:Q,shaderType:M.type,shaderName:M.name,vertexShader:Ke,fragmentShader:vt,defines:M.defines,customVertexShaderID:Ct,customFragmentShaderID:$,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:He,batchingColor:He&&N._colorsTexture!==null,instancing:Xe,instancingColor:Xe&&N.instanceColor!==null,instancingMorph:Xe&&N.morphTexture!==null,outputColorSpace:ue===null?i.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:Cn,alphaToCoverage:!!M.alphaToCoverage,map:Je,matcap:It,envMap:it,envMapMode:it&&V.mapping,envMapCubeUVHeight:J,aoMap:te,lightMap:ae,bumpMap:ne,normalMap:ve,displacementMap:I,emissiveMap:Ve,normalMapObjectSpace:ve&&M.normalMapType===_m,normalMapTangentSpace:ve&&M.normalMapType===ch,metalnessMap:Ee,roughnessMap:qe,anisotropy:de,anisotropyMap:j,clearcoat:R,clearcoatMap:Ie,clearcoatNormalMap:pe,clearcoatRoughnessMap:Be,dispersion:b,iridescence:F,iridescenceMap:Ye,iridescenceThicknessMap:se,sheen:K,sheenColorMap:ce,sheenRoughnessMap:Pe,specularMap:De,specularColorMap:Te,specularIntensityMap:ut,transmission:ee,transmissionMap:U,thicknessMap:_e,gradientMap:he,opaque:M.transparent===!1&&M.blending===nr&&M.alphaToCoverage===!1,alphaMap:Ce,alphaTest:le,alphaHash:Z,combine:M.combine,mapUv:Je&&p(M.map.channel),aoMapUv:te&&p(M.aoMap.channel),lightMapUv:ae&&p(M.lightMap.channel),bumpMapUv:ne&&p(M.bumpMap.channel),normalMapUv:ve&&p(M.normalMap.channel),displacementMapUv:I&&p(M.displacementMap.channel),emissiveMapUv:Ve&&p(M.emissiveMap.channel),metalnessMapUv:Ee&&p(M.metalnessMap.channel),roughnessMapUv:qe&&p(M.roughnessMap.channel),anisotropyMapUv:j&&p(M.anisotropyMap.channel),clearcoatMapUv:Ie&&p(M.clearcoatMap.channel),clearcoatNormalMapUv:pe&&p(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Be&&p(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Ye&&p(M.iridescenceMap.channel),iridescenceThicknessMapUv:se&&p(M.iridescenceThicknessMap.channel),sheenColorMapUv:ce&&p(M.sheenColorMap.channel),sheenRoughnessMapUv:Pe&&p(M.sheenRoughnessMap.channel),specularMapUv:De&&p(M.specularMap.channel),specularColorMapUv:Te&&p(M.specularColorMap.channel),specularIntensityMapUv:ut&&p(M.specularIntensityMap.channel),transmissionMapUv:U&&p(M.transmissionMap.channel),thicknessMapUv:_e&&p(M.thicknessMap.channel),alphaMapUv:Ce&&p(M.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(ve||de),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!H.attributes.uv&&(Je||Ce),fog:!!k,useFog:M.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||H.attributes.normal===void 0&&ve===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:fe,skinning:N.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:xe,morphTextureStride:ye,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:tt,decodeVideoTexture:Je&&M.map.isVideoTexture===!0&&gt.getTransfer(M.map.colorSpace)===wt,decodeVideoTextureEmissive:Ve&&M.emissiveMap.isVideoTexture===!0&&gt.getTransfer(M.emissiveMap.colorSpace)===wt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===ln,flipSided:M.side===Pn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Le&&M.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&M.extensions.multiDraw===!0||He)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return zt.vertexUv1s=l.has(1),zt.vertexUv2s=l.has(2),zt.vertexUv3s=l.has(3),l.clear(),zt}function g(M){let w=[];if(M.shaderID?w.push(M.shaderID):(w.push(M.customVertexShaderID),w.push(M.customFragmentShaderID)),M.defines!==void 0)for(let L in M.defines)w.push(L),w.push(M.defines[L]);return M.isRawShaderMaterial===!1&&(m(w,M),_(w,M),w.push(i.outputColorSpace)),w.push(M.customProgramCacheKey),w.join()}function m(M,w){M.push(w.precision),M.push(w.outputColorSpace),M.push(w.envMapMode),M.push(w.envMapCubeUVHeight),M.push(w.mapUv),M.push(w.alphaMapUv),M.push(w.lightMapUv),M.push(w.aoMapUv),M.push(w.bumpMapUv),M.push(w.normalMapUv),M.push(w.displacementMapUv),M.push(w.emissiveMapUv),M.push(w.metalnessMapUv),M.push(w.roughnessMapUv),M.push(w.anisotropyMapUv),M.push(w.clearcoatMapUv),M.push(w.clearcoatNormalMapUv),M.push(w.clearcoatRoughnessMapUv),M.push(w.iridescenceMapUv),M.push(w.iridescenceThicknessMapUv),M.push(w.sheenColorMapUv),M.push(w.sheenRoughnessMapUv),M.push(w.specularMapUv),M.push(w.specularColorMapUv),M.push(w.specularIntensityMapUv),M.push(w.transmissionMapUv),M.push(w.thicknessMapUv),M.push(w.combine),M.push(w.fogExp2),M.push(w.sizeAttenuation),M.push(w.morphTargetsCount),M.push(w.morphAttributeCount),M.push(w.numDirLights),M.push(w.numPointLights),M.push(w.numSpotLights),M.push(w.numSpotLightMaps),M.push(w.numHemiLights),M.push(w.numRectAreaLights),M.push(w.numDirLightShadows),M.push(w.numPointLightShadows),M.push(w.numSpotLightShadows),M.push(w.numSpotLightShadowsWithMaps),M.push(w.numLightProbes),M.push(w.shadowMapType),M.push(w.toneMapping),M.push(w.numClippingPlanes),M.push(w.numClipIntersection),M.push(w.depthPacking)}function _(M,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),M.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),M.push(a.mask)}function v(M){let w=d[M.type],L;if(w){let C=qi[w];L=Nm.clone(C.uniforms)}else L=M.uniforms;return L}function y(M,w){let L=u.get(w);return L!==void 0?++L.usedTimes:(L=new WM(i,w,M,s),c.push(L),u.set(w,L)),L}function E(M){if(--M.usedTimes===0){let w=c.indexOf(M);c[w]=c[c.length-1],c.pop(),u.delete(M.cacheKey),M.destroy()}}function S(M){o.remove(M)}function T(){o.dispose()}return{getParameters:x,getProgramCacheKey:g,getUniforms:v,acquireProgram:y,releaseProgram:E,releaseShaderCache:S,programs:c,dispose:T}}function YM(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function KM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function t0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function n0(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,p,x,g,m){let _=i[e];return _===void 0?(_={id:f.id,object:f,geometry:d,material:p,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:g,group:m},i[e]=_):(_.id=f.id,_.object=f,_.geometry=d,_.material=p,_.materialVariant=a(f),_.groupOrder=x,_.renderOrder=f.renderOrder,_.z=g,_.group=m),e++,_}function l(f,d,p,x,g,m){let _=o(f,d,p,x,g,m);p.transmission>0?n.push(_):p.transparent===!0?s.push(_):t.push(_)}function c(f,d,p,x,g,m){let _=o(f,d,p,x,g,m);p.transmission>0?n.unshift(_):p.transparent===!0?s.unshift(_):t.unshift(_)}function u(f,d){t.length>1&&t.sort(f||KM),n.length>1&&n.sort(d||t0),s.length>1&&s.sort(d||t0)}function h(){for(let f=e,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function jM(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new n0,i.set(n,[a])):s>=r.length?(a=new n0,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function ZM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new Ae};break;case"SpotLight":t={position:new P,direction:new P,color:new Ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new Ae,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new Ae,groundColor:new Ae};break;case"RectAreaLight":t={color:new Ae,position:new P,halfWidth:new P,halfHeight:new P};break}return i[e.id]=t,t}}}function JM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}function QM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function eb(i){let e=new ZM,t=JM(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);let s=new P,r=new Qe,a=new Qe;function o(c){let u=0,h=0,f=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,p=0,x=0,g=0,m=0,_=0,v=0,y=0,E=0,S=0,T=0;c.sort(QM);for(let w=0,L=c.length;w<L;w++){let C=c[w],N=C.color,k=C.intensity,H=C.distance,O=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===mr?O=C.shadow.map.texture:O=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)u+=N.r*k,h+=N.g*k,f+=N.b*k;else if(C.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(C.sh.coefficients[G],k);T++}else if(C.isDirectionalLight){let G=e.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let V=C.shadow,J=t.get(C);J.shadowIntensity=V.intensity,J.shadowBias=V.bias,J.shadowNormalBias=V.normalBias,J.shadowRadius=V.radius,J.shadowMapSize=V.mapSize,n.directionalShadow[d]=J,n.directionalShadowMap[d]=O,n.directionalShadowMatrix[d]=C.shadow.matrix,_++}n.directional[d]=G,d++}else if(C.isSpotLight){let G=e.get(C);G.position.setFromMatrixPosition(C.matrixWorld),G.color.copy(N).multiplyScalar(k),G.distance=H,G.coneCos=Math.cos(C.angle),G.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),G.decay=C.decay,n.spot[x]=G;let V=C.shadow;if(C.map&&(n.spotLightMap[E]=C.map,E++,V.updateMatrices(C),C.castShadow&&S++),n.spotLightMatrix[x]=V.matrix,C.castShadow){let J=t.get(C);J.shadowIntensity=V.intensity,J.shadowBias=V.bias,J.shadowNormalBias=V.normalBias,J.shadowRadius=V.radius,J.shadowMapSize=V.mapSize,n.spotShadow[x]=J,n.spotShadowMap[x]=O,y++}x++}else if(C.isRectAreaLight){let G=e.get(C);G.color.copy(N).multiplyScalar(k),G.halfWidth.set(C.width*.5,0,0),G.halfHeight.set(0,C.height*.5,0),n.rectArea[g]=G,g++}else if(C.isPointLight){let G=e.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),G.distance=C.distance,G.decay=C.decay,C.castShadow){let V=C.shadow,J=t.get(C);J.shadowIntensity=V.intensity,J.shadowBias=V.bias,J.shadowNormalBias=V.normalBias,J.shadowRadius=V.radius,J.shadowMapSize=V.mapSize,J.shadowCameraNear=V.camera.near,J.shadowCameraFar=V.camera.far,n.pointShadow[p]=J,n.pointShadowMap[p]=O,n.pointShadowMatrix[p]=C.shadow.matrix,v++}n.point[p]=G,p++}else if(C.isHemisphereLight){let G=e.get(C);G.skyColor.copy(C.color).multiplyScalar(k),G.groundColor.copy(C.groundColor).multiplyScalar(k),n.hemi[m]=G,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=be.LTC_FLOAT_1,n.rectAreaLTC2=be.LTC_FLOAT_2):(n.rectAreaLTC1=be.LTC_HALF_1,n.rectAreaLTC2=be.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let M=n.hash;(M.directionalLength!==d||M.pointLength!==p||M.spotLength!==x||M.rectAreaLength!==g||M.hemiLength!==m||M.numDirectionalShadows!==_||M.numPointShadows!==v||M.numSpotShadows!==y||M.numSpotMaps!==E||M.numLightProbes!==T)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=y+E-S,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=T,M.directionalLength=d,M.pointLength=p,M.spotLength=x,M.rectAreaLength=g,M.hemiLength=m,M.numDirectionalShadows=_,M.numPointShadows=v,M.numSpotShadows=y,M.numSpotMaps=E,M.numLightProbes=T,n.version=$M++)}function l(c,u){let h=0,f=0,d=0,p=0,x=0,g=u.matrixWorldInverse;for(let m=0,_=c.length;m<_;m++){let v=c[m];if(v.isDirectionalLight){let y=n.directional[h];y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),h++}else if(v.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),d++}else if(v.isRectAreaLight){let y=n.rectArea[p];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),a.identity(),r.copy(v.matrixWorld),r.premultiply(g),a.extractRotation(r),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),p++}else if(v.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),f++}else if(v.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(g),x++}}}return{setup:o,setupView:l,state:n}}function i0(i){let e=new eb(i),t=[],n=[];function s(u){c.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function a(u){n.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function tb(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new i0(i),e.set(s,[o])):r>=a.length?(o=new i0(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}function ab(i,e,t){let n=new ia,s=new ie,r=new ie,a=new Ht,o=new lc,l=new cc,c={},u=t.maxTextureSize,h={[bi]:Pn,[Pn]:bi,[ln]:ln},f=new ni({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ie},radius:{value:4}},vertexShader:nb,fragmentShader:ib}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new Et;p.setAttribute("position",new Qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new me(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ro;let m=this.type;this.render=function(S,T,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===yc&&(Fe("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Ro);let w=i.getRenderTarget(),L=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Vi),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let k=m!==this.type;k&&T.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(O=>O.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,O=S.length;H<O;H++){let G=S[H],V=G.shadow;if(V===void 0){Fe("WebGLShadowMap:",G,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let J=V.getFrameExtents();s.multiply(J),r.copy(V.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/J.x),s.x=r.x*J.x,V.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/J.y),s.y=r.y*J.y,V.mapSize.y=r.y));let Q=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=Q,V.map===null||k===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===ha){if(G.isPointLight){Fe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new ei(s.x,s.y,{format:mr,type:Wi,minFilter:sn,magFilter:sn,generateMipmaps:!1}),V.map.texture.name=G.name+".shadowMap",V.map.depthTexture=new Us(s.x,s.y,si),V.map.depthTexture.name=G.name+".shadowMapDepth",V.map.depthTexture.format=Ui,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=nn,V.map.depthTexture.magFilter=nn}else G.isPointLight?(V.map=new ph(s.x),V.map.depthTexture=new tc(s.x,Ei)):(V.map=new ei(s.x,s.y),V.map.depthTexture=new Us(s.x,s.y,Ei)),V.map.depthTexture.name=G.name+".shadowMap",V.map.depthTexture.format=Ui,this.type===Ro?(V.map.depthTexture.compareFunction=Q?uh:hh,V.map.depthTexture.minFilter=sn,V.map.depthTexture.magFilter=sn):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=nn,V.map.depthTexture.magFilter=nn);V.camera.updateProjectionMatrix()}let re=V.map.isWebGLCubeRenderTarget?6:1;for(let xe=0;xe<re;xe++){if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,xe),i.clear();else{xe===0&&(i.setRenderTarget(V.map),i.clear());let ye=V.getViewport(xe);a.set(r.x*ye.x,r.y*ye.y,r.x*ye.z,r.y*ye.w),N.viewport(a)}if(G.isPointLight){let ye=V.camera,Ke=V.matrix,vt=G.distance||ye.far;vt!==ye.far&&(ye.far=vt,ye.updateProjectionMatrix()),ko.setFromMatrixPosition(G.matrixWorld),ye.position.copy(ko),Af.copy(ye.position),Af.add(sb[xe]),ye.up.copy(rb[xe]),ye.lookAt(Af),ye.updateMatrixWorld(),Ke.makeTranslation(-ko.x,-ko.y,-ko.z),s0.multiplyMatrices(ye.projectionMatrix,ye.matrixWorldInverse),V._frustum.setFromProjectionMatrix(s0,ye.coordinateSystem,ye.reversedDepth)}else V.updateMatrices(G);n=V.getFrustum(),y(T,M,V.camera,G,this.type)}V.isPointLightShadow!==!0&&this.type===ha&&_(V,M),V.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(w,L,C)};function _(S,T){let M=e.update(x);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new ei(s.x,s.y,{format:mr,type:Wi})),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(T,null,M,f,x,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(T,null,M,d,x,null)}function v(S,T,M,w){let L=null,C=M.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)L=C;else if(L=M.isPointLight===!0?l:o,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let N=L.uuid,k=T.uuid,H=c[N];H===void 0&&(H={},c[N]=H);let O=H[k];O===void 0&&(O=L.clone(),H[k]=O,T.addEventListener("dispose",E)),L=O}if(L.visible=T.visible,L.wireframe=T.wireframe,w===ha?L.side=T.shadowSide!==null?T.shadowSide:T.side:L.side=T.shadowSide!==null?T.shadowSide:h[T.side],L.alphaMap=T.alphaMap,L.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,L.map=T.map,L.clipShadows=T.clipShadows,L.clippingPlanes=T.clippingPlanes,L.clipIntersection=T.clipIntersection,L.displacementMap=T.displacementMap,L.displacementScale=T.displacementScale,L.displacementBias=T.displacementBias,L.wireframeLinewidth=T.wireframeLinewidth,L.linewidth=T.linewidth,M.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let N=i.properties.get(L);N.light=M}return L}function y(S,T,M,w,L){if(S.visible===!1)return;if(S.layers.test(T.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&L===ha)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,S.matrixWorld);let k=e.update(S),H=S.material;if(Array.isArray(H)){let O=k.groups;for(let G=0,V=O.length;G<V;G++){let J=O[G],Q=H[J.materialIndex];if(Q&&Q.visible){let re=v(S,Q,w,L);S.onBeforeShadow(i,S,T,M,k,re,J),i.renderBufferDirect(M,null,k,re,S,J),S.onAfterShadow(i,S,T,M,k,re,J)}}}else if(H.visible){let O=v(S,H,w,L);S.onBeforeShadow(i,S,T,M,k,O,null),i.renderBufferDirect(M,null,k,O,S,null),S.onAfterShadow(i,S,T,M,k,O,null)}}let N=S.children;for(let k=0,H=N.length;k<H;k++)y(N[k],T,M,w,L)}function E(S){S.target.removeEventListener("dispose",E);for(let M in c){let w=c[M],L=S.target.uuid;L in w&&(w[L].dispose(),delete w[L])}}}function ob(i,e){function t(){let U=!1,_e=new Ht,he=null,Ce=new Ht(0,0,0,0);return{setMask:function(le){he!==le&&!U&&(i.colorMask(le,le,le,le),he=le)},setLocked:function(le){U=le},setClear:function(le,Z,Le,tt,zt){zt===!0&&(le*=tt,Z*=tt,Le*=tt),_e.set(le,Z,Le,tt),Ce.equals(_e)===!1&&(i.clearColor(le,Z,Le,tt),Ce.copy(_e))},reset:function(){U=!1,he=null,Ce.set(-1,0,0,0)}}}function n(){let U=!1,_e=!1,he=null,Ce=null,le=null;return{setReversed:function(Z){if(_e!==Z){let Le=e.get("EXT_clip_control");Z?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),_e=Z;let tt=le;le=null,this.setClear(tt)}},getReversed:function(){return _e},setTest:function(Z){Z?ue(i.DEPTH_TEST):fe(i.DEPTH_TEST)},setMask:function(Z){he!==Z&&!U&&(i.depthMask(Z),he=Z)},setFunc:function(Z){if(_e&&(Z=Rm[Z]),Ce!==Z){switch(Z){case Gl:i.depthFunc(i.NEVER);break;case Vl:i.depthFunc(i.ALWAYS);break;case Wl:i.depthFunc(i.LESS);break;case ir:i.depthFunc(i.LEQUAL);break;case Xl:i.depthFunc(i.EQUAL);break;case ql:i.depthFunc(i.GEQUAL);break;case Yl:i.depthFunc(i.GREATER);break;case Kl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ce=Z}},setLocked:function(Z){U=Z},setClear:function(Z){le!==Z&&(le=Z,_e&&(Z=1-Z),i.clearDepth(Z))},reset:function(){U=!1,he=null,Ce=null,le=null,_e=!1}}}function s(){let U=!1,_e=null,he=null,Ce=null,le=null,Z=null,Le=null,tt=null,zt=null;return{setTest:function(At){U||(At?ue(i.STENCIL_TEST):fe(i.STENCIL_TEST))},setMask:function(At){_e!==At&&!U&&(i.stencilMask(At),_e=At)},setFunc:function(At,Zi,Ji){(he!==At||Ce!==Zi||le!==Ji)&&(i.stencilFunc(At,Zi,Ji),he=At,Ce=Zi,le=Ji)},setOp:function(At,Zi,Ji){(Z!==At||Le!==Zi||tt!==Ji)&&(i.stencilOp(At,Zi,Ji),Z=At,Le=Zi,tt=Ji)},setLocked:function(At){U=At},setClear:function(At){zt!==At&&(i.clearStencil(At),zt=At)},reset:function(){U=!1,_e=null,he=null,Ce=null,le=null,Z=null,Le=null,tt=null,zt=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap,u={},h={},f=new WeakMap,d=[],p=null,x=!1,g=null,m=null,_=null,v=null,y=null,E=null,S=null,T=new Ae(0,0,0),M=0,w=!1,L=null,C=null,N=null,k=null,H=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,V=0,J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(J)[1]),G=V>=1):J.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),G=V>=2);let Q=null,re={},xe=i.getParameter(i.SCISSOR_BOX),ye=i.getParameter(i.VIEWPORT),Ke=new Ht().fromArray(xe),vt=new Ht().fromArray(ye);function Ct(U,_e,he,Ce){let le=new Uint8Array(4),Z=i.createTexture();i.bindTexture(U,Z),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Le=0;Le<he;Le++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(_e,0,i.RGBA,1,1,Ce,0,i.RGBA,i.UNSIGNED_BYTE,le):i.texImage2D(_e+Le,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,le);return Z}let $={};$[i.TEXTURE_2D]=Ct(i.TEXTURE_2D,i.TEXTURE_2D,1),$[i.TEXTURE_CUBE_MAP]=Ct(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[i.TEXTURE_2D_ARRAY]=Ct(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),$[i.TEXTURE_3D]=Ct(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ue(i.DEPTH_TEST),a.setFunc(ir),ne(!1),ve(Ku),ue(i.CULL_FACE),te(Vi);function ue(U){u[U]!==!0&&(i.enable(U),u[U]=!0)}function fe(U){u[U]!==!1&&(i.disable(U),u[U]=!1)}function Xe(U,_e){return h[U]!==_e?(i.bindFramebuffer(U,_e),h[U]=_e,U===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=_e),U===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=_e),!0):!1}function He(U,_e){let he=d,Ce=!1;if(U){he=f.get(_e),he===void 0&&(he=[],f.set(_e,he));let le=U.textures;if(he.length!==le.length||he[0]!==i.COLOR_ATTACHMENT0){for(let Z=0,Le=le.length;Z<Le;Z++)he[Z]=i.COLOR_ATTACHMENT0+Z;he.length=le.length,Ce=!0}}else he[0]!==i.BACK&&(he[0]=i.BACK,Ce=!0);Ce&&i.drawBuffers(he)}function Je(U){return p!==U?(i.useProgram(U),p=U,!0):!1}let It={[Ls]:i.FUNC_ADD,[Zp]:i.FUNC_SUBTRACT,[Jp]:i.FUNC_REVERSE_SUBTRACT};It[$p]=i.MIN,It[Qp]=i.MAX;let it={[em]:i.ZERO,[tm]:i.ONE,[nm]:i.SRC_COLOR,[zl]:i.SRC_ALPHA,[lm]:i.SRC_ALPHA_SATURATE,[am]:i.DST_COLOR,[sm]:i.DST_ALPHA,[im]:i.ONE_MINUS_SRC_COLOR,[Hl]:i.ONE_MINUS_SRC_ALPHA,[om]:i.ONE_MINUS_DST_COLOR,[rm]:i.ONE_MINUS_DST_ALPHA,[cm]:i.CONSTANT_COLOR,[hm]:i.ONE_MINUS_CONSTANT_COLOR,[um]:i.CONSTANT_ALPHA,[fm]:i.ONE_MINUS_CONSTANT_ALPHA};function te(U,_e,he,Ce,le,Z,Le,tt,zt,At){if(U===Vi){x===!0&&(fe(i.BLEND),x=!1);return}if(x===!1&&(ue(i.BLEND),x=!0),U!==jp){if(U!==g||At!==w){if((m!==Ls||y!==Ls)&&(i.blendEquation(i.FUNC_ADD),m=Ls,y=Ls),At)switch(U){case nr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ju:i.blendFunc(i.ONE,i.ONE);break;case Zu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ju:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:je("WebGLState: Invalid blending: ",U);break}else switch(U){case nr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ju:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Zu:je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ju:je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:je("WebGLState: Invalid blending: ",U);break}_=null,v=null,E=null,S=null,T.set(0,0,0),M=0,g=U,w=At}return}le=le||_e,Z=Z||he,Le=Le||Ce,(_e!==m||le!==y)&&(i.blendEquationSeparate(It[_e],It[le]),m=_e,y=le),(he!==_||Ce!==v||Z!==E||Le!==S)&&(i.blendFuncSeparate(it[he],it[Ce],it[Z],it[Le]),_=he,v=Ce,E=Z,S=Le),(tt.equals(T)===!1||zt!==M)&&(i.blendColor(tt.r,tt.g,tt.b,zt),T.copy(tt),M=zt),g=U,w=!1}function ae(U,_e){U.side===ln?fe(i.CULL_FACE):ue(i.CULL_FACE);let he=U.side===Pn;_e&&(he=!he),ne(he),U.blending===nr&&U.transparent===!1?te(Vi):te(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let Ce=U.stencilWrite;o.setTest(Ce),Ce&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Ve(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ue(i.SAMPLE_ALPHA_TO_COVERAGE):fe(i.SAMPLE_ALPHA_TO_COVERAGE)}function ne(U){L!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),L=U)}function ve(U){U!==Yp?(ue(i.CULL_FACE),U!==C&&(U===Ku?i.cullFace(i.BACK):U===Kp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):fe(i.CULL_FACE),C=U}function I(U){U!==N&&(G&&i.lineWidth(U),N=U)}function Ve(U,_e,he){U?(ue(i.POLYGON_OFFSET_FILL),(k!==_e||H!==he)&&(k=_e,H=he,a.getReversed()&&(_e=-_e),i.polygonOffset(_e,he))):fe(i.POLYGON_OFFSET_FILL)}function Ee(U){U?ue(i.SCISSOR_TEST):fe(i.SCISSOR_TEST)}function qe(U){U===void 0&&(U=i.TEXTURE0+O-1),Q!==U&&(i.activeTexture(U),Q=U)}function de(U,_e,he){he===void 0&&(Q===null?he=i.TEXTURE0+O-1:he=Q);let Ce=re[he];Ce===void 0&&(Ce={type:void 0,texture:void 0},re[he]=Ce),(Ce.type!==U||Ce.texture!==_e)&&(Q!==he&&(i.activeTexture(he),Q=he),i.bindTexture(U,_e||$[U]),Ce.type=U,Ce.texture=_e)}function R(){let U=re[Q];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function b(){try{i.compressedTexImage2D(...arguments)}catch(U){je("WebGLState:",U)}}function F(){try{i.compressedTexImage3D(...arguments)}catch(U){je("WebGLState:",U)}}function K(){try{i.texSubImage2D(...arguments)}catch(U){je("WebGLState:",U)}}function ee(){try{i.texSubImage3D(...arguments)}catch(U){je("WebGLState:",U)}}function j(){try{i.compressedTexSubImage2D(...arguments)}catch(U){je("WebGLState:",U)}}function Ie(){try{i.compressedTexSubImage3D(...arguments)}catch(U){je("WebGLState:",U)}}function pe(){try{i.texStorage2D(...arguments)}catch(U){je("WebGLState:",U)}}function Be(){try{i.texStorage3D(...arguments)}catch(U){je("WebGLState:",U)}}function Ye(){try{i.texImage2D(...arguments)}catch(U){je("WebGLState:",U)}}function se(){try{i.texImage3D(...arguments)}catch(U){je("WebGLState:",U)}}function ce(U){Ke.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),Ke.copy(U))}function Pe(U){vt.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),vt.copy(U))}function De(U,_e){let he=c.get(_e);he===void 0&&(he=new WeakMap,c.set(_e,he));let Ce=he.get(U);Ce===void 0&&(Ce=i.getUniformBlockIndex(_e,U.name),he.set(U,Ce))}function Te(U,_e){let Ce=c.get(_e).get(U);l.get(_e)!==Ce&&(i.uniformBlockBinding(_e,Ce,U.__bindingPointIndex),l.set(_e,Ce))}function ut(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},Q=null,re={},h={},f=new WeakMap,d=[],p=null,x=!1,g=null,m=null,_=null,v=null,y=null,E=null,S=null,T=new Ae(0,0,0),M=0,w=!1,L=null,C=null,N=null,k=null,H=null,Ke.set(0,0,i.canvas.width,i.canvas.height),vt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ue,disable:fe,bindFramebuffer:Xe,drawBuffers:He,useProgram:Je,setBlending:te,setMaterial:ae,setFlipSided:ne,setCullFace:ve,setLineWidth:I,setPolygonOffset:Ve,setScissorTest:Ee,activeTexture:qe,bindTexture:de,unbindTexture:R,compressedTexImage2D:b,compressedTexImage3D:F,texImage2D:Ye,texImage3D:se,updateUBOMapping:De,uniformBlockBinding:Te,texStorage2D:pe,texStorage3D:Be,texSubImage2D:K,texSubImage3D:ee,compressedTexSubImage2D:j,compressedTexSubImage3D:Ie,scissor:ce,viewport:Pe,reset:ut}}function lb(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ie,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,b){return d?new OffscreenCanvas(R,b):jr("canvas")}function x(R,b,F){let K=1,ee=de(R);if((ee.width>F||ee.height>F)&&(K=F/Math.max(ee.width,ee.height)),K<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let j=Math.floor(K*ee.width),Ie=Math.floor(K*ee.height);h===void 0&&(h=p(j,Ie));let pe=b?p(j,Ie):h;return pe.width=j,pe.height=Ie,pe.getContext("2d").drawImage(R,0,0,j,Ie),Fe("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+j+"x"+Ie+")."),pe}else return"data"in R&&Fe("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),R;return R}function g(R){return R.generateMipmaps}function m(R){i.generateMipmap(R)}function _(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(R,b,F,K,ee=!1){if(R!==null){if(i[R]!==void 0)return i[R];Fe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let j=b;if(b===i.RED&&(F===i.FLOAT&&(j=i.R32F),F===i.HALF_FLOAT&&(j=i.R16F),F===i.UNSIGNED_BYTE&&(j=i.R8)),b===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(j=i.R8UI),F===i.UNSIGNED_SHORT&&(j=i.R16UI),F===i.UNSIGNED_INT&&(j=i.R32UI),F===i.BYTE&&(j=i.R8I),F===i.SHORT&&(j=i.R16I),F===i.INT&&(j=i.R32I)),b===i.RG&&(F===i.FLOAT&&(j=i.RG32F),F===i.HALF_FLOAT&&(j=i.RG16F),F===i.UNSIGNED_BYTE&&(j=i.RG8)),b===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(j=i.RG8UI),F===i.UNSIGNED_SHORT&&(j=i.RG16UI),F===i.UNSIGNED_INT&&(j=i.RG32UI),F===i.BYTE&&(j=i.RG8I),F===i.SHORT&&(j=i.RG16I),F===i.INT&&(j=i.RG32I)),b===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(j=i.RGB8UI),F===i.UNSIGNED_SHORT&&(j=i.RGB16UI),F===i.UNSIGNED_INT&&(j=i.RGB32UI),F===i.BYTE&&(j=i.RGB8I),F===i.SHORT&&(j=i.RGB16I),F===i.INT&&(j=i.RGB32I)),b===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),F===i.UNSIGNED_INT&&(j=i.RGBA32UI),F===i.BYTE&&(j=i.RGBA8I),F===i.SHORT&&(j=i.RGBA16I),F===i.INT&&(j=i.RGBA32I)),b===i.RGB&&(F===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),F===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),b===i.RGBA){let Ie=ee?Ka:gt.getTransfer(K);F===i.FLOAT&&(j=i.RGBA32F),F===i.HALF_FLOAT&&(j=i.RGBA16F),F===i.UNSIGNED_BYTE&&(j=Ie===wt?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function y(R,b){let F;return R?b===null||b===Ei||b===da?F=i.DEPTH24_STENCIL8:b===si?F=i.DEPTH32F_STENCIL8:b===fa&&(F=i.DEPTH24_STENCIL8,Fe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ei||b===da?F=i.DEPTH_COMPONENT24:b===si?F=i.DEPTH_COMPONENT32F:b===fa&&(F=i.DEPTH_COMPONENT16),F}function E(R,b){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==nn&&R.minFilter!==sn?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function S(R){let b=R.target;b.removeEventListener("dispose",S),M(b),b.isVideoTexture&&u.delete(b)}function T(R){let b=R.target;b.removeEventListener("dispose",T),L(b)}function M(R){let b=n.get(R);if(b.__webglInit===void 0)return;let F=R.source,K=f.get(F);if(K){let ee=K[b.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&w(R),Object.keys(K).length===0&&f.delete(F)}n.remove(R)}function w(R){let b=n.get(R);i.deleteTexture(b.__webglTexture);let F=R.source,K=f.get(F);delete K[b.__cacheKey],a.memory.textures--}function L(R){let b=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(b.__webglFramebuffer[K]))for(let ee=0;ee<b.__webglFramebuffer[K].length;ee++)i.deleteFramebuffer(b.__webglFramebuffer[K][ee]);else i.deleteFramebuffer(b.__webglFramebuffer[K]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[K])}else{if(Array.isArray(b.__webglFramebuffer))for(let K=0;K<b.__webglFramebuffer.length;K++)i.deleteFramebuffer(b.__webglFramebuffer[K]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let K=0;K<b.__webglColorRenderbuffer.length;K++)b.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[K]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let F=R.textures;for(let K=0,ee=F.length;K<ee;K++){let j=n.get(F[K]);j.__webglTexture&&(i.deleteTexture(j.__webglTexture),a.memory.textures--),n.remove(F[K])}n.remove(R)}let C=0;function N(){C=0}function k(){let R=C;return R>=s.maxTextures&&Fe("WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),C+=1,R}function H(R){let b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function O(R,b){let F=n.get(R);if(R.isVideoTexture&&Ee(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&F.__version!==R.version){let K=R.image;if(K===null)Fe("WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)Fe("WebGLRenderer: Texture marked for update but image is incomplete");else{$(F,R,b);return}}else R.isExternalTexture&&(F.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+b)}function G(R,b){let F=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&F.__version!==R.version){$(F,R,b);return}else R.isExternalTexture&&(F.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+b)}function V(R,b){let F=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&F.__version!==R.version){$(F,R,b);return}t.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+b)}function J(R,b){let F=n.get(R);if(R.isCubeDepthTexture!==!0&&R.version>0&&F.__version!==R.version){ue(F,R,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+b)}let Q={[Rn]:i.REPEAT,[hi]:i.CLAMP_TO_EDGE,[Yr]:i.MIRRORED_REPEAT},re={[nn]:i.NEAREST,[Sc]:i.NEAREST_MIPMAP_NEAREST,[pr]:i.NEAREST_MIPMAP_LINEAR,[sn]:i.LINEAR,[ua]:i.LINEAR_MIPMAP_NEAREST,[wi]:i.LINEAR_MIPMAP_LINEAR},xe={[ym]:i.NEVER,[wm]:i.ALWAYS,[vm]:i.LESS,[hh]:i.LEQUAL,[Mm]:i.EQUAL,[uh]:i.GEQUAL,[bm]:i.GREATER,[Sm]:i.NOTEQUAL};function ye(R,b){if(b.type===si&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===sn||b.magFilter===ua||b.magFilter===pr||b.magFilter===wi||b.minFilter===sn||b.minFilter===ua||b.minFilter===pr||b.minFilter===wi)&&Fe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,Q[b.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Q[b.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Q[b.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,re[b.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,re[b.minFilter]),b.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,xe[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===nn||b.minFilter!==pr&&b.minFilter!==wi||b.type===si&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let F=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Ke(R,b){let F=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",S));let K=b.source,ee=f.get(K);ee===void 0&&(ee={},f.set(K,ee));let j=H(b);if(j!==R.__cacheKey){ee[j]===void 0&&(ee[j]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,F=!0),ee[j].usedTimes++;let Ie=ee[R.__cacheKey];Ie!==void 0&&(ee[R.__cacheKey].usedTimes--,Ie.usedTimes===0&&w(b)),R.__cacheKey=j,R.__webglTexture=ee[j].texture}return F}function vt(R,b,F){return Math.floor(Math.floor(R/F)/b)}function Ct(R,b,F,K){let j=R.updateRanges;if(j.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,F,K,b.data);else{j.sort((se,ce)=>se.start-ce.start);let Ie=0;for(let se=1;se<j.length;se++){let ce=j[Ie],Pe=j[se],De=ce.start+ce.count,Te=vt(Pe.start,b.width,4),ut=vt(ce.start,b.width,4);Pe.start<=De+1&&Te===ut&&vt(Pe.start+Pe.count-1,b.width,4)===Te?ce.count=Math.max(ce.count,Pe.start+Pe.count-ce.start):(++Ie,j[Ie]=Pe)}j.length=Ie+1;let pe=i.getParameter(i.UNPACK_ROW_LENGTH),Be=i.getParameter(i.UNPACK_SKIP_PIXELS),Ye=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let se=0,ce=j.length;se<ce;se++){let Pe=j[se],De=Math.floor(Pe.start/4),Te=Math.ceil(Pe.count/4),ut=De%b.width,U=Math.floor(De/b.width),_e=Te,he=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,ut),i.pixelStorei(i.UNPACK_SKIP_ROWS,U),t.texSubImage2D(i.TEXTURE_2D,0,ut,U,_e,he,F,K,b.data)}R.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,pe),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Be),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ye)}}function $(R,b,F){let K=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(K=i.TEXTURE_3D);let ee=Ke(R,b),j=b.source;t.bindTexture(K,R.__webglTexture,i.TEXTURE0+F);let Ie=n.get(j);if(j.version!==Ie.__version||ee===!0){t.activeTexture(i.TEXTURE0+F);let pe=gt.getPrimaries(gt.workingColorSpace),Be=b.colorSpace===ds?null:gt.getPrimaries(b.colorSpace),Ye=b.colorSpace===ds||pe===Be?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye);let se=x(b.image,!1,s.maxTextureSize);se=qe(b,se);let ce=r.convert(b.format,b.colorSpace),Pe=r.convert(b.type),De=v(b.internalFormat,ce,Pe,b.colorSpace,b.isVideoTexture);ye(K,b);let Te,ut=b.mipmaps,U=b.isVideoTexture!==!0,_e=Ie.__version===void 0||ee===!0,he=j.dataReady,Ce=E(b,se);if(b.isDepthTexture)De=y(b.format===zs,b.type),_e&&(U?t.texStorage2D(i.TEXTURE_2D,1,De,se.width,se.height):t.texImage2D(i.TEXTURE_2D,0,De,se.width,se.height,0,ce,Pe,null));else if(b.isDataTexture)if(ut.length>0){U&&_e&&t.texStorage2D(i.TEXTURE_2D,Ce,De,ut[0].width,ut[0].height);for(let le=0,Z=ut.length;le<Z;le++)Te=ut[le],U?he&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,Te.width,Te.height,ce,Pe,Te.data):t.texImage2D(i.TEXTURE_2D,le,De,Te.width,Te.height,0,ce,Pe,Te.data);b.generateMipmaps=!1}else U?(_e&&t.texStorage2D(i.TEXTURE_2D,Ce,De,se.width,se.height),he&&Ct(b,se,ce,Pe)):t.texImage2D(i.TEXTURE_2D,0,De,se.width,se.height,0,ce,Pe,se.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){U&&_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ce,De,ut[0].width,ut[0].height,se.depth);for(let le=0,Z=ut.length;le<Z;le++)if(Te=ut[le],b.format!==ri)if(ce!==null)if(U){if(he)if(b.layerUpdates.size>0){let Le=vf(Te.width,Te.height,b.format,b.type);for(let tt of b.layerUpdates){let zt=Te.data.subarray(tt*Le/Te.data.BYTES_PER_ELEMENT,(tt+1)*Le/Te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,tt,Te.width,Te.height,1,ce,zt)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,Te.width,Te.height,se.depth,ce,Te.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,le,De,Te.width,Te.height,se.depth,0,Te.data,0,0);else Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?he&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,Te.width,Te.height,se.depth,ce,Pe,Te.data):t.texImage3D(i.TEXTURE_2D_ARRAY,le,De,Te.width,Te.height,se.depth,0,ce,Pe,Te.data)}else{U&&_e&&t.texStorage2D(i.TEXTURE_2D,Ce,De,ut[0].width,ut[0].height);for(let le=0,Z=ut.length;le<Z;le++)Te=ut[le],b.format!==ri?ce!==null?U?he&&t.compressedTexSubImage2D(i.TEXTURE_2D,le,0,0,Te.width,Te.height,ce,Te.data):t.compressedTexImage2D(i.TEXTURE_2D,le,De,Te.width,Te.height,0,Te.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?he&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,Te.width,Te.height,ce,Pe,Te.data):t.texImage2D(i.TEXTURE_2D,le,De,Te.width,Te.height,0,ce,Pe,Te.data)}else if(b.isDataArrayTexture)if(U){if(_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ce,De,se.width,se.height,se.depth),he)if(b.layerUpdates.size>0){let le=vf(se.width,se.height,b.format,b.type);for(let Z of b.layerUpdates){let Le=se.data.subarray(Z*le/se.data.BYTES_PER_ELEMENT,(Z+1)*le/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Z,se.width,se.height,1,ce,Pe,Le)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,ce,Pe,se.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,De,se.width,se.height,se.depth,0,ce,Pe,se.data);else if(b.isData3DTexture)U?(_e&&t.texStorage3D(i.TEXTURE_3D,Ce,De,se.width,se.height,se.depth),he&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,ce,Pe,se.data)):t.texImage3D(i.TEXTURE_3D,0,De,se.width,se.height,se.depth,0,ce,Pe,se.data);else if(b.isFramebufferTexture){if(_e)if(U)t.texStorage2D(i.TEXTURE_2D,Ce,De,se.width,se.height);else{let le=se.width,Z=se.height;for(let Le=0;Le<Ce;Le++)t.texImage2D(i.TEXTURE_2D,Le,De,le,Z,0,ce,Pe,null),le>>=1,Z>>=1}}else if(ut.length>0){if(U&&_e){let le=de(ut[0]);t.texStorage2D(i.TEXTURE_2D,Ce,De,le.width,le.height)}for(let le=0,Z=ut.length;le<Z;le++)Te=ut[le],U?he&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,ce,Pe,Te):t.texImage2D(i.TEXTURE_2D,le,De,ce,Pe,Te);b.generateMipmaps=!1}else if(U){if(_e){let le=de(se);t.texStorage2D(i.TEXTURE_2D,Ce,De,le.width,le.height)}he&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ce,Pe,se)}else t.texImage2D(i.TEXTURE_2D,0,De,ce,Pe,se);g(b)&&m(K),Ie.__version=j.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function ue(R,b,F){if(b.image.length!==6)return;let K=Ke(R,b),ee=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+F);let j=n.get(ee);if(ee.version!==j.__version||K===!0){t.activeTexture(i.TEXTURE0+F);let Ie=gt.getPrimaries(gt.workingColorSpace),pe=b.colorSpace===ds?null:gt.getPrimaries(b.colorSpace),Be=b.colorSpace===ds||Ie===pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be);let Ye=b.isCompressedTexture||b.image[0].isCompressedTexture,se=b.image[0]&&b.image[0].isDataTexture,ce=[];for(let Z=0;Z<6;Z++)!Ye&&!se?ce[Z]=x(b.image[Z],!0,s.maxCubemapSize):ce[Z]=se?b.image[Z].image:b.image[Z],ce[Z]=qe(b,ce[Z]);let Pe=ce[0],De=r.convert(b.format,b.colorSpace),Te=r.convert(b.type),ut=v(b.internalFormat,De,Te,b.colorSpace),U=b.isVideoTexture!==!0,_e=j.__version===void 0||K===!0,he=ee.dataReady,Ce=E(b,Pe);ye(i.TEXTURE_CUBE_MAP,b);let le;if(Ye){U&&_e&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ce,ut,Pe.width,Pe.height);for(let Z=0;Z<6;Z++){le=ce[Z].mipmaps;for(let Le=0;Le<le.length;Le++){let tt=le[Le];b.format!==ri?De!==null?U?he&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Le,0,0,tt.width,tt.height,De,tt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Le,ut,tt.width,tt.height,0,tt.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Le,0,0,tt.width,tt.height,De,Te,tt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Le,ut,tt.width,tt.height,0,De,Te,tt.data)}}}else{if(le=b.mipmaps,U&&_e){le.length>0&&Ce++;let Z=de(ce[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ce,ut,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(se){U?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,ce[Z].width,ce[Z].height,De,Te,ce[Z].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,ut,ce[Z].width,ce[Z].height,0,De,Te,ce[Z].data);for(let Le=0;Le<le.length;Le++){let zt=le[Le].image[Z].image;U?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Le+1,0,0,zt.width,zt.height,De,Te,zt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Le+1,ut,zt.width,zt.height,0,De,Te,zt.data)}}else{U?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,De,Te,ce[Z]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,ut,De,Te,ce[Z]);for(let Le=0;Le<le.length;Le++){let tt=le[Le];U?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Le+1,0,0,De,Te,tt.image[Z]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Le+1,ut,De,Te,tt.image[Z])}}}g(b)&&m(i.TEXTURE_CUBE_MAP),j.__version=ee.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function fe(R,b,F,K,ee,j){let Ie=r.convert(F.format,F.colorSpace),pe=r.convert(F.type),Be=v(F.internalFormat,Ie,pe,F.colorSpace),Ye=n.get(b),se=n.get(F);if(se.__renderTarget=b,!Ye.__hasExternalTextures){let ce=Math.max(1,b.width>>j),Pe=Math.max(1,b.height>>j);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,j,Be,ce,Pe,b.depth,0,Ie,pe,null):t.texImage2D(ee,j,Be,ce,Pe,0,Ie,pe,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),Ve(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,ee,se.__webglTexture,0,I(b)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,ee,se.__webglTexture,j),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Xe(R,b,F){if(i.bindRenderbuffer(i.RENDERBUFFER,R),b.depthBuffer){let K=b.depthTexture,ee=K&&K.isDepthTexture?K.type:null,j=y(b.stencilBuffer,ee),Ie=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ve(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,I(b),j,b.width,b.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,I(b),j,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,j,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ie,i.RENDERBUFFER,R)}else{let K=b.textures;for(let ee=0;ee<K.length;ee++){let j=K[ee],Ie=r.convert(j.format,j.colorSpace),pe=r.convert(j.type),Be=v(j.internalFormat,Ie,pe,j.colorSpace);Ve(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,I(b),Be,b.width,b.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,I(b),Be,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Be,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function He(R,b,F){let K=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ee=n.get(b.depthTexture);if(ee.__renderTarget=b,(!ee.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),K){if(ee.__webglInit===void 0&&(ee.__webglInit=!0,b.depthTexture.addEventListener("dispose",S)),ee.__webglTexture===void 0){ee.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture),ye(i.TEXTURE_CUBE_MAP,b.depthTexture);let Ye=r.convert(b.depthTexture.format),se=r.convert(b.depthTexture.type),ce;b.depthTexture.format===Ui?ce=i.DEPTH_COMPONENT24:b.depthTexture.format===zs&&(ce=i.DEPTH24_STENCIL8);for(let Pe=0;Pe<6;Pe++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,ce,b.width,b.height,0,Ye,se,null)}}else O(b.depthTexture,0);let j=ee.__webglTexture,Ie=I(b),pe=K?i.TEXTURE_CUBE_MAP_POSITIVE_X+F:i.TEXTURE_2D,Be=b.depthTexture.format===zs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===Ui)Ve(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Be,pe,j,0,Ie):i.framebufferTexture2D(i.FRAMEBUFFER,Be,pe,j,0);else if(b.depthTexture.format===zs)Ve(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Be,pe,j,0,Ie):i.framebufferTexture2D(i.FRAMEBUFFER,Be,pe,j,0);else throw new Error("Unknown depthTexture format")}function Je(R){let b=n.get(R),F=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){let K=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),K){let ee=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,K.removeEventListener("dispose",ee)};K.addEventListener("dispose",ee),b.__depthDisposeCallback=ee}b.__boundDepthTexture=K}if(R.depthTexture&&!b.__autoAllocateDepthBuffer)if(F)for(let K=0;K<6;K++)He(b.__webglFramebuffer[K],R,K);else{let K=R.texture.mipmaps;K&&K.length>0?He(b.__webglFramebuffer[0],R,0):He(b.__webglFramebuffer,R,0)}else if(F){b.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[K]),b.__webglDepthbuffer[K]===void 0)b.__webglDepthbuffer[K]=i.createRenderbuffer(),Xe(b.__webglDepthbuffer[K],R,!1);else{let ee=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=b.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,j)}}else{let K=R.texture.mipmaps;if(K&&K.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Xe(b.__webglDepthbuffer,R,!1);else{let ee=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,j)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function It(R,b,F){let K=n.get(R);b!==void 0&&fe(K.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&Je(R)}function it(R){let b=R.texture,F=n.get(R),K=n.get(b);R.addEventListener("dispose",T);let ee=R.textures,j=R.isWebGLCubeRenderTarget===!0,Ie=ee.length>1;if(Ie||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=b.version,a.memory.textures++),j){F.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(b.mipmaps&&b.mipmaps.length>0){F.__webglFramebuffer[pe]=[];for(let Be=0;Be<b.mipmaps.length;Be++)F.__webglFramebuffer[pe][Be]=i.createFramebuffer()}else F.__webglFramebuffer[pe]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){F.__webglFramebuffer=[];for(let pe=0;pe<b.mipmaps.length;pe++)F.__webglFramebuffer[pe]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(Ie)for(let pe=0,Be=ee.length;pe<Be;pe++){let Ye=n.get(ee[pe]);Ye.__webglTexture===void 0&&(Ye.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&Ve(R)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let pe=0;pe<ee.length;pe++){let Be=ee[pe];F.__webglColorRenderbuffer[pe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[pe]);let Ye=r.convert(Be.format,Be.colorSpace),se=r.convert(Be.type),ce=v(Be.internalFormat,Ye,se,Be.colorSpace,R.isXRRenderTarget===!0),Pe=I(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Pe,ce,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,F.__webglColorRenderbuffer[pe])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),Xe(F.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(j){t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),ye(i.TEXTURE_CUBE_MAP,b);for(let pe=0;pe<6;pe++)if(b.mipmaps&&b.mipmaps.length>0)for(let Be=0;Be<b.mipmaps.length;Be++)fe(F.__webglFramebuffer[pe][Be],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Be);else fe(F.__webglFramebuffer[pe],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);g(b)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ie){for(let pe=0,Be=ee.length;pe<Be;pe++){let Ye=ee[pe],se=n.get(Ye),ce=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ce=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ce,se.__webglTexture),ye(ce,Ye),fe(F.__webglFramebuffer,R,Ye,i.COLOR_ATTACHMENT0+pe,ce,0),g(Ye)&&m(ce)}t.unbindTexture()}else{let pe=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(pe=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(pe,K.__webglTexture),ye(pe,b),b.mipmaps&&b.mipmaps.length>0)for(let Be=0;Be<b.mipmaps.length;Be++)fe(F.__webglFramebuffer[Be],R,b,i.COLOR_ATTACHMENT0,pe,Be);else fe(F.__webglFramebuffer,R,b,i.COLOR_ATTACHMENT0,pe,0);g(b)&&m(pe),t.unbindTexture()}R.depthBuffer&&Je(R)}function te(R){let b=R.textures;for(let F=0,K=b.length;F<K;F++){let ee=b[F];if(g(ee)){let j=_(R),Ie=n.get(ee).__webglTexture;t.bindTexture(j,Ie),m(j),t.unbindTexture()}}}let ae=[],ne=[];function ve(R){if(R.samples>0){if(Ve(R)===!1){let b=R.textures,F=R.width,K=R.height,ee=i.COLOR_BUFFER_BIT,j=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ie=n.get(R),pe=b.length>1;if(pe)for(let Ye=0;Ye<b.length;Ye++)t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ye,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ye,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer);let Be=R.texture.mipmaps;Be&&Be.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Ye=0;Ye<b.length;Ye++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),pe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[Ye]);let se=n.get(b[Ye]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,se,0)}i.blitFramebuffer(0,0,F,K,0,0,F,K,ee,i.NEAREST),l===!0&&(ae.length=0,ne.length=0,ae.push(i.COLOR_ATTACHMENT0+Ye),R.depthBuffer&&R.resolveDepthBuffer===!1&&(ae.push(j),ne.push(j),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ne)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ae))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pe)for(let Ye=0;Ye<b.length;Ye++){t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ye,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[Ye]);let se=n.get(b[Ye]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ye,i.TEXTURE_2D,se,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let b=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function I(R){return Math.min(s.maxSamples,R.samples)}function Ve(R){let b=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ee(R){let b=a.render.frame;u.get(R)!==b&&(u.set(R,b),R.update())}function qe(R,b){let F=R.colorSpace,K=R.format,ee=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||F!==Cn&&F!==ds&&(gt.getTransfer(F)===wt?(K!==ri||ee!==qn)&&Fe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):je("WebGLTextures: Unsupported texture color space:",F)),b}function de(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=N,this.setTexture2D=O,this.setTexture2DArray=G,this.setTexture3D=V,this.setTextureCube=J,this.rebindTextures=It,this.setupRenderTarget=it,this.updateRenderTargetMipmap=te,this.updateMultisampleRenderTarget=ve,this.setupDepthRenderbuffer=Je,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=Ve,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function cb(i,e){function t(n,s=ds){let r,a=gt.getTransfer(s);if(n===qn)return i.UNSIGNED_BYTE;if(n===Ec)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Tc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===lf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===cf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===af)return i.BYTE;if(n===of)return i.SHORT;if(n===fa)return i.UNSIGNED_SHORT;if(n===wc)return i.INT;if(n===Ei)return i.UNSIGNED_INT;if(n===si)return i.FLOAT;if(n===Wi)return i.HALF_FLOAT;if(n===hf)return i.ALPHA;if(n===uf)return i.RGB;if(n===ri)return i.RGBA;if(n===Ui)return i.DEPTH_COMPONENT;if(n===zs)return i.DEPTH_STENCIL;if(n===Ac)return i.RED;if(n===Rc)return i.RED_INTEGER;if(n===mr)return i.RG;if(n===Cc)return i.RG_INTEGER;if(n===Ic)return i.RGBA_INTEGER;if(n===Po||n===Lo||n===Do||n===No)if(a===wt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Po)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Do)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===No)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Po)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Lo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Do)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===No)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Pc||n===Lc||n===Dc||n===Nc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Pc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Lc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Dc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Nc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Uc||n===Fc||n===kc||n===Oc||n===Bc||n===zc||n===Hc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Uc||n===Fc)return a===wt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===kc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Oc)return r.COMPRESSED_R11_EAC;if(n===Bc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===zc)return r.COMPRESSED_RG11_EAC;if(n===Hc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Gc||n===Vc||n===Wc||n===Xc||n===qc||n===Yc||n===Kc||n===jc||n===Zc||n===Jc||n===$c||n===Qc||n===eh||n===th)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Gc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Vc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Wc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Xc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===qc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Yc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Kc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===jc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Zc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Jc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===$c)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Qc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===eh)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===th)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===nh||n===ih||n===sh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===nh)return a===wt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ih)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===sh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===rh||n===ah||n===oh||n===lh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===rh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ah)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===oh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===lh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===da?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}function db(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,xf(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,_,v,y){m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),h(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,_,v):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Pn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Pn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let _=e.get(m),v=_.envMap,y=_.envMapRotation;v&&(g.envMap.value=v,_r.copy(y),_r.x*=-1,_r.y*=-1,_r.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(_r.y*=-1,_r.z*=-1),g.envMapRotation.value.setFromMatrix4(fb.makeRotationFromEuler(_r)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,_,v){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=v*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,_){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Pn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let _=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function pb(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,v){let y=v.program;n.uniformBlockBinding(_,y)}function c(_,v){let y=s[_.id];y===void 0&&(p(_),y=u(_),s[_.id]=y,_.addEventListener("dispose",g));let E=v.program;n.updateUBOMapping(_,E);let S=e.render.frame;r[_.id]!==S&&(f(_),r[_.id]=S)}function u(_){let v=h();_.__bindingPointIndex=v;let y=i.createBuffer(),E=_.__size,S=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,E,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,y),y}function h(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return je("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let v=s[_.id],y=_.uniforms,E=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let S=0,T=y.length;S<T;S++){let M=Array.isArray(y[S])?y[S]:[y[S]];for(let w=0,L=M.length;w<L;w++){let C=M[w];if(d(C,S,w,E)===!0){let N=C.__offset,k=Array.isArray(C.value)?C.value:[C.value],H=0;for(let O=0;O<k.length;O++){let G=k[O],V=x(G);typeof G=="number"||typeof G=="boolean"?(C.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,N+H,C.__data)):G.isMatrix3?(C.__data[0]=G.elements[0],C.__data[1]=G.elements[1],C.__data[2]=G.elements[2],C.__data[3]=0,C.__data[4]=G.elements[3],C.__data[5]=G.elements[4],C.__data[6]=G.elements[5],C.__data[7]=0,C.__data[8]=G.elements[6],C.__data[9]=G.elements[7],C.__data[10]=G.elements[8],C.__data[11]=0):(G.toArray(C.__data,H),H+=V.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(_,v,y,E){let S=_.value,T=v+"_"+y;if(E[T]===void 0)return typeof S=="number"||typeof S=="boolean"?E[T]=S:E[T]=S.clone(),!0;{let M=E[T];if(typeof S=="number"||typeof S=="boolean"){if(M!==S)return E[T]=S,!0}else if(M.equals(S)===!1)return M.copy(S),!0}return!1}function p(_){let v=_.uniforms,y=0,E=16;for(let T=0,M=v.length;T<M;T++){let w=Array.isArray(v[T])?v[T]:[v[T]];for(let L=0,C=w.length;L<C;L++){let N=w[L],k=Array.isArray(N.value)?N.value:[N.value];for(let H=0,O=k.length;H<O;H++){let G=k[H],V=x(G),J=y%E,Q=J%V.boundary,re=J+Q;y+=Q,re!==0&&E-re<V.storage&&(y+=E-re),N.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=y,y+=V.storage}}}let S=y%E;return S>0&&(y+=E-S),_.__size=y,_.__cache={},this}function x(_){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=48,v.storage=48):_.isMatrix4?(v.boundary=64,v.storage=64):_.isTexture?Fe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Fe("WebGLRenderer: Unsupported uniform value type.",_),v}function g(_){let v=_.target;v.removeEventListener("dispose",g);let y=a.indexOf(v.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function m(){for(let _ in s)i.deleteBuffer(s[_]);a=[],s={},r={}}return{bind:l,update:c,dispose:m}}function gb(){return Xi===null&&(Xi=new na(mb,16,16,mr,Wi),Xi.name="DFG_LUT",Xi.minFilter=sn,Xi.magFilter=sn,Xi.wrapS=hi,Xi.wrapT=hi,Xi.generateMipmaps=!1,Xi.needsUpdate=!0),Xi}var D_,N_,U_,F_,k_,O_,B_,z_,H_,G_,V_,W_,X_,q_,Y_,K_,j_,Z_,J_,$_,Q_,ey,ty,ny,iy,sy,ry,ay,oy,ly,cy,hy,uy,fy,dy,py,my,gy,xy,_y,yy,vy,My,by,Sy,wy,Ey,Ty,Ay,Ry,Cy,Iy,Py,Ly,Dy,Ny,Uy,Fy,ky,Oy,By,zy,Hy,Gy,Vy,Wy,Xy,qy,Yy,Ky,jy,Zy,Jy,$y,Qy,e1,t1,n1,i1,s1,r1,a1,o1,l1,c1,h1,u1,f1,d1,p1,m1,g1,x1,_1,y1,v1,M1,b1,S1,w1,E1,T1,A1,R1,C1,I1,P1,L1,D1,N1,U1,F1,k1,O1,B1,z1,H1,G1,V1,W1,X1,q1,Y1,K1,j1,Z1,J1,$1,Q1,ev,tv,nv,iv,sv,rv,av,ov,lv,cv,hv,uv,ct,be,qi,fh,xr,fv,Hs,km,yr,_v,Fo,Om,bf,Sf,wf,Ef,yv,xa,ph,Iv,a0,Rf,o0,l0,c0,Gm,Vm,Wm,Xm,qm,Cf,If,Pf,Tf,ga,yM,vM,jm,wM,dh,IM,PM,DM,UM,kM,BM,HM,XM,Df,Nf,$M,nb,ib,sb,rb,s0,ko,Af,hb,ub,Uf,Ff,_r,fb,mb,Xi,mh,Yn=Mn(()=>{Mf();Mf();D_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,N_=`#ifdef USE_ALPHAHASH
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
#endif`,U_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,F_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,k_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,O_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,B_=`#ifdef USE_AOMAP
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
#endif`,z_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,H_=`#ifdef USE_BATCHING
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
#endif`,G_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,V_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,W_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,X_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,q_=`#ifdef USE_IRIDESCENCE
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
#endif`,Y_=`#ifdef USE_BUMPMAP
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
#endif`,K_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,j_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Z_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,J_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Q_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ey=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ty=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ny=`#define PI 3.141592653589793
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
} // validated`,iy=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,sy=`vec3 transformedNormal = objectNormal;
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
#endif`,ry=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ay=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,oy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ly=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cy="gl_FragColor = linearToOutputTexel( gl_FragColor );",hy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,uy=`#ifdef USE_ENVMAP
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
#endif`,fy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,dy=`#ifdef USE_ENVMAP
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
#endif`,py=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,my=`#ifdef USE_ENVMAP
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
#endif`,gy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_y=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vy=`#ifdef USE_GRADIENTMAP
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
}`,My=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,by=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wy=`uniform bool receiveShadow;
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
#endif`,Ey=`#ifdef USE_ENVMAP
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
#endif`,Ty=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ay=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ry=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Iy=`PhysicalMaterial material;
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
#endif`,Py=`uniform sampler2D dfgLUT;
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
}`,Ly=`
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
#endif`,Dy=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ny=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Uy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Fy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ky=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Oy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,By=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Gy=`#if defined( USE_POINTS_UV )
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
#endif`,Vy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Yy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ky=`#ifdef USE_MORPHTARGETS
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
#endif`,jy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Jy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$y=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,e1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,t1=`#ifdef USE_NORMALMAP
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
#endif`,n1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,i1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,s1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,r1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,a1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,o1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,l1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,c1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,h1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,u1=`#ifdef DITHERING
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
#endif`,d1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,p1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,m1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,g1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,x1=`float getShadowMask() {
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
}`,_1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,y1=`#ifdef USE_SKINNING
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
#endif`,v1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,M1=`#ifdef USE_SKINNING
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
#endif`,b1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,S1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,w1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,E1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,T1=`#ifdef USE_TRANSMISSION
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
#endif`,A1=`#ifdef USE_TRANSMISSION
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
#endif`,R1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,L1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,D1=`uniform sampler2D t2D;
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
}`,N1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,U1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,F1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,k1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O1=`#include <common>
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
}`,B1=`#if DEPTH_PACKING == 3200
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
}`,z1=`#define DISTANCE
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
}`,H1=`#define DISTANCE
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
}`,G1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,V1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W1=`uniform float scale;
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
}`,X1=`uniform vec3 diffuse;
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
}`,q1=`#include <common>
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
}`,Y1=`uniform vec3 diffuse;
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
}`,K1=`#define LAMBERT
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
}`,j1=`#define LAMBERT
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
}`,Z1=`#define MATCAP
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
}`,J1=`#define MATCAP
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
}`,$1=`#define NORMAL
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
}`,Q1=`#define NORMAL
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
}`,ev=`#define PHONG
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
}`,tv=`#define PHONG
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
}`,nv=`#define STANDARD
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
}`,iv=`#define STANDARD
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
}`,sv=`#define TOON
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
}`,rv=`#define TOON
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
}`,av=`uniform float size;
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
}`,ov=`uniform vec3 diffuse;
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
}`,lv=`#include <common>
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
}`,cv=`uniform vec3 color;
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
}`,hv=`uniform float rotation;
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
}`,uv=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:D_,alphahash_pars_fragment:N_,alphamap_fragment:U_,alphamap_pars_fragment:F_,alphatest_fragment:k_,alphatest_pars_fragment:O_,aomap_fragment:B_,aomap_pars_fragment:z_,batching_pars_vertex:H_,batching_vertex:G_,begin_vertex:V_,beginnormal_vertex:W_,bsdfs:X_,iridescence_fragment:q_,bumpmap_pars_fragment:Y_,clipping_planes_fragment:K_,clipping_planes_pars_fragment:j_,clipping_planes_pars_vertex:Z_,clipping_planes_vertex:J_,color_fragment:$_,color_pars_fragment:Q_,color_pars_vertex:ey,color_vertex:ty,common:ny,cube_uv_reflection_fragment:iy,defaultnormal_vertex:sy,displacementmap_pars_vertex:ry,displacementmap_vertex:ay,emissivemap_fragment:oy,emissivemap_pars_fragment:ly,colorspace_fragment:cy,colorspace_pars_fragment:hy,envmap_fragment:uy,envmap_common_pars_fragment:fy,envmap_pars_fragment:dy,envmap_pars_vertex:py,envmap_physical_pars_fragment:Ey,envmap_vertex:my,fog_vertex:gy,fog_pars_vertex:xy,fog_fragment:_y,fog_pars_fragment:yy,gradientmap_pars_fragment:vy,lightmap_pars_fragment:My,lights_lambert_fragment:by,lights_lambert_pars_fragment:Sy,lights_pars_begin:wy,lights_toon_fragment:Ty,lights_toon_pars_fragment:Ay,lights_phong_fragment:Ry,lights_phong_pars_fragment:Cy,lights_physical_fragment:Iy,lights_physical_pars_fragment:Py,lights_fragment_begin:Ly,lights_fragment_maps:Dy,lights_fragment_end:Ny,logdepthbuf_fragment:Uy,logdepthbuf_pars_fragment:Fy,logdepthbuf_pars_vertex:ky,logdepthbuf_vertex:Oy,map_fragment:By,map_pars_fragment:zy,map_particle_fragment:Hy,map_particle_pars_fragment:Gy,metalnessmap_fragment:Vy,metalnessmap_pars_fragment:Wy,morphinstance_vertex:Xy,morphcolor_vertex:qy,morphnormal_vertex:Yy,morphtarget_pars_vertex:Ky,morphtarget_vertex:jy,normal_fragment_begin:Zy,normal_fragment_maps:Jy,normal_pars_fragment:$y,normal_pars_vertex:Qy,normal_vertex:e1,normalmap_pars_fragment:t1,clearcoat_normal_fragment_begin:n1,clearcoat_normal_fragment_maps:i1,clearcoat_pars_fragment:s1,iridescence_pars_fragment:r1,opaque_fragment:a1,packing:o1,premultiplied_alpha_fragment:l1,project_vertex:c1,dithering_fragment:h1,dithering_pars_fragment:u1,roughnessmap_fragment:f1,roughnessmap_pars_fragment:d1,shadowmap_pars_fragment:p1,shadowmap_pars_vertex:m1,shadowmap_vertex:g1,shadowmask_pars_fragment:x1,skinbase_vertex:_1,skinning_pars_vertex:y1,skinning_vertex:v1,skinnormal_vertex:M1,specularmap_fragment:b1,specularmap_pars_fragment:S1,tonemapping_fragment:w1,tonemapping_pars_fragment:E1,transmission_fragment:T1,transmission_pars_fragment:A1,uv_pars_fragment:R1,uv_pars_vertex:C1,uv_vertex:I1,worldpos_vertex:P1,background_vert:L1,background_frag:D1,backgroundCube_vert:N1,backgroundCube_frag:U1,cube_vert:F1,cube_frag:k1,depth_vert:O1,depth_frag:B1,distance_vert:z1,distance_frag:H1,equirect_vert:G1,equirect_frag:V1,linedashed_vert:W1,linedashed_frag:X1,meshbasic_vert:q1,meshbasic_frag:Y1,meshlambert_vert:K1,meshlambert_frag:j1,meshmatcap_vert:Z1,meshmatcap_frag:J1,meshnormal_vert:$1,meshnormal_frag:Q1,meshphong_vert:ev,meshphong_frag:tv,meshphysical_vert:nv,meshphysical_frag:iv,meshtoon_vert:sv,meshtoon_frag:rv,points_vert:av,points_frag:ov,shadow_vert:lv,shadow_frag:cv,sprite_vert:hv,sprite_frag:uv},be={common:{diffuse:{value:new Ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new Ae(16777215)},opacity:{value:1},center:{value:new ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},qi={basic:{uniforms:kn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:kn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Ae(0)},envMapIntensity:{value:1}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:kn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Ae(0)},specular:{value:new Ae(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:kn([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new Ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:kn([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new Ae(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:kn([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:kn([be.points,be.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:kn([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:kn([be.common,be.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:kn([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:kn([be.sprite,be.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distance:{uniforms:kn([be.common,be.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distance_vert,fragmentShader:ct.distance_frag},shadow:{uniforms:kn([be.lights,be.fog,{color:{value:new Ae(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};qi.physical={uniforms:kn([qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new Ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new Ae(0)},specularColor:{value:new Ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};fh={r:0,b:0,g:0},xr=new fi,fv=new Qe;Hs=4,km=[.125,.215,.35,.446,.526,.582],yr=20,_v=256,Fo=new Os,Om=new Ae,bf=null,Sf=0,wf=0,Ef=!1,yv=new P,xa=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=yv}=r;bf=this._renderer.getRenderTarget(),Sf=this._renderer.getActiveCubeFace(),wf=this._renderer.getActiveMipmapLevel(),Ef=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(bf,Sf,wf),this._renderer.xr.enabled=Ef,e.scissorTest=!1,ma(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Bs||e.mapping===dr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),bf=this._renderer.getRenderTarget(),Sf=this._renderer.getActiveCubeFace(),wf=this._renderer.getActiveMipmapLevel(),Ef=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:sn,minFilter:sn,generateMipmaps:!1,type:Wi,format:ri,colorSpace:Cn,depthBuffer:!1},s=Bm(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Bm(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=vv(r)),this._blurMaterial=bv(r,e,t),this._ggxMaterial=Mv(r,e,t)}return s}_compileMaterial(e){let t=new me(new Et,e);this._renderer.compile(t,Fo)}_sceneToCubeUV(e,t,n,s,r){let l=new $t(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(Om),h.toneMapping=Si,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new me(new xt,new jt({name:"PMREM.Background",side:Pn,depthWrite:!1,depthTest:!1})));let x=this._backgroundBox,g=x.material,m=!1,_=e.background;_?_.isColor&&(g.color.copy(_),e.background=null,m=!0):(g.color.copy(Om),m=!0);for(let v=0;v<6;v++){let y=v%3;y===0?(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[v],r.y,r.z)):y===1?(l.up.set(0,0,c[v]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[v],r.z)):(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[v]));let E=this._cubeSize;ma(s,y*E,v>2?E:0,E,E),h.setRenderTarget(s),m&&h.render(x,l),h.render(e,l)}h.toneMapping=d,h.autoClear=f,e.background=_}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Bs||e.mapping===dr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=zm());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;ma(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Fo)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let l=a.uniforms,c=n/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),h=Math.sqrt(c*c-u*u),f=0+c*1.25,d=h*f,{_lodMax:p}=this,x=this._sizeLods[n],g=3*x*(n>p-Hs?n-p+Hs:0),m=4*(this._cubeSize-x);l.envMap.value=e.texture,l.roughness.value=d,l.mipInt.value=p-t,ma(r,g,m,3*x,2*x),s.setRenderTarget(r),s.render(o,Fo),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=p-n,ma(e,g,m,3*x,2*x),s.setRenderTarget(e),s.render(o,Fo)}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&je("blur direction must be either latitudinal or longitudinal!");let u=3,h=this._lodMeshes[s];h.material=c;let f=c.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*yr-1),x=r/p,g=isFinite(r)?1+Math.floor(u*x):yr;g>yr&&Fe(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${yr}`);let m=[],_=0;for(let T=0;T<yr;++T){let M=T/x,w=Math.exp(-M*M/2);m.push(w),T===0?_+=w:T<g&&(_+=2*w)}for(let T=0;T<m.length;T++)m[T]=m[T]/_;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=m,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:v}=this;f.dTheta.value=p,f.mipInt.value=v-n;let y=this._sizeLods[s],E=3*y*(s>v-Hs?s-v+Hs:0),S=4*(this._cubeSize-y);ma(t,E,S,3*y,2*y),l.setRenderTarget(t),l.render(h,Fo)}};ph=class extends ei{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ao(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new xt(5,5,5),r=new ni({name:"CubemapFromEquirect",uniforms:gr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Pn,blending:Vi});r.uniforms.tEquirect.value=t;let a=new me(s,r),o=t.minFilter;return t.minFilter===wi&&(t.minFilter=sn),new xc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}};Iv={[$u]:"LINEAR_TONE_MAPPING",[Qu]:"REINHARD_TONE_MAPPING",[ef]:"CINEON_TONE_MAPPING",[Co]:"ACES_FILMIC_TONE_MAPPING",[nf]:"AGX_TONE_MAPPING",[sf]:"NEUTRAL_TONE_MAPPING",[tf]:"CUSTOM_TONE_MAPPING"};a0=new fn,Rf=new Us(1,1),o0=new Ja,l0=new $l,c0=new ao,Gm=[],Vm=[],Wm=new Float32Array(16),Xm=new Float32Array(9),qm=new Float32Array(4);Cf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Jv(t.type)}},If=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=xM(t.type)}},Pf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Tf=/(\w+)(\])?(\[|\.)?/g;ga=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);_M(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};yM=37297,vM=0;jm=new rt;wM={[$u]:"Linear",[Qu]:"Reinhard",[ef]:"Cineon",[Co]:"ACESFilmic",[nf]:"AgX",[sf]:"Neutral",[tf]:"Custom"};dh=new P;IM=/^[ \t]*#include +<([\w\d./]+)>/gm;PM=new Map;DM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;UM={[Ro]:"SHADOWMAP_TYPE_PCF",[ha]:"SHADOWMAP_TYPE_VSM"};kM={[Bs]:"ENVMAP_TYPE_CUBE",[dr]:"ENVMAP_TYPE_CUBE",[Io]:"ENVMAP_TYPE_CUBE_UV"};BM={[dr]:"ENVMAP_MODE_REFRACTION"};HM={[vc]:"ENVMAP_BLENDING_MULTIPLY",[dm]:"ENVMAP_BLENDING_MIX",[pm]:"ENVMAP_BLENDING_ADD"};XM=0,Df=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Nf(e),t.set(e,n)),n}},Nf=class{constructor(e){this.id=XM++,this.code=e,this.usedTimes=0}};$M=0;nb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ib=`uniform sampler2D shadow_pass;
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
}`,sb=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],rb=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],s0=new Qe,ko=new P,Af=new P;hb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ub=`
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

}`,Uf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new oo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ni({vertexShader:hb,fragmentShader:ub,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new me(new Xt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ff=class extends rs{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,p=null,x=typeof XRWebGLBinding<"u",g=new Uf,m={},_=t.getContextAttributes(),v=null,y=null,E=[],S=[],T=new ie,M=null,w=new $t;w.viewport=new Ht;let L=new $t;L.viewport=new Ht;let C=[w,L],N=new _c,k=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ue=E[$];return ue===void 0&&(ue=new $r,E[$]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function($){let ue=E[$];return ue===void 0&&(ue=new $r,E[$]=ue),ue.getGripSpace()},this.getHand=function($){let ue=E[$];return ue===void 0&&(ue=new $r,E[$]=ue),ue.getHandSpace()};function O($){let ue=S.indexOf($.inputSource);if(ue===-1)return;let fe=E[ue];fe!==void 0&&(fe.update($.inputSource,$.frame,c||a),fe.dispatchEvent({type:$.type,data:$.inputSource}))}function G(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",V);for(let $=0;$<E.length;$++){let ue=S[$];ue!==null&&(S[$]=null,E[$].disconnect(ue))}k=null,H=null,g.reset();for(let $ in m)delete m[$];e.setRenderTarget(v),d=null,f=null,h=null,s=null,y=null,Ct.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&Fe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&Fe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",G),s.addEventListener("inputsourceschange",V),_.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(T),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let fe=null,Xe=null,He=null;_.depth&&(He=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=_.stencil?zs:Ui,Xe=_.stencil?da:Ei);let Je={colorFormat:t.RGBA8,depthFormat:He,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Je),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new ei(f.textureWidth,f.textureHeight,{format:ri,type:qn,depthTexture:new Us(f.textureWidth,f.textureHeight,Xe,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let fe={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,fe),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new ei(d.framebufferWidth,d.framebufferHeight,{format:ri,type:qn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ct.setContext(s),Ct.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function V($){for(let ue=0;ue<$.removed.length;ue++){let fe=$.removed[ue],Xe=S.indexOf(fe);Xe>=0&&(S[Xe]=null,E[Xe].disconnect(fe))}for(let ue=0;ue<$.added.length;ue++){let fe=$.added[ue],Xe=S.indexOf(fe);if(Xe===-1){for(let Je=0;Je<E.length;Je++)if(Je>=S.length){S.push(fe),Xe=Je;break}else if(S[Je]===null){S[Je]=fe,Xe=Je;break}if(Xe===-1)break}let He=E[Xe];He&&He.connect(fe)}}let J=new P,Q=new P;function re($,ue,fe){J.setFromMatrixPosition(ue.matrixWorld),Q.setFromMatrixPosition(fe.matrixWorld);let Xe=J.distanceTo(Q),He=ue.projectionMatrix.elements,Je=fe.projectionMatrix.elements,It=He[14]/(He[10]-1),it=He[14]/(He[10]+1),te=(He[9]+1)/He[5],ae=(He[9]-1)/He[5],ne=(He[8]-1)/He[0],ve=(Je[8]+1)/Je[0],I=It*ne,Ve=It*ve,Ee=Xe/(-ne+ve),qe=Ee*-ne;if(ue.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(qe),$.translateZ(Ee),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),He[10]===-1)$.projectionMatrix.copy(ue.projectionMatrix),$.projectionMatrixInverse.copy(ue.projectionMatrixInverse);else{let de=It+Ee,R=it+Ee,b=I-qe,F=Ve+(Xe-qe),K=te*it/R*de,ee=ae*it/R*de;$.projectionMatrix.makePerspective(b,F,K,ee,de,R),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function xe($,ue){ue===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ue.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let ue=$.near,fe=$.far;g.texture!==null&&(g.depthNear>0&&(ue=g.depthNear),g.depthFar>0&&(fe=g.depthFar)),N.near=L.near=w.near=ue,N.far=L.far=w.far=fe,(k!==N.near||H!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),k=N.near,H=N.far),N.layers.mask=$.layers.mask|6,w.layers.mask=N.layers.mask&-5,L.layers.mask=N.layers.mask&-3;let Xe=$.parent,He=N.cameras;xe(N,Xe);for(let Je=0;Je<He.length;Je++)xe(He[Je],Xe);He.length===2?re(N,w,L):N.projectionMatrix.copy(w.projectionMatrix),ye($,N,Xe)};function ye($,ue,fe){fe===null?$.matrix.copy(ue.matrixWorld):($.matrix.copy(fe.matrixWorld),$.matrix.invert(),$.matrix.multiply(ue.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ue.projectionMatrix),$.projectionMatrixInverse.copy(ue.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=ar*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function($){l=$,f!==null&&(f.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function($){return m[$]};let Ke=null;function vt($,ue){if(u=ue.getViewerPose(c||a),p=ue,u!==null){let fe=u.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let Xe=!1;fe.length!==N.cameras.length&&(N.cameras.length=0,Xe=!0);for(let it=0;it<fe.length;it++){let te=fe[it],ae=null;if(d!==null)ae=d.getViewport(te);else{let ve=h.getViewSubImage(f,te);ae=ve.viewport,it===0&&(e.setRenderTargetTextures(y,ve.colorTexture,ve.depthStencilTexture),e.setRenderTarget(y))}let ne=C[it];ne===void 0&&(ne=new $t,ne.layers.enable(it),ne.viewport=new Ht,C[it]=ne),ne.matrix.fromArray(te.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(te.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(ae.x,ae.y,ae.width,ae.height),it===0&&(N.matrix.copy(ne.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Xe===!0&&N.cameras.push(ne)}let He=s.enabledFeatures;if(He&&He.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let it=h.getDepthInformation(fe[0]);it&&it.isValid&&it.texture&&g.init(it,s.renderState)}if(He&&He.includes("camera-access")&&x){e.state.unbindTexture(),h=n.getBinding();for(let it=0;it<fe.length;it++){let te=fe[it].camera;if(te){let ae=m[te];ae||(ae=new oo,m[te]=ae);let ne=h.getCameraImage(te);ae.sourceTexture=ne}}}}for(let fe=0;fe<E.length;fe++){let Xe=S[fe],He=E[fe];Xe!==null&&He!==void 0&&He.update(Xe,ue,c||a)}Ke&&Ke($,ue),ue.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ue}),p=null}let Ct=new r0;Ct.setAnimationLoop(vt),this.setAnimationLoop=function($){Ke=$},this.dispose=function(){}}},_r=new fi,fb=new Qe;mb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Xi=null;mh=class{constructor(e={}){let{canvas:t=Em(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=qn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=d,g=new Set([Ic,Cc,Rc]),m=new Set([qn,Ei,fa,da,Ec,Tc]),_=new Uint32Array(4),v=new Int32Array(4),y=null,E=null,S=[],T=[],M=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,L=!1;this._outputColorSpace=dt;let C=0,N=0,k=null,H=-1,O=null,G=new Ht,V=new Ht,J=null,Q=new Ae(0),re=0,xe=t.width,ye=t.height,Ke=1,vt=null,Ct=null,$=new Ht(0,0,xe,ye),ue=new Ht(0,0,xe,ye),fe=!1,Xe=new ia,He=!1,Je=!1,It=new Qe,it=new P,te=new Ht,ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ne=!1;function ve(){return k===null?Ke:1}let I=n;function Ve(A,B){return t.getContext(A,B)}try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"183"}`),t.addEventListener("webglcontextlost",Le,!1),t.addEventListener("webglcontextrestored",tt,!1),t.addEventListener("webglcontextcreationerror",zt,!1),I===null){let B="webgl2";if(I=Ve(B,A),I===null)throw Ve(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw je("WebGLRenderer: "+A.message),A}let Ee,qe,de,R,b,F,K,ee,j,Ie,pe,Be,Ye,se,ce,Pe,De,Te,ut,U,_e,he,Ce;function le(){Ee=new wv(I),Ee.init(),_e=new cb(I,Ee),qe=new gv(I,Ee,e,_e),de=new ob(I,Ee),qe.reversedDepthBuffer&&f&&de.buffers.depth.setReversed(!0),R=new Av(I),b=new YM,F=new lb(I,Ee,de,b,qe,_e,R),K=new Sv(w),ee=new L_(I),he=new pv(I,ee),j=new Ev(I,ee,R,he),Ie=new Cv(I,j,ee,he,R),Te=new Rv(I,qe,F),ce=new xv(b),pe=new qM(w,K,Ee,qe,he,ce),Be=new db(w,b),Ye=new jM,se=new tb(Ee),De=new dv(w,K,de,Ie,p,l),Pe=new ab(w,Ie,qe),Ce=new pb(I,R,qe,de),ut=new mv(I,Ee,R),U=new Tv(I,Ee,R),R.programs=pe.programs,w.capabilities=qe,w.extensions=Ee,w.properties=b,w.renderLists=Ye,w.shadowMap=Pe,w.state=de,w.info=R}le(),x!==qn&&(M=new Pv(x,t.width,t.height,s,r));let Z=new Ff(w,I);this.xr=Z,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let A=Ee.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Ee.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Ke},this.setPixelRatio=function(A){A!==void 0&&(Ke=A,this.setSize(xe,ye,!1))},this.getSize=function(A){return A.set(xe,ye)},this.setSize=function(A,B,Y=!0){if(Z.isPresenting){Fe("WebGLRenderer: Can't change size while VR device is presenting.");return}xe=A,ye=B,t.width=Math.floor(A*Ke),t.height=Math.floor(B*Ke),Y===!0&&(t.style.width=A+"px",t.style.height=B+"px"),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,A,B)},this.getDrawingBufferSize=function(A){return A.set(xe*Ke,ye*Ke).floor()},this.setDrawingBufferSize=function(A,B,Y){xe=A,ye=B,Ke=Y,t.width=Math.floor(A*Y),t.height=Math.floor(B*Y),this.setViewport(0,0,A,B)},this.setEffects=function(A){if(x===qn){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let B=0;B<A.length;B++)if(A[B].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}M.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(G)},this.getViewport=function(A){return A.copy($)},this.setViewport=function(A,B,Y,X){A.isVector4?$.set(A.x,A.y,A.z,A.w):$.set(A,B,Y,X),de.viewport(G.copy($).multiplyScalar(Ke).round())},this.getScissor=function(A){return A.copy(ue)},this.setScissor=function(A,B,Y,X){A.isVector4?ue.set(A.x,A.y,A.z,A.w):ue.set(A,B,Y,X),de.scissor(V.copy(ue).multiplyScalar(Ke).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(A){de.setScissorTest(fe=A)},this.setOpaqueSort=function(A){vt=A},this.setTransparentSort=function(A){Ct=A},this.getClearColor=function(A){return A.copy(De.getClearColor())},this.setClearColor=function(){De.setClearColor(...arguments)},this.getClearAlpha=function(){return De.getClearAlpha()},this.setClearAlpha=function(){De.setClearAlpha(...arguments)},this.clear=function(A=!0,B=!0,Y=!0){let X=0;if(A){let W=!1;if(k!==null){let Se=k.texture.format;W=g.has(Se)}if(W){let Se=k.texture.type,Re=m.has(Se),we=De.getClearColor(),Ne=De.getClearAlpha(),ke=we.r,st=we.g,ft=we.b;Re?(_[0]=ke,_[1]=st,_[2]=ft,_[3]=Ne,I.clearBufferuiv(I.COLOR,0,_)):(v[0]=ke,v[1]=st,v[2]=ft,v[3]=Ne,I.clearBufferiv(I.COLOR,0,v))}else X|=I.COLOR_BUFFER_BIT}B&&(X|=I.DEPTH_BUFFER_BIT),Y&&(X|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&I.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Le,!1),t.removeEventListener("webglcontextrestored",tt,!1),t.removeEventListener("webglcontextcreationerror",zt,!1),De.dispose(),Ye.dispose(),se.dispose(),b.dispose(),K.dispose(),Ie.dispose(),he.dispose(),Ce.dispose(),pe.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",Qd),Z.removeEventListener("sessionend",ep),Ks.stop()};function Le(A){A.preventDefault(),ja("WebGLRenderer: Context Lost."),L=!0}function tt(){ja("WebGLRenderer: Context Restored."),L=!1;let A=R.autoReset,B=Pe.enabled,Y=Pe.autoUpdate,X=Pe.needsUpdate,W=Pe.type;le(),R.autoReset=A,Pe.enabled=B,Pe.autoUpdate=Y,Pe.needsUpdate=X,Pe.type=W}function zt(A){je("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function At(A){let B=A.target;B.removeEventListener("dispose",At),Zi(B)}function Zi(A){Ji(A),b.remove(A)}function Ji(A){let B=b.get(A).programs;B!==void 0&&(B.forEach(function(Y){pe.releaseProgram(Y)}),A.isShaderMaterial&&pe.releaseShaderCache(A))}this.renderBufferDirect=function(A,B,Y,X,W,Se){B===null&&(B=ae);let Re=W.isMesh&&W.matrixWorld.determinant()<0,we=Zg(A,B,Y,X,W);de.setMaterial(X,Re);let Ne=Y.index,ke=1;if(X.wireframe===!0){if(Ne=j.getWireframeAttribute(Y),Ne===void 0)return;ke=2}let st=Y.drawRange,ft=Y.attributes.position,ze=st.start*ke,Pt=(st.start+st.count)*ke;Se!==null&&(ze=Math.max(ze,Se.start*ke),Pt=Math.min(Pt,(Se.start+Se.count)*ke)),Ne!==null?(ze=Math.max(ze,0),Pt=Math.min(Pt,Ne.count)):ft!=null&&(ze=Math.max(ze,0),Pt=Math.min(Pt,ft.count));let tn=Pt-ze;if(tn<0||tn===1/0)return;he.setup(W,X,we,Y,Ne);let Jt,Lt=ut;if(Ne!==null&&(Jt=ee.get(Ne),Lt=U,Lt.setIndex(Jt)),W.isMesh)X.wireframe===!0?(de.setLineWidth(X.wireframeLinewidth*ve()),Lt.setMode(I.LINES)):Lt.setMode(I.TRIANGLES);else if(W.isLine){let Dn=X.linewidth;Dn===void 0&&(Dn=1),de.setLineWidth(Dn*ve()),W.isLineSegments?Lt.setMode(I.LINES):W.isLineLoop?Lt.setMode(I.LINE_LOOP):Lt.setMode(I.LINE_STRIP)}else W.isPoints?Lt.setMode(I.POINTS):W.isSprite&&Lt.setMode(I.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)Za("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Lt.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(Ee.get("WEBGL_multi_draw"))Lt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Dn=W._multiDrawStarts,Ue=W._multiDrawCounts,Zn=W._multiDrawCount,Mt=Ne?ee.get(Ne).bytesPerElement:1,gi=b.get(X).currentProgram.getUniforms();for(let Pi=0;Pi<Zn;Pi++)gi.setValue(I,"_gl_DrawID",Pi),Lt.render(Dn[Pi]/Mt,Ue[Pi])}else if(W.isInstancedMesh)Lt.renderInstances(ze,tn,W.count);else if(Y.isInstancedBufferGeometry){let Dn=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ue=Math.min(Y.instanceCount,Dn);Lt.renderInstances(ze,tn,Ue)}else Lt.render(ze,tn)};function $d(A,B,Y){A.transparent===!0&&A.side===ln&&A.forceSinglePass===!1?(A.side=Pn,A.needsUpdate=!0,cl(A,B,Y),A.side=bi,A.needsUpdate=!0,cl(A,B,Y),A.side=ln):cl(A,B,Y)}this.compile=function(A,B,Y=null){Y===null&&(Y=A),E=se.get(Y),E.init(B),T.push(E),Y.traverseVisible(function(W){W.isLight&&W.layers.test(B.layers)&&(E.pushLight(W),W.castShadow&&E.pushShadow(W))}),A!==Y&&A.traverseVisible(function(W){W.isLight&&W.layers.test(B.layers)&&(E.pushLight(W),W.castShadow&&E.pushShadow(W))}),E.setupLights();let X=new Set;return A.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let Se=W.material;if(Se)if(Array.isArray(Se))for(let Re=0;Re<Se.length;Re++){let we=Se[Re];$d(we,Y,W),X.add(we)}else $d(Se,Y,W),X.add(Se)}),E=T.pop(),X},this.compileAsync=function(A,B,Y=null){let X=this.compile(A,B,Y);return new Promise(W=>{function Se(){if(X.forEach(function(Re){b.get(Re).currentProgram.isReady()&&X.delete(Re)}),X.size===0){W(A);return}setTimeout(Se,10)}Ee.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let nu=null;function jg(A){nu&&nu(A)}function Qd(){Ks.stop()}function ep(){Ks.start()}let Ks=new r0;Ks.setAnimationLoop(jg),typeof self<"u"&&Ks.setContext(self),this.setAnimationLoop=function(A){nu=A,Z.setAnimationLoop(A),A===null?Ks.stop():Ks.start()},Z.addEventListener("sessionstart",Qd),Z.addEventListener("sessionend",ep),this.render=function(A,B){if(B!==void 0&&B.isCamera!==!0){je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;let Y=Z.enabled===!0&&Z.isPresenting===!0,X=M!==null&&(k===null||Y)&&M.begin(w,k);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(B),B=Z.getCamera()),A.isScene===!0&&A.onBeforeRender(w,A,B,k),E=se.get(A,T.length),E.init(B),T.push(E),It.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),Xe.setFromProjectionMatrix(It,Mi,B.reversedDepth),Je=this.localClippingEnabled,He=ce.init(this.clippingPlanes,Je),y=Ye.get(A,S.length),y.init(),S.push(y),Z.enabled===!0&&Z.isPresenting===!0){let Re=w.xr.getDepthSensingMesh();Re!==null&&iu(Re,B,-1/0,w.sortObjects)}iu(A,B,0,w.sortObjects),y.finish(),w.sortObjects===!0&&y.sort(vt,Ct),ne=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,ne&&De.addToRenderList(y,A),this.info.render.frame++,He===!0&&ce.beginShadows();let W=E.state.shadowsArray;if(Pe.render(W,A,B),He===!0&&ce.endShadows(),this.info.autoReset===!0&&this.info.reset(),(X&&M.hasRenderPass())===!1){let Re=y.opaque,we=y.transmissive;if(E.setupLights(),B.isArrayCamera){let Ne=B.cameras;if(we.length>0)for(let ke=0,st=Ne.length;ke<st;ke++){let ft=Ne[ke];np(Re,we,A,ft)}ne&&De.render(A);for(let ke=0,st=Ne.length;ke<st;ke++){let ft=Ne[ke];tp(y,A,ft,ft.viewport)}}else we.length>0&&np(Re,we,A,B),ne&&De.render(A),tp(y,A,B)}k!==null&&N===0&&(F.updateMultisampleRenderTarget(k),F.updateRenderTargetMipmap(k)),X&&M.end(w),A.isScene===!0&&A.onAfterRender(w,A,B),he.resetDefaultState(),H=-1,O=null,T.pop(),T.length>0?(E=T[T.length-1],He===!0&&ce.setGlobalState(w.clippingPlanes,E.state.camera)):E=null,S.pop(),S.length>0?y=S[S.length-1]:y=null};function iu(A,B,Y,X){if(A.visible===!1)return;if(A.layers.test(B.layers)){if(A.isGroup)Y=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(B);else if(A.isLight)E.pushLight(A),A.castShadow&&E.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||Xe.intersectsSprite(A)){X&&te.setFromMatrixPosition(A.matrixWorld).applyMatrix4(It);let Re=Ie.update(A),we=A.material;we.visible&&y.push(A,Re,we,Y,te.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||Xe.intersectsObject(A))){let Re=Ie.update(A),we=A.material;if(X&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),te.copy(A.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),te.copy(Re.boundingSphere.center)),te.applyMatrix4(A.matrixWorld).applyMatrix4(It)),Array.isArray(we)){let Ne=Re.groups;for(let ke=0,st=Ne.length;ke<st;ke++){let ft=Ne[ke],ze=we[ft.materialIndex];ze&&ze.visible&&y.push(A,Re,ze,Y,te.z,ft)}}else we.visible&&y.push(A,Re,we,Y,te.z,null)}}let Se=A.children;for(let Re=0,we=Se.length;Re<we;Re++)iu(Se[Re],B,Y,X)}function tp(A,B,Y,X){let{opaque:W,transmissive:Se,transparent:Re}=A;E.setupLightsView(Y),He===!0&&ce.setGlobalState(w.clippingPlanes,Y),X&&de.viewport(G.copy(X)),W.length>0&&ll(W,B,Y),Se.length>0&&ll(Se,B,Y),Re.length>0&&ll(Re,B,Y),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function np(A,B,Y,X){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[X.id]===void 0){let ze=Ee.has("EXT_color_buffer_half_float")||Ee.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[X.id]=new ei(1,1,{generateMipmaps:!0,type:ze?Wi:qn,minFilter:wi,samples:qe.samples,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:gt.workingColorSpace})}let Se=E.state.transmissionRenderTarget[X.id],Re=X.viewport||G;Se.setSize(Re.z*w.transmissionResolutionScale,Re.w*w.transmissionResolutionScale);let we=w.getRenderTarget(),Ne=w.getActiveCubeFace(),ke=w.getActiveMipmapLevel();w.setRenderTarget(Se),w.getClearColor(Q),re=w.getClearAlpha(),re<1&&w.setClearColor(16777215,.5),w.clear(),ne&&De.render(Y);let st=w.toneMapping;w.toneMapping=Si;let ft=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),E.setupLightsView(X),He===!0&&ce.setGlobalState(w.clippingPlanes,X),ll(A,Y,X),F.updateMultisampleRenderTarget(Se),F.updateRenderTargetMipmap(Se),Ee.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let Pt=0,tn=B.length;Pt<tn;Pt++){let Jt=B[Pt],{object:Lt,geometry:Dn,material:Ue,group:Zn}=Jt;if(Ue.side===ln&&Lt.layers.test(X.layers)){let Mt=Ue.side;Ue.side=Pn,Ue.needsUpdate=!0,ip(Lt,Y,X,Dn,Ue,Zn),Ue.side=Mt,Ue.needsUpdate=!0,ze=!0}}ze===!0&&(F.updateMultisampleRenderTarget(Se),F.updateRenderTargetMipmap(Se))}w.setRenderTarget(we,Ne,ke),w.setClearColor(Q,re),ft!==void 0&&(X.viewport=ft),w.toneMapping=st}function ll(A,B,Y){let X=B.isScene===!0?B.overrideMaterial:null;for(let W=0,Se=A.length;W<Se;W++){let Re=A[W],{object:we,geometry:Ne,group:ke}=Re,st=Re.material;st.allowOverride===!0&&X!==null&&(st=X),we.layers.test(Y.layers)&&ip(we,B,Y,Ne,st,ke)}}function ip(A,B,Y,X,W,Se){A.onBeforeRender(w,B,Y,X,W,Se),A.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),W.onBeforeRender(w,B,Y,X,A,Se),W.transparent===!0&&W.side===ln&&W.forceSinglePass===!1?(W.side=Pn,W.needsUpdate=!0,w.renderBufferDirect(Y,B,X,W,A,Se),W.side=bi,W.needsUpdate=!0,w.renderBufferDirect(Y,B,X,W,A,Se),W.side=ln):w.renderBufferDirect(Y,B,X,W,A,Se),A.onAfterRender(w,B,Y,X,W,Se)}function cl(A,B,Y){B.isScene!==!0&&(B=ae);let X=b.get(A),W=E.state.lights,Se=E.state.shadowsArray,Re=W.state.version,we=pe.getParameters(A,W.state,Se,B,Y),Ne=pe.getProgramCacheKey(we),ke=X.programs;X.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?B.environment:null,X.fog=B.fog;let st=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;X.envMap=K.get(A.envMap||X.environment,st),X.envMapRotation=X.environment!==null&&A.envMap===null?B.environmentRotation:A.envMapRotation,ke===void 0&&(A.addEventListener("dispose",At),ke=new Map,X.programs=ke);let ft=ke.get(Ne);if(ft!==void 0){if(X.currentProgram===ft&&X.lightsStateVersion===Re)return rp(A,we),ft}else we.uniforms=pe.getUniforms(A),A.onBeforeCompile(we,w),ft=pe.acquireProgram(we,Ne),ke.set(Ne,ft),X.uniforms=we.uniforms;let ze=X.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(ze.clippingPlanes=ce.uniform),rp(A,we),X.needsLights=$g(A),X.lightsStateVersion=Re,X.needsLights&&(ze.ambientLightColor.value=W.state.ambient,ze.lightProbe.value=W.state.probe,ze.directionalLights.value=W.state.directional,ze.directionalLightShadows.value=W.state.directionalShadow,ze.spotLights.value=W.state.spot,ze.spotLightShadows.value=W.state.spotShadow,ze.rectAreaLights.value=W.state.rectArea,ze.ltc_1.value=W.state.rectAreaLTC1,ze.ltc_2.value=W.state.rectAreaLTC2,ze.pointLights.value=W.state.point,ze.pointLightShadows.value=W.state.pointShadow,ze.hemisphereLights.value=W.state.hemi,ze.directionalShadowMatrix.value=W.state.directionalShadowMatrix,ze.spotLightMatrix.value=W.state.spotLightMatrix,ze.spotLightMap.value=W.state.spotLightMap,ze.pointShadowMatrix.value=W.state.pointShadowMatrix),X.currentProgram=ft,X.uniformsList=null,ft}function sp(A){if(A.uniformsList===null){let B=A.currentProgram.getUniforms();A.uniformsList=ga.seqWithValue(B.seq,A.uniforms)}return A.uniformsList}function rp(A,B){let Y=b.get(A);Y.outputColorSpace=B.outputColorSpace,Y.batching=B.batching,Y.batchingColor=B.batchingColor,Y.instancing=B.instancing,Y.instancingColor=B.instancingColor,Y.instancingMorph=B.instancingMorph,Y.skinning=B.skinning,Y.morphTargets=B.morphTargets,Y.morphNormals=B.morphNormals,Y.morphColors=B.morphColors,Y.morphTargetsCount=B.morphTargetsCount,Y.numClippingPlanes=B.numClippingPlanes,Y.numIntersection=B.numClipIntersection,Y.vertexAlphas=B.vertexAlphas,Y.vertexTangents=B.vertexTangents,Y.toneMapping=B.toneMapping}function Zg(A,B,Y,X,W){B.isScene!==!0&&(B=ae),F.resetTextureUnits();let Se=B.fog,Re=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?B.environment:null,we=k===null?w.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:Cn,Ne=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,ke=K.get(X.envMap||Re,Ne),st=X.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,ft=!!Y.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),ze=!!Y.morphAttributes.position,Pt=!!Y.morphAttributes.normal,tn=!!Y.morphAttributes.color,Jt=Si;X.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(Jt=w.toneMapping);let Lt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Dn=Lt!==void 0?Lt.length:0,Ue=b.get(X),Zn=E.state.lights;if(He===!0&&(Je===!0||A!==O)){let vn=A===O&&X.id===H;ce.setState(X,A,vn)}let Mt=!1;X.version===Ue.__version?(Ue.needsLights&&Ue.lightsStateVersion!==Zn.state.version||Ue.outputColorSpace!==we||W.isBatchedMesh&&Ue.batching===!1||!W.isBatchedMesh&&Ue.batching===!0||W.isBatchedMesh&&Ue.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Ue.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Ue.instancing===!1||!W.isInstancedMesh&&Ue.instancing===!0||W.isSkinnedMesh&&Ue.skinning===!1||!W.isSkinnedMesh&&Ue.skinning===!0||W.isInstancedMesh&&Ue.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Ue.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Ue.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Ue.instancingMorph===!1&&W.morphTexture!==null||Ue.envMap!==ke||X.fog===!0&&Ue.fog!==Se||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==ce.numPlanes||Ue.numIntersection!==ce.numIntersection)||Ue.vertexAlphas!==st||Ue.vertexTangents!==ft||Ue.morphTargets!==ze||Ue.morphNormals!==Pt||Ue.morphColors!==tn||Ue.toneMapping!==Jt||Ue.morphTargetsCount!==Dn)&&(Mt=!0):(Mt=!0,Ue.__version=X.version);let gi=Ue.currentProgram;Mt===!0&&(gi=cl(X,B,W));let Pi=!1,js=!1,Ir=!1,kt=gi.getUniforms(),An=Ue.uniforms;if(de.useProgram(gi.program)&&(Pi=!0,js=!0,Ir=!0),X.id!==H&&(H=X.id,js=!0),Pi||O!==A){de.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),kt.setValue(I,"projectionMatrix",A.projectionMatrix),kt.setValue(I,"viewMatrix",A.matrixWorldInverse);let ws=kt.map.cameraPosition;ws!==void 0&&ws.setValue(I,it.setFromMatrixPosition(A.matrixWorld)),qe.logarithmicDepthBuffer&&kt.setValue(I,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&kt.setValue(I,"isOrthographic",A.isOrthographicCamera===!0),O!==A&&(O=A,js=!0,Ir=!0)}if(Ue.needsLights&&(Zn.state.directionalShadowMap.length>0&&kt.setValue(I,"directionalShadowMap",Zn.state.directionalShadowMap,F),Zn.state.spotShadowMap.length>0&&kt.setValue(I,"spotShadowMap",Zn.state.spotShadowMap,F),Zn.state.pointShadowMap.length>0&&kt.setValue(I,"pointShadowMap",Zn.state.pointShadowMap,F)),W.isSkinnedMesh){kt.setOptional(I,W,"bindMatrix"),kt.setOptional(I,W,"bindMatrixInverse");let vn=W.skeleton;vn&&(vn.boneTexture===null&&vn.computeBoneTexture(),kt.setValue(I,"boneTexture",vn.boneTexture,F))}W.isBatchedMesh&&(kt.setOptional(I,W,"batchingTexture"),kt.setValue(I,"batchingTexture",W._matricesTexture,F),kt.setOptional(I,W,"batchingIdTexture"),kt.setValue(I,"batchingIdTexture",W._indirectTexture,F),kt.setOptional(I,W,"batchingColorTexture"),W._colorsTexture!==null&&kt.setValue(I,"batchingColorTexture",W._colorsTexture,F));let Ss=Y.morphAttributes;if((Ss.position!==void 0||Ss.normal!==void 0||Ss.color!==void 0)&&Te.update(W,Y,gi),(js||Ue.receiveShadow!==W.receiveShadow)&&(Ue.receiveShadow=W.receiveShadow,kt.setValue(I,"receiveShadow",W.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&B.environment!==null&&(An.envMapIntensity.value=B.environmentIntensity),An.dfgLUT!==void 0&&(An.dfgLUT.value=gb()),js&&(kt.setValue(I,"toneMappingExposure",w.toneMappingExposure),Ue.needsLights&&Jg(An,Ir),Se&&X.fog===!0&&Be.refreshFogUniforms(An,Se),Be.refreshMaterialUniforms(An,X,Ke,ye,E.state.transmissionRenderTarget[A.id]),ga.upload(I,sp(Ue),An,F)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(ga.upload(I,sp(Ue),An,F),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&kt.setValue(I,"center",W.center),kt.setValue(I,"modelViewMatrix",W.modelViewMatrix),kt.setValue(I,"normalMatrix",W.normalMatrix),kt.setValue(I,"modelMatrix",W.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let vn=X.uniformsGroups;for(let ws=0,Pr=vn.length;ws<Pr;ws++){let ap=vn[ws];Ce.update(ap,gi),Ce.bind(ap,gi)}}return gi}function Jg(A,B){A.ambientLightColor.needsUpdate=B,A.lightProbe.needsUpdate=B,A.directionalLights.needsUpdate=B,A.directionalLightShadows.needsUpdate=B,A.pointLights.needsUpdate=B,A.pointLightShadows.needsUpdate=B,A.spotLights.needsUpdate=B,A.spotLightShadows.needsUpdate=B,A.rectAreaLights.needsUpdate=B,A.hemisphereLights.needsUpdate=B}function $g(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(A,B,Y){let X=b.get(A);X.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),b.get(A.texture).__webglTexture=B,b.get(A.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:Y,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,B){let Y=b.get(A);Y.__webglFramebuffer=B,Y.__useDefaultFramebuffer=B===void 0};let Qg=I.createFramebuffer();this.setRenderTarget=function(A,B=0,Y=0){k=A,C=B,N=Y;let X=null,W=!1,Se=!1;if(A){let we=b.get(A);if(we.__useDefaultFramebuffer!==void 0){de.bindFramebuffer(I.FRAMEBUFFER,we.__webglFramebuffer),G.copy(A.viewport),V.copy(A.scissor),J=A.scissorTest,de.viewport(G),de.scissor(V),de.setScissorTest(J),H=-1;return}else if(we.__webglFramebuffer===void 0)F.setupRenderTarget(A);else if(we.__hasExternalTextures)F.rebindTextures(A,b.get(A.texture).__webglTexture,b.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let st=A.depthTexture;if(we.__boundDepthTexture!==st){if(st!==null&&b.has(st)&&(A.width!==st.image.width||A.height!==st.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");F.setupDepthRenderbuffer(A)}}let Ne=A.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(Se=!0);let ke=b.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(ke[B])?X=ke[B][Y]:X=ke[B],W=!0):A.samples>0&&F.useMultisampledRTT(A)===!1?X=b.get(A).__webglMultisampledFramebuffer:Array.isArray(ke)?X=ke[Y]:X=ke,G.copy(A.viewport),V.copy(A.scissor),J=A.scissorTest}else G.copy($).multiplyScalar(Ke).floor(),V.copy(ue).multiplyScalar(Ke).floor(),J=fe;if(Y!==0&&(X=Qg),de.bindFramebuffer(I.FRAMEBUFFER,X)&&de.drawBuffers(A,X),de.viewport(G),de.scissor(V),de.setScissorTest(J),W){let we=b.get(A.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+B,we.__webglTexture,Y)}else if(Se){let we=B;for(let Ne=0;Ne<A.textures.length;Ne++){let ke=b.get(A.textures[Ne]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Ne,ke.__webglTexture,Y,we)}}else if(A!==null&&Y!==0){let we=b.get(A.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,we.__webglTexture,Y)}H=-1},this.readRenderTargetPixels=function(A,B,Y,X,W,Se,Re,we=0){if(!(A&&A.isWebGLRenderTarget)){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=b.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Re!==void 0&&(Ne=Ne[Re]),Ne){de.bindFramebuffer(I.FRAMEBUFFER,Ne);try{let ke=A.textures[we],st=ke.format,ft=ke.type;if(A.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+we),!qe.textureFormatReadable(st)){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!qe.textureTypeReadable(ft)){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=A.width-X&&Y>=0&&Y<=A.height-W&&I.readPixels(B,Y,X,W,_e.convert(st),_e.convert(ft),Se)}finally{let ke=k!==null?b.get(k).__webglFramebuffer:null;de.bindFramebuffer(I.FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(A,B,Y,X,W,Se,Re,we=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=b.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Re!==void 0&&(Ne=Ne[Re]),Ne)if(B>=0&&B<=A.width-X&&Y>=0&&Y<=A.height-W){de.bindFramebuffer(I.FRAMEBUFFER,Ne);let ke=A.textures[we],st=ke.format,ft=ke.type;if(A.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+we),!qe.textureFormatReadable(st))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!qe.textureTypeReadable(ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ze=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,ze),I.bufferData(I.PIXEL_PACK_BUFFER,Se.byteLength,I.STREAM_READ),I.readPixels(B,Y,X,W,_e.convert(st),_e.convert(ft),0);let Pt=k!==null?b.get(k).__webglFramebuffer:null;de.bindFramebuffer(I.FRAMEBUFFER,Pt);let tn=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Am(I,tn,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,ze),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Se),I.deleteBuffer(ze),I.deleteSync(tn),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,B=null,Y=0){let X=Math.pow(2,-Y),W=Math.floor(A.image.width*X),Se=Math.floor(A.image.height*X),Re=B!==null?B.x:0,we=B!==null?B.y:0;F.setTexture2D(A,0),I.copyTexSubImage2D(I.TEXTURE_2D,Y,0,0,Re,we,W,Se),de.unbindTexture()};let ex=I.createFramebuffer(),tx=I.createFramebuffer();this.copyTextureToTexture=function(A,B,Y=null,X=null,W=0,Se=0){let Re,we,Ne,ke,st,ft,ze,Pt,tn,Jt=A.isCompressedTexture?A.mipmaps[Se]:A.image;if(Y!==null)Re=Y.max.x-Y.min.x,we=Y.max.y-Y.min.y,Ne=Y.isBox3?Y.max.z-Y.min.z:1,ke=Y.min.x,st=Y.min.y,ft=Y.isBox3?Y.min.z:0;else{let An=Math.pow(2,-W);Re=Math.floor(Jt.width*An),we=Math.floor(Jt.height*An),A.isDataArrayTexture?Ne=Jt.depth:A.isData3DTexture?Ne=Math.floor(Jt.depth*An):Ne=1,ke=0,st=0,ft=0}X!==null?(ze=X.x,Pt=X.y,tn=X.z):(ze=0,Pt=0,tn=0);let Lt=_e.convert(B.format),Dn=_e.convert(B.type),Ue;B.isData3DTexture?(F.setTexture3D(B,0),Ue=I.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(F.setTexture2DArray(B,0),Ue=I.TEXTURE_2D_ARRAY):(F.setTexture2D(B,0),Ue=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,B.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,B.unpackAlignment);let Zn=I.getParameter(I.UNPACK_ROW_LENGTH),Mt=I.getParameter(I.UNPACK_IMAGE_HEIGHT),gi=I.getParameter(I.UNPACK_SKIP_PIXELS),Pi=I.getParameter(I.UNPACK_SKIP_ROWS),js=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Jt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Jt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,ke),I.pixelStorei(I.UNPACK_SKIP_ROWS,st),I.pixelStorei(I.UNPACK_SKIP_IMAGES,ft);let Ir=A.isDataArrayTexture||A.isData3DTexture,kt=B.isDataArrayTexture||B.isData3DTexture;if(A.isDepthTexture){let An=b.get(A),Ss=b.get(B),vn=b.get(An.__renderTarget),ws=b.get(Ss.__renderTarget);de.bindFramebuffer(I.READ_FRAMEBUFFER,vn.__webglFramebuffer),de.bindFramebuffer(I.DRAW_FRAMEBUFFER,ws.__webglFramebuffer);for(let Pr=0;Pr<Ne;Pr++)Ir&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,b.get(A).__webglTexture,W,ft+Pr),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,b.get(B).__webglTexture,Se,tn+Pr)),I.blitFramebuffer(ke,st,Re,we,ze,Pt,Re,we,I.DEPTH_BUFFER_BIT,I.NEAREST);de.bindFramebuffer(I.READ_FRAMEBUFFER,null),de.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(W!==0||A.isRenderTargetTexture||b.has(A)){let An=b.get(A),Ss=b.get(B);de.bindFramebuffer(I.READ_FRAMEBUFFER,ex),de.bindFramebuffer(I.DRAW_FRAMEBUFFER,tx);for(let vn=0;vn<Ne;vn++)Ir?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,An.__webglTexture,W,ft+vn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,An.__webglTexture,W),kt?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ss.__webglTexture,Se,tn+vn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ss.__webglTexture,Se),W!==0?I.blitFramebuffer(ke,st,Re,we,ze,Pt,Re,we,I.COLOR_BUFFER_BIT,I.NEAREST):kt?I.copyTexSubImage3D(Ue,Se,ze,Pt,tn+vn,ke,st,Re,we):I.copyTexSubImage2D(Ue,Se,ze,Pt,ke,st,Re,we);de.bindFramebuffer(I.READ_FRAMEBUFFER,null),de.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else kt?A.isDataTexture||A.isData3DTexture?I.texSubImage3D(Ue,Se,ze,Pt,tn,Re,we,Ne,Lt,Dn,Jt.data):B.isCompressedArrayTexture?I.compressedTexSubImage3D(Ue,Se,ze,Pt,tn,Re,we,Ne,Lt,Jt.data):I.texSubImage3D(Ue,Se,ze,Pt,tn,Re,we,Ne,Lt,Dn,Jt):A.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,Se,ze,Pt,Re,we,Lt,Dn,Jt.data):A.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,Se,ze,Pt,Jt.width,Jt.height,Lt,Jt.data):I.texSubImage2D(I.TEXTURE_2D,Se,ze,Pt,Re,we,Lt,Dn,Jt);I.pixelStorei(I.UNPACK_ROW_LENGTH,Zn),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Mt),I.pixelStorei(I.UNPACK_SKIP_PIXELS,gi),I.pixelStorei(I.UNPACK_SKIP_ROWS,Pi),I.pixelStorei(I.UNPACK_SKIP_IMAGES,js),Se===0&&B.generateMipmaps&&I.generateMipmap(Ue),de.unbindTexture()},this.initRenderTarget=function(A){b.get(A).__webglFramebuffer===void 0&&F.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?F.setTextureCube(A,0):A.isData3DTexture?F.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?F.setTexture2DArray(A,0):F.setTexture2D(A,0),de.unbindTexture()},this.resetState=function(){C=0,N=0,k=null,de.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=gt._getUnpackColorSpace()}}});function kf(i,e){if(e===ff)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===pa||e===Uo){let t=i.getIndex();if(t===null){let a=[],o=i.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===pa)for(let a=1;a<=n;a++)s.push(t.getX(0)),s.push(t.getX(a)),s.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(s.push(t.getX(a)),s.push(t.getX(a+1)),s.push(t.getX(a+2))):(s.push(t.getX(a+2)),s.push(t.getX(a+1)),s.push(t.getX(a)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var h0=Mn(()=>{Yn()});function u0(i){let e=new Map,t=new Map,n=i.clone();return f0(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function f0(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)f0(i.children[n],e.children[n],t)}var d0=Mn(()=>{});function xb(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function rn(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}function vb(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Me({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:bi})),i.DefaultMaterial}function vr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Yi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Mb(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;a.push(f)}if(s){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;o.push(f)}if(r){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],f=c[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function bb(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Sb(i){let e,t=i.extensions&&i.extensions[pt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+zf(t.attributes):e=i.indices+":"+zf(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+zf(i.targets[n]);return e}function zf(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function hd(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function wb(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}function Tb(i,e,t){let n=e.attributes,s=new Hn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new P(l[0],l[1],l[2]),new P(c[0],c[1],c[2])),o.normalized){let u=hd(ya[o.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new P,l=new P;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){let x=hd(ya[f.componentType]);l.multiplyScalar(x)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new Wn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function x0(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(let a in n){let o=cd[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return gt.workingColorSpace!==Cn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${gt.workingColorSpace}" not supported.`),Yi(i,e),Tb(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Mb(i,e.targets,t):i})}var _h,pt,Hf,Gf,Vf,Wf,Xf,qf,Yf,Kf,jf,Zf,Jf,$f,Qf,ed,td,nd,yh,id,_0,Bo,p0,sd,rd,ad,od,vh,_b,ld,pi,ya,m0,g0,Of,cd,Gs,yb,Bf,Eb,ud,y0=Mn(()=>{Yn();h0();d0();_h=class extends Hi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Wf(t)}),this.register(function(t){return new Xf(t)}),this.register(function(t){return new ed(t)}),this.register(function(t){return new td(t)}),this.register(function(t){return new nd(t)}),this.register(function(t){return new Yf(t)}),this.register(function(t){return new Kf(t)}),this.register(function(t){return new jf(t)}),this.register(function(t){return new Zf(t)}),this.register(function(t){return new Vf(t)}),this.register(function(t){return new Jf(t)}),this.register(function(t){return new qf(t)}),this.register(function(t){return new Qf(t)}),this.register(function(t){return new $f(t)}),this.register(function(t){return new Hf(t)}),this.register(function(t){return new yh(t,pt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new yh(t,pt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new id(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=fs.extractUrlBase(e);a=fs.resolveURL(c,this.path)}else a=fs.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new ca(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===_0){try{a[pt.KHR_BINARY_GLTF]=new sd(e)}catch(h){s&&s(h);return}r=JSON.parse(a[pt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new ud(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case pt.KHR_MATERIALS_UNLIT:a[h]=new Gf;break;case pt.KHR_DRACO_MESH_COMPRESSION:a[h]=new rd(r,this.dracoLoader);break;case pt.KHR_TEXTURE_TRANSFORM:a[h]=new ad;break;case pt.KHR_MESH_QUANTIZATION:a[h]=new od;break;default:f.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};pt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Hf=class{constructor(e){this.parser=e,this.name=pt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new Ae(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],Cn);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Gi(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new ii(u),c.distance=h;break;case"spot":c=new Eo(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Yi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},Gf=class{constructor(){this.name=pt.KHR_MATERIALS_UNLIT}getMaterialType(){return jt}extendParams(e,t,n){let s=[];e.color=new Ae(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Cn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,dt))}return Promise.all(s)}},Vf=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Wf=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return rn(this.parser,e,this.name)!==null?dn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ie(r,r)}return Promise.all(s)}},Xf=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return rn(this.parser,e,this.name)!==null?dn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},qf=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return rn(this.parser,e,this.name)!==null?dn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Yf=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_SHEEN}getMaterialType(e){return rn(this.parser,e,this.name)!==null?dn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Ae(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Cn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,dt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},Kf=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return rn(this.parser,e,this.name)!==null?dn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},jf=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_VOLUME}getMaterialType(e){return rn(this.parser,e,this.name)!==null?dn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ae().setRGB(r[0],r[1],r[2],Cn),Promise.all(s)}},Zf=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_IOR}getMaterialType(e){return rn(this.parser,e,this.name)!==null?dn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5),Promise.resolve()}},Jf=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return rn(this.parser,e,this.name)!==null?dn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ae().setRGB(r[0],r[1],r[2],Cn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,dt)),Promise.all(s)}},$f=class{constructor(e){this.parser=e,this.name=pt.EXT_MATERIALS_BUMP}getMaterialType(e){return rn(this.parser,e,this.name)!==null?dn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},Qf=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return rn(this.parser,e,this.name)!==null?dn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},ed=class{constructor(e){this.parser=e,this.name=pt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},td=class{constructor(e){this.parser=e,this.name=pt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},nd=class{constructor(e){this.parser=e,this.name=pt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},yh=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=s.byteOffset||0,c=s.byteLength||0,u=s.count,h=s.byteStride,f=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,f,s.mode,s.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(d),u,h,f,s.mode,s.filter),d})})}else return null}},id=class{constructor(e){this.name=pt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==pi.TRIANGLES&&c.mode!==pi.TRIANGLE_STRIP&&c.mode!==pi.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(u=>(l[c]=u,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],f=c[0].count,d=[];for(let p of h){let x=new Qe,g=new P,m=new Qn,_=new P(1,1,1),v=new os(p.geometry,p.material,f);for(let y=0;y<f;y++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,y),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,y),l.SCALE&&_.fromBufferAttribute(l.SCALE,y),v.setMatrixAt(y,x.compose(g,m,_));for(let y in l)if(y==="_COLOR_0"){let E=l[y];v.instanceColor=new Ds(E.array,E.itemSize,E.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&p.geometry.setAttribute(y,l[y]);Gt.prototype.copy.call(v,p),this.parser.assignFinalMaterial(v),d.push(v)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},_0="glTF",Bo=12,p0={JSON:1313821514,BIN:5130562},sd=class{constructor(e){this.name=pt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Bo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==_0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Bo,r=new DataView(e,Bo),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===p0.JSON){let c=new Uint8Array(e,Bo+a,o);this.content=n.decode(c)}else if(l===p0.BIN){let c=Bo+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},rd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=pt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let u in a){let h=cd[u]||u.toLowerCase();o[h]=a[u]}for(let u in e.attributes){let h=cd[u]||u.toLowerCase();if(a[u]!==void 0){let f=n.accessors[e.attributes[u]],d=ya[f.componentType];c[h]=d.name,l[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){s.decodeDracoFile(u,function(d){for(let p in d.attributes){let x=d.attributes[p],g=l[p];g!==void 0&&(x.normalized=g)}h(d)},o,c,Cn,f)})})}},ad=class{constructor(){this.name=pt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},od=class{constructor(){this.name=pt.KHR_MESH_QUANTIZATION}},vh=class extends ki{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,u=s-t,h=(n-t)/u,f=h*h,d=f*h,p=e*c,x=p-c,g=-2*d+3*f,m=d-f,_=1-g,v=m-f+h;for(let y=0;y!==o;y++){let E=a[x+y+o],S=a[x+y+l]*u,T=a[p+y+o],M=a[p+y]*u;r[y]=_*E+v*S+g*T+m*M}return r}},_b=new Qn,ld=class extends vh{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return _b.fromArray(r).normalize().toArray(r),r}},pi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ya={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},m0={9728:nn,9729:sn,9984:Sc,9985:ua,9986:pr,9987:wi},g0={33071:hi,33648:Yr,10497:Rn},Of={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},cd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Gs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},yb={CUBICSPLINE:void 0,LINEAR:rr,STEP:sr},Bf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};Eb=new Qe,ud=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new xb,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?this.textureLoader=new Fn(this.options.manager):this.textureLoader=new To(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ca(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return vr(r,o,s),Yi(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,u]of a.children.entries())r(u,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[pt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(fs.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=Of[s.type],o=ya[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new Qt(c,a,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=Of[s.type],c=ya[s.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,x,g;if(d&&d!==h){let m=Math.floor(f/d),_="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,v=t.cache.get(_);v||(x=new c(o,m*d,s.count*d/u),v=new Qr(x,d/u),t.cache.add(_,v)),g=new ea(v,l,f%d/u,p)}else o===null?x=new c(s.count*l):x=new c(o,f,s.count*l),g=new Qt(x,l,p);if(s.sparse!==void 0){let m=Of.SCALAR,_=ya[s.sparse.indices.componentType],v=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,E=new _(a[1],v,s.sparse.count*m),S=new c(a[2],y,s.sparse.count*l);o!==null&&(g=new Qt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let T=0,M=E.length;T<M;T++){let w=E[T];if(g.setX(w,S[T*l]),l>=2&&g.setY(w,S[T*l+1]),l>=3&&g.setZ(w,S[T*l+2]),l>=4&&g.setW(w,S[T*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let f=(r.samplers||{})[a.sampler]||{};return u.magFilter=m0[f.magFilter]||sn,u.minFilter=m0[f.minFilter]||wi,u.wrapS=g0[f.wrapS]||Rn,u.wrapT=g0[f.wrapT]||Rn,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==nn&&u.minFilter!==sn,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let a=s.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(h){c=!0;let f=new Blob([h],{type:a.mimeType});return l=o.createObjectURL(f),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(l).then(function(h){return new Promise(function(f,d){let p=f;t.isImageBitmapLoader===!0&&(p=function(x){let g=new fn(x);g.needsUpdate=!0,f(g)}),t.load(fs.resolveURL(h,r.path),p,void 0,d)})}).then(function(h){return c===!0&&o.revokeObjectURL(l),Yi(h,a),h.userData.mimeType=a.mimeType||wb(a.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[pt.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[pt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[pt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new sa,Gn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Ns,Gn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Me}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},c=[];if(l[pt.KHR_MATERIALS_UNLIT]){let h=s[pt.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),c.push(h.extendParams(o,r,t))}else{let h=r.pbrMetallicRoughness||{};if(o.color=new Ae(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],Cn),o.opacity=f[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",h.baseColorTexture,dt)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=ln);let u=r.alphaMode||Bf.OPAQUE;if(u===Bf.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===Bf.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==jt&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new ie(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;o.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&a!==jt&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==jt){let h=r.emissiveFactor;o.emissive=new Ae().setRGB(h[0],h[1],h[2],Cn)}return r.emissiveTexture!==void 0&&a!==jt&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,dt)),Promise.all(c).then(function(){let h=new a(o);return r.name&&(h.name=r.name),Yi(h,r),t.associations.set(h,{materials:e}),r.extensions&&vr(s,h,r),h})}createUniqueName(e){let t=Ot.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[pt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return x0(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],u=Sb(c),h=s[u];if(h)a.push(h.promise);else{let f;c.extensions&&c.extensions[pt.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=x0(new Et,c,t),s[u]={primitive:c,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let u=a[l].material===void 0?vb(this.cache):this.getDependency("material",a[l].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let d=0,p=u.length;d<p;d++){let x=u[d],g=a[d],m,_=c[d];if(g.mode===pi.TRIANGLES||g.mode===pi.TRIANGLE_STRIP||g.mode===pi.TRIANGLE_FAN||g.mode===void 0)m=r.isSkinnedMesh===!0?new no(x,_):new me(x,_),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),g.mode===pi.TRIANGLE_STRIP?m.geometry=kf(m.geometry,Uo):g.mode===pi.TRIANGLE_FAN&&(m.geometry=kf(m.geometry,pa));else if(g.mode===pi.LINES)m=new cr(x,_);else if(g.mode===pi.LINE_STRIP)m=new lr(x,_);else if(g.mode===pi.LINE_LOOP)m=new so(x,_);else if(g.mode===pi.POINTS)m=new ro(x,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&bb(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),Yi(m,r),g.extensions&&vr(s,m,g),t.assignFinalMaterial(m),h.push(m)}for(let d=0,p=h.length;d<p;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return r.extensions&&vr(s,h[0],r),h[0];let f=new Ge;r.extensions&&vr(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,p=h.length;d<p;d++)f.add(h[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new $t(mf.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Os(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Yi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],l=[];for(let c=0,u=a.length;c<u;c++){let h=a[c];if(h){o.push(h);let f=new Qe;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new io(o,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],u=[];for(let h=0,f=s.channels.length;h<f;h++){let d=s.channels[h],p=s.samplers[d.sampler],x=d.target,g=x.node,m=s.parameters!==void 0?s.parameters[p.input]:p.input,_=s.parameters!==void 0?s.parameters[p.output]:p.output;x.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",_)),c.push(p),u.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let f=h[0],d=h[1],p=h[2],x=h[3],g=h[4],m=[];for(let v=0,y=f.length;v<y;v++){let E=f[v],S=d[v],T=p[v],M=x[v],w=g[v];if(E===void 0)continue;E.updateMatrix&&E.updateMatrix();let L=n._createAnimationTracks(E,S,T,M,w);if(L)for(let C=0;C<L.length;C++)m.push(L[C])}let _=new bo(r,void 0,m);return Yi(_,s),_})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,u=o.length;c<u;c++)a.push(n.getDependency("node",o[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let u=c[0],h=c[1],f=c[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,Eb)});for(let d=0,p=h.length;d<p;d++)u.add(h[d]);if(u.userData.pivot!==void 0&&h.length>0){let d=u.userData.pivot,p=h[0];u.pivot=new P().fromArray(d),u.position.x-=d[0],u.position.y-=d[1],u.position.z-=d[2],p.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let u;if(r.isBone===!0?u=new ta:c.length>1?u=new Ge:c.length===1?u=c[0]:u=new Gt,u!==c[0])for(let h=0,f=c.length;h<f;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=a),Yi(u,r),r.extensions&&vr(n,u,r),r.matrix!==void 0){let h=new Qe;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Ge;n.name&&(r.name=s.createUniqueName(n.name)),Yi(r,n),n.extensions&&vr(t,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let u=0,h=l.length;u<h;u++){let f=l[u];f.parent!==null?r.add(u0(f)):r.add(f)}let c=u=>{let h=new Map;for(let[f,d]of s.associations)(f instanceof Gn||f instanceof fn)&&h.set(f,d);return u.traverse(f=>{let d=s.associations.get(f);d!=null&&h.set(f,d)}),h};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,l=[];Gs[r.path]===Gs.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(o);let c;switch(Gs[r.path]){case Gs.weights:c=Oi;break;case Gs.rotation:c=Bi;break;case Gs.translation:case Gs.scale:c=zi;break;default:n.itemSize===1?c=Oi:c=zi;break}let u=s.interpolation!==void 0?yb[s.interpolation]:rr,h=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){let p=new c(l[f]+"."+Gs[r.path],t.array,h,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(p),a.push(p)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=hd(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Bi?ld:vh;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}});function mi(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;zo.copy(e),zo[n]=0,zo.normalize();let c=.5*a/(a+o),u=1-zo.angleTo(i)/l;return Math.sign(zo[t])===1?u*c:o/(a+o)+c+c*(1-u)}var zo,Ti,fd=Mn(()=>{Yn();zo=new P;Ti=class i extends xt{constructor(e=1,t=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new P,c=new P,u=new P(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,p=h.length/6,x=new P,g=.5/a;for(let m=0,_=0;m<h.length;m+=3,_+=2)switch(l.fromArray(h,m),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),h[m+0]=u.x*Math.sign(l.x)+c.x*r,h[m+1]=u.y*Math.sign(l.y)+c.y*r,h[m+2]=u.z*Math.sign(l.z)+c.z*r,f[m+0]=c.x,f[m+1]=c.y,f[m+2]=c.z,Math.floor(m/p)){case 0:x.set(1,0,0),d[_+0]=mi(x,c,"z","y",r,n),d[_+1]=1-mi(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),d[_+0]=1-mi(x,c,"z","y",r,n),d[_+1]=1-mi(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),d[_+0]=1-mi(x,c,"x","z",r,e),d[_+1]=mi(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),d[_+0]=1-mi(x,c,"x","z",r,e),d[_+1]=1-mi(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),d[_+0]=1-mi(x,c,"x","y",r,e),d[_+1]=1-mi(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),d[_+0]=mi(x,c,"x","y",r,e),d[_+1]=1-mi(x,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}}});async function R0(i=()=>{}){let e=new _h,t=0;return await Promise.all(v0.map(async n=>{try{let s=await e.loadAsync("assets/"+n+".glb?v="+Ab);for(let r of s.scene.children)r.traverse(a=>{a.isMesh&&(a.castShadow=!0,a.receiveShadow=!0,a.material?.map&&(a.material.map.anisotropy=4),a.material?.normalMap&&(a.material.normalMap.anisotropy=4))}),Ho.set(r.name,r)}catch(s){pd.push(n),console.error("GLB unavailable:",n,s)}finally{i(++t,v0.length)}})),{loaded:[...Ho.keys()],errors:[...pd]}}function Sh(){return{loaded:[...Ho.keys()],errors:[...pd]}}function C0(i,e,t=!1){let n=i.uuid+":"+e;if(!t&&dd.has(n))return dd.get(n);let s=i.clone();return s.color.setHex(e),t||dd.set(n,s),s}function Dt(i,e=null,t=0,n=0,s=0,r=1,a=0,o={}){let l=Ho.get(i);if(!l)return null;let c=l.clone(!0);return c.name=i,c.userData.assetName=i,c.position.set(t,n,s),c.scale.setScalar(r),c.rotation.y=a,c.traverse(u=>{if(u.isMesh){let h=f=>{let d=Object.entries(o).find(([p])=>f.name.startsWith(p));return d?C0(f,d[1]):f};u.material=Array.isArray(u.material)?u.material.map(h):h(u.material),u.castShadow=!0,u.receiveShadow=!0}}),e&&e.add(c),c}function I0(i){let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d"),n=new Ae(i);t.fillStyle="#"+n.getHexString(),t.fillRect(0,0,128,128);for(let r=0;r<2600;r++){let a=Math.random()*40-20;t.fillStyle="rgba("+(a>0?255:0)+","+(a>0?255:0)+","+(a>0?255:0)+","+Math.abs(a)/260+")",t.fillRect(Math.random()*128,Math.random()*128,2,1)}for(let r=0;r<128;r+=4)t.fillStyle="rgba(0,0,0,.05)",t.fillRect(0,r,128,1);let s=new In(e);return s.wrapS=s.wrapT=Rn,s.repeat.set(2,2),s.colorSpace=dt,s}function Ib(i=bh[P0++%bh.length]){let e=new Ge,t=new Me({color:16777215,map:I0(i),roughness:.88}),n=new Me({color:new Ae(i).multiplyScalar(.55),roughness:.7}),s=new Me({color:12170150,metalness:.8,roughness:.35}),r=(c,u,h,f,d,p=1,x=1,g=1)=>{let m=new me(c,u);return m.position.set(h,f,d),m.scale.set(p,x,g),m.castShadow=!0,m.userData.noCollider=!0,e.add(m),m};r(Rb,t,0,.31,-.205),r(Cb,t,0,.21,-.29);let a=new xt(1,1,1);r(a,s,0,.3,-.317,.22,.008,.006),r(a,s,0,.52,-.205,.26,.01,.155),r(a,n,0,.1,-.205,.31,.03,.16);let o=r(new di(.04,.009,6,14,Math.PI),n,0,.525,-.19);o.rotation.y=Math.PI/2,r(new Zt(.04,.04,.12,12),n,.16,.2,-.2);for(let c of[-1,1]){let u=new Fi([new P(c*.09,.5,-.15),new P(c*.12,.55,-.04),new P(c*.13,.52,.06),new P(c*.125,.36,.115),new P(c*.11,.16,.1)]);r(new ks(u,16,.017,6,!1),n,0,0,0,1,1,1).scale.set(1,1,1)}Mh||=(()=>{let c=new Fn().load("assets/naaw/logo-patch.jpg");return c.colorSpace=dt,c})();let l=r(new Xt(.11,.062),new Me({map:Mh,roughness:.8}),0,.21,-.3155);return l.rotation.y=Math.PI,e}function Lb(i,e){let t=new Ge,n=new Me({color:16777215,map:I0(e),roughness:.85}),s=new Me({color:new Ae(e).multiplyScalar(.5),roughness:.65}),r=new Me({color:13222576,metalness:.8,roughness:.3}),a=(l,c,u,h,f)=>{let d=new me(l,c);return d.position.set(u,h,f),d.castShadow=!0,d.userData.noCollider=!0,t.add(d),d},o=(l,c=.012)=>a(new ks(new Fi(l.map(u=>new P(...u))),24,c,6,!1),s,0,0,0);if(i==="sling")a(new Ti(.24,.15,.07,3,.03),n,-.13,.28,.13),a(new xt(.2,.006,.004),r,-.13,.33,.166),o([[-.24,.26,.12],[-.18,.42,.13],[0,.54,.12],[.13,.58,.02],[.12,.55,-.1],[-.02,.4,-.14],[-.2,.26,-.02]],.014);else if(i==="tote"){a(new Ti(.34,.36,.11,3,.03),n,.27,.06,0);for(let l of[-.035,.035])o([[.27,.23,l],[.24,.42,l],[.21,.55,l*.6],[.18,.57,0]],.011);a(new Xt(.12,.068),new Me({map:Mh,roughness:.8}),.441,.08,0).rotation.y=Math.PI/2}else a(new Ti(.32,.25,.1,3,.03),n,.24,.1,0),a(new Ti(.33,.16,.025,3,.012),s,.24,.16,.06).rotation.x=-.05,a(new xt(.04,.05,.006),r,.24,.1,.075),o([[.11,.18,0],[.06,.4,.06],[0,.58,.04],[-.12,.56,-.02],[-.16,.4,-.12],[-.05,.22,-.1],[.11,.18,-.02]],.013);return t}function Db(i=M0[Pb++%M0.length],e){return Mh||=(()=>{let t=new Fn().load("assets/naaw/logo-patch.jpg");return t.colorSpace=dt,t})(),i==="backpack"?Ib(e):Lb(i,e??bh[P0++%bh.length])}function Nb(i){let e=new Ge;for(let n of[-1,1]){let s=new me(new di(.019,.0035,6,16),b0);s.position.set(n*.039,.009,.094),e.add(s)}let t=new me(new xt(.03,.004,.004),b0);t.position.set(0,.012,.096),e.add(t),i.add(e)}function Ub(i,e){let t=new Me({color:e,roughness:.8}),n=new me(new Sn(.1,18,10,0,Math.PI*2,0,Math.PI/2),t);n.position.set(0,.075,-.01),n.scale.set(1,.75,1.05),i.add(n);let s=new me(new Zt(.075,.075,.01,18,1,!1,-Math.PI/2,Math.PI),t);s.position.set(0,.078,.07),s.scale.set(1,1,.9),i.add(s)}function md(i,e,t){let n=document.createElement("canvas");n.width=n.height=i;let s=n.getContext("2d");e(s,i);let r=new In(n);return r.wrapS=r.wrapT=Rn,r.repeat.set(t,t),r}function Bb(){return Fb||=md(128,(i,e)=>{i.fillStyle="#bdbdbd",i.fillRect(0,0,e,e);for(let t=0;t<5e3;t++){let n=170+Math.random()*60|0;i.fillStyle="rgba("+n+","+n+","+n+",.35)",i.fillRect(Math.random()*e,Math.random()*e,1.5,1.5)}},6)}function S0(){return kb||=md(128,(i,e)=>{i.fillStyle="#d8d8d8",i.fillRect(0,0,e,e);for(let t=0;t<e;t+=2)i.fillStyle="rgba(0,0,0,"+(t%4?.06:.12)+")",i.fillRect(0,t,e,1);for(let t=0;t<e;t+=2)i.fillStyle="rgba(255,255,255,.07)",i.fillRect(t,0,1,e);for(let t=0;t<900;t++)i.fillStyle="rgba(0,0,0,.05)",i.fillRect(Math.random()*e,Math.random()*e,3,1)},10)}function w0(){return Ob||=md(128,(i,e)=>{i.fillStyle="#cfcfcf",i.fillRect(0,0,e,e);for(let t=-e;t<e*2;t+=3)i.strokeStyle="rgba(0,0,0,.13)",i.beginPath(),i.moveTo(t,0),i.lineTo(t+e,e),i.stroke();for(let t=0;t<1500;t++){let n=Math.random()<.5?255:0;i.fillStyle="rgba("+n+","+n+","+n+",.08)",i.fillRect(Math.random()*e,Math.random()*e,2,1)}},12)}function E0(i){let e=i.name||"";if(/skin/i.test(e)){let t=new dn({color:i.color,roughness:.58,sheen:.35,sheenRoughness:.6,sheenColor:new Ae(16762024),bumpMap:Bb(),bumpScale:.002});return t.name=e,t}if(/clothing|shirt|sleeve|cloth/i.test(e)){let t=new Me({color:i.color,roughness:.93,map:S0(),bumpMap:S0(),bumpScale:.004});return t.name=e,t}if(/trouser|denim|pants/i.test(e)){let t=new Me({color:i.color,roughness:.9,map:w0(),bumpMap:w0(),bumpScale:.004});return t.name=e,t}if(/hair|beard/i.test(e)){let t=new dn({color:i.color,roughness:.45,sheen:.6,sheenColor:new Ae(7035466)});return t.name=e,t}return i}function L0(i,e,t,n){let s=Dt("Civilian",i,0,0,0,1,0,{"Clothing tint":e.shirt||4678507,"Trouser tint":e.pants||4015944,"Skin tint":e.skin||11827025});if(!s)return null;let r=h=>s.getObjectByName(h),a=r("Hip"),o=r("Head");if(!a||!o)return s.removeFromParent(),null;let l=[0,1].map(h=>({shoulder:r("Shoulder"+h),elbow:r("Elbow"+h)})),c=[0,1].map(h=>({thigh:r("Thigh"+h),knee:r("Knee"+h)}));if(l.some(h=>!h.shoulder||!h.elbow)||c.some(h=>!h.thigh||!h.knee))return s.removeFromParent(),null;for(let[h,f]of[["LongHair",e.hairLong],["Beard",e.beard],["Bag",e.bag]]){let d=r(h);d&&(d.visible=!!f)}{let h=r("Bag"),f=e.bag||va()<.55;h&&(h.visible=f,h.children.forEach(p=>p.visible=!1),f&&h.add(Db(e.bagStyle,e.bagColor)));let d=[1446671,2038292,2957848,3877404,7170662,1709072][Math.floor(va()*6)];s.traverse(p=>{p.isMesh&&(Array.isArray(p.material)?p.material:[p.material]).forEach((g,m)=>{if(/hair/i.test(g.name||"")&&!g.userData.varied){let _=g.clone();_.color.setHex(d),_.userData.varied=!0,Array.isArray(p.material)?p.material[m]=_:p.material=_}})}),s.traverse(p=>{p.isMesh&&!p.userData.naaw&&(Array.isArray(p.material)?p.material=p.material.map(E0):p.material=E0(p.material))}),va()<.22&&Nb(o),!e.hairLong&&va()<.16&&Ub(o,[9184292,2042426,15262420,4016687][Math.floor(va()*4)]),e.build??=.93+va()*.18}let u=null;return s.traverse(h=>{if(h.isMesh){let f=d=>d.name.startsWith("Shoe tint")?(u||=C0(d,e.shoe??A0[zb++%A0.length],!0),u):d;h.material=Array.isArray(h.material)?h.material.map(f):f(h.material)}}),s.scale.set(n*(e.build||1),n,n),{g:s,hip:a,head:o,arms:l,legs:c,shoeMat:u||new Me({color:3290162}),eyes:[r("EyeL"),r("EyeR")].filter(Boolean),mouth:r("Mouth"),phase:t,walk:0,opts:e,blender:!0}}function Go(i,e,t){let n=Dt(i,e,0,0,0,1,0,{CarPaintTint:t});if(!n)return null;let s=[];return n.traverse(r=>{!r.isMesh&&r.name.startsWith("Wheel_")&&s.push(r)}),n.userData.wheels=s,n}function wh(i,e){for(let t of i.userData.wheels||[])t.rotation.x+=e/.33}var Ab,v0,Ho,dd,pd,Mr,Rb,Cb,Mh,bh,P0,M0,Pb,b0,Fb,kb,Ob,T0,va,A0,zb,Ma=Mn(()=>{Yn();y0();fd();Ab="blender-20261222-v2",v0=["architecture","storefronts","road-cars","road-transit","rail","people-wildlife","street-props","sneaker","interior-props"],Ho=new Map,dd=new Map,pd=[];Mr=i=>Ho.has(i);Rb=new Ti(.3,.42,.15,4,.06),Cb=new Ti(.24,.18,.05,3,.03),Mh=null;bh=[2042426,4016687,5906207,2829099,7034947,9184292],P0=0;M0=["backpack","sling","tote","messenger","backpack","tote"],Pb=0;b0=new Me({color:1710618,roughness:.4,metalness:.3});T0=7,va=()=>(T0=Math.imul(T0,1664525)+1013904223>>>0)/4294967296,A0=[1976387,11024947,9788220,4928624,4868646,4732205,3227730,9402982,14273974,12619122],zb=0});function Gb(i){if(!i.geometry||(i.geometry.boundingBox||i.geometry.computeBoundingBox(),!i.geometry.boundingBox))return null;let e=i.geometry.boundingBox.clone().applyMatrix4(i.matrixWorld);return[e.min.x,e.min.y,e.min.z,e.max.x,e.max.y,e.max.z]}function N0(i){return i&&i.every(Number.isFinite)&&i[4]>.31&&i[4]-i[1]>.025&&i[3]-i[0]>.012&&i[5]-i[2]>.012}function U0(i){let e=new Set([i.player.g,i.rail.g,...i.npcs.map(n=>n.g),...i.traffic.map(n=>n.g),...i.vehicles.map(n=>n.g),...i.birds.map(n=>n.g)]);function t(n){let s=new gd,r=new Set;n.updateWorldMatrix(!0,!0);function a(o){if(!(e.has(o)||o.userData.noCollider)){if(o.isMesh&&!o.material?.isMeshBasicMaterial&&!o.material?.transparent&&o.geometry){let l=o,c=null;for(let u=0;u<5&&l&&!(/RainTree|OrganicTree|StreetLamp|CastLamp/.test(l.name||"")&&(c=l,/RainTree|StreetLamp/.test(l.name)));u++,l=l.parent);if(c){let u=new P;c.getWorldPosition(u);let h=/Lamp/.test(c.name)?.16:.24,f=u.x.toFixed(2)+","+u.z.toFixed(2);r.has(f)||(r.add(f),s.add([u.x-h,0,u.z-h,u.x+h,2.4,u.z+h]))}else{let u=Gb(o);N0(u)&&s.add(u)}}for(let l of o.children)a(l)}}return a(n),s}return i.collision={exterior:t(i.city),rooms:new Map(i.stores.map(n=>[n.id,t(n.room.group)]))},i.collision}function br(i,e=i.indoor?.id||null){return e?i.collision.rooms.get(e):i.collision.exterior}function Wb(i,e,t,n=.2){let s=0,r=1,a=[i.x,i.y,i.z],o=[e.x,e.y,e.z];for(let l=0;l<3;l++){let c=t[l]-n,u=t[l+3]+n,h=o[l]-a[l];if(Math.abs(h)<ms){if(a[l]<c||a[l]>u)return null;continue}let f=(c-a[l])/h,d=(u-a[l])/h;if(f>d&&([f,d]=[d,f]),s=Math.max(s,f),r=Math.min(r,d),s>r)return null}return s>=0&&s<=1?s:null}function Xb(i){let e=i.g.position,t=i.g.scale,n=i.g.rotation.y,s=(i.len>=6?1.08:i.len<3?.69:.96)*t.x,r=(i.len||3.85)*.5*t.z,a=Math.abs(Math.cos(n))*s+Math.abs(Math.sin(n))*r,o=Math.abs(Math.sin(n))*s+Math.abs(Math.cos(n))*r;return[e.x-a,e.y,e.z-o,e.x+a,e.y+(i.len>=6?2.95:1.8)*t.y,e.z+o]}function Th(i,e=null){return i.indoor?[]:[...i.traffic,...i.vehicles].filter(t=>t!==e).map(Xb)}function Eh(i,e,t,n=[],s=.24){let r=t.clone().sub(e),a=r.length();if(a<ms)return{position:e.clone(),distance:0,blocked:!1};let o=1;for(let c of[...qb(i,e,t,s),...n]){let u=Wb(e,t,c,s);u!==null&&(o=Math.min(o,u))}let l=Math.max(0,Math.min(a,o*a-(o<1?.045:0)));return{position:e.clone().addScaledVector(r,l/a),distance:l,blocked:o<1}}function ba(i,e,t=.2,n=[]){return![...i.query(e.x-t,e.z-t,e.x+t,e.z+t),...n].some(s=>Vb(e,s,t))}function Sa(i,e,t,n,s=.3,r=!0){if(!e(i,t,n))return!1;let a=br(i);if(!a)return!0;let o={x:t,y:0,z:n};return![...a.query(t-s,n-s,t+s,n+s),...r?Th(i):[]].some(c=>c[1]<1.25&&c[4]>.4&&t>c[0]-s&&t<c[3]+s&&n>c[2]-s&&n<c[5]+s)}function xd(i,e,t,n=.3,s=!0,r=[]){let a=br(i),o=0,l=[...a?a.query(e-n,t-n,e+n,t+n):[],...s?Th(i):[]];for(let c of l){if(!(c[1]<1.25&&c[4]>.4))continue;let u=Math.min(e-(c[0]-n),c[3]+n-e),h=Math.min(t-(c[2]-n),c[5]+n-t);u>0&&h>0&&(o+=Math.min(u,h))}for(let c of r){let u=Math.hypot(e-c.x,t-c.z),h=n+(c.r||.28);u<h&&(o+=h-u)}return o}function Ah(i,e,t,n){let s=br(i),r=(a,o)=>Sa(i,e,a,o,.36,!1)&&ba(s,new P(a,i.indoor?1.58:1.82,o),.245);if(r(t,n))return{x:t,z:n};for(let a=.2;a<=7;a+=.2){let o=Math.max(12,Math.ceil(2*Math.PI*a/.27));for(let l=0;l<o;l++){let c=l*2*Math.PI/o,u=t+Yb(c)*a,h=n+Kb(c)*a;if(r(u,h))return{x:u,z:h}}}return null}function F0(i,e,t,n,s){if(i.indoor||!s(i,t,n))return!1;let r=br(i),a=e.heading,o=Math.sin(a),l=Math.cos(a),c=e.g.scale,u=.9*c.x,h=1.82*c.z,f=[...r.query(t-3,n-3,t+3,n+3),...Th(i,e)];for(let d of[-u,0,u])for(let p of[-h,0,h]){let x=t+l*d+o*p,g=n-o*d+l*p;if(!s(i,x,g)||f.some(m=>m[1]<1.5&&m[4]>.3&&x>m[0]-.08&&x<m[3]+.08&&g>m[2]-.08&&g<m[5]+.08))return!1}return!0}function _d(i,e,t,n,s,r,a,o,l=!1){let c=i.player.g.position,u=br(i),h=s==="first"&&!r,f=new P(c.x,c.y+(r?1.85:1.58),c.z),d=Th(i,r);if(!ba(u,f,.23,d)){let T=f.clone();e:for(let M of[.23,.42,.65,.9,1.2,1.55])for(let w=0;w<12;w++){let L=w*Math.PI/6,C=T.clone().add(new P(Math.sin(L)*M,Math.min(.3,M*.2),Math.cos(L)*M));if(ba(u,C,.25,d)){f.copy(C);break e}}}let p=r?7:h?0:i.indoor?3.65:4.7,x=r?1.9:i.indoor?.78:1.12+n*1.55,g=new P(f.x-Math.sin(t)*p,f.y+(h?0:x),f.z-Math.cos(t)*p),m=Eh(u,f,g,d,.23);if(!h&&!r&&m.distance<1.6)for(let[T,M]of[[1.2,0],[2.2,0],[1.4,.55],[1.4,-.55],[2.6,.9],[2.6,-.9],[3.2,0]]){let w=t+M,L=new P(f.x-Math.sin(w)*p*.82,f.y+x+T,f.z-Math.cos(w)*p*.82),C=Eh(u,f,L,d,.23);if(C.distance>m.distance+.25&&(m=C,g.copy(L)),m.distance>2.4)break}let _=l?m.distance:Math.min(m.distance,o.distance+(m.distance-o.distance)*Math.min(1,a*7)),v=g.clone().sub(f),y=v.length();e.position.copy(y>ms?f.clone().addScaledVector(v,_/y):f);let E=h||_<.42;i.player.g.visible=!E&&!r,E&&!r&&e.position.copy(f);let S=new P(f.x+Math.sin(t)*(E?7:2.9),f.y+(E?-n*3.5:-.24-n*.42),f.z+Math.cos(t)*(E?7:2.9));return e.lookAt(S),o.distance=_,o.blocked=m.blocked,o.clear=ba(u,e.position,.19,d),o}var Hb,ms,Vs,D0,gd,Vb,qb,Yb,Kb,yd=Mn(()=>{Yn();Hb=5,ms=1e-5,Vs=i=>Math.floor(i/Hb),D0=(i,e)=>i+","+e;gd=class{constructor(){this.boxes=[],this.cells=new Map}add(e){if(!N0(e))return;let t=this.boxes.length;this.boxes.push(e);for(let n=Vs(e[0]);n<=Vs(e[3]);n++)for(let s=Vs(e[2]);s<=Vs(e[5]);s++){let r=D0(n,s),a=this.cells.get(r);a||this.cells.set(r,a=[]),a.push(t)}}query(e,t,n,s){let r=new Set;for(let a=Vs(e);a<=Vs(n);a++)for(let o=Vs(t);o<=Vs(s);o++)for(let l of this.cells.get(D0(a,o))||[])r.add(l);return[...r].map(a=>this.boxes[a])}};Vb=(i,e,t=0)=>i.x>e[0]-t+ms&&i.x<e[3]+t-ms&&i.y>e[1]-t+ms&&i.y<e[4]+t-ms&&i.z>e[2]-t+ms&&i.z<e[5]+t-ms;qb=(i,e,t,n)=>i.query(Math.min(e.x,t.x)-n,Math.min(e.z,t.z)-n,Math.max(e.x,t.x)+n,Math.max(e.z,t.z)+n);Yb=Math.cos,Kb=Math.sin});function wa(i){return new vo({color:0,emissive:16777215,emissiveIntensity:i})}var Rh,k0=Mn(()=>{Yn();Rh=class extends as{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new xt;e.deleteAttribute("uv");let t=new Me({side:Pn}),n=new Me,s=new ii(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new me(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new os(e,n,6),o=new Gt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new me(e,wa(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new me(e,wa(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new me(e,wa(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let h=new me(e,wa(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);let f=new me(e,wa(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let d=new me(e,wa(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}}});var vd,O0=Mn(()=>{vd={"naaw-chikenkadi-purple":{a:2.123,t:[.265,.407,.46,.478,.496,.496,.513,.522,.54,.549,.566,.602,.619,.637,.681,.699,.717,.761,.77,.805,.823,.885,.92,.92,.947,.982,.973,.885,.805,.761,.735,.726,.726,.743,.814,.903,.912,.876,.929,.938,.221],b:[.221,.168,.15,.133,.106,.106,.097,.035,.044,.062,.062,.062,.053,.053,.053,.053,.053,.053,.044,.044,.053,.053,.053,.053,.053,.053,.053,.053,.053,.053,.053,.053,.053,.053,.053,.053,.053,.018,.062,.08,.133]},"naaw-kantha-blue":{a:2.37,t:[.229,.373,.415,.441,.458,.466,.483,.492,.517,.534,.551,.576,.619,.653,.686,.72,.737,.771,.805,.822,.881,.907,.949,.966,1,1,.966,.907,.847,.805,.771,.746,.737,.754,.814,.864,.898,.898,.839,.653,.254],b:[.178,.093,.068,.068,.059,.051,.076,.11,.034,.102,.102,.068,.093,.076,.059,.059,.059,.059,.076,.076,.076,.076,.076,.076,.051,.051,.051,.076,.076,.034,.042,.051,.034,.034,.034,.025,.034,.017,0,0,.144]},"naaw-kantha-chocolate-brown":{a:1.984,t:[.22,.407,.455,.472,.488,.504,.512,.528,.545,.569,.593,.61,.65,.675,.691,.724,.748,.78,.797,.829,.854,.894,.911,.943,.967,1,.951,.878,.724,.691,.675,.675,.675,.707,.797,.829,.854,.837,.724,.553,.179],b:[.22,.187,.163,.138,.13,.041,.065,.073,.098,.089,.089,.081,.081,.081,.073,.073,.073,.081,.081,.081,.081,.081,.081,.081,.081,.081,.081,.081,.081,.081,.081,.081,.081,.081,.057,.033,.081,.089,.089,.114,.171]},"naaw-kantha-olive-green":{a:2.257,t:[.232,.384,.438,.455,.482,.491,.5,.509,.527,.536,.571,.589,.607,.643,.679,.714,.732,.777,.795,.83,.857,.866,.938,.929,.964,.991,.938,.848,.768,.732,.696,.679,.688,.714,.804,.875,.893,.893,.857,.625,.161],b:[.214,.071,.08,.08,.062,.045,.027,.018,.018,.009,.009,0,0,0,0,0,0,0,0,0,0,.009,.009,.009,.009,0,0,0,0,0,0,0,0,0,0,0,.009,.018,.027,.054,.107]},"naaw-kantha-tan":{a:1.983,t:[.235,.435,.452,.461,.487,.496,.504,.522,.53,.565,.591,.617,.652,.67,.696,.73,.765,.783,.835,.843,.878,.896,.939,.974,1,.974,.93,.843,.704,.687,.67,.661,.678,.739,.826,.835,.852,.835,.713,.522,.148],b:[.191,.122,.104,.026,.052,.052,.07,.07,.061,.061,.061,.052,.052,.052,.052,.052,.052,.052,.061,.061,.061,.061,.061,.061,.061,.061,.061,.061,.061,.052,.052,.052,.052,.052,.052,.052,.017,.061,.061,.078,.113]},"naaw-neelkanth":{a:2.052,t:[.256,.383,.414,.429,.429,.444,.459,.474,.489,.511,.526,.549,.571,.617,.654,.677,.82,.835,.992,.895,.857,.857,.887,.895,.895,.91,.925,.917,.729,.707,.692,.692,.714,.812,.85,.857,.872,.857,.774,.586,.188],b:[.18,.068,.09,.09,.008,.03,.06,.06,.053,.053,.045,.045,.045,.045,.045,.053,.045,.053,.053,.053,.053,.053,.053,.053,.053,.053,.053,.06,.06,.06,.06,.06,.06,.06,.068,.068,.068,.045,.03,.105,.135]},"naaw-rooh":{a:2.062,t:[.268,.362,.417,.433,.449,.449,.457,.472,.488,.496,.52,.543,.575,.606,.638,.661,.693,.717,.748,.787,.811,.85,.89,.913,.945,.992,.961,.921,.85,.724,.693,.661,.669,.693,.74,.811,.835,.843,.811,.63,.197],b:[.181,.039,.047,.047,.055,.055,.047,.039,.031,.024,.008,.008,.008,0,0,0,0,0,0,0,0,0,.008,.008,.008,.008,.008,.016,.016,.016,.024,.024,.024,.024,.024,.031,.031,.039,.047,.039,.134]},"naaw-zari-denim":{a:2.142,t:[.232,.393,.464,.482,.509,.5,.518,.527,.536,.554,.571,.607,.625,.643,.679,.705,.723,.759,.777,.812,.83,.884,.929,.929,.955,.991,.982,.884,.804,.768,.741,.732,.741,.759,.839,.92,.92,.884,.938,.946,.152],b:[.232,.188,.152,.134,.125,.107,.098,.036,.054,.054,.054,.062,.062,.062,.062,.054,.054,.054,.054,.054,.062,.054,.062,.062,.062,.054,.054,.054,.054,.054,.054,.054,.054,.054,.054,.054,.036,0,.071,.089,.125]},"naaw-zari-mocha-brown":{a:2.188,t:[.279,.405,.459,.486,.495,.495,.514,.523,.541,.559,.577,.613,.622,.658,.676,.712,.739,.766,.793,.811,.847,.901,.928,.928,.946,.982,.991,.91,.802,.766,.748,.739,.739,.757,.811,.91,.928,.892,.973,.955,.126],b:[.243,.18,.153,.135,.117,.099,.09,.036,.045,.063,.054,.045,.045,.036,.036,.036,.027,.027,.027,.036,.036,.036,.036,.036,.036,.036,.036,.036,.036,.036,.036,.036,.036,.045,.045,.045,.027,0,.063,.081,.126]},"naaw-zari-red":{a:2.076,t:[.385,.419,.47,.504,.513,.513,.521,.538,.547,.564,.573,.615,.632,.658,.692,.718,.752,.769,.812,.829,.863,.915,.94,.949,.966,1,.949,.872,.803,.778,.752,.752,.761,.778,.855,.949,.949,.923,.957,.966,.932],b:[.291,.197,.179,.162,.137,.017,.043,.068,.068,.077,.085,.077,.085,.085,.077,.077,.077,.077,.077,.077,.077,.077,.077,.077,.077,.077,.077,.077,.077,.077,.077,.077,.077,.077,.085,.06,.06,.043,.034,.111,.162]}}});function Zb(i){if(!bd.has(i)){let e=jb.load("assets/naaw/tex/"+i+".jpg");e.colorSpace=dt,e.anisotropy=8,bd.set(i,new Me({map:e,roughness:.68,metalness:0}))}return bd.get(i)}function Jb(i){if(Md.has(i))return Md.get(i);let e=vd[i],t=e.t.length-1,n=30,s=1,r=1/e.a,a=.37*s,o=Math.min(...e.b),l=[],c=[],u=[],h=m=>m.map((_,v)=>(m[Math.max(0,v-1)]+2*_+m[Math.min(m.length-1,v+1)])/4),f=h(e.t),d=h(e.b);for(let m=0;m<=t;m++){let _=m/t,v=f[m],y=d[m],E=Math.max(.004,(v-y)/2)*r,S=((v+y)/2-o)*r,T=Math.abs(2*_-1),M=Math.pow(Math.max(0,1-Math.pow(T,3.2)),1/3.2),w=1+.1*Math.cos((_-.3)*Math.PI*1.4)-.08*Math.max(0,_-.7),L=a*.5*M*w;for(let C=0;C<=n;C++){let N=C/n*Math.PI*2,k=Math.cos(N),H=Math.sin(N),O=S+E*Math.sign(H)*Math.pow(Math.abs(H),.5),G=(O-(S-E))/(2*E||1),V=L*(1-.38*Math.max(0,G-.4))*Math.sign(k)*Math.pow(Math.abs(k),.42);l.push(V,O,(.5-_)*s);let J=Math.min(v-.035,Math.max(y+.02,O/r+o));c.push(Math.min(.985,Math.max(.015,_)),J)}}for(let m=0;m<t;m++)for(let _=0;_<n;_++){let v=m*(n+1)+_,y=v+n+1;u.push(v,y,v+1,y,y+1,v+1)}let p=new Et;p.setAttribute("position",new $e(l,3)),p.setAttribute("uv",new $e(c,2)),p.setIndex(u),p.computeVertexNormals();let x=Math.round(.74*t),g=(f[x]-o)*r-.012;return p.userData.collar={y:g,z:(.5-.74)*s,len:.3*s,w:a*.3},Md.set(i,p),p}function gs(i,e=.3){let t=Jb(i),n=new me(t,Zb(i));n.scale.setScalar(e),n.castShadow=!0,n.receiveShadow=!0,n.userData.naaw=i;let s=t.userData.collar,r=new me(Qb,$b);return r.rotation.x=-Math.PI/2,r.position.set(0,s.y,s.z),r.scale.set(s.w,s.len/2,1),r.userData.noCollider=!0,n.add(r),n}function Ch(i,e=.34){let t=new Ge,n=gs(i,e),s=gs(i,e);return n.position.set(-e*.2,0,e*.06),s.position.set(e*.2,0,-e*.06),s.scale.x*=-1,t.add(n,s),t.userData.naaw=i,t}function Ea(i,e){if(i?.legs){for(let[t,n]of i.legs.entries()){let s=n.knee;if(!s)continue;if(s.userData.naawShoe){let a=s.userData.naawShoe,o=gs(e,.27);o.position.copy(a.position),o.scale.x*=Math.sign(a.scale.x),s.remove(a),s.add(o),s.userData.naawShoe=o;continue}s.traverse(a=>{a.isMesh&&a!==s.userData.naawShoe&&(Array.isArray(a.material)?a.material:[a.material]).some(l=>/Shoe tint|EVA sole/i.test(l.name||""))&&(a.visible=!1)});let r=gs(e,.27);r.position.set(0,-.456,.044),t===1&&(r.scale.x*=-1),s.add(r),s.userData.naawShoe=r}i.naawSlug=e}}var Sd,Md,bd,jb,$b,Qb,Vo=Mn(()=>{Yn();O0();Sd=Object.keys(vd),Md=new Map,bd=new Map,jb=new Fn;$b=new Me({color:2827553,roughness:.9}),Qb=new cs(1,28)});function Oe(i,e,t,n,s,r,a=1,o=1,l=1,c=!0){let u=new me(e,t);return u.position.set(n,s,r),u.scale.set(a,o,l),u.castShadow=c,u.receiveShadow=!0,i.add(u),u}function q(i,e,t,n,s,r,a,o,l=!0){return Oe(i,Ad,e,t,n,s,r,a,o,l)}function Bt(i,e,t,n,s,r,a,o,l=!0){return Oe(i,tS,e,t,n,s,r,a,o,l)}function yt(i,e,t,n,s,r,a,o=!0){return Oe(i,nS,e,t,n,s,r,a,r,o)}function Aa(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e;let s=n.getContext("2d");t(s,i,e);let r=new In(n);return r.colorSpace=dt,r.anisotropy=4,r}function Sr(i,e){let t=Aa(256,256,(n,s,r)=>{n.fillStyle=i,n.fillRect(0,0,s,r);for(let a=0;a<13e3;a++){let o=_t(0,s),l=_t(0,r),c=Ta()<.5?"0,0,0":"255,255,255";n.fillStyle="rgba("+c+","+_t(.015,.15)+")",n.fillRect(o,l,_t(1,4),_t(1,3))}if(e==="tile"){n.strokeStyle="#665e544b",n.lineWidth=1;for(let a=0;a<=256;a+=32){n.beginPath(),n.moveTo(0,a),n.lineTo(256,a),n.stroke();for(let o=0;o<=256;o+=64){let l=o+(a%64?32:0);n.beginPath(),n.moveTo(l,a),n.lineTo(l,a+32),n.stroke()}}}});return t.wrapS=t.wrapT=Rn,t}function rS(i,e,t="#e9b962",n="#22251e"){return Aa(640,192,(s,r,a)=>{s.fillStyle=t,s.fillRect(0,0,r,a),s.fillStyle=n,s.textAlign="center",s.textBaseline="middle",s.font="bold 54px system-ui",s.fillText(i,r/2,71,r-20),s.font="bold 25px system-ui",s.fillText(e,r/2,136,r-20)})}function qt(i,e,t,n,s,r,a,o,l=0,c,u){if(a>=2.5&&o>=.3&&Mr("SignBoard")){let d=Dt("SignBoard",i,n-Math.sin(l)*.095,s,r-Math.cos(l)*.095,1,l);d.scale.set(a/6.2,o/.82,.65),d.userData.noCollider=!0}let h=new jt({map:rS(e,t,c,u)}),f=new me(new Xt(a,o),h);return f.position.set(n,s,r),f.rotation.y=l,i.add(f),f}function cn(i,e,t,n,s,r,a,o,l,c=1){{let m=t+c*(s/2);o&&aS.some(([_,v])=>Math.abs(_-e)<n/2+6&&Math.abs(v-m)<3.5)&&(o=null,l=null)}let u=a===1?"OfficeFloor":a===2?"ChawlFloor":"ApartmentFloor";if(Mr(u)){let m=new Ge;m.position.set(e,0,t),m.userData.building=!0,i.add(m);let _=Math.max(2,Math.round(r/3.2)),v=r/_;for(let E=0;E<_;E++)Dt(E===0?"OfficeFloor":u,m,0,E*v,0,1,c<0?Math.PI:0).scale.set(n/16,v/3.2,s/20);let y=Dt("RoofServices",m,0,r,0);if(y&&y.scale.set(n/16,1,s/20),Td.push({x:e,z:t,w:n+.36,d:s+.36}),o){let E=t+c*(s/2+.46);qt(i,o,l,e,2.38,E,Math.min(n-1.15,8.5),.76,c===1?0:Math.PI,"#2d3e3b","#f1dfbd")}return m}let h=ge(a===1?11188666:a===2?10916735:13747376),f=ge(8356989),d=Xo[a],p=new me(new xt(n,r,s),[h,h,f,f,d,d]);p.position.set(e,r/2,t),p.castShadow=!0,p.receiveShadow=!0,i.add(p),Td.push({x:e,z:t,w:n+.4,d:s+.4});let x=t+c*(s/2+.05),g=ge(a===1?13489619:a===2?10650989:13482143);q(i,g,e,.52,x,n,1.04,.23);for(let m=3.5;m<r-.8;m+=3.15)if(q(i,g,e,m,x+c*.15,n,.15,.4,!1),a!==3)for(let _=-n/2+1.8;_<n/2-.8;_+=3.9)q(i,g,e+_,m-.18,x+c*.4,2.8,.12,.7,!1),q(i,hn,e+_,m+.22,x+c*.67,2.7,.045,.08,!1);for(let m=-n/2+1.3;m<n/2;m+=4.8)q(i,g,e+m,r/2,x+c*.14,.2,r,.35,!1);if(o&&(q(i,ge(2637363),e,2.2,x+c*.26,Math.min(n-1,9),1.06,.28),qt(i,o,l,e,2.2,x+c*.415,Math.min(n-1.15,8.7),.92,c===1?0:Math.PI,a===1?"#c9ded6":"#efd5a1","#22372a"),q(i,Ca,e,.95,x+c*.17,1.7,1.9,.1,!1)),a===3){q(i,ge(7162168),e,2.7,x+c*.85,n,.16,1.7);for(let m=-n/2+.5;m<n/2;m+=1.4)q(i,ge(16767114),e+m,2.71,x+c*.85,.65,.19,1.7,!1)}return a!==1&&(yt(i,ge(4215370),e+n/3,r+.6,t,1.05,1.2),q(i,g,e-n/3,r+.45,t,2,.9,2)),p}function Ih(i,e,t){Dt("StreetLamp",i,e,0,t)||(yt(i,hn,e,2.8,t,.075,5.6),q(i,hn,e,5.56,t+.54,.12,.12,1.2),q(i,We(16772028,{emissive:16768902,emissiveIntensity:.35}),e,5.43,t+1.08,.45,.12,.7,!1))}function Ph(i,e,t,n=1){if(!Dt("RainTree",i,e,0,t,n,Ta()*Math.PI*2)){yt(i,sS,e,1.2*n,t,.15*n,2.4*n);for(let s=0;s<9;s++)Bt(i,Ed(Dh),e+_t(-.85,.85)*n,2.65*n+_t(-.15,.9)*n,t+_t(-.85,.85)*n,_t(.52,.91)*n,_t(.53,.94)*n,_t(.53,.91)*n)}}function wd(i,e,t,n=0){let s=Dt("Bench",i,e,.24,t,1,n);if(s)return s;let r=new Ge;r.position.set(e,0,t),r.rotation.y=n,i.add(r);let a=ge(7824714);q(r,a,0,.53,0,2,.13,.58),q(r,a,0,.95,-.25,2,.44,.12);for(let o of[-.7,.7])q(r,hn,o,.25,0,.13,.5,.5)}function oS(i,e,t){let n=Dt("VendorCart",i,e,.24,t,1,Math.PI);if(n)return qt(n,"ANITA TAI","CHAI \u2022 VADA PAV",0,2.17,.8,2.57,.42,0,"#633e31","#f1d7a4"),n;let s=new Ge;s.position.set(e,0,t),i.add(s),q(s,ge(5390387),0,.65,0,2.7,1.3,1.1),q(s,ge(10976069),0,1.39,0,3,.12,1.4);for(let r of[-1.25,1.25])for(let a of[-.5,.5])yt(s,hn,r,2,a,.04,1.4);q(s,ge(9195584),0,2.65,0,3.2,.13,1.7),qt(s,"ANITA TAI","CHAI \u2022 VADA PAV",0,2.34,-.84,2.8,.49,Math.PI,"#ead195","#35291d");for(let r=0;r<6;r++)yt(s,ge(11451321,.28,.64),-1+r*.4,1.55,.1,.11,.26);return s}function Lh(i,e=0,t=2370600){let n=Go(e===0?"Taxi":e===2?"SUV":"Sedan",i,t);if(n)return n;let s=new Ge;i.add(s);let r=ge(t,.38,.4),a=ge(1448215),o=ge(9148562,.4,.7),l=ge(16105270,.45,.3),c=We(2637640,{roughness:.2,metalness:.5}),u=e===0;Oe(s,et,r,0,.53,0,1.7,.72,3.6),Oe(s,et,u?l:r,0,1.14,-.2,1.52,.72,1.88),Oe(s,et,c,0,1.22,.73,1.34,.42,.055),Oe(s,et,c,0,1.22,-1.13,1.33,.42,.055);for(let h of[-.768,.768])Oe(s,et,c,h,1.2,-.22,.04,.4,1.55),q(s,u?l:r,h,1.22,-.22,.05,.43,.06,!1),q(s,hn,h,.68,.48,.05,.06,.2,!1);u&&(q(s,l,0,1.58,-.2,.57,.13,.3),qt(s,"TAXI","",0,1.59,-.35,.57,.13,Math.PI,"#ffda58","#151c16"));for(let h of[-.83,.83])for(let f of[-1.17,1.17]){let d=yt(s,a,h,.33,f,.33,.22);d.rotation.z=Math.PI/2;let p=yt(s,o,h+(h>0?.13:-.13),.33,f,.14,.02,!1);p.rotation.z=Math.PI/2}for(let h of[-.55,.55])q(s,qo,h,.61,1.82,.32,.2,.035,!1),q(s,ge(11613222),h,.63,-1.82,.25,.17,.035,!1);return q(s,hn,0,.27,1.83,1.55,.13,.08,!1),q(s,hn,0,.27,-1.83,1.55,.13,.08,!1),s}function xs(i,e={}){let t=L0(i,e,_t(0,6),e.height||_t(.94,1.09));if(t)return Ea(t,e.naaw||Sd[eS++%Sd.length]),t;let n=new Ge;i.add(n);let s=ge(e.skin||11827025),r=ge(e.hair||2105886),a=ge(e.shirt||4678507),o=ge(e.pants||4015944),l=ge(e.shoe??[1976387,11024947,9788220,4928624,3227730,14273974][Math.floor(Ta()*6)]),c=ge(15196111),u=ge(3157288),h=e.build||1,f=new Ge;f.position.y=.92,n.add(f),Bt(f,o,0,0,0,.21*h,.14,.12);let d=new yo([new ie(.11,0),new ie(.169,.055),new ie(.176,.16),new ie(.187,.29),new ie(.221,.42),new ie(.22,.5),new ie(.176,.54),new ie(.082,.57),new ie(.069,.58)],24),p=new me(d,a);p.scale.set(h,1,.73),p.position.set(0,.015,0),p.castShadow=!0,f.add(p),yt(f,s,0,.62,0,.071,.13);let x=new Ge;x.position.set(0,.785,0),f.add(x),Bt(x,s,0,0,0,.118,.155,.116),Bt(x,s,0,-.068,.032,.093,.08,.1);let g=Oe(x,new Sn(1,14,8,0,Math.PI*2,0,Math.PI*.58),r,0,.045,-.007,.123,.12,.122);g.rotation.y=.4,e.hairLong&&(Bt(x,r,0,-.02,-.075,.13,.18,.069),Bt(x,r,0,-.17,-.086,.1,.17,.062));for(let S of[-.105,.105])Bt(x,s,S,-.01,0,.031,.051,.029);let m=[];for(let S of[-.045,.045])m.push(Bt(x,c,S,.01,.103,.025,.013,.013,!1)),m.push(Bt(x,u,S,.01,.115,.011,.012,.006,!1)),q(x,r,S,.036,.108,.043,.008,.006,!1);Bt(x,s,0,-.021,.12,.023,.033,.032,!1);let _=Bt(x,ge(7948344),0,-.067,.105,.041,.009,.011,!1);e.beard&&Bt(x,r,0,-.09,.025,.083,.047,.08,!1);let v=[],y=[];for(let S of[-1,1]){let T=new Ge;T.position.set(S*.112*h,-.015,0),f.add(T);let M=Oe(T,Wo,o,0,-.21,0,.165,.205,.17),w=new Ge;w.position.y=-.41,T.add(w),Oe(w,Wo,o,0,-.175,0,.132,.18,.14),Bt(w,l,0,-.377,.07,.084,.07,.145),v.push({thigh:T,knee:w});let L=new Ge;L.position.set(S*.214*h,.48,0),f.add(L),L.rotation.z=S*.045,Oe(L,Wo,a,0,-.09,0,.115,.105,.12),Oe(L,Wo,s,0,-.22,0,.09,.1,.094);let C=new Ge;C.position.y=-.28,L.add(C),Oe(C,Wo,s,0,-.105,0,.088,.115,.091),Bt(C,s,0,-.235,0,.053,.076,.038),y.push({shoulder:L,elbow:C})}if(e.bag){Oe(f,et,ge(3488043),0,.32,-.16,.26,.38,.17);for(let S of[-1,1])Oe(f,et,hn,S*.12,.32,.12,.035,.42,.024,!1)}let E=e.height||_t(.94,1.09);return n.scale.setScalar(E),{g:n,hip:f,head:x,legs:v,arms:y,shoeMat:l,eyes:m,mouth:_,phase:_t(0,6),walk:0,opts:e}}function Yo(i,e,t,n=!1){let s=Math.min(1.35,e/2.1);i.walk+=(s-i.walk)*Math.min(1,t*7);let r=Math.min(1,i.walk),a=Math.max(0,i.walk-1)/.35;i.phase+=t*(e>.05?3+e*2.2:1.6),i.idle=(i.idle||0)+t;let o=i.phase;for(let l=0;l<2;l++){let c=l?-1:1,u=o+(l?Math.PI:0),h=Math.sin(u);i.legs[l].thigh.rotation.x=h*(.48+.22*a)*r-.04*a,i.legs[l].knee.rotation.x=r*(.08+(.62+.5*a)*Math.max(0,Math.sin(u-1.2)))+(1-r)*.03,i.arms[l].shoulder.rotation.x=-h*(.42+.25*a)*r+(1-r)*Math.sin(i.idle*1.3+l)*.02,i.arms[l].elbow.rotation.x=-(.18+.55*a+Math.max(0,-h)*.25*r),i.arms[l].shoulder.rotation.z=c*(.06+.03*a)+(1-r)*c*.02}i.hip.position.y=.92+Math.abs(Math.cos(o))*r*.032-.015*a+(1-r)*Math.sin(i.idle*1.6)*.004,i.hip.rotation.y=Math.sin(o)*.09*r,i.hip.rotation.x=.05*a+.02*r,i.hip.position.x=Math.sin(o)*r*.014+(1-r)*Math.sin(i.idle*.4)*.012,i.hip.rotation.z=(1-r)*Math.sin(i.idle*.4)*.012,i.head.rotation.z=n?Math.sin(o*.38)*.044:Math.sin(i.idle*.23)*.02,i.head.rotation.x=n?Math.sin(o*.69)*.04:-.03*a,i.head.rotation.y=n?Math.sin(i.idle*.7)*.08:r<.1?Math.sin(i.idle*.31+i.phase*.01)*.35*Math.max(0,Math.sin(i.idle*.11)):0,i.mouth&&(i.mouth.scale.y=i.blender?n?1+Math.abs(Math.sin(o*3.7))*1.7:1:n?.009+Math.abs(Math.sin(o*3.7))*.016:.009);for(let l of i.eyes||[])l.visible=!(i.idle%4.3<.12);if(n){let l=i.arms[1];l.shoulder.rotation.x=-.35+Math.sin(o*.65)*.18,l.elbow.rotation.x=-.75+Math.sin(o*1.1)*.2,l.shoulder.rotation.z=-.12}if(i.shake>0){i.shake-=t;let l=i.arms[1],c=i.shake;l.shoulder.rotation.x=-.95+Math.sin(c*22)*.09,l.elbow.rotation.x=-.45,l.shoulder.rotation.z=-.05}}function G0(i){let e=new Ge;i.add(e);let t=Sr("#9e9789","dirt");t.repeat.set(32,24);let n=new me(new Xt(190,144),We(12104354,{map:t}));n.rotation.x=-Math.PI/2,n.receiveShadow=!0,e.add(n);let s=Sr("#575b56");s.repeat.set(30,3);let r=We(8816775,{map:s,bumpMap:s,bumpScale:.022,roughness:.79});q(e,r,0,.015,0,172,.04,14.8,!1),q(e,r,0,.02,0,14.8,.05,130,!1);let a=Sr("#bbb1a0","tile");a.repeat.set(28,2);let o=We(12695720,{map:a,bumpMap:a,bumpScale:.018,roughness:.87});for(let d of[-9,9])q(e,o,0,.125,d,170,.23,3.7,!1),q(e,B0,0,.23,d>0?7.2:-7.2,170,.22,.24,!1);for(let d of[-9,9])q(e,o,d,.125,0,3.7,.23,130,!1),q(e,B0,d>0?7.2:-7.2,.23,0,.24,.22,130,!1);for(let d=-78;d<82;d+=8)Math.abs(d)>10&&q(e,z0,d,.05,0,3.5,.015,.13,!1);for(let d=-57;d<60;d+=8)Math.abs(d)>10&&q(e,z0,0,.05,d,.13,.015,3.5,!1);for(let d of[-8.5,8.5])for(let p=-5.9;p<=6.2;p+=1.3)q(e,qo,d,.06,p,2.6,.015,.65,!1);for(let d of[-8.5,8.5])for(let p=-5.9;p<=6.2;p+=1.3)q(e,qo,p,.06,d,.65,.015,2.6,!1);cn(e,-47,-24,17,24,26,1,"SEA VIEW","RESIDENCE",1),cn(e,-67,-24,15,24,16,0,"WESTSIDE","RESIDENCE",1),cn(e,-25,-24,17,24,14,0,"BANDRA MARKET","BAKERY & GROCERIES",1),cn(e,31,-22,18,20,17,0,"SHANTI","APARTMENTS",1),cn(e,52,-24,16,24,25,1,"LOTUS","OFFICE ANNEX",1),cn(e,69,-24,13,24,21,1,"LOTUS OFFICE","ACCOUNTS",1),cn(e,-45,23,20,20,9.5,2,"GANESH CHAWL","COMMUNITY HOUSING",-1),cn(e,-66,23,16,22,12,2,"SHREE SADAN","LOCAL HOMES",-1),cn(e,-25,22,14,19,13,3,"DADAR BAZAAR","FRESH PRODUCE",-1),cn(e,23,23,14,22,8,3,"RAFIQ STORE","GENERAL & PROVISIONS",-1),cn(e,46,26,20,28,27,1,"BKC STUDIO","CREATIVE OFFICE",-1),cn(e,70,25,17,26,16,0,"MUMBAI PLAZA","LOCAL SHOPS",-1),cn(e,-46,-50,19,18,18,0,null,null,1),cn(e,-22,-50,18,19,10,2,null,null,1),cn(e,43,-51,16,18,26,1,null,null,1),cn(e,66,-50,15,20,31,1,null,null,1),cn(e,-47,49,20,17,10,2,null,null,-1),cn(e,-23,49,15,18,13,2,null,null,-1),cn(e,46,51,21,18,21,1,null,null,-1),cn(e,68,51,16,18,16,0,null,null,-1),q(e,ge(6649424),18,.16,-39,11,.3,24,!1);for(let d of[-29,-35,-43,-49])Ph(e,14,d,1.05),Ph(e,23,d,.85);wd(e,19,-31,Math.PI/2),wd(e,19,-45,-Math.PI/2);let l=ge(12364424);q(e,l,12,.09,36,6,.18,9);for(let d of[32,40])for(let p of[9.4,14.6])yt(e,hn,p,2,d,.09,3.2);q(e,ge(8608838),12,3.7,36,7,.19,10),qt(e,"MUMBAI LOCAL","SUBURBAN RAILWAY",12,3.3,31,5.8,1,Math.PI,"#f0d5a0","#2d3327");let c=new me(new Xt(60,170),We(5936795,{roughness:.4,metalness:.17}));c.rotation.x=-Math.PI/2,c.position.set(-112,-.09,0),e.add(c),q(e,iS,-83,.42,0,.7,.84,128,!1);for(let d=-56;d<60;d+=6)q(e,hn,-83,1.02,d,.12,.7,.12,!1);q(e,hn,-83,1.35,0,.1,.1,128,!1);for(let d=-75;d<=76;d+=13)Math.abs(d)>8&&(Ih(e,d,-7.7),Ih(e,d,7.7),d%2===0?Ph(e,d,-10.25,.75):Ph(e,d,10.35,.8));for(let d of[-51,-38,-25,23,35,49])Ih(e,-7.8,d),Ih(e,7.8,d);oS(e,-22,12.55);for(let d of[-70,-15,38,72])wd(e,d,10.4,Math.PI);for(let d of[-64,-31,16,56]){let p=Lh(e,1,Ed([11514541,5930629,8088912,7092544]));p.position.set(d,.22,5.4),p.rotation.y=Math.PI/2}for(let d=0;d<24;d++){let p=d%3,x=p===0?_t(-77,85):p===1?_t(93,112):_t(-74,88),g=p===0?_t(-97,-81):p===1?_t(-63,61):_t(79,104),m=_t(8,17),_=_t(5,13),v=_t(17,51),y=Dt(d%3===1?"OfficeFloor":"ApartmentFloor",e,x,0,g);y?(y.scale.set(m/16,v/3.2,_/20),y.userData.noCollider=!0,y.traverse(E=>{E.isMesh&&(E.castShadow=!1)})):(q(e,Xo[d%3],x,v/2,g,m,v,_,!1),q(e,cS(),x,v+.4,g,m*.9,.8,_*.9,!1))}for(let d of Vt){let p=new me(new Fs(.51,.68,32),new jt({color:d.kind==="home"?16760180:d.kind==="work"?9365414:15853995,side:ln,transparent:!0,opacity:.9}));p.rotation.x=-Math.PI/2,p.position.set(d.x,.275,d.z),e.add(p)}let u=[];for(let d=0;d<7;d++){let p=Lh(e,d%3===2?1:0,d%3===2?Ed([10268585,9259329,3563885]):2567721);u.push({g:p,axis:d===6?"z":"x",dir:d%2===0?1:-1,u:-75+d*23,speed:3.4+d*.38,lane:d%2===0?-3.25:3.25})}let h=lS.map((d,p)=>{let[x,g,m,_,v,y,E,S]=d,T=xs(e,{shirt:v,pants:y,skin:E,hairLong:S,beard:p===1||p===10,bag:p%4===3,build:_t(.86,1.15),height:_t(.94,1.06)});return T.g.position.set(m,.24,_),T.g.rotation.y=p%2?Math.PI/2:-Math.PI/2,{...T,id:"npc"+p,name:x,role:g,baseX:m,baseZ:_,route:p<3||[4,5,7,8].includes(p)?0:_t(3,10),pace:_t(.56,1.14),direction:p%2?1:-1,wait:_t(0,4),say:"",sayUntil:0,talkPartner:null,talking:!1,seed:p}}),f=xs(i,{shirt:4812389,pants:3226950,skin:11959895,bag:!0,height:1.06,build:1.05});return f.g.position.y=.24,{city:e,traffic:u,npcs:h,player:f,buildingRects:Td}}function cS(){return H0||(H0=ge(8753036))}function Ko(i,e,t){if(Math.abs(e)>82||Math.abs(t)>61)return!1;for(let n of i)if(Math.abs(e-n.x)<n.w/2+.4&&Math.abs(t-n.z)<n.d/2+.4)return!1;return!0}var eS,Ta,_t,Ed,ge,We,Ad,et,tS,nS,Wo,Ra,Ca,hn,iS,B0,z0,qo,sS,Dh,Xo,Vt,Td,aS,lS,H0,jo=Mn(()=>{Yn();Ma();Vo();fd();eS=0,Ta=(()=>{let i=343290;return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296})(),_t=(i,e)=>i+Ta()*(e-i),Ed=i=>i[Math.floor(Ta()*i.length)],ge=(i,e=.86,t=0)=>new Me({color:i,roughness:e,metalness:t}),We=(i,e={})=>new Me({color:i,roughness:.86,...e}),Ad=new xt(1,1,1),et=new Ti(1,1,1,2,.12),tS=new Sn(1,20,14),nS=new Zt(1,1,1,10),Wo=new ls(.5,1,8,14);Ra=We(5207935,{metalness:.5,roughness:.23}),Ca=We(2902352,{metalness:.5,roughness:.32}),hn=ge(3357494,.5,.5),iS=ge(11905686),B0=ge(10065547),z0=ge(16765806),qo=ge(15986138),sS=ge(5391158),Dh=[ge(5467965),ge(6653258),ge(3497278)],Xo=[We(12891037),We(10399667),We(11178363),We(11838350)];for(let i=0;i<4;i++){let e=Aa(512,512,(t,n,s)=>{let r=["#b9a78e","#8faaa9","#a38c75","#c29c6d"][i];t.fillStyle=r,t.fillRect(0,0,n,s);for(let a=0;a<7e3;a++)t.fillStyle=Ta()<.5?"rgba(33,30,25,.055)":"rgba(245,239,221,.07)",t.fillRect(_t(0,n),_t(0,s),_t(1,5),_t(1,6));for(let a=0;a<4;a++){let o=a*128+12;t.fillStyle=i===1?"#c4d1c8":"#bdb0a0",t.fillRect(0,o+89,n,8),t.fillStyle="#8e8170",t.fillRect(0,o+98,n,4);for(let l=0;l<4;l++){let c=l*128+19;t.fillStyle=i===1?"#455c68":"#625c53",t.fillRect(c-5,o-5,100,83);let u=t.createLinearGradient(c,o,c+91,o+72);u.addColorStop(0,"#99aead"),u.addColorStop(.35,"#5b737a"),u.addColorStop(1,"#303f45"),t.fillStyle=u,t.fillRect(c,o,90,73),t.fillStyle="#2d403d",t.fillRect(c+43,o,4,73),t.fillRect(c,o+40,90,3),t.strokeStyle="#8b9a91",t.strokeRect(c,o,90,73),i===2&&(a+l)%3===0&&(t.fillStyle=["#b17b75","#cdb482","#758e8a"][l%3],t.fillRect(c+7,o+52,40,31),t.fillStyle="#c1af98",t.fillRect(c+57,o+60,29,13))}}});e.anisotropy=4,Xo[i].map=e,Xo[i].color.set(16777215),Xo[i].needsUpdate=!0}Vt=[{id:"luxHome",x:-47,z:-11.2,label:"Sea View Residence",sub:"Bandra West \xB7 home",kind:"home",path:"lux",district:"Bandra West"},{id:"midHome",x:31,z:-11.2,label:"Shanti Apartments",sub:"Andheri \xB7 home",kind:"home",path:"mid",district:"Andheri"},{id:"poorHome",x:-45,z:11.2,label:"Ganesh Chawl",sub:"Dharavi \xB7 home",kind:"home",path:"poor",district:"Dharavi"},{id:"luxWork",x:46,z:11.2,label:"BKC Studio",sub:"Brand agency",kind:"work",path:"lux",district:"BKC"},{id:"midWork",x:64,z:-11.2,label:"Lotus Office",sub:"Office & accounts",kind:"work",path:"mid",district:"Lower Parel"},{id:"poorWork",x:22,z:11.2,label:"Rafiq General Store",sub:"Shop & deliveries",kind:"work",path:"poor",district:"Dadar"},{id:"chai",x:-22,z:11.2,label:"Anita Tai\u2019s Chai",sub:"Chai \xB7 vada pav \xB7 thali",kind:"food",district:"Dadar"},{id:"park",x:20,z:-33,label:"Community Park",sub:"Rest and fresh air",kind:"park",district:"Andheri"},{id:"seafront",x:-76,z:3,label:"Sea promenade",sub:"Marine Drive-inspired",kind:"park",district:"Mumbai seafront"},{id:"station",x:12,z:35,label:"Dadar Local Station",sub:"Board a local \xB7 \u20B915",kind:"travel",district:"Dadar"},{id:"andheriStation",x:10.8,z:-36,label:"Andheri Local Station",sub:"Board a local \xB7 \u20B915",kind:"travel",district:"Andheri"}],Td=[],aS=[[-25,-10.4],[52,-10.4],[-66,-10.6],[14.5,11.4],[70,-10.5],[70,11.1],[-65,11.4],[-25,11.25]];lS=[["Anita Tai","Tea stall owner",-22,10.2,13083740,6053200,11037513,!0],["Rafiq","General store owner",22,10.1,14800574,5332051,9856323,!1],["Meera","Office manager",46,10.1,10926020,3951964,11827798,!0],["Vikram","Commuter",-5,-10.1,6916220,3555651,11565654,!1],["Kabir","Neighbour",-43,10,9200978,3751749,11565141,!1],["Neha","Designer",32,-10,13418919,5464941,12420958,!0],["Sameer","Flatmate",-39,10,8885334,3557451,10184261,!1],["Pooja","Career mentor",-46,-10,12156541,6644308,12288603,!0],["Aarav","Neighbour",-52,-10,6387601,3291199,10973006,!1],["Sana","Student",16,-10,11324058,6844522,10972496,!0],["Deepak","Taxi driver",-65,10,12232576,4474946,9066555,!1],["Reena","Resident",56,-10,10063023,6447446,10186321,!0],["Ishaan","Shopper",-10,12,7509912,5594191,11895129,!1],["Arjun","Office worker",65,-10,12697005,4215392,12488288,!1],["Farah","Student",9,15,12028765,4872546,12750437,!0]]});var Ki,Rd=Mn(()=>{Ki=[{name:"Naaw Kantha (Olive Green)",link:"https://wearnaaw.com/product/naaw-kantha-zari-olive-green/",slug:"naaw-kantha-olive-green",source:"https://wearnaaw.com/storage/2026/08/file_00000000b3ac8211bed85a610aa01e2f-4-300x300.png",photos:["assets/naaw/naaw-kantha-olive-green.jpg"],gallery:"assets/naaw/gallery-naaw-kantha-olive-green.json",galleryCount:6,gallerySources:["https://wearnaaw.com/storage/2026/08/file_00000000b3ac8211bed85a610aa01e2f-4.png","https://wearnaaw.com/storage/2026/08/WhatsApp-Image-2026-08-02-at-1.19.53-PM-2.jpeg","https://wearnaaw.com/storage/2026/08/IMG-20260818-WA0036.jpg","https://wearnaaw.com/storage/2026/08/WhatsApp-Image-2026-08-02-at-1.19.54-PM-2.jpeg","https://wearnaaw.com/storage/2026/08/WhatsApp-Image-2026-08-02-at-1.19.53-PM-1.jpeg","https://wearnaaw.com/storage/2026/08/WhatsApp-Image-2026-08-02-at-1.19.53-PM.jpeg"]},{name:"NAAW ROOH",link:"https://wearnaaw.com/product/naaw-rooh/",slug:"naaw-rooh",source:"https://wearnaaw.com/storage/2026/07/file_00000000247c8211a5162e31ccfca8df-1-300x300.png",photos:["assets/naaw/naaw-rooh.jpg"],gallery:"assets/naaw/gallery-naaw-rooh.json",galleryCount:5,gallerySources:["https://wearnaaw.com/storage/2026/07/file_00000000247c8211a5162e31ccfca8df-1.png","https://wearnaaw.com/storage/2026/07/42.png","https://wearnaaw.com/storage/2026/07/41.png","https://wearnaaw.com/storage/2026/07/40.png","https://wearnaaw.com/storage/2026/07/WhatsApp-Image-2026-06-13-at-1.56.54-PM-Copy.jpeg"]},{name:"NAAW NEELKANTH",link:"https://wearnaaw.com/product/naaw-neelkanth/",slug:"naaw-neelkanth",source:"https://wearnaaw.com/storage/2026/07/neelkant-300x300.png",photos:["assets/naaw/naaw-neelkanth.jpg"],gallery:"assets/naaw/gallery-naaw-neelkanth.json",galleryCount:6,gallerySources:["https://wearnaaw.com/storage/2026/07/neelkant.png","https://wearnaaw.com/storage/2026/06/IMG_6830.png","https://wearnaaw.com/storage/2026/06/IMG_6833.png","https://wearnaaw.com/storage/2026/06/IMG_6831.png","https://wearnaaw.com/storage/2026/06/IMG_6832.png","https://wearnaaw.com/storage/2026/07/WhatsApp-Image-2026-06-13-at-1.56.54-PM-Copy.jpeg"]},{name:"Naaw Kantha (Tan)",link:"https://wearnaaw.com/product/naaw-kantha-zari-tan/",slug:"naaw-kantha-tan",source:"https://wearnaaw.com/storage/2026/07/Shoes-tan-1-300x300.png",photos:["assets/naaw/naaw-kantha-tan.jpg"],gallery:"assets/naaw/gallery-naaw-kantha-tan.json",galleryCount:9,gallerySources:["https://wearnaaw.com/storage/2026/07/Shoes-tan-1.png","https://wearnaaw.com/storage/2026/06/IMG_6206.JPG.jpeg","https://wearnaaw.com/storage/2026/06/IMG_6207.JPG.jpeg","https://wearnaaw.com/storage/2026/06/IMG_6208.JPG.jpeg","https://wearnaaw.com/storage/2026/06/IMG_6209.JPG.jpeg","https://wearnaaw.com/storage/2026/07/WhatsApp-Image-2026-06-13-at-1.56.54-PM-Copy.jpeg","https://wearnaaw.com/storage/2026/06/IMG_6249.JPG.jpeg","https://wearnaaw.com/storage/2026/06/IMG_6250.JPG.jpeg","https://wearnaaw.com/storage/2026/06/IMG_6251.JPG.jpeg"]},{name:"Naaw Kantha (Chocolate Brown)",link:"https://wearnaaw.com/product/naaw-kantha-zari-chocolate-brown/",slug:"naaw-kantha-chocolate-brown",source:"https://wearnaaw.com/storage/2026/07/green-1-300x300.png",photos:["assets/naaw/naaw-kantha-chocolate-brown.jpg"],gallery:"assets/naaw/gallery-naaw-kantha-chocolate-brown.json",galleryCount:7,gallerySources:["https://wearnaaw.com/storage/2026/07/green-1.png","https://wearnaaw.com/storage/2026/06/IMG_6791.png","https://wearnaaw.com/storage/2026/06/IMG_6792.png","https://wearnaaw.com/storage/2026/06/IMG_6793.png","https://wearnaaw.com/storage/2026/06/IMG_6794.png","https://wearnaaw.com/storage/2026/07/WhatsApp-Image-2026-06-13-at-1.56.54-PM-Copy.jpeg","https://wearnaaw.com/storage/2026/06/IMG_6796.png"]},{name:"Naaw Kantha (Blue)",link:"https://wearnaaw.com/product/naaw-kantha-zari/",slug:"naaw-kantha-blue",source:"https://wearnaaw.com/storage/2026/07/Untitled-design-2026-08-01T123536.193-300x300.png",photos:["assets/naaw/naaw-kantha-blue.jpg"],gallery:"assets/naaw/gallery-naaw-kantha-blue.json",galleryCount:7,gallerySources:["https://wearnaaw.com/storage/2026/07/Untitled-design-2026-08-01T123536.193.png","https://wearnaaw.com/storage/2026/06/IMG_6751.png","https://wearnaaw.com/storage/2026/06/IMG_6758.png","https://wearnaaw.com/storage/2026/06/IMG_6771.png","https://wearnaaw.com/storage/2026/06/IMG_6772.png","https://wearnaaw.com/storage/2026/07/WhatsApp-Image-2026-06-13-at-1.56.54-PM-Copy.jpeg","https://wearnaaw.com/storage/2026/06/IMG_6776.png"]},{name:"NAAW Zari Denim",link:"https://wearnaaw.com/product/naaw-zari-denim/",slug:"naaw-zari-denim",source:"https://wearnaaw.com/storage/2026/07/denim-1-300x300.png",photos:["assets/naaw/naaw-zari-denim.jpg"],gallery:"assets/naaw/gallery-naaw-zari-denim.json",galleryCount:11,gallerySources:["https://wearnaaw.com/storage/2026/07/denim-1.png","https://wearnaaw.com/storage/2026/07/IMG_7107.png","https://wearnaaw.com/storage/2026/07/IMG_7099.png","https://wearnaaw.com/storage/2026/07/IMG_7098.png","https://wearnaaw.com/storage/2026/07/IMG_7104-1.png","https://wearnaaw.com/storage/2026/07/WhatsApp-Image-2026-06-13-at-1.56.54-PM.jpeg","https://wearnaaw.com/storage/2026/07/IMG_7108.png","https://wearnaaw.com/storage/2026/07/IMG_7109-1.png","https://wearnaaw.com/storage/2026/07/IMG_7109.png","https://wearnaaw.com/storage/2026/07/IMG_7112.png","https://wearnaaw.com/storage/2026/07/IMG_7114.png"]},{name:"NAAW Zari (Mocha Brown)",link:"https://wearnaaw.com/product/naaw-zari-noir/",slug:"naaw-zari-mocha-brown",source:"https://wearnaaw.com/storage/2026/07/brown-1-300x300.png",photos:["assets/naaw/naaw-zari-mocha-brown.jpg"],gallery:"assets/naaw/gallery-naaw-zari-mocha-brown.json",galleryCount:9,gallerySources:["https://wearnaaw.com/storage/2026/07/brown-1.png","https://wearnaaw.com/storage/2026/06/IMG_6259.JPG.jpeg","https://wearnaaw.com/storage/2026/06/IMG_6261.JPG.jpeg","https://wearnaaw.com/storage/2026/06/IMG_6262.JPG.jpeg","https://wearnaaw.com/storage/2026/06/IMG_6258.JPG.jpeg","https://wearnaaw.com/storage/2026/06/IMG_6273.JPG.jpeg","https://wearnaaw.com/storage/2026/06/IMG_6272.JPG.jpeg","https://wearnaaw.com/storage/2026/06/IMG_6271.JPG.jpeg","https://wearnaaw.com/storage/2026/06/IMG_6624.png"]},{name:"NAAW Chikenkadi Purple",link:"https://wearnaaw.com/product/naaw-chikenkadi-purple/",slug:"naaw-chikenkadi-purple",source:"https://wearnaaw.com/storage/2026/07/purple-300x300.png",photos:["assets/naaw/naaw-chikenkadi-purple.jpg"],gallery:"assets/naaw/gallery-naaw-chikenkadi-purple.json",galleryCount:10,gallerySources:["https://wearnaaw.com/storage/2026/07/purple.png","https://wearnaaw.com/storage/2026/06/IMG_6255.JPG.jpeg","https://wearnaaw.com/storage/2026/06/IMG_6257.JPG.jpeg","https://wearnaaw.com/storage/2026/06/IMG_6256.JPG.jpeg","https://wearnaaw.com/storage/2026/06/IMG_6253.JPG.jpeg","https://wearnaaw.com/storage/2026/06/IMG_6623.png","https://wearnaaw.com/storage/2026/06/IMG_6270.JPG.jpeg","https://wearnaaw.com/storage/2026/06/IMG_6267.JPG.jpeg","https://wearnaaw.com/storage/2026/06/IMG_6269.JPG.jpeg","https://wearnaaw.com/storage/2026/06/IMG_6268.JPG.jpeg"]},{name:"NAAW Zari Red",link:"https://wearnaaw.com/product/naaw-zari-red/",slug:"naaw-zari-red",source:"https://wearnaaw.com/storage/2026/07/red-kausti-300x300.png",photos:["assets/naaw/naaw-zari-red.jpg"],gallery:"assets/naaw/gallery-naaw-zari-red.json",galleryCount:8,gallerySources:["https://wearnaaw.com/storage/2026/07/red-kausti.png","https://wearnaaw.com/storage/2026/06/IMG_6094.JPG.jpeg","https://wearnaaw.com/storage/2026/06/IMG_6147.png","https://wearnaaw.com/storage/2026/06/IMG_6149.png","https://wearnaaw.com/storage/2026/06/IMG_6151.png","https://wearnaaw.com/storage/2026/06/IMG_6156.png","https://wearnaaw.com/storage/2026/06/IMG_6274.JPG.jpeg","https://wearnaaw.com/storage/2026/06/IMG_6275.JPG.jpeg"]}]});function X0(i){let e=document.createElement("canvas");e.width=e.height=256;let t=e.getContext("2d");t.fillStyle="#c5c5c5",t.fillRect(0,0,256,256);let n=91812,s=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296;for(let a=0;a<17e3;a++){let o=95+Math.floor(s()*110);t.fillStyle="rgb("+o+","+o+","+o+")",t.fillRect(s()*256,s()*256,i==="mesh"?1.5:3,1.5)}if(i==="mesh")for(let a=1;a<256;a+=6)for(let o=1;o<256;o+=6)t.fillStyle="#626262",t.fillRect(o+(a%12?2:0),a,2,2);let r=new In(e);return r.wrapS=r.wrapT=Rn,r.repeat.set(3,3),r}function Ia(i,e,t,n=0,s=0,r=0){let a=new me(e,t);return a.position.set(n,s,r),a.castShadow=!0,a.receiveShadow=!0,i.add(a),a}function Id(i,e,t,n,s,r,a,o){let l=Ia(i,new Sn(1,28,18),e,t,n,s);return l.scale.set(r,a,o),l}function wr(i,e,t,n,s=24){return Ia(i,new ks(new Fi(e.map(r=>new P(...r))),s,t,7,!1),n)}function Pd(i,e,t,n=!1){let s=new Fi(e.map(h=>new P(h[1],h[3],h[0])),!1,"centripetal"),r=e[0][2];e=s.getPoints(36).map(h=>[h.z,Math.max(.003,h.x),r,Math.max(r+.001,h.y)]);let a=[],o=[],l=[],c=48;for(let h=0;h<e.length;h++){let[f,d,p,x]=e[h];for(let g=0;g<=c;g++){let m=g/c*Math.PI*2,_=Math.cos(m)*d*(1+.025*Math.sin(m)),v=Math.sin(m),y=n?p+(x-p)*(v>0?1:0):p+(x-p)*Math.max(0,Math.sin(m));a.push(_,y,f),o.push(g/c,h/(e.length-1))}}for(let h=0;h<e.length-1;h++)for(let f=0;f<c;f++){let d=h*(c+1)+f,p=d+c+1;l.push(d,d+1,p,d+1,p+1,p)}let u=new Et;return u.setAttribute("position",new $e(a,3)),u.setAttribute("uv",new $e(o,2)),u.setIndex(l),u.computeVertexNormals(),Ia(i,u,t)}function Zo(i=14735559,e=1,t=!0){let n=Dt("CraftSneaker",null,0,0,0,e,0,{"Sneaker upper tint":i});if(n)return n;let s=new Ge;s.scale.setScalar(e),Nh||=X0("mesh"),W0||=X0("sole");let r=new Me({color:i,roughness:.83,bumpMap:Nh,bumpScale:.005,map:Nh}),a=new Me({color:new Ae(i).multiplyScalar(.48),roughness:.65,bumpMap:W0,bumpScale:.002}),o=new Me({color:15788509,roughness:.93,bumpMap:Nh,bumpScale:.003}),l=new Me({color:14339515,roughness:.9}),c=[[-.39,.008,.055,.075],[-.37,.105,.055,.18],[-.31,.135,.055,.29],[-.23,.134,.055,.318],[-.13,.119,.055,.28],[-.025,.115,.055,.233],[.09,.128,.055,.19],[.2,.151,.055,.162],[.29,.145,.055,.136],[.35,.116,.055,.105],[.385,.05,.055,.077],[.39,.005,.055,.06]];Pd(s,c,r);let u=c.map(([h,f])=>[h,f*1.06+.01,.011,.067]);if(Pd(s,u,V0,!0),Pd(s,c.map(([h,f])=>[h,f*1.025+.01,-.011,.014]),Cd,!0),Id(s,a,0,.291,-.229,.106,.021,.101),Id(s,Cd,0,.302,-.23,.077,.018,.074),!t)return s;Id(s,a,0,.249,-.085,.083,.033,.118);for(let h of[-1,1]){wr(s,[[h*.105,.25,-.29],[h*.114,.26,-.21],[h*.103,.236,-.11],[h*.096,.17,.07],[h*.126,.105,.24]],.009,a),wr(s,[[h*.123,.073,-.34],[h*.135,.093,-.2],[h*.117,.087,-.03],[h*.138,.084,.17],[h*.144,.083,.27]],.004,l);for(let f=0;f<20;f++){let d=-.3+f*.028,p=h*(.125+.012*Math.sin(f*.27));wr(s,[[p,.078,d],[p,.083,d+.012]],.0016,l,3)}for(let f=0;f<6;f++){let d=-.12+f*.042,p=.268-f*.02,x=h*(.071+f*.005),g=Ia(s,new di(.009,.003,6,12),a,x,p,d);g.rotation.x=Math.PI/2}}for(let h=0;h<5;h++){let f=-.12+h*.042,d=.275-h*.02;wr(s,[[-.076-h*.005,d,f],[-.026,d+.012,f+.014],[.022,d+.007,f+.028],[.081+h*.005,d-.016,f+.042]],.006,o),wr(s,[[.076+h*.005,d,f],[.026,d+.014,f+.014],[-.022,d+.008,f+.028],[-.081-h*.005,d-.016,f+.042]],.006,o)}wr(s,[[0,.275,-.12],[-.035,.295,-.17],[-.075,.286,-.13],[0,.275,-.12],[.07,.292,-.15],[.045,.298,-.2],[0,.275,-.12]],.0046,o,40);for(let h=0;h<9;h++){let f=-.29+h*.066;for(let d of[-1,1]){let p=Ia(s,new xt(.105,.018,.031),Cd,d*.062,-.013,f);p.rotation.y=d*.25}}for(let h=0;h<8;h++){let f=Ia(s,new xt(.032,.02,.033),V0,0,-.014,-.26+h*.069);f.rotation.y=.55}return wr(s,[[0,.26,-.354],[0,.35,-.37],[0,.36,-.34],[0,.29,-.324]],.013,a),s}function _s(i,e,t,n,s=Y0){let r=new P(...e),a=new P(...t),o=a.clone().sub(r),l=o.length(),c=new me(new ls(n,Math.max(.001,l),6,12),s);return c.position.copy(r).add(a).multiplyScalar(.5),c.quaternion.setFromUnitVectors(new P(0,1,0),o.normalize()),c.castShadow=!0,i.add(c),c}function q0(i,e){let t=new Ge;i.add(t);let n=e<0?-.17:.2,s=e;t.position.set(0,0,n);let r=new me(new Sn(1,24,16),Y0);r.scale.set(.085,.026,.05),r.position.set(-s*.01,-.055,0),r.castShadow=!0,t.add(r);for(let a=0;a<4;a++){let o=-.033+a*.022,l=a===0||a===3?.85:1,c=.0115-(a===3?.0018:0),u=[s*.075,-.055,o],h=[s*.125,-.045,o],f=[s*.158,-.005*l,o],d=[s*.165,.04*l,o],p=[s*.155,.068*l,o];_s(t,u,h,c),_s(t,h,f,c*.95),_s(t,f,d,c*.88),_s(t,d,p,c*.8);let x=new me(new Sn(1,10,8),hS);x.scale.set(.004,.009,.0075),x.position.set(s*.168,.06*l,o),t.add(x)}return _s(t,[-s*.06,-.06,.03],[-s*.12,-.03,.045],.015),_s(t,[-s*.12,-.03,.045],[-s*.158,.02,.04],.013),_s(t,[-s*.158,.02,.04],[-s*.16,.055,.03],.012),_s(t,[-s*.01,-.07,.035],[-s*.03,-.15,.14],.038),_s(t,[-s*.03,-.15,.14],[-s*.08,-.27,.3],.046),t}function K0(i){let e=new as;e.environment=i,e.environmentIntensity=.35,e.add(new fr(15003126,8483687,1.1));let t=new Gi(16772053,2);t.position.set(3,5,4),t.castShadow=!0,t.shadow.mapSize.set(1024,1024),t.shadow.camera.left=-2,t.shadow.camera.right=2,t.shadow.camera.top=2,t.shadow.camera.bottom=-2,e.add(t);let n=new Gi(12113919,.95);n.position.set(-3,2,-3),e.add(n);let s=new Ge;e.add(s);{let p=document.createElement("canvas");p.width=16,p.height=512;let x=p.getContext("2d"),g=x.createLinearGradient(0,0,0,512);g.addColorStop(0,"#f7f1e8"),g.addColorStop(.62,"#efe4d6"),g.addColorStop(1,"#d9c4ad"),x.fillStyle=g,x.fillRect(0,0,16,512);let m=new In(p);m.colorSpace=dt,e.background=m;let _=new Fn().load("assets/naaw/logo-red.png");_.colorSpace=dt;let v=new me(new Xt(2.3,2.3*429/853),new jt({map:_,transparent:!0,opacity:.9}));v.position.set(0,.78,-2.6),v.scale.setScalar(.8),e.add(v);let y=new me(new Zt(.62,.66,.06,64),new Me({color:9184292,roughness:.45}));y.position.set(0,-.62,0),y.receiveShadow=!0,e.add(y);let E=new me(new cs(3,64),new Me({color:15128517,roughness:.9}));E.rotation.x=-Math.PI/2,E.position.y=-.655,E.receiveShadow=!0,e.add(E)}let r=null,a=new Ge;s.add(a),q0(a,-1),q0(a,1);let o=new $t(35,1,.01,10),l=1.95,c=.18,u=-.72,h=null,f=0;function d(p,x){if(r&&(!r.userData.assetName&&!r.userData.naaw&&r.traverse(g=>{g.isMesh&&g.geometry.dispose()}),s.remove(r)),x){r=new Ge;let g=gs(x,.82);g.position.y=-.02,r.add(g),r.userData.naaw=x}else r=Zo(p,1,!0);s.add(r),f=0,c=.18,u=-.72,l=1.95,a.visible=!0}return{scene:e,camera:o,set:d,rotate(p,x){u+=p*.009,c=Math.max(-2.8,Math.min(2.8,c+x*.009))},zoom(p){return l=Math.max(.78,Math.min(2.8,p)),l},getZoom(){return l},sole(){c=2.45,u=-.6,a.visible=!1},grip(){c=.18,u=-.72,a.visible=!0},step(p,x,g){f=Math.min(1,f+p*2.5),s.rotation.set(c,u,0),s.position.y=(1-f)*-.37,o.aspect=x/g,o.updateProjectionMatrix(),o.position.set(0,.24,l),o.lookAt(0,.08,0)}}}var _T,yT,V0,Cd,Nh,W0,Y0,hS,Uh=Mn(()=>{Yn();Ma();Vo();Rd();_T=new Me({color:10250570,roughness:.64}),yT=new Me({color:10976357,roughness:.47}),V0=new Me({color:15591643,roughness:.76}),Cd=new Me({color:3487796,roughness:.89});Y0=new dn({color:11696728,roughness:.55,sheen:.15,sheenColor:new Ae(16765624),clearcoat:.05}),hS=new Me({color:14199448,roughness:.35})});function uS(i){let e=Ai(i),t=7.4;q(e,Pa,0,t-.45,0,4.65,.9,202);for(let d=-76;d<80;d+=14)q(e,Pa,0,3.5,d,.95,7,1.25),q(e,Pa,0,6.64,d,4.35,.65,1.4);for(let d of[-.86,.86])q(e,wn,d,t+.095,0,.09,.15,202);for(let d=-100;d<101;d+=1.17)q(e,kh,0,t+.035,d,2.25,.075,.21,!1);for(let d=-74;d<79;d+=16)q(e,wn,-2.15,t+2.8,d,.12,5.5,.12),q(e,wn,0,t+5.35,d,4.4,.11,.11);q(e,wn,0,t+4.62,0,.038,.038,202,!1);for(let d of[35,-36]){q(e,Pa,3.65,t+.04,d,3.1,.28,32),q(e,Fh,2.26,t+.208,d,.18,.04,32,!1);for(let p=d-11;p<=d+11;p+=4)q(e,wn,4.85,t+1.75,p,.1,3.4,.1),q(e,wn,4.85,t+.65,p,.09,1.1,.1),q(e,Oh,3.7,t+3.4,p,3.3,.12,4.2);q(e,wn,4.85,t+.85,d,.075,.09,32);for(let p=0;p<26;p++){let x=.3+p*.276,g=d+8-p*.34;q(e,Pa,4.85,x/2,g,1.55,x,.36,!1)}qt(e,d>0?"DADAR  \u0926\u093E\u0926\u0930":"ANDHERI  \u0905\u0902\u0927\u0947\u0930\u0940","LOCAL PLATFORM \xB7 1",4.7,t+2.2,d-5,3.7,.76,-Math.PI/2,"#e9d9b3","#813b36")}let n=Ai(i,0,t+.12,-78),s=[],r=[],a=We(14210503,{metalness:.25,roughness:.45}),o=We(7622e3,{metalness:.25,roughness:.48}),l=ge(10066838,.45,.3),c=We(3229260,{metalness:.4,roughness:.26}),u=We(16774603,{emissive:16769701,emissiveIntensity:2});for(let d=0;d<3;d++){let p=Ai(n,0,0,-d*9.7),x=Dt("LocalCoach",p);if(x){x.traverse(_=>{!_.isMesh&&_.name.startsWith("Door_")?s.push({obj:_,base:_.position.z,side:Math.sign(_.position.z)||1}):!_.isMesh&&_.name.startsWith("RailWheel_")&&r.push(_)});let m=new ii(16770493,8,7,1.5);m.position.set(0,2.58,0),p.add(m),d===0&&qt(p,"MUMBAI LOCAL","SUBURBAN",0,2.95,4.77,1.36,.25,0,"#303c3f","#ededc7");continue}q(p,a,0,.28,0,2.65,.28,9.3),q(p,a,0,1.72,-4.58,2.65,3.05,.2),q(p,a,0,1.72,4.58,2.65,3.05,.2);for(let m of[-1,1]){for(let _ of[-2.65,2.65]){q(p,a,m*1.28,.98,_,.15,1.35,3.92),q(p,a,m*1.28,2.88,_,.15,.52,3.92);for(let v of[-4.55,-2.71,-.71,.71,2.71,4.55])q(p,a,m*1.28,2.14,v,.15,1.05,.18);for(let v of[-3.15,2.15])Oe(p,et,ge(5269877,.65),m*.91,.68,v,.6,.15,1.72),Oe(p,et,ge(5269877,.65),m*1.13,1.12,v,.12,.79,1.72)}for(let _ of[-3.8,-1.4,1.4,3.8])Er(p,wn,[m*.65,.38,_],[m*.65,3.02,_],.022);Er(p,wn,[m*.62,2.82,-4.28],[m*.62,2.82,4.28],.028)}q(p,ge(10130307),0,.445,0,2.38,.04,8.94,!1),q(p,We(16772818,{emissive:16772818,emissiveIntensity:.7}),0,3.04,0,.26,.045,7.1,!1);let g=new ii(16770493,3.1,5,1.8);g.position.set(0,2.63,0),p.add(g),Oe(p,et,l,0,3.27,0,2.62,.38,9.2),q(p,ai,0,.29,0,2.15,.35,8.7);for(let m of[-1.34,1.34]){q(p,o,m,1.04,0,.045,.56,9.18),q(p,o,m,2.89,0,.045,.17,9.18);for(let v of[-3.48,-1.96,1.96,3.48]){q(p,new Me({color:7444899,transparent:!0,opacity:.22,roughness:.18,metalness:.12,depthWrite:!1,side:ln}),m,2.14,v,.022,.9,1.12,!1);for(let y of[1.96,2.16,2.36])q(p,wn,m+(m>0?.035:-.035),y,v,.035,.035,1.12,!1)}let _=Ai(p,m,1.58,0);q(_,ai,0,1.27,0,.1,.12,1.46,!1);for(let v of[-1,1]){let y=q(_,a,0,0,v*.35,.08,2.38,.68);s.push({obj:y,base:v*.35,side:v}),q(_,wn,0,1.13,v*.72,.14,.08,.08)}}for(let m of[-3.1,3.1])for(let _ of[-1.04,1.04]){let v=yt(p,ai,_,.22,m,.25,.15);v.rotation.z=Math.PI/2,r.push(v)}q(p,c,0,2.31,4.67,1.91,.95,.07,!1),q(p,o,0,1.08,4.68,2.46,.42,.07,!1);for(let m of[-.87,.87])q(p,u,m,1.45,4.7,.24,.22,.06,!1);d===0&&qt(p,"MUMBAI LOCAL","SUBURBAN",0,2.92,4.72,1.25,.3,0,"#333a39","#efe6bc"),q(p,l,0,3.51,-1.8,1.25,.25,2.2,!1)}Mr("LocalCoach")||(Er(n,wn,[-.65,3.5,-1.6],[0,4.47,-3.2],.035),Er(n,wn,[0,4.47,-3.2],[.65,3.5,-4.3],.035),q(n,wn,0,4.48,-3.2,1.15,.05,.18,!1));let h=[{z:-61,d:0},{z:-26,d:11},{z:-26,d:6},{z:45,d:20},{z:45,d:8},{z:90,d:13},{z:90,d:3},{z:45,d:13},{z:45,d:8},{z:-26,d:20},{z:-26,d:6},{z:-61,d:11}],f=h.reduce((d,p)=>d+p.d,0);return{g:n,doors:s,wheels:r,route:h,total:f,clock:42,h:t,stopped:!1,station:null,eta:0,velocity:0,z:0,heading:1}}function fS(i,e){i.clock=(i.clock+e)%i.total;let t=i.clock,n=i.route[0],s=n;for(let l=1;l<i.route.length&&(s=i.route[l],!(t<=s.d));l++)t-=s.d,n=s;let r=i.z,a=Math.min(1,t/s.d),o=a*a*(3-2*a);i.z=n.z+(s.z-n.z)*o,i.velocity=(i.z-r)/Math.max(e,.001),i.stopped=n.z===s.z&&Math.abs(s.z-45)<1||n.z===s.z&&Math.abs(s.z+26)<1,i.station=i.stopped?s.z>0?"Dadar":"Andheri":null,i.g.position.z=i.z;for(let l of i.doors)l.obj.position.z+=(l.base+(i.stopped?l.side*.64:0)-l.obj.position.z)*Math.min(1,e*4);for(let l of i.wheels)l.rotation.x+=i.velocity*e*3.9;i.etas={};for(let[l,c]of[["Dadar",45],["Andheri",-26]]){let u=0;for(;u<i.total;){let h=(i.clock+u)%i.total,f=i.route[0],d=!1;for(let p=1;p<i.route.length;p++){let x=i.route[p];if(h<=x.d){d=f.z===x.z&&x.z===c;break}h-=x.d,f=x}if(d)break;u+=1}i.etas[l]=Math.ceil(u)}i.eta=i.etas.Dadar}function j0(i){let e=Go("Rickshaw",i,2370092);if(e)return e;let t=Ai(i);Oe(t,et,ai,0,.66,0,1.23,.73,2.25),Oe(t,et,Fh,0,1.05,.57,1.18,.8,1),Oe(t,et,ai,0,1.65,-.2,1.34,.4,1.9),Oe(t,et,Ra,0,1.43,.94,1.03,.55,.035);for(let s of[-1,1]){q(t,Fh,s*.62,1.42,-.85,.075,.8,.08),q(t,ai,s*.64,1.22,-.11,.065,.64,.96);let r=yt(t,ai,s*.59,.29,-.61,.29,.18);r.rotation.z=Math.PI/2}let n=yt(t,ai,0,.29,.89,.28,.18);return n.rotation.z=Math.PI/2,q(t,qo,0,.7,1.15,.28,.17,.07),t}function dS(i){let e=Go("CityBus",i,10174519);if(e)return e;let t=Ai(i);Oe(t,et,J0,0,1.44,0,2.15,2.6,6.9),Oe(t,et,Oh,0,2.85,0,2.1,.3,6.9);for(let n of[-1.082,1.082])for(let s=0;s<5;s++)q(t,Ca,n,2.1,-2.5+s*1.22,.035,.91,1.05,!1);q(t,Ca,0,2.18,3.46,1.79,1,.04,!1),qt(t,"CITY BUS","\u092E\u0941\u0902\u092C\u0908",0,2.86,3.5,1.13,.28,0,"#e1d6b7","#702a28");for(let n of[-1.02,1.02])for(let s of[-2.27,2.27]){let r=yt(t,ai,n,.44,s,.43,.22);r.rotation.z=Math.PI/2}return t}function pS(i,e){let t=e%9===4||e%9===7?Ld[4]:e%9===5?Ld[5]:Ld[[0,1,0,2,0,3][e%6]],n=Dt("Pigeon",i,0,0,0,t.scale,0,t.t),s={seed:e*1.83+.37,phase:e*.71,species:t.name,land:e<14,home:Dd[e%Dd.length],cx:-40+e*37%80,cz:-30+e*53%60,rad:12+e*7%18,alt:(t.name==="crow"?13:8)+e%5*1.3,spd:(t.name==="crow"?.11:.17)+e%4*.015,dir:e%2?1:-1,walk:{x:0,z:0,tx:0,tz:0,t:0}};if(n){let u=[n.getObjectByName("Wing0"),n.getObjectByName("Wing1")];if(u.every(Boolean))return{g:n,wings:u,...s};n.removeFromParent()}let r=Ai(i),a=ge(t.t["Pigeon plumage"]),o=ge(t.t["Wing feathers"]);Bt(r,a,0,0,0,.1,.09,.2,!1),Bt(r,a,0,.06,.145,.073,.074,.077,!1);let l=Oe(r,new ra(.025,.075,9),Fh,0,.06,.232);l.rotation.x=Math.PI/2;let c=[];for(let u of[-1,1]){let h=Ai(r,u*.06,0,0),f=Bt(h,o,u*.185,0,-.025,.23,.025,.13,!1);f.rotation.y=u*.27,c.push(h)}return Bt(r,o,0,0,-.22,.081,.026,.14,!1),{g:r,wings:c,...s}}function mS(i,e,t){let n=Ai(i,e,0,t);yt(n,hn,0,1.65,0,.055,3.3),q(n,ai,0,3.38,0,.34,.86,.28);let s=[];for(let r=0;r<3;r++){let a=We([9122349,9206065,3570248][r],{emissive:[16724764,16763952,3276628][r],emissiveIntensity:.03});Bt(n,a,0,3.66-r*.27,.17,.11,.11,.042,!1),Bt(n,a,0,3.66-r*.27,-.17,.11,.11,.042,!1),s.push(a)}return s}function gS(i){let e=i.city,t=[];for(let r of[-8,8])for(let a of[-8,8])t.push({m:mS(e,r,a),axis:r*a>0?"x":"z"});let n=ge(5658447),s=ge(9664100);for(let r=-75;r<=75;r+=10)if(Math.abs(r)>13)for(let a of[-7.07,7.07]){q(e,n,r,.071,a,.64,.045,.35,!1);for(let o=0;o<6;o++)q(e,ai,r-.24+o*.095,.1,a,.035,.014,.29,!1)}for(let[r,a,o]of[[-74,10.4,Math.PI],[-14,-10.55,0],[18,11.1,Math.PI],[39,10.4,Math.PI],[-38,37,Math.PI]]){let l=Ai(e,r,.25,a);if(l.rotation.y=o,Dt("VendorCart",l)){qt(l,"\u0924\u093E\u091C\u093C\u093E \u092B\u0932","FRESH FRUIT",0,2.14,.81,2.35,.42,0,"#e0b99a","#54392b");continue}q(l,kh,0,.5,0,1.7,1,.75),q(l,Oh,0,1.04,0,1.85,.1,.91);for(let c of[-1,1])yt(l,wn,c*.8,1.72,0,.035,1.48);Oe(l,et,J0,0,2.45,0,1.98,.14,1.2);for(let c=0;c<8;c++)Bt(l,ge(c%2?13805382:9083198),-.65+c%4*.42,1.19,c>3?.23:-.13,.13,.12,.13,!1);qt(l,"\u0924\u093E\u091C\u093C\u093E \u092B\u0932","FRESH FRUIT",0,1.91,.6,1.59,.38,0,"#f3d4aa","#54392b")}for(let r of[-48,-39,-30,-21])for(let a=0;a<3;a++){let o=34.3+a*.35;q(e,s,r,.32,o,.65,.55,.29),q(e,kh,r,.64,o,.72,.04,.33)}for(let r of[-52,-28,24,48,68]){let a=Ai(e,r,0,-10.6);yt(a,Pa,0,3.25,0,.085,6.5),q(a,wn,0,5.8,0,1.03,.09,.09),r<68&&Er(e,ai,[r,5.8,-10.6],[r+20,5.8,-10.6],.018)}for(let r of[-54,-50,-46,-42,-38]){let a=32.8;Er(e,wn,[r,2.9,a],[r+2,2.8,a],.015);for(let o=0;o<3;o++)q(e,ge([8821638,14003850,8427433][o]),r+.2+o*.56,2.56,a,.44,.55,.025,!1)}return t}function xS(i){for(let e of i.stores.filter(t=>t.type==="cafe")){let t=e.room.group,n=e.room.w,s=e.room.d,r=n/2-2.7,a=s/2-3;for(let o=0;o<8;o++){let l=yt(t,Oh,r-.85+o%4*.2,1.29+Math.floor(o/4)*.15,a-.32,.075,.14);q(t,wn,r-.85+o%4*.2,1.4+Math.floor(o/4)*.15,a-.32,.08,.025,.08,!1)}Oe(t,et,Ra,r+1.03,1.68,a,1.12,.75,.75,!1);for(let o=0;o<3;o++)Bt(t,ge(12552779),r+.71+o*.3,1.35,a,.13,.085,.16,!1);qt(t,"FRESH \u2022 BREWED","ESPRESSO  \xB7  LATTE  \xB7  FILTER",0,2.1,s/2-.15,5.3,.83,Math.PI,"#3e3328","#e7d6b5");for(let o of[-n*.26,n*.13])for(let l of[-3.8,.4,4.6]){Er(t,ai,[o,3.88,l],[o,2.66,l],.013);let c=Oe(t,new ra(.33,.31,24,1,!0),ge(5588797),o,2.6,l);c.rotation.z=Math.PI,Bt(t,We(16768704,{emissive:16763004,emissiveIntensity:1.25}),o,2.51,l,.1,.06,.1,!1),yt(t,ge(5058071),o,.995,l,.086,.023,!1)}}}function Z0(i,e=new Set,t=new Set){i.updateMatrixWorld(!0);let n=new Map,s=new Qe().copy(i.matrixWorld).invert(),r=i.position.x===0;function a(o){if(!e.has(o)){if(o.isMesh&&!Array.isArray(o.material)&&!t.has(o.material)&&!o.material.transparent&&o.material.type==="MeshStandardMaterial"){let l=o.material,c=r?Math.floor(o.matrixWorld.elements[12]/24)+":"+Math.floor(o.matrixWorld.elements[14]/24):"room",u=[c,o.geometry.uuid,l.color.getHexString(),l.roughness,l.metalness,l.map?.uuid||"",l.bumpMap?.uuid||"",l.emissive?.getHexString()||"",l.emissiveIntensity,o.castShadow,o.receiveShadow].join(":"),h=n.get(u)||[];h.push(o),n.set(u,h)}for(let l of o.children)a(l)}}a(i);for(let o of n.values()){if(o.length<4)continue;let l=o[0],c=new os(l.geometry,l.material,o.length);c.castShadow=l.castShadow,c.receiveShadow=l.receiveShadow;for(let u=0;u<o.length;u++)c.setMatrixAt(u,new Qe().multiplyMatrices(s,o[u].matrixWorld)),o[u].removeFromParent();c.instanceMatrix.needsUpdate=!0,c.computeBoundingSphere(),i.add(c)}}function _S(i){let e=(a,o,l)=>{let c=document.createElement("canvas");c.width=128,c.height=512;let u=c.getContext("2d");u.fillStyle=o,u.fillRect(0,0,128,512);for(let f=0;f<64;f++)for(let d=0;d<8;d++){let p=Math.random()<.32;u.fillStyle=p?"rgba(255,226,160,"+(.55+Math.random()*.4)+")":l,u.fillRect(4+d*15.5,4+f*8,11,5)}let h=new In(c);return h.colorSpace=dt,h.wrapS=h.wrapT=Rn,h},t=[["#6f7f8c","rgba(40,60,80,.9)"],["#b9b2a6","rgba(50,62,70,.85)"],["#3d4a57","rgba(90,130,160,.8)"],["#d8d2c4","rgba(70,80,90,.8)"]].map(([a,o])=>{let l=e(0,a,o);return new Me({map:l,emissiveMap:l,emissive:16777215,emissiveIntensity:.18,roughness:.35,metalness:.35})}),n=new Me({color:5922659,roughness:.8}),s=0,r=(a,o)=>{let l=30+s*53%110,c=10+s*17%9,u=10+s*29%9,h=t[s%t.length].clone();h.map=h.map.clone(),h.map.repeat.set(Math.max(1,c/10),Math.max(1,l/40)),h.map.needsUpdate=!0,h.emissiveMap=h.map;let f=new me(new xt(c,l,u),[h,h,n,n,h,h]);if(f.position.set(a,l/2,o),f.userData.noCollider=!0,i.add(f),s%3===0){let d=new me(new Zt(.15,.15,6,6),n);d.position.set(a,l+3,o),i.add(d)}s++};for(let a=-70;a<=150;a+=19)for(let o of[-82,-104,-128,80,102,126])r(a+a*7%5,o+a*3%7);for(let a=-60;a<=60;a+=18)for(let o of[100,122,146])r(o+a*5%6,a)}function yS(i){let e=i.city,t=[15853263,15260072,13623523,15319728,13624271,14275788,15914696,13225952,15130820,12569272],n=0;e.children.filter(g=>g.userData.building).forEach(g=>{let m=new Ae(t[n++*7%t.length]),_=new Map;g.traverse(E=>{if(!E.isMesh)return;let S=T=>{if(!T||T.transparent||T.metalness>.5||(T.color?T.color.getHSL({}).l:0)<.35)return T;if(!_.has(T.uuid)){let w=T.clone();w.color.copy(T.color).lerp(m,.55),_.set(T.uuid,w)}return _.get(T.uuid)};E.material=Array.isArray(E.material)?E.material.map(S):S(E.material)});let v=new Hn().setFromObject(g),y=v.max.y;if(n%2===0){let E=new me(new Zt(.7,.7,1.3,16),new Me({color:n%4?2829099:3108277,roughness:.6}));E.position.set(v.min.x+2+n%3,y+.65,(v.min.z+v.max.z)/2),E.userData.noCollider=!0,e.add(E)}if(n%3===0){let E=new me(new Sn(.45,12,8,0,Math.PI*2,0,Math.PI/2),new Me({color:14540253}));E.rotation.x=-1.1,E.position.set(v.max.x-2,y+.4,(v.min.z+v.max.z)/2),E.userData.noCollider=!0,e.add(E)}});let s=new Me({color:5981750,roughness:1}),r=new Me({color:6261310,roughness:1}),a=new Me({color:4155950,roughness:1}),o=new Me({color:12169892,roughness:.9}),l=[15223391,16240710,16119285,12603352,16747586].map(g=>new Me({color:g,roughness:.8})),c=new Sn(1,8,6),u=new xt(1,1,1),h=(g,m,_,v,y,E,S,T)=>{let M=new me(m,g);return M.position.set(_,v,y),M.scale.set(E,S,T),M.castShadow=!0,M.receiveShadow=!0,e.add(M),M};for(let g=-78;g<=78;g+=13)for(let m of[-1,1]){let _=m*10.55;if(!(Math.abs(g)<14||[...i.stores||[],...typeof Vt<"u"?Vt:[]].some(v=>Math.abs(v.x-g)<4.5&&Math.abs(v.z-_)<4))){h(o,u,g,.42,_,2.2,.36,.7),h(s,u,g,.6,_,2,.04,.55);for(let v=0;v<5;v++)h(a,c,g-.8+v*.4,.75,_,.24,.2+(v+g)%3*.04,.24);for(let v=0;v<6;v++)h(l[(v+g)%5],c,g-.85+v*.34,.88,_+(v%2-.5)*.18,.06,.05,.06)}}for(let[g,m,_,v]of[[-36.5,-14,3.2,2.4],[42,14,3.2,2.4],[-12.7,14,3.2,2.4],[42,-14,3.2,2.4]]){h(r,u,g,.26,m,_,.04,v);for(let y=0;y<10;y++)h(l[y%5],c,g-1+y*7%10*.2,.33,m-.8+y*3%8*.2,.07,.06,.07)}let f=new Me({color:4079936,roughness:.95}),d=new Me({color:5921882,roughness:.9}),p=new Me({color:2894890,metalness:.5,roughness:.6}),x=new Me({color:15778841,roughness:.7});for(let g=0;g<26;g++){let m=g%2===0,_=-75+g*37%150,v=g*13%11-5.5,y=m?_:v*.9,E=m?v:_*.8;Math.abs(y)<9&&Math.abs(E)<9||h(g%3?f:d,u,y,.038+g*1e-4,E,1.2+g%4*.7,.004,.9+g%3*.6)}for(let g=0;g<10;g++){let m=-70+g*15.5,_=g%2?1.6:-1.6;if(Math.abs(m)<10)continue;let v=new me(new Zt(.34,.34,.012,20),p);v.position.set(m,.042,_),e.add(v)}for(let g of[-30,30,-60,60]){h(x,u,g,.06,0,.5,.05,14.4).userData.noCollider=!0;for(let m=-6;m<=6;m+=2)h(new Me({color:1118481}),u,g,.066,m,.52,.05,.9)}}function $0(i,e){_S(e.city),yS(e),e.rail=uS(e.city),e.signals=gS(e),e.birds=Array.from({length:24},(h,f)=>pS(e.city,f)),e.roadSurfaces=e.city.children.filter(h=>h.isMesh&&h.scale.x>=14&&h.scale.y<=.055&&h.material?.map&&h.position.y<.04).map(h=>h.material),e.weather={mode:"auto",wet:0},e.traffic.push({g:j0(e.city),axis:"x",dir:1,u:-52,lane:-3.25,speed:4,len:2.7},{g:j0(e.city),axis:"z",dir:-1,u:52,lane:3.25,speed:3.8,len:2.7},{g:dS(e.city),axis:"x",dir:-1,u:64,lane:3.25,speed:3.7,len:7});let t=750,n=new Float32Array(t*6);for(let h=0;h<t;h++){let f=(Math.random()-.5)*28,d=Math.random()*15,p=(Math.random()-.5)*28;n.set([f,d,p,f+.065,d+.48,p+.025],h*6)}let s=new Et;s.setAttribute("position",new Qt(n,3));let r=new cr(s,new Ns({color:12243685,transparent:!0,opacity:.35}));r.frustumCulled=!1,r.visible=!1,i.add(r),e.rain=r,xS(e);let a=e.stores.find(h=>h.id==="naawExperience"),o=a.room.group;qt(o,"NAAW MATERIAL STUDIO","HOLD \u2022 ROTATE \u2022 INSPECT",0,.62,3.02,2.7,.42,Math.PI,"#8c2424","#fbf3e8");for(let h=0;h<3;h++){if(a.items[h][3])continue;let f=Zo(a.items[h][2],1.4,!1);f.position.set(-1.14+h*1.14,1.37,4.5),o.add(f)}let l=new Fn;for(let h=0;h<Ki.length;h++){let f=Ki[h],d=-7.65+h%5*3.82,p=h<5?2.83:1.18,x=a.room.d/2-.23,g=q(o,kh,d,p,x-.035,1.6,1.45,.08);g.userData.noCollider=!0;let m=l.load(f.photos[0]);m.colorSpace=dt,m.anisotropy=4;let _=new me(new Xt(1.34,1.3),new jt({map:m}));_.position.set(d,p,x-.089),_.rotation.y=Math.PI,_.userData.noCollider=!0,o.add(_),qt(o,f.name,"",d,p-.84,x-.12,1.8,.25,Math.PI,"#25342b","#f1e7d5")}qt(o,"OFFICIAL NAAW CATALOG","Product photography \u2022 wearnaaw.com",0,3.77,a.room.d/2-.12,8.1,.5,Math.PI,"#26372e","#eee3d4"),a.room.points.push({id:"naaw-gallery",label:"Official NAAW catalog",sub:"View every shoe photo and inspect a 3D sample",kind:"catalog",x:a.room.cx-5.1,z:8.2,store:a.id}),e.traffic.forEach(h=>{h.vel=h.speed,h.len||=3.6}),U0(e);let c=new Set([e.rail.g,...e.traffic.map(h=>h.g),...e.vehicles.map(h=>h.g),...e.npcs.map(h=>h.g),...e.birds.map(h=>h.g)]),u=new Set([...e.roadSurfaces,...e.signals.flatMap(h=>h.m)]);Z0(e.city,c,u);for(let h of e.stores)Z0(h.room.group);return e}function Q0(i,e,t,n,s){fS(i.rail,e);let r=t%26,a=r<11?"x":r<13?"none":r<24?"z":"none";for(let h of i.signals)h.m[0].emissiveIntensity=a===h.axis?.04:1.2,h.m[1].emissiveIntensity=a==="none"?.95:.03,h.m[2].emissiveIntensity=a===h.axis?1.25:.03;let o=i.traffic;for(let h of o){let f=h.speed,d=h.axis==="x"?s.x:s.z,p=h.axis==="x"?s.z:s.x,x=(d-h.u)*h.dir-(h.len||3.6)*.5;!i.indoor&&Math.abs(p-h.lane)<1.2&&x>-.3&&x<7&&(f=Math.min(f,Math.max(0,(x-.65)*.85)));let g=h.u*h.dir<0&&Math.abs(h.u)<16&&Math.abs(h.u)>7.5,m=8.6+h.len*.5;g&&a!==h.axis&&Math.abs(h.u)<m+3.4&&(f=Math.min(f,Math.max(0,(Math.abs(h.u)-m)*1.3)));{let E=h.g.position,S=h.axis==="x"?h.dir:0,T=h.axis==="x"?0:h.dir;for(let M of[...o,...i.vehicles||[]]){if(M===h||M.axis&&M.axis!==h.axis&&Math.abs(h.u)<9.5)continue;let w=M.g.position,L=w.x-E.x,C=w.z-E.z,N=L*S+C*T,k=Math.abs(L*T-C*S),H=M.axis===h.axis||M.axis===void 0?.95:(M.len||3.6)*.5;if(k>H+.85)continue;let O=N-(h.len||3.6)*.5-(M.axis===h.axis?(M.len||3.6)*.5:1.05);O>-.4&&O<6.5&&(f=Math.min(f,Math.max(0,(O-.35)*.8)))}}h.hazardUntil&&h.hazardUntil>t&&(f=0),h.vel+=(f-h.vel)*Math.min(1,e*4),h.u+=h.dir*h.vel*e;let _=h.axis==="x"?88:66;h.u>_&&(h.u=-_),h.u<-_&&(h.u=_);let v=h.axis==="x"?h.u:h.lane,y=h.axis==="x"?h.lane:h.u;h.g.position.set(v,.04,y),h.g.rotation.y=h.axis==="x"?h.dir>0?Math.PI/2:-Math.PI/2:h.dir>0?0:Math.PI,wh(h.g,h.vel*e)}for(let h of i.birds){let f=h.seed,d=h.g.position,p,x,g,m=0;if(h.land){let[y,E]=h.home,S=y+Math.sin(f*3.1)*1.6,T=E+Math.cos(f*2.3)*.7,M=Math.hypot(s.x-d.x,s.z-d.z)<3.4||i.traffic.some(C=>Math.hypot(C.g.position.x-d.x,C.g.position.z-d.z)<3)||!(n>390&&n<1110)||(Math.floor(t/150)+Dd.indexOf(h.home))%3!==0;h.fly=(h.fly||0)+((M?1:0)-(h.fly||0))*Math.min(1,e*(M?2.2:.35));let w=h.walk;w.t-=e,w.t<=0&&(w.tx=Math.sin(f+t*.37+Math.random())*1.4,w.tz=Math.cos(f*1.7+t*.29)*.6,w.t=1.5+Math.random()*3),w.x+=(w.tx-w.x)*Math.min(1,e*.8),w.z+=(w.tz-w.z)*Math.min(1,e*.8);let L=t*.5+f;p=S+w.x+Math.sin(L)*h.fly*9,g=T+w.z+Math.cos(L)*h.fly*6,x=.27+h.fly*6.5+(h.fly<.1&&Math.abs(w.tx-w.x)>.05?Math.abs(Math.sin(t*9+f))*.015:0),h.g.rotation.x=h.fly<.1?Math.pow(Math.max(0,Math.sin(t*(h.species==="myna"?5:2.6)+f)),3)*.22:-.15*h.fly,h.g.visible=h.fly<.93,m=h.fly>.08?Math.sin(t*(h.species==="crow"?9:15)+f):0}else{h.g.visible=n>360&&n<1140;let y=t*h.spd*h.dir+f,E=Math.sin(t*.21+f)*.25;p=h.cx+Math.cos(y)*h.rad,g=h.cz+Math.sin(y)*h.rad*.8,x=h.alt+Math.sin(t*.4+f)*1.2,h.g.rotation.z=-h.dir*.28+E*.2,h.g.rotation.x=0,m=Math.sin(t*(h.species==="crow"?.6:1.1)+f)>(h.species==="crow"?-.1:.35)?Math.sin(t*2+f)*.12:Math.sin(t*(h.species==="crow"?8:13)+f)}let _=p-d.x,v=g-d.z;Math.hypot(_,v)>.004&&(h.g.rotation.y=Math.atan2(_,v)),d.set(p,x,g);for(let y=0;y<2;y++)h.wings[y]&&(h.wings[y].rotation.z=(y?1:-1)*m*.75)}let l=i.weather.mode,c=l==="rain"||l==="auto"&&Math.floor(t/75)%4===2;i.weather.wet+=(Number(c)-i.weather.wet)*Math.min(1,e*.65);for(let h of i.roadSurfaces)h.roughness=.77-i.weather.wet*.45,h.metalness=i.weather.wet*.17;let u=i.rain;if(u.visible=i.weather.wet>.1&&!i.indoor,u.material.opacity=i.weather.wet*.38,u.visible){u.position.set(s.x,.18,s.z);let h=u.geometry.attributes.position;for(let f=0;f<h.count;f+=2){let d=h.getY(f)-e*11;d<0&&(d+=15),h.setY(f,d),h.setY(f+1,d+.48)}h.needsUpdate=!0}}var Pa,wn,ai,Fh,J0,Oh,kh,Ai,Er,Ld,Dd,eg=Mn(()=>{Yn();Ma();yd();jo();Uh();Pa=ge(9209722),wn=ge(7106671,.42,.7),ai=ge(2566699),Fh=ge(14792522),J0=ge(9318447),Oh=ge(14866109),kh=ge(8479302),Ai=(i,e=0,t=0,n=0)=>{let s=new Ge;return i.add(s),s.position.set(e,t,n),s},Er=(i,e,t,n,s=.025)=>{let r=new P(...t),a=new P(...n),o=r.clone().add(a).multiplyScalar(.5),l=yt(i,e,o.x,o.y,o.z,s,r.distanceTo(a),!1);return l.quaternion.setFromUnitVectors(new P(0,1,0),a.sub(r).normalize()),l};Ld=[{name:"pigeon",scale:1,t:{"Pigeon plumage":7568513,"Wing feathers":5002846,"Iridescent pigeon neck":5074016,"Bird feet":11563114}},{name:"pigeon",scale:.97,t:{"Pigeon plumage":9080722,"Wing feathers":6120038,"Iridescent pigeon neck":5918578,"Bird feet":11563114}},{name:"pigeon",scale:1.02,t:{"Pigeon plumage":6249048,"Wing feathers":4143672,"Iridescent pigeon neck":4418138,"Bird feet":10840162}},{name:"pigeon",scale:.98,t:{"Pigeon plumage":13617858,"Wing feathers":11117723,"Iridescent pigeon neck":10134426,"Bird feet":12614258}},{name:"crow",scale:1.28,t:{"Pigeon plumage":1579291,"Wing feathers":987154,"Iridescent pigeon neck":6119524,"Bird feet":2105376}},{name:"myna",scale:.82,t:{"Pigeon plumage":6965811,"Wing feathers":2760472,"Iridescent pigeon neck":1775380,"Bird feet":14201402}}],Dd=[[-60,8.9],[-38,9.2],[14,-31],[22,-42],[12,30.5],[-20,-8.9],[40,9.1],[-70,-8.8]]});function tg(){let i=null,e,t,n,s,r,a=!1,o=0,l=0;function c(h,f){let d=i.createBuffer(1,3*i.sampleRate,i.sampleRate),p=d.getChannelData(0);for(let _=0;_<p.length;_++)p[_]=Math.random()*2-1;let x=i.createBufferSource(),g=i.createBiquadFilter(),m=i.createGain();return x.buffer=d,x.loop=!0,g.type="lowpass",g.frequency.value=h,m.gain.value=f,x.connect(g).connect(m).connect(e),x.start(),{g:m,f:g}}function u(h,f,d,p="sine",x=1){if(!i||!a)return;let g=i.createOscillator(),m=i.createGain(),_=i.currentTime;g.type=p,g.frequency.setValueAtTime(h,_),g.frequency.exponentialRampToValueAtTime(h*x,_+f),m.gain.setValueAtTime(.001,_),m.gain.linearRampToValueAtTime(d,_+.035),m.gain.exponentialRampToValueAtTime(.001,_+f),g.connect(m).connect(e),g.start(),g.stop(_+f+.02)}return{get enabled(){return a},async toggle(){if(!i){let h=window.AudioContext||window.webkitAudioContext;if(!h)return!1;i=new h,e=i.createGain(),e.gain.value=0,e.connect(i.destination),n=c(170,.12),s=c(1500,.017),r=c(1050,0)}return await i.resume(),a=!a,e.gain.setTargetAtTime(a?.4:0,i.currentTime,.12),a},step(h,f,d,p){if(!a||!i)return;l+=h;let x=f.indoor?.type==="cafe",g=!f.indoor,m=f.rail,_=Math.min(...f.traffic.map(y=>Math.hypot(y.g.position.x-d.x,y.g.position.z-d.z))),v=Math.hypot(m.g.position.x-d.x,m.g.position.z-d.z);n.g.gain.setTargetAtTime(g?.045+Math.max(0,1-_/18)*.2+(p?.phase==="ride"?.2:Math.max(0,1-v/30)*.09):.012,i.currentTime,.2),s.g.gain.setTargetAtTime(g?.014+f.weather.wet*.2:.009,i.currentTime,.2),r.g.gain.setTargetAtTime(x&&Math.sin(l*.6)>.5?.1:0,i.currentTime,.3),l>o&&(o=l+3+Math.random()*7,x?(u(830,.13,.045,"sine",.75),u(1190,.1,.025,"sine",.8)):g&&_<10&&Math.random()<.55?(u(310,.28,.065,"triangle",.93),u(412,.28,.035,"triangle",.95)):g&&(u(1750,.22,.025,"sine",1.45),setTimeout(()=>u(2430,.12,.019,"sine",.78),170)),(p?.phase==="ride"||v<12&&Math.abs(m.velocity)>1)&&u(83,.65,.06,"triangle",.75))},door(){u(440,.18,.05,"sine",.55)},crash(h=1){u(70,.55,.16*h,"sawtooth",.4),u(140,.3,.1*h,"square",.5),setTimeout(()=>u(1900,.18,.03,"triangle",.7),90)},horn(){u(392,.35,.07,"square",1),u(494,.35,.05,"square",1)},hit(){u(160,.12,.08,"square",.6)},pickup(){u(220,.09,.04,"sine",1.05)}}}var ng=Mn(()=>{});function zh(i=14042420){let e=new Ge,t=new Me({color:i,roughness:.35,metalness:.3}),n=new Me({color:1842204,roughness:.8}),s=new Me({color:14277081,metalness:.9,roughness:.2}),r=new Me({color:2761760,roughness:.7}),a=(o,l,c,u,h,f=0,d=0)=>{let p=new me(o,l);return p.position.set(c,u,h),p.rotation.set(f,0,d),p.castShadow=!0,e.add(p),p};for(let o of[-.62,.6]){let l=a(new di(.2,.065,10,24),n,0,.27,o,0,0);l.rotation.y=Math.PI/2;let c=a(new Zt(.1,.1,.1,16),s,0,.27,o,0,Math.PI/2)}return a(new ls(.2,.7,6,14),t,0,.48,-.18,Math.PI/2),a(new xt(.34,.1,.62),r,0,.72,-.25),a(new xt(.3,.5,.12),t,0,.62,.42,-.25),a(new Zt(.025,.025,.7,8),s,0,1,.5,0,Math.PI/2),a(new Zt(.075,.075,.06,16),new Me({color:16774872,emissive:16773312,emissiveIntensity:.6}),0,.95,.6,Math.PI/2),a(new xt(.06,.6,.06),s,0,.7,.5,-.3),e}function rg(i){let e=document.createElement("canvas");e.width=256,e.height=256;let t=e.getContext("2d");t.fillStyle=i.color,t.fillRect(0,0,256,256),t.fillStyle="#fff",t.font="bold 44px system-ui",t.textAlign="center",t.fillText(i.name.split(" ")[0].toUpperCase(),128,120),t.font="bold 30px system-ui",t.fillText(i.name.split(" ")[1]?.toUpperCase()||"",128,168);let n=new In(e);n.colorSpace=dt;let s=new Me({map:n,roughness:.6}),r=new me(new xt(.46,.42,.42),s);return r.castShadow=!0,r}function ag(i){let e=document.createElement("div");e.style.cssText="position:fixed;inset:0;z-index:60;background:#05070a;display:flex;flex-direction:column;align-items:center;justify-content:center;font-family:system-ui;color:#fff",e.innerHTML='<div style="font-size:13px;letter-spacing:.2em;opacity:.7">'+Bh+'</div><canvas width="420" height="640" style="max-width:94vw;max-height:76vh;border-radius:14px;background:#2b2f33;touch-action:none"></canvas><div style="margin-top:10px;display:flex;gap:10px"><button data-a="l" style="padding:14px 26px;font-size:20px;border-radius:12px">\u25C0</button><button data-a="x" style="padding:14px 18px;border-radius:12px">Exit</button><button data-a="r" style="padding:14px 26px;font-size:20px;border-radius:12px">\u25B6</button></div><div style="font-size:12px;opacity:.6;margin-top:6px">A/D or \u2190 \u2192 to switch lanes \xB7 Esc to quit</div>',document.body.append(e);let t=e.querySelector("canvas"),n=t.getContext("2d"),s=1,r=[],a=0,o=0,l=260,c=!0,u=+localStorage.getItem("playbox-best")||0,h,f=performance.now(),d=0,p=y=>70+y*140,x=y=>{y.code==="ArrowLeft"||y.code==="KeyA"?s=Math.max(0,s-1):y.code==="ArrowRight"||y.code==="KeyD"?s=Math.min(2,s+1):y.code==="Escape"?m():!c&&(y.code==="Space"||y.code==="Enter")&&g(),y.stopPropagation(),y.preventDefault()};function g(){r=[],a=0,o=0,l=260,c=!0,s=1}function m(){cancelAnimationFrame(h),removeEventListener("keydown",x,!0),e.remove(),i?.(Math.floor(u))}e.querySelectorAll("button").forEach(y=>y.onclick=()=>{let E=y.dataset.a;E==="l"?s=Math.max(0,s-1):E==="r"?s=Math.min(2,s+1):m(),!c&&E!=="x"&&g()}),addEventListener("keydown",x,!0);function _(y,E,S,T){n.save(),n.translate(y,E),T?(n.fillStyle="#1d1d1d",n.fillRect(-36,-52,72,104),n.fillStyle="#f2c91c",n.fillRect(-34,-50,68,58),n.fillStyle="#2a6b3a",n.fillRect(-34,8,68,40)):(n.fillStyle=S,n.beginPath(),n.roundRect(-34,-56,68,112,14),n.fill(),n.fillStyle="rgba(160,200,230,.8)",n.fillRect(-26,-36,52,22),n.fillRect(-26,20,52,18)),n.restore()}function v(y){let E=Math.min(.05,(y-f)/1e3);f=y,h=requestAnimationFrame(v),n.fillStyle="#34383c",n.fillRect(0,0,420,640),n.fillStyle="#c9c2b2",n.fillRect(0,0,14,640),n.fillRect(406,0,14,640),a+=E;let S=a*l%80;n.fillStyle="#e9e3d4";for(let T of[140,280])for(let M=-80+S;M<640;M+=80)n.fillRect(T-3,M,6,40);if(c){o+=E*10,l+=E*6,d-=E,d<=0&&(d=Math.max(.45,1.2-a*.01),r.push({l:Math.floor(Math.random()*3),y:-70,c:["#d64534","#2f6db5","#e8e8e8","#262626","#3f7d4b"][Math.floor(Math.random()*5)]}));for(let T of r)T.y+=l*E;r=r.filter(T=>T.y<720),r.some(T=>T.l===s&&Math.abs(T.y-560)<100)&&(c=!1,u=Math.max(u,o),localStorage.setItem("playbox-best",Math.floor(u)))}for(let T of r)_(p(T.l),T.y,T.c,!1);_(p(s),560,"",!0),n.fillStyle="#fff",n.font="bold 22px system-ui",n.fillText("MUMBAI RUSH",18,34),n.font="16px system-ui",n.fillText("Score "+Math.floor(o)+"   Best "+Math.floor(u),18,58),c||(n.fillStyle="rgba(0,0,0,.6)",n.fillRect(0,250,420,140),n.fillStyle="#fff",n.font="bold 30px system-ui",n.textAlign="center",n.fillText("TAKKAR!",210,300),n.font="16px system-ui",n.fillText("Space / \u25C0 \u25B6 to play again",210,340),n.textAlign="left")}h=requestAnimationFrame(v)}function og(i,e,t=[]){let n=[...t.map(r=>({...r,me:!0}))],s=i.filter(r=>!r.indoor&&r.name).slice(0,40);for(let r=0;r<s.length;r++){let a=s[r],o=a.lastRoutine||"evening",l=ig[o]||ig.evening,c=l[(Math.floor(e/45)+r)%l.length],u=vS[a.targetId]||"",h=(r*37+Math.floor(e))%180+2;n.push({who:a.name,role:a.role,text:c+(u?" \xB7 @ "+u:""),ago:h<60?h+"m":Math.floor(h/60)+"h",likes:(a.seed*13|0)%97+3,id:a.id})}return n.slice(0,18)}var Jo,sg,$o,Nd,Bh,vS,ig,Ud=Mn(()=>{Yn();Jo=[{id:"khaana",name:"Khaana Express",color:"#d64534",menu:[["Vada pav combo",90,18,3,6],["Chicken biryani",320,40,4,12],["Paneer thali",260,38,6,10],["Masala dosa",150,26,4,8],["Margherita pizza",420,36,1,12]]},{id:"swaad",name:"Swaad Now",color:"#f08a1c",menu:[["Pav bhaji",180,30,3,10],["Butter chicken + naan",380,42,3,12],["Veg hakka noodles",210,28,2,9],["Cold coffee",140,12,0,8],["Gulab jamun (4 pc)",120,10,0,9]]}],sg=[["Bike",49,1.9],["Auto",89,1.4],["Cab",199,1.1]],$o="SawaariGo",Nd="Chaupal",Bh="PlayBox 5";vS={coffee1:"Arabian Bean",coffee2:"Local Grounds",coffee3:"Harbour Roast",mall1:"Mumbai Central Plaza",mall2:"Westside Galleria",naawSneakers:"NAAW Sneakers",naawExperience:"NAAW Experience Centre",bazaarCentre:"Dadar Shopping Centre",station:"Dadar station",park:"the park",seafront:"Sea promenade"},ig={commute:["Local mein aaj bhi jagah nahi mili \u{1F605}","Traffic ne aaj phir late kara diya","Morning commute, earphones in \u{1F3A7}"],work:["Kaam full on chal raha hai","Meeting pe meeting...","Aaj ka target almost done \u2705"],lunch:["Lunch break! Kuch tasty mila","Dabba time \u{1F371}","Vada pav break, best break"],shopping:["Thodi shopping ho gayi \u{1F6CD}\uFE0F","Naye NAAW sneakers try kiye, mast fit!","Window shopping bas \u{1F604}"],evening:["Sunset dekha aaj, Mumbai \u2764\uFE0F","Chai aur dost, bas aur kya chahiye","Evening walk done"],return:["Ghar pahunch gaye, ab aaram","Long day, ab chill"],home:["Ghar pe hi hoon aaj"]}});function SS(i){if(!Fd.has(i)){let e=bS.load(i);e.colorSpace=dt,e.anisotropy=8,Fd.set(i,e)}return Fd.get(i)}function el(i,e,t,n,s,r,a,o=0,l=!1,c=.18){let u=SS(e),h=new Me({map:u,alphaTest:l?.5:0,side:ln,roughness:.7,emissive:16777215,emissiveMap:u,emissiveIntensity:c}),f=new me(new Xt(r,a),h);return f.position.set(t,n,s),f.rotation.y=o,f.userData.noCollider=!0,f.castShadow=!1,i.add(f),f}function wS(i,e,t,n,s){let r=new Ge;r.position.set(t,0,n),r.rotation.y=s,i.add(r);let a=We(9184292,{roughness:.5}),o=We(16513008,{emissive:16774108,emissiveIntensity:.55,roughness:.9}),l=We(1907997,{metalness:.7,roughness:.3}),c=new Me({color:13624296,transparent:!0,opacity:.16,roughness:.05,metalness:.2,depthWrite:!1}),u=(d,p,x,g,m,_,v)=>{let y=new me(Ad,d);return y.position.set(p,x,g),y.scale.set(m,_,v),y.castShadow=!0,y.receiveShadow=!0,r.add(y),y};u(a,0,.3,0,1.7,.6,.7),u(o,0,1.35,-.33,1.62,1.5,.04),u(o,0,2.1,0,1.7,.06,.7);for(let d of[-.84,.84])u(l,d,1.35,0,.04,1.55,.7);u(l,0,2.13,.34,1.72,.05,.04),u(l,0,.6,.34,1.72,.04,.04);let h=new me(new Xt(1.64,1.5),c);h.position.set(0,1.35,.35),h.userData.noCollider=!0,r.add(h),e.forEach((d,p)=>{let x=p?.4:-.4,g=new me(new Zt(.2,.22,p?.32:.18,24),We(15920355,{roughness:.6}));if(g.position.set(x,.6+(p?.16:.09),-.02),r.add(g),d?.[3]){let m=Ch(d[3],.3);m.position.set(x,.6+(p?.32:.18),-.02),m.rotation.y=Math.PI/2+(p?-.5:.5),r.add(m)}});let f=el(r,"assets/naaw/logo-red.png",0,1.85,-.3,.7,.7*429/853,0,!0,.2);return r}function ES(i,e,t,n){let s=t.path,r=s==="lux",a=s==="poor",o=r?14:a?8:11,l=r?12:a?8:10,c={id:"home-"+t.id,homeOf:t.id,x:t.x,z:t.z,label:t.label+" \xB7 Your home",sub:"Home",kind:"homeRoom",type:"home",district:t.district,from:0,to:24,width:o,depth:l,items:[],theme:7032378,staff:""},u=-260-n*40,h=0,f=new Ge;f.position.set(u,0,h),i.add(f),f.visible=!1,c.room={group:f,cx:u,cz:h,w:o,d:l,rects:[],points:[],shoppers:[],enter:{x:u,z:h-l/2+1.4}};let d=c.room,p=Sr(r?"#d9d2c6":"#9c7a5a",r?"tile":"dirt");p.repeat.set(4,4),q(f,We(r?14867407:11109731,{map:p,roughness:r?.35:.7}),0,-.06,0,o,.12,l,!1),q(f,ge(15854819),0,3.06,0,o,.12,l,!1);let x=ge(r?15327699:a?10466216:14205861,.9);for(let[J,Q,re,xe]of[[0,l/2,o,.2],[-o/2,0,.2,l],[o/2,0,.2,l]])q(f,x,J,1.5,Q,re,3,xe);q(f,x,-o/4-.6,1.5,-l/2,o/2-1.2,3,.2),q(f,x,o/4+.6,1.5,-l/2,o/2-1.2,3,.2),q(f,x,0,2.6,-l/2,2.4,.8,.2);let g=Aa(512,256,(J,Q,re)=>{let xe=J.createLinearGradient(0,0,0,re);xe.addColorStop(0,"#8fc0e0"),xe.addColorStop(1,"#f3d9b5"),J.fillStyle=xe,J.fillRect(0,0,Q,re);for(let ye=0;ye<26;ye++){let Ke=14+Math.random()*30,vt=40+Math.random()*150;J.fillStyle="rgba(60,70,85,"+(.5+Math.random()*.4)+")",J.fillRect(ye*20,re-vt,Ke,vt)}r&&(J.fillStyle="#5a969b",J.fillRect(0,re-30,Q,30))}),m=new me(new Xt(r?4.2:2.2,1.5),new jt({map:g}));m.position.set(0,1.7,l/2-.11),m.rotation.y=Math.PI,f.add(m),q(f,ge(3881787),0,1.7,l/2-.12,(r?4.2:2.2)+.12,1.62,.04,!1);let _=new ii(16770756,r?40:24,16,1.4);_.position.set(0,2.8,0),f.add(_);let v=We(r?9077112:a?8085061:5204602,{roughness:.95}),y=-o/2+2.2,E=.5;Oe(f,et,v,y,.25,E,2.4,.5,.95),Oe(f,et,v,y,.72,E-.38,2.4,.6,.25);for(let J of[-1,1])Oe(f,et,v,y+J*1.12,.5,E,.22,.5,.95);for(let J of[-.55,.55])Oe(f,et,We(14472131),y+J,.58,E+.05,1,.16,.75);Kn(d.rects,u+y,h+E,2.7,1.1),oi(f,d.points,c.id+"-sofa","Sofa","Chill karo, aaram",y,E+1.25,"sofa");let S=new me(new Xt(3,2),We(9184292,{roughness:1}));S.rotation.x=-Math.PI/2,S.position.set(y,.005,E+1.6),f.add(S);let T=l/2-.5;q(f,We(2827810,{roughness:.6}),y,.3,T,2.2,.6,.45);let M=q(f,We(855826,{roughness:.2,metalness:.4}),y,1.3,T+.05,1.9,1.1,.06),w=new me(new Xt(1.82,1.02),new jt({map:Aa(512,288,(J,Q,re)=>{let xe=J.createLinearGradient(0,0,Q,re);xe.addColorStop(0,"#14324a"),xe.addColorStop(1,"#521f2a"),J.fillStyle=xe,J.fillRect(0,0,Q,re),J.fillStyle="#fff",J.font="bold 44px system-ui",J.textAlign="center",J.fillText("PlayBox 5",Q/2,re/2),J.font="22px system-ui",J.fillText("Press E to play Mumbai Rush",Q/2,re/2+42)})}));w.position.set(y,1.3,T+.02),w.rotation.y=Math.PI,f.add(w);let L=new Ge;L.position.set(y+.75,.66,T-.02),f.add(L),Oe(L,et,We(15987699,{roughness:.3}),0,.14,0,.1,.32,.24),Oe(L,et,We(1118481,{roughness:.3}),0,.14,0,.06,.3,.2);let C=new Ge;C.position.set(y,.47,E+1.2),f.add(C),Oe(C,et,We(1710618,{roughness:.4}),0,0,0,.16,.04,.09);for(let J of[-1,1])Oe(C,et,We(1710618,{roughness:.4}),J*.07,-.005,.03,.05,.04,.08);q(f,We(7032378,{roughness:.5}),y,.22,E+1.2,1.1,.44,.6),Kn(d.rects,u+y,h+E+1.2,1.2,.7),Kn(d.rects,u+y,h+T,2.3,.6),oi(f,d.points,c.id+"-console","PlayBox 5","Game khelo: Mumbai Rush",y+1.3,T-1.1,"console");let N=o/2-1.6,k=l/2-1.8;q(f,We(5981750),N,.25,k,1.8,.5,2.1),Oe(f,et,We(15921128),N,.58,k,1.7,.18,2),Oe(f,et,We(r?9184292:6127510),N,.68,k-.25,1.74,.08,1.3);for(let J of[-.42,.42])Oe(f,et,We(16777215),N+J,.75,k+.75,.6,.14,.36);q(f,We(5981750),N,.75,k+1.03,1.8,1,.08),Kn(d.rects,u+N,h+k,1.9,2.2),oi(f,d.points,c.id+"-bed","Bed","So jao, subah tak",N-1.3,k-.4,"bed");let H=o/2-.6,O=-l/2+2.2;q(f,We(15262682),H,.45,O,1,.9,2.6),q(f,We(3881787,{roughness:.3}),H,.91,O,1.02,.04,2.62),yt(f,We(2236962),H,.95,O-.5,.12,.04),yt(f,We(2236962),H,.95,O-.05,.12,.04),q(f,We(14277081,{metalness:.5,roughness:.3}),H,.95,O+.9,.9,1.9,.7),Kn(d.rects,u+H,h+O,1.1,2.8),oi(f,d.points,c.id+"-kitchen","Kitchen","Khaana banao (\u20B960)",H-1.2,O,"kitchen");for(let[J,Q]of[[-o/2+.5,l/2-.6],[o/2-.5,-l/2+.6]]){yt(f,We(8018500),J,.25,Q,.22,.5);for(let re=0;re<7;re++)Bt(f,TS(Dh),J+Math.sin(re)*.18,.7+re*.08,Q+Math.cos(re)*.18,.18,.22,.18)}let G=new Ge;G.position.set(-o/2+.5,0,-l/2+1.2),f.add(G),q(G,We(7032378),0,.35,0,.4,.7,1.1),kd.slice(0,3).forEach((J,Q)=>{let re=gs(J[3],.3);re.rotation.y=Math.PI/2,re.position.set(0,.72,-.35+Q*.35),G.add(re)}),Kn(d.rects,u-o/2+.5,h-l/2+1.2,.5,1.2),oi(f,d.points,c.id+"-exit","Exit home","Bahar jao",0,-l/2+.9,"exit");let V={g:new Ge};return f.add(V.g),c.room.staff=V,c}function AS(i){return i/60%24}function lg(i,e,t,n){let r=(E,S)=>E+","+S,a=(E,S)=>[Math.round(E/2),Math.round(S/2)],[o,l]=a(e.g.position.x,e.g.position.z),[c,u]=a(t,n),h=(E,S)=>Ko(i.buildingRects,E*2,S*2);function f(E,S){for(let T=0;T<=4;T++)for(let M=-T;M<=T;M++)for(let w=-T;w<=T;w++)if(h(E+M,S+w))return[E+M,S+w];return[E,S]}[o,l]=f(o,l),[c,u]=f(c,u);let d=[{a:o,b:l,c:0,f:Math.hypot(c-o,u-l)}],p=new Map([[r(o,l),0]]),x=new Map,g=new Set,m=null,_=0;for(;d.length&&_++<5e3;){d.sort((T,M)=>M.f-T.f);let E=d.pop(),S=r(E.a,E.b);if(!g.has(S)){if(g.add(S),E.a===c&&E.b===u){m=S;break}for(let[T,M]of[[1,0],[-1,0],[0,1],[0,-1]]){let w=E.a+T,L=E.b+M;if(!h(w,L))continue;let C=r(w,L),N=Math.abs(w*2)<7||Math.abs(L*2)<7?1.4:1,k=E.c+N;k>=(p.get(C)??1/0)||(p.set(C,k),x.set(C,S),d.push({a:w,b:L,c:k,f:k+Math.hypot(w-c,L-u)}))}}}if(!m)return[{x:t,z:n}];let v=[],y=m;for(;y&&y!==r(o,l);){let[E,S]=y.split(",").map(Number);v.push({x:E*2,z:S*2}),y=x.get(y)}return v.reverse(),v.push({x:t,z:n}),v}function IS(i,e){let[t,n,s,r,a,o]=i.profile,l=AS(e),c=i.seed%5*.11;return l<6+c||l>22.3+c?{id:t,activity:"home"}:l<s-1?{id:a,activity:"breakfast"}:l<s?{id:n,activity:"commute"}:l>=12+i.seed%4*.32&&l<13.1+i.seed%4*.32?{id:a,activity:"lunch"}:l<r?i.seed%5===0&&l>=14&&l<16?{id:o,activity:"shopping"}:{id:n,activity:"work"}:l<r+1.7?{id:o,activity:"shopping"}:l<21.25?{id:i.seed%3===0?"seafront":"park",activity:"evening"}:{id:t,activity:"return"}}function Hh(i,e,t,n,s=14999248,r=0,a=1){if(Mr("CraftSneaker")){let d=Zo(s,a,!1);return d.rotation.y=r,d.position.set(e,t,n),i.add(d),d}let o=new Ge;o.position.set(e,t,n),o.rotation.y=r,o.scale.setScalar(a),i.add(o);let l=ge(s,.7),c=ge(15789538,.85),u=ge(s===14999248?4150604:15656919),h=new oa;h.moveTo(-.32,.11),h.lineTo(-.33,.25),h.quadraticCurveTo(-.29,.39,-.19,.39),h.quadraticCurveTo(-.115,.35,-.08,.285),h.quadraticCurveTo(.08,.24,.18,.2),h.quadraticCurveTo(.34,.19,.35,.12),h.lineTo(-.32,.11);let f=new _o(h,{depth:.185,bevelEnabled:!0,bevelSegments:3,steps:1,bevelSize:.038,bevelThickness:.035,curveSegments:12});f.translate(0,0,-.0925),f.rotateY(-Math.PI/2),Oe(o,f,l,0,0,0),Oe(o,et,c,0,.072,0,.29,.144,.73),Oe(o,et,Tr,0,.018,0,.27,.032,.69),Oe(o,et,u,0,.195,-.295,.263,.06,.08),Oe(o,et,Tr,0,.365,-.17,.14,.022,.14);for(let d=0;d<5;d++)q(o,Qo,0,.29-d*.019,-.075+d*.047,.16,.013,.018,!1);for(let d of[-1,1]){let p=q(o,u,d*.128,.196,.025,.013,.034,.14,!1);p.rotation.x=-.25*d}return o}function PS(i,e,t,n=.76){let s=Dt("CafeTable",i,e,0,t);if(s)return s.scale.set(n/.69,1,n/.69),s;yt(i,Gh,e,.74,t,n,.09),yt(i,hn,e,.34,t,.09,.65),yt(i,hn,e,.03,t,.34,.06)}function ug(i,e,t,n=0){let s=Dt("CafeChair",i,e,0,t,1,n);if(s)return s;let r=new Ge;r.position.set(e,0,t),r.rotation.y=n,i.add(r),Oe(r,et,Gh,0,.46,0,.53,.11,.52),Oe(r,et,ge(6320220),0,.83,-.21,.5,.52,.08);for(let a of[-.19,.19])for(let o of[-.18,.18])yt(r,hn,a,.22,o,.025,.42)}function fg(i,e,t,n=2.8,s=2.2,r=.52,a=0){let o=new Ge;o.position.set(e,0,t),o.rotation.y=a,i.add(o);let l=Dt("RetailShelf",o);if(l)return l.scale.set(n/2.84,1,r/.58),o;for(let c=.25;c<s;c+=.57)q(o,Gh,0,c,0,n,.08,r);for(let c of[-n/2,n/2])q(o,La,c,s/2,0,.06,s,r);return o}function Kn(i,e,t,n,s){i.push({x:e,z:t,w:n,d:s})}function oi(i,e,t,n,s,r,a,o){let l=new me(new Fs(.47,.61,28),new jt({color:o==="exit"?16766364:10938041,transparent:!0,opacity:.8,side:ln}));l.rotation.x=-Math.PI/2,l.position.set(r,.022,a),i.add(l),e.push({id:t,label:n,sub:s,x:r,z:a,kind:o})}function LS(i,e,t,n){let s=230+n*45,r=0,a=new Ge;a.position.set(s,0,r),i.add(a),a.visible=!1,t.room={group:a,cx:s,cz:r,w:t.width,d:t.depth,rects:[],points:[],shoppers:[]};let o=t.room,l=o.w,c=o.d,u=ge(t.theme),h=t.type==="shoe"||t.type==="experience",f=h?ge(16118250,.82):MS,d=Sr("#c6bda8","tile");d.repeat.set(5,6);let p=We(t.type==="experience"?9603192:11577754,{map:d,bumpMap:d,bumpScale:.013,roughness:.72});q(a,p,0,-.06,0,l,.12,c,!1),q(a,ge(14801611),0,4.06,0,l,.13,c,!1),q(a,u,0,2,c/2,l,4,.22),q(a,f,-l/2,2,0,.22,4,c),q(a,f,l/2,2,0,.22,4,c);let x=c/-2;q(a,f,-l/4-.7,2,x,l/2-1.4,4,.22),q(a,f,l/4+.7,2,x,l/2-1.4,4,.22),q(a,u,0,3.65,x,3,.7,.25);let g=t.type==="experience"||t.type==="shoe"?"#edf2e6":"#f3e6c8";if(h){t.type==="shoe"?el(a,"assets/naaw/logo-white.png",0,3,c/2-.13,3.4,3.4*429/853,Math.PI,!0,.35):el(a,"assets/naaw/logo-white.png",0,3.55,-c/2+.14,2,2*429/853,0,!0,.35);for(let S of[-1,1])el(a,"assets/naaw/logo-red.png",S*(l/2-.13),3.15,-c*.2,2.2,2.2*429/853,S*-Math.PI/2,!0,.25);q(a,u,0,.06,0,l-.6,.012,.9,!1)}else qt(a,t.brand,t.type==="experience"?"DESIGN \u2022 TRY \u2022 FEEL THE CITY":t.type==="shoe"?"ORIGINAL SNEAKER RETAIL":t.type==="mall"?"FASHION \xB7 LIFESTYLE \xB7 FOOD":t.type==="cafe"?"FRESHLY BREWED":"LOCAL EVERYDAY ESSENTIALS",0,2.85,c/2-.16,Math.min(l-2,12),1.45,Math.PI,"#273a32",g);for(let S of[-l*.27,0,l*.27])for(let T=-c*.33;T<c*.48;T+=4)q(a,La,S,3.83,T,.75,.1,.2,!1),q(a,We(16774361,{emissive:16768926,emissiveIntensity:.8}),S,3.73,T,.3,.13,.18,!1);let m=new ii(16772310,45,22,1.4);m.position.set(0,3.5,0),a.add(m);let _=l/2-2.7,v=c/2-3;Dt("CheckoutCounter",a,_,0,v)||(Oe(a,et,u,_,.6,v,3.6,1.2,1.1),Oe(a,et,Gh,_,1.23,v,3.8,.15,1.25),q(a,Tr,_-.65,1.52,v,.55,.45,.12),q(a,La,_-.65,1.3,v,.45,.08,.4),q(a,Tr,_+.65,1.34,v,.24,.13,.38)),Kn(o.rects,s+_,r+v,3.8,1.3),oi(a,o.points,t.id+"-counter","Checkout","Browse items or buy with game cash",_,v-1.9,"counter"),oi(a,o.points,t.id+"-exit","Exit to street","Return to the neighbourhood",0,x+1.1,"exit");let y=xs(a,{shirt:t.type==="experience"?2372909:7373689,pants:3948604,skin:11828311,hairLong:!0,height:1.03});y.g.position.set(_,0,v+1.15),y.g.rotation.y=Math.PI;let E={...y,name:t.staff,role:t.type==="cafe"?"Barista":t.type==="experience"?"NAAW experience guide":t.type==="shoe"?"NAAW sneaker specialist":"Retail associate",id:t.id+"-staff",indoor:t.id,baseX:s+_,baseZ:r+v+1.15,seed:100+n,say:"",sayUntil:0,local:!0,activity:"Assisting customers"};if(i.attach(y.g),E.g.visible=!1,e.npcs.push(E),t.room.staff=E,t.type==="shoe"||t.type==="experience"){let S=0;for(let T of[-1,1])for(let M=-c*.34;M<c*.35;M+=3.5){let w=fg(a,T*(l/2-1),M,2.9,2.45,.62,Math.PI/2);for(let L of[.38,.95,1.52,2.08])for(let C of[-.93,0,.93]){let N=t.items[S++%t.items.length];if(N[3]){let k=gs(N[3],.6);k.rotation.y=Math.PI/2+.32,k.position.set(C,L+.012,0),w.add(k)}else Hh(w,C,L+.04,0,N[2],Math.PI*.5,.85)}Kn(o.rects,s+T*(l/2-1),r+M,.75,3)}for(let T of[-2.7,2.7]){if(Oe(a,et,u,T,.61,0,2.6,1.22,2.2),q(a,Qo,T,1.25,0,2.7,.08,2.3),t.items[0][3])for(let[M,w,L]of[[T<0?0:2,-.62,.5],[T<0?1:3,.55,-.7]]){let C=Ch(t.items[M][3],.5);C.position.set(T+w,1.29,0),C.rotation.y=L,a.add(C)}else Hh(a,T-.62,1.29,0,t.items[0][2],.2,1.45),Hh(a,T+.52,1.29,0,t.items[1][2],-.3,1.45);Kn(o.rects,s+T,r,2.8,2.4)}if(t.type==="experience"){Oe(a,et,Qo,-3.5,.4,-4.5,3.7,.8,1.2),q(a,Tr,-3.5,.77,-5.05,3.7,.42,.18),Kn(o.rects,s-3.5,r-4.5,3.8,1.3);let T=Dt("ShoeDisplay",a,0,0,4.5,1,0);if(T?T.scale.set(2.1,1,2.4):Oe(a,et,u,0,.65,4.5,2.9,1.3,2.9),t.items[2][3])for(let M=0;M<3;M++){let w=Ch(t.items[M*3][3],.42);w.position.set(-1+M*1,1.33,4.5),w.rotation.y=Math.PI/2+(M-1)*.35,a.add(w)}else Hh(a,0,1.33,4.5,t.items[2][2],Math.PI/6,2.25);Kn(o.rects,s,r+4.5,3,3),qt(a,"NAAW STUDIO","MATERIAL \u2022 COMFORT \u2022 PERSONAL STYLE",-l/2+.15,2.6,3.8,7,1.4,Math.PI/2,"#21352c","#eee6cf"),qt(a,"wearnaaw.com","INSTAGRAM  @naaw_official",l/2-.15,2.85,-5.5,6.5,1.35,-Math.PI/2,"#20352c","#f4eadb"),oi(a,o.points,t.id+"-online","NAAW online","Website & Instagram",5.2,-5.5,"brand"),oi(a,o.points,t.id+"-experience","Experience table","Try a sneaker, explore materials",0,2,"experience"),oi(a,o.points,t.id+"-try","Try-on lounge","Choose your sneaker size",-3.5,-2.5,"try")}else oi(a,o.points,t.id+"-try","Sneaker display","Inspect and try a pair",0,-2.3,"try")}else if(t.type==="cafe"){for(let S of[-l*.26,l*.13])for(let T of[-3.8,.4,4.6])PS(a,S,T,.7),ug(a,S-.95,T,Math.PI/2),ug(a,S+.95,T,-Math.PI/2),Dt("CoffeeCup",a,S,.78,T)||yt(a,Qo,S,.87,T,.1,.22),Kn(o.rects,s+S,r+T,1.5,1.45);for(let S=0;S<3;S++)yt(a,La,_-.7+S*.38,1.55,v+.23,.13,.48);if(!Dt("EspressoMachine",a,_-.5,1.31,v+.2,1,Math.PI)){Oe(a,et,Tr,_-.5,1.73,v+.38,1.35,.85,.57);for(let S=-.45;S<=.45;S+=.45)yt(a,La,_+S,1.3,v-.1,.065,.2)}qt(a,"COFFEE BAR","Espresso \xB7 filter \xB7 cold brew",_,2.2,c/2-.18,4.8,.85,Math.PI,"#233a30","#f5e4c8"),oi(a,o.points,t.id+"-seat","Window seating","Sit and enjoy a coffee",-l*.26,-1.8,"seat")}else{for(let S of[-1,1])for(let T=-c*.36;T<c*.38;T+=6.4){let M=S*(l/2-3.15);q(a,u,M,1.2,T,.18,2.4,5.5,!1);let w=fg(a,M-S*1,T,4.7,2.3,.85,Math.PI/2);for(let L of[.35,.93,1.51,2.07])for(let C of[-1.7,-.53,.55,1.62]){let N=t.items[Math.abs(Math.floor(C*4+L*10))%t.items.length];Dt("FoldedGarment",w,C,L+.04,0,1,0,{"Clothing tint":N[2]})||Oe(w,et,ge(N[2]),C,L+.13,0,.56,.24,.47,!1)}Kn(o.rects,s+M-S,r+T,1,4.9),qt(a,S===1?"LIFESTYLE":"FASHION",t.type==="market"?"LOCAL GOODS":"RETAIL BAY",M-S*.3,2.9,T,4.2,1,-S*Math.PI/2,"#e1c99d","#26382d")}for(let S of[-3,4])Dt("MallPlanter",a,0,0,S)||(Oe(a,et,Qo,0,.48,S,3.4,.96,2.1),yt(a,ge(5600845),0,1.35,S,.44,.8),Bt(a,Dh[0],0,1.8,S,.68,.65,.68)),Kn(o.rects,s,r+S,3.5,2.2);oi(a,o.points,t.id+"-browse","Shopping aisle","Browse shops and products",0,-5,"browse")}for(let S=0;S<(t.type==="mall"?5:3);S++){let T=xs(i,{shirt:[10457720,5011314,10382696,6652578,12363654][S],pants:3752511,skin:[10971974,12157276,12684131][S%3],hairLong:S%2===0,build:.95}),M=s+(S%2?1.65:-1.65),w=r-c/2+3+S*2.2;T.g.position.set(M,0,w),T.g.visible=!1;let L={...T,name:["Isha","Ved","Anika","Nirav","Rohan"][S],role:"Customer",id:t.id+"-customer"+S,indoor:t.id,baseX:M,baseZ:w,seed:150+S,activity:"Browsing",say:"",sayUntil:0,local:!0,walkDir:S%2?1:-1};e.npcs.push(L),o.shoppers.push(L)}return o.points.forEach(S=>{S.x+=s,S.z+=r,S.store=t.id}),o.enter={x:s,z:r-c/2+2.4},o.exit={x:s,z:r-c/2+1.1},o}function pg(i,e){let t=e.city,n=We(9207921,{map:Sr("#8b8378","tile")}),s=ge(7830124);for(let a of[-43,56])for(let o of[-38.5,37])q(t,n,a,.05,o,a<0?73:51,.1,4.3,!1),q(t,s,a,.12,o-2.2,a<0?73:51,.14,.2,!1),q(t,s,a,.12,o+2.2,a<0?73:51,.14,.2,!1);for(let a of[-36.5,42,-12.7])q(t,n,a,.045,-25,3.5,.09,38,!1),q(t,n,a,.045,25,3.5,.09,32,!1);for(let a of[-38,37])for(let o of[-66,-36,-14,35,58,77])yt(t,hn,o,2.2,a-1.9,.055,4.4),q(t,hn,o,4.36,a-1.45,.13,.1,.93),q(t,We(16772027,{emissive:16765056,emissiveIntensity:.15}),o,4.25,a-1.02,.36,.11,.6,!1);for(let a of Ar){let o=a.z+(a.z<0?-1.1:1.1),l=a.z<0?1:-1,c=ge(a.theme);if(!Dt(a.type==="cafe"?"CafeFront":a.type==="shoe"||a.type==="experience"?"NaawFront":"MallFront",t,a.x,0,o,1,l===1?0:Math.PI)){q(t,c,a.x,1.55,o,6.2,3.1,.4),q(t,Ca,a.x,1.08,o+l*.25,1.75,2.16,.09);for(let d of[-2.02,2.02])q(t,Ra,a.x+d,1.17,o+l*.255,2.05,2.12,.08)}let h=a.type==="shoe"||a.type==="experience";if(qt(t,a.brand,a.type==="experience"?"EXPERIENCE CENTRE":a.type==="shoe"?"SNEAKER STORE":a.type==="cafe"?"COFFEE SHOP":a.type==="mall"?"MALL & FOOD COURT":"SHOPPING CENTRE",a.x,2.77,o+l*.43,5.95,.52,l===1?0:Math.PI,h?"#8c2424":"#23392f",h?"#fbf6ee":"#f2e7d0"),h){el(t,"assets/naaw/logo-patch.jpg",a.x,3.75,o+l*.5,1.9,1.9*578/1024,l===1?0:Math.PI,!1,.3);for(let[d,p]of[[-2.3,0],[2.3,1]])wS(t,[a.items[p],a.items[p+2]],a.x+d,o+l*.62,l===1?0:Math.PI)}let f=new me(new Fs(.52,.66,30),new jt({color:16764555,side:ln,transparent:!0,opacity:.85}));f.rotation.x=-Math.PI/2,f.position.set(a.x,.27,a.z),t.add(f),LS(i,e,a,Ar.indexOf(a))}let r=[];for(let[a,o,l,c,u,h]of[["bike-poor",-40,5.6,3108277,"Scooter","poor"],["bike-rent1",22,-5.6,14042420,"Scooter","rental"],["bike-rent2",-58,-5.6,15921906,"Scooter","rental"],["bike-rent3",62,5.6,2829099,"Scooter","rental"]]){let f=zh(c);t.add(f),f.position.set(o,.045,l),f.rotation.y=Math.PI/2,r.push({id:a,g:f,label:u,owner:h,heading:Math.PI/2,speed:0,len:1.9,bike:!0})}for(let[a,o,l,c,u,h]of[["car-lux",-48,-5.2,2108212,"Premium sedan","lux"],["car-rental",48,5.3,14212827,"Luxury SUV","rental"],["car-sport",-66,5.4,9980985,"Sport saloon","rental"],["car-mid",36,-5.3,6122878,"Family hatchback","mid"],["car-rent4",-20,5.3,9184292,"Sport coupe","rental"],["car-rent5",70,-5.3,2047275,"Luxury SUV","rental"],["car-rent6",-74,-5.3,13223096,"Executive sedan","rental"],["car-rent7",4,-5.3,2894892,"Grand tourer","rental"]]){let f=Lh(t,u.includes("SUV")?2:1,c);if(f.position.set(o,.045,l),f.rotation.y=Math.PI/2,u.includes("SUV")?f.scale.set(1.08,1.06,1.12):u.includes("Sport")&&f.scale.set(1.03,.86,1.13),!f.userData.assetName){q(f,La,0,.52,1.84,1.1,.27,.05,!1);for(let d=-.41;d<=.42;d+=.17)q(f,Tr,d,.52,1.87,.055,.24,.045,!1);q(f,Ra,0,1.49,-.2,1.08,.025,1.3,!1)}r.push({id:a,g:f,label:u,owner:h,heading:Math.PI/2,speed:0,len:3.85})}e.npcs.filter(a=>!a.indoor).forEach((a,o)=>{let l=RS[o];a.profile=l?[l[1],l[2],l[3],l[4],l[5],l[6]]:[cg[o%3],"poorWork",8,17,"coffee2","mall1"],a.activity="Out and about",a.path=[],a.targetId=null,a.idle=0});for(let a=0;a<hg.length;a++){let o=cg[a%3],l=dg(o),c=xs(t,{shirt:[9994076,6650768,7438952,10383464,9080199][a%5],pants:[4543322,3751491,7431767][a%3],skin:[10709581,11829338,12815208,9724740][a%4],hairLong:a%3===1,bag:a%4===0,height:.95+a%4*.033}),u=l.x+(a%5-2)*1.2,h=l.z+(l.z>0?-1:1)*.6;c.g.position.set(u,.24,h),e.npcs.push({...c,id:"living-"+a,name:hg[a],role:["Student","Retail assistant","Office worker","Designer","Resident"][a%5],profile:[o,["station","poorWork","midWork","luxWork"][a%4],8+a%3,15+a%5,["coffee1","coffee2","coffee3"][a%3],["naawExperience","naawSneakers","mall1","mall2","bazaarCentre"][a%5]],baseX:u,baseZ:h,seed:30+a,activity:"Out and about",path:[],targetId:null,say:"",sayUntil:0,idle:0})}return["luxHome","midHome","poorHome"].forEach((a,o)=>{let l=Vt.find(c=>c.id===a);l&&Ar.push(ES(i,e,l,o))}),e.stores=Ar,e.vehicles=r,e.indoor=null,e}function tl(i,e){for(let t of Ar){let n=t.id===e;t.room.group.visible=n,t.room.staff.g.visible=n,t.room.shoppers.forEach(s=>s.g.visible=n)}return i.indoor=e?ys(e):null,i.city.visible=!e,i.indoor}function Ri(i,e,t){if(!i.indoor)return Ko(i.buildingRects,e,t);let n=i.indoor.room;return Math.abs(e-n.cx)>n.w/2-.45||Math.abs(t-n.cz)>n.d/2-.45?!1:!n.rects.some(s=>Math.abs(e-s.x)<s.w/2+.35&&Math.abs(t-s.z)<s.d/2+.35)}function Od(i){return i.indoor?i.indoor.room.points:Vt}function mg(i,e,t,n,s,r,a){if(e.indoor){if(i.indoor?.id!==e.indoor)return e.g.visible=!1,0;let E=ys(e.indoor);if(e.g.visible=!e.walkDir||Vh(E,t)&&(Math.floor(t/75)+e.seed)%5!==0,!e.g.visible)return 0;if(r)return e.activity="Talking to you",0;if(e.local&&e.walkDir&&e.sayUntil<a){let S=e.g.position.z+e.walkDir*.54*n;if(Ri(i,e.g.position.x,S)&&Math.abs(S-e.baseZ)<2.8)return e.g.position.z=S,e.g.rotation.y=e.walkDir>0?0:Math.PI,.54;e.walkDir*=-1}return 0}if(!e.profile)return e.g.visible=!0,0;let o=IS(e,t);if(r)return e.g.visible=!0,e.activity="Talking to you",0;let l=dg(o.id);if(!l)return 0;e.activity=CS[o.activity];let c=l.x+(e.seed%5-2)*.65,u=l.z+(l.z>=0?-1:1)*.55,h=e.g.position;if(e.targetId!==o.id&&(e.targetId=o.id,e.path=lg(i,e,c,u),e.lastRoutine=o.activity,e.idle=0),Math.hypot(h.x-c,h.z-u)<1.05||!e.path.length){if(e.g.visible=o.activity!=="home",o.activity==="home")return 0;let E=a*.12+e.seed;if(o.activity==="shopping"||o.activity==="lunch"){let S=c+Math.sin(E)*1.02,T=u+Math.cos(E)*.55;if(Ko(i.buildingRects,S,T)){let M=S-h.x,w=T-h.z,L=Math.hypot(M,w);if(L>.08)return h.x+=M/L*Math.min(L,n*.37),h.z+=w/L*Math.min(L,n*.37),e.g.rotation.y=Math.atan2(M,w),.37}}return 0}if(e.g.visible=!0,e.sayUntil>a)return 0;let d=e.path[0],p=d.x-h.x,x=d.z-h.z,g=Math.hypot(p,x);if(g<.3)return e.path.shift(),0;let m=.9+e.seed%4*.1,_=Math.min(g,n*m),v=h.x+p/g*_,y=h.z+x/g*_;return Ko(i.buildingRects,v,y)?(h.x=v,h.z=y,e.g.rotation.y=Math.atan2(p,x),m):(e.idle+=n,e.idle>2&&(e.path=lg(i,e,c,u),e.idle=0),0)}var Tr,Gh,Qo,La,MS,kd,bS,Fd,HT,TS,Ar,ys,Vh,Da,cg,RS,hg,CS,dg,gg=Mn(()=>{Yn();Ma();Uh();Rd();Vo();Ud();jo();Tr=ge(2172963),Gh=ge(10912088),Qo=ge(15524812),La=ge(10855322,.35,.65),MS=ge(12760996),kd=[["NAAW Zari Red",3299,11024947,"naaw-zari-red"],["NAAW Neelkanth",3499,1976387,"naaw-neelkanth"],["NAAW Rooh",3299,12619122,"naaw-rooh"],["NAAW Kantha Blue",2999,2042436,"naaw-kantha-blue"],["NAAW Kantha Tan",2999,9788220,"naaw-kantha-tan"],["NAAW Kantha Olive Green",2999,4145443,"naaw-kantha-olive-green"],["NAAW Kantha Chocolate Brown",2999,4732205,"naaw-kantha-chocolate-brown"],["NAAW Zari Denim",3299,3227730,"naaw-zari-denim"],["NAAW Zari Mocha Brown",3299,5914676,"naaw-zari-mocha-brown"],["NAAW Chikankari Purple",3299,4008555,"naaw-chikenkadi-purple"]],bS=new Fn,Fd=new Map;HT={"naaw-zari-red":245/118,"naaw-neelkanth":275/134,"naaw-rooh":264/128,"naaw-kantha-blue":282/119,"naaw-kantha-tan":230/116,"naaw-kantha-olive-green":255/113,"naaw-kantha-chocolate-brown":246/124,"naaw-zari-denim":242/113,"naaw-zari-mocha-brown":245/112,"naaw-chikenkadi-purple":242/114};TS=i=>i[Math.floor(Math.random()*i.length)],Ar=[{id:"naawSneakers",x:-25,z:-10.4,label:"NAAW Sneakers",sub:"Sneaker retail store",kind:"store",district:"Bandra West",type:"shoe",from:10,to:22,width:16,depth:19,brand:"NAAW",theme:9184292,staff:"Zoya",items:kd},{id:"naawExperience",x:52,z:-10.4,label:"NAAW Experience Centre",sub:"Try \xB7 design \xB7 discover",kind:"store",district:"BKC",type:"experience",from:10,to:22,width:21,depth:24,brand:"NAAW EXPERIENCE",theme:9184292,staff:"Aisha",items:kd},{id:"coffee1",x:-66,z:-10.6,label:"Arabian Bean Coffee",sub:"Espresso & speciality coffee",kind:"store",district:"Bandra West",type:"cafe",from:7,to:23,width:14,depth:16,brand:"ARABIAN BEAN",theme:7099205,staff:"Ananya",items:[["Espresso",110,6705221],["Cappuccino",180,12423008],["Iced coffee",210,13349788],["Veg sandwich",160,11444340]]},{id:"coffee2",x:14.5,z:11.4,label:"Local Grounds Caf\xE9",sub:"Filter coffee \xB7 breakfast",kind:"store",district:"Dadar",type:"cafe",from:6,to:22,width:14,depth:15,brand:"LOCAL GROUNDS",theme:4615254,staff:"Riya",items:[["Filter coffee",65,5584935],["Masala chai",30,8478787],["Idli plate",95,14865590],["Cold brew",175,8679513]]},{id:"coffee3",x:70,z:-10.5,label:"Harbour Roast",sub:"Coffee & bakery",kind:"store",district:"Lower Parel",type:"cafe",from:7,to:23,width:14,depth:16,brand:"HARBOUR ROAST",theme:4349031,staff:"Dev",items:[["Americano",135,5981749],["Latte",190,14269588],["Croissant",135,14394985],["Mocha",210,8675658]]},{id:"mall1",x:70,z:11.1,label:"Mumbai Central Plaza",sub:"Shopping mall \xB7 food court",kind:"store",district:"Lower Parel",type:"mall",from:10,to:22,width:28,depth:30,brand:"MUMBAI CENTRAL PLAZA",theme:5599606,staff:"Kunal",items:[["Casual T-shirt",599,8755370],["Jeans",1499,5535115],["Sunglasses",499,4276542],["Food court meal",250,13280101]]},{id:"mall2",x:-65,z:11.4,label:"Westside Galleria Mall",sub:"Fashion \xB7 lifestyle \xB7 cinema",kind:"store",district:"Mumbai seafront",type:"mall",from:10,to:22,width:28,depth:30,brand:"WESTSIDE GALLERIA",theme:6708096,staff:"Mira",items:[["Cotton shirt",999,13090219],["Canvas bag",749,9868409],["Cinema ticket",280,14207397],["Food court thali",160,14199143]]},{id:"bazaarCentre",x:-25,z:11.25,label:"Dadar Shopping Centre",sub:"Everyday essentials \xB7 local shops",kind:"store",district:"Dadar",type:"market",from:8,to:22,width:22,depth:21,brand:"DADAR SHOPPING CENTRE",theme:9333317,staff:"Nilesh",items:[["Grocery bag",320,10984047],["Cotton socks",120,14275013],["Umbrella",250,7765646],["Phone charger",399,13222061]]}];Vt.push(...Ar);ys=i=>Ar.find(e=>e.id===i),Vh=(i,e)=>e/60>=i.from&&e/60<i.to,Da=()=>{let i=new Date(Date.now()+198e5);return{minutes:i.getUTCHours()*60+i.getUTCMinutes()+i.getUTCSeconds()/60,date:i.toISOString().slice(0,10)}};cg=["luxHome","midHome","poorHome"],RS=[["Anita Tai","poorHome","chai",6,15,"bazaarCentre","park"],["Rafiq","poorHome","poorWork",8,18,"coffee2","bazaarCentre"],["Meera","luxHome","luxWork",9,18,"coffee1","naawExperience"],["Vikram","midHome","station",8,17,"coffee2","mall1"],["Kabir","poorHome","poorWork",9,17,"chai","mall2"],["Neha","midHome","midWork",9,18,"coffee3","naawSneakers"],["Sameer","poorHome","poorWork",8,16,"coffee2","bazaarCentre"],["Pooja","luxHome","luxWork",10,18,"coffee1","naawExperience"],["Aarav","luxHome","luxWork",9,17,"coffee1","mall2"],["Sana","midHome","station",8,15,"coffee3","naawSneakers"],["Deepak","poorHome","station",7,19,"chai","mall1"],["Reena","midHome","midWork",10,19,"coffee3","mall1"],["Ishaan","poorHome","poorWork",8,17,"coffee2","bazaarCentre"],["Arjun","midHome","midWork",9,18,"coffee3","mall1"],["Farah","midHome","station",8,15,"coffee2","naawExperience"]],hg=["Nikhil","Priya","Omkar","Mansi","Zain","Tara","Sahil","Nisha","Aman","Ira","Yusuf","Simran","Jay","Avni","Rohan","Zara"],CS={home:"At home",commute:"On the way to work",breakfast:"Getting breakfast",work:"Working",lunch:"Lunch break",shopping:"Visiting shops",evening:"Evening walk",return:"Heading home"},dg=i=>Vt.find(e=>e.id===i)});var p2=nx(()=>{Yn();Ma();yd();k0();eg();Uh();ng();Vo();Ud();jo();jo();gg();var oe=i=>document.getElementById(i),bt=(i,e)=>oe(i).classList.toggle("hidden",!e),Bn={lux:{title:"Luxury life",area:"Bandra West",home:"luxHome",work:"luxWork",money:2e5,wage:5400,rent:2330,job:"Brand strategist",desc:"A sea-view home, career in BKC, and expensive responsibilities."},mid:{title:"Middle-class life",area:"Andheri",home:"midHome",work:"midWork",money:35e3,wage:1600,rent:767,job:"Office executive",desc:"A rented apartment, commuting, work and family responsibilities."},poor:{title:"Low-income life",area:"Dharavi",home:"poorHome",work:"poorWork",money:2800,wage:690,rent:277,job:"Shop assistant",desc:"A modest room, small budget, community and room to grow."}},St=i=>"\u20B9"+Math.round(i).toLocaleString("en-IN"),Ci=(i,e=0,t=100)=>Math.min(t,Math.max(e,i)),li=i=>String(i).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),Pg="mumbai-3d-life-v1",Ln=null;try{Ln=JSON.parse(localStorage.getItem(Pg)||"null"),Bn[Ln?.path]||(Ln=null)}catch{}var Xs="mid",D=null,mt=null,On=0,Tn=!1,yn=!1,at=null,nl=!0,Cr="third",un=null,Tt=new Set,Na=null,En=Math.PI/2,rl=.13,vs=0,xg,Bd=0,zd=0,Wh=0,xn=0,_g=3,Yt,en,_n,z,gn,Yd,Vn,Wt=null,ht=null,al={distance:0,clear:!0,blocked:!1},Ys=tg(),qs={x:0,y:0},il=matchMedia("(pointer: coarse)").matches;/[?&]qa\b/.test(location.search)&&(window.__qa={get world(){return z},get state(){return D},get camera(){return _n},get boom(){return al},get driving(){return mt},keys:()=>Tt});var sA=new P,an=new P,rA=new P,aA=new P,Ua=new Map,DS=oe("labels");function Xh(i,e,t=!1,n=""){let s=document.createElement("div");s.className="world-label"+(t?" marker "+n:"");let r=document.createElement("div");r.className="say hidden";let a=document.createElement("span");a.textContent=e,s.append(r,a),DS.append(s);let o={el:s,bubble:r,title:a};return Ua.set(i,o),o}async function NS(){try{Yt=new mh({antialias:!0,alpha:!1,powerPreference:"high-performance"}),Yt.setPixelRatio(Math.min(window.devicePixelRatio,il?1:1.35)),Yt.setSize(innerWidth,innerHeight),Yt.shadowMap.enabled=!0,Yt.shadowMap.autoUpdate=!1,Yt.shadowMap.needsUpdate=!0,Yt.shadowMap.type=yc,Yt.toneMapping=Co,Yt.toneMappingExposure=1.04,Yt.outputColorSpace=dt,oe("viewport").append(Yt.domElement)}catch(r){console.error(r),bt("fatal",!0);return}en=new as,en.background=new Ae(12111306),en.fog=new Qa(10266536,.009),_n=new $t(58,innerWidth/innerHeight,.065,420),Yd=new fr(14083563,7628378,1.2),en.add(Yd),gn=new Gi(16768704,3.15),gn.position.set(-30,58,27),gn.castShadow=!0,gn.shadow.mapSize.set(il?1024:2048,il?1024:2048),gn.shadow.camera.left=-28,gn.shadow.camera.right=28,gn.shadow.camera.top=28,gn.shadow.camera.bottom=-28,gn.shadow.camera.near=1,gn.shadow.camera.far=165,gn.shadow.normalBias=.022,gn.shadow.bias=-15e-5,en.add(gn),en.add(gn.target);let i=new xa(Yt),e=new Rh;en.environment=i.fromScene(e,.045).texture,en.environmentIntensity=.46,e.dispose(),i.dispose(),oe("newGame").disabled=!0,oe("loadProgress").textContent="Loading Blender model packs\u2026",await R0((r,a)=>{oe("loadProgress").textContent="Loading Blender model packs "+r+"/"+a}),oe("loadProgress").textContent="Building city\u2026",Vn=K0(en.environment),z=$0(en,pg(en,G0(en))),s2();for(let r of z.npcs)Xh(r.id,r.name);for(let r of Vt)Xh(r.id,r.label,!0,r.kind);for(let r of z.stores)for(let a of r.room.points)Xh(a.id,a.label,!0,a.kind);for(let r of z.vehicles)Xh(r.id,r.label,!0,"vehicle");z.player.g.position.set(-43,.24,-10.4),z.player.g.rotation.y=En,ji(),Yt.domElement.addEventListener("pointerdown",r=>{r.button===0&&(Na={x:r.clientX,y:r.clientY},Yt.domElement.setPointerCapture(r.pointerId))}),Yt.domElement.addEventListener("pointermove",r=>{if(!Na)return;let a=r.clientX-Na.x,o=r.clientY-Na.y;if(Na={x:r.clientX,y:r.clientY},Wt){Vn.rotate(a,o);return}ht||(En-=a*.0055,rl=Ci(rl+o*.004,-.25,.66))});for(let r of["pointerup","pointercancel","lostpointercapture"])Yt.domElement.addEventListener(r,()=>Na=null);Yt.domElement.addEventListener("wheel",r=>{Wt&&(r.preventDefault(),oe("inspectZoom").value=Vn.zoom(Vn.getZoom()+r.deltaY*.0015))},{passive:!1}),Yt.domElement.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("resize",()=>{_n.aspect=innerWidth/innerHeight,_n.updateProjectionMatrix(),Yt.setSize(innerWidth,innerHeight)}),US(),oe("newGame").disabled=!1,oe("loadProgress").textContent=Sh().errors.length?"Some 3D models could not load; fallback geometry enabled.":"",bt("loadProgress",Sh().errors.length>0),new URLSearchParams(location.search).has("qa")&&d2();let t=new Ao,n=0;function s(){requestAnimationFrame(s);let r=Math.min(.045,t.getDelta());Ng(r),(++n%(il?4:3)===0||Wt)&&(Yt.shadowMap.needsUpdate=!0),Wt?(Vn.step(r,innerWidth,innerHeight),Yt.render(Vn.scene,Vn.camera)):Yt.render(en,_n)}s()}function US(){oe("pathGrid").innerHTML=Object.entries(Bn).map(([s,r])=>'<button class="path-card '+(s===Xs?"active":"")+'" data-path="'+s+'"><strong>'+r.title+"</strong><b>"+St(r.money)+"</b><small>"+r.desc+"</small></button>").join(""),document.querySelectorAll("[data-path]").forEach(s=>s.onclick=()=>{Xs=s.dataset.path,document.querySelectorAll("[data-path]").forEach(a=>a.classList.toggle("active",a===s)),oe("newGame").textContent="Start "+Bn[Xs].title.toLowerCase();let r=Vt.find(a=>a.id===Bn[Xs].home);z.player.g.position.set(r.x+2.2,.24,r.z),En=Math.PI/2,ji()}),oe("newGame").textContent="Start "+Bn[Xs].title.toLowerCase(),oe("newGame").onclick=()=>{let s=oe("name").value.trim()||"Player";Ln?Nt("Start a new life?","This replaces your locally saved character.",[["Start new",()=>yg(s),!0],["Cancel",nt]]):yg(s)},Ln&&bt("continueGame",!0),oe("continueGame").onclick=()=>FS(),document.addEventListener("keydown",s=>{if(zg=!!s.getModifierState?.("CapsLock"),s.code==="KeyR"&&Tn&&!yn&&!at&&!(s.target.matches&&s.target.matches("input,textarea"))){Ms=!Ms;let r=oe("runButton");r&&r.classList.toggle("on",Ms),Ze(Ms?"Daudna ON (R se band)":"Daudna OFF")}if(Wt&&!(s.target.matches&&s.target.matches("input,textarea"))){let r=s.code,a={ArrowLeft:[-28,0],KeyA:[-28,0],ArrowRight:[28,0],KeyD:[28,0],ArrowUp:[0,-28],KeyW:[0,-28],ArrowDown:[0,28],KeyS:[0,28]}[r];if(a){Vn.rotate(a[0],a[1]),s.preventDefault();return}if(r==="Equal"||r==="NumpadAdd"||r==="Minus"||r==="NumpadSubtract"){let o=Vn.zoom(Vn.getZoom()+(r==="Minus"||r==="NumpadSubtract"?.15:-.15));oe("inspectZoom").value=o,s.preventDefault();return}}if(Tn&&!at&&!(s.target.matches&&s.target.matches("input,textarea"))&&/^Key[A-Z]$/.test(s.code)){qh=(qh+s.code.slice(3)).slice(-10);for(let r in Hg)if(qh.endsWith(r)){qh="",Gg(r);break}}if(s.code==="Space"&&Tn&&!yn&&!at&&!mt&&!Wt&&Ws===0&&!(s.target.matches&&s.target.matches("input,textarea"))&&(sl=3.3,D&&(D.energy=Ci(D.energy-.3))),s.target.matches("input,textarea")){s.code==="Escape"&&(s.target.blur(),at&&Kh());return}if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space","KeyW","KeyA","KeyS","KeyD"].includes(s.code)&&s.preventDefault(),!s.repeat&&(Tt.add(s.code),!!Tn)){if(Wt){(s.code==="Escape"||s.code==="KeyE")&&qd();return}if(ht){s.code==="Escape"&&ht.phase==="waiting"&&jd();return}s.code==="KeyE"&&Mg(),s.code==="KeyF"&&Zd(),s.code==="KeyV"&&bg(),s.code==="KeyM"&&Ag(),s.code==="KeyP"&&!s.target.matches?.("input,textarea")&&ol(),s.code==="Escape"&&(at?Kh():yn?nt():Sg())}}),document.addEventListener("keyup",s=>Tt.delete(s.code)),window.addEventListener("blur",()=>Tt.clear()),document.querySelectorAll("[data-move]").forEach(s=>{let r=s.dataset.move;s.onpointerdown=a=>{a.preventDefault(),s.setPointerCapture(a.pointerId),Tt.add(r)};for(let a of["pointerup","pointercancel","lostpointercapture"])s.addEventListener(a,()=>Tt.delete(r))});let i=oe("joystick"),e=oe("joystickKnob"),t=null;function n(s){let r=i.getBoundingClientRect(),a=(s.clientX-r.left-r.width/2)/(r.width*.39),o=(s.clientY-r.top-r.height/2)/(r.height*.39),l=Math.max(1,Math.hypot(a,o));qs={x:a/l,y:-o/l},e.style.transform="translate("+qs.x*35+"px,"+-qs.y*35+"px)"}i.onpointerdown=s=>{s.preventDefault(),t=s.pointerId,i.setPointerCapture(s.pointerId),n(s)},i.onpointermove=s=>{s.pointerId===t&&n(s)};for(let s of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(s,()=>{t=null,qs={x:0,y:0},e.style.transform="translate(0,0)"});oe("audioToggle").onclick=async()=>{oe("audioToggle").textContent=await Ys.toggle()?"\u266A Sound on":"\u266A Sound off"},oe("inspectClose").onclick=qd,oe("inspectZoom").oninput=s=>Vn.zoom(Number(s.target.value)),oe("inspectSole").onclick=()=>Vn.sole(),oe("inspectGrip").onclick=()=>Vn.grip(),oe("inspectTry").onclick=()=>{Wt&&(z.player.shoeMat.color.setHex(Wt[2]),Wt[3]&&Ea(z.player,Wt[3]),ot("mood",3),Ut("Inspected and tried a sample sneaker"),qd(),Ze("Sample sneaker tried on"))},oe("railCancel").onclick=jd,oe("touchInteract").onclick=Mg,oe("driveButton").onclick=Zd,oe("camera").onclick=bg,oe("mapButton").onclick=Ag,oe("journal").onclick=a2,oe("runButton")&&(oe("runButton").onclick=()=>{Ms=!Ms,oe("runButton").classList.toggle("on",Ms),Ze(Ms?"Daudna ON":"Daudna OFF")}),oe("phoneButton")&&(oe("phoneButton").onclick=ol),oe("pause").onclick=Sg,oe("closeChat").onclick=Kh,oe("voice").onclick=()=>{nl=!nl,oe("voice").textContent=nl?"\u{1F50A} Voice on":"\u{1F50A} Voice",nl&&at?.last&&Fg(at.last)},oe("chatForm").onsubmit=s=>{s.preventDefault();let r=oe("chatInput");r.value.trim()&&kg(r.value.trim()),r.value=""}}function yg(i){let e=Bn[Xs],t=Vt.find(s=>s.id===e.home),n=Da();D={name:i,path:Xs,cash:e.money,day:1,time:n.minutes,clockMode:"live",liveDate:n.date,inventory:[],inside:null,lastStreet:null,rentals:{},energy:87,health:85,mood:75,skill:20,level:1,jobDay:0,earned:0,spent:0,debt:0,friends:{},log:[],x:t.x+2.2,z:t.z,visits:[],chats:0},En=Math.PI/2,Lg(),Ut("A new life begins in "+e.area+". Walk toward a person to say hello.")}function FS(){D={...Ln,friends:Ln.friends||{},log:Ln.log||[],visits:Ln.visits||[],debt:Ln.debt||0,clockMode:Ln.clockMode||"live",liveDate:Ln.liveDate||Da().date,inventory:Ln.inventory||[],rentals:Ln.rentals||{},inside:Ln.inside||null},Xs=D.path,Lg(),Ze("Welcome back, "+D.name)}function Lg(){if(ht=null,Wt=null,bt("railRide",!1),bt("inspection",!1),yn=!1,Tn=!0,at=null,mt=null,On=0,D.inside&&!ys(D.inside)&&(D.inside=null),!Number.isFinite(D.x)||!Number.isFinite(D.z)){let e=Vt.find(t=>t.id===Bn[D.path].home);D.x=e.x,D.z=e.z,D.inside=null}tl(z,D.inside),D.clockMode==="live"&&$h(),bt("modal",!1),bt("start",!1),bt("conversation",!1),Tt.clear(),z.player.g.position.set(D.x,D.inside?0:.24,D.z),!D.inside&&(Math.hypot(D.x-12,D.z-35)<4||Math.hypot(D.x-10.8,D.z+36)<4)&&(En=-Math.PI/2),z.player.g.rotation.y=En;let i=D.inventory?.filter(e=>e.equipped).pop();i&&(z.player.shoeMat.color.setHex(i.color),i.slug&&Ea(z.player,i.slug)),ji(),Ft(),jn(),Ze("Welcome, "+D.name+"!")}function jn(){if(D){D.x=z.player.g.position.x,D.z=z.player.g.position.z;try{Ln=JSON.parse(JSON.stringify(D)),localStorage.setItem(Pg,JSON.stringify(Ln))}catch{}}}function Ut(i){D&&(D.log.unshift("Day "+D.day+" \xB7 "+i),D.log=D.log.slice(0,70),jn())}function Ze(i){oe("notify").textContent=i,oe("notify").classList.add("show"),clearTimeout(xg),xg=setTimeout(()=>oe("notify").classList.remove("show"),2900)}function kS(i){let e=Math.floor(i%1440);return String(Math.floor(e/60)).padStart(2,"0")+":"+String(e%60).padStart(2,"0")}function $h(){if(!D||D.clockMode!=="live")return;let i=Da();if(D.liveDate&&D.liveDate!==i.date){let e=Math.min(30,Math.max(0,Math.round((Date.parse(i.date)-Date.parse(D.liveDate))/864e5)));for(let t=0;t<e;t++)Dg()}D.liveDate=i.date,D.time=i.minutes}function Ii(i){if(D){if(D.clockMode==="live"){$h(),Ft();return}for(D.time+=i;D.time>=1440;)D.time-=1440,Dg();Ft()}}function Dg(){D.day++;let i=Bn[D.path].rent,e=Math.min(i,D.cash);D.cash-=e,D.spent+=e,D.debt+=i-e,D.energy=Ci(D.energy-8),Ut("Daily rent and essentials "+St(i)+(i>e?" \xB7 "+St(i-e)+" unpaid":" charged")),Ze("Day "+D.day+" \xB7 Household costs "+St(i))}function bs(i){return i<0&&D.cash<-i?(Ze("Not enough cash."),!1):(D.cash+=i,i>0?D.earned+=i:D.spent-=i,!0)}function ot(i,e){D[i]=Ci((D[i]||0)+e)}function Ft(){if(!D)return;oe("day").textContent=D.day,oe("clock").textContent=kS(D.time),oe("clockMode").textContent=D.clockMode==="live"?"LIVE IST":"90\xD7 TIME",oe("cash").textContent=St(D.cash);for(let a of["energy","health","mood"])oe(a+"Val").textContent=Math.round(D[a]),oe(a+"Bar").style.width=Ci(D[a])+"%",oe(a+"Bar").style.background=D[a]<30?"#f4a195":D[a]<55?"#ffca8b":"#a1e8b7";bt("naawLinks",z.indoor?.id==="naawExperience");let i=Bn[D.path],e=z.indoor||OS();oe("district").textContent=(e?.district||i.area).toUpperCase(),oe("location").textContent=z.indoor?.label||e?.label||"Mumbai streets";let t=Vt.find(a=>a.id===i.work),n=Vt.find(a=>a.id===i.home),s=Math.round(Math.hypot(z.player.g.position.x-t.x,z.player.g.position.z-t.z)),r=z.indoor?["Explore "+z.indoor.label,"Walk to a display, checkout, or person. E to interact."]:mt?["Driving \xB7 "+mt.label,"W/S accelerate and brake \xB7 A/D steer \xB7 F exit"]:D.waypoint?(a=>[a.label,Math.round(Math.hypot(z.player.g.position.x-a.x,z.player.g.position.z-a.z))+" m away \xB7 Follow the blue map marker."])(Vt.find(a=>a.id===D.waypoint)||t):D.jobDay===D.day?["Explore after work","Talk to neighbours, get food, or rest at "+n.label+"."]:["Go to work",t.label+" \xB7 "+s+" m away. Follow the green map marker."];oe("objectiveTitle").textContent=r[0],oe("objectiveText").textContent=r[1],oe("career").textContent=i.job+" \xB7 Skill "+Math.round(D.skill)+"% \xB7 Level "+D.level}function OS(){let i=z.player.g.position,e=1/0,t=null;for(let n of Vt){let s=Math.hypot(i.x-n.x,i.z-n.z);s<e&&(e=s,t=n)}return e<26?t:null}function Zh(i,e,t){let n=Math.atan2(Math.sin(e-i),Math.cos(e-i));return i+n*t}var Rr=0,Yh=[];function BS(i,e,t){let n=!1;for(let s of z.npcs){if(!s.g.visible||s.indoor)continue;let r=s.g.position;if(Math.hypot(r.x-e,r.z-t)<2.4){n=!0;let o=r.x-e,l=r.z-t,c=Math.hypot(o,l)||1,u=r.x+o/c*.09,h=r.z+l/c*.09;Sa(z,Ri,u,h,.22,!1)&&(r.x=u,r.z=h),(!s.say||s.sayUntil<xn)&&(s.say=["Arre dekh ke chala!","Oye! Horn toh maar!","Bhai aaram se!","Dhyan se chala na!"][Math.floor(Math.random()*4)],s.sayUntil=xn+2.6)}}return n&&Math.abs(On)>2&&Ys.horn?.(),n}function zS(i,e){let t=xn;if(i.lastCrash&&t-i.lastCrash<1.2)return;i.lastCrash=t,i.damage=(i.damage||0)+e,Rr=Math.min(.6,.12+e*.035),Ys.crash?.(Math.min(1.4,e/7));let n=z.traffic.find(r=>r.g.position.distanceTo(i.g.position)<5.2);n&&(n.hazardUntil=t+6,n.vel=0);let s=i.g.children[0];s&&i.damage>8&&(s.rotation.z=Math.min(.05,(i.damage-8)*.004),s.scale.z=Math.max(.95,1-(i.damage-8)*.002));for(let r=0;r<6;r++){let a=new me(new Sn(.25,8,6),new Me({color:7829367,transparent:!0,opacity:.55,depthWrite:!1}));a.position.copy(i.g.position).add(new P(Math.sin(i.heading)*1.9+(Math.random()-.5),.9,Math.cos(i.heading)*1.9+(Math.random()-.5))),a.userData.noCollider=!0,en.add(a),Yh.push({m:a,life:2.2+Math.random()})}if(D){let r=Math.round(Math.min(25,e*1.6));D.health=Ci(D.health-r),D.mood=Ci(D.mood-6);let a=n?1500:e>7?800:0;a&&D.cash>=a&&(D.cash-=a),Ze(n?"Accident! Doosri gaadi se takkar, \u20B91,500 bharpai di. Health -"+r:"Takkar ho gayi! Gaadi ko nuksaan hua. Health -"+r)}}function HS(i){Rr=Math.max(0,Rr-i*1.4),Rr>0&&_n.position.add(new P((Math.random()-.5)*Rr,(Math.random()-.5)*Rr,(Math.random()-.5)*Rr));for(let e=Yh.length-1;e>=0;e--){let t=Yh[e];t.life-=i,t.m.position.y+=i*.9,t.m.scale.multiplyScalar(1+i*.7),t.m.material.opacity=Math.max(0,t.life*.25),t.life<=0&&(en.remove(t.m),t.m.geometry.dispose(),t.m.material.dispose(),Yh.splice(e,1))}}function GS(){let i=z.player.g.position,e=[];for(let t of z.npcs){if(!t.g.visible||t===at?.npc||(z.indoor?t.indoor!==z.indoor.id:t.indoor))continue;let n=t.g.position;Math.abs(n.x-i.x)<3&&Math.abs(n.z-i.z)<3&&e.push({x:n.x,z:n.z,r:.27})}if(!z.indoor)for(let t of Qh){if(!t.g.visible)continue;let n=t.g.position;Math.abs(n.x-i.x)<3&&Math.abs(n.z-i.z)<3&&Math.abs(n.y-i.y)<2&&e.push({x:n.x,z:n.z,r:.27})}return e}function VS(i,e,t=[]){return Sa(z,Ri,i,e,.3,!0)&&!t.some(n=>Math.hypot(i-n.x,e-n.z)<.3+n.r)}function WS(i,e,t){let n=GS(),s=Math.max(1,Math.ceil(Math.hypot(e,t)/.12)),r=!1;for(let a=0;a<s;a++){let o=e/s,l=t/s,c=null,u=(h,f)=>VS(h,f,n)?!0:Ri(z,h,f)?(c===null&&(c=xd(z,i.x,i.z,.3,!0,n)),c>0&&xd(z,h,f,.3,!0,n)<c-1e-4):!1;if(u(i.x+o,i.z+l)){i.x+=o,i.z+=l,r=!0;continue}if(Math.abs(o)>1e-6&&u(i.x+o,i.z)){i.x+=o,r=!0;continue}if(Math.abs(l)>1e-6&&u(i.x,i.z+l)){i.z+=l,r=!0;continue}break}return r}function XS(){if(mt)return;let i=z.player.g.position,e=Ah(z,Ri,i.x,i.z);if(!e){let t=z.indoor?z.indoor.room.enter:Vt.find(n=>n.id===Bn[D?.path||"mid"].home);e=Ah(z,Ri,t.x,t.z)}e&&(i.x=e.x,i.z=e.z)}function ji(){z?.collision&&(XS(),_d(z,_n,En,rl,Cr,mt,0,al,!0))}function Ng(i){if(!z)return;xn+=i;let e=z.player,t=Tt.has("ShiftLeft")||Tt.has("ShiftRight"),n=Number(Tt.has("KeyW")||Tt.has("ArrowUp"))-Number(Tt.has("KeyS")||Tt.has("ArrowDown")),s=Number(Tt.has("KeyD")||Tt.has("ArrowRight"))-Number(Tt.has("KeyA")||Tt.has("ArrowLeft"));n+=qs.y,s+=qs.x,(!Tn||yn||at||Wt||ht)&&(n=0,s=0),(Math.hypot(qs.x,qs.y)>.92||Ms||zg)&&(t=!0),Vd=t&&(n||s)?Vd+i:0;let r=D&&D.energy<8;t&&r&&(n||s)&&xn-wg>6&&(wg=xn,Ze("Bahut thak gaye ho (energy kam), isliye daud nahi pa rahe. Khaana khao ya aaram karo."));let a=(r?2:t?Vd>1.2?6.9:5:2.75)*(jh?1.9:1),o=Math.hypot(n,s);o>0&&(n/=o,s/=o);let l=Math.sin(En)*n+Math.cos(En)*s,c=Math.cos(En)*n-Math.sin(En)*s,u=o>0;if(vs+=(u?a-vs:-vs)*Math.min(i*9,1),mt){let p=mt;if(!yn&&!at){On=Ci(On+(n?n*i*5:-Math.sign(On)*Math.min(Math.abs(On),i*2.2)),-3.5,12),Math.abs(On)>.1&&(p.heading-=s*i*1.35*(On>0?1:-1));let x=p.g.position.x+Math.sin(p.heading)*On*i,g=p.g.position.z+Math.cos(p.heading)*On*i;F0(z,p,x,g,Ri)&&!BS(p,x,g)?(p.g.position.x=x,p.g.position.z=g,wh(p.g,On*i)):(Math.abs(On)>3.2&&zS(p,Math.abs(On)),On=0)}p.g.rotation.y=p.heading,En=Zh(En,p.heading,Math.min(1,i*9)),e.g.position.set(p.g.position.x,.12,p.g.position.z),u=!1,vs=0}u&&(WS(e.g.position,l*Math.max(vs,.6)*i,c*Math.max(vs,.6)*i)||(vs=Math.min(vs,.6)),e.g.rotation.y=Zh(e.g.rotation.y,Math.atan2(l,c),Math.min(1,i*10)),D&&(D.energy=Ci(D.energy-i*(t?.25:.045)),D.energy<10&&(D.mood=Ci(D.mood-i*.04))));let h=e.g.position,f=Math.abs(Math.abs(h.z)-9)<2.15||Math.abs(Math.abs(h.x)-9)<2.15;if(Wd+=((z.indoor?0:f?.24:.065)-Wd)*Math.min(1,i*12),(Ws>0||sl>0)&&(Ws+=sl*i,sl-=9.8*i,Ws<=0&&(Ws=0,sl=0)),e.g.position.y=Wd+Ws,Yo(e,u?vs:0,i,!!at),Ws>0){let p=Math.min(1,Ws*4);e.legs.forEach((x,g)=>{x.thigh.rotation.x=-.55*p+(g?.15:-.1),x.knee.rotation.x=.9*p}),e.arms.forEach(x=>{x.shoulder.rotation.x=-.6*p,x.shoulder.rotation.z*=1+p})}Q0(z,i,xn,D?.time??720,e.g.position),Ys.step(i,z,e.g.position,ht),qS(i);for(let p of z.npcs)!p.indoor&&p.g.visible&&p!==at?.npc&&p.g.position.distanceToSquared(e.g.position)>(il?50:80)**2&&(p.g.visible=!1);Tn&&(D.clockMode==="live"?$h():(Wh+=i*1.5,Wh>=1&&(Ii(Math.floor(Wh)),Wh%=1)),zd+=i,zd>5&&(zd=0,jn()),!yn&&!at&&!Wt&&!ht&&Ug());let d=e.g.position;if((!ht||ht.phase==="waiting")&&_d(z,_n,En,rl,Cr,mt,i,al),mt&&mt.bike){let p=z.player;p.g.visible=!0,p.g.position.set(mt.g.position.x+Math.sin(mt.heading)*-.15,.33,mt.g.position.z+Math.cos(mt.heading)*-.15),p.g.rotation.y=mt.heading,p.legs.forEach(x=>{x.thigh.rotation.x=-1.25,x.knee.rotation.x=1.25}),p.arms.forEach(x=>{x.shoulder.rotation.x=-1.05,x.elbow.rotation.x=-.35})}if(mt&&!mt.bike&&Cr==="first"){let p=mt,x=p.heading,g=Math.sin(x),m=Math.cos(x),_=Math.cos(x),v=-Math.sin(x),y=p.g.scale.y||1;if(_n.position.set(p.g.position.x-_*.36+g*-.05,1.16*y,p.g.position.z-v*.36+m*-.05),_n.lookAt(_n.position.x+g*6,1,_n.position.z+m*6),!p.cockpit){let E=new Ge,S=new Me({color:1776413,roughness:.6}),T=new Me({color:9079434,metalness:.7,roughness:.3}),M=new me(new xt(1.5,.28,.45),S);M.position.set(0,.92,.62),E.add(M);let w=new me(new di(.17,.025,10,28),S);w.position.set(-.36,1,.42),w.rotation.x=-.35,E.add(w);let L=new me(new Zt(.05,.05,.04,16),T);L.position.copy(w.position),L.rotation.x=Math.PI/2-.35,E.add(L);let C=new me(new cs(.07,24),new Me({color:1053720,emissive:2780415,emissiveIntensity:.5}));C.position.set(-.36,1.06,.62),C.rotation.y=Math.PI,E.add(C);let N=new me(new Xt(.3,.18),new Me({color:724498,emissive:3824250,emissiveIntensity:.6}));N.position.set(.05,1.08,.6),N.rotation.y=Math.PI,E.add(N);for(let H of[-1,1]){let O=new me(new xt(.06,.7,.06),S);O.position.set(H*.68,1.35,.55),O.rotation.x=-.5,E.add(O)}let k=new me(new xt(1.4,.04,1.6),S);k.position.set(0,1.62,-.2),E.add(k),p.g.add(E),p.cockpit=E,p.cockpitWheel=w}p.cockpit.visible=!0,p.cockpitWheel.rotation.z=-(Tt.has("KeyA")||Tt.has("ArrowLeft")?-.6:Tt.has("KeyD")||Tt.has("ArrowRight")?.6:0)}else mt?.cockpit&&(mt.cockpit.visible=!1);if(HS(i),Qh.length&&r2(i),Tn&&!yn&&e2(i),D){let p=D.time/60,x=Math.sin((p-5.7)/12.8*Math.PI),g=Ci(x,.035,1)*(1-z.weather.wet*.55),m=Math.max(0,1-Math.abs(x)*3);gn.intensity=z.indoor?.65:.16+g*3.05,Yd.intensity=z.indoor?1.6:.33+g*.94,en.environmentIntensity=z.indoor?.55:.24+g*.32,en.background.copy(new Ae(2438728)).lerp(new Ae(11452356),Math.max(.04,g)),en.fog.color.copy(en.background),en.fog.density=z.indoor?.001:.0075+z.weather.wet*.006;let _=(p-6)/12*Math.PI;gn.color.copy(new Ae(16773593)).lerp(new Ae(15315591),m*.55),gn.target.position.set(d.x,0,d.z),gn.position.set(d.x-Math.cos(_)*38,12+Math.max(0,x)*49,d.z+23),gn.target.updateMatrixWorld()}if(ht&&f2(i),!Wt&&!ht)YS();else for(let p of Ua.values())p.el.style.display="none";Bd+=i,Bd>.16&&(Bd=0,qg(oe("minimap")),Tn&&Ft())}var vg=[["Aaj traffic bahut hai yaar.","Haan, local se jaana better hai."],["Kal milte hain chai pe!","Pakka, shaam ko milunga."],["Kaam kaisa chal raha hai?","Bas, aaj busy day tha."],["Baarish ke baad hawa mast hai.","Mumbai ka alag hi feel hai."],["Ghar ka rent phir badh gaya.","Chal, budget plan karte hain."],["Aaj vada pav khaaya?","Abhi chai stall pe jaa raha hoon."]];function qS(i){let e=D?.time??Da().minutes;for(let n of z.npcs){if(at?.npc===n){let a=z.player.g.position;n.g.rotation.y=Zh(n.g.rotation.y,Math.atan2(a.x-n.g.position.x,a.z-n.g.position.z),Math.min(1,i*7)),Yo(n,0,i,!0);continue}if(n.chatTurns){let a=xn-n.chatTurns.start;n.say=a<2.7?n.chatTurns.lines[n.chatTurns.index===0?0:-1]||"":a<5.5&&n.chatTurns.lines[n.chatTurns.index===1?1:-1]||"",a>=5.5&&(n.chatTurns=null,n.say="",n.talkPartner=null)}n.sayUntil<=xn&&n.say&&(n.say="",n.talkPartner=null);let r=mg(z,n,e,i,z.player.g.position,!1,xn);if(n.sayUntil>xn&&n.talkPartner){let a=n.talkPartner.g.position;n.g.rotation.y=Zh(n.g.rotation.y,Math.atan2(a.x-n.g.position.x,a.z-n.g.position.z),i*5)}if(Yo(n,r,i,n.sayUntil>xn&&!!n.say),!n.indoor){let a=n.g.position,o=Math.abs(Math.abs(a.z)-9)<2.15||Math.abs(Math.abs(a.x)-9)<2.15;a.y+=((o?.24:.065)-a.y)*Math.min(1,i*10)}}let t=z.npcs.filter(n=>n.g.visible&&(z.indoor?n.indoor===z.indoor.id:!n.indoor));for(let n=0;n<t.length;n++){let s=t[n];if(s.talkPartner||at?.npc===s)continue;let r=s.g.position,a=0,o=0;for(let p=0;p<t.length;p++){if(p===n)continue;let x=t[p].g.position,g=r.x-x.x,m=r.z-x.z,_=Math.hypot(g,m);_>.005&&_<.78?(a+=g/_*(.78-_),o+=m/_*(.78-_)):_<=.005&&(a+=Math.cos(s.seed*2.2)*.3,o+=Math.sin(s.seed*2.2)*.3)}let l=z.player.g.position,c=r.x-l.x,u=r.z-l.z,h=Math.hypot(c,u);h>.02&&h<.75&&(a+=c/h*(.75-h),o+=u/h*(.75-h));let f=r.x+Math.max(-2.2,Math.min(2.2,a*4))*i,d=r.z+Math.max(-2.2,Math.min(2.2,o*4))*i;for(let p=0;p<t.length;p++){if(p===n)continue;let x=t[p].g.position,g=f-x.x,m=d-x.z,_=Math.hypot(g,m);_<.56&&_>1e-4&&(f+=g/_*(.56-_)*.5,d+=m/_*(.56-_)*.5)}{let p=f-l.x,x=d-l.z,g=Math.hypot(p,x);g<.6&&g>1e-4&&(f+=p/g*(.6-g),d+=x/g*(.6-g))}Sa(z,Ri,f,d,.22,!1)&&(r.x=f,r.z=d)}if(xn>_g){_g=xn+5+Math.random()*4;let n=[],s=z.npcs.filter(r=>r.g.visible&&(z.indoor?r.indoor===z.indoor.id:!r.indoor));for(let r=0;r<s.length;r++)for(let a=r+1;a<s.length;a++){let o=s[r],l=s[a],c=o.g.position.distanceTo(l.g.position);c<4.3&&c>1&&o.sayUntil<xn&&l.sayUntil<xn&&at?.npc!==o&&at?.npc!==l&&n.push([o,l])}if(n.length){let r=n[Math.floor(Math.random()*n.length)],a=z.indoor?.type==="experience"?["NAAW ki fitting kaafi interesting hai.","Haan, experience table pe try karke dekhte hain."]:z.indoor?.type==="cafe"?["Ek coffee aur lete hain?","Haan, aaj kaafi kaam hai."]:vg[Math.floor(Math.random()*vg.length)];for(let o=0;o<2;o++)r[o].say=o===0?a[0]:"",r[o].sayUntil=xn+5.5,r[o].talkPartner=r[1-o],r[o].chatTurns={lines:a,index:o,start:xn}}}}function YS(){let i=_n.position;for(let e of Ua.values())e.el.style.display="none";for(let e of z.npcs){if(!e.g.visible||!z.indoor&&e.indoor||z.indoor&&e.indoor!==z.indoor.id)continue;let t=Ua.get(e.id),n=e.g.position,s=i.distanceTo(n);an.set(n.x,n.y+2.05*e.g.scale.y,n.z).project(_n),s<25&&an.z>-1&&an.z<1&&Math.abs(an.x)<1.13&&Math.abs(an.y)<1.13&&(t.el.style.display="flex",t.el.style.left=(an.x*.5+.5)*innerWidth+"px",t.el.style.top=(-an.y*.5+.5)*innerHeight+"px",t.bubble.textContent=e.say,t.bubble.classList.toggle("hidden",!e.say||at?.npc===e),t.title.textContent=e.name+(s<8?" \xB7 "+e.activity:""),t.title.style.opacity=s>18?".7":"1")}for(let e of Od(z)){let t=Ua.get(e.id);if(!t)continue;an.set(e.x,z.indoor?1.5:2.9,e.z).project(_n);let n=Math.hypot(i.x-e.x,i.z-e.z),s=D&&[Bn[D.path].home,Bn[D.path].work].includes(e.id);n<(s?45:25)&&an.z>-1&&an.z<1&&Math.abs(an.x)<1.1&&Math.abs(an.y)<1.1&&(t.el.style.display="flex",t.el.style.left=(an.x*.5+.5)*innerWidth+"px",t.el.style.top=(-an.y*.5+.5)*innerHeight+"px")}if(!z.indoor&&!mt)for(let e of z.vehicles){let t=Ua.get(e.id),n=e.g.position;an.set(n.x,2,n.z).project(_n),i.distanceTo(n)<13&&an.z>-1&&an.z<1&&Math.abs(an.x)<1&&Math.abs(an.y)<1&&(t.el.style.display="flex",t.el.style.left=(an.x*.5+.5)*innerWidth+"px",t.el.style.top=(-an.y*.5+.5)*innerHeight+"px")}}function Ug(){let i=z.player.g.position,e=3.25,t=null;if(mt){un={kind:"car",obj:mt},bt("interaction",!0),oe("interactionKey").textContent="F",oe("interactName").textContent="Exit "+mt.label,oe("interactDesc").textContent="W/S drive \xB7 A/D steer";return}for(let n of z.npcs){if(!n.g.visible||!z.indoor&&n.indoor||z.indoor&&n.indoor!==z.indoor.id)continue;let s=i.distanceTo(n.g.position);s<e&&(e=s,t={kind:"npc",obj:n})}for(let n of Od(z)){let s=Math.hypot(i.x-n.x,i.z-n.z);s<3.7&&s<e&&(e=s,t={kind:"spot",obj:n})}if(!z.indoor)for(let n of z.vehicles){let s=i.distanceTo(n.g.position);s<4.2&&s<e+.5&&(e=s,t={kind:"car",obj:n})}un=t,bt("interaction",!!un),un&&(oe("interactionKey").textContent=un.kind==="car"?"F":"E",oe("interactName").textContent=un.kind==="npc"?"Talk to "+un.obj.name:un.kind==="car"?"Drive "+un.obj.label:un.obj.label,oe("interactDesc").textContent=un.kind==="npc"?un.obj.activity+" \xB7 "+un.obj.role:un.kind==="car"?"Enter vehicle":un.obj.sub)}function Mg(){!Tn||yn||at||!un||ht||Wt||(un.kind==="npc"?jS(un.obj):un.kind==="car"?Zd():Og(un.obj))}function bg(){!Tn||ht||Wt||(Cr=Cr==="third"?"first":"third",Ze(Cr==="first"?mt&&!mt.bike?"Driver seat view":"First-person view":"Third-person view"))}function KS(i){let e=D.name;if(i.indoor){let t=ys(i.indoor);return i.role==="Customer"?"Hi "+e+"! "+(t.type==="experience"?"Main NAAW sneakers try karne aaya hoon. Experience table dekha?":"Main yahan browse kar raha hoon. Tum kya dhoondh rahe ho?"):t.type==="experience"?"Welcome to NAAW, "+e+"! Yahan sneakers ke design, materials aur fit ko khud experience karo. Try-on lounge pe pair check kar sakte ho.":t.type==="shoe"?"Welcome to NAAW! Street, runner ya monochrome style? Display pe try karo.":t.type==="cafe"?"Hi "+e+"! Fresh coffee ya kuch breakfast? Counter pe menu hai.":"Welcome! Shopping bays browse kar sakte hain. Koi help chahiye toh batao."}return i.name==="Anita Tai"?"Aao "+e+" beta, chai loge? Garam vada pav aur thali bhi hai.":i.name==="Rafiq"?"Arre "+e+"! Dukan pe sab theek? Aaj deliveries kaafi hain.":i.name==="Meera"?"Hi "+e+", kaam aur life balance kaisa chal raha hai?":i.role==="Student"?"Hey "+e+"! College se abhi nikla. Tum kya kar rahe ho aaj?":"Arre "+e+"! Kaisa chal raha hai? Mumbai mein life set ho rahi hai kya?"}function jS(i){at={npc:i,messages:[],last:"",count:0},i.shake=1.6,z.player.shake=1.6;{let t=z.player.g.position,n=i.g.position;z.player.g.rotation.y=Math.atan2(n.x-t.x,n.z-t.z)}Tt.clear(),bt("conversation",!0),bt("interaction",!1),oe("npcName").textContent=i.name,oe("npcRole").textContent=i.role.toUpperCase(),oe("chatLog").innerHTML="";let e=D.friends[i.id]||0;D.friends[i.id]=e+1,D.chats++,Ut("Met "+i.name+" \xB7 "+i.role),Kd("npc",e?"Phir mil gaye, "+D.name+"! Batao, aaj kaisa din hai?":KS(i)),JS(i),oe("chatInput").focus({preventScroll:!0})}function Kd(i,e){if(!at)return;at.messages.push({who:i,msg:e});let t=document.createElement("div");t.className="bubble"+(i==="player"?" player":""),t.textContent=e,oe("chatLog").append(t),oe("chatLog").scrollTop=oe("chatLog").scrollHeight,i==="npc"&&(at.last=e,nl&&Fg(e))}function ZS(i){let e=speechSynthesis.getVoices();if(!e.length)return null;let t=e.filter(r=>/en-IN|hi-IN/i.test(r.lang)||/india|hindi|हिन्दी|rishi|veena|lekha|isha|kiyara|neerja|prabhat|madhur|swara/i.test(r.name)),n=r=>(/natural|neural|online|premium|enhanced|google/i.test(r.name)?4:0)+(/en-IN/i.test(r.lang)?2:0)+(i===null?0:i===/female|veena|lekha|isha|kiyara|neerja|swara|google/i.test(r.name)?3:0);return(t.length?t:e.filter(r=>/^en/i.test(r.lang))).slice().sort((r,a)=>n(a)-n(r))[0]||e[0]}function Fg(i){if(!("speechSynthesis"in window)){Ze("Voice unavailable on this device. Subtitles stay on.");return}try{speechSynthesis.cancel();let e=at?.npc,t=e?!!(e.opts?.hairLong??e.hairLong):null,n=ZS(t);if(!n){Ze("No voice installed. Subtitles stay on.");return}let s=(e?.seed||3)%1,r=/female|veena|lekha|isha|kiyara|neerja|swara|google/i.test(n.name),a=.92+(e?.seed||1)*7.3%1*.2;t===!1&&r&&(a=.72),t&&!r&&(a=1.18);let o=.9+(e?.seed||1)*3.1%1*.12;String(i).replace(/([.!?])\s+/g,"$1|").split("|").filter(Boolean).forEach((c,u)=>{let h=new SpeechSynthesisUtterance(c.trim());h.voice=n,h.lang=n.lang,h.rate=o*(u?1:.97),h.pitch=a,h.volume=1,speechSynthesis.speak(h)})}catch{Ze("Voice unavailable. Subtitles stay on.")}}function JS(i){let e=i.indoor?ys(i.indoor).type==="experience"?["NAAW sneakers kaise feel hote hain?","Try-on kaise karun?","Material aur style batao","NAAW website aur Instagram?"]:ys(i.indoor).type==="cafe"?["Coffee menu?","Aaj ka rush kaisa hai?","Kya recommend karoge?"]:["Kaunsi items available hain?","Shopping kaise karun?","Aap kaise ho?"]:i.name==="Anita Tai"?["Ek chai dena","Thali milegi?","Aaj ka din kaisa hai?"]:i.name==="Rafiq"?["Kaam milega?","Paisa kaise bachaun?","Dukan kaisi chal rahi hai?"]:i.name==="Meera"||i.name==="Pooja"?["Career advice do","Kaam kaisa hai?","Promotion kab milega?"]:["Kaise ho?","Mumbai mein kya karein?","Aaj kya plan hai?"];e.push("Phir milte hain"),oe("quickReplies").innerHTML="";for(let t of e){let n=document.createElement("button");n.textContent=t,n.onclick=()=>kg(t),oe("quickReplies").append(n)}}function kg(i){if(!at)return;Kd("player",i);let e=at.npc,t=i.toLowerCase(),n="",s=D;if(/^(haan|ha|yes|nahi|no|aur|aur batao|kyun|kaise|why|how)[ !?.]*$/.test(t)&&at.topic)n=at.topic==="work"?"Agar energy low hai toh short shift lo, otherwise regular shift. Payment turant game balance mein aayegi.":at.topic==="money"?"Apna daily ledger dekhte rehna. Rent pehle, phir transport aur meals.":at.topic==="mumbai"?"Map mein green marker tumhara work, gold marker home hai. E dabao jab paas pahunch jao.":"Haan, dost. Aaj ka din apne hisaab se enjoy karo.";else if(e.indoor==="naawExperience"&&/website|instagram|online|social|handle/.test(t))n="NAAW ki website wearnaaw.com hai, aur Instagram par @naaw_official. Dono links centre mein Connect with NAAW section mein milenge.";else if(e.indoor&&/naaw|sneaker|shoe|try|fit|material|size|style|experience|joote/.test(t)){let r=ys(e.indoor);n=r.type==="experience"?"NAAW experience mein sample sneaker ko haath mein uthao, ghumaao aur zoom karke texture aur outsole dekho. Display table pe E dabao. Official NAAW ke 10 products ki original photos gallery mein hain; 3D models interactive approximations hain.":r.type==="shoe"?"Display aur official catalog pe NAAW sneakers dekho. E se style aur fit try karo; checkout pe game cash se khareed sakte ho.":"Aisles mein walk karke items dekh sakte ho. Checkout pe E dabao."}else if(e.indoor&&/menu|coffee|shop|item|buy|shopping|purchase|recommend/.test(t))n="Aaj ke menu mein "+ys(e.indoor).items.map(a=>a[0]+" "+St(a[1])).join(", ")+". Checkout par E dabao.";else if(/bye|phir mil|alvida|चलता|चलती/.test(t))n="Bilkul, phir milenge. Apna khayal rakhna!";else if(/chai|tea|चाय/.test(t)&&e.name==="Anita Tai")bs(-15)?(ot("energy",5),ot("mood",5),n="Yeh lo garam cutting chai. \u20B915 hue beta!",Ut("Chai with Anita Tai")):n="Aaj paise kam hain? Koi baat nahi, paani le lo.";else if(/thali|khaana|khana|food|lunch|भूख|खाना/.test(t)&&e.name==="Anita Tai")bs(-80)?(ot("energy",20),ot("health",8),n="Lo beta, dal roti aur sabzi. \u20B980. Aaram se khaana.",Ut("Had a thali at Anita Tai\u2019s stall")):n="Aaj budget tight hai? Ghar ka tiffin ya sasta snack dekh lo.";else if(/job|work|kaam|naukri|काम|नौकरी/.test(t)){let r=Bn[s.path],a=Vt.find(o=>o.id===r.work);n=e.name==="Rafiq"?"Haan, regular shift le sakte ho. "+(s.path==="poor"?"Dukan ke green marker pe jao, main payment kar dunga.":"Tumhara regular kaam "+a.label+" pe hai. Apne shift ka dhyan rakhna."):"Aaj "+a.label+" jao. Green marker follow karo. Time pe shift poori karoge toh "+St(r.wage)+" milenge."}else if(/salary|paisa|paise|money|budget|rent|पैसा|किराया/.test(t))n="Mumbai mein rent sabse bada kharcha hai. Roz ka ledger dekhte rehna, pehle zaroori bills aur khaana. Aaj cash "+St(s.cash)+" hai, araam se plan kar.";else if(/promotion|career|skill|learn|सीख/.test(t))ot("skill",2),n="Har shift mein kuch naya seekho. Abhi tumhara skill "+Math.round(s.skill)+"% hai. 70% par career level badhega. Main free tips de sakta hoon.";else if(/mumbai|train|local|travel|ghoom|घूम|मुंबई/.test(t))n="Yahan station Dadar side mein hai. Local travel \u20B915. Shaam ko seafront ya community park bhi mast hai. Map khol ke dekh lo.";else if(/family|ghar|home|maa|घर|माँ/.test(t))n="Ghar walon se time pe baat karte rehna. Thak gaye ho toh home marker pe jaakar rest karo.";else if(/sad|tension|stress|thak|tired|dukhi|दुख/.test(t))ot("mood",4),n="Samajh sakta hoon, yaar. Kabhi kabhi Mumbai ka rush heavy lagta hai. Thodi hawa kha lo, chai pe baith ke baat karte hain.";else if(/hello|hi\b|hey|kaise|kaisa|kya haal|namaste|नमस्ते|कैसे/.test(t))n="Main theek hoon! "+(e.role==="Commuter"?"Aaj local mein rush tha.":"Aaj ka din thoda busy tha.")+" Tumhara mood kaisa hai?";else if(/plan|day|din|today|aaj|आज/.test(t))n=e.name==="Pooja"?"Aaj ek free learning session aur phir ghar. Tum apni skill aur energy balance rakho.":"Aaj kaam ke baad "+(e.name==="Kabir"?"Marine Drive jaane ka socha hai.":"chai aur thoda rest karunga.")+" Tumhare kya plans hain?";else if(/thanks|thank|shukriya|dhany|धन्यवाद/.test(t))n="Arre koi baat nahi, dost. Apna Mumbai hai!";else if(/friend|dost|दोस्त/.test(t))n="Bilkul, dost! Kabhi chai pe milte hain. Yahan roz logon se milke hi connections bante hain.";else{let r=["Haan, samjha. Main yahan ka "+e.role.toLowerCase()+" hoon. Mumbai, kaam, ghar ya daily life ke baare mein pucho na.","Achha! Tumhari baat sun raha hoon. Apne din, kaam ya Mumbai ki planning ke baare mein batao."];n=r[at.count%r.length]}/job|work|kaam|naukri|काम/.test(t)?at.topic="work":/salary|paisa|paise|money|budget|rent/.test(t)?at.topic="money":/mumbai|train|local|travel|ghoom/.test(t)&&(at.topic="mumbai"),at.count++,s.friends[e.id]=(s.friends[e.id]||0)+1,ot("mood",.6),Kd("npc",n),Ft(),jn()}function Kh(){at&&(at.npc.say="",at=null),bt("conversation",!1),"speechSynthesis"in window&&speechSynthesis.cancel(),Tt.clear(),jn()}function Og(i){if(!D)return;let e=Bn[D.path];if(i.kind==="store"){if(!Vh(i,D.time)){Nt(i.label,"Closed right now. Open daily "+i.from+":00\u2013"+i.to+":00. Use the simulated clock in Menu to explore after hours.",[["Back to street",nt,!0]]);return}Rg(i);return}if(z.indoor){if(i.kind==="brand"){o2();return}if(i.kind==="catalog"){Jd();return}if(i.kind==="pickup"){eu(z.indoor.items[i.item]);return}if(i.kind==="exit"){Yg();return}if(i.kind==="counter"||i.kind==="browse"){l2(z.indoor);return}if(i.kind==="try"||i.kind==="experience"){c2(z.indoor);return}if(i.kind==="seat"){ot("mood",4),ot("energy",3),Ze("A relaxed coffee break."),Ut("Relaxed at "+z.indoor.label);return}if(["sofa","bed","kitchen","console"].includes(i.kind)){i2(i.kind);return}}if(D.visits.includes(i.id)||(D.visits.push(i.id),Ut("Visited "+i.label)),i.kind==="home"){if(i.id!==e.home){Nt(i.label,"This is another residential building. Your home is "+Vt.find(t=>t.id===e.home).label+".",[["Back to street",nt,!0]]);return}Nt(i.label,"You\u2019re home. Rest, recover, and manage the household.",[["Ghar ke andar jao",()=>{nt();let t=z.stores.find(n=>n.homeOf===i.id);t&&Rg(t)},!0],["Rest 1 hour",()=>{Ii(60),ot("energy",22),ot("mood",4),Ut("Rested at home"),nt(),Ft(),Ze("Energy restored")},!1],["Sleep until tomorrow (simulated)",()=>{D.clockMode="sim";let t=1440-D.time+480;Ii(t),ot("energy",65),ot("health",7),ot("mood",7),Ut("Slept at home"),nt(),Ft()},!1],["Pay bills",Bg,!1],["Back to street",nt,!1]])}else if(i.kind==="work"){if(i.id!==e.work){Nt(i.label,"This is another workplace. Your current job is "+e.job+".",[["Back to street",nt,!0]]);return}if(D.jobDay===D.day){Nt(i.label,"You\u2019ve finished today\u2019s regular shift. Come back tomorrow or explore the neighbourhood.",[["Back to street",nt,!0]]);return}let t=Math.round(e.wage*(1+(D.level-1)*.2));Nt(i.label,"Your shift as "+e.job+". Earn wages and build real experience.",[["Regular shift \xB7 "+St(t),()=>Hd(420,t,20,8),!0],["Overtime \xB7 "+St(Math.round(t*1.35)),()=>Hd(540,Math.round(t*1.35),33,12),!1],["Short shift + training \xB7 "+St(Math.round(t*.7)),()=>Hd(280,Math.round(t*.7),12,18),!1],["Leave",nt,!1]])}else if(i.kind==="food")Nt(i.label,"A quick bite and a conversation. Homemade-style daily meals.",[["Cutting chai \xB7 \u20B915",()=>Gd(15,6,1,5),!0],["Vada pav \xB7 \u20B930",()=>Gd(30,12,2,4),!1],["Full thali \xB7 \u20B980",()=>Gd(80,23,8,5),!1],["Leave",nt,!1]]);else if(i.kind==="park")Nt(i.label,"Take a peaceful break away from traffic. A walk here costs nothing.",[["Relax for 30 min",()=>{Ii(30),ot("mood",12),ot("health",3),ot("energy",7),Ut("Relaxed at "+i.label),nt(),Ft(),Ze("Feeling refreshed")},!0],["Keep exploring",nt,!1]]);else if(i.kind==="travel"){if(!D.ticket||D.ticket.day!==D.day){Nt("Ticket window \xB7 "+i.label,"Local/metro ka ticket lo. Ticket aaj ke din ke liye valid hai.",[["Second class \xB7 \u20B910",()=>Xd("Second class",10,i),!0],["First class \xB7 \u20B9105",()=>Xd("First class",105,i),!1],["Day pass \xB7 \u20B940",()=>Xd("Day pass",40,i),!1],["Cancel",nt,!1]]);return}let t=Vt.filter(n=>[e.home,e.work,"chai","park","seafront"].includes(n.id));Nt("Mumbai Local \xB7 "+i.district,"Ticket: "+(D.ticket?.cls||"")+". Platform pe jaao, local rukte hi chadh jao. Next local: "+(z.rail.etas?.[i.district]??0)+"s.",[...t.map(n=>[n.label,()=>u2(n,i.district),!1]),["Cancel",nt,!0]])}}function Hd(i,e,t,n){if(D.energy<10){Ze("You\u2019re too tired. Rest first.");return}D.jobDay=D.day,Ii(i),bs(e),ot("energy",-t),ot("skill",n),ot("mood",-2),Ut("Finished shift. Earned "+St(e)),D.skill>=70&&D.level<4?(D.skill=35,D.level++,Ut("Career level "+D.level+" unlocked!"),Ze("Promotion! Daily wage increased.")):Ze("Shift complete \xB7 "+St(e)),nt(),Ft(),jn()}function Gd(i,e,t,n){bs(-i)&&(Ii(12),ot("energy",e),ot("health",t),ot("mood",n),Ut("Bought food \xB7 "+St(i)),nt(),Ft(),Ze("Enjoy your break."))}function Bg(){let i=Math.min(D.debt,D.cash);if(i<=0){Ze("No payable outstanding bills.");return}D.cash-=i,D.spent+=i,D.debt-=i,Ut("Paid outstanding bills "+St(i)),nt(),Ft(),Ze("Bills paid \xB7 "+St(i))}function Nt(i,e,t,n=""){yn=!0,Tt.clear(),bt("modal",!0),oe("modalContent").innerHTML="<h2>"+li(i)+"</h2><p>"+li(e)+"</p>"+n+'<div class="row" id="modalActions"></div>',t.forEach(([s,r,a])=>{let o=document.createElement("button");o.textContent=s,o.className=a?"primary":"secondary",o.onclick=r,oe("modalActions").append(o)}),oe("modalActions").querySelector("button")?.focus()}function nt(){bt("modal",!1),yn=!1,Tt.clear(),jn()}function Sg(){!Tn||ht||Wt||Nt("Mumbai Life","The city follows real Mumbai time in live mode. Use the accelerated clock to experience a full routine faster. NPC routines continue while menus are open.",[["Back to game",nt,!0],[D.clockMode==="live"?"Switch to 90\xD7 simulated time":"Use real Mumbai time",()=>{D.clockMode=D.clockMode==="live"?"sim":"live",D.clockMode==="live"&&(D.liveDate=Da().date,$h()),nt(),Ft(),Ze(D.clockMode==="live"?"Live Mumbai clock":"Accelerated clock \xB7 90\xD7")},!1],["New life selector",()=>{mt&&tu(),jn(),tl(z,null),Tn=!1,yn=!1,at=null,bt("modal",!1),bt("start",!0),bt("continueGame",!0)},!1],["Weather: "+z.weather.mode+" (change)",()=>{z.weather.mode=z.weather.mode==="auto"?"rain":z.weather.mode==="rain"?"clear":"auto",nt(),Ze("Weather \xB7 "+z.weather.mode)},!1],["Cheat code",$S,!1],["Save game",()=>{jn(),nt(),Ze("Game saved")},!1]])}var jh=!1,qh="",Ms=!1,zg=!1,wg=-99,Vd=0,Ws=0,sl=0,Wd=.24,Hg={PAISA:()=>(D.cash+=1e5,"Cheat: \u20B91,00,000 mil gaye"),TAAKAT:()=>(D.energy=100,D.health=100,D.mood=100,"Cheat: energy, health aur mood full"),TURBO:()=>(jh=!jh,"Cheat: turbo daud "+(jh?"ON":"OFF")),BAARISH:()=>(z.weather.mode="rain","Cheat: baarish shuru"),DHOOP:()=>(z.weather.mode="clear","Cheat: mausam saaf"),NAAWJOOTA:()=>{let i=z.stores.find(t=>t.id==="naawSneakers"),e=new Set(D.inventory.map(t=>t.label));for(let t of i.items)e.has(t[0])||D.inventory.push({label:t[0],color:t[2],equipped:!1});return"Cheat: saare NAAW joote inventory mein"},GAADI:()=>{if(mt||z.indoor)return"Pehle bahar aao aur gaadi se utro";let i=z.vehicles[0],e=z.player.g.position,t=e.z>0?5.2:-5.2;return i.g.position.set(e.x+(e.x>70?-5:5),.045,t),i.heading=Math.PI/2,i.g.rotation.y=i.heading,"Cheat: premium car paas wali sadak pe aa gayi, F daba"},RAAT:()=>(D.clockMode="sim",D.time=1260,"Cheat: raat ho gayi"),SUBAH:()=>(D.clockMode="sim",D.time=480,"Cheat: subah ho gayi")};function Gg(i){i=String(i||"").toUpperCase().replace(/[^A-Z]/g,"");let e=Hg[i];if(!e||!D)return Ze("Ye cheat code nahi chala"),!1;let t=e();return Ys.pickup?.(),Ft(),jn(),Ze(t),!0}function $S(){Nt("Cheat code","Code likho aur Apply dabao. Codes: PAISA, TAAKAT, TURBO, BAARISH, DHOOP, NAAWJOOTA, GAADI, RAAT, SUBAH",[["Apply",()=>{let i=oe("cheatInput").value;nt(),Gg(i)},!0],["Back",nt,!1]],'<input id="cheatInput" autocomplete="off" autocapitalize="characters" placeholder="e.g. PAISA" style="width:100%;padding:10px;border-radius:10px;font-size:16px;margin:8px 0">'),setTimeout(()=>oe("cheatInput")?.focus(),30)}var Jh=[];function ol(){!Tn||ht||Wt||at||Nt("Phone","Apps on your phone. Everything is paid with game cash.",[["\u{1F354} "+Jo[0].name,()=>Eg(Jo[0]),!1],["\u{1F35B} "+Jo[1].name,()=>Eg(Jo[1]),!1],["\u{1F6F5} "+$o,Wg,!1],["\u{1F4AC} "+Nd,Xg,!1],["Close",nt,!0]])}function Eg(i){Nt(i.name,"Order to wherever you are. A rider brings it on a scooter.",[...i.menu.map(e=>[e[0]+" \xB7 "+St(e[1]),()=>QS(i,e),!1]),["Back",ol,!0]])}function QS(i,e){if(D.cash<e[1]){Ze("Paise kam hain: "+St(e[1]-D.cash)+" aur chahiye");return}D.cash-=e[1],D.spent=(D.spent||0)+e[1],nt(),Ft(),Ut("Ordered "+e[0]+" on "+i.name);let t=z.indoor?14:9;Ze(i.name+": order confirmed. Rider "+t+" second mein pahunchega.");let n={app:i,item:e,t,rider:null};Jh.push(n),z.indoor||Vg(n)}function Vg(i){let e=z.player.g.position,t=e.z>0?1:-1,n=new Ge,s=zh(i.app.id==="khaana"?14042420:15763996);n.add(s);let r=xs(n,{shirt:i.app.id==="khaana"?14042420:15763996,pants:2830131,skin:10709581,height:1});r.g.position.set(0,.28,-.2),r.legs.forEach(l=>{l.thigh.rotation.x=-1.25,l.knee.rotation.x=1.3}),r.arms.forEach(l=>{l.shoulder.rotation.x=-1,l.elbow.rotation.x=-.4});let a=new me(new Sn(.15,16,12),new Me({color:15921906,roughness:.3}));r.head.add(a),a.position.y=.04;let o=rg(i.app);o.position.set(0,1.05,-.62),n.add(o),n.position.set(e.x-30,.04,t*3.25),en.add(n),i.rider={g:n,r,box:o}}function e2(i){for(let e of[...Jh]){if(e.t-=i,z.indoor){e.t<=0&&Tg(e);continue}if(!e.rider){e.t<5&&Vg(e);continue}let t=e.rider.g,n=z.player.g.position,s=n.x-t.position.x,r=n.z-t.position.z,a=Math.hypot(s,r);if(a>1.8){let o=Math.min(9,a*1.2);t.position.x+=s/a*o*i,t.position.z+=r/a*o*i,t.rotation.y=Math.atan2(s,r)}else e.rider.r.shake=1.4,z.player.shake=1.4,Tg(e)}}function Tg(i){Jh=Jh.filter(t=>t!==i);let e=i.item;if(ot("energy",e[2]),ot("health",e[3]),ot("mood",e[4]),Ft(),Ys.pickup?.(),Ze(i.app.name+": "+e[0]+" aa gaya! Enjoy \u{1F60B}"),Ut("Food delivered: "+e[0]),i.rider){let t=i.rider.g;setTimeout(()=>{en.remove(t)},2600)}}function Wg(){let i=Vt.filter(e=>e.label&&!/^naaw-/.test(e.id)).slice(0,14);Nt($o,"Kahan jaana hai? Choose a destination, then a ride.",[...i.map(e=>[e.label,()=>t2(e),!1]),["Back",ol,!0]])}function t2(i){let e=z.player.g.position,t=Math.max(.6,Math.hypot(i.x-e.x,i.z-e.z)/18);Nt($o+" \u2192 "+i.label,"About "+t.toFixed(1)+" km.",[...sg.map(([n,s,r])=>{let a=Math.round(s+t*s*.35);return[n+" \xB7 "+St(a),()=>n2(i,n,a,t*r*4),!1]}),["Back",Wg,!0]])}function n2(i,e,t,n){if(D.cash<t){Ze("Paise kam hain: "+St(t-D.cash)+" aur chahiye");return}mt&&tu(),z.indoor&&Yg(),D.cash-=t,nt();let s=document.createElement("div");s.style.cssText="position:fixed;inset:0;z-index:55;background:rgba(10,12,14,.0);transition:background .8s;display:flex;align-items:center;justify-content:center;color:#fff;font:600 20px system-ui",s.textContent=e+" se "+i.label+" ja rahe hain\u2026",document.body.append(s),requestAnimationFrame(()=>s.style.background="rgba(10,12,14,.92)"),yn=!0,setTimeout(()=>{let r=i.z+(i.z>0?-1.6:1.6);z.player.g.position.set(i.x,.24,r),Ii(Math.round(n)),ji(),Ft(),Ut($o+" "+e+" to "+i.label+" \xB7 "+St(t)),s.style.background="rgba(10,12,14,0)",setTimeout(()=>{s.remove(),yn=!1,Ze("Pahunch gaye: "+i.label)},800)},2600)}function Xg(){let e='<div class="feed">'+og(z.npcs,D.time,D.posts||[]).map(t=>'<div class="post'+(t.me?" me":"")+'"><b>'+li(t.me?D.name:t.who)+"</b> <small>"+(t.me?"you":li(t.role||""))+" \xB7 "+t.ago+"</small><p>"+li(t.text)+"</p><small>\u2764 "+t.likes+"</small></div>").join("")+'</div><input id="postInput" maxlength="140" placeholder="Kuch post karo\u2026" style="width:100%;padding:10px;border-radius:10px;font-size:15px;margin-top:8px">';Nt(Nd,"Neighbourhood feed. Har insaan apni life post karta hai.",[["Post",()=>{let t=oe("postInput").value.trim();t&&(D.posts=[{text:t,ago:"now",likes:Math.floor(3+Math.random()*40)},...D.posts||[]].slice(0,10),ot("mood",2),jn(),Xg())},!0],["Back",ol,!1]],e)}function i2(i){if(i==="sofa")Ii(30),ot("mood",8),ot("energy",6),Ft(),Ze("Sofa pe chill kiya \u{1F60C}"),Ut("Chilled at home");else if(i==="bed")D.clockMode="sim",Ii(Math.max(60,1440-D.time+480)),ot("energy",65),ot("health",7),ot("mood",7),Ft(),Ze("Achhi neend ho gayi. Good morning!"),Ut("Slept at home");else if(i==="kitchen"){if(!bs(-60))return;Ii(25),ot("energy",20),ot("health",4),Ft(),Ze("Ghar ka khaana bana ke khaaya \u{1F372}"),Ut("Cooked at home")}else i==="console"&&(yn=!0,Tt.clear(),ag(e=>{yn=!1,ot("mood",10),Ft(),Ze(Bh+" \xB7 best score "+e),Ut("Played "+Bh)}))}function Xd(i,e,t){bs(-e)&&(D.ticket={cls:i,day:D.day},Ut("Bought "+i+" ticket \xB7 "+St(e)),Ft(),nt(),Ze(i+" ticket mil gaya \xB7 "+St(e)),setTimeout(()=>Og(t),250))}var Qh=[];function s2(){for(let e of[35,-36])for(let t=0;t<14;t++){let n=xs(z.city,{shirt:[14209216,6058120,9067082,4612172,12034682,3093824][t%6],pants:[3093824,4868676,3425370][t%3],skin:[10709581,11829338,12815208,9263936][t%4],hairLong:t%3===0,bag:t%2===0});n.g.position.set(3+t*7%5*.38,7.58,e-12+t*1.75+t*13%5*.2),n.g.rotation.y=-Math.PI/2+(t%5-2)*.25,n.phase=t,n.idleSeed=t,Qh.push(n)}}function r2(i){let e=(D?.time??720)/60,t=e>8&&e<11||e>17&&e<21,n=e<5.5||e>23.5;Qh.forEach((s,r)=>{s.g.visible=!n&&(t||r%2===0),s.g.visible&&s.g.position.distanceToSquared(z.player.g.position)<3600&&Yo(s,0,i,r%4===0&&Math.sin(xn*.3+r)>.3)})}function a2(){if(!Tn||ht||Wt)return;let i=Bn[D.path];Nt("Life journal",D.name+" \xB7 "+i.title+" \xB7 Day "+D.day,[["Back to game",nt,!0],["Pay outstanding bills",Bg,!1],["Inventory",()=>Nt("Inventory",(D.inventory||[]).map(e=>e.label+(e.equipped?" (equipped)":"")).join(" \xB7 ")||"No purchases yet.",[["Back to game",nt,!0]]),!1]],'<div class="ledger"><div><span class="tiny">Earned</span><b>'+St(D.earned)+'</b></div><div><span class="tiny">Spent</span><b>'+St(D.spent)+'</b></div><div><span class="tiny">Debt</span><b>'+St(D.debt)+'</b></div><div><span class="tiny">People met</span><b>'+Object.keys(D.friends).length+"</b></div></div><ul>"+D.log.slice(0,15).map(e=>"<li>"+li(e)+"</li>").join("")+"</ul>")}function Ag(){if(!Tn||ht||Wt)return;let i=z.indoor?[]:[...z.stores,...Vt.filter(e=>e.kind==="travel")];Nt(z.indoor?z.indoor.label+" floor plan":"Neighbourhood map","Gold = home \xB7 Green = workplace \xB7 Teal = shops \xB7 Blue = selected destination. Choose a shop below to set your destination.",[["Back to streets",nt,!0],...D.waypoint?[["Clear destination",()=>{D.waypoint=null,nt(),Ft()},!1]]:[]],'<canvas class="map-large" id="largeMap" width="680" height="460"></canvas>'+(i.length?'<div class="shop-directory" id="shopDirectory"></div>':"")),qg(oe("largeMap"),!0);for(let e of i){let t=document.createElement("button");t.textContent=e.label+" \xB7 "+(e.kind==="travel"?"Railway":Vh(e,D.time)?"Open":"Closed"),t.onclick=()=>{D.waypoint=e.id,nt(),Ft(),Ze("Destination set: "+e.label)},oe("shopDirectory").append(t)}}function qg(i,e=!1){if(!z||!i)return;let t=i.getContext("2d"),n=i.width,s=i.height;if(z.indoor){let u=z.indoor.room,h=n/(u.w+2),f=s/(u.d+2),d=g=>n/2+(g-u.cx)*h,p=g=>s/2+(g-u.cz)*f;t.fillStyle="#172c24",t.fillRect(0,0,n,s),t.fillStyle="#b9aa94",t.fillRect(d(u.cx-u.w/2),p(u.cz-u.d/2),u.w*h,u.d*f),t.fillStyle="#567464";for(let g of u.rects)t.fillRect(d(g.x-g.w/2),p(g.z-g.d/2),g.w*h,g.d*f);for(let g of u.points)t.fillStyle=g.kind==="exit"?"#f0bb72":"#9eebbb",t.beginPath(),t.arc(d(g.x),p(g.z),e?5:3,0,Math.PI*2),t.fill(),e&&(t.fillStyle="#20362c",t.font="13px system-ui",t.fillText(g.label,d(g.x)+8,p(g.z)));let x=z.player.g.position;t.fillStyle="#fff",t.beginPath(),t.arc(d(x.x),p(x.z),5,0,Math.PI*2),t.fill();return}let r=n/168,a=s/124,o=u=>n/2+u*r,l=u=>s/2+u*a;t.fillStyle="#1c3027",t.fillRect(0,0,n,s),t.fillStyle="#4d5a52",t.fillRect(0,l(-7.4),n,14.8*a),t.fillRect(o(-7.4),0,14.8*r,s),t.fillStyle="#65735f";for(let u of z.buildingRects)t.fillRect(o(u.x-u.w/2),l(u.z-u.d/2),u.w*r,u.d*a);t.fillStyle="#42645a",t.fillRect(0,0,4*r,s);for(let u of z.npcs){if(u.indoor||!u.g.visible)continue;let h=u.g.position;t.fillStyle="#dfe5cc",t.beginPath(),t.arc(o(h.x),l(h.z),e?3:1.55,0,Math.PI*2),t.fill()}if(D){let u=Bn[D.path];for(let h of Vt){let f=h.id===u.home,d=h.id===u.work;!e&&!f&&!d&&h.kind!=="store"&&h.kind!=="travel"||(t.fillStyle=D.waypoint===h.id?"#75b7ff":f?"#ffbf76":d?"#8de4af":h.kind==="travel"?"#d2a4e5":h.kind==="store"?"#74c7c4":"#93a995",t.beginPath(),t.arc(o(h.x),l(h.z),e?6:4,0,Math.PI*2),t.fill(),e&&(f||d||D.waypoint===h.id)&&(t.font="12px system-ui",t.fillStyle="#f4e9d6",t.fillText(h.label,Math.min(n-128,o(h.x)+8),l(h.z)-9)))}}t.strokeStyle="#a686ba",t.lineWidth=2,t.beginPath(),t.moveTo(o(0),0),t.lineTo(o(0),s),t.stroke(),t.fillStyle="#f5c9ff",t.fillRect(o(0)-2,l(z.rail.z)-4,4,8);let c=z.player.g.position;t.save(),t.translate(o(c.x),l(c.z)),t.rotate(-En+Math.PI),t.fillStyle="#fff7e7",t.beginPath(),t.moveTo(0,-7),t.lineTo(-5,5),t.lineTo(0,2),t.lineTo(5,5),t.closePath(),t.fill(),t.restore(),t.fillStyle="#f8d99f",t.font="bold 11px system-ui",t.fillText("N",n-15,15)}function o2(){Nt("Connect with NAAW","Explore the NAAW website or follow NAAW on Instagram. Links open in a new tab.",[["Keep exploring",nt,!0]],'<nav class="naaw-links naaw-modal" aria-label="NAAW online"><a href="https://wearnaaw.com/" target="_blank" rel="noopener noreferrer">Website \xB7 wearnaaw.com</a><a href="https://www.instagram.com/naaw_official/" target="_blank" rel="noopener noreferrer">Instagram \xB7 @naaw_official</a></nav>')}function Rg(i){mt&&tu(),Kh(),D.lastStreet={x:z.player.g.position.x,z:z.player.g.position.z},D.inside=i.id;let e=tl(z,i.id).room;z.player.g.position.set(e.enter.x,0,e.enter.z),En=0,rl=.04,ji(),D.visits.includes(i.id)||D.visits.push(i.id),Ut("Entered "+i.label),ot("mood",2),Ft(),Ze(i.label+" \xB7 Walk around and explore")}function Yg(){let i=z.indoor;i&&(tl(z,null),D.inside=null,z.player.g.position.set(i.x,.24,i.z+(i.z>0?-1.25:1.25)),En=i.z>0?Math.PI:0,ji(),Ut("Left "+i.label),Ft(),Ze("Back on the street"))}function Cg(i,e){if(D.cash<e[1]){Ze("Paise kam hain: "+St(e[1]-D.cash)+" aur chahiye. Kaam pe jaake kamao, ya Menu \u2192 Cheat code mein PAISA likho.");return}if(!bs(-e[1]))return;let t=i.type==="shoe"||i.type==="experience";if(t){for(let n of D.inventory)n.equipped=!1;z.player.shoeMat.color.setHex(e[2]),e[3]&&Ea(z.player,e[3]),D.inventory.push({label:e[0],color:e[2],slug:e[3],equipped:!0})}else i.type==="cafe"?(ot("energy",9),ot("mood",6),ot("health",2)):(D.inventory.push({label:e[0],color:e[2],equipped:!1}),ot("mood",5));Ut("Bought "+e[0]+" for "+St(e[1])+" at "+i.label),nt(),Ft(),Ze(t?e[0]+" purchased and equipped":e[0]+" purchased")}function l2(i){if(i.items[0]?.[3]){let e=new Set((D.inventory||[]).map(n=>n.label)),t=i.items.map((n,s)=>{let r=n[1]-D.cash;return'<button class="shoe-card'+(r>0?" short":"")+'" data-k="'+s+'"><img src="assets/naaw/cut/'+n[3]+'.png" alt=""><b>'+li(n[0])+"</b><span>"+St(n[1])+(e.has(n[0])?" \xB7 owned":"")+"</span>"+(r>0?"<small>"+St(r)+" aur chahiye</small>":"<small>Khareed ke pehno</small>")+"</button>"}).join("");Nt(i.label,"Official NAAW designs from wearnaaw.com. Buy with game cash and wear them instantly. Game prices only, no real order.",[["Continue browsing",nt,!0]],'<div class="shoe-grid">'+t+"</div>"),document.querySelectorAll("#modalContent .shoe-card").forEach(n=>n.onclick=()=>Cg(i,i.items[+n.dataset.k]));return}Nt(i.label,"Browse the in-game selection. Prices are game prices, not real orders.",[...i.items.map(e=>[e[0]+" \xB7 "+St(e[1]),()=>Cg(i,e),!1]),["Continue browsing",nt,!0]])}function c2(i){Nt(i.type==="experience"?"NAAW \xB7 Experience table":"Sneaker inspection","Pick up a pair, rotate it, inspect it from every side, or try it on. Each 3D shoe is built from its official NAAW product photo.",[...i.items.map(e=>["Pick up "+e[0].replace("NAAW ",""),()=>eu(e),!1]),["Official catalog",Jd,!1],["Keep exploring",nt,!0]])}function eu(i){bt("inspectReference",!1),nt(),Wt=i,yn=!0,Tt.clear(),Ys.pickup(),Vn.set(i[2],i[3]),oe("inspectTitle").textContent=i[0].replace("NAAW ","")+(i[3]?" \xB7 3D from the official photo":" \xB7 3D approximation"),oe("inspectZoom").value=Vn.getZoom(),bt("inspection",!0),document.body.classList.add("inspecting")}function qd(){Wt&&(bt("inspectReference",!1),Wt=null,yn=!1,Tt.clear(),bt("inspection",!1),document.body.classList.remove("inspecting"),jn())}var Kg={"naaw-kantha-olive-green":7632714,"naaw-rooh":9140587,"naaw-neelkanth":3952751,"naaw-kantha-tan":11371096,"naaw-kantha-chocolate-brown":6768439,"naaw-kantha-blue":5798292,"naaw-zari-denim":5137530,"naaw-zari-mocha-brown":7033409,"naaw-chikenkadi-purple":6637926,"naaw-zari-red":10373955};function Jd(){Nt("NAAW \xB7 Official collection","Official product photos from wearnaaw.com. Every 3D preview is a Blender-made approximation, not a scanned product or a real purchase.",[["Back to showroom",nt,!0]],'<nav class="naaw-links naaw-modal"><a href="https://wearnaaw.com/" target="_blank" rel="noopener noreferrer">wearnaaw.com</a><a href="https://www.instagram.com/naaw_official/" target="_blank" rel="noopener noreferrer">@naaw_official</a></nav><div class="catalog-grid">'+Ki.map((i,e)=>'<article><a href="'+li(i.link)+'" target="_blank" rel="noopener noreferrer"><img loading="eager" class="catalog-photo" src="'+li(i.photos[0])+'" alt="'+li(i.name)+'"></a><h3>'+li(i.name)+'</h3><button class="secondary" data-catalog-gallery="'+e+'">View '+i.galleryCount+' official photos</button><button class="secondary" data-catalog-inspect="'+e+'">Inspect 3D approximation</button><a class="catalog-link" href="'+li(i.link)+'" target="_blank" rel="noopener noreferrer">Official product page \u2197</a></article>').join("")+"</div>"),document.querySelectorAll("[data-catalog-gallery]").forEach(i=>i.onclick=()=>h2(Ki[Number(i.dataset.catalogGallery)])),document.querySelectorAll("[data-catalog-inspect]").forEach(i=>i.onclick=()=>{let e=Ki[Number(i.dataset.catalogInspect)];eu([e.name,0,Kg[e.slug]||13023912]),oe("inspectReference").src=e.photos[0],bt("inspectReference",!0)})}async function h2(i){Nt(i.name,"Official photos from the NAAW product gallery.",[["Back to catalog",Jd,!0],["Inspect 3D approximation",()=>{eu([i.name,0,Kg[i.slug]||13023912]),oe("inspectReference").src=i.photos[0],bt("inspectReference",!0)},!1]],'<div id="productGallery" class="product-gallery">Loading official photos\u2026</div><a class="catalog-link" href="'+li(i.link)+'" target="_blank" rel="noopener noreferrer">Official product page \u2197</a>');let e=oe("productGallery");try{let t=await fetch(i.gallery);if(!t.ok)throw Error(t.status);let n=await t.json();if(oe("productGallery")!==e)return;e.replaceChildren();for(let s of n){let r=document.createElement("a");r.href=s.source,r.target="_blank",r.rel="noopener noreferrer";let a=document.createElement("img");a.src=s.src,a.alt=s.alt||i.name,a.loading="lazy",r.append(a),e.append(r)}}catch{oe("productGallery")===e&&(e.textContent="The local photo gallery could not load. Open the official product page below.")}}function u2(i,e="Dadar"){if(D.cash<15){Ze("You need \u20B915 for a ticket.");return}nt(),ht={phase:"waiting",dest:i,station:e,elapsed:0},Tt.clear(),bt("railRide",!0),bt("railCancel",!0),bt("interaction",!1),Ze("Waiting for the "+e+" local")}function jd(){!ht||ht.phase!=="waiting"||(ht=null,bt("railRide",!1),Tt.clear(),ji(),Ze("Journey cancelled"))}function f2(i){let e=z.rail;if(ht.elapsed+=i,ht.phase==="waiting"){if(e.station===ht.station){if(!(D.ticket&&D.ticket.day===D.day)&&!bs(-15)){jd();return}ht.phase="boarding",ht.elapsed=0,Ys.door(),bt("railCancel",!1),oe("railLabel").textContent="Boarding the local \xB7 doors open"}else oe("railLabel").textContent="Waiting at "+ht.station+" \xB7 next local in "+(e.etas?.[ht.station]??0)+"s";return}z.player.g.visible=!1;let t=e.g.position.z-9.7,n=new P(-.22,e.h+1.95,t-1.5);if(_n.position.copy(n),_n.lookAt(.8,e.h+1.94,t+1.5),ht.phase==="boarding"&&!e.stopped&&(ht.phase="ride",ht.elapsed=0,oe("railLabel").textContent="On board \xB7 travelling towards "+ht.dest.label),ht.phase==="ride"&&(e.station&&e.station!==ht.station||ht.elapsed>75&&e.stopped)){let s=ht.dest;ht=null,bt("railRide",!1),Ii(35),ot("energy",-4),z.player.g.position.set(s.x,.24,s.z),z.player.g.visible=Cr!=="first",Ut("Rode the local to "+s.label),ji(),Ft(),Ze("Arrived \xB7 "+s.label)}}function Zd(){if(!Tn||yn||at||z.indoor||ht||Wt)return;if(mt){tu();return}let i=z.player.g.position,e=z.vehicles.find(s=>s.g.position.distanceTo(i)<4.7);if(!e){Ze("Kisi gaadi ya scooter ke paas jaake F dabao. Map pe apni gaadi ghar ke paas hai.");return}let t=e.owner===D.path?0:e.bike?80:350,n=D.rentals?.[e.id]===D.day;if(t&&!n){Nt(e.label,"Ye gaadi aaj ke liye "+St(t)+" mein rent karo (game cash). Apni gaadi free hai.",[["Rent and drive",()=>{bs(-t)&&(D.rentals[e.id]=D.day,nt(),Ig(e))},!0],["Cancel",nt,!1]]);return}Ig(e)}function Ig(i){mt=i,On=0,En=i.heading,z.player.g.position.copy(i.g.position),ji(),Ut("Driving "+i.label),Ft(),Ug(),Ze("W/S accelerator \xB7 A/D steering \xB7 F exit")}function tu(){if(!mt)return;let i=mt,e=i.g.position,t=null;for(let n of[2,2.35,2.7,3.3]){for(let s=0;s<12;s++){let r=i.heading+Math.PI/2+s*Math.PI/6,a=e.x+Math.sin(r)*n,o=e.z+Math.cos(r)*n;if(Sa(z,Ri,a,o,.32,!0)){t={x:a,z:o};break}}if(t)break}if(!t){Ze("Move car away from the obstacle before exiting.");return}z.player.g.position.set(t.x,.24,t.z),mt=null,On=0,ji(),jn(),Ze("Vehicle parked")}function d2(){window.__mumbaiQA={railTime:i=>(z.rail.clock=i,Ng(1/60),{station:z.rail.station,phase:ht?.phase||null}),report:()=>({assets:Sh(),camera:{clear:al.clear,blocked:al.blocked,position:_n.position.toArray()},player:z.player.g.position.toArray(),indoor:z.indoor?.id||null,ride:ht?.phase||null,driving:!!mt,collision:{city:z.collision.exterior.boxes.length,rooms:[...z.collision.rooms].map(([i,e])=>[i,e.boxes.length])},photos:Ki.length,galleryPhotos:Ki.reduce((i,e)=>i+(e.galleryCount||0),0),draws:Yt.info.render.calls,triangles:Yt.info.render.triangles}),sweep:()=>{let i=0,e=[],t=z.indoor;function n(s,r){z.indoor=s;let a=br(z);for(let o of r){let l=Ah(z,Ri,o.x,o.z);if(!l){e.push({room:s?.id||"street",p:o.id,reason:"no safe anchor"});continue}let c=new P(l.x,s?1.58:1.82,l.z);for(let u=0;u<16;u++){let h=u*Math.PI/8;for(let f of[.7,1.3,2.15]){let d=new P(c.x-Math.sin(h)*5.5,c.y+f,c.z-Math.cos(h)*5.5),p=Eh(a,c,d,[],.23);i++,ba(a,p.position,.19)||e.push({room:s?.id||"street",p:o.id,yaw:u,position:p.position.toArray()})}}}}try{n(null,Vt);for(let s of z.stores)n(s,s.room.points)}finally{z.indoor=t}return{samples:i,failures:e.slice(0,25),failureCount:e.length}}}}window.addEventListener("beforeunload",()=>{Tn&&jn()});NS().catch(i=>{console.error(i),bt("fatal",!0)})});p2();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

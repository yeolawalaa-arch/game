import {customShoe} from './customization.js';
import * as THREE from 'three';
import {model} from './assets.js';
import {naawShoe} from './naawShoe.js';
export {catalog} from './catalog.js';
// Original unbranded demonstration geometry. A real catalog requires verified imagery / assets.

const skin=new THREE.MeshStandardMaterial({color:0x9c694a,roughness:.64});
const nail=new THREE.MeshStandardMaterial({color:0xa77c65,roughness:.47});
const rubber=new THREE.MeshStandardMaterial({color:0xede8db,roughness:.76});
const tread=new THREE.MeshStandardMaterial({color:0x353834,roughness:.89});
let weave,soleTex;
function mapTexture(kind){const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.fillStyle='#c5c5c5';x.fillRect(0,0,256,256);let s=91812;const rng=()=>((s=Math.imul(s,1664525)+1013904223>>>0)/4294967296);for(let i=0;i<17000;i++){let v=95+Math.floor(rng()*110);x.fillStyle='rgb('+v+','+v+','+v+')';x.fillRect(rng()*256,rng()*256,kind==='mesh'?1.5:3,1.5)}if(kind==='mesh'){for(let y=1;y<256;y+=6)for(let a=1;a<256;a+=6){x.fillStyle='#626262';x.fillRect(a+(y%12?2:0),y,2,2)}}const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(3,3);return t}
function mesh(parent,geo,mat,x=0,y=0,z=0){const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m}
function ellipsoid(p,m,x,y,z,a,b,c){const o=mesh(p,new THREE.SphereGeometry(1,28,18),m,x,y,z);o.scale.set(a,b,c);return o}
function tube(p,arr,r,m,segments=24){return mesh(p,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(arr.map(a=>new THREE.Vector3(...a))),segments,r,7,false),m)}
// Cross-sections define the rounded asymmetric toe box, waist and heel cup.
function shell(p,rows,material,flat=false){const spline=new THREE.CatmullRomCurve3(rows.map(r=>new THREE.Vector3(r[1],r[3],r[0])),false,'centripetal');let base=rows[0][2];rows=spline.getPoints(36).map(v=>[v.z,Math.max(.003,v.x),base,Math.max(base+.001,v.y)]);let vertices=[],uv=[],idx=[],N=48;for(let i=0;i<rows.length;i++){let [z,rx,base,top]=rows[i];for(let j=0;j<=N;j++){let theta=j/N*Math.PI*2;let x=Math.cos(theta)*rx*(1+.025*Math.sin(theta));let y=Math.sin(theta);let v=flat?base+(top-base)*(y>0?1:0):base+(top-base)*Math.max(0,Math.sin(theta));vertices.push(x,v,z);uv.push(j/N,i/(rows.length-1))}}for(let i=0;i<rows.length-1;i++)for(let j=0;j<N;j++){let a=i*(N+1)+j,b=a+N+1;idx.push(a,a+1,b,a+1,b+1,b)}let g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();return mesh(p,g,material)}
export function sneaker(color=0xe0d8c7,scale=1,detailed=true){const glb=model('CraftSneaker',null,0,0,0,scale,0,{'Sneaker upper tint':color});if(glb)return glb;const g=new THREE.Group();g.scale.setScalar(scale);
 weave||=mapTexture('mesh');soleTex||=mapTexture('sole');
 const upper=new THREE.MeshStandardMaterial({color,roughness:.83,bumpMap:weave,bumpScale:.005,map:weave});
 const panel=new THREE.MeshStandardMaterial({color:new THREE.Color(color).multiplyScalar(.48),roughness:.65,bumpMap:soleTex,bumpScale:.002});
 const lace=new THREE.MeshStandardMaterial({color:0xf0e9dd,roughness:.93,bumpMap:weave,bumpScale:.003});
 const thread=new THREE.MeshStandardMaterial({color:0xdacdbb,roughness:.9});
 let rows=[[-.39,.008,.055,.075],[-.37,.105,.055,.18],[-.31,.135,.055,.29],[-.23,.134,.055,.318],[-.13,.119,.055,.28],[-.025,.115,.055,.233],[.09,.128,.055,.19],[.2,.151,.055,.162],[.29,.145,.055,.136],[.35,.116,.055,.105],[.385,.05,.055,.077],[.39,.005,.055,.06]];
 shell(g,rows,upper);const soleRows=rows.map(([z,rx])=>[z,rx*1.06+.01,.011,.067]);shell(g,soleRows,rubber,true);shell(g,rows.map(([z,rx])=>[z,rx*1.025+.01,-.011,.014]),tread,true);
 ellipsoid(g,panel,0,.291,-.229,.106,.021,.101);ellipsoid(g,tread,0,.302,-.23,.077,.018,.074);
 if(!detailed)return g;
 // Raised tongue, toe cap seam, padded collar, eye stays, braided crossing laces.
 ellipsoid(g,panel,0,.249,-.085,.083,.033,.118);
 for(let side of [-1,1]){tube(g,[[side*.105,.25,-.29],[side*.114,.26,-.21],[side*.103,.236,-.11],[side*.096,.17,.07],[side*.126,.105,.24]],.009,panel);
 tube(g,[[side*.123,.073,-.34],[side*.135,.093,-.20],[side*.117,.087,-.03],[side*.138,.084,.17],[side*.144,.083,.27]],.004,thread);
 for(let i=0;i<20;i++){let z=-.30+i*.028,x=side*(.125+.012*Math.sin(i*.27));tube(g,[[x,.078,z],[x,.083,z+.012]],.0016,thread,3)}
 for(let i=0;i<6;i++){let z=-.12+i*.042,y=.268-i*.02,x=side*(.071+i*.005);const eye=mesh(g,new THREE.TorusGeometry(.009,.003,6,12),panel,x,y,z);eye.rotation.x=Math.PI/2}
 }
 for(let i=0;i<5;i++){let z=-.12+i*.042,y=.275-i*.02;tube(g,[[-.076-i*.005,y,z],[-.026,y+.012,z+.014],[.022,y+.007,z+.028],[.081+i*.005,y-.016,z+.042]],.006,lace);tube(g,[[.076+i*.005,y,z],[.026,y+.014,z+.014],[-.022,y+.008,z+.028],[-.081-i*.005,y-.016,z+.042]],.006,lace)}
 tube(g,[[0,.275,-.12],[-.035,.295,-.17],[-.075,.286,-.13],[0,.275,-.12],[.07,.292,-.15],[.045,.298,-.20],[0,.275,-.12]],.0046,lace,40);
 for(let i=0;i<9;i++){let z=-.29+i*.066;for(let side of [-1,1]){let m=mesh(g,new THREE.BoxGeometry(.105,.018,.031),tread,side*.062,-.013,z);m.rotation.y=side*.25}}
 for(let i=0;i<8;i++){const m=mesh(g,new THREE.BoxGeometry(.032,.020,.033),rubber,0,-.014,-.26+i*.069);m.rotation.y=.55}
 tube(g,[[0,.26,-.354],[0,.35,-.37],[0,.36,-.34],[0,.29,-.324]],.013,panel);
 return g;
}
// Palm and joints wrap underneath the object rather than intersecting its upper.
// Anatomical hands that actually hold the shoe: cupped palm under the sole, three-jointed fingers wrapping
// the side, thumb over the opposite edge, wrist and forearm. Warm skin with soft sheen.
const skinH=new THREE.MeshPhysicalMaterial({color:0xb27a58,roughness:.55,sheen:.15,sheenColor:new THREE.Color(0xffd2b8),clearcoat:.05});
const nailH=new THREE.MeshStandardMaterial({color:0xd8aa98,roughness:.35});
function limb(g,a,b,r,m=skinH){const A=new THREE.Vector3(...a),B=new THREE.Vector3(...b),d=B.clone().sub(A),L=d.length();const o=new THREE.Mesh(new THREE.CapsuleGeometry(r,Math.max(.001,L),6,12),m);o.position.copy(A).add(B).multiplyScalar(.5);o.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());o.castShadow=true;g.add(o);return o}
function hand(parent,side){const g=new THREE.Group();parent.add(g);const z0=side<0?-.17:.2,s=side;g.position.set(0,0,z0);
 // palm under the sole
 const palm=new THREE.Mesh(new THREE.SphereGeometry(1,24,16),skinH);palm.scale.set(.085,.026,.05);palm.position.set(-s*.01,-.055,0);palm.castShadow=true;g.add(palm);
 // four fingers curl up the shoe's side
 for(let k=0;k<4;k++){const z=-.033+k*.022,len=k===0||k===3?.85:1,r=.0115-(k===3?.0018:0);const p0=[s*.075,-.055,z],p1=[s*.125,-.045,z],p2=[s*(.158),-.005*len,z],p3=[s*.165,.04*len,z],p4=[s*.155,.068*len,z];limb(g,p0,p1,r);limb(g,p1,p2,r*.95);limb(g,p2,p3,r*.88);limb(g,p3,p4,r*.8);const n=new THREE.Mesh(new THREE.SphereGeometry(1,10,8),nailH);n.scale.set(.004,.009,.0075);n.position.set(s*.168,.06*len,z);g.add(n)}
 // thumb over the other edge
 limb(g,[-s*.06,-.06,.03],[-s*.12,-.03,.045],.015);limb(g,[-s*.12,-.03,.045],[-s*.158,.02,.04],.013);limb(g,[-s*.158,.02,.04],[-s*.16,.055,.03],.012);
 // wrist and forearm towards the viewer
 limb(g,[-s*.01,-.07,.035],[-s*.03,-.15,.14],.038);limb(g,[-s*.03,-.15,.14],[-s*.08,-.27,.30],.046);
 return g}
export function makeInspection(env){const scene=new THREE.Scene();scene.environment=env;scene.environmentIntensity=.35;scene.add(new THREE.HemisphereLight(0xe4edf6,0x817367,1.1));const key=new THREE.DirectionalLight(0xffebd5,2.0);key.position.set(3,5,4);key.castShadow=true;key.shadow.mapSize.set(1024,1024);key.shadow.camera.left=-2;key.shadow.camera.right=2;key.shadow.camera.top=2;key.shadow.camera.bottom=-2;scene.add(key);const rim=new THREE.DirectionalLight(0xb8d7ff,.95);rim.position.set(-3,2,-3);scene.add(rim);const holder=new THREE.Group();scene.add(holder);
 {const c=document.createElement('canvas');c.width=16;c.height=512;const x=c.getContext('2d'),gr=x.createLinearGradient(0,0,0,512);gr.addColorStop(0,'#f7f1e8');gr.addColorStop(.62,'#efe4d6');gr.addColorStop(1,'#d9c4ad');x.fillStyle=gr;x.fillRect(0,0,16,512);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;scene.background=t;
  const lt=new THREE.TextureLoader().load('assets/naaw/logo-red.png');lt.colorSpace=THREE.SRGBColorSpace;const logo=new THREE.Mesh(new THREE.PlaneGeometry(2.3,2.3*429/853),new THREE.MeshBasicMaterial({map:lt,transparent:true,opacity:.9}));logo.position.set(0,.78,-2.6);logo.scale.setScalar(.8);scene.add(logo);
  const pod=new THREE.Mesh(new THREE.CylinderGeometry(.62,.66,.06,64),new THREE.MeshStandardMaterial({color:0x8c2424,roughness:.45}));pod.position.set(0,-.62,0);pod.receiveShadow=true;scene.add(pod);
  const floor=new THREE.Mesh(new THREE.CircleGeometry(3,64),new THREE.MeshStandardMaterial({color:0xe6d7c5,roughness:.9}));floor.rotation.x=-Math.PI/2;floor.position.y=-.655;floor.receiveShadow=true;scene.add(floor)}let product=null;const hands=new THREE.Group();holder.add(hands);hand(hands,-1);hand(hands,1);const camera=new THREE.PerspectiveCamera(35,1,.01,10);let zoom=1.95,rx=.18,ry=-.72,drag=null,lift=0;
 function set(color,slug,design){if(product){if(!product.userData.assetName&&!product.userData.naaw)product.traverse(o=>{if(o.isMesh)o.geometry.dispose()});holder.remove(product)}if(design){product=customShoe(design,.783);product.userData.customDesign=true}else if(slug){product=new THREE.Group();const s=naawShoe(slug,.82);s.position.y=-.02;product.add(s);product.userData.naaw=slug}else product=sneaker(color,1,true);holder.add(product);lift=0;rx=.18;ry=-.72;zoom=1.95;hands.visible=true;}
 return {scene,camera,set,rotate(dx,dy){ry+=dx*.009;rx=Math.max(-2.8,Math.min(2.8,rx+dy*.009))},zoom(value){zoom=Math.max(.78,Math.min(2.8,value));return zoom},getZoom(){return zoom},sole(){rx=2.45;ry=-.6;hands.visible=false},grip(){rx=.18;ry=-.72;hands.visible=true},step(dt,w,h){lift=Math.min(1,lift+dt*2.5);holder.rotation.set(rx,ry,0);holder.position.y=(1-lift)*-.37;camera.aspect=w/h;camera.updateProjectionMatrix();camera.position.set(0,.24,zoom);camera.lookAt(0,.08,0)}};
}

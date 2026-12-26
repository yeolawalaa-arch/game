import * as THREE from 'three';
import {detailBuildings} from './visuals.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {model,vehicleModel,spinWheels,hasModel} from './assets.js';
import {prepareCollision,vehicleOverlap} from './collision.js';
import {mat,std,mesh,box,ball,cyl,sign,rounded,rail,glass,darkGlass,white,cement,roughTexture,spots} from './world.js';
import {sneaker,catalog} from './sneaker.js';
import {human} from './world.js';
import {mergeGroup,mergeSectors,dedupeMaterials,splitMultiMaterial,trimShadows,bakeMerge,freezeStatic} from './batch.js';
const concrete=mat(0x8c877a),steel=mat(0x6c706f,.42,.7),black=mat(0x272a2b),yellow=mat(0xe1b74a),red=mat(0x8e302f),cream=mat(0xe2d6bd),wood=mat(0x816246);
const group=(p,x=0,y=0,z=0)=>{let g=new THREE.Group();p.add(g);g.position.set(x,y,z);return g};
const rod=(p,m,a,b,r=.025)=>{const av=new THREE.Vector3(...a),bv=new THREE.Vector3(...b),mid=av.clone().add(bv).multiplyScalar(.5);let o=cyl(p,m,mid.x,mid.y,mid.z,r,av.distanceTo(bv),false);o.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),bv.sub(av).normalize());return o};
function buildRail(city,metro=false){
 const offset=metro?104:0,g=group(city,offset,0,0),h=metro?8.4:7.4;box(g,concrete,0,h-.45,0,4.65,.9,202);
 for(let z=-76;z<80;z+=14){if(metro&&Math.abs(z)<13)continue;box(g,concrete,0,3.5,z,.95,7,1.25);box(g,concrete,0,6.64,z,4.35,.65,1.4);}
 for(let x of [-.86,.86])box(g,steel,x,h+.095,0,.09,.15,202);
 for(let z=-100;z<101;z+=1.17)box(g,wood,0,h+.035,z,2.25,.075,.21,false);
 for(let z=-74;z<79;z+=16){box(g,steel,-2.15,h+2.8,z,.12,5.5,.12);box(g,steel,0,h+5.35,z,4.4,.11,.11)}
 box(g,steel,0,h+4.62,0,.038,.038,202,false);
 // Raised station with stairs and edge fencing. Two platforms in the compact map.
 for(let st of [35,-36]){box(g,concrete,3.65,h+.04,st,3.1,.28,32);box(g,yellow,2.26,h+.208,st,.18,.04,32,false);
  for(let z=st-11;z<=st+11;z+=4){box(g,steel,4.85,h+1.75,z,.10,3.4,.10);box(g,steel,4.85,h+.65,z,.09,1.1,.10);box(g,cream,3.7,h+3.4,z,3.3,.12,4.2)}
  box(g,steel,4.85,h+.85,st,.075,.09,32);for(let i=0;i<26;i++){let y=.30+i*.276,z=st+8-i*.34;box(g,concrete,4.85,y/2,z,1.55,y,.36,false)}
  sign(g,metro?(st>0?'BKC METRO':'ANDHERI METRO'):(st>0?'DADAR  दादर':'ANDHERI  अंधेरी'),metro?'METRO PLATFORM · 1':'LOCAL PLATFORM · 1',4.7,h+2.2,st-5,3.7,.76,-Math.PI/2,'#e9d9b3','#813b36');
 }
 const train=group(city,offset,h+.12,-78),doors=[],wheels=[];
 const body=std(metro?0xced8df:0xd8d5c7,{metalness:metro?.55:.25,roughness:metro?.28:.45}),band=std(metro?0x287dac:0x744d70,{metalness:.25,roughness:.48}),top=mat(0x999b96,.45,.3),window=std(0x31464c,{metalness:.4,roughness:.26}),light=std(0xfff5cb,{emissive:0xffe2a5,emissiveIntensity:2});
 for(let k=0;k<(metro?2:3);k++){const c=group(train,0,0,-k*9.7);const glb=metro?null:model('LocalCoach',c);
 if(glb){glb.traverse(o=>{if(!o.isMesh&&o.name.startsWith('Door_')){doors.push({obj:o,base:o.position.z,side:Math.sign(o.position.z)||1})}else if(!o.isMesh&&o.name.startsWith('RailWheel_'))wheels.push(o)});const il=new THREE.PointLight(0xffe5bd,8,7,1.5);il.position.set(0,2.58,0);c.add(il);if(k===0)sign(c,metro?'MUMBAI METRO':'MUMBAI LOCAL',metro?'METRO SERVICE':'SUBURBAN',0,2.95,4.77,1.36,.25,0,'#303c3f','#ededc7');continue;}
box(c,body,0,.28,0,2.65,.28,9.3);box(c,body,0,1.72,-4.58,2.65,3.05,.2);box(c,body,0,1.72,4.58,2.65,3.05,.2);for(let sx of [-1,1]){for(let z of [-2.65,2.65]){box(c,body,sx*1.28,.98,z,.15,1.35,3.92);box(c,body,sx*1.28,2.88,z,.15,.52,3.92);for(let a of [-4.55,-2.71,-.71,.71,2.71,4.55])box(c,body,sx*1.28,2.14,a,.15,1.05,.18);for(let a of [-3.15,2.15]){mesh(c,rounded,mat(0x506975,.65),sx*.91,.68,a,.60,.15,1.72);mesh(c,rounded,mat(0x506975,.65),sx*1.13,1.12,a,.12,.79,1.72);}}for(let z of [-3.8,-1.4,1.4,3.8])rod(c,steel,[sx*.65,.38,z],[sx*.65,3.02,z],.022);rod(c,steel,[sx*.62,2.82,-4.28],[sx*.62,2.82,4.28],.028);}
  box(c,mat(0x9a9383),0,.445,0,2.38,.04,8.94,false);box(c,std(0xffeed2,{emissive:0xffeed2,emissiveIntensity:.7}),0,3.04,0,.26,.045,7.1,false);let interiorLamp=new THREE.PointLight(0xffe5bd,3.1,5,1.8);interiorLamp.position.set(0,2.63,0);c.add(interiorLamp);
  mesh(c,rounded,top,0,3.27,0,2.62,.38,9.2);box(c,black,0,.29,0,2.15,.35,8.7);
  for(let x of [-1.34,1.34]){box(c,band,x,1.04,0,.045,.56,9.18);box(c,band,x,2.89,0,.045,.17,9.18);for(let z of [-3.48,-1.96,1.96,3.48]){box(c,new THREE.MeshStandardMaterial({color:0x7199a3,transparent:true,opacity:.22,roughness:.18,metalness:.12,depthWrite:false,side:THREE.DoubleSide}),x,2.14,z,.022,.90,1.12,false);if(!metro)for(let y of [1.96,2.16,2.36])box(c,steel,x+(x>0?.035:-.035),y,z,.035,.035,1.12,false);else{box(c,black,x,1.68,z,.035,.045,1.18,false);box(c,black,x,2.60,z,.035,.045,1.18,false);}}let doo=group(c,x,1.58,0);box(doo,black,0,1.27,0,.10,.12,1.46,false);for(let side of [-1,1]){const d=group(doo,0,0,side*.35);box(d,body,0,-.50,0,.08,1.38,.68);box(d,body,0,1.04,0,.08,.30,.68);box(d,black,0,.40,0,.085,.94,.62,false);box(d,new THREE.MeshStandardMaterial({color:0x8aaeb9,transparent:true,opacity:.32,roughness:.12,metalness:.15,depthWrite:false}),x>0?.052:-.052,.40,0,.012,.83,.54,false);box(d,band,0,-.48,0,.09,.42,.68,false);doors.push({obj:d,base:side*.35,side});box(doo,steel,0,1.13,side*.72,.14,.08,.08)}}
  for(let z of [-3.1,3.1])for(let x of [-1.04,1.04]){const t=cyl(c,black,x,.22,z,.25,.15);t.rotation.z=Math.PI/2;wheels.push(t)}
  box(c,window,0,2.31,4.67,1.91,.95,.07,false);box(c,band,0,1.08,4.68,2.46,.42,.07,false);for(let x of [-.87,.87])box(c,light,x,1.45,4.7,.24,.22,.06,false);if(k===0)sign(c,metro?'MUMBAI METRO':'MUMBAI LOCAL',metro?'METRO SERVICE':'SUBURBAN',0,2.92,4.72,1.25,.3,0,'#333a39','#efe6bc');
  box(c,top,0,3.51,-1.8,1.25,.25,2.2,false);
  if(metro){
   // Smooth front mask with full-height black windscreen and LED strips, distinct from local.
   mesh(c,rounded,body,0,1.86,4.71,2.60,3.25,.32);mesh(c,rounded,black,0,2.26,4.91,2.26,1.48,.12);
   mesh(c,rounded,window,0,2.35,4.985,1.98,1.10,.035);
   mesh(c,rounded,band,0,1.05,4.92,2.34,.51,.10);
   for(const x of [-.87,.87]){mesh(c,rounded,light,x,1.47,5.0,.32,.09,.06);mesh(c,rounded,black,x,1.61,4.985,.36,.07,.028);rod(c,steel,[x*.65,2.20,5.025],[x*.25,2.62,5.025],.012)}
   sign(c,'METRO','BKC · ANDHERI',0,2.98,5.01,1.60,.26,0,'#141e25','#f0f4e6');
   for(const z of [-3.8,-2.65,-1.5,1.5,2.65,3.8])for(const sx of [-1,1]){rod(c,steel,[sx*.62,2.79,z],[sx*.62,2.56,z],.018);const ring=new THREE.Mesh(new THREE.TorusGeometry(.083,.015,8,16),steel);ring.position.set(sx*.62,2.49,z);c.add(ring)}
   for(const x of [-.40,.40])for(let j=0;j<6;j++)box(c,black,x,3.65,-2.4+j*.25,.42,.02,.07,false);
   // Closed gangway folds and coupler under the end.
   for(let j=0;j<5;j++)box(c,black,0,1.70,-4.75-j*.055,1.67,2.1,.035,false);
   box(c,steel,0,.44,-4.88,.60,.17,.38,false)
  }
 }
 if(!hasModel('LocalCoach')){rod(train,steel,[-.65,3.5,-1.6],[0,4.47,-3.2],.035);rod(train,steel,[0,4.47,-3.2],[.65,3.5,-4.3],.035);box(train,steel,0,4.48,-3.2,1.15,.05,.18,false);}
 // Travel north to south and back. Stops use smooth easing; doors open only at platforms.
 const route=[{z:-61,d:0},{z:-26,d:11},{z:-26,d:6},{z:45,d:20},{z:45,d:8},{z:90,d:13},{z:90,d:3},{z:45,d:13},{z:45,d:8},{z:-26,d:20},{z:-26,d:6},{z:-61,d:11}];const total=route.reduce((s,a)=>s+a.d,0);
 if(metro){g.userData.noCollider=true;train.userData.noCollider=true;for(const z of [-36,35]){let s=sign(city,z<0?'ANDHERI METRO':'BKC METRO','ENTRY · TICKETS',99.9,2.3,z,3.2,.65,-Math.PI/2,'#1c547c','#ffffff');s.userData.noCollider=true;}}return {g:train,doors,wheels,route,total,clock:metro?18:42,h,stopped:false,station:null,eta:0,velocity:0,z:0,heading:1,metro};
}
function stepRail(r,dt){r.clock=(r.clock+dt)%r.total;let t=r.clock,from=r.route[0],to=from;for(let i=1;i<r.route.length;i++){to=r.route[i];if(t<=to.d)break;t-=to.d;from=to}let old=r.z,frac=Math.min(1,t/to.d),eased=frac*frac*(3-2*frac);r.z=from.z+(to.z-from.z)*eased;r.velocity=(r.z-old)/Math.max(dt,.001);r.stopped=from.z===to.z&&Math.abs(to.z-45)<1||from.z===to.z&&Math.abs(to.z+26)<1;r.station=r.stopped?(to.z>0?(r.metro?'BKC':'Dadar'):(r.metro?'Andheri Metro':'Andheri')):null;r.g.position.z=r.z;
 for(let d of r.doors)d.obj.position.z+=(d.base+(r.stopped?d.side*.64:0)-d.obj.position.z)*Math.min(1,dt*4);for(let w of r.wheels)w.rotation.x+=r.velocity*dt*3.9;
 r.etas={};for(let [station,z] of [[r.metro?'BKC':'Dadar',45],[r.metro?'Andheri Metro':'Andheri',-26]]){let ahead=0;while(ahead<r.total){let tt=(r.clock+ahead)%r.total,prev=r.route[0];let found=false;for(let i=1;i<r.route.length;i++){let next=r.route[i];if(tt<=next.d){found=prev.z===next.z&&next.z===z;break}tt-=next.d;prev=next}if(found)break;ahead+=1}r.etas[station]=Math.ceil(ahead)}r.eta=r.etas[r.metro?'BKC':'Dadar'];
}
function auto(parent){let a0=vehicleModel('Rickshaw',parent,0x242a2c);if(a0)return a0;let a=group(parent);mesh(a,rounded,black,0,.66,0,1.23,.73,2.25);mesh(a,rounded,yellow,0,1.05,.57,1.18,.8,1);mesh(a,rounded,black,0,1.65,-.2,1.34,.4,1.9);mesh(a,rounded,glass,0,1.43,.94,1.03,.55,.035);for(let side of [-1,1]){box(a,yellow,side*.62,1.42,-.85,.075,.8,.08);box(a,black,side*.64,1.22,-.11,.065,.64,.96);let w=cyl(a,black,side*.59,.29,-.61,.29,.18);w.rotation.z=Math.PI/2}let w=cyl(a,black,0,.29,.89,.28,.18);w.rotation.z=Math.PI/2;box(a,white,0,.7,1.15,.28,.17,.07);return a}
function bus(parent){const b0=vehicleModel('CityBus',parent,0x9b4037);if(b0)return b0;const b=group(parent);mesh(b,rounded,red,0,1.44,0,2.15,2.6,6.9);mesh(b,rounded,cream,0,2.85,0,2.1,.3,6.9);for(let x of [-1.082,1.082])for(let i=0;i<5;i++)box(b,darkGlass,x,2.1,-2.5+i*1.22,.035,.91,1.05,false);box(b,darkGlass,0,2.18,3.46,1.79,1,.04,false);sign(b,'CITY BUS','मुंबई',0,2.86,3.5,1.13,.28,0,'#e1d6b7','#702a28');for(let x of [-1.02,1.02])for(let z of [-2.27,2.27]){let o=cyl(b,black,x,.44,z,.43,.22);o.rotation.z=Math.PI/2}return b}
// Mumbai birds: rock pigeons (several plumages), house crows and common mynas, each with its own behaviour.
const SPECIES=[
 {name:'pigeon',scale:1,t:{'Pigeon plumage':0x737c81,'Wing feathers':0x4c565e,'Iridescent pigeon neck':0x4d6c60,'Bird feet':0xb0706a}},
 {name:'pigeon',scale:.97,t:{'Pigeon plumage':0x8a8f92,'Wing feathers':0x5d6266,'Iridescent pigeon neck':0x5a4f72,'Bird feet':0xb0706a}},
 {name:'pigeon',scale:1.02,t:{'Pigeon plumage':0x5f5a58,'Wing feathers':0x3f3a38,'Iridescent pigeon neck':0x436a5a,'Bird feet':0xa56862}},
 {name:'pigeon',scale:.98,t:{'Pigeon plumage':0xcfcac2,'Wing feathers':0xa9a49b,'Iridescent pigeon neck':0x9aa39a,'Bird feet':0xc07a72}},
 {name:'crow',scale:1.28,t:{'Pigeon plumage':0x18191b,'Wing feathers':0x0f1012,'Iridescent pigeon neck':0x5d6064,'Bird feet':0x202020}},
 {name:'myna',scale:.82,t:{'Pigeon plumage':0x6a4a33,'Wing feathers':0x2a1f18,'Iridescent pigeon neck':0x1b1714,'Bird feet':0xd8b23a}}];
const GROUND=[[-60,8.9],[-38,9.2],[14,-31],[22,-42],[12,30.5],[-20,-8.9],[40,9.1],[-70,-8.8]];
function bird(parent,i){const sp=i%9===4||i%9===7?SPECIES[4]:i%9===5?SPECIES[5]:SPECIES[[0,1,0,2,0,3][i%6]];
 const a=model('Pigeon',parent,0,0,0,sp.scale,0,sp.t);const base={seed:i*1.83+.37,phase:i*.71,species:sp.name,
  land:i<14,home:GROUND[i%GROUND.length],cx:-40+((i*37)%80),cz:-30+((i*53)%60),rad:12+(i*7)%18,alt:(sp.name==='crow'?13:8)+(i%5)*1.3,spd:(sp.name==='crow'?.11:.17)+(i%4)*.015,dir:i%2?1:-1,walk:{x:0,z:0,tx:0,tz:0,t:0}};
 if(a){let wings=[a.getObjectByName('Wing0'),a.getObjectByName('Wing1')];if(wings.every(Boolean)){bakeMerge(a,{exclude:new Set(wings)});wings.forEach(w=>bakeMerge(w));return {g:a,wings,...base}}a.removeFromParent()}
 let g=group(parent),m=mat(sp.t['Pigeon plumage']),wing=mat(sp.t['Wing feathers']);ball(g,m,0,0,0,.10,.09,.20,false);ball(g,m,0,.06,.145,.073,.074,.077,false);const beak=mesh(g,new THREE.ConeGeometry(.025,.075,9),yellow,0,.06,.232);beak.rotation.x=Math.PI/2;let wings=[];for(let s of [-1,1]){let pivot=group(g,s*.06,0,0);let w=ball(pivot,wing,s*.185,0,-.025,.23,.025,.13,false);w.rotation.y=s*.27;wings.push(pivot)}ball(g,wing,0,0,-.22,.081,.026,.14,false);return {g,wings,...base}};
function signal(c,x,z){let p=group(c,x,0,z);cyl(p,rail,0,1.65,0,.055,3.3);box(p,black,0,3.38,0,.34,.86,.28);const lights=[];for(let i=0;i<3;i++){let m=std([0x8b322d,0x8c7931,0x367a48][i],{emissive:[0xff331c,0xffcc30,0x31ff54][i],emissiveIntensity:.03});ball(p,m,0,3.66-i*.27,.17,.11,.11,.042,false);ball(p,m,0,3.66-i*.27,-.17,.11,.11,.042,false);lights.push(m)}return lights}
function streetDetails(world){let c=world.city,signals=[];for(let x of [-8.0,8.0])for(let z of [-8.0,8.0])signals.push({m:signal(c,x,z),axis:x*z>0?'x':'z'});let drain=mat(0x56574f),brick=mat(0x937664);
 for(let x=-75;x<=75;x+=10)if(Math.abs(x)>13)for(let z of [-7.07,7.07]){box(c,drain,x,.071,z,.64,.045,.35,false);for(let i=0;i<6;i++)box(c,black,x-.24+i*.095,.1,z,.035,.014,.29,false)}
 for(let [x,z,rot] of [[-74,10.4,Math.PI],[-14,-10.55,0],[18,11.1,Math.PI],[39,10.4,Math.PI],[-38,37,Math.PI]]){
  let v=group(c,x,.25,z);v.rotation.y=rot;if(model('VendorCart',v)){sign(v,'ताज़ा फल','FRESH FRUIT',0,2.14,.81,2.35,.42,0,'#e0b99a','#54392b');continue;}box(v,wood,0,.5,0,1.7,1.0,.75);box(v,cream,0,1.04,0,1.85,.1,.91);for(let side of [-1,1])cyl(v,steel,side*.8,1.72,0,.035,1.48);mesh(v,rounded,red,0,2.45,0,1.98,.14,1.2);for(let i=0;i<8;i++)ball(v,mat(i%2?0xd2a746:0x8a993e),-.65+(i%4)*.42,1.19,i>3?.23:-.13,.13,.12,.13,false);sign(v,'ताज़ा फल','FRESH FRUIT',0,1.91,.6,1.59,.38,0,'#f3d4aa','#54392b')}
 for(let x of [-48,-39,-30,-21]){for(let j=0;j<3;j++){let z=34.3+j*.35;box(c,brick,x,.32,z,.65,.55,.29);box(c,wood,x,.64,z,.72,.04,.33)}}
 for(let x of [-52,-28,24,48,68]){let pole=group(c,x,0,-10.6);cyl(pole,concrete,0,3.25,0,.085,6.5);box(pole,steel,0,5.8,0,1.03,.09,.09);if(x<68)rod(c,black,[x,5.8,-10.6],[x+20,5.8,-10.6],.018)}
 for(let x of [-54,-50,-46,-42,-38]){let z=32.8;rod(c,steel,[x,2.9,z],[x+2,2.8,z],.015);for(let j=0;j<3;j++)box(c,mat([0x869b86,0xd5ae8a,0x8097a9][j]),x+.2+j*.56,2.56,z,.44,.55,.025,false)}
 return signals;
}
function cafeDetails(world){for(let s of world.stores.filter(s=>s.type==='cafe')){let g=s.room.group,w=s.room.w,d=s.room.d,x=w/2-2.7,z=d/2-3;
  for(let i=0;i<8;i++){let cup=cyl(g,cream,x-.85+(i%4)*.20,1.29+Math.floor(i/4)*.15,z-.32,.075,.14);box(g,steel,x-.85+(i%4)*.20,1.4+Math.floor(i/4)*.15,z-.32,.08,.025,.08,false)}
  mesh(g,rounded,glass,x+1.03,1.68,z,1.12,.75,.75,false);for(let i=0;i<3;i++)ball(g,mat(0xbf8a4b),x+.71+i*.30,1.35,z,.13,.085,.16,false);sign(g,'FRESH • BREWED','ESPRESSO  ·  LATTE  ·  FILTER',0,2.1,d/2-.15,5.3,.83,Math.PI,'#3e3328','#e7d6b5');
  for(let X of [-w*.26,w*.13])for(let Z of [-3.8,.4,4.6]){rod(g,black,[X,3.88,Z],[X,2.66,Z],.013);let lamp=mesh(g,new THREE.ConeGeometry(.33,.31,24,1,true),mat(0x55473d),X,2.6,Z);lamp.rotation.z=Math.PI;ball(g,std(0xffdec0,{emissive:0xffc87c,emissiveIntensity:1.25}),X,2.51,Z,.1,.06,.1,false);cyl(g,mat(0x4d2e17),X,.995,Z,.086,.023,false)}
 }}
// Keep static repeated props in GPU instanced batches; dynamic NPCs, train and vehicles stay independent.
function batchStatic(root,exclude=new Set(),protectedMaterials=new Set()){
 root.updateMatrixWorld(true);const bins=new Map(),inv=new THREE.Matrix4().copy(root.matrixWorld).invert(),city=root.position.x===0;
 function visit(o){if(exclude.has(o))return;if(o.isMesh&&!Array.isArray(o.material)&&!protectedMaterials.has(o.material)&&!o.material.transparent&&o.material.type==='MeshStandardMaterial'){const m=o.material,sector=city?Math.floor(o.matrixWorld.elements[12]/24)+':'+Math.floor(o.matrixWorld.elements[14]/24):'room',key=[sector,o.geometry.uuid,m.color.getHexString(),m.roughness,m.metalness,m.map?.uuid||'',m.bumpMap?.uuid||'',m.emissive?.getHexString()||'',m.emissiveIntensity,o.castShadow,o.receiveShadow].join(':');let a=bins.get(key)||[];a.push(o);bins.set(key,a)}for(let c of o.children)visit(c)}
 visit(root);for(let a of bins.values()){if(a.length<4)continue;const exemplar=a[0],inst=new THREE.InstancedMesh(exemplar.geometry,exemplar.material,a.length);inst.castShadow=exemplar.castShadow;inst.receiveShadow=exemplar.receiveShadow;for(let i=0;i<a.length;i++){inst.setMatrixAt(i,new THREE.Matrix4().multiplyMatrices(inv,a[i].matrixWorld));a[i].removeFromParent()}inst.instanceMatrix.needsUpdate=true;inst.computeBoundingSphere();root.add(inst)}
}
// Skyline: rings of tall glass and concrete towers around the neighbourhood (outside the walkable streets, not over the sea).
function skyline(scene){const mk=(seed,base,glass)=>{const c=document.createElement('canvas');c.width=128;c.height=512;const x=c.getContext('2d');x.fillStyle=base;x.fillRect(0,0,128,512);for(let r=0;r<64;r++)for(let k=0;k<8;k++){const lit=Math.random()<.32;x.fillStyle=lit?'rgba(255,226,160,'+(0.55+Math.random()*.4)+')':glass;x.fillRect(4+k*15.5,4+r*8,11,5)}const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;return t};
 const looks=[['#6f7f8c','rgba(40,60,80,.9)'],['#b9b2a6','rgba(50,62,70,.85)'],['#3d4a57','rgba(90,130,160,.8)'],['#d8d2c4','rgba(70,80,90,.8)']].map(([b,g])=>{const t=mk(0,b,g);return new THREE.MeshStandardMaterial({map:t,emissiveMap:t,emissive:0xffffff,emissiveIntensity:.18,roughness:.35,metalness:.35})});
 const roof=new THREE.MeshStandardMaterial({color:0x5a5f63,roughness:.8});let n=0;const add=(x,z)=>{const h=30+((n*53)%110),w=10+((n*17)%9),d=10+((n*29)%9),m=looks[n%looks.length].clone();m.map=m.map.clone();m.map.repeat.set(Math.max(1,w/10),Math.max(1,h/40));m.map.needsUpdate=true;m.emissiveMap=m.map;const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),[m,m,roof,roof,m,m]);b.position.set(x,h/2,z);b.userData.noCollider=true;scene.add(b);if(n%3===0){const top=new THREE.Mesh(new THREE.CylinderGeometry(.15,.15,6,6),roof);top.position.set(x,h+3,z);scene.add(top)}n++};
 for(let x=-70;x<=210;x+=19)for(const z of [-101,-123,-147,100,122,146])add(x+((x*7)%5),z+((x*3)%7));
 for(let z=-78;z<=78;z+=18)for(const x of [211,233,255])add(x+((z*5)%6),z);}
// Variety: every building gets its own paint and roof details; planters, gardens and flower beds along the
// pavements; patched asphalt, manholes and speed breakers so no two stretches of road look the same.
function varietyPass(world){const city=world.city;const paints=[0xf1e6cf,0xe8d9a8,0xcfe0e3,0xe9c2b0,0xcfe3cf,0xd9d4cc,0xf2d6c8,0xc9cfe0,0xe6e0c4,0xbfcab8];let k=0;
 city.children.filter(o=>o.userData.building).forEach(b=>{const col=new THREE.Color(paints[(k++*7)%paints.length]);const cache=new Map();b.traverse(o=>{if(!o.isMesh)return;const fix=m=>{if(!m||m.transparent||m.metalness>.5)return m;const l=m.color?m.color.getHSL({}).l:0;if(l<.35)return m;if(!cache.has(m.uuid)){const c=m.clone();c.color.copy(m.color).lerp(col,.55);cache.set(m.uuid,c)}return cache.get(m.uuid)};o.material=Array.isArray(o.material)?o.material.map(fix):fix(o.material)});
  const bb=new THREE.Box3().setFromObject(b),top=bb.max.y;if(k%2===0){const tank=new THREE.Mesh(new THREE.CylinderGeometry(.7,.7,1.3,16),new THREE.MeshStandardMaterial({color:k%4?0x2b2b2b:0x2f6db5,roughness:.6}));tank.position.set(bb.min.x+2+(k%3),top+.65,(bb.min.z+bb.max.z)/2);tank.userData.noCollider=true;city.add(tank)}
  if(k%3===0){const dish=new THREE.Mesh(new THREE.SphereGeometry(.45,12,8,0,Math.PI*2,0,Math.PI/2),new THREE.MeshStandardMaterial({color:0xdddddd}));dish.rotation.x=-1.1;dish.position.set(bb.max.x-2,top+.4,(bb.min.z+bb.max.z)/2);dish.userData.noCollider=true;city.add(dish)}});
 const soil=new THREE.MeshStandardMaterial({color:0x5b4636,roughness:1}),grass=new THREE.MeshStandardMaterial({color:0x5f8a3e,roughness:1}),hedge=new THREE.MeshStandardMaterial({color:0x3f6a2e,roughness:1}),stone=new THREE.MeshStandardMaterial({color:0xb9b2a4,roughness:.9}),flowers=[0xe84a5f,0xf7d046,0xf5f5f5,0xc04fd8,0xff8c42].map(c=>new THREE.MeshStandardMaterial({color:c,roughness:.8}));const sph=new THREE.SphereGeometry(1,8,6),bx=new THREE.BoxGeometry(1,1,1);
 const put=(m,geo,x,y,z,sx,sy,sz)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);o.scale.set(sx,sy,sz);o.castShadow=true;o.receiveShadow=true;city.add(o);return o};
 // pavements stay clear for walking (no planters blocking the way)
 // pocket gardens: lawn, hedges, flower beds and a bench
 for(const [x,z,w,d] of [[-36.5,-14,3.2,2.4],[42,14,3.2,2.4],[-12.7,14,3.2,2.4],[42,-14,3.2,2.4]]){put(grass,bx,x,.26,z,w,.04,d).userData.noCollider=true;for(let i=0;i<10;i++)put(flowers[i%5],sph,x-1+((i*7)%10)*.2,.33,z-.8+((i*3)%8)*.2,.07,.06,.07).userData.noCollider=true}
 // road texture variety: patched asphalt and manholes, flat and drivable (no speed breakers)
 const patch=new THREE.MeshStandardMaterial({color:0x3e4140,roughness:.95}),patch2=new THREE.MeshStandardMaterial({color:0x5a5c5a,roughness:.9}),iron=new THREE.MeshStandardMaterial({color:0x2c2c2a,metalness:.5,roughness:.6}),yel=new THREE.MeshStandardMaterial({color:0xf0c419,roughness:.7});
 for(let i=0;i<26;i++){const onX=i%2===0,u=-75+((i*37)%150),v=((i*13)%11)-5.5;const x=onX?u:v*.9,z=onX?v:u*.8;if(Math.abs(x)<9&&Math.abs(z)<9)continue;put(i%3?patch:patch2,bx,x,.038+i*.0001,z,1.2+(i%4)*.7,.004,.9+(i%3)*.6).userData.noCollider=true}
 for(let i=0;i<10;i++){const x=-70+i*15.5,z=(i%2?1.6:-1.6);if(Math.abs(x)<10)continue;const m=new THREE.Mesh(new THREE.CylinderGeometry(.34,.34,.012,20),iron);m.position.set(x,.042,z);m.userData.noCollider=true;city.add(m)}
}
export function enhanceWorld(scene,world){skyline(world.city);varietyPass(world);detailBuildings(world.city);world.rail=buildRail(world.city);world.metro=buildRail(world.city,true);world.signals=streetDetails(world);world.birds=Array.from({length:24},(_,i)=>bird(world.city,i));world.roadSurfaces=world.city.children.filter(o=>o.isMesh&&o.scale.x>=14&&o.scale.y<=.055&&o.material?.map&&o.position.y<.04).map(o=>o.material);world.weather={mode:'auto',wet:0};world.traffic.push({g:auto(world.city),axis:'x',dir:1,u:-52,lane:-3.25,speed:4,len:2.7},{g:auto(world.city),axis:'z',dir:-1,u:52,lane:3.25,speed:3.8,len:2.7},{g:bus(world.city),axis:'x',dir:-1,u:64,lane:3.25,speed:3.7,len:7});
 // Rain is local precipitation in real 3D, attached to the player instead of a full-screen image.
 const count=750,pos=new Float32Array(count*6);for(let i=0;i<count;i++){let x=(Math.random()-.5)*28,y=Math.random()*15,z=(Math.random()-.5)*28;pos.set([x,y,z,x+.065,y+.48,z+.025],i*6)}const geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.BufferAttribute(pos,3));const rain=new THREE.LineSegments(geometry,new THREE.LineBasicMaterial({color:0xbad2e5,transparent:true,opacity:.35}));rain.frustumCulled=false;rain.visible=false;scene.add(rain);world.rain=rain;
 cafeDetails(world);const exp=world.stores.find(s=>s.id==='naawExperience'),g=exp.room.group;
 sign(g,'NAAW MATERIAL STUDIO','HOLD • ROTATE • INSPECT',0,.62,3.02,2.7,.42,Math.PI,'#8c2424','#fbf3e8');
 for(let i=0;i<3;i++){if(exp.items[i][3])continue;let model=sneaker(exp.items[i][2],1.4,false);model.position.set(-1.14+i*1.14,1.37,4.5);g.add(model)}
 // Official catalog: all product listing photos saved locally from wearnaaw.com.
 const loader=new THREE.TextureLoader();for(let i=0;i<catalog.length;i++){const p=catalog[i],x=-7.65+(i%5)*3.82,y=i<5?2.83:1.18,z=exp.room.d/2-.23;
  let back=box(g,wood,x,y,z-.035,1.6,1.45,.08);back.userData.noCollider=true;const tex=loader.load(p.photos[0]);tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=4;const picture=new THREE.Mesh(new THREE.PlaneGeometry(1.34,1.30),new THREE.MeshBasicMaterial({map:tex}));picture.position.set(x,y,z-.089);picture.rotation.y=Math.PI;picture.userData.noCollider=true;g.add(picture);
  sign(g,p.name,'',x,y-.84,z-.12,1.80,.25,Math.PI,'#25342b','#f1e7d5');
 }
 sign(g,'OFFICIAL NAAW CATALOG','Product photography • wearnaaw.com',0,3.77,exp.room.d/2-.12,8.1,.5,Math.PI,'#26372e','#eee3d4');
 exp.room.points.push({id:'naaw-gallery',label:'Official NAAW catalog',sub:'View every shoe photo and inspect a 3D sample',kind:'catalog',x:exp.room.cx-5.1,z:8.2,store:exp.id});
 addRickshaws(world);seatDrivers(world);world.traffic.forEach(t=>{t.vel=t.speed;t.len||=3.6});prepareCollision(world);const exclude=new Set([world.rail.g,world.metro.g,...world.traffic.map(t=>t.g),...(world.parked||[]).map(t=>t.g),...world.vehicles.map(t=>t.g),...world.npcs.map(n=>n.g),...world.birds.map(b=>b.g)]);const protect=new Set([...world.roadSurfaces,...world.signals.flatMap(x=>x.m)]);batchStatic(world.city,exclude,protect);{const ex=new Set([...exclude,...world.stores.map(st=>st.room?.group).filter(Boolean)]);world.city.traverse(o=>{if(o.userData.dynamic||o.userData.homeOf)ex.add(o)});const keepM=new Set(world.signals.flatMap(x=>x.m));splitMultiMaterial(world.city,ex);trimShadows(world.city,ex);world.matShared=dedupeMaterials(world.city,ex,keepM);world.baked=bakeMerge(world.city,{exclude:ex,keep:keepM,sectorSize:40});world.frozen=freezeStatic(world.city,ex);{const r=world.rail,keep=new Set([...(r.doors||[]),...(r.wheels||[])].flatMap(d=>d?.isObject3D?[d]:Object.values(d||{}).filter(x=>x?.isObject3D)));bakeMerge(r.g,{exclude:keep})}trimShadows(world.rail.g,new Set(),2.5);{const r=world.metro,keep=new Set([...(r.doors||[]),...(r.wheels||[])].flatMap(d=>d?.isObject3D?[d]:Object.values(d||{}).filter(x=>x?.isObject3D)));bakeMerge(r.g,{exclude:keep});trimShadows(r.g,new Set(),2.5);}world.birds.forEach(b=>b.g.traverse(o=>{if(o.isMesh)o.castShadow=false}))}for(let shop of world.stores)batchStatic(shop.room.group);seatRailPassengers(world);return world;
}
// Auto-rickshaws join the traffic, and every moving vehicle has a person at the wheel.

function seatRailPassengers(world){for(const train of [world.rail,world.metro])for(let i=0;i<4;i++){const side=i%2?1:-1,p=human(train.g,{shirt:[0x7d655c,0x587078,0x59694b,0xa5a0a3][i],pants:0x353a40,skin:[0xb57c56,0x9a6345][i%2],hairLong:i%2===0,bag:false,height:.99});p.g.position.set(side*.91,-.20,-9.7-(i%2?1.7:-1.7));p.g.rotation.y=-side*Math.PI/2;p.legs.forEach(l=>{l.thigh.rotation.x=-1.45;l.knee.rotation.x=1.35});p.arms.forEach(a=>{a.shoulder.rotation.x=-.12;a.elbow.rotation.x=-.85});p.g.traverse(o=>{o.userData.noCollider=true});}}

function addRickshaws(world){world.traffic.forEach(t=>{if(t.len===2.7)t.rick=true});const us=[-64,-18,30,72];us.forEach((u,i)=>{const g=auto(world.city);const dir=i%2?1:-1;world.traffic.push({g,axis:'x',dir,u,speed:2.7+i*.2,lane:dir>0?-1.35:1.35,len:2.7,rick:true})})}
const DRIVER_LOOK=[[0xe9e4d6,0x2b2f33],[0x3d5a80,0x2b2b2b],[0x8a6a4a,0x3a3a36],[0xd8d0c0,0x444a52],[0x6b7f5a,0x2f3540]];
function seatDrivers(world){world.traffic.forEach((t,i)=>{const look=DRIVER_LOOK[i%DRIVER_LOOK.length],d=human(t.g,{shirt:t.rick?0xb9a582:look[0],pants:look[1],skin:[0xa36a4d,0x8d5b40,0xb4805a,0x946344][i%4],height:1,bag:false,naaw:undefined});
  // right-hand-drive seat: driver sits on the right, hands on the wheel (rickshaw: centre, hands on the handlebar)
  const seat=t.g.userData.seat?{x:t.g.userData.seat[0],y:t.g.userData.seat[1],z:t.g.userData.seat[2]}:t.rick?{x:0,y:-.14,z:.3}:t.len>5?{x:-.75,y:.45,z:t.len*.5-1.1}:{x:-.42,y:-.36,z:.05};d.g.position.set(seat.x,seat.y,seat.z);
  d.legs.forEach(l=>{l.thigh.rotation.x=-1.45;l.knee.rotation.x=1.35});d.arms.forEach((a,k)=>{a.shoulder.rotation.x=-1.05;a.elbow.rotation.x=-.55;a.shoulder.rotation.z=(k?-1:1)*.12});
  d.head.rotation.x=.05;t.driver=d;d.g.traverse(o=>{o.userData.noCollider=true})})}
// Traffic follows closed loops over the main roads and the ring road, keeping left, with rounded turns. No car is
// ever teleported from one end of a road to the other any more.
const LOOPS=[[[-96,0],[96,0],[96,76],[-96,76]],[[96,0],[-96,0],[-96,-76],[96,-76]],[[0,-76],[0,76],[96,76],[96,-76]],[[0,76],[0,-76],[-96,-76],[-96,76]],[[110,0],[186,0],[186,46],[110,46]]];
function buildRoute(pts,lane=3.1,r=8){const n=pts.length,c=[];for(let i=0;i<n;i++){const p=pts[i],a=pts[(i+n-1)%n],b=pts[(i+1)%n];const da=Math.hypot(p[0]-a[0],p[1]-a[1]),db=Math.hypot(b[0]-p[0],b[1]-p[1]);const ux=(p[0]-a[0])/da,uz=(p[1]-a[1])/da,vx=(b[0]-p[0])/db,vz=(b[1]-p[1])/db;const s0=[p[0]-ux*r,p[1]-uz*r],s1=[p[0]+vx*r,p[1]+vz*r];
  for(let k=0;k<=8;k++){const t=k/8,x=(1-t)*(1-t)*s0[0]+2*(1-t)*t*p[0]+t*t*s1[0],z=(1-t)*(1-t)*s0[1]+2*(1-t)*t*p[1]+t*t*s1[1];c.push([x,z])}
  const e=[b[0]-vx*r,b[1]-vz*r];for(let d=4;d<db-2*r;d+=4)c.push([s1[0]+vx*d,s1[1]+vz*d])}
 const pts2=c.map((p,i)=>{const a=c[(i+c.length-1)%c.length],b=c[(i+1)%c.length];let dx=b[0]-a[0],dz=b[1]-a[1];const l=Math.hypot(dx,dz)||1;dx/=l;dz/=l;return {x:p[0]+dz*lane,z:p[1]-dx*lane}});
 const cum=[0];for(let i=1;i<=pts2.length;i++){const a=pts2[i-1],b=pts2[i%pts2.length];cum.push(cum[i-1]+Math.hypot(b.x-a.x,b.z-a.z))}return {p:pts2,cum,L:cum[pts2.length]}}
function placeOnRoute(t){const R=t.route,P=R.p,C=R.cum;let i=t.i||0;if(C[i]>t.s)i=0;while(i<P.length-1&&C[i+1]<=t.s)i++;t.i=i;const a=P[i],b=P[(i+1)%P.length],f=(t.s-C[i])/((C[i+1]-C[i])||1);const x=a.x+(b.x-a.x)*f,z=a.z+(b.z-a.z)*f;t.g.position.set(x,.04,z);const dx=b.x-a.x,dz=b.z-a.z,l=Math.hypot(dx,dz)||1;t.dx=dx/l;t.dz=dz/l;const want=Math.atan2(t.dx,t.dz);let cur=t.g.rotation.y,d=((want-cur+Math.PI*3)%(Math.PI*2))-Math.PI;t.g.rotation.y=t.placed?cur+d*Math.min(1,.35):want;t.placed=true}
function routeDir(t){return {x:t.dx??0,z:t.dz??1}}
export function setupRoutes(world){world.routes=LOOPS.map(l=>buildRoute(l));const by=Array.from({length:world.routes.length},()=>[]);
 for(const t of world.traffic){const k=t.axis==='x'?(t.dir>0?0:1):(t.dir>0?2:3);by[k].push(t)}
 // balance the loops so every road has cars on it
 const all=by.flat();for(let k=0;k<by.length;k++)by[k]=[];all.forEach((t,i)=>by[i%by.length].push(t));
 by.forEach((list,k)=>{const R=world.routes[k];list.forEach((t,j)=>{t.route=R;t.s=(j/list.length)*R.L+((k*37)%23);t.seed=k*1.7+j;t.i=0;placeOnRoute(t)})})}
export function stepDetail(world,dt,seconds,time,player){stepRail(world.rail,dt);stepRail(world.metro,dt);let cycle=seconds%26,green=cycle<11?'x':cycle<13?'none':cycle<24?'z':'none';for(let s of world.signals){s.m[0].emissiveIntensity=green===s.axis?.04:1.2;s.m[1].emissiveIntensity=green==='none'?.95:.03;s.m[2].emissiveIntensity=green===s.axis?1.25:.03}
 const a=world.traffic;if(!world.routes)setupRoutes(world);for(let t of a){let allowed=t.speed;const tp=t.g.position,hd=routeDir(t),fx=hd.x,fz=hd.z,L=t.len||3.6;
  {const rx=player.x-tp.x,rz=player.z-tp.z,along=rx*fx+rz*fz,lat=Math.abs(rx*fz-rz*fx),gap=along-L*.5;if(!world.indoor&&lat<1.2&&gap>-.3&&gap<7)allowed=Math.min(allowed,Math.max(0,(gap-.65)*.85))}
  // Signal at the central crossing.
  {const ax=Math.abs(fx)>Math.abs(fz)?'x':'z',u=ax==='x'?tp.x:tp.z,dir=Math.sign(ax==='x'?fx:fz),perp=Math.abs(ax==='x'?tp.z:tp.x);const stopline=8.6+L*.5;if(perp<8&&u*dir<0&&Math.abs(u)<16&&Math.abs(u)>7.5&&green!==ax&&Math.abs(u)<stopline+3.4)allowed=Math.min(allowed,Math.max(0,(Math.abs(u)-stopline)*1.3))}
  for(let q of [...a,...(world.vehicles||[]),...(world.parked||[])]){if(q===t||!q.g.parent)continue;const qp=q.g.position,rx=qp.x-tp.x,rz=qp.z-tp.z;if(rx*rx+rz*rz>100)continue;const along=rx*fx+rz*fz,lat=Math.abs(rx*fz-rz*fx);if(lat>1.85)continue;const gap=along-L*.5-(q.len||3.6)*.5;if(gap>-.4&&gap<6.5)allowed=Math.min(allowed,Math.max(0,(gap-.35)*.8))}
  if(t.hazardUntil&&t.hazardUntil>seconds)allowed=0;
  // Solid vehicles: evaluate actual oriented footprints after advancing. Never phase through stalled traffic.
  const near=[...a,...world.vehicles,...(world.parked||[])].filter(q=>q!==t&&q.g.position.distanceToSquared(tp)<90),oldDepth=near.map(q=>vehicleOverlap(t,q));
  t.vel+=(allowed-t.vel)*Math.min(1,dt*4);const oldS=t.s;t.s=(t.s+t.vel*dt)%t.route.L;placeOnRoute(t);
  if(near.some((q,i)=>vehicleOverlap(t,q)>Math.max(.005,oldDepth[i]+.001))){t.s=oldS;placeOnRoute(t);t.vel=0}
  t.g.visible=Math.hypot(tp.x-player.x,tp.z-player.z)<78;spinWheels(t.g,t.vel*dt);if(t.driver){const h=t.driver.head;h.rotation.y=Math.sin(seconds*.3+t.s*.05)*.25*Math.max(0,Math.sin(seconds*.17+t.seed))}}
 for(let b of world.birds){const s=b.seed,p=b.g.position;let x,y,z,flap=0;
  if(b.land){// ground flock: walk, peck, scatter when someone comes close, glide back down
   const [hx,hz]=b.home,ox=hx+Math.sin(s*3.1)*1.6,oz=hz+Math.cos(s*2.3)*.7,near=Math.hypot(player.x-p.x,player.z-p.z)<3.4||world.traffic.some(t=>Math.hypot(t.g.position.x-p.x,t.g.position.z-p.z)<3)||!(time>390&&time<1110)||((Math.floor(seconds/150)+GROUND.indexOf(b.home))%3!==0);
   b.fly=(b.fly||0)+((near?1:0)-(b.fly||0))*Math.min(1,dt*(near?2.2:.35));const w=b.walk;w.t-=dt;if(w.t<=0){w.tx=Math.sin(s+seconds*.37+Math.random())*1.4;w.tz=Math.cos(s*1.7+seconds*.29)*.6;w.t=1.5+Math.random()*3}
   w.x+=(w.tx-w.x)*Math.min(1,dt*.8);w.z+=(w.tz-w.z)*Math.min(1,dt*.8);const t=seconds*.5+s;
   x=ox+w.x+Math.sin(t)*b.fly*9;z=oz+w.z+Math.cos(t)*b.fly*6;y=.27+b.fly*6.5+(b.fly<.1&&Math.abs(w.tx-w.x)>.05?Math.abs(Math.sin(seconds*9+s))*.015:0);
   // pecking head-bob while on the ground
   b.g.rotation.x=b.fly<.1?Math.pow(Math.max(0,Math.sin(seconds*(b.species==='myna'?5:2.6)+s)),3)*.22:-.15*b.fly;b.g.visible=b.fly<.93&&Math.hypot(p.x-player.x,p.z-player.z)<48;flap=b.fly>.08?Math.sin(seconds*(b.species==='crow'?9:15)+s):0;
  }else{b.g.visible=time>360&&time<1140&&Math.hypot(p.x-player.x,p.z-player.z)<55;const t=seconds*b.spd*b.dir+s,bank=Math.sin(seconds*.21+s)*.25;x=b.cx+Math.cos(t)*b.rad;z=b.cz+Math.sin(t)*b.rad*.8;y=b.alt+Math.sin(seconds*.4+s)*1.2;b.g.rotation.z=-b.dir*.28+bank*.2;b.g.rotation.x=0;
   // flap in bursts, then glide (crows glide more)
   const glide=Math.sin(seconds*(b.species==='crow'?.6:1.1)+s)>(b.species==='crow'?-.1:.35);flap=glide?Math.sin(seconds*2+s)*.12:Math.sin(seconds*(b.species==='crow'?8:13)+s)}
  const dx=x-p.x,dz=z-p.z;if(Math.hypot(dx,dz)>.004)b.g.rotation.y=Math.atan2(dx,dz);p.set(x,y,z);
  for(let k=0;k<2;k++)if(b.wings[k])b.wings[k].rotation.z=(k?1:-1)*flap*.75}
 let mode=world.weather.mode,raining=mode==='rain'||(mode==='auto'&&Math.floor(seconds/75)%4===2);world.weather.wet+=(Number(raining)-world.weather.wet)*Math.min(1,dt*.65);for(let road of world.roadSurfaces){road.roughness=.77-world.weather.wet*.45;road.metalness=world.weather.wet*.17}let rain=world.rain;rain.visible=world.weather.wet>.1&&!world.indoor;rain.material.opacity=world.weather.wet*.38;if(rain.visible){rain.position.set(player.x,.18,player.z);let p=rain.geometry.attributes.position;for(let i=0;i<p.count;i+=2){let y=p.getY(i)-dt*11;if(y<0)y+=15;p.setY(i,y);p.setY(i+1,y+.48)}p.needsUpdate=true}
}
// Monsoon gear: when it rains, people on the street open umbrellas or wear raincoats (and the player opens one too).
const GEAR_COLS=[0x1f2733,0x6b1f2a,0x24476b,0x2d5a3c,0x5a3e6b,0xb8862b];const COAT_COLS=[0xd9b23a,0x2c4f7c,0x9b2f2f,0x3f6b4a];
let gearGeo=null;
function umbrellaGeo(){if(gearGeo)return gearGeo;const parts=[];const can=new THREE.ConeGeometry(.62,.27,18,1,true);can.translate(0,.135,0);parts.push([can,0]);const tip=new THREE.CylinderGeometry(.012,.012,.12,5);tip.translate(0,.32,0);parts.push([tip,1]);const shaft=new THREE.CylinderGeometry(.012,.012,1.02,5);shaft.translate(0,-.48,0);parts.push([shaft,1]);const handle=new THREE.TorusGeometry(.045,.012,5,8,Math.PI);handle.rotateZ(Math.PI);handle.translate(.045,-.99,0);parts.push([handle,1]);
 const coat=new THREE.CylinderGeometry(.23,.36,.92,16,1,true);coat.translate(0,.02,0);const hood=new THREE.SphereGeometry(.152,14,8,0,Math.PI*2,0,Math.PI*.62);hood.scale(1,1.08,1.12);hood.translate(0,.5,-.025);
 const mk=list=>{const gs=list.map(([g,k])=>{g=g.toNonIndexed();const n=g.attributes.position.count,c=new Float32Array(n);c.fill(k);g.setAttribute('shade',new THREE.BufferAttribute(c,1));g.deleteAttribute('uv');return g});return mergeGeometries(gs)};
 gearGeo={umb:mk(parts),coat:mk([[coat,0],[hood,0]])};return gearGeo}
const gearMat=new Map();function gearMaterial(col,dark=0x222222){const k=col+':'+dark;if(!gearMat.has(k)){const m=new THREE.MeshStandardMaterial({color:0xffffff,roughness:.55,side:THREE.DoubleSide});const a=new THREE.Color(col),b=new THREE.Color(dark);m.onBeforeCompile=sh=>{sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nattribute float shade;varying float vShade;').replace('#include <begin_vertex>','#include <begin_vertex>\nvShade=shade;');sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying float vShade;uniform vec3 gA;uniform vec3 gB;').replace('vec4 diffuseColor = vec4( diffuse, opacity );','vec4 diffuseColor = vec4( mix(gA,gB,vShade), opacity );');sh.uniforms.gA={value:a};sh.uniforms.gB={value:b}};m.customProgramCacheKey=()=>'mumbai-gear';gearMat.set(k,m)}return gearMat.get(k)}
function gearFor(person,i,isPlayer){if(person.gear!==undefined)return person.gear;const G=umbrellaGeo();const style=isPlayer?'umb':(i%5===4?'none':i%3===0?'coat':'umb');let mesh=null;
 if(style==='umb'){mesh=new THREE.Mesh(G.umb,gearMaterial(GEAR_COLS[i%GEAR_COLS.length]));mesh.position.set(-.22,2.12,.32)}
 else if(style==='coat'){mesh=new THREE.Mesh(G.coat,gearMaterial(COAT_COLS[i%COAT_COLS.length]));mesh.position.set(0,1.08,0);mesh.scale.set(1.05,1,.82)}
 if(mesh){mesh.userData.noCollider=true;mesh.castShadow=false;mesh.visible=false;person.g.add(mesh)}person.gear=mesh?{mesh,style}:null;return person.gear}
export function rainGear(world,player,driving){const wet=world.weather?.wet||0,on=wet>.35&&!world.indoor;const list=[...world.npcs.map((n,i)=>[n,i,false]),[world.player,7,true]];
 for(const [n,i,isP] of list){if(!n.g)continue;if(!on&&!n.gear)continue;if(!isP&&(n.indoor||!n.g.visible)){if(n.gear)n.gear.mesh.visible=false;continue}const g=gearFor(n,i,isP);if(!g)continue;const show=on&&!(isP&&driving)&&!(n.seated);g.mesh.visible=show;
  if(show&&g.style==='umb'&&n.arms?.[0]){const a=n.arms[0];a.shoulder.rotation.x=-.42;a.shoulder.rotation.z=.08;if(a.elbow)a.elbow.rotation.x=-1.55;
   // keep the shaft in the hand: follow the hand bone (one frame behind is invisible)
   if(n.handBone===undefined)n.handBone=n.g.getObjectByName('hand_r')||null;if(n.handBone){n.handBone.getWorldPosition(_hv);n.g.worldToLocal(_hv);g.mesh.position.set(_hv.x+.05,_hv.y+.86,_hv.z+.01)}}}}
const _hv=new THREE.Vector3();

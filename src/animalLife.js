import * as THREE from 'three';
import {mergeGroup} from './batch.js';
import {standClear,pedestrianVehicleClear} from './collision.js';
import {walkable} from './living.js';
import {sidewalkAt} from './world.js';
import {PET_SPECIES,petStatus} from './animalState.js';
export const PET_HUB=Object.freeze({id:'petCarePark',x:21,z:-38,label:'Community Pet Care',sub:'Meet dogs & cats · adopt · care',kind:'petCare',district:'Andheri'});
const sphere=new THREE.SphereGeometry(1,12,8),cone=new THREE.ConeGeometry(1,1,5),cylinder=new THREE.CylinderGeometry(1,1,1,8);
const mat=col=>new THREE.MeshStandardMaterial({color:col,roughness:.87});
const black=mat(0x29251f),white=mat(0xf0e2cc),pink=mat(0xcb8e91),collarMat=mat(0x2c8c8c);
function part(parent,geo,m,x,y,z,sx,sy,sz,rx=0,rz=0){
 const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);o.scale.set(sx,sy,sz);o.rotation.set(rx,0,rz);o.castShadow=false;o.receiveShadow=true;o.userData.noCollider=true;parent.add(o);return o;
}
function animal(species,coat,pet=false){
 const dog=species==='dog',g=new THREE.Group();g.name=species+'-animal';g.userData.noCollider=true;
 const fur=mat(coat),dark=mat(new THREE.Color(coat).multiplyScalar(.65)),head=new THREE.Group(),body=new THREE.Group();
 g.add(body,head);const scale=dog?1:.77;g.scale.setScalar(scale);head.position.set(0,.57,.39);
 part(body,sphere,fur,0,.42,0,.20,.19,.43);part(body,sphere,white,0,.32,.17,.145,.125,.24);part(body,sphere,dark,0,.45,-.30,.18,.17,.18);
 part(head,sphere,fur,0,0,0,.16,.16,.17);
 part(head,sphere,dog?white:fur,0,-.052,.129,dog?.12:.10,.078,dog?.14:.085);
 part(head,sphere,black,0,-.027,dog?.242:.188,.045,.037,.033);
 for(const side of [-1,1]){
  part(head,sphere,black,side*.10,.041,.127,.028,.029,.023);
  part(head,sphere,white,side*.106,.05,.144,.009,.009,.007);
  if(dog){part(head,sphere,dark,side*.145,-.023,-.035,.062,.164,.079,.2,side*.23)}
  else {part(head,cone,dark,side*.104,.183,-.026,.079,.20,.08,0,-side*.24);part(head,cone,pink,side*.104,.173,.023,.043,.12,.037,0,-side*.24)}
 }
 if(pet)part(body,cylinder,collarMat,0,.5,.28,.15,.075,.16,Math.PI/2);
 mergeGroup(head);mergeGroup(body);
 const legs=[];for(const x of [-.136,.136])for(const z of [-.27,.25]){
  const leg=new THREE.Group();leg.position.set(x,.39,z);g.add(leg);
  part(leg,cylinder,dark,0,-.133,0,.043,.265,.047);
  part(leg,sphere,black,0,-.294,.035,.058,.052,.074);legs.push({group:leg,phase:(x*z)>0?Math.PI:0});
 }
 const tail=new THREE.Group();g.add(tail);tail.position.set(0,.45,-.36);tail.rotation.x=dog?.94:.65;
 part(tail,cylinder,fur,0,.125,-.07,.042,.31,.043,-.35);part(tail,sphere,dark,0,.285,-.126,.045,.045,.062);
 return {g,body,head,tail,legs,phase:0,speed:0,species};
}
const sq=(a,b)=>(a.x-b.x)**2+(a.z-b.z)**2;
const fixAngle=(a,b,k)=>a+Math.atan2(Math.sin(b-a),Math.cos(b-a))*Math.min(1,k);
const safe=(world,x,z,oldX=x,oldZ=z)=>standClear(world,walkable,x,z,.26,false)&&pedestrianVehicleClear(world,x,z,oldX,oldZ);
function stepTo(world,o,x,z,speed,dt,stop=.16){
 const p=o.g.position,dx=x-p.x,dz=z-p.z,d=Math.hypot(dx,dz);if(d<=stop)return 0;
 const travel=Math.min(d-stop,speed*dt);
 // Try the direct path, then safe axis-aligned sidesteps. Never cross blocked geometry.
 for(const [nx,nz] of [[p.x+dx/d*travel,p.z+dz/d*travel],[p.x+dx/d*travel,p.z],[p.x,p.z+dz/d*travel]]){
  if(Math.hypot(nx-p.x,nz-p.z)<.003||!safe(world,nx,nz,p.x,p.z))continue;
  const moved=Math.hypot(nx-p.x,nz-p.z);
  o.g.rotation.y=fixAngle(o.g.rotation.y,Math.atan2(nx-p.x,nz-p.z),dt*9);
  p.x=nx;p.z=nz;return moved/Math.max(dt,.001);
 }
 return 0;
}
function groundY(p){if(p.x<-102.5&&p.z>=-64.5&&p.z<=-30.5)return p.x>-109.5?.15:.115;return p.x>12.5&&p.x<23.5&&p.z>-51&&p.z<-27?.31:sidewalkAt(p.x,p.z)?.24:.065}
function animate(o,speed,dt,time){
 o.phase+=dt*(speed>0.05?speed*8:2);
 for(const l of o.legs)l.group.rotation.x=Math.sin(o.phase+l.phase)*Math.min(.58,speed*.43);
 o.body.position.y=Math.sin(o.phase*2)*Math.min(.035,speed*.016);
 o.head.rotation.z=Math.sin(time*.65+o.phase*.13)*.045;
 o.tail.rotation.z=Math.sin(time*(speed>.1?7:3)+o.phase)*.30;
 const p=o.g.position;p.y=groundY(p);
}
function markRescue(city){
 const g=new THREE.Group();g.position.set(PET_HUB.x,groundY(PET_HUB),PET_HUB.z);g.userData.noCollider=true;city.add(g);
 const ring=new THREE.Mesh(new THREE.RingGeometry(.55,.68,28),new THREE.MeshBasicMaterial({color:0x96ebd3,transparent:true,opacity:.82,side:THREE.DoubleSide}));ring.rotation.x=-Math.PI/2;ring.position.y=.025;g.add(ring);
 const steel=mat(0x9da8aa),water=mat(0x6ca2b7),food=mat(0x7d5638);
 for(const [x,m] of [[-.65,water],[.65,food]]){part(g,cylinder,steel,x,.07,.55,.21,.13,.21);part(g,cylinder,m,x,.143,.55,.174,.013,.174)}
}
export function installAnimalLife(world,spots){
 if(!spots.some(x=>x.id===PET_HUB.id))spots.push({...PET_HUB});
 markRescue(world.city);
 const specs=[['street-dog','dog',0x9c7249,[[17,-37.5],[18.2,-40],[20,-39.5],[17.5,-36.8]]],['street-cat','cat',0x8c8177,[[21.2,-42],[20.4,-44],[19.5,-41],[21.2,-40.5]]],['park-dog','dog',0xc0a37a,[[15.4,-45],[16.6,-43],[18.1,-45],[17.1,-47]]]];
 const strays=specs.map(([id,species,col,path])=>{
  const a=animal(species,col);Object.assign(a,{id,path,index:0,stuck:0,label:species==='dog'?'Community dog':'Community cat',isPet:false});world.city.add(a.g);
  // Pick a clear starting position from the patrol.
  const p=path.find(([x,z])=>safe(world,x,z))||path[0];a.g.position.set(p[0],0,p[1]);a.g.position.y=groundY(a.g.position);a.g.visible=false;return a;
 });
 const companions=Object.entries(PET_SPECIES).map(([species,v])=>{const a=animal(species,v.coat,true);Object.assign(a,{id:'companion-'+species,label:v.name+' · '+v.label,isPet:true,followWas:false});a.g.visible=false;world.city.add(a.g);return a});
 world.animals={strays,companions,active:null};return world.animals;
}
function clearNear(world,p,heading){
 for(const d of [1.55,2.05,2.65,3.25])for(const off of [Math.PI,Math.PI*.75,Math.PI*1.25,Math.PI*.50,Math.PI*1.50,0]){
  const a=heading+off,x=p.x+Math.sin(a)*d,z=p.z+Math.cos(a)*d;
  if(safe(world,x,z))return {x,z};
 }
 return null;
}
export function stepAnimalLife(world,state,dt,time,{blocked=false,phone=false}={}){
 const a=world.animals;if(!a)return;
 const p=world.player.g.position,outside=!world.indoor;const radius=phone?28:42;
 for(const o of a.strays){
  const show=outside&&sq(p,o.g.position)<radius*radius;
  o.g.visible=show;if(!show)continue;
  const target=o.path[o.index];const speed=stepTo(world,o,target[0],target[1],o.species==='dog'?.64:.48,dt);
  o.stuck=speed>.02?0:o.stuck+dt;
  if(Math.hypot(o.g.position.x-target[0],o.g.position.z-target[1])<.24||o.stuck>1.3){o.index=(o.index+1)%o.path.length;o.stuck=0}
  animate(o,speed,dt,time);
 }
 const saved=petStatus(state);
 a.active=a.companions.find(o=>o.species===saved?.species)||null;
 for(const o of a.companions){
  if(o!==a.active||!outside||blocked){o.g.visible=false;o.followWas=false;continue}
  const target=saved.following?p:PET_HUB,d2=sq(target,o.g.position);
  const show=saved.following||sq(p,PET_HUB)<radius*radius;
  if(!show){o.g.visible=false;o.followWas=false;continue}
  if(!o.followWas||d2>14*14){
   const at=clearNear(world,target,world.player.g.rotation.y);if(!at){o.g.visible=false;o.followWas=false;continue}
   o.g.position.set(at.x,0,at.z);o.g.position.y=groundY(o.g.position);
  }
  o.followWas=true;o.g.visible=true;
  const speed=saved.following?stepTo(world,o,target.x,target.z,2.75,dt,1.65):stepTo(world,o,PET_HUB.x+.6,PET_HUB.z-.7,.65,dt,.25);
  animate(o,speed,dt,time);
 }
}
export function nearbyAnimal(world,distance=2.05){
 const a=world.animals;if(!a||world.indoor)return null;const p=world.player.g.position;
 let d2=distance*distance,near=null;for(const o of [a.active,...a.strays]){if(!o?.g.visible)continue;const n=sq(p,o.g.position);if(n<d2){d2=n;near=o}}
 return near;
}
export function nearCompanion(world){const p=world.animals?.active;return !!p?.g.visible&&!world.indoor&&sq(world.player.g.position,p.g.position)<=2.1**2}

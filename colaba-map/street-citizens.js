import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {clone} from 'three/addons/utils/SkeletonUtils.js';
import {distanceToSegment} from './free-walk.js';
const FOOT=new Set(['footway','pedestrian','path']);
const distance=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
const interp=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
// Use only verified geometric surface footpaths. Unmapped sidewalks and underground links are not invented.
export function pedestrianRoutes(geo,network){
 const motor=geo.roads.filter(r=>!FOOT.has(r.class)&&r.class!=='steps').flatMap(r=>r.segments.map(([a,b])=>({a,b,w:r.width/2+.55})));
 const safe=p=>network.canWalk(p)&&!motor.some(s=>p[0]>=Math.min(s.a[0],s.b[0])-s.w&&p[0]<=Math.max(s.a[0],s.b[0])+s.w&&p[1]>=Math.min(s.a[1],s.b[1])-s.w&&p[1]<=Math.max(s.a[1],s.b[1])+s.w&&distanceToSegment(p,s.a,s.b).distance<s.w);
 const out=[];for(const r of geo.roads){if(!FOOT.has(r.class)||/subway|underbridge|tunnel|overbridge|footbridge/i.test(r.name||''))continue;
  for(const [a,b] of r.segments){const len=distance(a,b),n=Math.ceil(len/.45);if(len<4||!n)continue;let first=null,last=null;
   const flush=()=>{if(first&&last&&distance(first,last)>=4){const count=Math.ceil(distance(first,last)/18);for(let i=0;i<count;i++){const p=interp(first,last,i/count),q=interp(first,last,(i+1)/count);if(distance(p,q)>=4)out.push({a:p,b:q,length:distance(p,q),name:r.name||'Mapped footpath',osm:r.osm_id})}}first=last=null};
   for(let i=0;i<=n;i++){const p=interp(a,b,i/n);if(safe(p)){if(!first)first=p;last=p}else flush()}flush();
  }
 }return out;
}
export function createStreetCitizens(scene,geo,network,mobile){
 const routes=pedestrianRoutes(geo,network),people=[],loader=new GLTFLoader(),limit=mobile?5:9;let ready=false,lastSelect=0,distanceWalked=0,simTime=0;
 const sources=['commuter_low','shopkeeper','cafeowner'];
 Promise.all(sources.map(s=>loader.loadAsync('../assets/people-v9/'+s+'.glb').catch(()=>null))).then(models=>{
  const valid=models.filter(g=>g?.animations.some(a=>a.name==='Walk')&&g.animations.some(a=>a.name==='Idle'));if(!valid.length)return;
  for(let i=0;i<limit;i++){const model=valid[i%valid.length],g=clone(model.scene),root=new THREE.Group();root.add(g);scene.add(root);root.visible=false;
   const scale=1.78/(new THREE.Box3().setFromObject(g).getSize(new THREE.Vector3()).y||1.82);g.scale.setScalar(scale*(.95+(i%4)*.025));let bones=0;g.traverse(o=>{if(o.isSkinnedMesh){o.frustumCulled=false;o.castShadow=!mobile;o.receiveShadow=true;bones=Math.max(bones,o.skeleton.bones.length)}});
   const mixer=new THREE.AnimationMixer(g),idle=mixer.clipAction(model.animations.find(a=>a.name==='Idle')),walk=mixer.clipAction(model.animations.find(a=>a.name==='Walk'));idle.play();people.push({root,mixer,idle,walk,active:'idle',route:null,t:0,dir:1,wait:0,speed:.95+(i%4)*.12,bones});
  }ready=true;
 });
 function point(p){return interp(p.route.a,p.route.b,p.t)}
 function setAnim(p,moving,dt){const state=moving?'walk':'idle';if(p.active!==state){p[p.active].fadeOut(.18);p[state].reset().fadeIn(.18).play();p.active=state}p.mixer.update(dt)}
 function update(dt,position,street,driving){if(!ready)return;const center=[position.x,position.z];simTime+=dt;
  if(!street){for(const p of people)p.root.visible=false;return}
  if(simTime>=lastSelect){lastSelect=simTime+.55;const taken=new Set();for(const p of people){if(p.route&&distance(point(p),center)<106){taken.add(p.route);continue}p.route=null;p.root.visible=false}
   const nearby=routes.filter(r=>!taken.has(r)&&distance(interp(r.a,r.b,.5),center)<92).sort((a,b)=>distance(interp(a.a,a.b,.5),center)-distance(interp(b.a,b.b,.5),center));
   for(const p of people){if(p.route)continue;let r=null;while(nearby.length){const c=nearby.shift(),pos=interp(c.a,c.b,.5);if(distance(pos,center)>3&&people.every(other=>!other.route||distance(point(other),pos)>2.5)){r=c;break}}if(!r)continue;p.route=r;p.t=.5;p.dir=people.indexOf(p)%2?1:-1;p.wait=0;}}
  const clearance=driving?5:1.5;
  for(const p of people){if(!p.route)continue;const pos=point(p);p.root.visible=distance(pos,center)<105;const proposed=interp(p.route.a,p.route.b,Math.max(0,Math.min(1,p.t+p.dir*p.speed*dt/p.route.length)));const crowded=people.some(other=>other!==p&&other.route&&distance(point(other),proposed)<1.1);let move=false;
   if(p.wait>0){p.wait=Math.max(0,p.wait-dt)}else if(!crowded&&distance(proposed,center)>clearance){const old=p.t;p.t=Math.max(0,Math.min(1,p.t+p.dir*p.speed*dt/p.route.length));distanceWalked+=Math.abs(p.t-old)*p.route.length;move=Math.abs(p.t-old)>1e-6;if(p.t===0||p.t===1){p.dir*=-1;p.wait=1.2+(people.indexOf(p)%3)*.6}}
   const now=point(p);p.root.position.set(now[0],.14,now[1]);const yaw=Math.atan2((p.route.b[0]-p.route.a[0])*p.dir,(p.route.b[1]-p.route.a[1])*p.dir);p.root.rotation.y=THREE.MathUtils.lerp(p.root.rotation.y,p.root.rotation.y+Math.atan2(Math.sin(yaw-p.root.rotation.y),Math.cos(yaw-p.root.rotation.y)),Math.min(1,dt*7));setAnim(p,move,dt);
  }
 }
 return {update,report:()=>({ready,routes:routes.length,assigned:people.filter(p=>p.route).length,visible:people.filter(p=>p.root.visible).length,bones:people.reduce((n,p)=>Math.max(n,p.bones),0),distanceWalked,walkers:people.filter(p=>p.root.visible&&p.route).map(p=>({pos:point(p),onPath:network.canWalk(point(p)),moving:p.active==='walk',osm:p.route.osm})),limit})};
}

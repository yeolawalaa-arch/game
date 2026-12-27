import * as THREE from 'three';
// Spatial hash for actual visible mesh bounds. World AABBs retained before GPU instancing,
// so the camera tests individual geometry, not an entire InstancedMesh's aggregate bounds.
const GRID=5,EPS=1e-5;
const cell=(v)=>Math.floor(v/GRID);
const key=(x,z)=>x+','+z;
function fromObject(o){if(!o.geometry)return null;if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();if(!o.geometry.boundingBox)return null;const b=o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld);return [b.min.x,b.min.y,b.min.z,b.max.x,b.max.y,b.max.z]}
function validBox(b){return b&&b.every(Number.isFinite)&&b[4]>.31&&b[4]-b[1]>.025&&b[3]-b[0]>.012&&b[5]-b[2]>.012}
export class Grid{
 constructor(){this.boxes=[];this.cells=new Map()}
 add(b){if(!validBox(b))return;const id=this.boxes.length;this.boxes.push(b);for(let x=cell(b[0]);x<=cell(b[3]);x++)for(let z=cell(b[2]);z<=cell(b[5]);z++){let k=key(x,z),a=this.cells.get(k);if(!a)this.cells.set(k,a=[]);a.push(id)}}
 query(x0,z0,x1,z1){const set=new Set();for(let x=cell(x0);x<=cell(x1);x++)for(let z=cell(z0);z<=cell(z1);z++)for(let i of this.cells.get(key(x,z))||[])set.add(i);return [...set].map(i=>this.boxes[i])}
}
export function prepareCollision(world){
 const dynamic=new Set([world.player.g,world.rail.g,world.metro?.g,...world.npcs.map(n=>n.g),...world.traffic.map(t=>t.g),...(world.parked||[]).map(t=>t.g),...world.vehicles.map(t=>t.g),...world.birds.map(n=>n.g)]);
 function collect(root){const grid=new Grid(),seenTrunks=new Set();root.updateWorldMatrix(true,true);
  function visit(o){if(dynamic.has(o)||o.userData.noCollider)return;
   if(o.isMesh&&!o.material?.isMeshBasicMaterial&&!o.material?.transparent&&o.geometry){
    // Trees and street lamps: only the trunk/post is solid. Their canopy or arm bounds used to make
    // 2-3 m invisible walls along the pavements, which is why the player got stuck there.
    let a=o,slim=null;for(let k=0;k<5&&a;k++,a=a.parent){if(/RainTree|OrganicTree|StreetLamp|CastLamp/.test(a.name||'')){slim=a;if(/RainTree|StreetLamp/.test(a.name))break}}
    if(slim){const wp=new THREE.Vector3();slim.getWorldPosition(wp);const r=/Lamp/.test(slim.name)?.16:.24;const k2=wp.x.toFixed(2)+','+wp.z.toFixed(2);if(!seenTrunks.has(k2)){seenTrunks.add(k2);grid.add([wp.x-r,0,wp.z-r,wp.x+r,2.4,wp.z+r])}}
    else{let b=fromObject(o);if(validBox(b))grid.add(b)}
   }
   for(const c of o.children)visit(c)
  }visit(root);return grid
 }
 world.collision={exterior:collect(world.city),rooms:new Map(world.stores.map(s=>[s.id,collect(s.room.group)]))};
 return world.collision;
}
export function activeGrid(world,room=world.indoor?.id||null){return room?world.collision.rooms.get(room):world.collision.exterior}
const inside=(p,b,r=0)=>p.x>b[0]-r+EPS&&p.x<b[3]+r-EPS&&p.y>b[1]-r+EPS&&p.y<b[4]+r-EPS&&p.z>b[2]-r+EPS&&p.z<b[5]+r-EPS;
export function segmentHit(a,b,box,r=.20){
 let lo=0,hi=1;
 const A=[a.x,a.y,a.z],B=[b.x,b.y,b.z];
 for(let i=0;i<3;i++){const m=box[i]-r,M=box[i+3]+r,d=B[i]-A[i];if(Math.abs(d)<EPS){if(A[i]<m||A[i]>M)return null;continue}let t0=(m-A[i])/d,t1=(M-A[i])/d;if(t0>t1)[t0,t1]=[t1,t0];lo=Math.max(lo,t0);hi=Math.min(hi,t1);if(lo>hi)return null}
 return lo>=0&&lo<=1?lo:null;
}
function dimensions(car){const p=car.g.userData.bounds||[car.len>=6?1.08:car.len<3?.69:.96,(car.len||3.85)*.5];return [p[0]*car.g.scale.x,p[1]*car.g.scale.z]}
function foot(car,x=car.g.position.x,z=car.g.position.z,yaw=car.g.rotation.y){const [w,l]=dimensions(car),c=Math.cos(yaw),s=Math.sin(yaw);return {x,z,w,l,ax:[c,-s],az:[s,c]}}
function intersectDepth(a,b){let min=Infinity;for(const ax of [a.ax,a.az,b.ax,b.az]){const dot=(u,v)=>u[0]*v[0]+u[1]*v[1],dist=Math.abs((b.x-a.x)*ax[0]+(b.z-a.z)*ax[1]);const r=a.w*Math.abs(dot(ax,a.ax))+a.l*Math.abs(dot(ax,a.az))+b.w*Math.abs(dot(ax,b.ax))+b.l*Math.abs(dot(ax,b.az));if(dist>=r)return 0;min=Math.min(min,r-dist)}return min}
export function vehicleOverlap(a,b){return intersectDepth(foot(a),foot(b))}
// Test traffic footprint against static exterior geometry at vehicle height.
export function vehicleStaticOverlap(world,car){const grid=world.collision?.exterior;if(!grid)return 0;
 const a=foot(car),r=Math.hypot(a.w,a.l)+.05;let deepest=0;
 for(const o of grid.query(a.x-r,a.z-r,a.x+r,a.z+r)){
  if(o[1]>=Math.min(car.len>=6?3.15:1.85,5)||o[4]<=.30)continue;
  const b={x:(o[0]+o[3])*.5,z:(o[2]+o[5])*.5,w:(o[3]-o[0])*.5,l:(o[5]-o[2])*.5,ax:[1,0],az:[0,1]};deepest=Math.max(deepest,intersectDepth(a,b));
 }return deepest;
}
// Outdoor pedestrians use the same physical boxes as traffic, even when the player is in an interior.
export function pedestrianStaticClear(world,x,z,r=.24){const grid=world.collision?.exterior;if(!grid)return true;
 return !grid.query(x-r,z-r,x+r,z+r).some(b=>b[1]<1.25&&b[4]>.40&&x>b[0]-r&&x<b[3]+r&&z>b[2]-r&&z<b[5]+r);
}
export function pedestrianVehicleClear(world,x,z,oldX=x,oldZ=z){const out={x,z,w:.24,l:.24,ax:[1,0],az:[0,1]},old={...out,x:oldX,z:oldZ};
 for(const q of [...world.traffic,...world.vehicles,...(world.parked||[])]){if(q.active===false||Math.hypot(q.g.position.x-x,q.g.position.z-z)>8)continue;
  const b=foot(q),depth=intersectDepth(out,b);if(depth>.002&&depth>=intersectDepth(old,b)-.001)return false;
  if(q.vel>.25){const d=Math.min(q.vel*.65,2.6),ahead={...b,x:b.x+b.az[0]*d,z:b.z+b.az[1]*d};if(intersectDepth(out,ahead)>.002&&intersectDepth(old,ahead)<.002)return false}
 }return true;
}
function carBox(car){const p=car.g.position,s=car.g.scale,yaw=car.g.rotation.y,[w,l]=dimensions(car);let dx=Math.abs(Math.cos(yaw))*w+Math.abs(Math.sin(yaw))*l,dz=Math.abs(Math.sin(yaw))*w+Math.abs(Math.cos(yaw))*l;return [p.x-dx,p.y,p.z-dz,p.x+dx,p.y+(car.len>=6?2.95:1.8)*s.y,p.z+dz]}
function nearbyDynamics(world,exclude=null){if(world.indoor)return [];return [...world.traffic,...world.vehicles,...(world.parked||[])].filter(v=>v!==exclude).map(carBox)}
const querySegment=(grid,a,b,r)=>grid.query(Math.min(a.x,b.x)-r,Math.min(a.z,b.z)-r,Math.max(a.x,b.x)+r,Math.max(a.z,b.z)+r);
export function solveBoom(grid,anchor,desired,extra=[],radius=.24){
 const delta=desired.clone().sub(anchor),len=delta.length();if(len<EPS)return {position:anchor.clone(),distance:0,blocked:false};let frac=1;
 for(let b of [...querySegment(grid,anchor,desired,radius),...extra]){let hit=segmentHit(anchor,desired,b,radius);if(hit!==null)frac=Math.min(frac,hit)}
 // Leave a buffer before the near-plane; do not smooth a position through the wall.
 const d=Math.max(0,Math.min(len,frac*len-(frac<1?.045:0)));
 return {position:anchor.clone().addScaledVector(delta,d/len),distance:d,blocked:frac<1}
}
export function checkCamera(grid,p,r=.20,extra=[]){return ![...grid.query(p.x-r,p.z-r,p.x+r,p.z+r),...extra].some(b=>inside(p,b,r))}
export function standClear(world,baseWalkable,x,z,r=.30,extra=true){
 if(!baseWalkable(world,x,z))return false;const grid=activeGrid(world);if(!grid)return true;
 let p={x,y:0,z};const boxes=[...grid.query(x-r,z-r,x+r,z+r),...(extra?nearbyDynamics(world):[])];
 return !boxes.some(b=>b[1]<1.25&&b[4]>.40&&x>b[0]-r&&x<b[3]+r&&z>b[2]-r&&z<b[5]+r)
}
// How deeply a standing body at (x,z) overlaps blocking boxes. Used so a player who is already
// touching something (a parked car pulled in, a door frame) can always move OUT, instead of freezing.
export function overlapDepth(world,x,z,r=.30,extra=true,others=[]){
 const grid=activeGrid(world);let depth=0;
 const boxes=[...(grid?grid.query(x-r,z-r,x+r,z+r):[]),...(extra?nearbyDynamics(world):[])];
 for(const b of boxes){if(!(b[1]<1.25&&b[4]>.40))continue;const ox=Math.min(x-(b[0]-r),(b[3]+r)-x),oz=Math.min(z-(b[2]-r),(b[5]+r)-z);if(ox>0&&oz>0)depth+=Math.min(ox,oz)}
 for(const o of others){const d=Math.hypot(x-o.x,z-o.z),m=r+(o.r||.28);if(d<m)depth+=m-d}
 return depth
}
export function safeSpawn(world,baseWalkable,x,z){const grid=activeGrid(world),clear=(x,z)=>standClear(world,baseWalkable,x,z,.36,false)&&checkCamera(grid,new THREE.Vector3(x,world.indoor?1.58:1.82,z),.245);if(clear(x,z))return {x,z};for(let r=.20;r<=7;r+=.20){let n=Math.max(12,Math.ceil(2*Math.PI*r/.27));for(let i=0;i<n;i++){let t=i*2*Math.PI/n,xx=x+cos(t)*r,zz=z+sin(t)*r;if(clear(xx,zz))return {x:xx,z:zz}}}return null}
const cos=Math.cos,sin=Math.sin;
function drivePointClear(world,car,x,z,baseWalkable){
 if(world.indoor||!baseWalkable(world,x,z))return false;
 const grid=activeGrid(world),yaw=car.heading,trial=foot(car,x,z,yaw),old=foot(car),{w,l,ax,az}=trial,range=Math.hypot(w,l)+.25;
 for(let a of [-w,0,w])for(let b of [-l,0,l])if(!baseWalkable(world,x+ax[0]*a+az[0]*b,z+ax[1]*a+az[1]*b))return false;
 for(const o of grid.query(x-range,z-range,x+range,z+range)){if(o[1]>=1.5||o[4]<=.30)continue;const b={x:(o[0]+o[3])*.5,z:(o[2]+o[5])*.5,w:(o[3]-o[0])*.5,l:(o[5]-o[2])*.5,ax:[1,0],az:[0,1]};const d=intersectDepth(trial,b);if(d>.002&&d>=intersectDepth(old,b)-.0005)return false}
 for(const q of [...world.traffic,...world.vehicles,...(world.parked||[])]){if(q===car)continue;const b=foot(q);if(Math.hypot(q.g.position.x-x,q.g.position.z-z)>range+Math.hypot(b.w,b.l))continue;const d=intersectDepth(trial,b);if(d>.002&&d>=intersectDepth(old,b)-.0005)return false}
 return true;
}
export function driveClear(world,car,x,z,baseWalkable){const p=car.g.position,d=Math.hypot(x-p.x,z-p.z);if(d>2)return drivePointClear(world,car,x,z,baseWalkable);const n=Math.max(1,Math.ceil(d/.16));for(let i=1;i<=n;i++)if(!drivePointClear(world,car,p.x+(x-p.x)*i/n,p.z+(z-p.z)*i/n,baseWalkable))return false;return true;}
export function cameraRig(world,camera,yaw,pitch,view,driving,dt,boom,snap=false){
 const target=world.player.g.position,grid=activeGrid(world),isFirst=view==='first'&&!driving;
 const anchor=new THREE.Vector3(target.x,target.y+(driving?1.85:1.58),target.z);
 const extras=nearbyDynamics(world,driving);
 if(!checkCamera(grid,anchor,.23,extras)){const base=anchor.clone();outer:for(let r of [.23,.42,.65,.9,1.2,1.55])for(let i=0;i<12;i++){let angle=i*Math.PI/6;let alt=base.clone().add(new THREE.Vector3(Math.sin(angle)*r,Math.min(.3,r*.2),Math.cos(angle)*r));if(checkCamera(grid,alt,.25,extras)){anchor.copy(alt);break outer}}}
 const distance=driving?7.0:isFirst?0:world.indoor?3.65:4.7,dy=driving?1.9:world.indoor?.78:1.12+pitch*1.55;
 const desired=new THREE.Vector3(anchor.x-Math.sin(yaw)*distance,anchor.y+(isFirst?0:dy),anchor.z-Math.cos(yaw)*distance);
 let solved=solveBoom(grid,anchor,desired,extras,.23);
 if(!isFirst&&!driving&&solved.distance<1.6){
  // Blocked behind: swing the boom up and around (over-the-shoulder) and keep the best clear one.
  for(const [lift,turn] of [[1.2,0],[2.2,0],[1.4,.55],[1.4,-.55],[2.6,.9],[2.6,-.9],[3.2,0]]){
   const y2=yaw+turn,alt=new THREE.Vector3(anchor.x-Math.sin(y2)*distance*.82,anchor.y+dy+lift,anchor.z-Math.cos(y2)*distance*.82);
   const s2=solveBoom(grid,anchor,alt,extras,.23);if(s2.distance>solved.distance+.25){solved=s2;desired.copy(alt)}
   if(solved.distance>2.4)break;
  }
 }
 // Contract immediately when blocked; ease only boom length along the CURRENT safe ray, never through space.
 const d=snap?solved.distance:Math.min(solved.distance,boom.distance+(solved.distance-boom.distance)*Math.min(1,dt*7));
 const ray=desired.clone().sub(anchor);const dist=ray.length();camera.position.copy(dist>EPS?anchor.clone().addScaledVector(ray,d/dist):anchor);
 let autoFirst=isFirst||d<.42;world.player.g.visible=!autoFirst&&!driving;
 if(autoFirst&&!driving)camera.position.copy(anchor);
 const look=new THREE.Vector3(anchor.x+Math.sin(yaw)*(autoFirst?7:2.9),anchor.y+(autoFirst?-pitch*3.5:-.24-pitch*.42),anchor.z+Math.cos(yaw)*(autoFirst?7:2.9));
 camera.lookAt(look);boom.distance=d;boom.blocked=solved.blocked;boom.clear=checkCamera(grid,camera.position,.19,extras);return boom;
}

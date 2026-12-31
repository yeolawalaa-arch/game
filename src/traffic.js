/* Continuous left-hand traffic on actual paved corridors. This module owns
 * all traffic movement; cars never use the player walkable area as a road. */
import {vehicleOverlap,vehicleStaticOverlap,pedestrianStaticClear,pedestrianVehicleClear} from './collision.js';
import {spinWheels} from './assets.js';
import {curbRoute,initBusSchedule,busScheduleStep,updateBusDoors} from './bus-service.js';
import {autoCurbRoute,autoStopDistances,initAutoSchedule,autoScheduleStep} from './rickshaw-service.js';

// Extents are the paved meshes in world.js, including each junction.
const ROADS=[
 [-102,-7.4,102,7.4],[-7.4,-82,7.4,82],
 [-102,-82,-90,82],[90,-82,102,82],[-102,-82,102,-70],[-102,70,102,82],
 [101,-7.4,201,7.4],[180,-69,192,69],[105,-6,115,52],
 [105,-52,195,-40],[105,40,195,52]
];
const MIDPOINTS=[[-96,0],[96,0],[0,-76],[0,76],[-96,-76],[-96,76],[96,-76],[96,76],[0,0],[110,0],[186,0],[186,46],[110,46]];
const LOOPS=[
 [[-96,0],[96,0],[96,76],[-96,76]],
 [[96,0],[-96,0],[-96,-76],[96,-76]],
 [[0,-76],[0,76],[96,76],[96,-76]],
 [[0,76],[0,-76],[-96,-76],[-96,76]],
 [[110,0],[186,0],[186,46],[110,46]]
];
const unit=(a,b)=>{const dx=b[0]-a[0],dz=b[1]-a[1],n=Math.hypot(dx,dz);return [dx/n,dz/n]};
const lerp=(a,b,t)=>a+(b-a)*t,angle=(a,b)=>Math.atan2(Math.sin(b-a),Math.cos(b-a));
export function makeRoute(nodes,lane=2.65,trim=4.2){
  const n=nodes.length,points=[];
  const corners=nodes.map((p,i)=>{
    const f=unit(nodes[(i+n-1)%n],p),g=unit(p,nodes[(i+1)%n]);
    const c=[p[0]+(f[1]+g[1])*lane,p[1]-(f[0]+g[0])*lane];
    return {c,f,g,a:[c[0]-f[0]*trim,c[1]-f[1]*trim],b:[c[0]+g[0]*trim,c[1]+g[1]*trim]};
  });
  for(let i=0;i<n;i++){
    const {a,b,c}=corners[i],next=corners[(i+1)%n].a;
    for(let k=0;k<=24;k++){const t=k/24,q=1-t;points.push([q*q*a[0]+2*q*t*c[0]+t*t*b[0],q*q*a[1]+2*q*t*c[1]+t*t*b[1]])}
    const steps=Math.ceil(Math.hypot(next[0]-b[0],next[1]-b[1])/1.5);
    for(let k=1;k<steps;k++)points.push([lerp(b[0],next[0],k/steps),lerp(b[1],next[1],k/steps)]);
  }
  let cum=[0];for(let i=0;i<points.length;i++){const a=points[i],b=points[(i+1)%points.length];cum.push(cum[i]+Math.hypot(b[0]-a[0],b[1]-a[1]))}
  return {points,cum,L:cum.at(-1)};
}
export function sampleRoute(r,s){
  s=((s%r.L)+r.L)%r.L;let lo=0,hi=r.points.length-1;
  while(lo<hi){const mid=Math.ceil((lo+hi)/2);if(r.cum[mid]<=s)lo=mid;else hi=mid-1}
  const a=r.points[lo],b=r.points[(lo+1)%r.points.length],f=(s-r.cum[lo])/(r.cum[lo+1]-r.cum[lo]||1);
  return {x:lerp(a[0],b[0],f),z:lerp(a[1],b[1],f),yaw:Math.atan2(b[0]-a[0],b[1]-a[1])};
}
const roadAt=(x,z)=>ROADS.some(([a,b,c,d])=>x>=a-.03&&x<=c+.03&&z>=b-.03&&z<=d+.03);
export function onRoad(t,x=t.g.position.x,z=t.g.position.z,yaw=t.g.rotation.y){
  const bounds=t.g.userData.bounds||[t.len>=6?1.08:t.len<3?.69:.96,(t.len||3.85)*.5],w=bounds[0]*t.g.scale.x,l=bounds[1]*t.g.scale.z;
  const c=Math.cos(yaw),s=Math.sin(yaw);
  for(const a of [-w,0,w])for(const b of [-l,-l*.5,0,l*.5,l])if(!roadAt(x+c*a+s*b,z-s*a+c*b))return false;
  return true;
}
function place(t,pose){t.g.position.set(pose.x,.04,pose.z);t.g.rotation.y=pose.yaw;t.heading=pose.yaw;t.dx=Math.sin(pose.yaw);t.dz=Math.cos(pose.yaw)}
const staticCars=w=>[...(w.vehicles||[]),...(w.parked||[])];
const overlap=(t,others,pad=0)=>others.some(q=>q!==t&&q.g.position.distanceToSquared(t.g.position)<144&&vehicleOverlap(t,q)>pad);
function clearPose(world,t,p,others){
  const old={x:t.g.position.x,z:t.g.position.z,yaw:t.g.rotation.y};place(t,p);
  const ok=onRoad(t)&&vehicleStaticOverlap(world,t)<.002&&!overlap(t,others,.002);place(t,old);return ok;
}
// A bus bay must not be a permanent parking space. V10 put several
// rentals and parked scenery cars at the curb on these same stretches.
// Reserve the new bays once, before first render/traffic spawn, and move
// only conflicting vehicles to the nearest viable existing road-side slot.
// Never move a player's parked vehicle while a session is underway.
export function reserveBusParking(world){
 const fixed=staticCars(world),buses=world.traffic.filter(t=>t.busRoute!==undefined),autos=world.traffic.filter(t=>t.autoRoute!==undefined);
 if((!buses.length&&!autos.length)||!fixed.length)return [];
 const proxy=(pose,len=4.1,bounds=[1.0,len*.5])=>({len,g:{position:{x:pose.x,y:.04,z:pose.z},rotation:{y:pose.yaw},scale:{x:1,y:1,z:1},userData:{bounds}}});
 const poses=(r,len,bounds,inc=.55)=>{const a=[];for(let s=0;s<r.L;s+=inc)a.push(proxy(sampleRoute(r,s),len,bounds));return a};
 const bayPoses=[...buses.flatMap(t=>poses(curbRoute(world.routes[t.busRoute],t.busRoute),t.len,t.g.userData.bounds||[1.08,3.50],.26)),...autos.flatMap(t=>poses(autoCurbRoute(world.routes[t.autoRoute],t.autoRoute),t.len,t.g.userData.bounds||[.69,1.30],.35))];
 const ordinary=world.routes.flatMap(r=>poses(r,4.1,[1.02,2.05],.65));
 const clashes=(q,pp)=>pp.some(t=>Math.hypot(q.g.position.x-t.g.position.x,q.g.position.z-t.g.position.z)<9&&vehicleOverlap(q,t)>.003);
 const candidates=[];
 for(let x=-84;x<=84;x+=4){if(Math.abs(x)<15)continue;for(const side of [-1,1])candidates.push({x,z:side*5.45,yaw:side<0?Math.PI/2:-Math.PI/2})}
 for(let z=-64;z<=64;z+=4.5){if(Math.abs(z)<16)continue;for(const side of [-1,1])candidates.push({x:side*5.48,z,yaw:side>0?0:Math.PI})}
 const moved=[];for(const q of fixed){
   if(!clashes(q,bayPoses))continue;
   const old={x:q.g.position.x,z:q.g.position.z,yaw:q.g.rotation.y,y:q.g.position.y};
   const options=[...candidates].sort((a,b)=>Math.hypot(a.x-old.x,a.z-old.z)-Math.hypot(b.x-old.x,b.z-old.z));
   let selected=null;
   for(const p of options){
     q.g.position.set(p.x,old.y,p.z);q.g.rotation.y=p.yaw;
     if(!onRoad(q)||vehicleStaticOverlap(world,q)>.002||clashes(q,bayPoses)||clashes(q,ordinary)||fixed.some(o=>o!==q&&Math.hypot(o.g.position.x-p.x,o.g.position.z-p.z)<8&&vehicleOverlap(q,o)>.002))continue;
     selected=p;break;
   }
   if(selected){q.heading=selected.yaw;q.busParking=true;moved.push({id:q.id||'parked',from:[old.x,old.z],to:[selected.x,selected.z]})}
   else{q.g.position.set(old.x,old.y,old.z);q.g.rotation.y=old.yaw}
 }
 return moved;
}
export function setupRoutes(world){
  world.routes=LOOPS.map(nodes=>makeRoute(nodes));
  world.busParking=reserveBusParking(world);
  const used=[],fixed=staticCars(world),a=world.traffic;
  // Buses stay on the broad main/ring roads; do not spawn on narrow east connector.
  // Keep every V10 vehicle's route and spawn order; the new reverse bus is assigned last.
  const order=[...a.filter(t=>t.busRoute!==1)].sort((x,y)=>(y.len||0)-(x.len||0)).concat(a.filter(t=>t.busRoute===1));
  for(let i=0;i<order.length;i++){
    const t=order[i];let k=t.busRoute??t.autoRoute??(t.len>=6?0:i%world.routes.length);
    t.route=t.busRoute!==undefined?curbRoute(world.routes[k],k):t.autoRoute!==undefined?autoCurbRoute(world.routes[k],k):world.routes[k];t.routeIndex=k;t.seed=i*1.31;t.vel=0;t.active=false;
    // All cars enter the simulation once, before first render, at safely spaced lanes.
    // If no free slot exists, keep the car out of service; never pop into occupied space.
    const firstAuto=t.autoRoute===undefined?null:autoStopDistances(t.route,t.autoRoute)[0];
    const start=firstAuto?(firstAuto.s-12+t.route.L)%t.route.L:(i*41+9)%t.route.L;
    for(let d=0;d<t.route.L;d+=2.5){
      const s=(start+d)%t.route.L,p=sampleRoute(t.route,s);
      if(MIDPOINTS.some(([x,z])=>Math.hypot(p.x-x,p.z-z)<12))continue;
      if(clearPose(world,t,p,[...fixed,...used])){
        t.s=s;place(t,p);t.active=true;used.push(t);break;
      }
    }
    if(t.active&&t.busRoute!==undefined)initBusSchedule(t);
    if(t.active&&t.autoRoute!==undefined)initAutoSchedule(t);
    t.g.visible=t.active;if(!t.active){t.g.position.set(10000,-50,10000);t.s=0;}
  }
  world.junctions=MIDPOINTS.map(([x,z])=>({x,z,owner:null}));
}
function nearestJunction(world,t){let best=null,dist=Infinity;for(const j of world.junctions){const dx=j.x-t.g.position.x,dz=j.z-t.g.position.z,d=Math.hypot(dx,dz);if(d<dist&&d<22){best=j;dist=d;}}return best&&{j:best,dist}}
function speedLimitForSignal(t,green,j){
  if(!j||j.x!==0||j.z!==0)return Infinity;
  const {x,z}=t.g.position,axis=Math.abs(t.dx)>Math.abs(t.dz)?'x':'z',u=axis==='x'?x:z,to=-(u)*(axis==='x'?t.dx:t.dz),line=8.6+(t.len||3.6)*.5;
  if(to<line-.1||green===axis)return Infinity;
  return Math.sqrt(Math.max(0,2*4.2*(to-line)));
}
// Pedestrians squeezed alongside a stopped bus give the vehicle room before
// resuming their own route. Never waive the vehicle collision or relocate a
// person: every step is physical, validated and directed toward a safer edge.
export function yieldBusSpace(world,n,dt,walkable){
 if(world.indoor||n.indoor||!n.g.visible)return null;
 const p=n.g.position;let y=n.busYield;
 if(y&&(!y.bus.active||Math.hypot(p.x-y.bus.g.position.x,p.z-y.bus.g.position.z)>7.0)){n.busYield=null;y=null;n.targetId=null;}
 if(!y){for(const bus of world.traffic){if(!bus.active||bus.vel>.2)continue;
  const q=bus.g.position,dx=p.x-q.x,dz=p.z-q.z,along=dx*bus.dx+dz*bus.dz,lat=dx*bus.dz-dz*bus.dx;
  const long=bus.busRoute!==undefined,threshold=long?1.60:1.35,target=long?2.12:1.88;
  if(Math.abs(lat)>threshold||along<-(bus.len*.5+.45)||along>bus.len*.5+1)continue;
  const side=Math.abs(lat)>.1?Math.sign(lat):1,rx=bus.dz*side,rz=-bus.dx*side,amount=target-Math.abs(lat);
  y=n.busYield={bus,x:p.x+rx*amount,z:p.z+rz*amount,rx,rz};break;
 }}
 if(!y)return null;
 const dx=y.x-p.x,dz=y.z-p.z,d=Math.hypot(dx,dz);n.activity='Giving vehicle room';
 if(d<.08){if(y.detour){n.busYield=null;n.targetId=null;}return 0;}
 const m=Math.min(dt*1.65,d),ux=dx/d,uz=dz/d;
 for(const [vx,vz] of [[ux,uz],[ux*.8+uz*.6,uz*.8-ux*.6],[ux*.8-uz*.6,uz*.8+ux*.6]]){
  const x=p.x+vx*m,z=p.z+vz*m;
  if(!walkable(world,x,z)||!pedestrianStaticClear(world,x,z)||!pedestrianVehicleClear(world,x,z,p.x,p.z))continue;
  p.x=x;p.z=z;const want=Math.atan2(vx,vz);n.g.rotation.y+=angle(n.g.rotation.y,want)*Math.min(1,dt*7);return m/Math.max(dt,.001);
 }
 // If a second vehicle has boxed in the original lateral refuge, take
 // real longitudinal steps past the end of the neighbouring vehicle.
 // This is particularly important when a long bus and a shorter auto
 // leave adjacent bays. Never relax pedestrian or car footprint checks.
 const b=y.bus.g.position,along=(p.x-b.x)*y.bus.dx+(p.z-b.z)*y.bus.dz,sign=along>=0?1:-1;
 for(const mul of [sign,-sign]){
  const vx=y.bus.dx*mul,vz=y.bus.dz*mul;
  let reach=0;
  for(let i=1;i<=7;i++){const x=p.x+vx*i*.18,z=p.z+vz*i*.18;
   if(!walkable(world,x,z)||!pedestrianStaticClear(world,x,z)||!pedestrianVehicleClear(world,x,z,p.x,p.z))break;reach=i*.18;}
  if(reach<.36)continue;
  y.x=p.x+vx*reach;y.z=p.z+vz*reach;y.detour=true;
  const step=Math.min(dt*1.45,reach);p.x+=vx*step;p.z+=vz*step;const want=Math.atan2(vx,vz);n.g.rotation.y+=angle(n.g.rotation.y,want)*Math.min(1,dt*7);return step/Math.max(dt,.001);
 }
 return 0;
}
export function stepTrafficRoutes(world,dt,seconds,green,player){
  if(!world.routes)setupRoutes(world);
  const active=world.traffic.filter(t=>t.active),fixed=staticCars(world),all=[...active,...fixed];
  // Keep an approaching vehicle's intersection reservation until its rear has cleared.
  for(const j of world.junctions){
    if(j.owner){
      const t=j.owner,p=t.g.position,dx=p.x-j.x,dz=p.z-j.z,dist=Math.hypot(dx,dz);
      if(dist>16&&(dx*t.dx+dz*t.dz)>0||j.x===0&&j.z===0&&dist>10&&speedLimitForSignal(t,green,j)!==Infinity){j.owner=null;j.stale=0;}
      else if(j.x===0&&j.z===0&&dist>8.6&&Math.abs(t.vel)<.015&&Math.abs(dx*t.dx+dz*t.dz)-(t.len||3.6)*.5>4.35){
        // A stationary approach can relinquish the reservation only while
        // its entire nose/rear stays outside the central through-lanes.
        // Collision checks and other vehicles' stop lines remain authoritative.
        j.stale=(j.stale||0)+dt;
        if(j.stale>4.0){t.junctionYieldUntil=seconds+3.0;j.owner=null;j.stale=0;}
      }else j.stale=0;
    }
    if(!j.owner){
      const candidates=active.filter(t=>{const p=t.g.position,dx=j.x-p.x,dz=j.z-p.z,d=Math.hypot(dx,dz);
        if(d>16||d<.01)return false;
        const already=d<9,approach=dx*t.dx+dz*t.dz>0;
        if(!already&&!approach)return false;
        if(j.x===0&&j.z===0&&!already&&speedLimitForSignal(t,green,j)!==Infinity)return false;
        return (!t.hazardUntil||t.hazardUntil<seconds)&&!(t.junctionYieldUntil>seconds);
      }).sort((a,b)=>a.g.position.distanceToSquared({x:j.x,y:.04,z:j.z})-b.g.position.distanceToSquared({x:j.x,y:.04,z:j.z}));
      j.owner=candidates[0]||null;
    }
  }
  for(const t of active){
    const p=t.g.position,fx=t.dx,fz=t.dz,L=t.len||3.6,hit=nearestJunction(world,t);
    const bus=t.autoRoute!==undefined?autoScheduleStep(t,dt):busScheduleStep(t,dt);let limit=Math.min(t.speed,bus.limit),nearJ=hit?.j;
    limit=Math.min(limit,speedLimitForSignal(t,green,nearJ));
    if(nearJ&&nearJ.owner!==t){
      const dx=nearJ.x-p.x,dz=nearJ.z-p.z,approach=dx*fx+dz*fz;
      if(approach>0&&hit.dist>8.3)limit=Math.min(limit,Math.sqrt(Math.max(0,2*4.2*(hit.dist-11.8-L*.5))));
    }
    // Brake before pedestrians, stationary vehicles or slower traffic, including parked cars.
    const objects=world.indoor?[]:[...((world.autoPassenger||world.busPassenger)?[]:[player]),...world.npcs.filter(n=>!n.indoor&&n.g.visible).map(n=>n.g.position)];
    for(const q of objects){const rx=q.x-p.x,rz=q.z-p.z,along=rx*fx+rz*fz,lat=Math.abs(rx*fz-rz*fx);
      if(lat<1.35&&along>-.2&&along<L*.5+8)limit=Math.min(limit,Math.sqrt(Math.max(0,2*4.5*(along-L*.5-.65))));
    }
    for(const q of all){if(q===t)continue;const qp=q.g.position,rx=qp.x-p.x,rz=qp.z-p.z;if(rx*rx+rz*rz>250)continue;
      const along=rx*fx+rz*fz,lat=Math.abs(rx*fz-rz*fx),gap=along-L*.5-(q.len||3.6)*.5;
      if(lat<1.85&&along>0&&gap<9){
        // A long bus easing out of a bay approaches curb parking at an
        // angle. Use the actual planned path for stationary objects instead
        // of treating every adjacent parked bike as if it were in its lane.
        if((t.busRoute!==undefined||t.autoRoute!==undefined)&&fixed.includes(q)){
          const bounds=t.g.userData.bounds||[1.08,L*.5],probe={len:L,g:{position:{x:0,z:0},rotation:{y:0},scale:t.g.scale,userData:{bounds:[bounds[0]+.08,bounds[1]+.15]}}};let hitDistance=Infinity;
          for(let d=0;d<=Math.max(10,along+L*.5);d+=.25){const pose=sampleRoute(t.route,t.s+d);probe.g.position.x=pose.x;probe.g.position.z=pose.z;probe.g.rotation.y=pose.yaw;if(vehicleOverlap(probe,q)>.002){hitDistance=d;break;}}
          if(Number.isFinite(hitDistance))limit=Math.min(limit,Math.sqrt(Math.max(0,2*3.5*(hitDistance-.15))));
        }else limit=Math.min(limit,Math.sqrt(Math.max(0,2*3.5*(gap-.65))));
      }
    }
    if(t.hazardUntil>seconds||t.shareHoldUntil>seconds)limit=0;
    // Slow down naturally for the turn, not by rotating sideways mid-lane.
    const ahead=sampleRoute(t.route,t.s+3.5),curve=Math.abs(angle(t.heading,ahead.yaw));
    if(curve>.1)limit=Math.min(limit,t.len>=6?2.0:2.9);
    const dv=limit-t.vel;t.vel+=Math.sign(dv)*Math.min(Math.abs(dv),dt*(dv<0?6.5:2.1));
    const old=t.s,oldPose={x:p.x,z:p.z,yaw:t.heading};
    let travel=0;
    // Swept increments keep collision safety even when a mobile frame stalls.
    const d=Math.min(t.vel*dt,bus.distance),n=Math.max(1,Math.ceil(d/.11));
    for(let i=0;i<n;i++){
      const advance=d/n,ss=(t.s+advance)%t.route.L,q=sampleRoute(t.route,ss);
      if(!clearPose(world,t,q,all)){
        t.vel=0;break;
      }
      const pedestrians=objects.some(o=>{let dx=o.x-q.x,dz=o.z-q.z;const s=Math.sin(q.yaw),c=Math.cos(q.yaw);let w=t.len>=6?1.1:t.rick?.7:.98;return Math.abs(dx*c-dz*s)<w+.33&&Math.abs(dx*s+dz*c)<L*.5+.33});
      if(pedestrians){t.vel=0;break}
      place(t,q);t.s=ss;travel+=advance;
    }
    if(!Number.isFinite(t.s)){t.s=old;place(t,oldPose);t.vel=0;}
    // Frustum culling handles far vehicles; no 78 m visibility pop.
    t.g.visible=!world.indoor;spinWheels(t.g,travel);updateBusDoors(t,dt);
    if(t.driver)t.driver.head.rotation.y=Math.sin(seconds*.4+t.seed)*.07;
  }
}

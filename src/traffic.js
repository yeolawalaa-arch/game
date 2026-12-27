/* Continuous left-hand traffic on actual paved corridors. This module owns
 * all traffic movement; cars never use the player walkable area as a road. */
import {vehicleOverlap,vehicleStaticOverlap} from './collision.js';
import {spinWheels} from './assets.js';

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
export function setupRoutes(world){
  world.routes=LOOPS.map(nodes=>makeRoute(nodes));
  const used=[],fixed=staticCars(world),a=world.traffic;
  // Buses stay on the broad main/ring roads; do not spawn on narrow east connector.
  const order=[...a].sort((x,y)=>(y.len||0)-(x.len||0));
  for(let i=0;i<order.length;i++){
    const t=order[i];let k=t.len>=6?0:i%world.routes.length;
    t.route=world.routes[k];t.routeIndex=k;t.seed=i*1.31;t.vel=0;t.active=false;
    // All cars enter the simulation once, before first render, at safely spaced lanes.
    // If no free slot exists, keep the car out of service; never pop into occupied space.
    const start=(i*41+9)%t.route.L;
    for(let d=0;d<t.route.L;d+=2.5){
      const s=(start+d)%t.route.L,p=sampleRoute(t.route,s);
      if(MIDPOINTS.some(([x,z])=>Math.hypot(p.x-x,p.z-z)<12))continue;
      if(clearPose(world,t,p,[...fixed,...used])){
        t.s=s;place(t,p);t.active=true;used.push(t);break;
      }
    }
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
export function stepTrafficRoutes(world,dt,seconds,green,player){
  if(!world.routes)setupRoutes(world);
  const active=world.traffic.filter(t=>t.active),fixed=staticCars(world),all=[...active,...fixed];
  // Keep an approaching vehicle's intersection reservation until its rear has cleared.
  for(const j of world.junctions){
    if(j.owner){const t=j.owner,p=t.g.position,dx=p.x-j.x,dz=p.z-j.z;if(Math.hypot(dx,dz)>16&&(dx*t.dx+dz*t.dz)>0||j.x===0&&j.z===0&&Math.hypot(dx,dz)>10&&speedLimitForSignal(t,green,j)!==Infinity)j.owner=null}
    if(!j.owner){
      const candidates=active.filter(t=>{const p=t.g.position,dx=j.x-p.x,dz=j.z-p.z,d=Math.hypot(dx,dz);
        if(d>16||d<.01)return false;
        const already=d<9,approach=dx*t.dx+dz*t.dz>0;
        if(!already&&!approach)return false;
        if(j.x===0&&j.z===0&&!already&&speedLimitForSignal(t,green,j)!==Infinity)return false;
        return !t.hazardUntil||t.hazardUntil<seconds;
      }).sort((a,b)=>a.g.position.distanceToSquared({x:j.x,y:.04,z:j.z})-b.g.position.distanceToSquared({x:j.x,y:.04,z:j.z}));
      j.owner=candidates[0]||null;
    }
  }
  for(const t of active){
    const p=t.g.position,fx=t.dx,fz=t.dz,L=t.len||3.6,hit=nearestJunction(world,t);
    let limit=t.speed,nearJ=hit?.j;
    limit=Math.min(limit,speedLimitForSignal(t,green,nearJ));
    if(nearJ&&nearJ.owner!==t){
      const dx=nearJ.x-p.x,dz=nearJ.z-p.z,approach=dx*fx+dz*fz;
      if(approach>0&&hit.dist>8.3)limit=Math.min(limit,Math.sqrt(Math.max(0,2*4.2*(hit.dist-11.8-L*.5))));
    }
    // Brake before pedestrians, stationary vehicles or slower traffic, including parked cars.
    const objects=world.indoor?[]:[player,...world.npcs.filter(n=>!n.indoor&&n.g.visible).map(n=>n.g.position)];
    for(const q of objects){const rx=q.x-p.x,rz=q.z-p.z,along=rx*fx+rz*fz,lat=Math.abs(rx*fz-rz*fx);
      if(lat<1.35&&along>-.2&&along<L*.5+8)limit=Math.min(limit,Math.sqrt(Math.max(0,2*4.5*(along-L*.5-.65))));
    }
    for(const q of all){if(q===t)continue;const qp=q.g.position,rx=qp.x-p.x,rz=qp.z-p.z;if(rx*rx+rz*rz>250)continue;
      const along=rx*fx+rz*fz,lat=Math.abs(rx*fz-rz*fx),gap=along-L*.5-(q.len||3.6)*.5;
      if(lat<1.85&&along>0&&gap<9)limit=Math.min(limit,Math.sqrt(Math.max(0,2*3.5*(gap-.65))));
    }
    if(t.hazardUntil>seconds)limit=0;
    // Slow down naturally for the turn, not by rotating sideways mid-lane.
    const ahead=sampleRoute(t.route,t.s+3.5),curve=Math.abs(angle(t.heading,ahead.yaw));
    if(curve>.1)limit=Math.min(limit,t.len>=6?2.0:2.9);
    const dv=limit-t.vel;t.vel+=Math.sign(dv)*Math.min(Math.abs(dv),dt*(dv<0?6.5:2.1));
    const old=t.s,oldPose={x:p.x,z:p.z,yaw:t.heading};
    let travel=0;
    // Swept increments keep collision safety even when a mobile frame stalls.
    const d=t.vel*dt,n=Math.max(1,Math.ceil(d/.11));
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
    t.g.visible=!world.indoor;spinWheels(t.g,travel);
    if(t.driver)t.driver.head.rotation.y=Math.sin(seconds*.4+t.seed)*.07;
  }
}

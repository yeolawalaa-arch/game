// Game-only car geometry guard for the OSM-derived Colaba district.
// Width estimates and the mapped public road fabric are not real navigation advice.
import {distanceToSegment,pointInPolygon} from './free-walk.js';
const allowed=new Set(['primary','secondary','tertiary','residential','unclassified','living_street']);
const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
const edgeDistance=(p,poly)=>Math.min(Infinity,...poly.map((a,i)=>distanceToSegment(p,a,poly[(i+1)%poly.length]).distance));
export function createDriveNetwork(geo,halfWidth=1.09,halfLength=2.35){
 const [x0,z0,x1,z1]=geo.bounds_m,span=18,grid=new Map(),segments=[];
 const key=(x,z)=>x+':'+z;
 for(const r of geo.roads){if(!allowed.has(r.class)||r.width<3.6)continue;
  for(const [a,b] of r.segments){if(dist(a,b)<.05)continue;
   const s={a,b,width:r.width,name:r.name||r.class,heading:Math.atan2(b[0]-a[0],b[1]-a[1])};
   segments.push(s);
   let w=r.width/2+.15;
   for(let i=Math.floor((Math.min(a[0],b[0])-w)/span);i<=Math.floor((Math.max(a[0],b[0])+w)/span);i++)for(let j=Math.floor((Math.min(a[1],b[1])-w)/span);j<=Math.floor((Math.max(a[1],b[1])+w)/span);j++){
    const k=key(i,j);if(!grid.has(k))grid.set(k,[]);grid.get(k).push(s);
   }
  }
 }
 const sea=geo.sea||[],walls=geo.buildings.map(b=>({p:b.polygon,minX:Math.min(...b.polygon.map(p=>p[0])),minZ:Math.min(...b.polygon.map(p=>p[1])),maxX:Math.max(...b.polygon.map(p=>p[0])),maxZ:Math.max(...b.polygon.map(p=>p[1]))}));
 const nearby=p=>grid.get(key(Math.floor(p[0]/span),Math.floor(p[1]/span)))||[];
 function pointOK(p){const [x,z]=p;if(x<x0+.15||x>x1-.15||z<z0+.15||z>z1-.15)return false;
  if(sea.length>2&&(pointInPolygon(p,sea)||edgeDistance(p,sea)<.12))return false;
  for(const b of walls){if(x<b.minX-.12||x>b.maxX+.12||z<b.minZ-.12||z>b.maxZ+.12)continue;if(pointInPolygon(p,b.p)||edgeDistance(p,b.p)<.12)return false;}
  return nearby(p).some(s=>distanceToSegment(p,s.a,s.b).distance<=s.width/2-.08);
 }
 function canDrive(pos,yaw){const c=Math.cos(yaw),s=Math.sin(yaw);
  for(const i of [-1,0,1])for(const j of [-1,0,1]){
   const x=i*halfWidth,z=j*halfLength;
   if(!pointOK([pos[0]+x*c+z*s,pos[1]-x*s+z*c]))return false;
  }return true;
 }
 function findStart(p,max=180){let best=null;
  for(const r of segments){const l=dist(r.a,r.b);if(l<6)continue;
   for(let d=2.5;d<=l-2.5;d+=2.5){const u=d/l,pt=[r.a[0]+(r.b[0]-r.a[0])*u,r.a[1]+(r.b[1]-r.a[1])*u],distance=dist(p,pt);
    if(distance>max||best&&distance>=best.distance||!canDrive(pt,r.heading))continue;
    // Require room to roll off the starting point, not an isolated footprint.
    const ahead=[pt[0]+Math.sin(r.heading)*3,pt[1]+Math.cos(r.heading)*3];if(!canDrive(ahead,r.heading))continue;
    best={pos:pt,yaw:r.heading,distance,street:r.name};
   }
  }return best;
 }
 function nearest(p){let best=null;for(const s of nearby(p)){const q=distanceToSegment(p,s.a,s.b);if(!best||q.distance<best.distance)best={...q,name:s.name};}return best;}
 return {canDrive,findStart,nearest,segmentCount:segments.length};
}
export const makeDrive=(pos,yaw)=>({pos:[...pos],yaw,gear:'D',speed:0,steer:0,distance:0,blocked:false});
export function shiftDrive(s){if(Math.abs(s.speed)>.05)return false;s.speed=0;s.gear=s.gear==='D'?'R':'D';return true}
export function stepDrive(s,network,command,dt){
 let remaining=clamp(Number(dt)||0,0,.12);s.blocked=false;
 while(remaining>1e-7){const h=Math.min(remaining,.025);remaining-=h;
  const target=-clamp(command.steer||0,-1,1)*.52;s.steer+=clamp(target-s.steer,-2.7*h,2.7*h);
  let speed=Math.abs(s.speed),sign=s.gear==='R'?-1:1;
  if(command.brake)speed=Math.max(0,speed-8.2*h);
  else if(command.accel)speed=Math.min(s.gear==='R'?3.3:10,speed+4.3*h);
  else speed=Math.max(0,speed-1.45*h);
  s.speed=speed<.02?0:speed*sign;if(!s.speed)continue;
  const turn=s.speed/2.71*Math.tan(s.steer)*h,yaw=s.yaw+turn;
  const next=[s.pos[0]+Math.sin(s.yaw+turn/2)*s.speed*h,s.pos[1]+Math.cos(s.yaw+turn/2)*s.speed*h];
  if(!network.canDrive(next,yaw)){s.speed=0;s.blocked=true;break;}
  s.distance+=dist(s.pos,next);s.pos=next;s.yaw=yaw;
 }return s;
}
export function parkWalkPoint(s,drive,walk){
 if(Math.abs(s.speed)>.05)return null;
 for(const side of [1,-1])for(const d of [1.65,2.1,2.6,3.1]){
  const p=[s.pos[0]+Math.cos(s.yaw)*side*d,s.pos[1]-Math.sin(s.yaw)*side*d];
  if(walk.canWalk(p))return p;
 }return null;
}

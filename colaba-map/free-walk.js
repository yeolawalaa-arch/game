// A local, game-only pedestrian constraint built from the exact public OSM-derived geometry.
// No routing advice, sidewalks/access guarantees, building interiors or private addresses.
const distance=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
export function distanceToSegment(p,a,b){const dx=b[0]-a[0],dz=b[1]-a[1],l=dx*dx+dz*dz;const t=l?Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dz)/l)):0;const pos=[a[0]+t*dx,a[1]+t*dz];return {distance:distance(p,pos),pos};}
export function pointInPolygon(p,poly){let inside=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const a=poly[i],b=poly[j];if(((a[1]>p[1])!==(b[1]>p[1]))&&(p[0]<(b[0]-a[0])*(p[1]-a[1])/(b[1]-a[1])+a[0]))inside=!inside;}return inside;}
const edgeDistance=(p,poly)=>Math.min(Infinity,...poly.map((a,i)=>distanceToSegment(p,a,poly[(i+1)%poly.length]).distance));
export function createWalkNetwork(geo){
 const [x0,z0,x1,z1]=geo.bounds_m,grid=new Map(),size=24,segments=[];
 const bucket=(x,z)=>`${x}:${z}`;
 for(const r of geo.roads){if(r.class==='service')continue;for(const [a,b] of r.segments){const segment={a,b,width:r.width,name:r.name||r.class},i=segments.push(segment)-1;for(let gx=Math.floor((Math.min(a[0],b[0])-r.width/2-1)/size);gx<=Math.floor((Math.max(a[0],b[0])+r.width/2+1)/size);gx++)for(let gz=Math.floor((Math.min(a[1],b[1])-r.width/2-1)/size);gz<=Math.floor((Math.max(a[1],b[1])+r.width/2+1)/size);gz++){const k=bucket(gx,gz);if(!grid.has(k))grid.set(k,[]);grid.get(k).push(i)}}}
 const buildings=geo.buildings.map(b=>({poly:b.polygon,bb:[Math.min(...b.polygon.map(p=>p[0])),Math.min(...b.polygon.map(p=>p[1])),Math.max(...b.polygon.map(p=>p[0])),Math.max(...b.polygon.map(p=>p[1]))]}));
 const sea=geo.sea||[],margin=.17;
 function nearby(p){let ids=grid.get(bucket(Math.floor(p[0]/size),Math.floor(p[1]/size)))||[];return ids.map(i=>segments[i]);}
 function nearest(p){let best=null;for(const s of nearby(p)){const q=distanceToSegment(p,s.a,s.b);if(!best||q.distance<best.distance)best={...q,segment:s};}return best;}
 function canWalk(p){if(p[0]<x0+margin||p[0]>x1-margin||p[1]<z0+margin||p[1]>z1-margin)return false;
  if(sea.length>2&&(pointInPolygon(p,sea)||edgeDistance(p,sea)<margin))return false;
  for(const b of buildings){if(p[0]<b.bb[0]-margin||p[0]>b.bb[2]+margin||p[1]<b.bb[1]-margin||p[1]>b.bb[3]+margin)continue;if(pointInPolygon(p,b.poly)||edgeDistance(p,b.poly)<margin)return false;}
  return nearby(p).some(s=>distanceToSegment(p,s.a,s.b).distance<=Math.max(.32,s.width/2-margin));
 }
 function snap(p,max=12){if(canWalk(p))return [...p];let best=null;for(const s of segments){const q=distanceToSegment(p,s.a,s.b);if(q.distance>max)continue;const len=distance(s.a,s.b);if(!len)continue;for(let off of [0,.3,-.3,1,-1,2,-2,4,-4,8,-8]){const a=[q.pos[0]+(s.b[0]-s.a[0])*off/len,q.pos[1]+(s.b[1]-s.a[1])*off/len];const clamped=distanceToSegment(a,s.a,s.b).pos;const d=distance(p,clamped);if(d<=max&&(!best||d<best.d)&&canWalk(clamped))best={p:clamped,d}}}return best?.p||null;}
 function move(p,dx,dz,dt){const len=Math.hypot(dx,dz);let pos=[...p],blocked=false;if(!len||!canWalk(pos))return {pos,moved:0,blocked:!!len};const speed=2.1,t=Math.min(.12,Math.max(0,dt)),amount=speed*t,sub=Math.max(1,Math.ceil(amount/.09)),x=dx/len*amount/sub,z=dz/len*amount/sub;
  for(let i=0;i<sub;i++){const a=[pos[0]+x,pos[1]+z];if(canWalk(a)){pos=a;continue;}const sx=[pos[0]+x,pos[1]],sz=[pos[0],pos[1]+z];if(Math.abs(x)>1e-6&&canWalk(sx))pos=sx;else if(Math.abs(z)>1e-6&&canWalk(sz))pos=sz;else blocked=true;}
  return {pos,moved:distance(p,pos),blocked};}
 return {nearest,canWalk,snap,move,segmentCount:segments.length};
}

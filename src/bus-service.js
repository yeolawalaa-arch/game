// Fictional compact Mumbai bus service. Stop coordinates are on the actual
// existing S.V. Road pavement; bus travel uses the real traffic loops.
export const BUS_FARE=12, BUS_DWELL=5.8;
const makeStop=(id,name,district,cx,side,route)=>({id,name,label:name+' bus stop',district,cx,side,busRoute:route,routeNo:route===0?'301':'302',direction:route===0?'Eastbound':'Westbound',kind:'bus',x:cx-side*1.9,z:side*8.35,sub:'City Bus '+(route===0?'301 · Eastbound':'302 · Westbound')+' · ₹12 game fare'});
export const BUS_STOPS=[
 makeStop('busBandra','Bandra Market','Bandra West',-58,-1,0),
 makeStop('busAndheri','Andheri Office','Andheri',58,-1,0),
 makeStop('busBKC','BKC','BKC',58,1,1),
 makeStop('busDadar','Dadar Market','Dadar',-58,1,1)
];
const smooth=x=>{const t=Math.max(0,Math.min(1,x));return t*t*(3-2*t)};
// Bus-only route: ease into a curbside bay, keep other traffic on its original
// lane, and ease back in after the stop. Never modify a shared route.
export function curbRoute(base,routeIndex){
 const stops=BUS_STOPS.filter(s=>s.busRoute===routeIndex),points=base.points.map(p=>{
  let off=0,side=0;for(const s of stops){if(Math.abs(p[1]-s.side*2.65)>.12)continue;const d=Math.abs(p[0]-s.cx);if(d<20){off=Math.max(off,2.72*(1-smooth((d-4)/16)));side=s.side}}
  return [p[0],p[1]+side*off];
 });
 const cum=[0];for(let i=0;i<points.length;i++){const a=points[i],b=points[(i+1)%points.length];cum.push(cum[i]+Math.hypot(b[0]-a[0],b[1]-a[1]))}
 return {...base,points,cum,L:cum.at(-1)};
}
export const ahead=(r,from,to)=>((to-from)%r.L+r.L)%r.L;
export function routeStopDistances(route,routeIndex){
 return BUS_STOPS.filter(s=>s.busRoute===routeIndex).map(stop=>{
  let best=Infinity,arc=0;
  for(let i=0;i<route.points.length;i++){let a=route.points[i],b=route.points[(i+1)%route.points.length],dx=b[0]-a[0],dz=b[1]-a[1],d2=dx*dx+dz*dz;const t=Math.max(0,Math.min(1,((stop.cx-a[0])*dx+(stop.side*5.37-a[1])*dz)/(d2||1))),x=a[0]+dx*t,z=a[1]+dz*t,d=Math.hypot(x-stop.cx,z-stop.side*5.37);if(d<best){best=d;arc=route.cum[i]+Math.sqrt(d2)*t}}
  return {...stop,s:arc};
 }).sort((a,b)=>a.s-b.s);
}
export function initBusSchedule(t){
 t.busStops=routeStopDistances(t.route,t.busRoute);t.nextStop=t.busStops.reduce((best,s)=>ahead(t.route,t.s,s.s)<ahead(t.route,t.s,best.s)?s:best,t.busStops[0]);t.busStop=null;t.dwell=0;t.doorOpen=0;
}
// Called before lane movement. Stop travel is capped at the exact arc length.
// Departures have a small hold when boarding/alighting, but always release
// after the bounded dwell. This cannot reserve a junction indefinitely.
export function busScheduleStep(t,dt){
 if(!t.nextStop)return {limit:Infinity,distance:Infinity};
 if(t.busStop){t.dwell=Math.max(0,t.dwell-dt);if(t.dwell<=.001){const i=t.busStops.indexOf(t.busStop);t.nextStop=t.busStops[(i+1)%t.busStops.length];t.busStop=null;}}
 let distance=ahead(t.route,t.s,t.nextStop.s);
 if(distance>t.route.L-.06)distance=0;
 if(!t.busStop&&distance<=.025){t.busStop=t.nextStop;t.dwell=BUS_DWELL;t.vel=0;distance=0;}
 return t.busStop?{limit:0,distance:0}:{limit:Math.sqrt(2*2.7*distance),distance};
}
export function updateBusDoors(t,dt){
 if(t.busRoute===undefined)return;
 // Last second is reserved for closing the doors before the bus moves.
 const wanted=t.busStop&&t.dwell>1?1:0;t.doorOpen+=(wanted-t.doorOpen)*Math.min(1,dt*6);
 if(!t.busDoors){t.busDoors=['BusFrontDoorL','BusFrontDoorR'].map((name,i)=>{const obj=t.g.getObjectByName(name);return obj?{obj,z:obj.position.z,delta:i?.40:-.40}:null}).filter(Boolean)}
 for(const d of t.busDoors)d.obj.position.z=d.z+d.delta*t.doorOpen;
}
export function busETA(bus,stop){
 if(!bus?.active)return null;if(bus.busStop?.id===stop.id&&bus.dwell>1)return 0;
 const s=bus.busStops.find(x=>x.id===stop.id);if(!s)return null;
 let d=ahead(bus.route,bus.s,s.s),n=bus.busStops.filter(x=>x!==s&&ahead(bus.route,bus.s,x.s)<d).length;
 // Traffic signals/pedestrians may delay arrival so this is deliberately an estimate.
 return Math.ceil(d/Math.max(2.4,bus.speed*.75)+n*BUS_DWELL+(bus.busStop?bus.dwell:0));
}

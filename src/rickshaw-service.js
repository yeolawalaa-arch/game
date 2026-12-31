// Fictional shared auto service. World metres and game rupees, not real fares.
// These are real curb bays on the playable S.V. Road; passengers never teleport.
import {ahead} from './bus-service.js';
export const AUTO_DWELL=7.5, AUTO_FARE=35;
const stop=(id,name,district,cx,side,autoRoute)=>({id,name,label:name+' auto stand',district,cx,side,autoRoute,kind:'rickshaw',service:'auto',x:cx,z:side*8.38,sub:'Shared auto · '+(side<0?'Eastbound':'Westbound')+' · ₹'+AUTO_FARE+' game fare'});
export const AUTO_STOPS=[
 stop('autoBandra','Bandra Link','Bandra West',-35,-1,0),
 stop('autoAndheri','Andheri Lane','Andheri',26,-1,0),
 stop('autoEast','East Junction','Andheri',77,-1,0),
 stop('autoBKC','BKC Link','BKC',35,1,1),
 stop('autoDadar','Dadar Lane','Dadar',-26,1,1),
 stop('autoWest','West Junction','Dadar',-77,1,1)
];
const smooth=x=>{const t=Math.max(0,Math.min(1,x));return t*t*(3-2*t)};
export function autoCurbRoute(base,routeIndex){
 const stops=AUTO_STOPS.filter(s=>s.autoRoute===routeIndex),points=base.points.map(p=>{
  let off=0,side=0;
  for(const s of stops){if(Math.abs(p[1]-s.side*2.65)>.12)continue;const d=Math.abs(p[0]-s.cx);
   if(d<13){off=Math.max(off,2.72*(1-smooth((d-2.5)/10.5)));side=s.side}}
  return [p[0],p[1]+side*off];
 });
 const cum=[0];for(let i=0;i<points.length;i++){const a=points[i],b=points[(i+1)%points.length];cum.push(cum[i]+Math.hypot(b[0]-a[0],b[1]-a[1]))}
 return {...base,points,cum,L:cum.at(-1)};
}
export function autoStopDistances(route,index){
 return AUTO_STOPS.filter(s=>s.autoRoute===index).map(stop=>{
  let best=Infinity,arc=0;
  for(let i=0;i<route.points.length;i++){let a=route.points[i],b=route.points[(i+1)%route.points.length],dx=b[0]-a[0],dz=b[1]-a[1],d2=dx*dx+dz*dz;
   const t=Math.max(0,Math.min(1,((stop.cx-a[0])*dx+(stop.side*5.37-a[1])*dz)/(d2||1))),x=a[0]+dx*t,z=a[1]+dz*t,d=Math.hypot(x-stop.cx,z-stop.side*5.37);
   if(d<best){best=d;arc=route.cum[i]+Math.sqrt(d2)*t}}
  return {...stop,s:arc};
 }).sort((a,b)=>a.s-b.s);
}
export function initAutoSchedule(t){
 t.autoStops=autoStopDistances(t.route,t.autoRoute);t.autoNext=t.autoStops.reduce((best,s)=>ahead(t.route,t.s,s.s)<ahead(t.route,t.s,best.s)?s:best,t.autoStops[0]);
 t.autoStop=null;t.autoDwell=0;
}
export function autoScheduleStep(t,dt){
 if(!t.autoNext)return {limit:Infinity,distance:Infinity};
 if(t.autoStop){t.autoDwell=Math.max(0,t.autoDwell-dt);if(t.autoDwell<=.001){const i=t.autoStops.indexOf(t.autoStop);t.autoNext=t.autoStops[(i+1)%t.autoStops.length];t.autoStop=null}}
 let distance=ahead(t.route,t.s,t.autoNext.s);
 if(distance>t.route.L-.025)distance=0;
 if(!t.autoStop&&distance<=.025){t.autoStop=t.autoNext;t.autoDwell=AUTO_DWELL;t.vel=0;distance=0}
 return t.autoStop?{limit:0,distance:0}:{limit:Math.sqrt(2*3.1*distance),distance};
}
export function autoETA(t,stop){
 if(!t?.active||!t.autoStops)return null;
 if(t.autoStop?.id===stop.id&&t.autoDwell>1.5)return 0;
 const s=t.autoStops.find(q=>q.id===stop.id);if(!s)return null;
 const d=ahead(t.route,t.s,s.s),intermediate=t.autoStops.filter(q=>q!==s&&ahead(t.route,t.s,q.s)<d).length;
 return Math.ceil(d/Math.max(2.1,t.speed*.75)+intermediate*AUTO_DWELL+(t.autoStop?t.autoDwell:0));
}
export function stoppedAuto(t,stop){return !!(t?.active&&t.rick&&t.autoRoute===stop.autoRoute&&t.autoStop?.id===stop.id&&Math.abs(t.vel)<.015&&t.autoDwell>1.5)}

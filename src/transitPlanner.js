import {autoETA,AUTO_FARE} from './rickshaw-service.js';
// Game-only travel service listing. Physical stop IDs are authoritative.
export function transitRows(spots,busStops,traffic,busETA,player){
 const distance=s=>Math.round(Math.hypot(s.x-player.x,s.z-player.z));
 const rows=[];
 for(const s of busStops){
  const bus=traffic.find(t=>t.active&&t.busRoute===s.busRoute);
  const d=busStops.find(q=>q.busRoute===s.busRoute&&q.id!==s.id);
  rows.push({id:s.id,label:s.label,mode:'Bus '+s.routeNo,details:d?'Toward '+d.name+' · ₹12 game fare':'₹12 game fare',wait:busETA(bus,s),distance:distance(s)})
 }
 for(const s of spots){
  if(s.kind==='rickshaw'){const auto=traffic.find(t=>t.active&&t.autoRoute===s.autoRoute);rows.push({id:s.id,label:s.label,mode:'Auto',details:(s.side<0?'Eastbound':'Westbound')+' · ₹'+AUTO_FARE+' game fare',wait:autoETA(auto,s),distance:distance(s)})}
  else if(s.kind==='travel'&&s.station){rows.push({id:s.id,label:s.label,mode:s.service==='metro'||/metro/i.test(s.label)?'Metro':'Local',details:s.sub||'Game rail service',wait:null,distance:distance(s)})}
  else if(s.kind==='ferry'){rows.push({id:s.id,label:s.label,mode:'Ferry',details:s.sub||'Game sightseeing service',wait:null,distance:distance(s)})}
 }
 return rows.sort((a,b)=>a.distance-b.distance||a.id.localeCompare(b.id))
}

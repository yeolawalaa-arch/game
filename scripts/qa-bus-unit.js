import * as THREE from 'three';
import assert from 'node:assert/strict';
import {setupRoutes,stepTrafficRoutes,sampleRoute,onRoad,yieldBusSpace} from '../src/traffic.js';
import {vehicleOverlap} from '../src/collision.js';
import {BUS_STOPS,BUS_DWELL,busETA} from '../src/bus-service.js';
const bus=(route)=>({g:new THREE.Group(),len:7,busRoute:route,speed:5.2});
const traffic=Array.from({length:13},(_,i)=>({g:new THREE.Group(),len:i%3===0?2.7:3.85,speed:3.4+i*.2}));
traffic.splice(9,0,bus(0));traffic.push(bus(1));
const fixed=[[-58,-5.6],[-48,-5.2],[36,-5.3],[70,-5.3],[-64,5.4],[-66,5.4],[48,5.3],[56,5.4],[62,5.6]]
  .map(([x,z],i)=>{const g=new THREE.Group();g.position.set(x,.045,z);g.rotation.y=Math.PI/2;return {id:'fixture'+i,g,len:3.85,heading:Math.PI/2}});
const world={traffic,vehicles:fixed,parked:[],npcs:[]};setupRoutes(world);assert(world.busParking.length>0);console.log('Reserved crowded curb bays:',JSON.stringify(world.busParking));
const buses=traffic.filter(t=>t.busRoute!==undefined);
assert.equal(buses.length,2);assert(buses.every(b=>b.active));
for(const b of buses){
 let prev=b.g.position.clone(),rot=b.g.rotation.y;
 for(let s=0;s<b.route.L;s+=.15){const p=sampleRoute(b.route,s);b.g.position.set(p.x,.04,p.z);b.g.rotation.y=p.yaw;assert(onRoad(b),'offroad bus path '+b.busRoute+' at '+JSON.stringify(p));}
 b.g.position.copy(prev);b.g.rotation.y=rot;
 assert.equal(b.busStops.length,2);assert(busETA(b,b.busStops[0])>=0);
 for(let stop of b.busStops){const pose=sampleRoute(b.route,stop.s);assert(Math.abs(pose.x-stop.cx)<.08);assert(Math.abs(pose.z-stop.side*5.37)<.08);}
}
const seen=new Map(),lastStop=new Map();let worst=0;
for(let sec=0;sec<400;sec+=.1){const green=sec%26<11?'x':sec%26<13?'none':sec%26<24?'z':'none';stepTrafficRoutes(world,.1,sec,green,{x:900,z:800});const active=traffic.filter(t=>t.active);
 for(const t of active){assert(onRoad(t),'offroad vehicle');for(const q of [...active,...fixed])if(t!==q){const d=vehicleOverlap(t,q);worst=Math.max(worst,d);assert(d<.004,'vehicle overlap '+d)}}
 for(const b of buses)if(b.busStop?.id!==lastStop.get(b.busRoute)){lastStop.set(b.busRoute,b.busStop?.id);if(b.busStop){const id=b.busStop.id;seen.set(id,(seen.get(id)||0)+1);console.log('Bus arrival',id,'at',sec.toFixed(1),'position',b.g.position.toArray().map(n=>+n.toFixed(2)))}}
}
assert(BUS_STOPS.every(s=>seen.has(s.id)),JSON.stringify([...seen]));console.log('PASS all curb paths; every stop reached; no footprint overlap; worst',worst,'arrivals',JSON.stringify([...seen]));

// Reproduce real browser failure: pedestrians squeezed into the left flank
// of the eastbound bus by legacy personal-space separation.
const t=bus(0),w={traffic:[t],vehicles:[],parked:[],npcs:[]};setupRoutes(w);const st=t.busStops.find(s=>s.id==='busBandra');t.s=st.s;const pose=sampleRoute(t.route,t.s);t.g.position.set(pose.x,.04,pose.z);t.g.rotation.y=t.heading=pose.yaw;t.dx=Math.sin(t.heading);t.dz=Math.cos(t.heading);t.nextStop=t.busStops.find(s=>s.id==='busAndheri');t.busStop=null;t.vel=0;
for(const [x,z] of [[-59.906,-6.778],[-60.011,-6.005]]){const g=new THREE.Group();g.position.set(x,.065,z);w.npcs.push({g});}
for(let i=0;i<120;i++){stepTrafficRoutes(w,.04,i*.04,'x',{x:900,z:800});for(const n of w.npcs)yieldBusSpace(w,n,.04,()=>true);}
assert(t.g.position.x>-53,'bus failed to release from squeezed pedestrians');assert(w.npcs.every(n=>n.g.position.z<-7.2),'pedestrians failed to reach safe margin');console.log('PASS squeezed-pedestrian reproduction yields and bus safely departs',t.g.position.toArray());

// Exact parked-bike false positive observed on departure: the actual route
// curves away from the bike, so enforce footprint not a straight lane guess.
const bike={len:1.9,g:new THREE.Group()};bike.g.position.set(-44,.045,-5.45);bike.g.rotation.y=Math.PI/2;bike.g.userData.bounds=[.41,.85];w.vehicles.push(bike);
for(let i=0;i<200;i++){stepTrafficRoutes(w,.04,5+i*.04,'x',{x:900,z:800});for(const n of w.npcs)yieldBusSpace(w,n,.04,()=>true);assert(vehicleOverlap(t,bike)<.004,'bus bike overlap');}
assert(t.g.position.x>-35,'bus falsely stopped in safe curb merge');console.log('PASS actual adjacent parked-bike geometry safely passed',t.g.position.toArray());

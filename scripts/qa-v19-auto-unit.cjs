const assert=require('node:assert/strict'),esbuild=require('esbuild'),Module=require('node:module');
const m=new Module('auto-qa');m._compile(esbuild.buildSync({stdin:{contents:
"import * as THREE from 'three';import * as service from './src/rickshaw-service.js';import * as traffic from './src/traffic.js';import {vehicleOverlap} from './src/collision.js';module.exports={THREE,service,traffic,vehicleOverlap};",resolveDir:process.cwd()},bundle:true,format:'cjs',write:false,platform:'node'}).outputFiles[0].text,'auto-qa');
const {THREE,service,traffic,vehicleOverlap}=m.exports,{AUTO_STOPS,autoETA,stoppedAuto}=service,{setupRoutes,stepTrafficRoutes,sampleRoute,onRoad}=traffic;
const cars=Array.from({length:9},(_,i)=>({g:new THREE.Group(),len:i%3===0?2.7:3.85,speed:3.8+i*.1}));
const autos=[0,1].map(i=>({g:new THREE.Group(),len:2.7,rick:true,autoRoute:i,speed:4.7}));
const buses=[0,1].map(i=>({g:new THREE.Group(),len:7,busRoute:i,speed:5.2}));
const world={traffic:[...cars,...autos,...buses],vehicles:[],parked:[],npcs:[]};setupRoutes(world);assert(autos.every(t=>t.active));
for(const t of autos){
 const orig=t.g.position.clone(),h=t.heading;
 assert.equal(t.autoStops.length,3);
 for(const s of t.autoStops){const p=sampleRoute(t.route,s.s);assert(Math.abs(p.x-s.cx)<.08);assert(Math.abs(p.z-s.side*5.37)<.08);assert(autoETA(t,s)>=0);assert(!stoppedAuto(t,s));}
 for(let a=0;a<t.route.L;a+=.20){const p=sampleRoute(t.route,a);t.g.position.set(p.x,.04,p.z);t.g.rotation.y=p.yaw;assert(onRoad(t));}
 t.g.position.copy(orig);t.g.rotation.y=h;
}
const seen=new Set();let worst=0;
for(let secs=0;secs<420;secs+=.1){
 const green=secs%26<11?'x':secs%26<13?'none':secs%26<24?'z':'none';stepTrafficRoutes(world,.1,secs,green,{x:2000,z:2000});
 for(const a of world.traffic.filter(t=>t.active)){assert(onRoad(a));for(const b of world.traffic.filter(t=>t.active&&t!==a)){const overlap=vehicleOverlap(a,b);worst=Math.max(worst,overlap);assert(overlap<.004)}}
 for(const t of autos)if(t.autoStop){assert.equal(t.vel,0);if(t.autoDwell>1.5)assert(stoppedAuto(t,t.autoStop));seen.add(t.autoStop.id)}
}
assert(AUTO_STOPS.every(s=>seen.has(s.id)),JSON.stringify([...seen]));
console.log('PASS all six auto stops reached under actual lane/intersection schedule; every pose paved, stopped-board eligibility and no footprint overlap; worst',worst);

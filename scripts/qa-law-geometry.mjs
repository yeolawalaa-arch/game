import assert from 'node:assert/strict';
// Browserless geometry check runs production room construction and collision
// methods. Canvas stub affects textures only; no WebGL rendering is asserted.
const ctx=new Proxy({}, {get(o,k){if(k==='createLinearGradient')return ()=>({addColorStop(){}});if(k==='measureText')return t=>({width:String(t).length*8});return o[k]||(()=>{});}});
globalThis.document={createElement:()=>({width:256,height:256,getContext:()=>ctx}),createElementNS:()=>({addEventListener(){},removeEventListener(){}})};
const THREE=await import('three'),{addBuildingInteriors}=await import('../src/buildingInteriors.js'),{prepareCollision,standClear,safeSpawn,checkCamera,solveBoom}=await import('../src/collision.js'),{walkable}=await import('../src/living.js');
const scene=new THREE.Scene(),city=new THREE.Group();scene.add(city);let world={city,player:{g:new THREE.Group()},rail:{g:new THREE.Group()},npcs:[],traffic:[],vehicles:[],birds:[],buildingRects:[],stores:[],indoor:null};
addBuildingInteriors(scene,world,world.stores,(g,points,id,label,sub,x,z,kind)=>points.push({id,label,sub,x,z,kind}));
prepareCollision(world);
let samples=0;
for(const s of world.stores){
 world.indoor=s;const r=s.room,step=.25,clear=(x,z)=>standClear(world,walkable,x,z,.34,false);
 assert(clear(r.enter.x,r.enter.z),'Unsafe entry '+s.id);
 const queue=[[r.enter.x,r.enter.z]],seen=new Set(),cells=[],key=(x,z)=>Math.round((x-r.enter.x)/step)+','+Math.round((z-r.enter.z)/step);
 for(let i=0;i<queue.length;i++){let [x,z]=queue[i],k=key(x,z);if(seen.has(k)||!clear(x,z))continue;seen.add(k);cells.push([x,z]);for(const [dx,dz] of [[step,0],[-step,0],[0,step],[0,-step]])queue.push([x+dx,z+dz]);}
 assert(cells.length>300,'Disconnected '+s.id);
 for(const p of r.points){assert(clear(p.x,p.z),'Blocked '+p.id);assert(cells.some(([x,z])=>Math.hypot(p.x-x,p.z-z)<.65),'Inaccessible '+p.id);const safe=safeSpawn(world,walkable,p.x,p.z);assert(safe,'No camera anchor '+p.id);let a=new THREE.Vector3(safe.x,1.58,safe.z);for(let i=0;i<16;i++)for(let h of [.7,1.3,2.15]){let y=i*Math.PI/8,b=new THREE.Vector3(a.x-Math.sin(y)*5.5,a.y+h,a.z-Math.cos(y)*5.5);const grid=world.collision.rooms.get(s.id),res=solveBoom(grid,a,b,[],.23);assert(checkCamera(grid,res.position,.19),'Camera intersects '+p.id);samples++}}
 console.log('PASS',s.id,cells.length,'reachable grid cells;',r.points.length,'clear interaction points; collision boxes',world.collision.rooms.get(s.id).boxes.length);
}
assert.equal(world.stores.length,6);console.log('PASS all six venue geometries;',samples,'camera ray checks');
const {lawState,pendingCases,recordIncident,payCase,reviewCase}=await import('../src/law.js');
const state={day:1,cash:1000};const charge=n=>{if(n>state.cash)return false;state.cash-=n;return true};
assert.equal(recordIncident(state,'Taxi',3,false),null);
const collision=recordIncident(state,'Taxi',6,true);assert.equal(collision.amount,1500);
assert.equal(payCase(state,collision.id,1500,charge),false);
assert.equal(state.cash,1000);assert.equal(pendingCases(state).length,1);
assert.equal(reviewCase(state,collision.id),collision);assert.equal(reviewCase(state,collision.id),null);
assert.equal(payCase(state,collision.id,250,charge),true);assert.equal(state.cash,750);assert.equal(collision.paid,250);
const reload=JSON.parse(JSON.stringify(state));assert.equal(pendingCases(reload)[0].paid,250);
state.cash+=1000;assert.equal(payCase(state,collision.id,1500,charge),true);assert.equal(state.cash,500);
assert.equal(payCase(state,collision.id,250,charge),false);assert.equal(lawState(state).resolved,1);assert.equal(pendingCases(state).length,0);
assert.equal(recordIncident(state,'Car',8,false).amount,800);console.log('PASS incident reporting, no duplicate charges, insufficient cash, hearing, instalments, persistence and settlement');

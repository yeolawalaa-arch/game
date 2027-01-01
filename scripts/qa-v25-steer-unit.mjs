import fs from 'node:fs';import assert from 'node:assert/strict';
const read=name=>fs.readFileSync(new URL('../colaba-map/'+name,import.meta.url),'utf8'),asModule=src=>'data:text/javascript;base64,'+Buffer.from(src).toString('base64');const walkURL=asModule(read('free-walk.js'));const {createDriveNetwork,makeDrive,stepDrive,shiftDrive}=await import(asModule(read('drive-network.js').replace('./free-walk.js',walkURL)));
for(const angle of [0,Math.PI/2,Math.PI,-Math.PI/2]){
 for(const [command,sign] of [[1,1],[-1,-1]]){
 for(const gear of ['D','R']){
  const s=makeDrive([0,0],angle);if(gear==='R')assert(shiftDrive(s));for(let i=0;i<40;i++)stepDrive(s,{canDrive:()=>true},{accel:true,steer:command},.04);
  const dot=s.pos[0]*(-Math.cos(angle))+s.pos[1]*Math.sin(angle);assert(sign*dot>.1,JSON.stringify({angle,command,gear,s,dot}));
  const expectedYaw=(gear==='D'?-sign:sign);assert((s.yaw-angle)*expectedYaw>0);
 }
 }
}
console.log('PASS mapped steering right/left at four bearings, forward and reverse sign');

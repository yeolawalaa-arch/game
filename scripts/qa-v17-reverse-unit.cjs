const assert=require('node:assert/strict'),esbuild=require('esbuild'),Module=require('node:module');
const m=new Module('transmission');m._compile(esbuild.buildSync({entryPoints:['src/transmission.js'],bundle:true,format:'cjs',write:false,platform:'node'}).outputFiles[0].text,'transmission');
const {stepTransmission,canSelectGear,STOP_SPEED}=m.exports;
assert(canSelectGear(0,false,'R'));assert(!canSelectGear(.3,false,'R'));assert(!canSelectGear(0,true,'R'));assert(!canSelectGear(NaN,false,'R'));assert(STOP_SPEED<.2);
let s={speed:1.2,gear:'D'};let observed=[];
for(let i=0;i<40;i++){s=stepTransmission({...s,command:-1},.04);observed.push({...s})}
const idx=observed.findIndex(t=>t.speed<0);assert(idx>0);assert.equal(observed[idx-1].speed,0);assert.equal(observed[idx-1].gear,'D');assert.equal(observed[idx].gear,'R');assert.equal(observed.at(-1).speed,-3.1);
s={speed:-3.1,gear:'R'};for(let i=0;i<20;i++)s=stepTransmission({...s,command:-1,brake:true},.04);assert.equal(s.speed,0);assert.equal(s.gear,'R');assert(s.braking);
s={speed:-2,gear:'R'};observed=[];for(let i=0;i<40;i++){s=stepTransmission({...s,command:1},.04);observed.push({...s})}const forward=observed.findIndex(t=>t.speed>0);assert(forward>0);assert.equal(observed[forward-1].speed,0);assert.equal(observed[forward].gear,'D');
s={speed:4,gear:'D',bike:true};for(let i=0;i<30;i++)s={...stepTransmission({...s,bike:true,command:-1},.04),bike:true};assert.equal(s.speed,0);assert.equal(s.gear,'D');
s=stepTransmission({speed:1,gear:'D',command:-1,powered:false},.04);assert(s.speed<1&&s.braking);assert.equal(stepTransmission({speed:0,gear:'R',command:-1,powered:false},.04).speed,0);
console.log('PASS stopped gear interlock, zero-frame D/R change in both directions, reverse speed cap, brake priority, bike reverse denied, no energy propulsion');

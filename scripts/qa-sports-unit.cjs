/* Fast deterministic subtest for geometry and flight paths, independent of WebGL. */
const assert=require('node:assert/strict'),esbuild=require('esbuild'),path=require('node:path'),fs=require('node:fs'),os=require('node:os'),THREE=require('three');
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'sports-unit-'));
try{
  global.document={createElement:()=>({width:256,height:256,getContext:()=>new Proxy({}, {
    get:(o,k)=>o[k]||(()=>({addColorStop(){},data:new Uint8ClampedArray(4)})),
    set:(o,k,v)=>(o[k]=v,true)
  })})};
  const bundle=path.join(dir,'sports.cjs');
  esbuild.buildSync({entryPoints:[path.resolve(__dirname,'../src/v12Sports.js')],bundle:true,platform:'node',format:'cjs',outfile:bundle});
  const a=require(bundle);
  assert.equal(a.evaluateAttempt('gym',.68).points,1);
  assert.equal(a.evaluateAttempt('gym',.1).points,0);
  assert.equal(a.evaluateAttempt('cricket',.68).points,6);
  assert.equal(a.evaluateAttempt('cricket',.52).points,2);
  assert.equal(a.evaluateAttempt('badminton',.68).points,1);
  assert.equal(a.evaluateAttempt('football',.1,1,0).points,0);
  for(let i=0;i<200;i++){const t=i/10,phase=a.pulse(t),k=a.keeper(t+.7);assert(phase>=0&&phase<=1);assert(Math.abs(k)<=.82);const aim=k>0?-1:1;assert.equal(a.evaluateAttempt('football',.68,aim,t).points,1)}
  console.log('PASS scoring all four drills and 200 goalkeeper timing samples');
  const scene=new THREE.Scene(),city=new THREE.Group();scene.add(city);
  const world={city,npcs:[]},s=a.buildSportsCentre(scene,world),r=s.room;
  assert(s.id===a.SPORTS_ID);assert(r.staff&&r.shoppers.length===0);
  const walk=(x,z)=>Math.abs(x-r.cx)<=r.w/2-.45&&Math.abs(z-r.cz)<=r.d/2-.45&&!r.rects.some(v=>Math.abs(x-v.x)<v.w/2+.35&&Math.abs(z-v.z)<v.d/2+.35);
  const key=(x,z)=>Math.round(x*4)+','+Math.round(z*4),q=[[Math.round(r.enter.x*4)/4,Math.round(r.enter.z*4)/4]],visited=new Set();
  for(let i=0;i<q.length;i++){const [x,z]=q[i],k=key(x,z);if(visited.has(k))continue;visited.add(k);for(const [dx,dz] of [[.25,0],[-.25,0],[0,.25],[0,-.25]])if(walk(x+dx,z+dz)&&!visited.has(key(x+dx,z+dz)))q.push([x+dx,z+dz])}
  assert.equal(r.points.length,5);
  for(const p of r.points){assert(walk(p.x,p.z));assert([...visited].some(k=>{const [x,z]=k.split(',').map(v=>+v/4);return Math.hypot(x-p.x,z-p.z)<.35}),p.id+' unreachable');console.log('PASS room entrance route',p.id)}
  console.log('FINAL PASS');
}finally{fs.rmSync(dir,{recursive:true,force:true})}

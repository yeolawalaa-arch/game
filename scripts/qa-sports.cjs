const {chromium}=require('playwright-core'),http=require('http'),fs=require('fs'),path=require('path'),assert=require('assert');
const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.glb':'model/gltf-binary','.jpg':'image/jpeg','.png':'image/png','.webp':'image/webp','.json':'application/json'};
const server=http.createServer((req,res)=>{let f=path.join(__dirname,'..',decodeURIComponent(new URL(req.url,'http://localhost').pathname));if(f.endsWith('/'))f+='index.html';fs.readFile(f,(err,b)=>{if(err){res.writeHead(404);res.end();return}res.setHeader('Content-Type',types[path.extname(f)]||'application/octet-stream');res.end(b)})});
const errors=[];let browser;const pass=(msg,value=true)=>console.log('PASS',msg,JSON.stringify(value));
(async()=>{await new Promise(r=>server.listen(8947,'127.0.0.1',r));const sc=(await import('@sparticuz/chromium')).default;browser=await chromium.launch({executablePath:await sc.executablePath(),args:[...sc.args,'--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const p=await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:1,isMobile:true,hasTouch:true});p.on('pageerror',e=>{console.log('PAGE ERROR',e.message);errors.push(e.message)});p.on('response',r=>{if(r.status()>=400&&r.url().includes('/assets/'))errors.push(r.status()+' '+r.url())});const url='http://127.0.0.1:8947/?qa=1&qaManual=1';const report=()=>p.evaluate(()=>window.__mumbaiQA.report());const state=()=>p.evaluate(()=>JSON.parse(JSON.stringify(window.__qa.state)));const step=()=>p.evaluate(()=>window.__qa.step(2,1/60));
await p.goto(url,{waitUntil:'commit',timeout:180000});await p.locator('#newGame').click({timeout:240000});await p.waitForFunction(()=>!!window.__mumbaiQA,undefined,{timeout:120000});await step();

async function go(x,z){await p.evaluate(([x,z])=>{const q=window.__qa;q.world.player.g.position.set(x,q.world.indoor?0:.24,z);q.step(3,1/60)},[x,z]);await step()}
async function point(id){await p.evaluate(id=>{const q=window.__qa,sp=q.world.indoor.room.points.find(s=>s.id===id);if(!sp)throw Error(id);q.world.player.g.position.set(sp.x,0,sp.z);q.step(3,1/60)},id);await step()}
const ui=async loc=>{await loc.waitFor({state:'visible',timeout:60000});await loc.evaluate(e=>{if(e.disabled)throw Error('disabled control');e.click()})};const interact=()=>ui(p.locator('#touchInteract'));

await go(68,39.6);console.log('ENTRY',await p.locator('#interactName').innerText());await interact();assert.equal((await report()).indoor,'communitySports');pass('Sports centre accessed via street');
const initial=await state();let fee=0;
for(const [kind,n,charge,goals,minutes,action] of [['gym',8,90,8,35,'Complete rep'],['football',5,120,5,25,'Shoot'],['cricket',6,100,36,25,'Swing bat'],['badminton',8,80,8,20,'Return shuttle']]){
 await point('sports-'+kind);await interact();const before=await state();await ui(p.getByRole('button',{name:/Start practice/}));await p.locator('#ml-sports canvas').waitFor({state:'visible'});fee+=charge;assert.equal((await state()).cash,initial.cash-fee);
 const size=await p.locator('#ml-sports canvas').evaluate(e=>[e.width,e.height]);assert(size[0]>=200&&size[1]>=100,size);
 for(let i=0;i<n;i++){
  const k=await p.evaluate(()=>{let s=window.__qa.sports.step(.58);const angle=Math.asin(.36),next=(angle+1.57+Math.PI*2*Math.ceil((s.time*3.1-angle-1.57)/(Math.PI*2)))/3.1;return window.__qa.sports.step(Math.max(0,next-s.time))});assert(Math.abs(k.phase-.68)<.01);
  if(kind==='football')await ui(p.getByRole('button',{name:k.keeper>0?'Aim left':'Aim right'}));
  await ui(p.getByRole('button',{name:action}));
 }
 const after=await state();assert.equal(after.sportsBest[kind],goals);assert.equal(after.sportsSessions[kind],1);assert.equal(Math.round(after.time-before.time),minutes);assert(after.energy<before.energy);assert(after.fitnessPoints> (before.fitnessPoints||0));
 await ui(p.getByRole('button',{name:'Return to sports centre'}));assert.equal(await p.locator('#ml-sports').count(),0);assert.equal((await report()).indoor,'communitySports');pass(kind+' challenge completed', {score:goals,time:minutes,cash:-charge});
}
const complete=await state();await point('sports-gym');await interact();await ui(p.getByRole('button',{name:/Start practice/}));await ui(p.getByRole('button',{name:/Leave practice/}));assert.equal((await state()).sportsSessions.gym,1);assert.equal((await state()).fitnessPoints,complete.fitnessPoints);assert.equal((await state()).cash,complete.cash-90);pass('Early exit does not grant workout reward');
await point('sports-exit');await interact();const r=await report();assert.equal(r.indoor,null);assert(Math.hypot(r.player[0]-68,r.player[2]-39.6)<.1);pass('Exit returned to exact exterior marker',r.player);
assert(!errors.length,errors.join('; '));console.log('FINAL PASS');
})().catch(e=>{console.error('FAIL',e);process.exitCode=1}).finally(async()=>{await browser?.close();server.close()})

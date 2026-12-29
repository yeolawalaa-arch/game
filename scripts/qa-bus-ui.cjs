const {chromium}=require('playwright-core'),http=require('http'),fs=require('fs'),path=require('path'),assert=require('assert/strict');
const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.glb':'model/gltf-binary','.jpg':'image/jpeg','.png':'image/png','.webp':'image/webp','.json':'application/json'};
const server=http.createServer((req,res)=>{let f=path.join(__dirname,'..',decodeURIComponent(new URL(req.url,'http://localhost').pathname));if(f.endsWith('/'))f+='index.html';fs.readFile(f,(err,b)=>{if(err){res.writeHead(404);res.end();return}res.setHeader('Content-Type',types[path.extname(f)]||'application/octet-stream');res.end(b)})});
let browser;
(async()=>{
 await new Promise(r=>server.listen(8973,'127.0.0.1',r));const sc=(await import('@sparticuz/chromium')).default;
 browser=await chromium.launch({executablePath:await sc.executablePath(),args:[...sc.args,'--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const p=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:1});const errors=[];p.on('pageerror',e=>{console.warn(e);errors.push(e.message)});
 await p.goto('http://127.0.0.1:8973/?qa=1&qaManual=1',{waitUntil:'commit',timeout:180000});
 await p.locator('#newGame').click({timeout:240000});await p.waitForFunction(()=>!!window.__mumbaiQA,undefined,{timeout:120000});
 const step=(n=2,dt=1/60)=>p.evaluate(([n,dt])=>window.__qa.step(n,dt),[n,dt]),ui=async l=>{await l.waitFor({state:'visible',timeout:60000});await l.evaluate(e=>e.click())};
 const state=()=>p.evaluate(()=>JSON.parse(JSON.stringify(window.__qa.state)));
 const report=()=>p.evaluate(()=>window.__mumbaiQA.report());
 const status=()=>p.evaluate(()=>({ride:window.__mumbaiQA.report().ride,buses:window.__qa.world.traffic.filter(t=>t.busRoute!==undefined).map(t=>({p:t.g.position.toArray(),v:t.vel,stop:t.busStop?.id,next:t.nextStop?.id,dwell:t.dwell})),cash:window.__qa.state.cash,player:window.__qa.world.player.g.position.toArray()}));
 async function go(id){await p.evaluate(id=>{const q=window.__qa,s=q.world.busStops.find(x=>x.id===id);q.world.player.g.position.set(s.x,.24,s.z);q.step(3,1/60)},id);console.log('POINT',id,await p.locator('#interactName').innerText(),(await report()).player)}
 await step();console.log('READY',JSON.stringify(await status()));console.log('RELOCATED',JSON.stringify(await p.evaluate(()=>window.__qa.world.busParking)));const initial=await p.evaluate(()=>window.__qa.trafficAudit(0));console.log('STATIC PATHS',JSON.stringify(initial.paths));assert(initial.paths.every(x=>!x.issues.length),'static path conflicts');
 await ui(p.locator('#mapButton'));assert.equal(await p.getByRole('button',{name:/Bandra Market bus stop/}).count(),1);await ui(p.getByRole('button',{name:/Bandra Market bus stop/}));assert.equal((await state()).waypoint,'busBandra');console.log('PASS map stop');
 for(const id of ['busAndheri','busDadar','busBKC','busBandra'])await go(id);
 assert((await p.locator('#interactName').innerText()).includes('Bandra Market bus stop'));await ui(p.locator('#touchInteract'));assert((await p.getByRole('button',{name:/Ride to Andheri Office/}).count())===1);let before=(await state()).cash;
 await ui(p.getByRole('button',{name:/Ride to Andheri Office/}));assert.equal((await report()).ride,'waiting');await ui(p.locator('#railCancel'));assert.equal((await report()).ride,null);assert.equal((await state()).cash,before);console.log('PASS waiting cancel no charge');
 await step();await ui(p.locator('#touchInteract'));await ui(p.getByRole('button',{name:/Ride to Andheri Office/}));
 let r,observed=false,arrived=false;
 for(let i=0;i<105;i++){await step(12,.1);r=await status();if(i%5===0)console.log('STEP',i,JSON.stringify(r));if(r.ride==='boarding'||r.ride==='ride')observed=true;if(observed&&r.ride===null){arrived=true;break}}
 assert(observed,'bus did not board');assert(arrived,'bus did not arrive');let s=await state();assert(Math.hypot(r.player[0]-59.9,r.player[2]+8.35)<2.6,'exit not on destination pavement');assert.equal(s.cash,before-12+120);assert(s.dailyLife.paid.commute);assert(s.log.some(x=>x.includes('Rode City Bus 301 to Andheri Office')));console.log('PASS real bus arrival',JSON.stringify(r),JSON.stringify(s.dailyLife));
 const audit=await p.evaluate(()=>window.__qa.trafficAudit(120));console.log('TRAFFIC AUDIT',JSON.stringify(audit));assert(audit.faults.length===0);assert(audit.paths.every(x=>!x.issues.length));assert.equal(errors.length,0);console.log('PASS traffic audit and no page errors');
})().catch(e=>{console.error('FAIL',e);process.exitCode=1}).finally(async()=>{await browser?.close();server.close()})

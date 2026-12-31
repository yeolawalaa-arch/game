const {chromium}=require('playwright-core'),http=require('http'),fs=require('fs'),path=require('path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.glb':'model/gltf-binary','.jpg':'image/jpeg','.png':'image/png','.json':'application/json','.webmanifest':'application/manifest+json'};
const server=http.createServer((req,res)=>{let f=path.join(root,decodeURIComponent(new URL(req.url,'http://localhost').pathname));if(f.endsWith('/'))f+='index.html';fs.readFile(f,(err,b)=>{if(err){res.writeHead(404);res.end();return}res.setHeader('Content-Type',types[path.extname(f)]||'application/octet-stream');res.end(b)})});
(async()=>{let browser;try{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 for(const phone of process.env.PHONE==='1'?[true]:process.env.PHONE==='0'?[false]:[false,true]){
  const ctx=await browser.newContext({viewport:phone?{width:390,height:844}:{width:1280,height:720},isMobile:phone,hasTouch:phone,deviceScaleFactor:1}),p=await ctx.newPage(),errors=[];
  p.on('pageerror',e=>{errors.push(e.message);console.error('PAGE ERROR',e.message)});
  await p.goto('http://127.0.0.1:'+server.address().port+'/?qa=1&qaManual=1',{waitUntil:'commit',timeout:120000});
  await p.waitForFunction(()=>window.__mumbaiQA&&!document.getElementById('newGame').disabled,undefined,{timeout:180000});
  const click=async l=>{await l.waitFor({state:'visible',timeout:45000});if(phone)await l.tap();else await l.click()};
  const step=(n=5,dt=.04)=>p.evaluate(([n,dt])=>window.__qa.step(n,dt),[n,dt]);
  const snap=()=>p.evaluate(()=>{const q=window.__qa,o=q.ride,a=q.world.traffic.filter(t=>t.autoRoute!==undefined),v=o?.auto||a[0],start=q.world.autoStops.find(s=>s.id==='autoAndheri'),dest=q.world.autoStops.find(s=>s.id==='autoEast');return {ride:o?.phase,human:q.humanReport(),car:v.g.position.toArray(),stop:v.autoStop?.id,next:v.autoNext?.id,vel:v.vel,dwell:v.autoDwell,cash:q.state.cash,spent:q.state.spent,player:q.world.player.g.position.toArray(),playerVisible:q.world.player.g.visible,legs:q.world.player.legs.map(l=>l.thigh.rotation.x),cam:q.camera.position.toArray(),cabin:o?.cabin,start:[start.x,start.z],dest:[dest.x,dest.z],log:q.state.log.slice(0,12),autoPassenger:!!q.world.autoPassenger,driver:!!v.driver,assets:q.world.traffic.length,auto:a.map(t=>({active:t.active,route:t.autoRoute,stop:t.autoStop?.id,next:t.autoNext?.id,pos:t.g.position.toArray(),vel:t.vel,s:t.s})),label:document.getElementById('railLabel').textContent}});
  await click(p.locator('#newGame'));await step();
  let a=await snap();assert.equal(a.auto.length,2);assert(a.auto.every(x=>x.active));
  // Real phone route can select any auto stop.
  await click(p.locator('#phoneButton'));await click(p.locator('[data-app=transit]'));await click(p.locator('[data-transit-id=autoAndheri]'));assert.equal(await p.evaluate(()=>window.__qa.state.waypoint),'autoAndheri');
  // Setup only: spawn five metres from stand, then physically walk in.
  await p.evaluate(()=>{const q=window.__qa,s=q.world.autoStops.find(x=>x.id==='autoAndheri');q.world.player.g.position.set(s.x-5,.24,s.z);q.yaw=Math.PI/2;q.step(4,.04)});
  if(phone){const cd=await ctx.newCDPSession(p),r=await p.locator('#joystick').boundingBox();await cd.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:r.x+r.width/2,y:r.y+r.height*.18}]});await step(50);await cd.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await cd.detach()}else{await p.keyboard.down('w');await step(54);await p.keyboard.up('w')}
  await step();let b=await snap();console.log('approach',JSON.stringify(b));assert(Math.hypot(b.player[0]-b.start[0],b.player[2]-b.start[1])<3.65);assert(b.player[0]>b.start[0]-3.8);
  assert(/Andheri Lane auto stand|Board stopped auto · Andheri Lane/.test(await p.locator('#interactName').textContent()));
  const interact=()=>phone?click(p.locator('#touchInteract')):p.keyboard.press('e');
  await interact();let rideButton=p.getByRole('button',{name:/Ride to East Junction/});await p.evaluate(()=>window.__qa.state.cash=34);await click(rideButton);assert.equal((await snap()).ride,undefined);assert(/need ₹35/.test(await p.locator('#notify').textContent()));console.log('PASS insufficient funds does not board');
  await p.evaluate(v=>window.__qa.state.cash=v,b.cash);
  await click(rideButton);assert.equal((await snap()).ride,'waiting');assert.equal((await snap()).cash,b.cash);await click(p.locator('#railCancel'));assert.equal((await snap()).ride,undefined);assert.equal((await snap()).cash,b.cash);await step();await interact();await click(rideButton);assert.equal((await snap()).ride,'waiting');
  let boarded=false,departed=false,seat=false,early=false,cabin=false,finished=false,spent=b.spent;
  for(let i=0;i<420;i++){
   await step(20,.1);const c=await snap();
   if(i%10===0)console.log('t',i*2,JSON.stringify({ride:c.ride,car:c.car,stop:c.stop,next:c.next,vel:c.vel,player:c.player,label:c.label,cash:c.cash}));
   if(c.ride==='boarding'){assert.equal(c.vel,0);assert.equal(c.spent,spent+35);boarded=true}
   if(c.ride==='ride'){
    boarded=true;assert.equal(c.spent,spent+35,'duplicate fare');assert(c.driver&&c.autoPassenger);if(!c.cabin){assert.equal(c.human.player?.key,'seat');assert(!c.human.player.bag);assert.equal(c.human.player.rig,66);}
    if(c.vel>.2){departed=true;assert(Math.hypot(c.player[0]-c.car[0],c.player[2]-c.car[2])<1.25,'avatar not in rear seat');assert(c.legs.every(x=>x<-1.3),'legs are not seated');seat=true;
     if(!cabin){const stored=await p.evaluate(()=>JSON.parse(localStorage.getItem('mumbai-3d-life-v1')));assert(stored.autoResumeNotice&&Math.hypot(stored.x-c.start[0],stored.z-c.start[1])<3.7&&stored.spent===spent+35,'paid moving auto save must preserve safe curb + fare');if(process.env.SHOTS==='1'){await p.evaluate(()=>window.__qa.render());await p.screenshot({path:'/tmp/mumbai-v20-'+(phone?'mobile':'desktop')+'-rear-seat.png',timeout:120000})}await click(p.locator('#railView'));await step(4);let d=await snap();assert(d.cabin&&!d.playerVisible&&Math.hypot(d.cam[0]-d.car[0],d.cam[2]-d.car[2])<1.5);await click(p.locator('#railView'));await step(4);cabin=true;if(phone){await p.setViewportSize({width:844,height:390});await p.waitForFunction(()=>innerWidth>innerHeight);await step(3);const bounds=await p.evaluate(()=>{const r=document.getElementById('railRide').getBoundingClientRect(),v={w:innerWidth,h:innerHeight,x:r.x,y:r.y,width:r.width,height:r.height,btns:['railCancel','railView'].map(id=>{let b=document.getElementById(id).getBoundingClientRect();return {id,x:b.x,y:b.y,w:b.width,h:b.height}})};return v});console.log('landscape bounds',bounds);assert(bounds.x>=0&&bounds.y>=0&&bounds.x+bounds.width<=bounds.w+1&&bounds.y+bounds.height<=bounds.h+1,JSON.stringify(bounds));assert(bounds.btns.every(b=>b.h>=44&&b.x>=0&&b.y>=0&&b.x+b.w<=bounds.w+1&&b.y+b.h<=bounds.h+1),JSON.stringify(bounds));await p.setViewportSize({width:390,height:844})}}
     if(!early){if(phone)await click(p.locator('#railCancel'));else await p.keyboard.press('f');assert.equal((await snap()).ride,'ride','moving exit allowed');assert((await p.locator('#railCancel').isDisabled()));early=true}
    }
   }
   if(c.ride==='alighting'){assert.equal(c.vel,0);assert(early&&departed)}
   if(boarded&&!c.ride){assert.equal(c.spent,spent+35);assert(!c.autoPassenger);assert(Math.hypot(c.player[0]-c.dest[0],c.player[2]-c.dest[1])<3,'wrong destination '+JSON.stringify(c));assert(c.log.some(s=>s.includes('Rode shared auto to East Junction')));const stored=await p.evaluate(()=>JSON.parse(localStorage.getItem('mumbai-3d-life-v1')));assert(!stored.autoResumeNotice&&Math.hypot(stored.x-c.dest[0],stored.z-c.dest[1])<3&&stored.spent===spent+35);finished=true;break}
  }
  assert(boarded&&departed&&seat&&cabin&&finished&&early,JSON.stringify({boarded,departed,seat,cabin,finished,early,last:await snap()}));assert.deepEqual(errors,[]); if(!phone){const audit=await p.evaluate(()=>window.__qa.trafficAudit(120));console.log('traffic audit',JSON.stringify(audit));assert(audit.paths.every(x=>!x.issues.length)&&audit.faults.length===0,JSON.stringify(audit));}
  console.log('PASS',phone?'portrait+landscape touch':'desktop','actual approach, phone route, real curb stop + driver, single ₹35 fare, animated rear seat + cabin view, safe next-stop exit, insufficient funds, zero JS errors');await ctx.close()
 }
}finally{await browser?.close();server.close()}})().catch(e=>{console.error(e);process.exitCode=1});

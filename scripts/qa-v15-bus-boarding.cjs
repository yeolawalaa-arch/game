const {chromium}=require('playwright-core'),http=require('http'),fs=require('fs'),path=require('path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.glb':'model/gltf-binary','.jpg':'image/jpeg','.png':'image/png','.json':'application/json','.webmanifest':'application/manifest+json'};
const server=http.createServer((req,res)=>{let f=path.join(root,decodeURIComponent(new URL(req.url,'http://localhost').pathname));if(f.endsWith('/'))f+='index.html';fs.readFile(f,(err,b)=>{if(err){res.writeHead(404);res.end();return}res.setHeader('Content-Type',types[path.extname(f)]||'application/octet-stream');res.end(b)})});let browser;
(async()=>{
 await new Promise(r=>server.listen(8994,'127.0.0.1',r));
 browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 for(const phone of [false,true]){
  const ctx=await browser.newContext({viewport:phone?{width:390,height:844}:{width:1280,height:720},isMobile:phone,hasTouch:phone,deviceScaleFactor:1}),p=await ctx.newPage(),errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  await p.goto('http://127.0.0.1:8994/?qa=1&qaManual=1',{waitUntil:'commit',timeout:120000});
  await p.waitForFunction(()=>!document.getElementById('newGame').disabled&&!!window.__mumbaiQA,undefined,{timeout:180000});
  const click=async l=>{await l.waitFor({state:'visible',timeout:60000});if(phone)await l.tap();else await l.click()};
  const step=async(n=3,dt=.04)=>p.evaluate(([n,dt])=>window.__qa.step(n,dt),[n,dt]);
  const snap=()=>p.evaluate(()=>{const q=window.__qa,b=q.world.traffic.find(t=>t.busRoute===0&&t.active),sp=q.world.busStops.find(x=>x.id==='busBandra'),dst=q.world.busStops.find(x=>x.id==='busAndheri');return {ride:window.__mumbaiQA.report().ride,player:q.world.player.g.position.toArray(),playerVisible:q.world.player.g.visible,cash:q.state.cash,bus:{pos:b.g.position.toArray(),stop:b.busStop?.id,vel:b.vel,door:b.doorOpen,hasDoors:!!b.g.getObjectByName('BusFrontDoorL')},camera:q.camera.position.toArray(),origin:[sp.x,sp.z],destination:[dst.x,dst.z],log:q.state.log.slice(0,10),commute:!!q.state.dailyLife?.paid?.commute}});
  await click(p.locator('#newGame'));await step();
  // QA setup places the player on the public walkway five metres from the shelter.
  // No position mutation during actual on-foot approach or bus ride. The vehicle
  // follows its own timetable, stops and collisions throughout.
  await p.evaluate(()=>{const q=window.__qa,s=q.world.busStops.find(x=>x.id==='busBandra');q.world.player.g.position.set(s.x-5,.24,s.z);q.yaw=Math.PI/2;q.step(3,.04)});
  let a=await snap();assert(Math.hypot(a.player[0]-a.origin[0],a.player[2]-a.origin[1])>=4.5);
  if(phone){const cd=await ctx.newCDPSession(p),box=await p.locator('#joystick').boundingBox();assert(box);await cd.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:box.x+box.width/2,y:box.y+box.height*.18}]});await step(42,.04);await cd.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});}
  else{await p.keyboard.down('w');await step(54,.04);await p.keyboard.up('w')}
  await step(4);let b=await snap();const walked=Math.hypot(a.player[0]-b.player[0],a.player[2]-b.player[2]);assert(walked>1.7,{walked,a,b});assert(Math.hypot(b.player[0]-b.origin[0],b.player[2]-b.origin[1])<3.25,'not inside stop interaction range');assert((await p.locator('#interactName').textContent()).includes('Bandra Market bus stop'));console.log('PASS',phone?'touch':'desktop','actual on-foot approach from 5m',walked.toFixed(2));
  if(phone)await click(p.locator('#touchInteract'));else await p.keyboard.press('e');
  const route=p.getByRole('button',{name:/Ride to Andheri Office/});await click(route);assert.equal((await snap()).ride,'waiting');const before=b.cash;assert.equal((await snap()).cash,before);
  let board=false,interior=false,alighted=false,charged=false,seenDoor=false,requested=false;
  for(let i=0;i<160;i++){
   await step(12,.1);const s=await snap();
   if(s.ride==='boarding'){board=true;charged=s.cash===before-12;seenDoor=s.bus.hasDoors&&s.bus.door>0}
   if(s.ride==='ride'){board=true;charged ||= s.cash===before-12;const d=Math.hypot(s.camera[0]-s.bus.pos[0],s.camera[2]-s.bus.pos[2]);if(d<2&&!s.playerVisible&&s.bus.hasDoors)interior=true;
    if(!requested&&s.bus.vel>0.5){await click(p.getByRole('button',{name:'Alight at next stop'}));requested=true}
   }
   if(board&&!s.ride){assert(Math.hypot(s.player[0]-s.destination[0],s.player[2]-s.destination[1])<2.6,'not on destination pavement');assert.equal(s.cash,before-12+120);assert(s.commute);assert(s.log.some(x=>x.includes('Rode City Bus 301 to Andheri Office')));alighted=true;break}
  }
  assert(board&&charged&&interior&&alighted&&requested&&seenDoor,{board,charged,interior,alighted,requested,seenDoor});
  assert.deepEqual(errors,[]);console.log('PASS',phone?'touch':'desktop','automatic open-door boarding, actual cabin camera, single ₹12 ticket, next-stop request and safe Andheri pavement alight; no JS errors');await ctx.close()
 }
})().catch(e=>{console.error(e);process.exitCode=1}).finally(async()=>{await browser?.close();server.close()});

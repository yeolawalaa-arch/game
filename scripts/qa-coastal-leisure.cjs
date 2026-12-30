const {chromium}=require('playwright-core'),http=require('http'),fs=require('fs'),path=require('path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.glb':'model/gltf-binary','.jpg':'image/jpeg','.png':'image/png','.json':'application/json','.webmanifest':'application/manifest+json'};
const srv=http.createServer((req,res)=>{let f=path.join(root,decodeURIComponent(new URL(req.url,'http://localhost').pathname));if(f.endsWith('/'))f+='index.html';fs.readFile(f,(err,b)=>{if(err){res.writeHead(404);res.end();return}res.setHeader('Content-Type',types[path.extname(f)]||'application/octet-stream');res.end(b)})});
(async()=>{let browser;try{await new Promise(r=>srv.listen(0,'127.0.0.1',r));browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,args:['--no-sandbox','--use-angle='+ (process.env.QA_ANGLE||'swiftshader'),'--enable-unsafe-swiftshader']});
for(const mobile of [false,true]){
 const ctx=await browser.newContext({viewport:mobile?{width:390,height:844}:{width:1280,height:720},isMobile:mobile,hasTouch:mobile,deviceScaleFactor:1}),p=await ctx.newPage(),errs=[];
 p.on('pageerror',e=>{errs.push(e.message);console.error(e.message)});
 const url='http://127.0.0.1:'+srv.address().port+'/?qa=1&qaManual=1';
 const seed={name:'Coast QA',path:'mid',cash:85000,day:1,time:720,clockMode:'sim',liveDate:'2026-12-30',inside:null,rentals:{},inventory:[],friends:{},log:[],visits:[],energy:55,health:80,mood:60,skill:20,level:1,earned:0,spent:0,debt:0,jobDay:0,chats:0,x:-102.2,z:-46};
 await p.addInitScript(s=>{if(!localStorage.getItem('mumbai-3d-life-v1'))localStorage.setItem('mumbai-3d-life-v1',JSON.stringify(s))},seed);
 const step=(n=4,dt=.04)=>p.evaluate(([n,dt])=>window.__qa.step(n,dt),[n,dt]),state=()=>p.evaluate(()=>JSON.parse(JSON.stringify(window.__qa.state))),report=()=>p.evaluate(()=>window.__mumbaiQA.report());
 const ui=async l=>{await l.waitFor({state:'visible',timeout:60000});if(mobile)await l.tap();else await l.click()};
 const button=n=>ui(p.getByRole('button',{name:n}));
 const ready=async()=>{await p.goto(url,{waitUntil:'commit',timeout:120000});await p.waitForFunction(()=>window.__mumbaiQA&&!document.getElementById('newGame').disabled,undefined,{timeout:180000});await ui(p.locator('#continueGame'));await step()};
 const action=async()=>{if(mobile)await ui(p.locator('#touchInteract'));else await p.keyboard.press('e');await step()};
 const go=async(x,z,yaw=0)=>p.evaluate(([x,z,yaw])=>{const q=window.__qa;q.world.player.g.position.set(x,q.world.indoor?0:.24,z);q.yaw=yaw;q.step(4,.04)},[x,z,yaw]);
 const point=async(id)=>p.evaluate(id=>{const s=window.__qa.world.indoor.room.points.find(s=>s.id===id);if(!s)throw Error('Missing '+id);return [s.x,s.z]},id);
 const walk=async(n)=>{if(!mobile){await p.keyboard.down('w');await step(n);await p.keyboard.up('w')}else{const cd=await ctx.newCDPSession(p),box=await p.locator('#joystick').boundingBox();assert(box);await cd.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:box.x+box.width/2,y:box.y+box.height*.18}]});await step(n);await cd.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await cd.detach()}await step()};
 const approach=async(id,fromZ=-4.4,n=32)=>{const [x,z]=await point(id);await go(x,z+fromZ,fromZ<0?0:Math.PI);const before=(await report()).player;await walk(n);const after=(await report()).player;assert(Math.hypot(after[0]-before[0],after[2]-before[2])>1.2,{id,before,after});assert(Math.hypot(after[0]-x,after[2]-z)<3.05,{id,after,target:[x,z]});await action()};
 await ready();
 // Actual keyboard/touch movement through the seawall gate, not a teleport, then continue on dry sand.
 await go(-102.2,-46,-Math.PI/2);await walk(120);let r=await report();assert(r.player[0]<-108,{player:r.player});assert(r.player[0]>-132);console.log('PASS',mobile?'touch':'desktop','walked onto beach through actual gate',r.player);
 await p.evaluate(()=>{const q=window.__qa;q.world.player.g.position.set(-129,.24,-46);q.yaw=-Math.PI/2;q.step(3,.04)});await walk(105);r=await report();assert(r.player[0]>=-132.001&&r.player[0]<-130,{bounds:r.player});console.log('PASS dry-land boundary',r.player);
 // Phone atlas search and route IDs.
 await go(-111.5,-36);await action();assert(await p.getByRole('heading',{name:'Juhu Beach Chaat & Chai'}).isVisible());await button('Cutting chai · ₹15');assert((await state()).log.some(x=>x.includes('Bought Cutting chai at Juhu Beach Chaat & Chai')));await step(100,.04);
 await ui(p.locator('#mapButton'));await p.locator('#atlasSearch').fill('Juhu');assert(await p.locator('[data-spot=juhuBeach]').count());await ui(p.locator('[data-spot=heritageHotel]'));assert.equal((await state()).waypoint,'heritageHotel');
 // Approach hotel exterior physically, then interact on the marked door.
 await go(-78,-37.4,Math.PI);await walk(34);r=await report();assert(Math.abs(r.player[2]+41.9)<3.25,r.player);await action();assert.equal((await report()).indoor,'heritage-hotel-lobby');
 // Suite access is gated by hotel game check-in.
 await approach('heritage-hotel-lobby-suite');assert(await p.getByRole('heading',{name:'Guest suite · locked'}).isVisible());await button('Back to lobby');
 // Actual approach to reception, then once-only check-in.
 const [rx,rz]=await point('heritage-hotel-lobby-checkin');
 await go(rx+4.4,rz,-Math.PI/2);await walk(35);await action();assert(await p.getByRole('heading',{name:'Sagar Palace · Reception'}).isVisible());
 const before=(await state()).cash;await button(/Check in ·/);assert.equal((await state()).cash,before-2500);assert.equal((await state()).hotelStay.rate,2500);
 await button('Already checked in · no duplicate charge');assert.equal((await state()).cash,before-2500);await button('Walk around lobby');
 // Gym workout is actual time and attribute change once per day.
 await approach('heritage-hotel-lobby-gym');assert(await p.getByRole('heading',{name:'Fitness Club · cardio session'}).isVisible());let e=await state();await button('Start 20-minute workout');let after=await state();assert.equal(after.time,e.time+20);assert.equal(after.hotelStay.gymDay,e.day);assert(after.energy<e.energy&&after.health>e.health);
 const [gx,gz]=await point('heritage-hotel-lobby-gym');await go(gx,gz);await action();let duplicateGym=await state();await button('Start 20-minute workout');assert.equal((await state()).cash,duplicateGym.cash);assert.equal((await state()).time,duplicateGym.time);await button('Leave equipment');
 // Walking to the suite door is required. The room loads via ordinary building entry.
 await approach('heritage-hotel-lobby-suite');assert.equal((await report()).indoor,'heritage-hotel-suite');
 await approach('heritage-hotel-suite-bed');assert(await p.getByRole('heading',{name:'King bed · private guest suite'}).isVisible());e=await state();await button('Rest for 90 min');after=await state();assert(after.hotelStay.rested&&after.energy>e.energy);
 const [bx,bz]=await point('heritage-hotel-suite-bed');await go(bx,bz);await action();let duplicateRest=await state();await button('Rest for 90 min');assert.equal((await state()).time,duplicateRest.time);await button('Sleep until morning');after=await state();assert.equal(after.day,2);assert(after.hotelStay.slept);assert(after.time>=480&&after.time<=481,after.time);assert.equal((await report()).indoor,'heritage-hotel-suite');
 // Save/reload in occupied suite and return to lobby, then street.
 await ready();assert.equal((await report()).indoor,'heritage-hotel-suite');assert((await state()).hotelStay.slept);
 await approach('heritage-hotel-suite-exit',4.4,35);assert.equal((await report()).indoor,'heritage-hotel-lobby');
 await approach('heritage-hotel-lobby-exit',4.4,35);assert.equal((await report()).indoor,null);r=await report();assert(Math.hypot(r.player[0]+78,r.player[2]+41.9)<2.5,r.player);assert.equal(r.assets.errors.length,0);
 const sweep=await p.evaluate(()=>window.__mumbaiQA.sweep());assert.equal(sweep.failureCount,0,JSON.stringify(sweep.failures));assert.deepEqual(errs,[]);
 const profile=await p.evaluate(()=>{const q=window.__qa,dt=.016,vals=[];for(let j=0;j<30;j++){let k=performance.now();q.step(1,dt);vals.push(performance.now()-k)}q.render();vals.sort((a,b)=>a-b);return {median:vals[15],draws:q.renderer.info.render.calls,triangles:q.renderer.info.render.triangles}});
 console.log('PASS',mobile?'390×844 touch':'desktop','route, exterior and door approaches, check-in/duplicate, gym + time + stamina, guest room rest/sleep/save/reload/exit; camera',sweep.samples,'performance sample',JSON.stringify(profile));await ctx.close();
}
}finally{await browser?.close();srv.close()}})().catch(e=>{console.error(e);process.exitCode=1});

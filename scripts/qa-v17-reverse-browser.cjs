const {chromium}=require('playwright-core'),http=require('http'),fs=require('fs'),path=require('path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),server=http.createServer((req,res)=>{let f=path.join(root,decodeURIComponent(new URL(req.url,'http://localhost').pathname));if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,b)=>{if(e){res.writeHead(404);res.end();return}res.setHeader('Content-Type',{'.html':'text/html','.js':'text/javascript','.css':'text/css','.glb':'model/gltf-binary','.jpg':'image/jpeg','.png':'image/png','.json':'application/json'}[path.extname(f)]||'application/octet-stream');res.end(b)})});
(async()=>{let browser;try{await new Promise(r=>server.listen(0,'127.0.0.1',r));browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 for(const mobile of [false,true]){
  const ctx=await browser.newContext({viewport:mobile?{width:390,height:844}:{width:1280,height:720},isMobile:mobile,hasTouch:mobile,deviceScaleFactor:1}),p=await ctx.newPage(),errs=[];
  p.on('pageerror',e=>{errs.push(e.message);console.error(e.message)});await p.goto('http://127.0.0.1:'+server.address().port+'/?qa=1&qaManual=1',{waitUntil:'commit',timeout:120000});await p.waitForFunction(()=>window.__mumbaiQA&&!document.getElementById('newGame').disabled,undefined,{timeout:180000});
  const click=async l=>{await l.waitFor({state:'visible',timeout:30000});if(mobile)await l.tap();else await l.click()},step=(n=5)=>p.evaluate(n=>window.__qa.step(n,.04),n);
  const gear=(name)=>click(p.getByRole('button',{name}));const drive=()=>mobile?click(p.locator('#driveButton')):p.keyboard.press('f');
  await click(p.locator('#newGame'));await p.evaluate(()=>{const q=window.__qa,c=q.world.vehicles.find(v=>v.id==='car-mid');q.world.player.g.position.set(c.g.position.x,.24,c.g.position.z-2.8);q.step(4,.04)});await drive();await step(50);
  const lane=()=>p.evaluate(()=>{const q=window.__qa,c=q.driving;if(!c)throw Error('No driven vehicle');c.g.position.set(20,.045,-2.65);c.heading=Math.PI/2;c.g.rotation.y=c.heading;q.step(5,.04)});
  await lane();
  const snap=()=>p.evaluate(()=>{const q=window.__qa,c=q.driving,reverse=[],tail=[];c?.g.traverse(o=>{if(!o.isMesh||Array.isArray(o.material))return;if(/Clear rear light/.test(o.material.name||''))reverse.push(o.material.emissiveIntensity);if(/Red LED/.test(o.material.name||''))tail.push(o.material.emissiveIntensity)});return {id:c?.id,position:c?.g.position.toArray(),heading:c?.heading,speed:q.driveSpeed,gear:q.driveGear,dash:document.getElementById('vpGear').textContent,shownSpeed:+document.getElementById('vpSpeed').textContent,reverse,tail,acc:document.getElementById('touchSprint').textContent}});
  let a=await snap();assert.equal(a.gear,'D');assert.equal(a.dash,'D');assert.equal(a.speed,0);
  if(!mobile){
   // Original familiar W/S is retained. Opposite input must stop for a full frame before moving backwards.
   await p.keyboard.down('w');await step(25);await p.keyboard.up('w');let f=await snap();assert(f.speed>2&&f.position[0]>a.position[0]);await drive();assert((await snap()).id);assert(/Stop the vehicle/.test(await p.locator('#notify').textContent()));
   await gear('Select reverse gear');assert.equal((await snap()).gear,'D');assert(/Stop completely/.test(await p.locator('#notify').textContent()));
   await p.keyboard.down('s');const frames=await p.evaluate(()=>{const q=window.__qa,rows=[];for(let i=0;i<55;i++){q.step(1,.04);rows.push([q.driveSpeed,q.driveGear,q.driving.g.position.x])}return rows});await p.keyboard.up('s');
   const idx=frames.findIndex(v=>v[0]<-.01);assert(idx>0,JSON.stringify(frames));assert.equal(frames[idx-1][0],0);assert.equal(frames[idx-1][1],'D');assert.equal(frames[idx][1],'R');let r=await snap();assert(r.speed<-.5&&r.position[0]<frames[idx-1][2]-.4&&r.dash==='R',JSON.stringify({frames,r}));assert(r.reverse.length&&r.reverse.every(x=>x>2));
   await lane();let h=await snap();await p.keyboard.down('s');await p.keyboard.down('a');await step(8);await p.keyboard.up('a');await p.keyboard.up('s');let turn=await snap();assert(turn.heading<h.heading-.015,'Reverse steering sign did not change correctly '+JSON.stringify({h,turn}));
   await p.keyboard.down('Space');await step(24);await p.keyboard.up('Space');await step(6);let stopped=await snap();assert.equal(stopped.speed,0);assert.equal(stopped.gear,'R');assert.equal(stopped.dash,'R');assert(stopped.reverse.every(x=>x>2));
   await gear('Select forward gear');let d=await snap();assert.equal(d.gear,'D');assert.equal(d.dash,'D');assert(d.reverse.every(x=>x<.2));
   // Even a slowly moving vehicle can no longer be exited during its animation.
   await p.keyboard.down('w');await step(4);await p.keyboard.up('w');let slow=await snap();assert(slow.speed>.12&&slow.speed<1.2,JSON.stringify(slow));await drive();assert((await snap()).id);assert(/Stop the vehicle/.test(await p.locator('#notify').textContent()));
   await p.keyboard.down('Space');await step(8);await p.keyboard.up('Space');await step(5);await drive();await step(50);assert.equal((await snap()).id,undefined);
   console.log('PASS desktop W/S forward/reverse shift-through-zero, reverse heading/light/dashboard, moving shift+exit guarded, Space brake, safe exit');
  } else {
   const cd=await ctx.newCDPSession(p),center=async id=>{const q=await p.locator(id).boundingBox();assert(q&&q.width>=44);return{x:q.x+q.width/2,y:q.y+q.height/2}},touchStart=points=>cd.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:points}),touchEnd=()=>cd.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
   await gear('Select reverse gear');let r=await snap();assert.equal(r.gear,'R');assert.equal(r.dash,'R');assert.equal(r.acc,'Reverse');assert(r.reverse.length&&r.reverse.every(x=>x>2));
   await touchStart([await center('#touchSprint')]);await step(38);await touchEnd();r=await snap();assert(r.speed<-.5&&r.position[0]<a.position[0]-.6&&r.dash==='R',JSON.stringify(r));await drive();assert((await snap()).id);
   await gear('Select forward gear');assert.equal((await snap()).gear,'R');assert(/Stop completely/.test(await p.locator('#notify').textContent()));
   await lane();const h=await snap(),j=await p.locator('#joystick').boundingBox();await touchStart([{...(await center('#touchSprint')),id:1},{x:j.x+j.width*.17,y:j.y+j.height/2,id:2}]);await step(8);await touchEnd();let turn=await snap();assert(turn.heading<h.heading-.01,'Touch reverse steering sign incorrect '+JSON.stringify({h,turn}));
   await touchStart([await center('#touchJump')]);await step(30);let brake=await snap();assert.equal(brake.speed,0);assert.equal(brake.dash,'R');assert(brake.tail.some(x=>x>2));await touchEnd();await step(5);
   await gear('Select forward gear');let d=await snap();assert.equal(d.gear,'D');assert.equal(d.dash,'D');assert.equal(d.acc,'Accelerate');assert(d.reverse.every(x=>x<.2));
   await lane();const start=await snap();await touchStart([await center('#touchSprint')]);await step(22);await touchEnd();let d2=await snap();assert(d2.speed>0&&d2.position[0]>start.position[0]+.3);
   await touchStart([await center('#touchJump')]);await step(25);await touchEnd();await step(5);assert.equal((await snap()).speed,0);
   // Landscape/portrait controls remain entirely on-screen with no new gear/pedal overlaps.
   await p.setViewportSize({width:844,height:390});await step(6);
   const bounds=await p.evaluate(()=>{let a=[...document.querySelectorAll('.vp-gears button,#touchSprint,#touchJump,#driveButton')].map(e=>{const r=e.getBoundingClientRect();return {id:e.id||e.dataset.drive,x:r.x,y:r.y,w:r.width,h:r.height}});return {w:innerWidth,h:innerHeight,a}});
   assert(bounds.a.every(r=>r.w>=30&&r.h>=30&&r.x>=0&&r.y>=0&&r.x+r.w<=bounds.w+1&&r.y+r.h<=bounds.h+1),JSON.stringify(bounds));
   const overlap=(a,b)=>a.x<b.x+b.w&&b.x<a.x+a.w&&a.y<b.y+b.h&&b.y<a.y+a.h;assert(!bounds.a.slice(0,2).some(a=>bounds.a.slice(2).some(b=>overlap(a,b))),JSON.stringify(bounds));
   await drive();await step(50);assert.equal((await snap()).id,undefined);assert.equal(await p.locator('#touchSprint').textContent(),'Sprint');await cd.detach();
   console.log('PASS 390x844 actual touch R/D selector, reverse/forward accelerators, dual-touch steering, brake lights/stop, moving shift+exit guarded, 844x390 controls, safe exit');
  }
  assert.deepEqual(errs,[]);await ctx.close();
 }
}finally{await browser?.close();server.close()}})().catch(e=>{console.error(e);process.exitCode=1});

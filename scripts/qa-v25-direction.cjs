const {chromium}=require('playwright-core'),http=require('http'),fs=require('fs'),path=require('path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.glb':'model/gltf-binary','.jpg':'image/jpeg','.png':'image/png','.json':'application/json','.webmanifest':'application/manifest+json'};
const server=http.createServer((req,res)=>{let f=path.join(root,decodeURIComponent(new URL(req.url,'http://localhost').pathname));if(f.endsWith('/'))f+='index.html';fs.readFile(f,(err,b)=>{if(err){res.writeHead(404);res.end();return}res.setHeader('Content-Type',types[path.extname(f)]||'application/octet-stream');res.end(b)})});let browser;
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const url=process.env.BASE_URL||'http://127.0.0.1:'+server.address().port+'/?qa=1&qaManual=1';browser=await chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,args:['--enable-webgl','--use-angle=metal']});
for(const phone of [false,true]){
 const ctx=await browser.newContext({viewport:phone?{width:390,height:844}:{width:1280,height:800},isMobile:phone,hasTouch:phone,deviceScaleFactor:1}),p=await ctx.newPage(),errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto(url,{waitUntil:'commit',timeout:90000});await p.waitForFunction(()=>window.__mumbaiQA&&!document.getElementById('newGame').disabled,undefined,{timeout:120000});const click=async l=>{await l.waitFor({state:'visible',timeout:60000});if(phone)await l.tap();else await l.click()};await click(p.locator('#newGame'));
 const cd=phone?await ctx.newCDPSession(p):null;
 for(const angle of [0,Math.PI/2,Math.PI]){
  for(const [key,sign] of phone?[['touchR',1],['touchL',-1]]:[['ArrowRight',1],['ArrowLeft',-1],['d',1],['a',-1]]){
   await p.evaluate(a=>{const q=window.__qa;q.world.player.g.position.set(0,.24,0);q.yaw=a;q.step(10,.04);q.render();q.camera.updateMatrixWorld(true)},angle);
   const before=await p.evaluate(()=>{const q=window.__qa;return {pos:q.world.player.g.position.toArray(),right:[q.camera.matrixWorld.elements[0],q.camera.matrixWorld.elements[2]]}});
   if(phone){const b=await p.locator('#joystick').boundingBox();await cd.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:b.x+b.width*(sign>0?.83:.17),y:b.y+b.height/2}]});await p.evaluate(()=>window.__qa.step(18,.04));await cd.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})}else{await p.keyboard.down(key);await p.evaluate(()=>window.__qa.step(18,.04));await p.keyboard.up(key)}
   const end=await p.evaluate(()=>window.__qa.world.player.g.position.toArray());const dx=end[0]-before.pos[0],dz=end[2]-before.pos[2],dot=dx*before.right[0]+dz*before.right[1];assert(sign*dot>.15,JSON.stringify({angle,key,sign,dot,dx,dz,before,end}));
  }
 }
 console.log('PASS',phone?'touch joystick':'ArrowLeft/Right and A/D','screen-relative right/left at yaw 0, 90, 180 degrees');
 await p.evaluate(()=>window.__qa.step(4,.04));await click(p.locator('#mapButton'));await click(p.getByRole('button',{name:'Real Marine Drive district',exact:true}));await click(p.getByRole('button',{name:'Enter real mapped Marine Drive district',exact:true}));await p.waitForFunction(()=>window.__qa.colabaActive&&!document.getElementById('colabaPortalStatus'),undefined,{timeout:90000});const f=p.frames().find(f=>f.url().includes('/marine-map/index.html'));assert(f);await f.waitForFunction(()=>window.__geoQA?.().walkerReady);await click(f.locator('#freeWalk'));const initial=await f.evaluate(()=>window.__geoQA());
 // Rotate the free-walk camera twice; measure signed lateral movement in a physically permitted direction.
 let tested=0;
 for(const [key,role,sign] of [['ArrowRight','east',1],['ArrowLeft','west',-1]]){
  const a=await f.evaluate(()=>window.__geoQA());if(phone){const b=await f.locator('[data-walk='+role+']').boundingBox();await cd.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:b.x+b.width/2,y:b.y+b.height/2}]});await p.waitForTimeout(700);await cd.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})}else{await f.locator('body').focus();await p.keyboard.down(key);await p.waitForTimeout(700);await p.keyboard.up(key)}const b=await f.evaluate(()=>window.__geoQA());const dx=b.marker[0]-a.marker[0],dz=b.marker[1]-a.marker[1],dot=dx*(-Math.cos(a.freeCameraYaw))+dz*Math.sin(a.freeCameraYaw);if(b.freeDistance-a.freeDistance>.12){assert(sign*dot>0,JSON.stringify({a,b,dot}));tested++}assert.equal(a.freeCameraYaw,b.freeCameraYaw);assert(b.freeWalkable);
 }
 assert(tested>0);console.log('PASS mapped free walking obeys camera-relative lateral direction without rotating camera');
 await click(p.locator('#colabaPortalReturn'));assert(!await p.evaluate(()=>window.__qa.colabaActive));assert.deepEqual(errs,[]);await cd?.detach();await ctx.close();
}
})().catch(e=>{console.error(e);process.exitCode=1}).finally(async()=>{await browser?.close();server.close()});

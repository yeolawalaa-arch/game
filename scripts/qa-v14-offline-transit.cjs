const {chromium}=require('playwright-core'),http=require('http'),fs=require('fs'),path=require('path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'), types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.glb':'model/gltf-binary','.jpg':'image/jpeg','.png':'image/png','.webp':'image/webp','.json':'application/json','.webmanifest':'application/manifest+json'};
const server=http.createServer((req,res)=>{let f=path.join(root,decodeURIComponent(new URL(req.url,'http://localhost').pathname));if(f.endsWith('/'))f+='index.html';fs.readFile(f,(err,b)=>{if(err){res.writeHead(404);res.end();return}res.setHeader('Content-Type',types[path.extname(f)]||'application/octet-stream');res.end(b)})});
let browser;
(async()=>{
 await new Promise(r=>server.listen(8998,'127.0.0.1',r));
 const executablePath=process.env.CHROME_PATH||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
 browser=await chromium.launch({executablePath,headless:true,args:['--no-sandbox','--disable-dev-shm-usage','--enable-unsafe-swiftshader','--use-angle=swiftshader']});
 const ctx=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:1}),p=await ctx.newPage(),errors=[];
 p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
 const url='http://127.0.0.1:8998/?qa=1&qaManual=1',ready=()=>p.waitForFunction(()=>document.getElementById('newGame')&&!document.getElementById('newGame').disabled&&!!window.__mumbaiQA,undefined,{timeout:180000});
 const ui=async loc=>{await loc.waitFor({state:'visible',timeout:60000});await loc.evaluate(e=>{if(e.disabled)throw Error('disabled');e.click()})};
 const step=async(n=3,dt=.04)=>p.evaluate(([n,dt])=>window.__qa.step(n,dt),[n,dt]);
 const report=()=>p.evaluate(()=>window.__mumbaiQA.report());
 const state=()=>p.evaluate(()=>JSON.parse(JSON.stringify(window.__qa.state)));
 await p.goto(url,{waitUntil:'commit',timeout:120000});await ready();console.log('READY');
 await ui(p.locator('#offlineStart'));await p.getByRole('button',{name:'Download offline pack'}).waitFor({timeout:60000});
 await ui(p.getByRole('button',{name:'Download offline pack'}));await p.getByRole('button',{name:'Remove offline pack'}).waitFor({timeout:120000});
 const release=JSON.parse(fs.readFileSync(path.join(root,'offline-files.json'))).find(s=>s.startsWith('bundle.js?v=')).split('=')[1];const marker=await p.evaluate(async release=>{const c=await caches.open('mumbai-offline-'+release);return (await c.keys()).length},release);
 assert.equal(marker,JSON.parse(fs.readFileSync(path.join(root,'offline-files.json'))).length+1);console.log('PASS complete offline pack',marker);
 await ui(p.getByRole('button',{name:'Back',exact:true}));await ui(p.locator('#newGame'));await step();
 const r=await report();assert.equal(r.assets.loaded.length,30);assert.deepEqual(r.assets.errors,[]);
 // Use the actual in-game phone tile, then route toward the bus stop.
 await ui(p.locator('#phoneButton'));await ui(p.locator('[data-app=transit]'));
 assert.equal(await p.locator('[data-transit-id]').count(),15);assert.equal(await p.locator('[data-transit-id^=auto]').count(),6);assert(await p.getByText(/Bus 301/).count()>0);assert(await p.getByText(/Metro/).count()>0);
 await ui(p.locator('[data-transit-id=busBandra]'));assert.equal((await state()).waypoint,'busBandra');console.log('PASS live bus/local/metro/ferry directory and waypoint');
 // Touch coordinates are actual browser pointer dispatches, not direct QA methods.
 await p.evaluate(()=>{const q=window.__qa;q.world.player.g.position.set(43,.24,-3.2);q.yaw=0;q.step(3,.04)});
 let cdp=await ctx.newCDPSession(p);const center=async id=>{const b=await p.locator(id).boundingBox();assert(b&&b.width>=44);return{x:b.x+b.width/2,y:b.y+b.height/2}};
 const jump=await center('#touchJump'),base=(await report()).player[1];await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[jump]});await step(5);await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});assert((await report()).player[1]>base+.15);await step(30);assert(Math.abs((await report()).player[1]-base)<.2);console.log('PASS physical emulated touchscreen Jump and landing');
 const j=await center('#joystick'),sprint=await center('#touchSprint');const b0=(await report()).player;
 await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{...j,x:j.x+22,id:1}]});await step(15);await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
 const b1=(await report()).player;
 await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{...j,x:j.x+22,id:1},{...sprint,id:2}]});await step(15);await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});const b2=(await report()).player;
 const dist=(a,b)=>Math.hypot(a[0]-b[0],a[2]-b[2]);assert(dist(b1,b2)>dist(b0,b1)*1.25,[b0,b1,b2]);await step(8);assert(dist(b2,(await report()).player)<.001);console.log('PASS dual-touch sprint and release',dist(b0,b1),dist(b1,b2));
 await ui(p.locator('#pause'));await ui(p.getByRole('button',{name:'Save game'}));
 const before=await state();await ctx.setOffline(true);await p.reload({waitUntil:'commit',timeout:60000});await ready();assert.equal((await report()).assets.loaded.length,30);
 await ui(p.locator('#continueGame'));await step();assert.equal((await state()).cash,before.cash);assert.equal((await state()).waypoint,before.waypoint);console.log('PASS offline launch, all models and saved life restored');
 await ctx.setOffline(false);
 await ui(p.locator('#pause'));await ui(p.getByRole('button',{name:'Offline play'}));await ui(p.getByRole('button',{name:'Remove offline pack'}));await p.getByRole('button',{name:'Download offline pack'}).waitFor({timeout:30000});
 assert.deepEqual(errors,[]);console.log('PASS remove pack; no game JavaScript errors');
 await ctx.close();
 // Desktop entry point and NAAW link retained.
 const desktop=await browser.newPage({viewport:{width:1280,height:720}});desktop.on('pageerror',e=>errors.push(e.message));await desktop.goto(url,{waitUntil:'commit',timeout:60000});await desktop.waitForFunction(()=>!document.getElementById('newGame').disabled&&!!window.__mumbaiQA,undefined,{timeout:120000});await desktop.locator('#newGame').evaluate(e=>e.click());await desktop.evaluate(()=>window.__qa.step(2,.04));await desktop.locator('#phoneButton').evaluate(e=>e.click());assert.equal(await desktop.locator("a[aria-label='NAAW official website']").getAttribute('href'),'https://wearnaaw.com/');assert.deepEqual(errors,[]);console.log('PASS desktop boot, mobile and desktop NAAW integration unchanged');
})().catch(e=>{console.error(e);process.exitCode=1}).finally(async()=>{await browser?.close();server.close()});

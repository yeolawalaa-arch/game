const {chromium}=require('playwright-core'),http=require('http'),fs=require('fs'),path=require('path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.glb':'model/gltf-binary','.jpg':'image/jpeg','.png':'image/png','.json':'application/json','.webmanifest':'application/manifest+json'};
const server=http.createServer((req,res)=>{let f=path.join(root,decodeURIComponent(new URL(req.url,'http://localhost').pathname));if(f.endsWith('/'))f+='index.html';fs.readFile(f,(err,b)=>{if(err){res.writeHead(404);res.end();return}res.setHeader('Content-Type',types[path.extname(f)]||'application/octet-stream');res.end(b)})});let browser;
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const url=process.env.BASE_URL||'http://127.0.0.1:'+server.address().port+'/?qa=1&qaManual=1';browser=await chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,args:['--enable-webgl','--use-angle=metal']});
for(const phone of [false,true]){
 const ctx=await browser.newContext({viewport:phone?{width:390,height:844}:{width:1280,height:800},isMobile:phone,hasTouch:phone,deviceScaleFactor:1}),p=await ctx.newPage(),errs=[];p.on('pageerror',e=>errs.push(e.message));
 const click=async l=>{await l.waitFor({state:'visible',timeout:60000});if(phone)await l.tap();else await l.click()};
 await p.goto(url,{waitUntil:'commit',timeout:90000});await p.waitForFunction(()=>window.__mumbaiQA&&!document.getElementById('newGame').disabled,undefined,{timeout:120000});await click(p.locator('#newGame'));await p.evaluate(()=>window.__qa.step(3,.04));
 const clockAt=async(t,x,z)=>p.evaluate(([t,x,z])=>{const q=window.__qa;q.state.time=t;q.world.player.g.position.set(x,.24,z);q.step(5,.04)},[t,x,z]);
 for(const [t,id,x,z] of [[0,'naawSneakers',-25,-10.4],[180,'naawExperience',52,-10.4],[1439,'naawSneakers',-25,-10.4],[720,'naawExperience',52,-10.4]]){
  await clockAt(t,x,z);assert((await p.locator('#interactName').textContent()).includes('NAAW')); if(phone)await click(p.locator('#touchInteract'));else await p.keyboard.press('e');assert.equal(await p.evaluate(()=>window.__mumbaiQA.report().indoor),id);
  const staff=await p.evaluate(()=>window.__qa.world.indoor.room.points.some(x=>['counter','browse','catalog','experience'].includes(x.kind))); assert(staff);
  if(t===0){
   const before=await p.evaluate(()=>({cash:window.__qa.state.cash,spent:window.__qa.state.spent,inventory:window.__qa.state.inventory.length}));
   await p.evaluate(()=>{const q=window.__qa,point=q.world.indoor.room.points.find(x=>['counter','browse'].includes(x.kind));if(!point)throw Error('No checkout');q.world.player.g.position.set(point.x,0,point.z);q.step(5,.04)});
   if(phone)await click(p.locator('#touchInteract'));else await p.keyboard.press('e');await click(p.locator('.shoe-card').first());await click(p.locator('#inspectBuy'));
   const after=await p.evaluate(()=>({spent:window.__qa.state.spent,inventory:window.__qa.state.inventory.length,last:window.__qa.state.inventory.at(-1)}));assert.equal(after.inventory,before.inventory+1);assert.equal(after.spent,before.spent+3299);assert(after.last.equipped&&after.last.label==='NAAW Zari Red');
  }
  // Actual inside exit interaction, not mutating save state or forcing outdoor mode.
  await p.evaluate(()=>{const q=window.__qa,point=q.world.indoor.room.points.find(x=>x.kind==='exit');q.world.player.g.position.set(point.x,0,point.z);q.step(5,.04)});
  if(phone)await click(p.locator('#touchInteract'));else await p.keyboard.press('e');assert(!await p.evaluate(()=>window.__mumbaiQA.report().indoor));
 }
 await clockAt(180,-66,-10.6);if(phone)await click(p.locator('#touchInteract'));else await p.keyboard.press('e');assert(!await p.evaluate(()=>window.__mumbaiQA.report().indoor));assert((await p.locator('#modalContent').textContent()).includes('Closed right now'));await click(p.getByRole('button',{name:'Back to street'}));
 await click(p.locator('#phoneButton'));await click(p.locator('[data-app=commerce]'));await p.locator('#commerceSearch').fill('NAAW');assert((await p.locator('.commerce-card').allTextContents()).filter(x=>x.includes('Open 24/7')).length>=2);assert.deepEqual(errs,[]);console.log('PASS',phone?'touch':'desktop','midnight, 03:00, 23:59 and noon both NAAW physical entries/exit and midnight shoe checkout, non-NAAW cafe remains closed, directory 24/7');
 await ctx.close();
}
})().catch(e=>{console.error(e);process.exitCode=1}).finally(async()=>{await browser?.close();server.close()});

const {chromium}=require('playwright-core'),http=require('http'),fs=require('fs'),path=require('path'),assert=require('assert');
const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.glb':'model/gltf-binary','.jpg':'image/jpeg','.png':'image/png','.webp':'image/webp','.json':'application/json'};
const server=http.createServer((req,res)=>{let f=path.join(__dirname,'..',decodeURIComponent(new URL(req.url,'http://localhost').pathname));if(f.endsWith('/'))f+='index.html';fs.readFile(f,(err,b)=>{if(err){res.writeHead(404);res.end();return}res.setHeader('Content-Type',types[path.extname(f)]||'application/octet-stream');res.end(b)})});
let browser;const errors=[];const check=(l,v)=>console.log('PASS',l,JSON.stringify(v??true));
(async()=>{await new Promise(r=>server.listen(8931,'127.0.0.1',r));const sc=(await import('@sparticuz/chromium')).default;browser=await chromium.launch({executablePath:await sc.executablePath(),args:[...sc.args,'--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const p=await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:1,isMobile:true,hasTouch:true});
p.on('pageerror',e=>{console.log('JS ERROR',e.message);errors.push(e.message)});p.on('response',r=>{if(r.status()>=400&&r.url().includes('/assets/'))errors.push(r.status()+' '+r.url())});
const seed={name:'QA Tester',path:'mid',cash:85000,day:1,time:720,clockMode:'sim',liveDate:'2026-12-28',inside:null,rentals:{},inventory:[],friends:{},log:[],visits:[],energy:85,health:85,mood:80,skill:20,level:1,earned:0,spent:0,debt:0,jobDay:0,chats:0,x:138,z:-10.4};
await p.addInitScript(s=>localStorage.setItem('mumbai-3d-life-v1',JSON.stringify(s)),seed);
await p.goto('http://127.0.0.1:8931/?qa=1&qaManual=1',{waitUntil:'domcontentloaded',timeout:90000});await p.locator('#continueGame').click({timeout:120000});await p.waitForFunction(()=>!!window.__mumbaiQA,{timeout:120000});
const step=()=>p.evaluate(()=>window.__qa.step(2,1/60));
await step();const r=await p.evaluate(()=>window.__mumbaiQA.report());assert.equal(r.assets.loaded.length,30);assert.equal(r.assets.errors.length,0);assert(r.quality.phone);check('Mobile assets',r.assets.loaded.length);
const sw=await p.evaluate(()=>window.__mumbaiQA.sweep());assert.equal(sw.failureCount,0,JSON.stringify(sw));check('Collision/camera sweep',sw.samples);
await p.locator('#mapButton').tap();assert(await p.getByRole('button',{name:/Strike City Gaming Zone/}).isVisible());await p.getByRole('button',{name:/Strike City Gaming Zone/}).tap();check('Map destination present');
async function goSpot(id){await p.evaluate(id=>{const q=window.__qa,sp=q.world.indoor?q.world.indoor.room.points.find(s=>s.id===id):q.world.stores.find(s=>s.id===id);if(!sp)throw Error(id);q.world.player.g.position.set(sp.x,q.world.indoor?0:.24,sp.z);q.step(3,1/60)},id);await step()}
await goSpot('strikeCity');console.log('near',await p.locator('#interactName').innerText());await p.keyboard.press('e');assert.equal(await p.evaluate(()=>window.__qa.world.indoor?.id),'strikeCity');check('Enter arcade');

await goSpot('strikeCity-bowling');console.log('bowling near',await p.locator('#interactName').innerText());await p.keyboard.press('e');await p.getByRole('button',{name:/Play ten-pin bowling/}).tap();assert(await p.locator('#ml-arcade').isVisible());assert.equal(await p.evaluate(()=>window.__qa.state.cash),84820);check('Bowling ticket charged exactly once');
await p.locator('#ml-arcade .roll').tap();const bowl=await p.evaluate(()=>window.__qa.arcade.step(3.8));assert(bowl.rolls.length>0,JSON.stringify(bowl));check('Bowling roll input',bowl);
await p.getByRole('button',{name:'Leave arcade'}).tap();assert.equal(await p.locator('#ml-arcade').count(),0);check('Bowling exit');
await goSpot('strikeCity-hoops');await p.keyboard.press('e');await p.getByRole('button',{name:/Play basketball challenge/}).tap();assert.equal(await p.evaluate(()=>window.__qa.state.cash),84760);check('Basketball ticket charged exactly once');
await p.locator('#ml-hoops .shoot').tap();const hoop=await p.evaluate(()=>window.__qa.arcade.step(4));assert(hoop.attempts===1);check('Basketball shot',hoop);await p.keyboard.press('Escape');await p.waitForFunction(()=>!document.getElementById('ml-hoops'),{timeout:20000});check('Basketball exit');
await goSpot('strikeCity-exit');await p.keyboard.press('e');assert.equal(await p.evaluate(()=>window.__qa.world.indoor?.id),undefined);check('Return to street');
await goSpot('naawExperience');await p.keyboard.press('e');assert.equal(await p.evaluate(()=>window.__qa.world.indoor?.id),'naawExperience');check('NAAW Experience room open');
await goSpot('naawExperience-experience');console.log('experience near',await p.locator('#interactName').innerText());await p.keyboard.press('e');await p.getByRole('button',{name:'Official catalog'}).tap();assert.equal(await p.locator('.catalog-photo').count(),10);await p.locator('.catalog-photo').first().evaluate(e=>e.decode());check('All 10 official product cards present');
assert(!errors.length,errors.join('; '));console.log('FINAL PASS');
})().catch(e=>{console.error('FAIL',e);process.exitCode=1}).finally(async()=>{await browser?.close();server.close()})

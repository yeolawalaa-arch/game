const {chromium}=require('playwright-core'),http=require('http'),fs=require('fs'),path=require('path'),assert=require('assert');
const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.glb':'model/gltf-binary','.jpg':'image/jpeg','.png':'image/png','.json':'application/json'};
const server=http.createServer((req,res)=>{let f=path.join(__dirname,'..',decodeURIComponent(new URL(req.url,'http://localhost').pathname));if(f.endsWith('/'))f+='index.html';fs.readFile(f,(err,b)=>{if(err){res.writeHead(404);res.end();return}res.setHeader('Content-Type',types[path.extname(f)]||'application/octet-stream');res.end(b)})});
const errors=[];let browser;const pass=(s,r=true)=>console.log('PASS',s,JSON.stringify(r));
(async()=>{
await new Promise(r=>server.listen(8957,'127.0.0.1',r));const sc=(await import('@sparticuz/chromium')).default;browser=await chromium.launch({executablePath:await sc.executablePath(),args:[...sc.args,'--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const p=await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:1,isMobile:true,hasTouch:true});p.on('pageerror',e=>{console.log('JS ERROR',e.message);errors.push(e.message)});p.on('response',r=>{if(r.status()>=400&&r.url().includes('/assets/'))errors.push(r.status()+' '+r.url())});
const seed={name:'QA Tester',path:'mid',cash:85000,day:1,time:720,clockMode:'sim',liveDate:'2026-12-29',inside:null,rentals:{},inventory:[],friends:{},log:[],visits:[],energy:85,health:43,mood:80,skill:20,level:1,earned:0,spent:0,debt:0,jobDay:0,chats:0,x:43,z:-40.3,law:{next:2,resolved:0,cases:[{id:1,day:1,vehicle:'Taxi',description:'Collision with another vehicle',amount:1500,paid:0,status:'reported',heard:false}]}};
await p.addInitScript(s=>localStorage.setItem('mumbai-3d-life-v1',JSON.stringify(s)),seed);
await p.goto('http://127.0.0.1:8957/?qa=1&qaManual=1',{waitUntil:'commit',timeout:180000});
await p.locator('#continueGame').click({timeout:240000});await p.waitForFunction(()=>!!window.__mumbaiQA,undefined,{timeout:120000});const step=()=>p.evaluate(()=>window.__qa.step(2,1/60));const state=()=>p.evaluate(()=>window.__qa.state);const report=()=>p.evaluate(()=>window.__mumbaiQA.report());const close=async()=>{await p.keyboard.press('Escape');await step()};
const ui=async l=>{await l.waitFor({state:'visible',timeout:60000});await l.evaluate(e=>{if(e.disabled)throw Error('disabled control');e.click()})};
const action=()=>ui(p.locator('#touchInteract')),button=n=>ui(p.getByRole('button',{name:n}));
async function go(x,z){await p.evaluate(([x,z])=>{let q=window.__qa;q.world.player.g.position.set(x,q.world.indoor?0:.24,z);q.step(3,1/60)},[x,z]);await step()}
async function point(id){const a=await p.evaluate(id=>{const s=window.__qa.world.indoor.room.points.find(s=>s.id===id);return [s.x,s.z]},id);await go(...a)}
await step();
let r=await report();assert(r.quality.phone);assert.equal(r.assets.errors.length,0);pass('Mobile viewport with assets',r.assets.loaded.length);

await go(43,-40.3);console.log('near',await p.locator('#interactName').innerText());await action();assert.equal((await report()).indoor,'police-reception');pass('Actual police entrance');
await point('police-reception-reports');await action();await button(/#1 · Collision/);let cash=(await state()).cash;
await button(/Pay instalment/);assert.equal((await state()).cash,cash-250);assert.equal((await state()).law.cases[0].paid,250);pass('Police instalment paid');
await button('Mark court for a hearing');await step();r=await report();assert.equal(r.indoor,null);assert(Math.hypot(r.player[0]-43,r.player[2]+40.3)<3);assert.equal((await state()).waypoint,'districtCourt');pass('Police exit and court waypoint');
await go(66,-38.3);await action();assert.equal((await report()).indoor,'court-hearing');pass('Actual court entrance');
await point('court-hearing-lawyer');await action();await button(/#1 · Collision/);assert(!(await p.getByRole('button',{name:/Pay ₹/}).isVisible()));await button('Back to case list');await button('Back');pass('Lawyer advice');
await point('court-hearing-hearing');await action();await button(/#1 · Collision/);await button(/Attend fictional hearing/);assert((await state()).law.cases[0].heard);await button(/Pay ₹1,250/);assert.equal((await state()).cash,cash-1500);assert.equal((await state()).law.cases[0].status,'closed');await button('Back');pass('Court hearing settles incident');
await point('court-hearing-exit');await action();await step();r=await report();assert.equal(r.indoor,null);assert(Math.hypot(r.player[0]-66,r.player[2]+38.3)<3);pass('Court exit');
assert(!errors.length,errors.join('; '));console.log('FINAL PASS');
})().catch(e=>{console.error('FAIL',e);process.exitCode=1}).finally(async()=>{await browser?.close();server.close()});

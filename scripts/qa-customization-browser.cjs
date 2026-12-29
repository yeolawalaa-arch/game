const {chromium}=require('playwright-core'),http=require('http'),fs=require('fs'),path=require('path'),assert=require('assert');
const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.glb':'model/gltf-binary','.jpg':'image/jpeg','.png':'image/png','.json':'application/json'};
const server=http.createServer((req,res)=>{let f=path.join(__dirname,'..',decodeURIComponent(new URL(req.url,'http://localhost').pathname));if(f.endsWith('/'))f+='index.html';fs.readFile(f,(err,b)=>{if(err){res.writeHead(404);res.end();return}res.setHeader('Content-Type',types[path.extname(f)]||'application/octet-stream');res.end(b)})});
const errors=[];let browser;const pass=(s,r=true)=>console.log('PASS',s,JSON.stringify(r));
(async()=>{
await new Promise(r=>server.listen(8967,'127.0.0.1',r));const sc=(await import('@sparticuz/chromium')).default;browser=await chromium.launch({executablePath:await sc.executablePath(),args:[...sc.args,'--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const p=await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:1,isMobile:true,hasTouch:true});p.on('pageerror',e=>{console.log('JS ERROR',e.message);errors.push(e.message)});p.on('response',r=>{if(r.status()>=400&&r.url().includes('/assets/'))errors.push(r.status()+' '+r.url())});
const seed={name:'QA Tester',path:'mid',cash:85000,day:1,time:720,clockMode:'sim',liveDate:'2026-12-29',inside:null,rentals:{},inventory:[],friends:{},log:[],visits:[],energy:85,health:43,mood:80,skill:20,level:1,earned:0,spent:0,debt:0,jobDay:0,chats:0,x:52,z:-10.4,inventory:[{label:'NAAW Zari Denim',slug:'naaw-zari-denim',color:5139199,equipped:true}]};
await p.addInitScript(s=>localStorage.setItem('mumbai-3d-life-v1',JSON.stringify(s)),seed);
await p.goto('http://127.0.0.1:8967/?qa=1&qaManual=1',{waitUntil:'commit',timeout:180000});
await p.locator('#continueGame').click({timeout:240000});await p.waitForFunction(()=>!!window.__mumbaiQA,undefined,{timeout:120000});const step=()=>p.evaluate(()=>window.__qa.step(2,1/60));const state=()=>p.evaluate(()=>window.__qa.state);const report=()=>p.evaluate(()=>window.__mumbaiQA.report());const close=async()=>{await p.keyboard.press('Escape');await step()};
const ui=async l=>{await l.waitFor({state:'visible',timeout:60000});await l.evaluate(e=>{if(e.disabled)throw Error('disabled control');e.click()})};
const action=()=>ui(p.locator('#touchInteract')),button=n=>ui(p.getByRole('button',{name:n}));
async function go(x,z){await p.evaluate(([x,z])=>{let q=window.__qa;q.world.player.g.position.set(x,q.world.indoor?0:.24,z);q.step(3,1/60)},[x,z]);await step()}
async function point(id){const a=await p.evaluate(id=>{const s=window.__qa.world.indoor.room.points.find(s=>s.id===id);return [s.x,s.z]},id);await go(...a)}
await step();
let r=await report();assert(r.quality.phone);assert.equal(r.assets.errors.length,0);pass('Mobile viewport with assets',r.assets.loaded.length);


await go(52,-10.4);await action();assert.equal((await report()).indoor,'naawExperience');pass('Flagship entry');
await point('naawExperience-custom');await action();await p.locator('[data-custom=upper]').selectOption('2');await p.locator('[data-custom=sole]').selectOption('1');await p.locator('[data-custom=stitch]').selectOption('1');assert((await p.locator('#customQuote').innerText()).includes('4,150'));pass('Live virtual quote and swatches');
await button('Inspect 3D concept');assert(await p.locator('#inspection').isVisible());assert(await p.locator('#inspectTry').isDisabled());await p.evaluate(()=>window.__qa.render());await ui(p.locator('#inspectClose'));assert(await p.getByText('NAAW · Virtual customization studio',{exact:true}).isVisible());pass('3D preview uses existing inspection and returns to design');
let cash=(await state()).cash;await button('Buy / equip virtual pair');assert.equal((await state()).cash,cash-4150);assert((await state()).inventory.some(i=>i.equipped&&i.custom?.stitch===1));pass('Purchase with game cash and equipped save');
await point('naawExperience-custom');await action();cash=(await state()).cash;await button('Buy / equip virtual pair');assert.equal((await state()).cash,cash);assert.equal((await state()).inventory.filter(i=>i.custom).length,1);pass('No duplicate charge');
await point('naawExperience-exit');await action();await go(31,-11.2);await action();await button('Ghar ke andar jao');await point('lobby-midHome-lift');await action();await p.evaluate(()=>window.__qa.step(180,1/30));assert.equal((await report()).indoor,'home-midHome');await point('home-midHome-wardrobe');await action();await button('Weekend streetwear');assert.equal((await state()).outfit,2);
await button('Owned sneakers (2)');await button(/NAAW Zari Denim/);assert((await state()).inventory.some(i=>i.equipped&&i.slug==='naaw-zari-denim'));await button(/NAAW Studio/);assert((await state()).inventory.some(i=>i.equipped&&i.custom));
const actual=await p.evaluate(()=>{const h=window.__qa.world.player;return {custom:h.customDesign,shoeCount:h.legs.map(l=>(l.shoeAnchor||l.knee).children.filter(n=>n=== (l.shoeAnchor||l.knee).userData.naawShoe).length),palette:h.setOutfit?(()=>{let v;h.g.traverse(o=>{if(o.isMesh&&o.material?.userData?.outfitPalette)v=o.material.userData.outfitPalette[3].getHex()});return v})():h.shirtMat.color.getHex()}});assert.equal(actual.palette,0x9d454d);assert.deepEqual(actual.shoeCount,[1,1]);assert.equal(actual.custom.stitch,1);pass('Wardrobe shader tint and both custom shoe anchors',actual);
await button('Back to wardrobe');await button('Back');
const stored=await p.evaluate(()=>JSON.parse(localStorage.getItem('mumbai-3d-life-v1')));assert.equal(stored.outfit,2);assert(stored.inventory.some(i=>i.equipped&&i.custom?.stitch===1));pass('Save persists outfit and custom shoe');
assert(!errors.length,errors.join('; '));console.log('FINAL PASS');
})().catch(e=>{console.error('FAIL',e);process.exitCode=1}).finally(async()=>{await browser?.close();server.close()});

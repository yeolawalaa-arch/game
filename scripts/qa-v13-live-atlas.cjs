const {chromium}=require('playwright-core'),http=require('http'),fs=require('fs'),path=require('path'),assert=require('assert');
const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.glb':'model/gltf-binary','.jpg':'image/jpeg','.png':'image/png','.webp':'image/webp','.json':'application/json'};
const server=http.createServer((req,res)=>{let f=path.join(__dirname,'..',decodeURIComponent(new URL(req.url,'http://localhost').pathname));if(f.endsWith('/'))f+='index.html';fs.readFile(f,(err,b)=>{if(err){res.writeHead(404);res.end();return}res.setHeader('Content-Type',types[path.extname(f)]||'application/octet-stream');res.end(b)})});
const errors=[];let browser;const pass=(msg,value=true)=>console.log('PASS',msg,JSON.stringify(value));
(async()=>{await new Promise(r=>server.listen(8989,'127.0.0.1',r));const sc=(await import('@sparticuz/chromium')).default;browser=await chromium.launch({executablePath:await sc.executablePath(),args:[...sc.args,'--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const p=await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:1,isMobile:true,hasTouch:true});p.on('pageerror',e=>{console.log('PAGE ERROR',e.message);errors.push(e.message)});const url='http://127.0.0.1:8989/?qa=1&qaManual=1';
const st=()=>p.evaluate(()=>JSON.parse(JSON.stringify(window.__qa.state)));
const ui=async loc=>{await loc.waitFor({state:'visible',timeout:120000});await loc.evaluate(e=>{if(e.disabled)throw Error('disabled control');e.click()})};
await p.goto(url,{waitUntil:'commit',timeout:120000});await p.waitForFunction(()=>document.getElementById('newGame')&&!document.getElementById('newGame').disabled&&!!window.__mumbaiQA,undefined,{timeout:180000});await ui(p.locator('#newGame'));await p.waitForFunction(()=>!!window.__mumbaiQA,undefined,{timeout:120000});await p.evaluate(()=>window.__qa.step(2,1/60));console.log('ready');
await ui(p.locator('#mapButton'));await p.locator('#atlasSearch').fill('MBL-NAAW-EXPERIENCE');
const naaw=p.locator('[data-spot="naawExperience"]');assert.equal(await naaw.count(),1);await ui(naaw);assert.equal((await st()).waypoint,'naawExperience');
await ui(p.locator('#mapButton'));await p.locator('#atlasSearch').fill('Colaba Waterfront Walk');assert((await p.locator('[data-spot="colabaFerry"]').count())===1);await ui(p.locator('[data-spot="colabaFerry"]'));assert.equal((await st()).waypoint,'colabaFerry');
assert(!errors.length,errors.join('\n'));console.log('FINAL PASS actual city directory ID, fictional address, NAAW and ferry waypoint');
})().catch(e=>{console.error(e);process.exitCode=1}).finally(async()=>{await browser?.close();server.close()})

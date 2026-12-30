const {chromium}=require('playwright-core'),http=require('http'),fs=require('fs'),path=require('path'),assert=require('node:assert/strict');
if(!process.env.GAME_ROOT)throw Error('Set GAME_ROOT to the original V17 checkout; this records the before-fix baseline.');
const root=process.env.GAME_ROOT;
const server=http.createServer((req,res)=>{let f=path.join(root,decodeURIComponent(new URL(req.url,'http://localhost').pathname));if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,b)=>{if(e){res.writeHead(404);res.end();return}res.setHeader('Content-Type',{'.html':'text/html','.js':'text/javascript','.css':'text/css','.glb':'model/gltf-binary','.jpg':'image/jpeg','.png':'image/png','.json':'application/json'}[path.extname(f)]||'application/octet-stream');res.end(b)})});
(async()=>{let browser;try{await new Promise(r=>server.listen(0,'127.0.0.1',r));browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 for(const mobile of [false,true]){
  const ctx=await browser.newContext({viewport:mobile?{width:390,height:844}:{width:1280,height:720},isMobile:mobile,hasTouch:mobile,deviceScaleFactor:1}),p=await ctx.newPage(),errs=[];
  p.on('pageerror',e=>errs.push(e.message));await p.goto('http://127.0.0.1:'+server.address().port+'/?qa=1&qaManual=1',{waitUntil:'commit',timeout:120000});await p.waitForFunction(()=>window.__mumbaiQA&&!document.getElementById('newGame').disabled,undefined,{timeout:180000});
  const click=async l=>{await l.waitFor({state:'visible'});await l.evaluate(e=>e.click())},step=(n=5)=>p.evaluate(n=>window.__qa.step(n,.04),n);
  await click(p.locator('#newGame'));await p.evaluate(()=>{const q=window.__qa,c=q.world.vehicles.find(v=>v.id==='car-mid');q.world.player.g.position.set(c.g.position.x,.24,c.g.position.z-2.8);q.step(4,.04)});if(mobile)await click(p.locator('#driveButton'));else await p.keyboard.press('f');await step(50);
  await p.evaluate(()=>{const q=window.__qa,c=q.driving;c.g.position.set(20,.045,-2.65);c.heading=Math.PI/2;c.g.rotation.y=c.heading;q.step(6,.04)});
  const snap=()=>p.evaluate(()=>({x:window.__qa.driving?.g.position.x,gear:document.getElementById('vpGear').textContent,speed:+document.getElementById('vpSpeed').textContent,buttons:[...document.querySelectorAll('#vehiclePanel button')].map(b=>b.textContent)}));
  const before=await snap();assert.equal(before.gear,'P');
  if(mobile){const cd=await ctx.newCDPSession(p),r=await p.locator('#joystick').boundingBox();await cd.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:r.x+r.width/2,y:r.y+r.height*.86}]});await step(50);await cd.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await cd.detach()}
  else{await p.keyboard.down('s');await step(50);await p.keyboard.up('s')}
  const after=await snap();assert(after.x<before.x-.3&&after.gear==='R',JSON.stringify({before,after}));assert.deepEqual(errs,[]);console.log('V17 BASELINE',mobile?'touch':'desktop',{before,after,missingExplicitReverse:!after.buttons.some(x=>/^R$/.test(x))});await ctx.close()
 }
}finally{await browser?.close();server.close()}})().catch(e=>{console.error(e);process.exitCode=1});

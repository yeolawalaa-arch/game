const assert=require('assert/strict'),fs=require('fs'),os=require('os'),path=require('path');
const {buildSync}=require('esbuild'),{chromium}=require('playwright-core');
(async()=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'arcade-qa-')),bundle=path.join(dir,'arcade.js');
 buildSync({entryPoints:['src/arcade.js'],bundle:true,format:'iife',globalName:'Arcade',outfile:bundle});
 const sc=(await import('@sparticuz/chromium')).default;const browser=await chromium.launch({executablePath:process.env.CHROME_BIN||await sc.executablePath(),headless:true,args:[...sc.args,'--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const errors=[];
 try{
  for(const mobile of [false,true]){
   const p=await browser.newPage({viewport:mobile?{width:390,height:844}:{width:1000,height:720},deviceScaleFactor:1,isMobile:mobile,hasTouch:mobile});
   p.on('pageerror',e=>errors.push(e.message));
   await p.setContent('<body style="margin:0"><button>Game</button></body>');await p.addScriptTag({path:bundle});await p.evaluate(()=>{window.qaScore=Arcade.bowlingScore;window.done=0;window.closes=0;window.game=Arcade.openArcade({qaManual:true,onFinish:()=>window.done++,onClose:()=>window.closes++})});
   const scores=await p.evaluate(()=>[qaScore(Array(12).fill(10)).score,qaScore([...Array(20).fill(5),5]).score,qaScore(Array(20).fill(0)).score,qaScore([3,4,10,7,3,5,4]).score]);assert.deepEqual(scores,[300,150,0,51]);
   await p.waitForSelector('#ml-arcade canvas'); const canvas=p.locator('#ml-arcade canvas'); const dimensions=await canvas.boundingBox();assert(dimensions.width>300&&dimensions.height>100);
   if(mobile){const a=p.locator('#ml-aim');await a.fill('-13');assert.equal(await a.inputValue(),'-13');await p.locator('#ml-power').fill('85');await p.locator('.roll').tap();}else{await p.locator('.roll').click();}
   const r=await p.evaluate(()=>window.game.step(3.8)); console.log('Roll state',JSON.stringify(r)); assert.equal(r.rolls.length,1);assert(r.rolls[0]>0);
   const result=await p.locator('.status').innerText();console.log(mobile?'mobile':'desktop',result);
   await p.screenshot({path:'/tmp/arcade-'+(mobile?'mobile':'desktop')+'.png'});await p.locator('#ml-arcade-exit').click();await p.waitForFunction(()=>!document.getElementById('ml-arcade'));assert.equal(await p.evaluate(()=>window.closes),1);assert.equal(await p.evaluate(()=>window.done),0);await p.waitForFunction(()=>window.game.context.isContextLost(),{},{timeout:15000});
   await p.evaluate(()=>{window.hoops=Arcade.openBasketball({qaManual:true,onFinish:()=>window.done++,onClose:()=>window.closes++})});await p.waitForSelector('#ml-hoops canvas');if(mobile)await p.locator('.shoot').tap();else await p.locator('.shoot').click();let hoopResult=await p.evaluate(()=>window.hoops.step(1.5));console.log('Hoops:',JSON.stringify(hoopResult));assert.equal(hoopResult.score,2);await p.screenshot({path:'/tmp/hoops-'+(mobile?'mobile':'desktop')+'.png'});await p.locator('#ml-hoops-exit').click();await p.waitForFunction(()=>!document.getElementById('ml-hoops'));assert.equal(await p.evaluate(()=>window.closes),2);await p.waitForFunction(()=>window.hoops.context.isContextLost(),{},{timeout:15000});await p.close();
  }
  assert.deepEqual(errors,[]);
 }finally{await browser.close();fs.rmSync(dir,{recursive:true,force:true})}
 console.log('Bowling scoring, rendered rolls, touch controls and disposal pass.');
})().catch(e=>{console.error(e);process.exit(1)});

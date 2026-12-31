const {chromium}=require('playwright-core'),http=require('http'),fs=require('fs'),path=require('path'),assert=require('assert/strict');
const root=path.resolve(__dirname,'..'),server=http.createServer((req,res)=>{let f=path.join(root,decodeURIComponent(new URL(req.url,'http://localhost').pathname));if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,b)=>{if(e){res.writeHead(404);res.end();return}res.setHeader('Content-Type',{'.html':'text/html','.js':'text/javascript','.css':'text/css','.glb':'model/gltf-binary','.jpg':'image/jpeg','.png':'image/png','.json':'application/json'}[path.extname(f)]||'application/octet-stream');res.end(b)})});
(async()=>{let browser;try{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const p=await browser.newPage({viewport:{width:960,height:600}}),errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.goto('http://127.0.0.1:'+server.address().port+'/?qa=1&qaManual=1',{waitUntil:'commit',timeout:120000});await p.waitForFunction(()=>window.__mumbaiQA&&!document.getElementById('newGame').disabled,undefined,{timeout:180000});await p.locator('#newGame').click();
 const seen=new Set();let prev=new Map();
 for(let i=0;i<220;i++){
  const rows=await p.evaluate(()=>{const q=window.__qa;q.step(20,.1);return q.world.traffic.filter(t=>t.autoRoute!==undefined).map(t=>{const pos=t.g.position,close=(o,b)=>Math.hypot(o.x-pos.x,o.z-pos.z)<b;return {route:t.autoRoute,pos:pos.toArray(),vel:t.vel,stop:t.autoStop?.id,next:t.autoNext?.id,dwell:t.autoDwell,near:t.vel<.01&&!t.autoStop?{cars:[...q.world.traffic,...q.world.vehicles,...q.world.parked].filter(a=>a!==t&&close(a.g.position,9)).map(a=>({id:a.id||a.g.name,vel:a.vel,pos:a.g.position.toArray(),len:a.len})),npcs:q.world.npcs.filter(n=>n.g.visible&&!n.indoor&&close(n.g.position,5)).map(n=>({id:n.id,p:n.g.position.toArray()})),j:q.world.junctions.filter(j=>close(j,20)).map(j=>({x:j.x,z:j.z,owner:j.owner?.g.position.toArray()}))}:null}})});
  for(const row of rows){if(row.stop){seen.add(row.stop);if(prev.get(row.route)!==row.stop)console.log('natural arrival',row.stop,'seconds',i*2,row.pos);prev.set(row.route,row.stop)}else prev.set(row.route,null)}
  if(i%10===0)console.log('tick',i*2,JSON.stringify(rows));if(seen.size===6)break;
 }
 console.log('seen',JSON.stringify([...seen]));assert.equal(seen.size,6);assert.deepEqual(errors,[]);console.log('PASS all actual scene auto stops natural movement');
}finally{await browser?.close();server.close()}})().catch(e=>{console.error(e);process.exitCode=1});

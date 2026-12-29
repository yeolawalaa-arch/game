const assert=require('node:assert/strict'),esbuild=require('esbuild'),Module=require('node:module');
const entry='src/commercialDirectory.js',m=new Module(entry);
m._compile(esbuild.buildSync({entryPoints:[entry],bundle:true,format:'cjs',write:false,platform:'node'}).outputFiles[0].text,entry);
const {playableCommercialRows,filterCommerce,safeLocalRows,localGameOrigin,fetchLocalDirectory}=m.exports;
(async()=>{
 const spots=[
  {id:'naawExperience',label:'NAAW Experience Centre',kind:'store',district:'BKC',x:52,z:-10.4,type:'experience',from:10,to:22,items:[['NAW sample',100]]},
  {id:'mall1',label:'Mumbai Central Plaza',kind:'store',district:'Lower Parel',x:70,z:11.1,type:'mall',items:[['Canvas bag',800]]},
  {id:'home',label:'Private Home',kind:'home',district:'Bandra',x:2,z:2}
 ];
 const game=playableCommercialRows(spots,{},{});assert.equal(game.length,2);assert.equal(game[0].routeId,'naawExperience');assert.equal(game[0].website,'https://wearnaaw.com/');assert.equal(filterCommerce(game,'MBL-NAAW-EXPERIENCE').length,1);assert.equal(filterCommerce(game,'Canvas Lower').length,1);assert.equal(filterCommerce(game,'Private Home').length,0);
 const raw={schemaVersion:2,realPayments:false,properties:[{id:'proposed',name:'Unbuilt virtual retail bay',district:'Dadar',fictional:true,status:'available',category:'Retail',floorAreaM2:20,address:{street:'fictional',pinCode:'400001',latitude:42},contact:'PRIVATE_CONTACT'}],stores:[
 {company:'NAAW',fictional:true,founding:true,property:{id:'naaw-founding',protected:true,fictional:true,status:'protected'}},
 {company:'Approved Example',fictional:true,website:'https://example.com/',property:{id:'approved',name:'Sample proposed unit',district:'Dadar',fictional:true,status:'occupied',map:{playable:true,gameDestinationId:'privateHome'}},catalog:[{title:'Example product',description:'Safe description',price:'Price label',url:'javascript:alert(1)',contact:'PRIVATE_CATALOG'}],representative:'PRIVATE_REP',email:'PRIVATE_EMAIL'},
 {company:'Unapproved',fictional:true,property:{id:'pending',fictional:true,status:'available'}}
 ]};
 const local=safeLocalRows(raw,game);assert.equal(local.length,3);assert.equal(local[0].routeId,'naawExperience');const approved=local.find(x=>x.title==='Approved Example');assert.equal(approved.routeId,null);assert.equal(approved.deskRoute,'mall1');assert.equal(approved.catalog[0].url,'');assert(!JSON.stringify(local).includes('PRIVATE'));assert(!JSON.stringify(local).includes('400001'));assert(!local.some(x=>x.title==='Unapproved'));
 const publicLoc=new URL('https://example.com/game/'),localLoc=new URL('http://localhost:8790/game/');assert(localGameOrigin(localLoc));assert(!localGameOrigin(publicLoc));assert(!localGameOrigin(new URL('http://localhost:8788/game/')));assert(!localGameOrigin(new URL('http://localhost:8790/admin')));
 let calls=0;const mock=async(url,opts)=>{calls++;assert.equal(url,'/api/game/directory');assert.equal(opts.credentials,'omit');assert.equal(opts.redirect,'error');return{ok:true,text:async()=>JSON.stringify(raw)}};
 await assert.rejects(fetchLocalDirectory(publicLoc,game,mock));assert.equal(calls,0);assert.equal((await fetchLocalDirectory(localLoc,game,mock)).length,3);assert.equal(calls,1);assert.throws(()=>safeLocalRows({...raw,realPayments:true},game));console.log('PASS public source-only venues, real game IDs, local approval filters, private fields stripped, malicious external URL rejected, proposed units not falsely playable, strict loopback credential-free read gate');
})().catch(e=>{console.error(e);process.exitCode=1});

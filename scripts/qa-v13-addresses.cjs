// Focused actual map-directory QA without full city rendering. Uses the real
// static spot/transport/airport/sports IDs, plus representative room structures.
const {buildSync}=require('esbuild'),{chromium}=require('playwright-core'),fs=require('fs'),os=require('os'),path=require('path'),assert=require('assert/strict');
const source=`
import {spots} from './src/world.js';
import './src/living.js';
import {BUS_STOPS} from './src/bus-service.js';
import {AIRPORT_ID,AIRPORT_ENTRY} from './src/airport.js';
import {SPORTS_ID,SPORTS_ENTRY} from './src/v12Sports.js';
import {atlasMarkup,mountAtlas,atlasEntries,filterAtlas} from './src/mapDirectory.js';
import {buildPropertyDirectory,propertyId} from './src/propertyDirectory.js';
const spotList=[...spots,...BUS_STOPS,{id:AIRPORT_ID,...AIRPORT_ENTRY,label:'Mumbai Airways Airport',kind:'airport',district:'Harbour Extension'},{id:SPORTS_ID,...SPORTS_ENTRY,label:'Mumbai Community Sports Centre',kind:'sports',district:'BKC'}];
const exp=spotList.find(s=>s.id==='naawExperience');
const stores=[{...exp,room:{points:[{id:'naawExperience-custom',label:'Customization studio',kind:'customStudio',x:270,z:-.7},{id:'naawExperience-exit',label:'Exit',kind:'exit',x:268,z:-11}]}},{id:'home-midHome',homeOf:'midHome',label:'Shanti Apartments · Your home',room:{cx:-300,cz:100,points:[{id:'midHome-bed',label:'Bed',kind:'bed',x:-302,z:101}]}},{id:'lobby-midHome',lobbyOf:'midHome',label:'Shanti Apartments · Lobby',floor:7,room:{cx:-320,cz:100,points:[]}}];
const world={stores,buildingRects:[],metro:{}};
let navigated=null;
const ctx={player:{x:0,z:0},time:720,home:'midHome',work:'midWork',route:'station'};
window.qaProperties=()=>buildPropertyDirectory(spotList,world,ctx);
window.qaEntries=()=>atlasEntries(spotList,{...ctx,world});
window.qaRoute=()=>navigated;
document.body.innerHTML=atlasMarkup();
mountAtlas(document.body,{world,spots:spotList,ctx,storeOpen:()=>true,locked:false,onNavigate:s=>navigated=s.id});
`;
(async()=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'v13-address-qa-')),bundle=path.join(dir,'atlas.js');
 buildSync({stdin:{contents:source,resolveDir:process.cwd(),sourcefile:'address-qa.js'},bundle:true,format:'iife',outfile:bundle});
 const sc=(await import('@sparticuz/chromium')).default;
 const browser=await chromium.launch({executablePath:await sc.executablePath(),args:[...sc.args,'--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const errors=[];
 try{
  const p=await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:1,isMobile:true,hasTouch:true});
  p.on('pageerror',e=>errors.push(e.message));
  await p.setContent('<body></body>');await p.addStyleTag({path:'style.css'});await p.addScriptTag({path:bundle});
  const records=await p.evaluate(()=>window.qaProperties()),ids=records.flatMap(v=>[v.propertyId,...v.units.map(u=>u.propertyId)]);
  assert.equal(ids.length,new Set(ids).size);assert(records.length>30);assert(records.every(v=>v.pinCode===null&&v.latitude===null&&v.longitude===null&&v.addressVerified===false&&Object.values(v.gameCoordinates).every(Number.isFinite)));
  assert(records.find(v=>v.spotId==='naawExperience').commercial);
  assert(records.find(v=>v.spotId==='midHome').units.some(u=>u.floor==='Home floor 7 (game)'));
  assert(records.find(v=>v.spotId==='mumbaiAirport'));assert(records.find(v=>v.spotId==='colabaFerry'));
  console.log('PASS real source property inventory',records.length,'entries,',ids.length-records.length,'representative linked room points');
  const search=p.locator('#atlasSearch'),field=p.locator('#atlasSearchField');const query=async(f,q)=>{await field.selectOption(f);await search.fill(q)};
  await query('propertyId','MBL-NAAW-EXPERIENCE');assert.equal(await p.locator('[data-spot="naawExperience"]').count(),1);assert.equal(await p.locator('[data-spot="naawSneakers"]').count(),0);
  await query('locality','Bandra West');assert.equal(await p.locator('[data-spot="naawSneakers"]').count(),1);assert.equal(await p.locator('[data-spot="mumbaiAirport"]').count(),0);
  await query('coordinates','-25, -10.4');assert.equal(await p.locator('[data-spot="naawSneakers"]').count(),1);assert.equal(await p.locator('#shopDirectory button').count(),1);
  await query('coordinates','25, -10.4');assert.equal(await p.locator('[data-spot="naawSneakers"]').count(),0);
  await query('pinCode','400050');assert.equal(await p.locator('#shopDirectory button').count(),0);assert.match(await p.locator('#shopDirectory').innerText(),/Real PIN codes are not verified/);
  await query('all','Customization studio');assert.equal(await p.locator('[data-spot="naawExperience"]').count(),1);assert.equal(await p.locator('details[open]').count(),1);assert.match(await p.locator('details[open]').innerText(),/Waypoint: NAAW Experience Centre entrance/);
  await p.locator('[data-spot="naawExperience"]').focus();await p.keyboard.press('Enter');assert.equal(await p.evaluate(()=>window.qaRoute()),'naawExperience');
  await query('all','');await p.locator('[data-cat="properties"]').tap();assert.equal(await p.locator('[data-spot="naawExperience"]').count(),1);assert.equal(await p.locator('[data-spot="midHome"]').count(),0);
  await p.locator('[data-spot="naawSneakers"]').tap();assert.equal(await p.evaluate(()=>window.qaRoute()),'naawSneakers');
  assert.deepEqual(errors,[]);console.log('FINAL PASS: field search, signed GPS, interior-to-entrance routing, keyboard/touch, fictional PIN honesty, commercial filter');
 }finally{await browser.close();fs.rmSync(dir,{recursive:true,force:true})}
})().catch(e=>{console.error('FAIL',e);process.exitCode=1});

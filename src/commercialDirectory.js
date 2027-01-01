/* First-party game catalogue and opt-in, read-only local commercial feed.
   No private account records, contacts, payments, analytics, arbitrary markup
   or automatically loaded remote images/links enter the browser game. */
import {buildPropertyDirectory} from './propertyDirectory.js';
const str=(v,max=160)=>typeof v==='string'?v.trim().slice(0,max):'';
const key=v=>str(v,100);
const cleanUrl=value=>{
 try{
  const u=new URL(value);
  if(u.protocol!=='https:'||u.username||u.password||!u.hostname.includes('.')||/^(?:localhost|\[|\d+\.\d+\.\d+\.\d+$)/i.test(u.hostname)||/\.(?:local|internal|test|localhost)$/i.test(u.hostname))return '';
  return u.href.length<=1000?u.href:'';
 }catch{return ''}
};
export function localGameOrigin(location){
 return location.protocol==='http:'&&['localhost','127.0.0.1'].includes(location.hostname)&&location.port==='8790'&&/^\/game\/(?:index\.html)?$/.test(location.pathname);
}
const norm=s=>String(s??'').normalize('NFKD').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
export function filterCommerce(rows,query='',category='all'){
 const words=norm(query).split(' ').filter(Boolean);
 return rows.filter(r=>(category==='all'||category===r.category)&&words.every(w=>norm([r.title,r.category,r.propertyId,r.area,r.address,r.kind,...r.catalog.map(c=>c.title)].join(' ')).includes(w)));
}
const money=n=>Number.isFinite(n)&&n>=0?'₹'+Math.round(n).toLocaleString('en-IN')+' game cash':'';
export function playableCommercialRows(spots,world,ctx={}){
 const records=buildPropertyDirectory(spots,world,ctx),lookup=new Map(spots.map(s=>[s.id,s]));
 return records.filter(p=>p.commercial).map(p=>{
  const s=lookup.get(p.routeId),founding=p.routeId==='naawExperience',naaw=founding||p.routeId==='naawSneakers';
  const items=Array.isArray(s?.items)?s.items.slice(0,20):[];
  return {key:'game:'+p.routeId,title:p.name,propertyId:p.propertyId,category:p.type,area:p.locality,address:p.address,kind:founding?'Founding NAAW showroom · playable':naaw?'NAAW retail · playable':'Fictional game venue · playable',routeId:p.routeId,website:naaw?'https://wearnaaw.com/':'',catalog:items.filter(i=>Array.isArray(i)&&str(i[0])).map(i=>({title:str(i[0]),description:'Available through the existing in-game venue.',price:money(i[1]),url:''})),founding,origin:'game',openHours:s?.alwaysOpen?'Open 24/7 (game time)':Number.isFinite(s?.from)&&Number.isFinite(s?.to)?s.from+':00–'+s.to+':00 game time':'',linkedUnits:p.units?.length||0,building:p.building,unit:p.unit,floor:p.floor,street:p.street,city:p.city,state:p.state,coordinates:'Game GPS X '+p.gameCoordinates.x+', Z '+p.gameCoordinates.z};
 }).sort((a,b)=>Number(b.founding)-Number(a.founding)||a.title.localeCompare(b.title));
}
function addressFields(p){
 const a=p.address&&typeof p.address==='object'?p.address:{};
 return {building:str(a.building,100),unit:str(a.unit,100),floor:Number.isInteger(a.floor)?String(a.floor):str(a.floor,100),street:str(a.street,100),city:str(a.city,100),state:str(a.state,100)};
}
function propAddress(p){
 const a=p.address;
 const fields=a&&typeof a==='object'?[a.building,a.unit,Number.isInteger(a.floor)?'Floor '+a.floor:a.floor,a.street,a.locality,a.city,a.district,a.state].map(s=>str(s,100)).filter(Boolean):[];
 return fields.join(', ');
}
function catalogOf(v){
 return Array.isArray(v)?v.slice(0,40).filter(x=>x&&typeof x==='object'&&str(x.title)).map(x=>({title:str(x.title,120),description:str(x.description,600),price:str(x.price,80),url:cleanUrl(x.url)})):[];
}
export function safeLocalRows(raw,playable){
 if(!raw||typeof raw!=='object'||raw.schemaVersion!==2||raw.realPayments!==false||!Array.isArray(raw.stores)||!Array.isArray(raw.properties))throw Error('The local directory has an unsupported format.');
 const allowed=new Set(playable.map(r=>r.routeId));
 const seen=new Set(),rows=[];
 for(const s of raw.stores.slice(0,1000)){
  const p=s?.property,id=key(p?.id);
  if(!id||seen.has(id)||!str(s?.company,120)||!p||p.fictional!==true||s.fictional!==true)continue;
  if(s.founding===true&&p.protected===true&&id==='naaw-founding'&&allowed.has('naawExperience')){
   const base=playable.find(r=>r.routeId==='naawExperience');
   rows.push({...base,key:'local:'+id,propertyId:id,title:'NAAW Founding Showroom',kind:'Protected founding showcase · playable',origin:'local',founding:true});
   seen.add(id);continue;
  }
  if(p.status!=='occupied'||p.protected===true)continue;
  const route=p.map?.playable===true&&allowed.has(p.map.gameDestinationId)?p.map.gameDestinationId:null;
  seen.add(id);rows.push({key:'local:'+id,title:str(s.company,120),propertyId:id,category:str(s.category,80)||'Approved business',area:str(p.district),address:propAddress(p),kind:route?'Local approved catalogue · playable destination':'Local approved catalogue · proposed unit not built',routeId:route,website:cleanUrl(s.website),catalog:catalogOf(s.catalog),origin:'local',propertyName:str(p.name),...addressFields(p),floorAreaM2:Number.isFinite(p.floorAreaM2)&&p.floorAreaM2>0?Math.round(p.floorAreaM2):null,founding:false,deskRoute:route?null:allowed.has('mall1')?'mall1':null});
 }
 // Public-facing listing details for proposed fictional units, never rental offers.
 for(const p of raw.properties.slice(0,500)){
  const id=key(p?.id);if(!id||seen.has(id)||p.fictional!==true||p.protected===true||p.status==='occupied'||!str(p.name))continue;
  seen.add(id);rows.push({key:'local-unit:'+id,title:str(p.name),propertyId:id,category:str(p.category,80)||'Proposed commercial unit',area:str(p.district),address:propAddress(p),kind:'Local proposed unit · '+(['available','maintenance'].includes(p.status)?p.status:'not listed'),routeId:null,website:'',catalog:[],founding:false,origin:'local',deskRoute:allowed.has('mall1')?'mall1':null,propertyName:str(p.name),...addressFields(p),floorAreaM2:Number.isFinite(p.floorAreaM2)&&p.floorAreaM2>0?Math.round(p.floorAreaM2):null});
 }
 return rows.sort((a,b)=>Number(b.founding)-Number(a.founding)||a.title.localeCompare(b.title));
}
export async function fetchLocalDirectory(location,playable,fetcher=fetch){
 if(!localGameOrigin(location))throw Error('Local directory is available only on the separately launched local gateway.');
 const response=await fetcher('/api/game/directory',{method:'GET',credentials:'omit',cache:'no-store',redirect:'error',headers:{Accept:'application/json'},signal:AbortSignal.timeout(7000)});
 if(!response.ok)throw Error('Local directory gateway returned '+response.status+'.');
 const text=await response.text();if(text.length>2_000_000)throw Error('Local directory response exceeds size limit.');
 return safeLocalRows(JSON.parse(text),playable);
}

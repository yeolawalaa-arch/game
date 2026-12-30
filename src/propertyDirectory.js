/* Mumbai Life address registry. These are fictional game identities and local
   world coordinates; they must never be interpreted as postcodes or geographic GPS. */
const normal=(s)=>String(s??'').replace(/([a-z0-9])([A-Z])/g,'$1-$2').replace(/[^a-zA-Z0-9]+/g,'-').replace(/^-|-$/g,'').toUpperCase();
const coordinate=(n)=>Number.isFinite(n)?Number(n.toFixed(2)):null;
export const propertyId=id=>'MBL-'+normal(id);
const commercialKinds=new Set(['store','work','food','stall','nightlife','date','sports','hotel']);
const outdoorKinds=new Set(['park','travel','bus','busStop','ferry','stall','food']);
const publicCategories=new Set(['hospital','civic','airport','travel','bus','busStop','ferry']);
export function gameStreet(x,z,district=''){
 if(/juhu/i.test(district))return 'Game · Juhu Coastal Walk';
 if(/colaba/i.test(district))return 'Game · Colaba Waterfront Walk';
 if(/seafront|marine drive/i.test(district)||x<-74)return 'Game · Seafront Promenade';
 if(x>=104){
  if(x>175)return 'Game · Harbour East Loop';
  return z<0?'Game · Harbour North Avenue':'Game · Harbour South Avenue';
 }
 if(Math.abs(z)>64)return z<0?'Game · North Ring Road':'Game · South Ring Road';
 if(Math.abs(x)>86)return x<0?'Game · West Ring Road':'Game · East Ring Road';
 if(Math.abs(x)<20&&Math.abs(z)>19)return z<0?'Game · Andheri Transit Avenue':'Game · Dadar Transit Avenue';
 if(Math.abs(z)<17)return 'Game · Central Main Road';
 return z<0?'Game · Northern Neighbourhood Lane':'Game · Southern Neighbourhood Lane';
}
function kindLabel(s){
 if(s.id==='naawExperience')return 'NAAW flagship experience centre';
 if(s.id==='naawSneakers')return 'NAAW sneaker shop';
 if(s.kind==='store')return s.type==='mall'?'Shopping complex':s.type==='cafe'?'Café':s.type==='arcade'?'Gaming venue':'Retail premises';
 if(s.kind==='work')return 'Workplace';
 if(s.kind==='home')return 'Residence';
 if(s.kind==='food'||s.kind==='stall')return 'Food outlet';
 if(s.kind==='sports')return 'Sports and fitness venue';
 if(s.kind==='airport')return 'Airport terminal';
 if(s.kind==='hotel')return 'Fictional five-star hotel';
 if(s.kind==='hospital')return 'Hospital';
 if(s.kind==='civic')return 'Public service';
 if(['travel','bus','busStop','ferry'].includes(s.kind))return 'Transit entrance';
 return s.kind==='park'?'Outdoor destination':'Leisure destination';
}
export function gameProperty(spot,ctx={}){
 const route=ctx.routeSpot||spot,parent=ctx.parent||null,inside=Boolean(parent),outdoor=!inside&&outdoorKinds.has(spot.kind);
 const id=ctx.id||spot.id||route.id;
 const district=route.district||ctx.districtAt?.(route.x,route.z)||'Playable Mumbai neighbourhood';
 const locality=district.split(' · ')[0];
 const type=ctx.type||kindLabel(route);
 const building=parent?.label||route.label;
 const gameCoordinates={x:coordinate(spot.x),z:coordinate(spot.z)};
 const entranceCoordinates={x:coordinate(route.x),z:coordinate(route.z)};
 const street=gameStreet(route.x,route.z,district);
 const commercial=commercialKinds.has(route.kind)&&!publicCategories.has(route.kind);
 const floor=ctx.floor||(outdoor?'Open-air / street level':'Ground level (game entrance)');
 const unit=inside?spot.label:(outdoor?'Open-air point':'Entrance unit · '+normal(route.id));
 const property={propertyId:propertyId(id),spotId:spot.id,routeId:route.id,name:spot.label,type,building,unit,floor,street,locality,district,city:'Mumbai (fictional game)',state:'Maharashtra (game setting)',pinCode:null,latitude:null,longitude:null,addressVerified:false,gameCoordinates,entranceCoordinates,isInterior:inside,commercial,commercialStatus:commercial?'Existing game business location — not a real lease or offer':'Not a commercial listing'};
 property.address=[unit,building,street,locality,property.city,property.state].filter(Boolean).join(', ');
 return property;
}
/** One parent record per reachable marker; activity rooms and points are indexed
    as game-only sub-units whose waypoint is the exterior entrance. */
export function buildPropertyDirectory(spots,world={},ctx={}){
 const records=[],byId=new Map(),seen=new Set();
 for(const s of spots||[]){
  if(!s?.id||!s.label||!Number.isFinite(s.x)||!Number.isFinite(s.z)||s.indoor||s.kind==='exit'||s.kind==='exitHome'||s.homeOf||s.lobbyOf||seen.has(s.id))continue;
  seen.add(s.id);
  const p=gameProperty(s,ctx);p.units=[];records.push(p);byId.set(s.id,{p,s});
 }
 const added=new Set(records.map(r=>r.propertyId));
 for(const room of world.stores||[]){
  const routeId=room.homeOf||room.lobbyOf||room.entranceOf||room.id;
  const parent=byId.get(routeId);
  if(!parent||!room.room)continue;
  const floor=room.lobbyOf?'Ground-level lobby (game)':room.homeOf?((world.stores||[]).find(v=>v.lobbyOf===room.homeOf)?.floor!=null?'Home floor '+(world.stores||[]).find(v=>v.lobbyOf===room.homeOf).floor+' (game)':'Residential interior (game)'):'Interior level (game)';
  const make=(point,id,type)=>gameProperty(point,{...ctx,routeSpot:parent.s,parent:room,id,type,floor});
  if(room.id!==routeId){
   const point={id:room.id,label:room.label,x:room.room.enter?.x??room.room.cx,z:room.room.enter?.z??room.room.cz};
   const p=make(point,room.id,'Building interior');
   if(!added.has(p.propertyId)){parent.p.units.push(p);added.add(p.propertyId)}
  }
  for(const q of room.room.points||[]){
   if(!q?.id||!q.label||!Number.isFinite(q.x)||!Number.isFinite(q.z)||['exit','exitHome','exitBuilding','exitStore'].includes(q.kind))continue;
   // Full room IDs disambiguate short marker names across venues.
   const id=q.id.startsWith(room.id+'-')?q.id:room.id+'-'+q.id;
   const p=make(q,id,'Interior activity point');
   if(!added.has(p.propertyId)){parent.p.units.push(p);added.add(p.propertyId)}
  }
 }
 return records;
}
const norm=(s)=>String(s??'').toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g,' ').trim();
export const PROPERTY_SEARCH_FIELDS=[
 ['all','All address fields'],['name','Place name'],['propertyId','Game property ID'],['address','Full game address'],['street','Game street'],['locality','Locality'],['district','District'],['building','Building'],['unit','Unit / activity'],['floor','Floor'],['city','City'],['state','State'],['coordinates','Game GPS (X, Z)'],['pinCode','Real PIN (not verified)']
];
const textOf=(p)=>[p.name,p.type,p.propertyId,p.spotId,p.routeId,p.building,p.unit,p.floor,p.street,p.locality,p.district,p.city,p.state,p.address,p.commercial?'commercial business shop space':'',p.commercial?p.commercialStatus:'',`X ${p.gameCoordinates.x} Z ${p.gameCoordinates.z}`].join(' ');
function exactCoordinates(query){
 const t=String(query??'').trim().replace(/(?:x|z)\s*[:=]?\s*/ig,'').replace(/[,;]+/g,' ').trim();
 if(!/^-?\d+(?:\.\d+)?\s+-?\d+(?:\.\d+)?$/.test(t))return null;
 const a=t.split(/\s+/).map(Number);return {x:a[0],z:a[1]};
}
export function propertyMatches(p,query='',field='all'){
 if(!query.trim())return true;
 if(field==='coordinates'){
  const q=exactCoordinates(query);if(!q)return false;
  return p.gameCoordinates.x===q.x&&p.gameCoordinates.z===q.z;
 }
 if(field==='pinCode')return Boolean(p.addressVerified&&p.pinCode!=null&&String(p.pinCode)===query.trim());
 const words=norm(query).split(' ').filter(Boolean);
 const target=norm(field==='all'?textOf(p):p[field]);
 return words.every(w=>target.includes(w));
}
export function matchingProperties(p,q='',field='all'){
 if(!q.trim())return [p];
 return [p,...(p.units||[])].filter(r=>propertyMatches(r,q,field));
}
export function gameCoordinateText(p){return `X ${p.gameCoordinates.x??'—'}, Z ${p.gameCoordinates.z??'—'}`}

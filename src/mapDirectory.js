import {buildPropertyDirectory,PROPERTY_SEARCH_FIELDS,matchingProperties,gameCoordinateText} from './propertyDirectory.js';
/* A compact city atlas of the actual playable coordinate system, not a real-world Mumbai street map. */
const roads=[[-102,-7.4,300,14.8],[-7.4,-82,14.8,164],[-102,-82,12,164],[90,-82,12,164],[-102,-82,204,12],[-102,70,204,12],[180,-69,12,138],[105,-6,10,58],[105,-52,90,12],[105,40,90,12]];
const districtRegions=[
 ['Bandra West',-81,-65,72,56],['Andheri',9,-65,74,56],['Dadar',-81,9,72,56],['BKC',9,9,74,56],
 ['Harbour Extension',106,-65,72,57],['Harbour Extension',116,10,61,29],['Colaba Waterfront',-89,34,14,35],['Juhu Coast (game)',-136,-64,32,33]
];
const labels=[['BANDRA WEST','Bandra West',-48,-58],['ANDHERI','Andheri',49,-58],['DADAR','Dadar',-52,58],['BKC','BKC',50,58],['HARBOUR','Harbour Extension',146,-57],['HARBOUR SOUTH','Harbour Extension',150,36],['MARINE DRIVE','Marine Drive',-93,23],['COLABA','Colaba Waterfront',-81,39],['JUHU','Juhu Coast (game)',-118,-60]];
export const CATEGORIES=[
 ['all','All places'],['day','Your day'],['transport','Transport'],['food','Food & cafés'],
 ['shops','Shops & games'],['properties','Commercial spaces'],['buildings','Buildings & services'],['parks','Parks & leisure']
];
const icons={day:'◆',transport:'▣',food:'●',shops:'■',buildings:'▥',parks:'✳'};
const palettes={day:'#ffc788',transport:'#bb9df9',food:'#ffc58b',shops:'#77d9d0',buildings:'#9fe2b8',parks:'#9fd27e'};
const lower=(v)=>String(v||'').toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g,' ').trim();
export function atlasCategory(s,ctx={}){
 if(s.kind==='ferry'||s.kind==='airport'||s.kind==='travel'||s.kind==='bus'||s.kind==='busStop'||s.kind==='rickshaw'||/bus|auto|metro|rail|local station/i.test(s.service||'')||/\bbus stop\b/i.test(s.label))return 'transport';
 if(s.kind==='food'||s.kind==='stall'||s.type==='cafe')return 'food';
 if(s.kind==='store'&&!['hospital','office','clinic','lobby','residential'].includes(s.type))return 'shops';
 if(['work','home','hospital','building','office','clinic','lobby','service','civic','hotel'].includes(s.kind)||['hospital','office','clinic','lobby','residential'].includes(s.type))return 'buildings';
 return 'parks';
}
export function atlasEntries(spots,ctx={}){
 const registry=buildPropertyDirectory(spots,ctx.world||{},ctx),byId=new Map(spots.filter(Boolean).map(s=>[s.id,s]));
 return registry.map(property=>{const s=byId.get(property.routeId);return {spot:s,property,category:atlasCategory(s,ctx),district:property.district,day:s.id===ctx.home||s.id===ctx.work||s.id===ctx.route,dist:Math.round(Math.hypot((ctx.player?.x??0)-s.x,(ctx.player?.z??0)-s.z))}});
}
export function filterAtlas(entries,category='all',query='',district='',field='all'){
 const words=lower(query).split(' ').filter(Boolean);let d=lower(district);
 const queryMatches=e=>matchingProperties(e.property,query,field).length>0||(field==='all'&&words.every(w=>lower(e.spot.label+' '+(e.spot.sub||'')+' '+e.district+' '+e.spot.kind+' '+(e.spot.service||'')+' '+CATEGORIES.find(c=>c[0]===e.category)?.[1]).includes(w)));
 return entries.filter(e=>(category==='all'||e.category===category||category==='day'&&e.day||category==='properties'&&e.property.commercial)&&(!d||lower(e.district).startsWith(d))&&queryMatches(e)).sort((a,b)=>Number(b.day)-Number(a.day)||a.dist-b.dist||a.spot.label.localeCompare(b.spot.label));
}
const m=(c,txt,x,z,size=16,col='#a3b9ae',align='center')=>{c.fillStyle=col;c.textAlign=align;c.font='800 '+size+'px system-ui';c.fillText(txt,x,z)};
const line=(c,x,y,xx,yy)=>{c.beginPath();c.moveTo(x,y);c.lineTo(xx,yy);c.stroke()};
const rect=(c,x,y,w,h)=>{c.beginPath();if(c.roundRect)c.roundRect(x,y,w,h,5);else c.rect(x,y,w,h)};
function pinColor(e,ctx){return e.spot.id===ctx.route?'#73b9ff':e.spot.id===ctx.home?'#ffc788':e.spot.id===ctx.work?'#96e8ba':e.spot.kind==='bus'||e.spot.kind==='busStop'||e.spot.service==='bus'?'#f5b562':palettes[e.category]||'#9daea3'}
export function atlasTransform(canvas){const w=canvas.width,h=canvas.height,s=Math.min((w-32)/342,(h-42)/172),ox=(w-342*s)/2,oy=(h-172*s)/2;return {s,px:x=>ox+(x+140)*s,pz:z=>oy+(z+86)*s}}
export function drawAtlas(canvas,world,ctx,entries,filtered=entries,district=''){
 const c=canvas.getContext('2d'),w=canvas.width,h=canvas.height,{s,px,pz}=atlasTransform(canvas),show=new Set(filtered.map(e=>e.spot.id));
 c.fillStyle='#0b2024';c.fillRect(0,0,w,h);const gr=c.createLinearGradient(0,0,w,h);gr.addColorStop(0,'#123d49');gr.addColorStop(1,'#113031');c.fillStyle=gr;c.fillRect(0,0,w,h);
 c.fillStyle='#29483b';c.fillRect(px(-104),pz(-84),300*s,168*s);c.fillStyle='#c6b18a';c.fillRect(px(-137),pz(-66),34*s,37*s);
 // Coast contour and restrained block shading. Road locations mirror the existing playable geometry.
 c.strokeStyle='#628c89';c.lineWidth=1.5;line(c,px(-104),pz(-84),px(-104),pz(84));
 for(const [name,x,z,ww,dd] of districtRegions){c.fillStyle=name==='Juhu Coast (game)'?'#d1bb8b':district&&name===district?'#58827255':'#365949';rect(c,px(x),pz(z),ww*s,dd*s);c.fill()}
 c.fillStyle='#26383a';for(const [x,z,ww,dd] of roads)c.fillRect(px(x),pz(z),ww*s,dd*s);
 c.strokeStyle='#5a695f';c.lineWidth=1.4;
 for(const [x,z,ww,dd] of roads){if(ww>dd){line(c,px(x),pz(z),px(x+ww),pz(z));line(c,px(x),pz(z+dd),px(x+ww),pz(z+dd))}else{line(c,px(x),pz(z),px(x),pz(z+dd));line(c,px(x+ww),pz(z),px(x+ww),pz(z+dd))}}
 for(const r of world.buildingRects||[]){c.fillStyle='#759486';c.globalAlpha=.65;c.fillRect(px(r.x-r.w/2),pz(r.z-r.d/2),r.w*s,r.d*s);c.globalAlpha=1}
 // Rail & Metro lines, using the actual in-game alignment, not live transit data.
 c.setLineDash([5,6]);c.lineWidth=2.4;c.strokeStyle='#a484dc';line(c,px(0),pz(-84),px(0),pz(84));if(world.metro){c.strokeStyle='#78b8ee';line(c,px(100),pz(-84),px(100),pz(84))}c.setLineDash([]);
 const hits=[];for(const [txt,name,x,z] of labels){const xx=px(x),zz=pz(z),sm=txt==='MARINE DRIVE'?15:19;c.font='800 '+sm+'px system-ui';const ww=c.measureText(txt).width+16;rect(c,xx-ww/2,zz-24,ww,29);c.fillStyle=district===name?'#26685e':'#152e2bd8';c.fill();m(c,txt,xx,zz-4,sm,'#deeee4');hits.push({type:'district',district:name,x:xx,y:zz-11,w:ww,h:29})}
 m(c,'S.V. ROAD',px(69),pz(0)+4,13,'#b2c1b2');m(c,'ARABIAN SEA',px(-100)-2,pz(-66),12,'#a3d9de','left');
 const player=ctx.player,selected=entries.find(e=>e.spot.id===ctx.route);
 // This dotted line is a compass bearing only; it cannot promise a traversable turn-by-turn route.
 if(player&&selected){c.strokeStyle='#7bc7ffb5';c.lineWidth=3;c.setLineDash([8,8]);line(c,px(player.x),pz(player.z),px(selected.spot.x),pz(selected.spot.z));c.setLineDash([])}
 for(const e of entries){const sp=e.spot,xx=px(sp.x),yy=pz(sp.z),on=show.has(sp.id),main=sp.id===ctx.route||sp.id===ctx.home||sp.id===ctx.work;rDraw(main,on,e,xx,yy);if(on)hits.push({type:'spot',id:sp.id,x:xx,y:yy,r:19})}
 function rDraw(main,on,e,xx,yy){c.globalAlpha=on||main?1:.24;c.beginPath();c.arc(xx,yy,main?9:6,0,Math.PI*2);c.fillStyle='#152528';c.fill();c.beginPath();c.arc(xx,yy,main?6.8:4.5,0,Math.PI*2);c.fillStyle=pinColor(e,ctx);c.fill();if(main){c.strokeStyle='#edf9f3bd';c.lineWidth=1.2;c.stroke()}c.globalAlpha=1}
 if(player){c.save();c.translate(px(player.x),pz(player.z));c.rotate(-(ctx.yaw||0)+Math.PI);c.beginPath();c.moveTo(0,-12);c.lineTo(-8,8);c.lineTo(0,4);c.lineTo(8,8);c.closePath();c.fillStyle='#fffdf2';c.fill();c.strokeStyle='#14242d';c.lineWidth=2;c.stroke();c.restore()}
 m(c,'N ↑',w-28,25,15,'#e4bf8d');m(c,'GAME WORLD  ·  50 m',w-32,h-9,12,'#c4d7cd','right');c.strokeStyle='#c4d7cd';c.lineWidth=2;line(c,w-42-50*s,h-15,w-42,h-15);
 return hits
}
export const atlasMarkup=()=>'<div class="city-atlas"><div class="atlas-map-side"><div class="atlas-tag">PLAYABLE CITY • MUMBAI-INSPIRED</div><canvas class="map-large atlas-canvas" id="largeMap" width="800" height="490" aria-label="Interactive fictional Mumbai map; use destination directory for keyboard navigation"></canvas><div class="atlas-legend"><span><i style="background:#fffdf2"></i>You</span><span><i style="background:#ffc788"></i>Home</span><span><i style="background:#96e8ba"></i>Work</span><span><i style="background:#bb9df9"></i>Transit</span><span><i style="background:#73b9ff"></i>Waypoint</span></div><div class="atlas-help">Tap a pin for an in-game waypoint or a district label to filter. Dotted blue line = bearing, not a street route. Game GPS uses local X/Z coordinates, not real latitude/longitude.</div><div id="atlasRoute" class="atlas-route" aria-live="polite"></div></div><section class="atlas-dir-side" aria-label="Destination directory"><div class="atlas-filter"><label for="atlasSearch">Find a place or game address</label><input type="search" autocomplete="off" id="atlasSearch" placeholder="Name, MBL ID, locality, game street…" /><label for="atlasSearchField">Search field</label><select id="atlasSearchField" aria-describedby="atlasAddressHelp"></select><p id="atlasAddressHelp" class="atlas-help">All addresses and MBL property IDs are fictional. Real PIN codes and latitude/longitude are not verified.</p><label for="atlasDistrict">District</label><select id="atlasDistrict"><option value="">All districts</option></select><div class="atlas-chips" id="atlasChips"></div></div><div id="atlasCount" class="atlas-help" aria-live="polite"></div><div class="shop-directory atlas-list" id="shopDirectory"></div></section></div>';
function el(tag,txt,cls){const n=document.createElement(tag);if(txt)n.textContent=txt;if(cls)n.className=cls;return n}
export function mountAtlas(root,{world,spots,ctx,storeOpen,onNavigate,locked}){
 const find=id=>root.querySelector('#'+id),canvas=find('largeMap'),search=find('atlasSearch'),fieldSelect=find('atlasSearchField'),selector=find('atlasDistrict'),chips=find('atlasChips'),list=find('shopDirectory'),count=find('atlasCount'),routeEl=find('atlasRoute');
 for(const [id,label] of PROPERTY_SEARCH_FIELDS){const o=el('option',label);o.value=id;fieldSelect.append(o)}
 const entries=atlasEntries(spots,{...ctx,world});let cats='all',district='',hits=[];
 const unique=new Set();for(const e of entries)unique.add(e.district.split(' · ')[0]);for(const d of [...unique].sort()){const o=el('option',d);o.value=d;selector.append(o)}
 const dest=entries.find(e=>e.spot.id===ctx.route);routeEl.textContent=locked?'Current mission navigation is locked until finished or cancelled.':dest?'Current destination · '+dest.spot.label+' · ~'+dest.dist+' m':'Choose a destination to set an in-game waypoint.';
 for(const [cat,name] of CATEGORIES){const b=el('button',name,'atlas-chip');b.type='button';b.dataset.cat=cat;b.onclick=()=>{cats=cat;refresh()};chips.append(b)}
 function refresh(){
  for(const b of chips.children){b.classList.toggle('active',b.dataset.cat===cats);b.setAttribute('aria-pressed',b.dataset.cat===cats?'true':'false')}
  const field=fieldSelect.value||'all';const filtered=filterAtlas(entries,cats,search.value,district,field);hits=drawAtlas(canvas,world,ctx,entries,filtered,district);
  count.textContent=filtered.length+' playable destination'+(filtered.length===1?'':'s')+' · '+filtered.reduce((n,e)=>n+(e.property.units?.length||0),0)+' linked indoor points';list.replaceChildren();
  for(const e of filtered){
   const s=e.spot,p=e.property,b=el('button','','atlas-entry'),record=el('article','','atlas-record'),sym=el('span',icons[e.category]||'●','atlas-pin'),text=el('span','','atlas-entry-text'),name=el('strong',s.label),hours=s.from!==undefined&&s.to!==undefined?(storeOpen(s,ctx.time)?'Open':'Closed'):'',meta=el('small',e.district+' · '+e.dist+' game m'+(hours?' · '+hours:'')),code=el('small',p.propertyId+' · '+gameCoordinateText(p),'atlas-id');
   sym.style.color=pinColor(e,ctx);b.type='button';b.dataset.spot=s.id;b.classList.toggle('recommended',s.id===ctx.route);b.disabled=!!locked;text.append(name,meta,code);b.append(sym,text,el('span','›','atlas-chevron'));b.onclick=()=>onNavigate(s);record.append(b);
   const details=el('details','','atlas-address'),summary=el('summary','Game address & property details');details.append(summary);
   const dl=el('dl','','atlas-property-fields');const row=(k,v)=>{dl.append(el('dt',k),el('dd',String(v??'Not known')))};
   row('Property ID',p.propertyId);row('Type',p.type);row('Building',p.building);row('Unit',p.unit);row('Floor',p.floor);row('Game street',p.street);row('Locality',p.locality);row('District',p.district);row('City',p.city);row('State',p.state);row('Game coordinates',gameCoordinateText(p));row('Real PIN code','Not verified');row('Real latitude / longitude','Not verified');if(p.commercial)row('Commercial status',p.commercialStatus);details.append(dl);
   if(p.units?.length){const hits=matchingProperties(p,search.value,field).filter(u=>u!==p),units=el('section','','atlas-indoor-addresses');units.append(el('h5','Linked interior destinations'));
    const show=hits.length?hits:p.units;for(const u of show){const item=el('div','','atlas-unit'),title=el('strong',u.name),sub=el('small',u.propertyId+' · '+u.floor),coords=el('small',gameCoordinateText(u)+' (interior)');item.append(title,sub,coords,el('small','Waypoint: '+p.name+' entrance'));units.append(item)}
    details.append(units);if(search.value.trim()&&hits.length)details.open=true;
   }
   record.append(details);list.append(record)
  }
  if(!filtered.length)list.append(el('div',field==='pinCode'?'Real PIN codes are not verified. Use a game property ID or locality instead.':'No matching playable addresses. Try another search field or district.','atlas-empty'))
 }
 search.addEventListener('input',refresh);fieldSelect.onchange=()=>{search.placeholder=fieldSelect.value==='coordinates'?'Enter X, Z e.g. -25, -10.4':'Name, MBL ID, locality, game street…';refresh()};selector.onchange=()=>{district=selector.value;refresh()};
 canvas.onclick=e=>{const r=canvas.getBoundingClientRect(),x=(e.clientX-r.left)*canvas.width/r.width,y=(e.clientY-r.top)*canvas.height/r.height,ps=hits.filter(h=>h.type==='spot').map(h=>({h,d:Math.hypot(x-h.x,y-h.y)})).filter(q=>q.d<q.h.r).sort((a,b)=>a.d-b.d);
  if(ps.length&&!locked){const found=entries.find(q=>q.spot.id===ps[0].h.id);if(found)onNavigate(found.spot);return}
  const hit=hits.find(h=>h.type==='district'&&Math.abs(x-h.x)<h.w/2&&Math.abs(y-h.y)<h.h/2);if(hit){district=district===hit.district?'':hit.district;selector.value=district;refresh()}
 };refresh()
}

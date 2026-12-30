// The street is a compact fictional Mumbai, not a complete real-city digital twin.
// Existing street markers and save IDs stay intact. Add selective, walkable interiors
// behind the actual ground-level doors without moving the visible road network.
import * as THREE from 'three';
import {spots,mat,std,box,ball,cyl,sign,roughTexture,canvasTexture,human} from './world.js';

const VENUES=[
 {spot:'luxWork',id:'office-kalpana',type:'office',name:'Kalpana Brand Works · Studio',brand:'KALPANA BRAND WORKS',subtitle:'CREATIVE STUDIO • RECEPTION',w:17,d:19,open:9,close:20,accent:0x405b6b,floor:0xc6b9a5,staff:'Ira Joshi',role:'Studio receptionist',shirt:0x887c68},
 {spot:'midWork',id:'office-lotus',type:'office',name:'Lotus Ledger Services · Office',brand:'LOTUS LEDGER SERVICES',subtitle:'ACCOUNTS • PAYROLL • RECEPTION',w:15,d:17,open:8,close:19,accent:0x486658,floor:0xbcc3b9,staff:'Nisha Rao',role:'Accounts receptionist',shirt:0x687e71},
 {spot:'poorWork',id:'rafiq-interior',type:'kirana',name:'Rafiq General Store · Kirana',brand:'RAFIQ GENERAL STORE',subtitle:'KIRANA • DAILY ESSENTIALS',w:13,d:15,open:8,close:21,accent:0x906c43,floor:0xc5baa5,staff:'Zain Merchant',role:'Store assistant',shirt:0xb69b64,
  items:[['Rice 1 kg',85,0xe2d3a7],['Dal 500 g',68,0xa78043],['Tea leaves',120,0x667c4e],['Cooking oil 1 L',145,0xbb924a],['Soap',32,0xe1e1d2],['Notebook',45,0x647eae],['Milk carton',34,0xeae0d2]]},
 {spot:'cityHospital',id:'hospital-reception',type:'hospital',name:'City Hospital · Reception & ward',brand:'CITY HOSPITAL',subtitle:'RECEPTION • OUTPATIENT CARE',w:18,d:18,open:0,close:24,accent:0x4d8e8e,floor:0xd2dad4,staff:'Asha Patil',role:'Hospital receptionist',shirt:0x448a8d},
 {spot:'policeStation',id:'police-reception',type:'police',name:'Neighbourhood Police Station',brand:'POLICE STATION',subtitle:'PUBLIC RECEPTION • INCIDENT DESK',w:16,d:17,open:0,close:24,accent:0x5a674c,floor:0xbeb7a7,staff:'Inspector S. Patil',role:'Police officer',shirt:0xb9a477},
 {spot:'districtCourt',id:'court-hearing',type:'court',name:'District Court · Hearing room',brand:'DISTRICT COURT',subtitle:'FICTIONAL HEARINGS • PUBLIC GALLERY',w:18,d:20,open:9,close:18,accent:0x63564a,floor:0xc4b4a0,staff:'Advocate Mira Shah',role:'Lawyer',shirt:0x323a40},
 {spot:'licensedPropShop',id:'licensed-prop-room',type:'licensed',name:'Licensed Gun Shop · Fictional display collection',brand:'LICENSED PROP SHOP',subtitle:'GAME PERMIT • DISPLAY PROPS ONLY',w:14,d:16,open:0,close:24,accent:0x3e6a66,floor:0xc7bfae,staff:'Dev Rao',role:'Fictional collection clerk',shirt:0x56756e},
 {spot:'heritageHotel',id:'heritage-hotel-lobby',type:'hotel',name:'Sagar Palace · Lobby & Fitness Club',brand:'SAGAR PALACE',subtitle:'FIVE-STAR GAME HOTEL • RECEPTION',w:20,d:23,open:0,close:24,accent:0x76604e,floor:0xe4ceb2,staff:'Rhea D’Souza',role:'Hotel reception',shirt:0x594b45},
 {spot:'heritageHotel',id:'heritage-hotel-suite',type:'hotelSuite',name:'Sagar Palace · Private Sea-view Suite',brand:'SAGAR PALACE',subtitle:'GUEST SUITE • GAME HOTEL',w:13,d:17,open:0,close:24,accent:0x907963,floor:0xe6d4b5,staff:'',role:'',shirt:0x594b45}
];
// Actual front-wall positions from world.js. Keep trim inside façade and leave the
// walkable sidewalk unobstructed. A marker is always retained at the existing spot.
const FRONTS={luxHome:-12,midHome:-12,poorHome:13,luxWork:12,midWork:-12,poorWork:12,cityHospital:-13.5,policeStation:-42,districtCourt:-40,licensedPropShop:-40.5,heritageHotel:-44};
export const BUILDING_ROOM_IDS=VENUES.map(v=>v.id);
export function buildingForSpot(world,spotId){return world.stores.find(s=>s.entranceOf===spotId)||null}

function doorway(city,sp,kind){
 const wallZ=FRONTS[sp.id],front=sp.z<0?1:-1;
 const g=new THREE.Group();g.position.set(sp.x,.24,wallZ+front*.25);g.rotation.y=front===1?0:Math.PI;g.userData.noCollider=true;city.add(g);
 const metal=std(0x303e41,{roughness:.4,metalness:.7}),glass=std(kind==='home'?0x627979:0x455e66,{roughness:.25,metalness:.45}),warm=std(0x9e7954,{roughness:.65,metalness:.25}),light=std(0xead8bc,{emissive:0xf4d6a2,emissiveIntensity:.45});
 const frame=kind==='home'?warm:metal;
 box(g,frame,0,1.21,0,2.40,2.42,.16,false);
 box(g,glass,0,1.20,.092,2.18,2.22,.045,false);
 for(const x of [-1.12,0,1.12])box(g,frame,x,1.20,.14,.085,2.27,.09,false);
 box(g,frame,0,.07,.14,2.30,.09,.09,false);box(g,frame,0,2.34,.14,2.30,.085,.09,false);
 for(const x of [-.17,.17])box(g,kind==='home'?metal:warm,x,1.03,.23,.045,.42,.08,false);
 box(g,frame,0,2.55,.09,2.65,.14,.52,false);box(g,light,0,2.48,.31,1.6,.05,.045,false);
 if(kind==='hospital')sign(g,'ENTRANCE','RECEPTION',0,2.72,.19,2.5,.24,0,'#315d5e','#e6f4f0');
 const ring=new THREE.Mesh(new THREE.RingGeometry(.53,.67,28),new THREE.MeshBasicMaterial({color:0xffd28f,transparent:true,opacity:.8,side:THREE.DoubleSide}));ring.rotation.x=-Math.PI/2;ring.position.set(sp.x,.27,sp.z);city.add(ring);
}

function makeRoom(scene,world,v,i,mark,floorTex){
 const sp=spots.find(s=>s.id===v.spot),w=v.w,d=v.d,cx=680+i*50,cz=-40;
 const g=new THREE.Group();g.position.set(cx,0,cz);g.visible=false;scene.add(g);
 const accent=std(v.accent,{roughness:.8}),paint=mat(0xe3e1d7,.9),plaster=mat(0xc3c4b8,.92),ceiling=mat(0xece8de),white=mat(0xe9e8de),alum=std(0x607173,{roughness:.36,metalness:.68}),wood=std(0x96734f,{roughness:.74}),dark=mat(0x263238,.6),fabric=mat(v.type==='hospital'?0x83a5a3:v.accent,.95);
 const fTex=floorTex.clone();fTex.repeat.set(w/3,d/3);fTex.needsUpdate=true;
 const floor=std(v.floor,{map:fTex,bumpMap:fTex,bumpScale:.009,roughness:.56});
 const r={group:g,cx,cz,w,d,rects:[],points:[],shoppers:[],enter:{x:cx,z:cz-d/2+2.25},exit:{x:cx,z:cz-d/2+1.05}};
 const store={id:v.id,entranceOf:v.spot,x:sp.x,z:sp.z,streetExit:{x:sp.x,z:sp.z+(sp.z>0?-.8:.8)},label:v.name,sub:v.subtitle,kind:'buildingRoom',district:sp.district,type:v.type,from:v.open,to:v.close,width:w,depth:d,items:v.items||[],theme:v.accent,staff:v.staff,room:r};
 const add=(m,x,y,z,a,b,c,cast=false)=>box(g,m,x,y,z,a,b,c,cast);
 const b=(m,x,y,z,a,h,dep)=>box(g,m,x,y,z,a,h,dep,true);
 const rect=(x,z,a,dep)=>r.rects.push({x:cx+x,z:cz+z,w:a,d:dep});
 const point=(key,name,sub,x,z,kind,extra={})=>{mark(g,r.points,v.id+'-'+key,name,sub,x,z,kind);Object.assign(r.points[r.points.length-1],extra)};
 const entrance=-d/2,back=d/2;
 add(floor,0,-.065,0,w,.13,d);add(ceiling,0,3.62,0,w,.16,d);
 // Explicit exterior-driven hall boundaries with 2.6m double-door opening.
 b(paint,0,1.8,back,w,3.6,.18);b(paint,-w/2,1.8,0,.18,3.6,d);b(paint,w/2,1.8,0,.18,3.6,d);
 b(paint,-w/4-.65,1.8,entrance,w/2-1.3,3.6,.18);b(paint,w/4+.65,1.8,entrance,w/2-1.3,3.6,.18);b(paint,0,3.12,entrance,2.6,.96,.18);
 // Real framed, half-open doors: a shallow dark vestibule visually terminates the room.
 const vestibule=new THREE.Group();vestibule.userData.noCollider=true;g.add(vestibule);
 box(vestibule,dark,0,1.25,entrance-.76,2.6,2.5,.12,false);
 for(const sx of [-1,1]){
  box(vestibule,alum,sx*1.28,1.26,entrance+.025,.10,2.5,.10,false);
  box(vestibule,alum,sx*.94,1.25,entrance+.025,.68,2.45,.075,false);
  box(vestibule,std(0x93b0b1,{transparent:true,opacity:.38,roughness:.2,depthWrite:false}),sx*.94,1.25,entrance+.075,.52,2.29,.025,false);
  box(vestibule,alum,sx*.62,1.03,entrance+.125,.045,.3,.06,false);
 }
 box(vestibule,alum,0,2.50,entrance+.05,2.63,.1,.11,false);
 sign(g,'EXIT','STREET LEVEL',0,2.84,entrance+.13,1.7,.43,0,'#225841','#e4f5df');
 add(accent,0,.035,entrance+1.75,2.2,.02,2.8);
 for(const x of [-w/2+.13,w/2-.13])add(plaster,x,.11,0,.16,.22,d-.15);
 add(plaster,0,.11,back-.13,w-.15,.22,.16);
 // Soft daylight panels, low-cost emissive fixtures. No shadow-casting point lights.
 const lamp=std(0xfff5de,{emissive:0xffe8c8,emissiveIntensity:.75,roughness:.6});
 for(const x of [-w*.29,w*.29])for(let z=entrance+2;z<back-1;z+=4.4){add(alum,x,3.49,z,1.36,.08,.38);add(lamp,x,3.43,z,1.22,.055,.30)}
 const localLight=new THREE.PointLight(v.type==='hospital'?0xdcefff:0xffe9d0,29,18,1.5);localLight.position.set(0,3.1,0);g.add(localLight);
 const skylines=canvasTexture(512,256,(ctx,W,H)=>{let gr=ctx.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#86a7b7');gr.addColorStop(1,'#d2d8c6');ctx.fillStyle=gr;ctx.fillRect(0,0,W,H);for(let j=0;j<12;j++){let x=(j*61)%W,h=36+(j*31)%146;ctx.fillStyle=['#8c9693','#7e9194','#a9a99e'][j%3];ctx.fillRect(x,H-h,49,h);ctx.fillStyle='#afbab6';for(let y=H-h+8;y<H-8;y+=18)for(let k=0;k<3;k++)ctx.fillRect(x+7+k*12,y,6,9)}});
 const windowMat=new THREE.MeshBasicMaterial({map:skylines});
 for(const x of [-w*.29,w*.29]){let pane=new THREE.Mesh(new THREE.PlaneGeometry(3.05,1.65),windowMat);pane.position.set(x,2.25,back-.105);pane.rotation.y=Math.PI;g.add(pane);for(const xx of [-1.55,0,1.55])add(alum,x+xx,2.25,back-.145,.075,1.73,.055);for(const y of [1.40,3.10])add(alum,x,y,back-.145,3.18,.07,.055);}
 sign(g,v.brand,v.subtitle,0,3.10,back-.14,Math.min(w-2,6.8),.7,Math.PI,'#263c3b','#f1ead8');
 const plant=(x,z)=>{cyl(g,mat(0x877163),x,.25,z,.26,.50,false);for(let k=0;k<5;k++)ball(g,mat([0x467256,0x64824e,0x3c6853][k%3]),x+Math.cos(k*2.1)*.16,.66+k*.07,z+Math.sin(k*2.1)*.17,.23,.22,.19,false);rect(x,z,.6,.6)};
 plant(-w/2+.6,entrance+.8);plant(w/2-.6,back-.8);
 const chair=(x,z,col=fabric)=>{b(col,x,.48,z,.56,.12,.55);b(col,x,.86,z-.24,.55,.57,.11);for(const a of [-.22,.22])for(const c of [-.21,.21])add(alum,x+a,.22,z+c,.055,.45,.055)};
 const bench=(x,z)=>{b(fabric,x,.53,z,2.5,.20,.72);b(fabric,x,.91,z+.28,2.5,.54,.14);for(const i of [-1,0,1]){add(alum,x+i*1.05,.25,z,.07,.50,.65);add(alum,x+i*1.12,.72,z,.07,.08,.68)}rect(x,z,2.6,.88)};
 const computer=(x,z,y=1.02)=>{add(dark,x,y+.29,z,.57,.37,.06);add(alum,x,y+.10,z+.04,.075,.22,.07);add(dark,x,y+.024,z+.03,.31,.05,.21);add(dark,x,y+.014,z-.32,.58,.027,.21);sign(g,v.type==='office'?'WORKSPACE':'DESK','● READY',x,y+.29,z-.035,.49,.27,Math.PI,'#23373f','#c7e0cf')};
 const staffAt=(x,z,name=v.staff,role=v.role,shirt=v.shirt)=>{const q=human(scene,{shirt,pants:0x3e4747,skin:0xad7957,height:1.01,hairLong:role==='Lawyer'||v.type==='hospital'||v.type==='office'});q.g.position.set(cx+x,0,cz+z);q.g.rotation.y=Math.PI;q.g.visible=false;
   const n=Object.assign(q,{id:v.id+'-staff'+(r.staff?'-'+world.npcs.length:''),name,role,indoor:v.id,baseX:cx+x,baseZ:cz+z,seed:280+i,activity:'Receiving visitors',say:'',sayUntil:0,local:true});world.npcs.push(n);if(r.staff)r.shoppers.push(n);else r.staff=n;};
 const reception=(x,z)=>{b(wood,x,.47,z,3.0,.94,.9);b(accent,x,1.0,z,3.16,.1,1.08);computer(x-.7,z);add(white,x+.5,1.095,z,.6,.05,.35);rect(x,z,3.18,1.14);staffAt(x,z+.98);point('info','Reception','Ask about the building and opening hours',x,z-1.35,'buildingInfo')};
 if(v.type==='hotelSuite')point('exit','Return to lobby','Leave your suite via the guest corridor',0,entrance+1.04,'hotelReturn');else point('exit','Exit to street','Return to the actual ground-level entrance',0,entrance+1.04,'exit');
 if(v.type==='office'){
   reception(-w*.25,entrance+4.45);bench(w*.29,entrance+4.05);
   sign(g,v.id==='office-kalpana'?'WORK STUDIO':'ACCOUNTS DESK','STAFF AREA • SHIFT CHECK-IN',-w/2+.16,2.1,.1,3.4,.56,Math.PI/2,'#344b4c','#f0eddb');
   // Desks in two rows with a central, unobstructed aisle. Individual monitor
   // stands and chairs give an actual workplace rather than a blank lobby.
   for(const x of [-w*.26,w*.26])for(const z of [-.4,3.1]){b(wood,x,.48,z,2.35,.90,.94);add(white,x,1,z,2.44,.10,1.0);computer(x-.5,z+.12);add(wood,x+.55,1.055,z,.45,.04,.34);chair(x,z-1.05);rect(x,z-.55,2.47,2.15)}
   const conferenceZ=back-2.1;b(wood,0,.47,conferenceZ,3.3,.92,1.5);add(alum,0,.97,conferenceZ,3.42,.095,1.6);for(const x of [-1,1])chair(x,conferenceZ-1.13,fabric);rect(0,conferenceZ-.4,3.50,2.4);
   point('shift','Workstation','Check in for your job or ask about vacancies',0,1.5,'workDesk',{workSpot:v.spot});
   point('meeting','Meeting area','Visit the project & meeting room',0,conferenceZ-2.15,'buildingInfo',{info:'Meeting tables and workstations are accessible public demonstration areas. Apply for a position through KaamKhoj; regular shifts start at the workstation.'});
 }else if(v.type==='kirana'){
   const tea=mat(0x65784b),rice=mat(0xd9c49b),packet=mat(0xae6e48),oil=mat(0xcba04e),soap=mat(0x7d98b2),base=[tea,rice,packet,oil,soap];
   const shelf=(x,z)=>{b(wood,x,.12,z,1.0,.24,4.4);for(const a of [-.42,.42])add(alum,x+a,1.05,z,.08,2.10,4.38);for(const yy of [.54,1.16,1.76]){add(wood,x,yy,z,1.04,.08,4.4);for(let j=0;j<8;j++){let zz=z-1.83+j*.51,mm=base[(j+Math.round(yy*4)+(x>0?1:0))%base.length];if((j+Math.round(yy))%3===0)cyl(g,mm,x,yy+.19,zz,.17,.29,false);else add(mm,x,yy+.19,zz,.5,.30,.36)}}rect(x,z,1.12,4.46)};
   shelf(-w*.30,-.2);shelf(w*.30,-.2);
   for(const x of [-w/2+.65,w/2-.65])for(const z of [back-2.5,back-1.45]){b(rice,x,.29,z,.9,.58,.86);add(packet,x,.6,z,.95,.06,.88);rect(x,z,.98,.92)}
   sign(g,'RICE • DAL • DAILY NEEDS','IN-GAME PRICES',0,2.65,back-.15,4.4,.65,Math.PI,'#6e5139','#f7e9c5');
   b(wood,3.7,.51,back-2.0,3.0,1.0,1.14);add(accent,3.7,1.055,back-2.0,3.14,.11,1.25);computer(3.4,back-2.0,1.11);rect(3.7,back-2.0,3.24,1.38);staffAt(3.7,back-.85);
   point('browse','Daily essentials','View groceries and small household supplies',0,-.35,'browse');
   point('checkout','Checkout','Buy items with game rupees',3.45,back-3.60,'counter');
   point('shift','Store work','Start your shop shift or ask about work',0,back-2.5,'workDesk',{workSpot:v.spot});
 }else if(v.type==='police'){
   reception(-w*.25,entrance+4.5);bench(w*.26,entrance+4.0);bench(w*.26,entrance+6.0);
   for(const x of [-w*.26,w*.26]){b(wood,x,.48,back-2.8,3.15,.96,1.15);computer(x-.65,back-2.8);chair(x,back-1.65);rect(x,back-2.45,3.25,2.12)}
   staffAt(w*.26,back-1.45,'Officer Jadhav','Police records officer',0xb9a477);
   sign(g,'INCIDENT REPORTS','TRAFFIC CASES • GAME ONLY',0,2.2,back-.15,4.3,.5,Math.PI,'#45513c','#ebe5ce');
   point('reports','Incident desk','Review reported incidents and game fines',0,.4,'policeDesk');
   point('records','Records desk','Check pending and resolved reports',0,back-4.0,'policeDesk');
   point('permit','Game permit desk','Fictional collection permit · no real licence',0,entrance+4.6,'propPermit');
 }else if(v.type==='licensed'){
   reception(-w*.25,entrance+4.4);bench(w*.27,entrance+3.7);
   const caseGlass=std(0x8ec0ba,{transparent:true,opacity:.26,roughness:.25,depthWrite:false});
   for(const [idx,x] of [-w*.27,w*.27].entries()){
    b(wood,x,.55,.7,2.65,1.1,1.03);add(accent,x,1.12,.7,2.74,.10,1.09);rect(x,.7,2.76,1.12);
    // Brightly labelled sealed presentation boxes; no realistic weapon geometry.
    b(alum,x,1.42,.7,2.2,.46,.72);add(idx?accent:wood,x,1.69,.7,2.12,.055,.68);
    add(caseGlass,x,1.83,.7,2.38,.35,.82);
    sign(g,idx?'SPORT DISPLAY PROP':'CLASSIC DISPLAY PROP','SEALED • GAME ONLY',x,2.18,.13,2.3,.49,Math.PI,'#233b3b','#ecf3e2');
   }
   sign(g,'COLLECTION COUNTER','NO FUNCTIONAL WEAPONS • GAME ONLY',0,2.3,back-.15,5.8,.65,Math.PI,'#294547','#f1ead8');
   point('browse','Display collection','Browse fictional sealed game props',0,-1.35,'propBrowse');
   point('checkout','Checkout counter','Active game permit required',0,3.65,'propBrowse');
 }else if(v.type==='hotel'){
   // Broad arrival aisle, polished marble, gilded trim, concierge, furnished lounge,
   // guest-suite door and a distinct fitness area. Front door stays accessible.
   const gold=std(0xbb9251,{metalness:.48,roughness:.35}),marble=std(0xe1ceaf,{roughness:.42}),velvet=mat(0x6f3d37,.95),green=mat(0x546b60),black=mat(0x333435);
   for(const x of [-w/2+1.1,w/2-1.1])for(const z of [entrance+4,0,back-2]){b(marble,x,1.8,z,.35,3.5,.35);add(gold,x,3.3,z,.46,.28,.46);rect(x,z,.42,.42)}
   add(velvet,0,.028,entrance+5.6,2.5,.025,7.1);add(gold,0,.039,entrance+5.6,2.63,.013,7.3);
   // Keep the actual interaction marker in front of the desk, without overlap.
   b(wood,-5.4,.55,entrance+4.8,4,.98,1.32);add(marble,-5.4,1.095,entrance+4.8,4.15,.13,1.45);computer(-6.1,entrance+4.8,1.17);rect(-5.4,entrance+4.8,4.25,1.52);staffAt(-5.4,entrance+6.05);
   point('checkin','Reception · check-in','Pay for one game night · ₹2,500',-5.4,entrance+2.95,'hotelCheckin');
   sign(g,'CONCIERGE','CHECK-IN • CHECK-OUT',-w/2+.2,2.35,entrance+4.8,4,.64,Math.PI/2,'#584034','#fff0d2');
   for(const z of [entrance+4.3,entrance+7.1]){b(velvet,5.55,.48,z,3.3,.52,.92);b(velvet,5.55,1.0,z+.40,3.3,.55,.14);rect(5.55,z,3.4,1.1)}
   b(wood,5.55,.36,entrance+5.7,1.5,.62,.85);add(marble,5.55,.71,entrance+5.7,1.55,.10,.90);rect(5.55,entrance+5.7,1.68,.98);
   // Guest corridor: the room is entered by walking to a solid modelled door.
   b(gold,3.5,1.32,back-.22,2.85,2.64,.22);b(wood,3.5,1.22,back-.38,2.55,2.44,.105);add(gold,4.27,1.06,back-.48,.08,.22,.07);
   sign(g,'GUEST SUITE','ACTIVE CHECK-IN REQUIRED',3.5,2.98,back-.37,3.4,.55,Math.PI,'#4d4033','#fff0d2');
   point('suite','Guest suite door','Walk to entrance · checked-in guests only',3.5,back-1.48,'hotelRoom');
   // Physical gym, treadmills and equipment stations; each base has explicit collision.
   add(green,-5.3,.025,5.7,7.4,.04,7.8);
   for(const z of [3.3,6.4]){b(black,-6.4,.23,z,1.22,.32,2.45);add(alum,-6.4,.42,z,1.05,.05,2.13);for(const x of [-6.96,-5.84])b(alum,x,.93,z+.87,.075,1.25,.075);b(alum,-6.4,1.32,z+.87,1.27,.10,.12);add(dark,-6.4,1.38,z+.87,.46,.15,.13);rect(-6.4,z,1.35,2.6)}
   for(const z of [4.9,7.7]){b(alum,-2.85,.65,z,.13,1.3,1.05);b(black,-2.85,.43,z-.42,.62,.1,.68);b(black,-2.85,.79,z+.32,.65,.24,.12);rect(-2.85,z,.84,1.24)}
   sign(g,'FITNESS CLUB','CARDIO • GAME EXERCISE',-5.35,2.3,back-.19,5,.69,Math.PI,'#294b44','#f1ead8');
   point('gym','Fitness club · workout','Guest workout · time and stamina',-4.55,2.18,'hotelGym');
 }else if(v.type==='hotelSuite'){
   // Fully walkable suite with sea-inspired framed glazing, upholstered bed,
   // writing desk, lounge seating and an unblocked route to the bed.
   r.staff={g:new THREE.Group()};const gold=std(0xb59b6b,{roughness:.45,metalness:.35}),luxe=mat(0xf5e6ca),velvet=mat(0x426363);
   add(velvet,-2.5,.03,1.55,4.65,.03,5.7);
   b(wood,-2.5,.26,3.2,3.12,.52,2.75);b(luxe,-2.5,.67,3.2,2.98,.32,2.62);add(velvet,-2.5,.865,2.71,3,.10,1.6);b(wood,-2.5,1.05,4.65,3.3,1.38,.25);
   for(const x of [-3.25,-1.75])add(white,x,.96,4.1,1.15,.20,.63);rect(-2.5,3.35,3.40,2.96);
   for(const x of [-4.35,-.65]){b(wood,x,.44,4.3,.75,.88,.68);add(gold,x,.92,4.3,.77,.075,.71);cyl(g,gold,x,1.10,4.3,.05,.36,false);cyl(g,lamp,x,1.38,4.3,.22,.30,false);rect(x,4.3,.79,.75)}
   point('bed','King bed · rest or sleep','Recover stamina or sleep until morning',-2.5,1.25,'hotelBed');
   b(velvet,3.45,.55,2.4,2.7,.66,1.0);b(velvet,3.45,1.0,2.83,2.7,.55,.14);rect(3.45,2.4,2.8,1.1);
   b(wood,3.45,.36,.8,1.3,.64,.8);add(luxe,3.45,.71,.8,1.35,.08,.83);rect(3.45,.8,1.39,.86);
   b(wood,3.6,.46,-4.8,2.8,.92,.82);add(luxe,3.6,.96,-4.8,2.88,.10,.9);chair(3.6,-3.75,velvet);rect(3.6,-4.3,2.95,1.9);
   // The window is an original painted skyline/sea illustration, not a live external view.
   const seaTex=canvasTexture(512,256,(c,w,h)=>{const grad=c.createLinearGradient(0,0,0,h);grad.addColorStop(0,'#7aaac6');grad.addColorStop(.54,'#e1d7bd');grad.addColorStop(.56,'#6b9da5');grad.addColorStop(1,'#2c6d80');c.fillStyle=grad;c.fillRect(0,0,w,h);c.fillStyle='#d8bb89';c.beginPath();c.moveTo(0,h);c.quadraticCurveTo(150,175,w,h-20);c.lineTo(w,h);c.fill();for(let j=0;j<20;j++){c.fillStyle='#9ebdc060';c.fillRect(j*24,150+(j*13)%66,18,1)}});
   const window=new THREE.Mesh(new THREE.PlaneGeometry(3.7,1.7),new THREE.MeshBasicMaterial({map:seaTex}));window.position.set(2.6,2.1,back-.075);window.rotation.y=Math.PI;g.add(window);
   for(const x of [.65,2.6,4.55])add(gold,x,2.1,back-.13,.075,1.82,.08);
   for(const y of [1.20,3.0])add(gold,2.6,y,back-.13,3.96,.065,.08);
 }else if(v.type==='court'){
   // Witness/advocate table, raised bench and public gallery with a broad central aisle.
   for(const x of [-w*.25,w*.25])for(const z of [entrance+4.4,entrance+6.7])bench(x,z);
   b(wood,0,.65,back-1.9,6.2,1.3,1.5);add(accent,0,1.35,back-1.9,6.35,.10,1.63);rect(0,back-1.9,6.45,1.75);
   staffAt(0,back-.7,'Judge A. Mehta','Judge',0x292d32);
   b(wood,-w*.26,.5,1.0,3.3,1.0,1.15);computer(-w*.26-.65,1);rect(-w*.26,1,3.4,1.25);
   staffAt(-w*.26,2.05);b(wood,w*.26,.5,1.0,3.3,1.0,1.15);rect(w*.26,1,3.4,1.25);
   sign(g,'PUBLIC HEARING','FICTIONAL SIMULATION ONLY',0,2.0,back-.15,5.0,.5,Math.PI,'#54423b','#f3ebd7');
   point('lawyer','Advocate’s desk','Discuss game case and payment options',-w*.26,-.7,'lawyerDesk');
   point('hearing','Court hearing','Review a pending game incident',0,back-3.6,'courtDesk');
   point('gallery','Public gallery','Observe the fictional courtroom',0,entrance+5.0,'buildingInfo',{info:'A fictional civic hearing room, not a representation of actual Indian court procedure.'});
 }else{
   reception(-w*.27,entrance+4.65);bench(w*.31,entrance+4.05);bench(w*.31,entrance+6.05);
   // Two exam beds, privacy dividers, side cabinets, and a clear central
   // corridor. This is a fictional health simulation, not medical advice.
   const blue=mat(0x6d969e,.92),sheet=mat(0xe5ece6,.95);
   for(const x of [-w*.27,w*.27]){
    const z=back-2.7;b(alum,x,.42,z,1.20,.42,2.15);b(sheet,x,.68,z,1.20,.17,2.1);b(blue,x,.79,z-.30,1.18,.08,1.39);b(white,x,.83,z+.73,.65,.14,.42);
    for(const side of [-1,1]){add(alum,x+side*.66,.96,z+.28,.045,.42,1.6);add(alum,x+side*.66,1.17,z+.28,.04,.045,1.6)}
    rect(x,z,1.40,2.22);const a=x+(x<0?-1.22:1.22);b(white,a,.49,z+.4,.66,1.0,.68);rect(a,z+.4,.74,.74);
    const s=x+(x<0?1.45:-1.45);b(alum,s,1.12,z,.07,2.23,2.7);b(blue,s+.045,1.08,z,.055,2.0,2.45);rect(s,z,.16,2.72)
   }
   sign(g,'OUTPATIENT CARE','CHECK-IN • CONSULTATION',0,2.1,back-.14,4.0,.58,Math.PI,'#347777','#edf3e9');
   point('consult','Consultation desk','General check-up and family care (game simulation)',0,.65,'hospitalDesk');
   point('ward','Ward corridor','Visit a quiet care area',0,back-3.1,'buildingInfo',{info:'This is a fictional outpatient care area. Visit the consultation desk for the in-game health check or family-care appointment.'});
 }
 r.points.forEach(p=>{p.x+=cx;p.z+=cz;p.store=v.id});
 return store;
}
export function addBuildingInteriors(scene,world,stores,mark){
 // Create last so previous room IDs and coordinates cannot shift.
 const floor=roughTexture('#d4cbb9','tile');
 for(const id of ['luxHome','midHome','poorHome']){const sp=spots.find(s=>s.id===id);if(sp)doorway(world.city,sp,'home')}
 VENUES.forEach((v,i)=>{const sp=spots.find(s=>s.id===v.spot);if(!sp)return;if(v.type!=='hotelSuite')doorway(world.city,sp,v.type);stores.push(makeRoom(scene,world,v,i,mark,floor));});
}

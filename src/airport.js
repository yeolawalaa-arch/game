// Original, fictional Mumbai passenger-airport experience. No real airline, airport
// layout, flight procedures or real purchases. The terminal uses the same room
// system as the neighbourhood's shops; air rides are compact scenic game loops.
import * as THREE from 'three';
import {box,sign,human,mat,std} from './world.js';
import {mergeGroup} from './batch.js';

export const AIRPORT_ID='mumbaiAirport';
export const AIRPORT_FARES=Object.freeze({
 plane:{label:'Mumbai Skyline Flight',gate:'A1',fare:950,minutes:55,seconds:24,vehicle:'Passenger jet'},
 helicopter:{label:'Harbour Helicopter Tour',gate:'H1',fare:1350,minutes:25,seconds:20,vehicle:'Sightseeing helicopter'}
});
export const AIRPORT_ENTRY=Object.freeze({x:169.6,z:-10.2});

const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
const B=new THREE.BoxGeometry(1,1,1);
const mat3=(color,roughness=.56,metalness=0)=>new THREE.MeshStandardMaterial({color,roughness,metalness});
const basic=color=>new THREE.MeshBasicMaterial({color});
function obj(g,geo,m,x=0,y=0,z=0,sx=1,sy=1,sz=1){const a=new THREE.Mesh(geo,m);a.position.set(x,y,z);a.scale.set(sx,sy,sz);g.add(a);return a;}
function block(g,m,x,y,z,w,h,d){return obj(g,B,m,x,y,z,w,h,d);}
function ellipsoid(g,m,x,y,z,w,h,d){return obj(g,new THREE.SphereGeometry(1,24,14),m,x,y,z,w,h,d);}
function tube(g,m,a,b,r=.07){const u=new THREE.Vector3(...a),v=new THREE.Vector3(...b),d=v.clone().sub(u);const o=obj(g,new THREE.CylinderGeometry(r,r,d.length(),10),m);o.position.copy(u.add(v).multiplyScalar(.5));o.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());return o;}
function ring(g,m,r,t,x,y,z){return obj(g,new THREE.TorusGeometry(r,t,8,24),m,x,y,z);}
function wing(g,m,points,y,thick){const q=new THREE.Shape();q.moveTo(points[0][0],-points[0][1]);points.slice(1).forEach(p=>q.lineTo(p[0],-p[1]));q.closePath();const a=obj(g,new THREE.ExtrudeGeometry(q,{depth:thick,bevelEnabled:false}),m,0,y-thick/2,0);a.rotation.x=-Math.PI/2;return a;}
function glassMaterial(){return mat3(0x35586b,.21,.37)}
function makeJet({parked=true}={}){
 const g=new THREE.Group();g.name='Original Mumbai Airways passenger jet';
 const white=mat3(0xe9f0f0,.31,.12),blue=mat3(0x29566c,.34,.14),steel=mat3(0x939da4,.33,.48),rubber=mat3(0x22292d,.91),window=glassMaterial(),dark=mat3(0x101c26,.7),hot=basic(0xff5b56),green=basic(0x68eda7),cream=mat3(0xb6cad1,.48,.13);
 // Smooth connected fuselage with rounded nose and tapered tail; longitudinal +Z.
 const pts=[[-6.15,.03],[-5.93,.19],[-5.2,.51],[-4.2,.81],[-2.3,1.03],[2.9,1.03],[4.2,.95],[5.2,.74],[5.8,.44],[6.0,.08]];
 const body=obj(g,new THREE.LatheGeometry(pts.map(([z,r])=>new THREE.Vector2(r,z)),36),white);body.rotation.x=Math.PI/2;
 // Stylised sweeping wings/winglets, tail stabilisers, and distinctive livery.
 for(const s of [-1,1]){
  wing(g,white,[[s*.7,1.65],[s*5.7,-1.2],[s*5.4,-2.15],[s*.8,-1.45]],-.28,.13);
  wing(g,steel,[[s*1,-1.34],[s*5.4,-2.16],[s*5.23,-2.32],[s*1,-1.55]],-.27,.055);
  let tip=block(g,blue,s*5.48,-.01,-1.55,.105,.62,.50);tip.rotation.z=-s*.16;
  wing(g,white,[[s*.4,-4.0],[s*2.45,-5.25],[s*2.35,-5.85],[s*.3,-5.22]],.25,.11);
  // Engine nacelle; dark circular faces and clean metallic rim, no functioning hardware.
  let e=ellipsoid(g,white,s*2.48,-.82,.00,.57,.57,1.10);
  const nose=obj(g,new THREE.CircleGeometry(.42,28),dark,s*2.48,-.82,.87);
  ring(g,steel,.438,.035,s*2.48,-.82,.879);
  ellipsoid(g,steel,s*2.48,-.82,.90,.125,.125,.08);
  block(g,steel,s*2.48,-.42,.1,.17,.36,.9);
  const nav=ellipsoid(g,s<0?hot:green,s*5.48,.22,-1.45,.085,.085,.13);
  // Dark inset cabin windows with subtle highlights. The dark inset is shallow
  // and follows the fuselage instead of large cubes jutting through the skin.
  for(let i=0;i<14;i++){
    const z=-3.7+i*.50,px=s*1.011;
    let a=ellipsoid(g,window,px,.18,z,.035,.135,.13);a.rotation.z=s*.17;
    ellipsoid(g,cream,px-s*.009,.24,z,.026,.018,.08);
  }
  const stripe=block(g,blue,s*.981,-.18,-.3,.035,.14,8.45);stripe.rotation.z=s*.17;
  for(const z of [3.94,-4.0]){const line=block(g,steel,s*.916,.12,z,.04,.46,.034);line.rotation.z=s*.19;}
  let a=ellipsoid(g,window,s*.65,.37,4.87,.32,.18,.37);a.rotation.z=s*.20;a.rotation.y=-s*.30;
  if(parked){for(const z of [-1.05,-.57]){tube(g,steel,[s*.68,-.75,z],[s*.88,-1.49,z],.067);let t=obj(g,new THREE.CylinderGeometry(.25,.25,.18,16),rubber,s*.88,-1.52,z);t.rotation.z=Math.PI/2;}}
 }
 const fin=new THREE.Shape();fin.moveTo(-5.95,0);fin.lineTo(-5.4,2.35);fin.lineTo(-4.52,2.31);fin.lineTo(-3.73,.16);fin.closePath();
 const f=obj(g,new THREE.ExtrudeGeometry(fin,{depth:.14,bevelEnabled:false}),blue,.07,.33,0);f.rotation.y=-Math.PI/2;
 ellipsoid(g,window,0,.47,5.03,.66,.155,.25);
 // Landing gear is purely cosmetic and retracts as a whole outside the airport.
 const gear=new THREE.Group();g.add(gear);
 tube(gear,steel,[0,-.66,3.95],[0,-1.50,3.98],.055);for(const s of [-1,1]){let a=obj(gear,new THREE.CylinderGeometry(.22,.22,.14,16),rubber,s*.12,-1.56,3.98);a.rotation.z=Math.PI/2;}
 if(!parked)for(const s of [-1,1])for(const z of [-1.05,-.57]){tube(gear,steel,[s*.68,-.75,z],[s*.88,-1.49,z],.067);let t=obj(gear,new THREE.CylinderGeometry(.25,.25,.18,16),rubber,s*.88,-1.52,z);t.rotation.z=Math.PI/2;}
 mergeGroup(g,o=>o===gear);mergeGroup(gear);g.userData.gear=gear;return g;
}

function makeHelicopter(){
 const g=new THREE.Group();g.name='Original Harbour sightseeing helicopter';
 const blue=mat3(0x356f74,.34,.18),white=mat3(0xe3e9e5,.35,.10),glass=glassMaterial(),steel=mat3(0xa6b3b7,.4,.4),rubber=mat3(0x182125,.72),nav=basic(0xf74740);
 ellipsoid(g,white,0,0,0,1.0,.99,2.04);ellipsoid(g,blue,0,-.34,0,1.01,.76,2.00);
 // Rounded cockpit glazing and small passenger side panes.
 ellipsoid(g,glass,0,.26,1.22,.91,.66,.91);
 for(const s of [-1,1]){
  ellipsoid(g,glass,s*.92,.18,.18,.085,.48,.56);
  ellipsoid(g,glass,s*.81,.15,-.84,.08,.38,.37);
  tube(g,steel,[s*.93,-.65,.92],[s*1.02,-1.05,.85],.065);
  tube(g,steel,[s*.88,-.53,-1.15],[s*1.02,-1.05,-1.22],.065);
  tube(g,rubber,[s*1.02,-1.05,-1.61],[s*1.02,-1.05,1.68],.079);
  tube(g,rubber,[s*1.02,-1.05,1.68],[s*1.02,-.87,1.98],.079);
  block(g,steel,s*.93,-.35,-.02,.045,.04,.18);
  ellipsoid(g,s<0?nav:basic(0x69f399),s*1.08,.0,-.7,.067,.07,.10);
 }
 tube(g,white,[0,.10,-1.35],[0,.26,-4.8],.26);
 ellipsoid(g,blue,0,.31,-4.61,.22,.73,.31);
 wing(g,blue,[[-.95,-3.93],[.95,-3.93],[.65,-4.37],[-.65,-4.37]],.24,.10);
 ellipsoid(g,white,0,.70,-.42,.68,.48,1.03);
 tube(g,steel,[0,1.07,-.28],[0,1.58,-.28],.075);
 const rotor=new THREE.Group();rotor.position.set(0,1.56,-.28);g.add(rotor);
 for(let j=0;j<4;j++){const r=new THREE.Group();r.rotation.y=j*Math.PI/2;rotor.add(r);block(r,rubber,0,0,1.85,.18,.045,3.4);block(r,white,0,0,3.37,.18,.048,.28);}
 ellipsoid(rotor,steel,0,0,0,.22,.10,.22);
 const tr=new THREE.Group();tr.position.set(.26,.43,-4.69);g.add(tr);
 for(let i=0;i<2;i++){let a=block(tr,rubber,0,0,0,.044,.95,.10);a.rotation.x=i*Math.PI/2}
 mergeGroup(g,o=>o===rotor||o===tr);mergeGroup(rotor);g.userData.rotor=rotor;g.userData.tailRotor=tr;return g;
}
export function createAirportAircraft(kind,opts){return kind==='helicopter'?makeHelicopter():makeJet(opts);}

function floorTexture(){const c=document.createElement('canvas');c.width=c.height=256;const ctx=c.getContext('2d');ctx.fillStyle='#d3d5d1';ctx.fillRect(0,0,256,256);let seed=328;const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);for(let i=0;i<4200;i++){ctx.fillStyle=rnd()>.5?'#bbc2be':'#ebedeb';ctx.globalAlpha=rnd()*.28;ctx.fillRect(rnd()*256,rnd()*256,1+rnd()*2,1+rnd()*1.7)}ctx.globalAlpha=1;ctx.strokeStyle='#b0b8b6';ctx.lineWidth=1.4;for(let i=0;i<=256;i+=64){ctx.beginPath();ctx.moveTo(i,0);ctx.lineTo(i,256);ctx.stroke();ctx.beginPath();ctx.moveTo(0,i);ctx.lineTo(256,i);ctx.stroke()}const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(6,5);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t;}

function marker(room,x,z,id,label,sub,kind){const p=new THREE.Mesh(new THREE.RingGeometry(.46,.59,30),new THREE.MeshBasicMaterial({color:kind==='exit'?0xffcc86:0x8debd8,transparent:true,opacity:.86,side:THREE.DoubleSide}));p.rotation.x=-Math.PI/2;p.position.set(x,.026,z);p.userData.noCollider=true;room.group.add(p);room.points.push({x:x+room.cx,z:z+room.cz,id,label,sub,kind,store:AIRPORT_ID});}
function rect(room,x,z,w,d){room.rects.push({x:x+room.cx,z:z+room.cz,w,d});}

function publicEntrance(world){
 const g=new THREE.Group();g.position.set(AIRPORT_ENTRY.x,0,-13.00);g.name='Airport terminal access canopy';world.city.add(g);
 const metal=mat(0x6e7b82,.35,.45),light=std(0xdce9e8,{roughness:.3,emissive:0xf9f6df,emissiveIntensity:.10}),pane=mat(0x527582,.23,.32),dark=mat(0x253944,.5);
 // Narrow original terminal-entry vestibule, clear of the road and footpath.
 box(g,metal,0,3.03,0,4.3,.16,1.75,false);
 box(g,light,0,2.90,.43,3.9,.08,.24,false);
 for(const x of [-1.92,1.92])box(g,metal,x,1.5,0,.12,3,.17,false);
 box(g,dark,0,.15,-.56,3.95,.3,.6,false);
 for(const x of [-1.5,1.5])box(g,pane,x,1.32,-.48,.72,2.32,.10,false);
 sign(g,'AIRPORT ACCESS','TERMINAL · SCENIC FLIGHTS',0,2.46,.94,4.08,.62,0,'#263b52','#f4f9f7');
 const m=new THREE.Mesh(new THREE.RingGeometry(.51,.69,28),new THREE.MeshBasicMaterial({color:0x8debd8,transparent:true,opacity:.95,side:THREE.DoubleSide}));m.rotation.x=-Math.PI/2;m.position.set(AIRPORT_ENTRY.x,.27,AIRPORT_ENTRY.z);m.userData.noCollider=true;world.city.add(m);
}

export function buildAirport(scene,world){
 publicEntrance(world);
 const s={id:AIRPORT_ID,...AIRPORT_ENTRY,label:'Mumbai Airways Airport',sub:'Terminal · check-in · plane & helicopter',kind:'airport',type:'airport',district:'Harbour Extension',from:0,to:24,width:28,depth:24,theme:0x315e6b,items:[],staff:'Ishani',brand:'MUMBAI AIRWAYS'};
 // Separate accessible terminal room. No collision with the original city or its rooms.
 const cx=920,cz=-40,w=s.width,d=s.depth,g=new THREE.Group();g.position.set(cx,0,cz);g.name='Airport passenger terminal';scene.add(g);g.visible=false;
 const r=s.room={group:g,cx,cz,w,d,rects:[],points:[],shoppers:[],enter:{x:cx,z:cz-d/2+2.2}};
 const silver=std(0x758d99,{roughness:.45,metalness:.48}),blue=mat(0x234e66,.66),gray=mat(0xabbabd,.78),white=mat(0xe7eded,.73),black=mat(0x20313a,.77),seat=mat(0x52727c,.80),warm=std(0xfff3da,{emissive:0xfff4dc,emissiveIntensity:.65,roughness:.5}),mark=std(0xe0ac54,{roughness:.85}),glass=new THREE.MeshStandardMaterial({color:0xbed9de,transparent:true,opacity:.19,roughness:.16,metalness:.22,depthWrite:false});
 box(g,std(0xdde1de,{map:floorTexture(),roughness:.47}),0,-.07,0,w,.13,d,false);
 box(g,gray,0,4.98,0,w,.16,d,false);
 for(const side of [-1,1])box(g,white,side*w/2,2.45,0,.18,4.9,d);
 box(g,white,-w/4-.9,2.45,-d/2,w/2-1.8,4.9,.2);
 box(g,white,w/4+.9,2.45,-d/2,w/2-1.8,4.9,.2);
 box(g,blue,0,4.35,-d/2,3.6,1.1,.2,false);
 sign(g,'ARRIVALS / EXIT','RETURN TO HARBOUR DISTRICT',0,4.1,-d/2+.13,8,.7,0,'#193e53','#eff8f9');
 // Real modeled window wall to the fictional apron. Transparent glass remains
 // visible; a hidden mesh is included by collision collector to constrain camera.
 box(g,gray,0,.44,d/2,w,.87,.22,false);box(g,silver,0,4.68,d/2,w,.44,.25,false);
 for(let x=-w/2+.12;x<w/2;x+=3.45)box(g,silver,x,2.53,d/2,.11,4.12,.25,false);
 for(let x=-w/2+1.72;x<w/2;x+=3.45){const a=new THREE.Mesh(new THREE.BoxGeometry(3.34,3.8,.05),glass);a.position.set(x,2.69,d/2);a.userData.noCollider=true;g.add(a)}
 const wallBlock=box(g,mat(0xabbabe,.79),0,2.49,d/2,w,4.6,.12,false);wallBlock.visible=false;
 // Corrugated ceiling beams and emissive lighting. No expensive dynamic
 // shadow casters; the normal indoor environment handles illumination.
 for(let z=-9;z<12;z+=4.5){box(g,silver,0,4.7,z,w,.17,.14,false);for(const x of [-8,0,8])box(g,warm,x,4.64,z,3.2,.06,.20,false);}
 const lamp=new THREE.PointLight(0xf4fbff,42,26,1.8);lamp.position.set(0,4.4,-1);g.add(lamp);
 // Check-in counters, digital departure board and compact public queue.
 for(const x of [-9.3,-5.8]){box(g,blue,x,.56,-4.3,3.0,1.1,.85);box(g,white,x,1.15,-4.3,3.08,.10,.95,false);box(g,black,x+.35,1.41,-4.3,.62,.43,.12,false);box(g,silver,x+.35,1.19,-4.3,.045,.05,.3,false);rect(r,x,-4.3,3.0,.85);}
 sign(g,'CHECK-IN','DIGITAL GAME PASSES',-7.6,2.95,-4.5,7.15,.82,Math.PI,'#1a3d55','#eff5f8');
 sign(g,'DEPARTURES','A1 SKYLINE FLIGHT · H1 HARBOUR TOUR',0,3.65,.2,10.8,1.02,Math.PI,'#163646','#edf9f8');
 marker(r,-6.8,-6.15,'airport-checkin','Check-in desk','Get a fictional passenger ticket','airport-checkin');
 // Waiting lounges with seat backs, armrests, luggage, power pedestals.
 for(const row of [[-8.4,2.4],[8.4,2.4],[-8.4,5.0],[8.4,5.0]]){
  const [x,z]=row;for(let k=-1;k<=1;k++){const sx=x+k*.88;box(g,seat,sx,.55,z,.79,.14,.67);box(g,seat,sx,.93,z+.29,.79,.63,.12);box(g,silver,sx,.23,z,.065,.38,.35,false);box(g,silver,sx+.4,.69,z,.045,.35,.65,false)}
  box(g,silver,x,.92,z+.44,2.81,.06,.09,false);rect(r,x,z,2.95,.9);
 }
 for(const [x,z,c] of [[-10.6,3.8,0x875744],[10.5,3.9,0x59697c],[-10.8,5.8,0x395a61]]){
  const m=mat(c,.74);box(g,m,x,.34,z,.45,.68,.30);box(g,silver,x,.70,z,.20,.045,.08,false);for(const t of [-1,1])box(g,black,x+t*.14,.032,z,.08,.07,.10,false);rect(r,x,z,.48,.35);
 }
 // Direction and gate zones, both approached from the central walking aisle.
 for(const [x,label,sub] of [[-6,'GATE A1','MUMBAI SKYLINE FLIGHT'],[6,'GATE H1','HARBOUR HELICOPTER TOUR']]){
  box(g,blue,x,3.03,d/2-1.65,4.8,.94,.19,false);
  sign(g,label,sub,x,3.03,d/2-1.77,4.62,.88,Math.PI,'#193d54','#f1f7f6');
  box(g,mark,x,.02,9.05,3.7,.024,.12,false);
 }
 marker(r,-6,9,'airport-plane-gate','A1 · Passenger plane','Board with your skyline pass','airport-plane');
 marker(r,6,9,'airport-heli-gate','H1 · Helicopter','Board with your harbour pass','airport-heli');
 marker(r,3,-3.8,'airport-lounge','Observation lounge','Watch the apron or rest','airport-lounge');
 marker(r,0,-d/2+1.1,'airport-exit','Exit to streets','Return to airport access point','exit');
 // Apron, air bridge and two visible 3D aircraft beyond the glazing.
 const apron=mat(0x7b898c,.85),stripe=mat(0xf0da9a,.8),airstrip=mat(0x59696b,.9);
 box(g,apron,0,-.1,35,90,.14,60,false);box(g,airstrip,0,-.012,49,90,.03,8,false);
 for(let x=-39;x<=39;x+=7.5)box(g,stripe,x,.015,49,4.2,.02,.15,false);
 const jet=createAirportAircraft('plane',{parked:true});jet.position.set(-8,1.92,24);jet.rotation.y=-.22;jet.scale.setScalar(1.0);g.add(jet);
 const heli=createAirportAircraft('helicopter');heli.position.set(9,1.15,25);heli.rotation.y=.45;g.add(heli);
 for(const z of [21,29])box(g,mark,9,.015,z,9,.02,.14,false);
 for(const x of [4.5,13.5])box(g,mark,x,.015,25,.14,.02,8,false);
 // Air bridge visual only, beyond the glass.
 box(g,silver,-10,2.56,17.4,1.85,1.65,10.4,false);
 box(g,blue,-10,1.81,17.4,1.92,.13,10.5,false);
 // Public terminal NPCs stay seated or behind counters and do not occupy
 // interaction anchors. They reuse the same human system as other rooms.
 for(const [id,name,role,x,z,hair] of [['airport-staff','Ishani','Check-in associate',-9.3,-3.25,true],['airport-traveller','Parth','Passenger',11.30,-.4,false]]){
  const h=human(g,{shirt:id.includes('staff')?0x294a62:0xa08e6c,pants:0x343d40,skin:0xa9704d,hairLong:hair,height:1,bag:false});h.g.position.set(x,0,z);h.g.rotation.y=Math.PI;scene.attach(h.g);h.g.visible=false;
  const npc=Object.assign(h,{id,name,role,indoor:s.id,baseX:cx+x,baseZ:cz+z,seed:210+(hair?1:2),say:'',sayUntil:0,local:true,activity:hair?'Helping passengers':'Waiting for departure'});world.npcs.push(npc);if(hair)r.staff=npc;else r.shoppers.push(npc);
 }
 return s;
}

// The ride follows a predetermined stylised sightseeing circuit. Travel times
// are abstract in-game minutes; no pilot instruments or actual flight operations.
const PATHS={
 plane:[[-16,1.85,-178],[-16,1.85,-88],[-16,2,30],[-12,28,151],[75,75,242],[255,106,214],[360,102,28],[236,82,-172],[65,38,-262],[-16,12,-252],[-16,1.85,-115],[-16,1.85,-45]],
 helicopter:[[20,1.12,-26],[20,7,-26],[24,35,-11],[88,65,91],[220,84,85],[270,75,-75],[140,55,-124],[35,29,-58],[20,8,-26],[20,1.12,-26]]
};
const CURVES=Object.fromEntries(Object.entries(PATHS).map(([kind,p])=>[kind,new THREE.CatmullRomCurve3(p.map(v=>new THREE.Vector3(...v)),false,'catmullrom',.27)]));
export function airportFlightPose(kind,progress){
 const f=clamp(progress,0,1),curve=CURVES[kind]||CURVES.plane;
 const t=f,position=curve.getPoint(t),dir=curve.getTangent(t);position.y=Math.max(kind==='plane'?1.85:1.12,position.y);
 const yaw=Math.atan2(dir.x,dir.z),pitch=kind==='plane'?-clamp(Math.atan2(dir.y,Math.hypot(dir.x,dir.z)),-.19,.19):0;
 // Helicopter holds its previous heading for the vertical launch/landing
 // segment and never points the model vertically.
 return {position,yaw:kind==='helicopter'&&(f<.10||f>.89)?.60:yaw,pitch,bank:(kind==='plane'?.10:.06)*Math.sin(f*Math.PI*3)*(Math.sin(f*Math.PI)**1.5)};
}
const CSS=`
#ml-flight{position:fixed;inset:0;z-index:100010;background:#101e30;color:#e9f4f8;font:500 14px/1.4 system-ui,sans-serif;display:flex;flex-direction:column;padding-top:env(safe-area-inset-top);padding-bottom:env(safe-area-inset-bottom);overflow:hidden}
#ml-flight *{box-sizing:border-box}#ml-flight header{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:11px 14px;background:#17354a;border-bottom:1px solid #548093}
#ml-flight .brand{font-weight:900;letter-spacing:.6px;font-size:17px}#ml-flight .brand small{display:block;color:#a8d8dd;font-size:10px;letter-spacing:1px}
#ml-flight button{background:#30566a;color:#f0f5f6;border:1px solid #6b97a9;border-radius:8px;padding:10px 13px;font:750 13px/1.2 system-ui;min-height:44px;cursor:pointer;touch-action:manipulation}
#ml-flight button.primary{background:#e4c084;color:#192e39;border:0}
#ml-flight .stage{position:relative;flex:1;min-height:100px;overflow:hidden}#ml-flight canvas{width:100%;height:100%;display:block}
#ml-flight .windowMask{display:none;position:absolute;inset:0;pointer-events:none;border:14px solid #c2cbd0;border-radius:19% 19% 17% 17% / 12% 12% 12% 12%;box-shadow:inset 0 0 0 4px #637983,inset 0 0 24px #263746,0 0 0 100px #1c303c}
#ml-flight.window-view .windowMask{display:block}
#ml-flight .caption{position:absolute;left:12px;bottom:12px;max-width:calc(100% - 24px);background:#102630dd;border:1px solid #7c9ca7;border-radius:8px;padding:7px 11px;pointer-events:none;color:#deeaee;font-weight:800}
#ml-flight .flightInfo{background:#112a3e;padding:10px 14px}#ml-flight .status{font-weight:850;margin-bottom:6px;display:flex;justify-content:space-between;gap:10px}
#ml-flight .bar{height:6px;background:#39586a;border-radius:8px;overflow:hidden}#ml-flight .bar i{height:100%;display:block;background:#dcb985;width:0%;border-radius:8px}
#ml-flight .controls{display:flex;gap:8px;flex-wrap:wrap;align-items:center;padding:10px 14px;background:#17354a}#ml-flight .controls button{flex:1;white-space:nowrap}
#ml-flight .notice{font-size:11px;color:#b3cbd3;padding:0 14px 8px;background:#17354a}
@media(max-width:560px){#ml-flight header{padding:7px 8px}#ml-flight .brand{font-size:14px}#ml-flight .controls{padding:7px;gap:6px}#ml-flight .flightInfo{padding:8px}#ml-flight button{padding:8px;font-size:12px}#ml-flight .caption{font-size:11px;bottom:9px}}
`;
function landscape(scene){
 const earth=new THREE.Group();scene.add(earth);const water=mat3(0x518697,.39,.13),land=mat3(0x8d9884,.95),asphalt=mat3(0x58636a,.84),apron=mat3(0x879498,.89),white=mat3(0xf2ead8,.75),sand=mat3(0xa7b2a5,.95);
 block(earth,water,0,-.72,0,1500,.8,1300);
 block(earth,land,-252,-.16,0,580,.31,1100);
 block(earth,sand,120,-.13,-160,180,.26,480);
 block(earth,apron,-3,.018,-74,104,.036,232);
 block(earth,asphalt,-16,.044,0,25,.06,416);
 for(let z=-198;z<202;z+=17)block(earth,white,-16,.09,z,.35,.02,7);
 for(const x of [-28,-4])block(earth,white,x,.092,0,.19,.025,414);
 // Flight-loop airfield is a fictional composition, not a real airport map.
 for(const x of [13,27])block(earth,white,x,.08,-26,.12,.035,12);
 for(const z of [-32,-20])block(earth,white,20,.08,z,14,.035,.12);
 for(const [x,z,w,d] of [[-66,-54,46,65],[-66,20,46,78],[-66,-131,46,62]]){
  block(earth,mat3(0xc5d4d6,.65,.08),x,7,z,w,14,d);
  block(earth,mat3(0x587584,.46,.25),x+w*.5+.05,7,z,.16,9,d-3);
  for(let t=-d/2+2;t<d/2;t+=9)block(earth,white,x+w*.5+.14,7,z+t,.17,9,.22);
  block(earth,mat3(0x819ca4,.49,.20),x,14.2,z,w+.45,.4,d+.7);
 }
 // Dense, stylised Mumbai neighbourhoods: a small number of GPU-instanced
 // buildings with deterministic, varied heights and muted coastal materials.
 let seed=225;const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const colors=[0xa7aeac,0x778f9c,0xa79d89,0xb6b6a5],groups=[];
 for(let k=0;k<4;k++)groups.push(new THREE.InstancedMesh(B,mat3(colors[k],.78,.06),72));
 const transform=new THREE.Object3D(),counts=[0,0,0,0];for(let ix=0;ix<12;ix++)for(let iz=0;iz<24;iz++){const x=-503+ix*32,z=-495+iz*32;if(x>-100&&Math.abs(z)<230)continue;
  const h=6+rnd()*33+(rnd()>.94?27:0),w=10+rnd()*13,d=11+rnd()*12,k=(ix+iz)%4,n=counts[k]++;if(n>=72)continue;transform.position.set(x,h/2,z);transform.scale.set(w,h,d);transform.updateMatrix();groups[k].setMatrixAt(n,transform.matrix);
 }groups.forEach((a,k)=>{a.count=Math.min(counts[k],72);a.instanceMatrix.needsUpdate=true;earth.add(a)});
 // Embankments and a distant bridge across fictional coastal water.
 for(let z=-460;z<460;z+=48)block(earth,sand,43,.4,z,4,.8,46);
 block(earth,mat3(0x90999a,.77),200,9,305,300,.65,9);
 for(let x=65;x<350;x+=50)block(earth,silverMat(),x,4.5,305,1.5,9,3);
 // Static ambient landscape merged by material; instanced blocks already batched.
 mergeGroup(earth,o=>o.isInstancedMesh||o.geometry===B&&o.parent?.isInstancedMesh);
}
function silverMat(){return mat3(0x96a4ae,.54,.35)}

export function openAirportFlight({kind='plane',onFinish=()=>{},onClose=()=>{},qaManual=false}={}){
 const fare=AIRPORT_FARES[kind];if(!fare||document.getElementById('ml-flight'))return null;
 const prev=document.activeElement,el=document.createElement('section');el.id='ml-flight';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label',fare.label);
 el.innerHTML='<style>'+CSS+'</style><header><div class="brand">MUMBAI AIRWAYS <small>FICTIONAL PASSENGER EXPERIENCE · '+fare.gate+'</small></div><button class="close">Return to terminal ✕</button></header><div class="stage"><div class="windowMask"></div><div class="caption">Sightseeing loop over a stylised Mumbai coast</div></div><div class="flightInfo"><div class="status"><span class="phase">Boarding</span><span class="progress">0%</span></div><div class="bar"><i></i></div></div><div class="controls"><button class="external primary">Exterior view</button><button class="window">Passenger window</button><button class="finish" hidden>Back to arrivals</button></div><div class="notice">Simulated scenic trip · no real flights or purchases. Select either camera at any time.</div>';
 document.body.append(el);const $=s=>el.querySelector(s),stage=$('.stage'),closeBtn=$('.close');let renderer,scene,resizeObserver,raf=0,last=0,elapsed=0,dead=false,done=false,view='external';
 try{
  renderer=new THREE.WebGLRenderer({antialias:innerWidth>700,powerPreference:'low-power'});renderer.setPixelRatio(Math.min(devicePixelRatio||1,innerWidth<700?1:1.4));
  renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.08;stage.prepend(renderer.domElement);
  scene=new THREE.Scene();scene.background=new THREE.Color(0xaacbd8);scene.fog=new THREE.FogExp2(0xb7cfd8,.00165);
  scene.add(new THREE.HemisphereLight(0xdcebf1,0x96967c,2.3));const sun=new THREE.DirectionalLight(0xffe7c3,2.65);sun.position.set(-70,180,-22);scene.add(sun);
  landscape(scene);
 }catch(e){renderer?.dispose();renderer?.forceContextLoss();el.remove();return null}
 const aircraft=createAirportAircraft(kind,{parked:false});scene.add(aircraft);const camera=new THREE.PerspectiveCamera(53,1,.13,1100),target=new THREE.Vector3(),position=new THREE.Vector3(),up=new THREE.Vector3(0,1,0);
 function framePose(){const p=elapsed/fare.seconds,pose=airportFlightPose(kind,p);aircraft.position.copy(pose.position);aircraft.rotation.set(pose.pitch,pose.yaw,pose.bank,'YXZ');
  if(aircraft.userData.rotor){aircraft.userData.rotor.rotation.y=elapsed*24;aircraft.userData.tailRotor.rotation.x=elapsed*33}
  if(aircraft.userData.gear)aircraft.userData.gear.visible=p<.20||p>.84;
  aircraft.updateMatrixWorld(true);
  if(view==='window'){
   // A passenger-side view of the model's actual wing or skid, coastline beyond.
   position.set(kind==='plane'?1.36:1.15,.35,-.02).applyMatrix4(aircraft.matrixWorld);
   target.set(24,-10,5).applyMatrix4(aircraft.matrixWorld);camera.fov=58;
  }else{
   const narrow=camera.aspect<.8;
   position.set(kind==='plane'?(narrow?18:15):10,kind==='plane'?7.6:6.2,kind==='plane'?(narrow?-21:-18):-11.5).applyMatrix4(aircraft.matrixWorld);
   target.copy(aircraft.position).add(up.clone().multiplyScalar(.15));camera.fov=narrow?57:48;
  }
  camera.position.copy(position);camera.lookAt(target);camera.updateProjectionMatrix();
 }
 function refresh(){const p=clamp(elapsed/fare.seconds,0,1),phase=done?'Arrived at terminal':p<.12?'Leaving terminal':p<.32?'Scenic ascent':p<.74?'Mumbai coast sightseeing':p<.91?'Returning to airport':'Arriving';$('.phase').textContent=phase;$('.progress').textContent=Math.floor(p*100)+'%';$('.bar i').style.width=(p*100).toFixed(1)+'%';}
 function step(dt){if(dead||done)return;elapsed=Math.min(fare.seconds,elapsed+dt);if(elapsed>=fare.seconds){done=true;$('.finish').hidden=false;onFinish({kind});}refresh()}
 function resize(){if(dead)return;const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);camera.aspect=w/h;framePose()}
 function render(now){if(dead)return;let dt=last?Math.min(.10,Math.max(0,(now-last)/1000)):.016;last=now;if(!document.hidden&&!qaManual)step(dt);framePose();renderer.render(scene,camera);if(!qaManual)raf=requestAnimationFrame(render)}
 function changeView(v){view=v;el.classList.toggle('window-view',v==='window');$('.external').classList.toggle('primary',v==='external');$('.window').classList.toggle('primary',v==='window');if(qaManual){framePose();renderer.render(scene,camera)}}
 function close(){if(dead)return;dead=true;cancelAnimationFrame(raf);window.removeEventListener('resize',resize);document.removeEventListener('keydown',key,true);resizeObserver?.disconnect();
  const geos=new Set(),mats=new Set(),textures=new Set();scene.traverse(o=>{if(o.geometry)geos.add(o.geometry);for(const m of Array.isArray(o.material)?o.material:[o.material])if(m)mats.add(m)});mats.forEach(m=>{Object.values(m).forEach(v=>{if(v?.isTexture)textures.add(v)});m.dispose()});geos.forEach(g=>{if(g!==B)g.dispose()});textures.forEach(t=>t.dispose());
  renderer.dispose();renderer.forceContextLoss();el.remove();if(prev?.isConnected)prev.focus?.();onClose({kind,completed:done})}
 function key(e){if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();close()}else if(e.key.toLowerCase()==='v'){e.preventDefault();e.stopImmediatePropagation();changeView(view==='external'?'window':'external')}}
 closeBtn.onclick=close;$('.finish').onclick=close;$('.external').onclick=()=>changeView('external');$('.window').onclick=()=>changeView('window');document.addEventListener('keydown',key,true);window.addEventListener('resize',resize);
 if(window.ResizeObserver){resizeObserver=new ResizeObserver(resize);resizeObserver.observe(stage)}resize();refresh();if(qaManual)render(1);else raf=requestAnimationFrame(render);closeBtn.focus();
 return {close,...(qaManual?{step(seconds){step(clamp(Number(seconds)||0,0,120));render(last+16);return {kind,elapsed,done,phase:$('.phase').textContent,view,contextLost:renderer.getContext().isContextLost()}},context:renderer.getContext(),view:changeView}: {})};
}

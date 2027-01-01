import * as THREE from 'three';
import {model,hasModel} from './assets.js';
import {pedestrianStaticClear,pedestrianVehicleClear} from './collision.js';
import {sneaker} from './sneaker.js';
import {catalog} from './catalog.js';
import {naawShoe,naawPair} from './naawShoe.js';
import {buildSportsCentre} from './v12Sports.js';
import {buildAirport} from './airport.js';
import {buildArcadeHall} from './arcadeHall.js';
import {buildPremiumShowroom} from './showroom.js';
import {addBuildingInteriors} from './buildingInteriors.js';
import {scooter,sportBike} from './lifeApps.js';
import {spots, mat, std, mesh, box, ball, cyl, sign, human, car, rounded, geoBox, rail, white, glass, darkGlass, cement, leafMats, canvasTexture, roughTexture, walkHuman, canWalk} from './world.js';
const gold=0xe7b969, dark=mat(0x212823), oak=mat(0xa68158), cream=mat(0xece3cc), steel=mat(0xa5a39a,.35,.65), wall=mat(0xc2b7a4);
const NAAW_PRODUCTS=[['NAAW Zari Red',3299,0xa83a33,'naaw-zari-red'],['NAAW Neelkanth',3499,0x1e2843,'naaw-neelkanth'],['NAAW Rooh',3299,0xc08d72,'naaw-rooh'],['NAAW Kantha Blue',2999,0x1f2a44,'naaw-kantha-blue'],['NAAW Kantha Tan',2999,0x955b3c,'naaw-kantha-tan'],['NAAW Kantha Olive Green',2999,0x3f4123,'naaw-kantha-olive-green'],['NAAW Kantha Chocolate Brown',2999,0x48352d,'naaw-kantha-chocolate-brown'],['NAAW Zari Denim',3299,0x314052,'naaw-zari-denim'],['NAAW Zari Mocha Brown',3299,0x5a4034,'naaw-zari-mocha-brown'],['NAAW Chikankari Purple',3299,0x3d2a6b,'naaw-chikenkadi-purple']];

const texLoader=new THREE.TextureLoader(),texCache=new Map();
function photoTex(url){if(!texCache.has(url)){const t=texLoader.load(url);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;texCache.set(url,t)}return texCache.get(url)}
// Real product photograph / logo artwork on a thin board (cut-outs use alphaTest so they read as the real shoe).
function photoPlane(parent,url,x,y,z,w,h,rot=0,cut=false,glow=.18){const t=photoTex(url);const m=new THREE.MeshStandardMaterial({map:t,alphaTest:cut?.5:0,side:THREE.DoubleSide,roughness:.7,emissive:0xffffff,emissiveMap:t,emissiveIntensity:glow});const o=new THREE.Mesh(new THREE.PlaneGeometry(w,h),m);o.position.set(x,y,z);o.rotation.y=rot;o.userData.noCollider=true;o.castShadow=false;parent.add(o);return o}
const CUT_ASPECT={'naaw-zari-red':245/118,'naaw-neelkanth':275/134,'naaw-rooh':264/128,'naaw-kantha-blue':282/119,'naaw-kantha-tan':230/116,'naaw-kantha-olive-green':255/113,'naaw-kantha-chocolate-brown':246/124,'naaw-zari-denim':242/113,'naaw-zari-mocha-brown':245/112,'naaw-chikenkadi-purple':242/114};
function photoShoe(parent,slug,x,y,z,len=.78,rot=0){const h=len/(CUT_ASPECT[slug]||2.1);return photoPlane(parent,'assets/naaw/cut/'+slug+'.png',x,y+h/2,z,len,h,rot,true,.12)}

// Backlit NAAW campaign poster: real logo, real product photograph and product name on NAAW red.
function naawPoster(parent,item,x,y,z,rot){const c=document.createElement('canvas');c.width=512;c.height=768;const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;
 const x2=c.getContext('2d'),draw=(logo,shoe)=>{const gr=x2.createLinearGradient(0,0,0,768);gr.addColorStop(0,'#a32b2b');gr.addColorStop(1,'#6d1616');x2.fillStyle=gr;x2.fillRect(0,0,512,768);x2.fillStyle='#f7efe4';x2.fillRect(18,18,476,732);x2.fillStyle='#8c2424';x2.fillRect(30,30,452,708);
  if(logo)x2.drawImage(logo,106,60,300,151);if(shoe){const s=Math.min(420/shoe.width,260/shoe.height);x2.drawImage(shoe,256-shoe.width*s/2,300,shoe.width*s,shoe.height*s)}
  x2.fillStyle='#fbf3e8';x2.textAlign='center';x2.font='bold 40px system-ui';x2.fillText(item[0].toUpperCase(),256,640,440);x2.font='24px system-ui';x2.fillText('From Gully to Globe  •  wearnaaw.com',256,690,440);t.needsUpdate=true};
 let logo=null,shoe=null;draw();const a=new Image();a.onload=()=>{logo=a;draw(logo,shoe)};a.src='assets/naaw/logo-white.png';const b=new Image();b.onload=()=>{shoe=b;draw(logo,shoe)};b.src='assets/naaw/cut/'+item[3]+'.png';
 const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=rot;parent.add(g);
 const frame=new THREE.Mesh(new THREE.BoxGeometry(1.42,2.05,.06),new THREE.MeshStandardMaterial({color:0x2a2a2a,metalness:.6,roughness:.35}));frame.userData.noCollider=true;g.add(frame);
 const face=new THREE.Mesh(new THREE.PlaneGeometry(1.3,1.95),new THREE.MeshStandardMaterial({map:t,emissive:0xffffff,emissiveMap:t,emissiveIntensity:.35,roughness:.5}));face.position.z=.035;face.userData.noCollider=true;g.add(face);return g}

// Real shop window: framed glass box with depth, lit white back wall, red plinths and real 3D NAAW pairs.
function naawWindow(parent,items,x,z,rot){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=rot;parent.add(g);
 const red=std(0x8c2424,{roughness:.5}),whiteLit=std(0xfbf7f0,{emissive:0xfff3dc,emissiveIntensity:.55,roughness:.9}),frameM=std(0x1d1d1d,{metalness:.7,roughness:.3});
 const glassM=new THREE.MeshStandardMaterial({color:0xcfe3e8,transparent:true,opacity:.16,roughness:.05,metalness:.2,depthWrite:false});
 const add=(m,x,y,z,w,h,d)=>{const o=new THREE.Mesh(geoBox,m);o.position.set(x,y,z);o.scale.set(w,h,d);o.castShadow=true;o.receiveShadow=true;g.add(o);return o};
 add(red,0,.3,0,1.7,.6,.7);add(whiteLit,0,1.35,-.33,1.62,1.5,.04);add(whiteLit,0,2.1,0,1.7,.06,.7);
 for(const sx of [-.84,.84])add(frameM,sx,1.35,0,.04,1.55,.7);add(frameM,0,2.13,.34,1.72,.05,.04);add(frameM,0,.6,.34,1.72,.04,.04);
 const glass=new THREE.Mesh(new THREE.PlaneGeometry(1.64,1.5),glassM);glass.position.set(0,1.35,.35);glass.userData.noCollider=true;g.add(glass);
 items.forEach((it,k)=>{const px=k?.4:-.4;const plinth=new THREE.Mesh(new THREE.CylinderGeometry(.2,.22,k?.32:.18,24),std(0xf2ece3,{roughness:.6}));plinth.position.set(px,.6+(k?.16:.09),-.02);g.add(plinth);if(it?.[3]){const pr=naawPair(it[3],.3);pr.position.set(px,.6+(k?.32:.18),-.02);pr.rotation.y=Math.PI/2+(k?-.5:.5);g.add(pr)}});
 const logo=photoPlane(g,'assets/naaw/logo-red.png',0,1.85,-.30,.7,.7*429/853,0,true,.2);
 return g}

// ---------- Building lobby with a working lift (stairs in the chawl) ----------
const FLOORS={luxHome:18,midHome:7,poorHome:2};
function floorTexture(){const c=document.createElement('canvas');c.width=128;c.height=64;const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.draw=(txt,arrow)=>{const x=c.getContext('2d');x.fillStyle='#0b0b0b';x.fillRect(0,0,128,64);x.fillStyle='#ff6a3d';x.font='bold 40px monospace';x.textAlign='center';x.textBaseline='middle';x.fillText((arrow||'')+txt,64,34);t.needsUpdate=true};t.draw('G');return t}
function buildLobby(scene,world,spot,i){
 const lift=spot.path!=='poor',w=12,d=10,floor=FLOORS[spot.id]||3;
 const L={id:'lobby-'+spot.id,lobbyOf:spot.id,x:spot.x,z:spot.z,label:spot.label+' · '+(lift?'Lobby':'Seedhi'),sub:'Building',kind:'lobbyRoom',type:'lobby',district:spot.district,from:0,to:24,width:w,depth:d,items:[],theme:0x6b4e3a,staff:'',floor,lift};
 const cx=-260-i*40,cz=60,g=new THREE.Group();g.position.set(cx,0,cz);scene.add(g);g.visible=false;
 L.room={group:g,cx,cz,w,d,rects:[],points:[],shoppers:[],enter:{x:cx,z:cz-d/2+1.4}};const r=L.room;
 const marble=roughTexture(spot.path==='lux'?'#e9e4da':'#b9b1a2','tile');marble.repeat.set(5,4);
 box(g,std(spot.path==='lux'?0xf0ebe2:0xb9b1a2,{map:marble,roughness:spot.path==='lux'?.25:.7}),0,-.06,0,w,.12,d,false);box(g,mat(0xf3efe8),0,3.4,0,w,.12,d,false);
 const paint=mat(spot.path==='lux'?0xd9cbb5:spot.path==='mid'?0xc9d3c6:0x9fb3a8,.9);
 for(const [x,z,ww,dd] of [[-w/2,0,.2,d],[w/2,0,.2,d],[0,-d/2,w,.2]])box(g,paint,x,1.7,z,ww,3.4,dd);
 box(g,paint,-w/4-.45,1.7,d/2,w/2-.9,3.4,.2);box(g,paint,w/4+.45,1.7,d/2,w/2-.9,3.4,.2);box(g,paint,0,2.95,d/2,1.8,.9,.2);
 for(let k=0;k<4;k++){const lamp=new THREE.Mesh(new THREE.BoxGeometry(1.2,.05,.3),new THREE.MeshStandardMaterial({color:0xfff6e0,emissive:0xfff1d0,emissiveIntensity:.9}));lamp.position.set(-3+k*2,3.33,0);g.add(lamp)}
 const steel=std(0xb8bcc0,{metalness:.85,roughness:.28}),dark=mat(0x222428),brass=std(0xc9a45a,{metalness:.8,roughness:.3});
 L.doors=[];L.liftTex=floorTexture();
 if(lift){
  // lift car behind the back wall: steel walls, handrail, light
  const car=new THREE.Group();car.position.set(0,0,d/2+.95);g.add(car);box(car,mat(0x6b6f72,.5,.5),0,-.04,0,1.7,.08,1.7,false);box(car,steel,0,1.25,.85,1.7,2.5,.06,false);for(const sx of [-.85,.85])box(car,steel,sx,1.25,0,.06,2.5,1.7,false);box(car,std(0xfff3dc,{emissive:0xfff3dc,emissiveIntensity:.7}),0,2.5,0,1.7,.06,1.7,false);box(car,brass,0,.95,.78,1.4,.05,.05,false);
  const inner=new THREE.Mesh(new THREE.PlaneGeometry(.42,.21),new THREE.MeshBasicMaterial({map:L.liftTex}));inner.position.set(.55,2.2,-.82);car.add(inner);
  for(const sx of [-1,1]){const dr=box(g,steel,sx*.3,1.1,d/2-.05,.6,2.2,.05,false);L.doors.push({m:dr,base:sx*.3,side:sx})}
  box(g,brass,0,2.27,d/2-.08,1.35,.06,.06,false);for(const sx of [-.66,.66])box(g,brass,sx,1.13,d/2-.08,.06,2.3,.06,false);
  const disp=new THREE.Mesh(new THREE.PlaneGeometry(.5,.25),new THREE.MeshBasicMaterial({map:L.liftTex}));disp.position.set(0,2.55,d/2-.11);disp.rotation.y=Math.PI;g.add(disp);
  box(g,dark,.95,1.2,d/2-.1,.14,.3,.04,false);box(g,std(0xffb84d,{emissive:0xffa62b,emissiveIntensity:.8}),.95,1.25,d/2-.13,.05,.05,.02,false);
  sign(g,'LIFT','FLOORS G–'+floor,0,2.95,d/2-.12,1.6,.32,Math.PI,'#2b2f33','#f1e7d5');
  indoorMark(g,r.points,L.id+'-lift','Lift','Upar apne ghar (floor '+floor+')',0,d/2-1.4,'lift');
 }else{
  // chawl: a narrow stair up to the gallery
  for(let k=0;k<10;k++)box(g,mat(0x8c8174),2.5,.12+k*.3,d/2-1-k*.32,1.6,.24+k*.3*0,.32);box(g,mat(0x5a4a3a),3.35,1.6,d/2-2.6,.06,1.2,3.4,false);
  box(g,paint,0,1.25,d/2,1.8,2.5,.2);
  indoorMark(g,r.points,L.id+'-stairs','Seedhi','Upar apne kamre tak (floor '+floor+')',2.5,d/2-.6-3.6,'stairs');addRect(r.rects,cx+2.5,cz+d/2-2.6,1.6,3.4);
 }
 // mailboxes, notice board, plant, watchman desk
 for(let k=0;k<12;k++)box(g,std(0x7a6a50,{metalness:.3,roughness:.5}),-w/2+.15,1.1+(k%4)*.32,-1.2+Math.floor(k/4)*.55,.08,.28,.5,false);
 sign(g,'SOCIETY NOTICE','Maintenance due · water 6–9 AM',-w/2+.12,1.9,1.4,1.6,.7,Math.PI/2,'#f5efdc','#3b2f22');
 cyl(g,std(0x7a5a44),w/2-.6,.3,-d/2+.7,.25,.6);for(let k=0;k<7;k++)ball(g,leafMats[k%leafMats.length],w/2-.6+Math.sin(k)*.2,.8+k*.09,-d/2+.7+Math.cos(k)*.2,.2,.24,.2);
 box(g,mat(0x6b4e3a),w/2-1.6,.5,1,1.4,1,.6);addRect(r.rects,cx+w/2-1.6,cz+1,1.6,.8);
 const guard=human(g,{shirt:0x2e4053,pants:0x1c2833,skin:0x9b6545,hairLong:false,height:1.02});guard.g.position.set(w/2-1.6,0,1.6);guard.g.rotation.y=Math.PI;
 indoorMark(g,r.points,L.id+'-exit','Bahar jao','Road pe',0,-d/2+.9,'exit');
 r.staff={g:new THREE.Group()};g.add(r.staff.g);L.room.staff=r.staff;
 r.points.forEach(p=>{p.x+=cx;p.z+=cz;p.store=L.id});
 return L}
// ---------- Homes: each life has its own furnished home (sofa, bed, kitchen, TV with a PlayBox 5) ----------
function buildHome(scene,world,spot,i){
 const style=spot.path,big=style==='lux',small=style==='poor',w=big?14:small?8:11,d=big?12:small?8:10;
 const H={id:'home-'+spot.id,homeOf:spot.id,x:spot.x,z:spot.z,label:spot.label+' · Your home',sub:'Home',kind:'homeRoom',type:'home',district:spot.district,from:0,to:24,width:w,depth:d,items:[],theme:0x6b4e3a,staff:''};
 const cx=-260-i*40,cz=0,g=new THREE.Group();g.position.set(cx,0,cz);scene.add(g);g.visible=false;
 H.room={group:g,cx,cz,w,d,rects:[],points:[],shoppers:[],enter:{x:cx,z:cz-d/2+1.4}};
 const r=H.room,wood=roughTexture(big?'#d9d2c6':'#9c7a5a',big?'tile':'dirt');wood.repeat.set(4,4);
 box(g,std(big?0xe2dbcf:0xa98563,{map:wood,roughness:big?.35:.7}),0,-.06,0,w,.12,d,false);box(g,mat(0xf1ece3),0,3.06,0,w,.12,d,false);
 const paint=mat(big?0xe9e1d3:small?0x9fb3a8:0xd8c3a5,.9);for(const [x,z,ww,dd] of [[0,d/2,w,.2],[-w/2,0,.2,d],[w/2,0,.2,d]])box(g,paint,x,1.5,z,ww,3,dd);
 box(g,paint,-w/4-.6,1.5,-d/2,w/2-1.2,3,.2);box(g,paint,w/4+.6,1.5,-d/2,w/2-1.2,3,.2);box(g,paint,0,2.6,-d/2,2.4,.8,.2);
 // window with the city view
 const view=canvasTexture(512,256,(c,W,Hh)=>{const gr=c.createLinearGradient(0,0,0,Hh);gr.addColorStop(0,'#8fc0e0');gr.addColorStop(1,'#f3d9b5');c.fillStyle=gr;c.fillRect(0,0,W,Hh);for(let k=0;k<26;k++){const bw=14+Math.random()*30,bh=40+Math.random()*150;c.fillStyle='rgba(60,70,85,'+(0.5+Math.random()*.4)+')';c.fillRect(k*20,Hh-bh,bw,bh)}if(big){c.fillStyle='#5a969b';c.fillRect(0,Hh-30,W,30)}});
 const win=new THREE.Mesh(new THREE.PlaneGeometry(big?4.2:2.2,1.5),new THREE.MeshBasicMaterial({map:view}));win.position.set(0,1.7,d/2-.11);win.rotation.y=Math.PI;g.add(win);box(g,mat(0x3b3b3b),0,1.7,d/2-.12,(big?4.2:2.2)+.12,1.62,.04,false);
 const lamp=new THREE.PointLight(0xffe6c4,big?40:24,16,1.4);lamp.position.set(0,2.8,0);g.add(lamp);
 // sofa + coffee table + rug
 const fab=std(big?0x8a8178:small?0x7b5e45:0x4f6a7a,{roughness:.95});const sx=-w/2+2.2,sz=.5;
 mesh(g,rounded,fab,sx,.25,sz,2.4,.5,.95);mesh(g,rounded,fab,sx,.72,sz-.38,2.4,.6,.25);for(const k of [-1,1])mesh(g,rounded,fab,sx+k*1.12,.5,sz,.22,.5,.95);for(const k of [-.55,.55])mesh(g,rounded,std(0xdcd3c3),sx+k,.58,sz+.05,1.0,.16,.75);
 addRect(r.rects,cx+sx,cz+sz,2.7,1.1);indoorMark(g,r.points,H.id+'-sofa','Sofa','Chill karo, aaram',sx,sz+1.25,'sofa');
 const rug=new THREE.Mesh(new THREE.PlaneGeometry(3,2),std(0x8c2424,{roughness:1}));rug.rotation.x=-Math.PI/2;rug.position.set(sx,.005,sz+1.6);g.add(rug);
 // TV unit, TV and PlayBox 5 console with controller
 const tvz=d/2-.5;box(g,std(0x2b2622,{roughness:.6}),sx,.3,tvz,2.2,.6,.45);const tv=box(g,std(0x0d0f12,{roughness:.2,metalness:.4}),sx,1.3,tvz+.05,1.9,1.1,.06);
 const screen=new THREE.Mesh(new THREE.PlaneGeometry(1.82,1.02),new THREE.MeshBasicMaterial({map:canvasTexture(512,288,(c,W,Hh)=>{const gr=c.createLinearGradient(0,0,W,Hh);gr.addColorStop(0,'#14324a');gr.addColorStop(1,'#521f2a');c.fillStyle=gr;c.fillRect(0,0,W,Hh);c.fillStyle='#fff';c.font='bold 44px system-ui';c.textAlign='center';c.fillText('PlayBox 5',W/2,Hh/2);c.font='22px system-ui';c.fillText('Press E to play Mumbai Rush',W/2,Hh/2+42)})}));screen.position.set(sx,1.3,tvz+.02);screen.rotation.y=Math.PI;g.add(screen);
 const ps=new THREE.Group();ps.position.set(sx+.75,.66,tvz-.02);g.add(ps);mesh(ps,rounded,std(0xf3f3f3,{roughness:.3}),0,.14,0,.1,.32,.24);mesh(ps,rounded,std(0x111111,{roughness:.3}),0,.14,0,.06,.3,.2);
 const pad=new THREE.Group();pad.position.set(sx,.47,sz+1.2);g.add(pad);mesh(pad,rounded,std(0x1a1a1a,{roughness:.4}),0,0,0,.16,.04,.09);for(const k of [-1,1])mesh(pad,rounded,std(0x1a1a1a,{roughness:.4}),k*.07,-.005,.03,.05,.04,.08);
 box(g,std(0x6b4e3a,{roughness:.5}),sx,.22,sz+1.2,1.1,.44,.6);addRect(r.rects,cx+sx,cz+sz+1.2,1.2,.7);addRect(r.rects,cx+sx,cz+tvz,2.3,.6);
 indoorMark(g,r.points,H.id+'-console','PlayBox 5','Game khelo: Mumbai Rush',sx+1.3,tvz-1.1,'console');
 // bed
 const bx=w/2-1.6,bz=d/2-1.8;box(g,std(0x5b4636),bx,.25,bz,1.8,.5,2.1);mesh(g,rounded,std(0xf2efe8),bx,.58,bz,1.7,.18,2.0);mesh(g,rounded,std(big?0x8c2424:0x5d7f96),bx,.68,bz-.25,1.74,.08,1.3);for(const k of [-.42,.42])mesh(g,rounded,std(0xffffff),bx+k,.75,bz+.75,.6,.14,.36);box(g,std(0x5b4636),bx,.75,bz+1.03,1.8,1.0,.08);
 addRect(r.rects,cx+bx,cz+bz,1.9,2.2);indoorMark(g,r.points,H.id+'-bed','Bed','So jao, subah tak',bx-1.3,bz-.4,'bed');
 // kitchen
 const kx=w/2-.6,kz=-d/2+2.2;box(g,std(0xe8e3da),kx,.45,kz,1.0,.9,2.6);box(g,std(0x3b3b3b,{roughness:.3}),kx,.91,kz,1.02,.04,2.62);cyl(g,std(0x222222),kx,.95,kz-.5,.12,.04);cyl(g,std(0x222222),kx,.95,kz-.05,.12,.04);box(g,std(0xd9d9d9,{metalness:.5,roughness:.3}),kx,.95,kz+.9,.9,1.9,.7);
 addRect(r.rects,cx+kx,cz+kz,1.1,2.8);indoorMark(g,r.points,H.id+'-kitchen','Kitchen','Khaana banao (₹60)',kx-1.2,kz,'kitchen');
 // plants + wall art + NAAW shoe rack by the door
 for(const [px,pz] of [[-w/2+.5,d/2-.6],[w/2-.5,-d/2+.6]]){cyl(g,std(0x7a5a44),px,.25,pz,.22,.5);for(let k=0;k<7;k++)ball(g,pick2(leafMats),px+Math.sin(k)*.18,.7+k*.08,pz+Math.cos(k)*.18,.18,.22,.18)}
 const rack=new THREE.Group();rack.position.set(-w/2+.5,0,-d/2+1.2);g.add(rack);box(rack,std(0x6b4e3a),0,.35,0,.4,.7,1.1);NAAW_PRODUCTS.slice(0,3).forEach((it,k)=>{const o=naawShoe(it[3],.3);o.rotation.y=Math.PI/2;o.position.set(0,.72,-.35+k*.35);rack.add(o)});addRect(r.rects,cx-w/2+.5,cz-d/2+1.2,.5,1.2);
 // Compact washbasin and mirror beside the door, reachable even in the chawl.
 const wx=-1.85,wz=-d/2+.34,ceramic=std(0xe5dfd5,{roughness:.25}),tap=std(0xa6afb0,{metalness:.76,roughness:.29});
 box(g,std(big?0x84745f:0x777c72),wx,.40,wz,.70,.80,.43);box(g,ceramic,wx,.83,wz,.76,.14,.47);
 const basin=mesh(g,rounded,std(0x84929a,{roughness:.32}),wx,.911,wz+.032,.40,.013,.29,false);
 cyl(g,tap,wx,.98,wz-.10,.024,.17,false);box(g,tap,wx,1.07,wz-.035,.045,.045,.14,false);
 box(g,std(0x3d4546,{roughness:.65}),wx,1.43,wz-.28,.64,.79,.06,false);
 H.room.mirrorAnchor={x:wx,y:1.43,z:wz-.218};
 box(g,std(0xd5b491),wx+.25,.92,wz+.08,.09,.035,.07,false);
 addRect(r.rects,cx+wx,cz+wz,.80,.50);
 indoorMark(g,r.points,H.id+'-wardrobe','Wardrobe & shoes','Customize outfit or equip owned sneakers',-w/2+1.45,-d/2+1.1,'wardrobe');
 indoorMark(g,r.points,H.id+'-ready','Washbasin & mirror','Freshen up · 10 min',wx,wz+1.04,'ready');
 indoorMark(g,r.points,H.id+'-exit','Bahar jao',spot.path==='poor'?'Seedhi se neeche':'Lift se neeche',0,-d/2+.9,'exitHome');
 const staff={g:new THREE.Group()};g.add(staff.g);H.room.staff=staff;
 r.points.forEach(p=>{p.x+=cx;p.z+=cz;p.store=H.id});
 return H}
const pick2=a=>a[Math.floor(Math.random()*a.length)];
const stores=[
 {id:'naawSneakers',x:-25,z:-10.4,label:'NAAW Sneakers',sub:'Sneaker retail store · open 24/7',kind:'store',district:'Bandra West',type:'shoe',alwaysOpen:true,from:0,to:24,width:16,depth:19,brand:'NAAW',theme:0x8c2424,staff:'Zoya',items:NAAW_PRODUCTS},
 {id:'naawExperience',x:52,z:-10.4,label:'NAAW Experience Centre',sub:'Try · design · discover · open 24/7',kind:'store',district:'BKC',type:'experience',alwaysOpen:true,from:0,to:24,width:21,depth:24,brand:'NAAW EXPERIENCE',theme:0x8c2424,staff:'Aisha',items:NAAW_PRODUCTS},
 {id:'coffee1',x:-66,z:-10.6,label:'Arabian Bean Coffee',sub:'Espresso & speciality coffee',kind:'store',district:'Bandra West',type:'cafe',from:7,to:23,width:14,depth:16,brand:'ARABIAN BEAN',theme:0x6c5345,staff:'Ananya',items:[['Espresso',110,0x665045],['Cappuccino',180,0xbd8f60],['Iced coffee',210,0xcbb39c],['Veg sandwich',160,0xaea074]]},
 {id:'coffee2',x:14.5,z:11.4,label:'Local Grounds Café',sub:'Filter coffee · breakfast',kind:'store',district:'Dadar',type:'cafe',from:6,to:22,width:14,depth:15,brand:'LOCAL GROUNDS',theme:0x466c56,staff:'Riya',items:[['Filter coffee',65,0x553827],['Masala chai',30,0x816043],['Idli plate',95,0xe2d4b6],['Cold brew',175,0x847059]]},
 {id:'coffee3',x:70,z:-10.5,label:'Harbour Roast',sub:'Coffee & bakery',kind:'store',district:'Lower Parel',type:'cafe',from:7,to:23,width:14,depth:16,brand:'HARBOUR ROAST',theme:0x425c67,staff:'Dev',items:[['Americano',135,0x5b4635],['Latte',190,0xd9bc94],['Croissant',135,0xdba669],['Mocha',210,0x84614a]]},
 {id:'mall1',x:70,z:11.1,label:'Mumbai Central Plaza',sub:'Shopping mall · food court',kind:'store',district:'Lower Parel',type:'mall',from:10,to:22,width:28,depth:30,brand:'MUMBAI CENTRAL PLAZA',theme:0x557176,staff:'Kunal',items:[['Casual T-shirt',599,0x8598aa],['Jeans',1499,0x54758b],['Sunglasses',499,0x41413e],['Food court meal',250,0xcaa365]]},
 {id:'mall2',x:-65,z:11.4,label:'Westside Galleria Mall',sub:'Fashion · lifestyle · cinema',kind:'store',district:'Mumbai seafront',type:'mall',from:10,to:22,width:28,depth:30,brand:'WESTSIDE GALLERIA',theme:0x665b80,staff:'Mira',items:[['Cotton shirt',999,0xc7bdab],['Canvas bag',749,0x969479],['Cinema ticket',280,0xd8c9a5],['Food court thali',160,0xd8a967]]},
 {id:'bazaarCentre',x:-25,z:11.25,label:'Dadar Shopping Centre',sub:'Everyday essentials · local shops',kind:'store',district:'Dadar',type:'market',from:8,to:22,width:22,depth:21,brand:'DADAR SHOPPING CENTRE',theme:0x8e6a45,staff:'Nilesh',items:[['Grocery bag',320,0xa79a6f],['Cotton socks',120,0xd9d1c5],['Umbrella',250,0x767e8e],['Phone charger',399,0xc9c0ad]]},
 {id:'strikeCity',x:138,z:-10.4,label:'Strike City Gaming Zone',sub:'Bowling · basketball · arcade',kind:'store',district:'Harbour Extension',type:'arcade',from:10,to:23,width:26,depth:29,brand:'STRIKE CITY',theme:0x252547,staff:'Rohan',items:[['10-pin bowling',180,0x60a9c9],['Basketball challenge',60,0xdb943c]]}
];
spots.push(...stores);
export const storeById=id=>stores.find(s=>s.id===id);
export const storeOpen=(s,time)=>!!s&&(s.alwaysOpen===true||time/60>=s.from&&time/60<s.to);
export const mumbaiNow=()=>{let n=new Date(Date.now()+19800000);return {minutes:n.getUTCHours()*60+n.getUTCMinutes()+n.getUTCSeconds()/60,date:n.toISOString().slice(0,10)}};
export function clockHour(time){return time/60%24}
function routeWalker(world,n,x,z){ // A* pedestrian routes through the city, with costs favoring footpaths.
 const g=2, key=(a,b)=>a+','+b, snap=(a,b)=>[Math.round(a/g),Math.round(b/g)];
 let [sx,sz]=snap(n.g.position.x,n.g.position.z),[tx,tz]=snap(x,z);
 const walkCache=world.pedestrianGrid||(world.pedestrianGrid=new Map());const clear=(a,b)=>{const k=key(a,b);if(!walkCache.has(k))walkCache.set(k,canWalk(world.buildingRects,a*g,b*g)&&pedestrianStaticClear(world,a*g,b*g,.25));return walkCache.get(k)};
 function nearest(a,b){for(let r=0;r<=4;r++)for(let i=-r;i<=r;i++)for(let j=-r;j<=r;j++)if(clear(a+i,b+j))return [a+i,b+j];return [a,b]}
 [sx,sz]=nearest(sx,sz);[tx,tz]=nearest(tx,tz);
 // Binary min-heap keeps route searches responsive when an entire neighbourhood
 // changes schedule at the start of rush hour. Static walkability is cached.
 const heap=[],push=o=>{let i=heap.length;heap.push(o);while(i>0){const p=(i-1)>>1;if(heap[p].f<=o.f)break;heap[i]=heap[p];i=p}heap[i]=o},pop=()=>{const root=heap[0],last=heap.pop();if(heap.length){let i=0;while(2*i+1<heap.length){let j=2*i+1;if(j+1<heap.length&&heap[j+1].f<heap[j].f)j++;if(heap[j].f>=last.f)break;heap[i]=heap[j];i=j}heap[i]=last}return root};
 const best=new Map([[key(sx,sz),0]]),parents=new Map(),seen=new Set();let finish=null,limit=0;push({a:sx,b:sz,c:0,f:Math.abs(tx-sx)+Math.abs(tz-sz)});
 while(heap.length&&limit++<6000){let cur=pop(),k=key(cur.a,cur.b);if(seen.has(k))continue;seen.add(k);if(cur.a===tx&&cur.b===tz){finish=k;break}
  for(let [dx,dz] of [[1,0],[-1,0],[0,1],[0,-1]]){let a=cur.a+dx,b=cur.b+dz;if(!clear(a,b))continue;let nk=key(a,b),road=(Math.abs(a*g)<7||Math.abs(b*g)<7)?1.8:1,c=cur.c+road;if(c>=(best.get(nk)??Infinity))continue;best.set(nk,c);parents.set(nk,k);push({a,b,c,f:c+Math.abs(a-tx)+Math.abs(b-tz)})}
 }
 if(!finish)return [];let p=[],k=finish;while(k&&k!==key(sx,sz)){let [a,b]=k.split(',').map(Number);p.push({x:a*g,z:b*g});k=parents.get(k)}p.reverse();p.push({x,z});return p;
}
const homeList=['luxHome','midHome','poorHome'];
const routineProfiles=[
 ['Anita Tai','poorHome','chai',6,15,'bazaarCentre','park'],['Rafiq','poorHome','poorWork',8,18,'coffee2','bazaarCentre'],['Meera','luxHome','luxWork',9,18,'coffee1','naawExperience'],['Vikram','midHome','station',8,17,'coffee2','mall1'],['Kabir','poorHome','poorWork',9,17,'chai','mall2'],['Neha','midHome','midWork',9,18,'coffee3','naawSneakers'],['Sameer','poorHome','poorWork',8,16,'coffee2','bazaarCentre'],['Pooja','luxHome','luxWork',10,18,'coffee1','naawExperience'],['Aarav','luxHome','luxWork',9,17,'coffee1','mall2'],['Sana','midHome','station',8,15,'coffee3','naawSneakers'],['Deepak','poorHome','station',7,19,'chai','mall1'],['Reena','midHome','midWork',10,19,'coffee3','mall1'],['Ishaan','poorHome','poorWork',8,17,'coffee2','bazaarCentre'],['Arjun','midHome','midWork',9,18,'coffee3','mall1'],['Farah','midHome','station',8,15,'coffee2','naawExperience']
];
const extraNames=['Nikhil','Priya','Omkar','Mansi','Zain','Tara','Sahil','Nisha','Aman','Ira','Yusuf','Simran','Jay','Avni','Rohan','Zara'];
// Girls' names get a woman's body and voice, boys' names a man's.
const FEMALE_NAMES=new Set(['Priya','Mansi','Tara','Nisha','Ira','Simran','Avni','Zara','Isha','Anika','Riya','Aisha','Ananya','Mira','Zoya','Anita Tai','Meera','Neha','Pooja','Sana','Reena','Farah']);
export const isFemaleName=n=>FEMALE_NAMES.has(n)||FEMALE_NAMES.has(String(n).split(' ')[0]);
const activityLabels={home:'At home',commute:'On the way to work',breakfast:'Getting breakfast',work:'Working',lunch:'Lunch break',shopping:'Visiting shops',evening:'Evening walk',return:'Heading home'};
const lookup=id=>spots.find(s=>s.id===id);
function routine(n,time){
 const [home,work,start,end,food,shop]=n.profile,hr=clockHour(time),offset=(n.seed%5)*.11;
 if(hr<6+offset||hr>22.3+offset)return {id:home,activity:'home'};
 if(hr<start-1.0)return {id:food,activity:'breakfast'};
 if(hr<start)return {id:work,activity:'commute'};
 if(hr>=12+(n.seed%4)*.32&&hr<13.1+(n.seed%4)*.32)return {id:food,activity:'lunch'};
 if(hr<end){if(n.seed%5===0&&hr>=14&&hr<16)return {id:shop,activity:'shopping'};return {id:work,activity:'work'}}
 if(hr<end+1.7)return {id:shop,activity:'shopping'};
 if(hr<21.25)return {id:n.seed%3===0?'seafront':'park',activity:'evening'};
 return {id:home,activity:'return'};
}
// Curved sneaker silhouette extruded in real 3D, with sole, uppers, laces and heel accent.
function shoe(parent,x,y,z,color=0xe4ded0,rot=0,scale=1){if(hasModel('CraftSneaker')){let o=sneaker(color,scale,false);o.rotation.y=rot;o.position.set(x,y,z);parent.add(o);return o}const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=rot;g.scale.setScalar(scale);parent.add(g);const upper=mat(color,.7),sole=mat(0xf0ede2,.85),accent=mat(color===0xe4ded0?0x3f554c:0xeee7d7);
 const shape=new THREE.Shape();shape.moveTo(-.32,.11);shape.lineTo(-.33,.25);shape.quadraticCurveTo(-.29,.39,-.19,.39);shape.quadraticCurveTo(-.115,.35,-.08,.285);shape.quadraticCurveTo(.08,.24,.18,.20);shape.quadraticCurveTo(.34,.19,.35,.12);shape.lineTo(-.32,.11);
 const geom=new THREE.ExtrudeGeometry(shape,{depth:.185,bevelEnabled:true,bevelSegments:3,steps:1,bevelSize:.038,bevelThickness:.035,curveSegments:12});geom.translate(0,0,-.0925);geom.rotateY(-Math.PI/2);mesh(g,geom,upper,0,0,0);
 mesh(g,rounded,sole,0,.072,0,.29,.144,.73);mesh(g,rounded,dark,0,.018,0,.27,.032,.69);mesh(g,rounded,accent,0,.195,-.295,.263,.06,.08);mesh(g,rounded,dark,0,.365,-.17,.14,.022,.14);
 for(let i=0;i<5;i++)box(g,cream,0,.29-i*.019,-.075+i*.047,.16,.013,.018,false);
 for(let sign of [-1,1]){let tag=box(g,accent,sign*.128,.196,.025,.013,.034,.14,false);tag.rotation.x=-.25*sign};return g}
function propTable(p,x,z,r=.76){let m=model('CafeTable',p,x,0,z);if(m){m.scale.set(r/.69,1,r/.69);return m}cyl(p,oak,x,.74,z,r,.09);cyl(p,rail,x,.34,z,.09,.65);cyl(p,rail,x,.03,z,.34,.06)}
function chair(p,x,z,rot=0){let a=model('CafeChair',p,x,0,z,1,rot);if(a)return a;let g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=rot;p.add(g);mesh(g,rounded,oak,0,.46,0,.53,.11,.52);mesh(g,rounded,mat(0x60705c),0,.83,-.21,.5,.52,.08);for(let a of [-.19,.19])for(let b of [-.18,.18])cyl(g,rail,a,.22,b,.025,.42)}
function shelf(p,x,z,w=2.8,h=2.2,depth=.52,rot=0){let g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=rot;p.add(g);let a=model('RetailShelf',g);if(a){a.scale.set(w/2.84,1,depth/.58);return g}for(let y=.25;y<h;y+=.57)box(g,oak,0,y,0,w,.08,depth);for(let a of [-w/2,w/2])box(g,steel,a,h/2,0,.06,h,depth);return g}
function addRect(list,x,z,w,d){list.push({x,z,w,d})}
function indoorMark(parent,points,id,label,sub,x,z,kind){let ring=new THREE.Mesh(new THREE.RingGeometry(.47,.61,28),new THREE.MeshBasicMaterial({color:kind==='exit'?0xffd59c:0xa6e6b9,transparent:true,opacity:.8,side:THREE.DoubleSide}));ring.rotation.x=-Math.PI/2;ring.position.set(x,.022,z);parent.add(ring);points.push({id,label,sub,x,z,kind})}
function buildInterior(scene,world,s,i){
 let cx=230+i*45,cz=0,g=new THREE.Group();g.position.set(cx,0,cz);scene.add(g);g.visible=false;s.room={group:g,cx,cz,w:s.width,d:s.depth,rects:[],points:[],shoppers:[]};const r=s.room, w=r.w,d=r.d,theme=mat(s.theme),isNaaw=s.type==='shoe'||s.type==='experience',W=isNaaw?mat(0xf5f1ea,.82):wall, floorTex=roughTexture('#c6bda8','tile');floorTex.repeat.set(5,6);const floor=std(s.type==='experience'?0x928878:0xb0a99a,{map:floorTex,bumpMap:floorTex,bumpScale:.013,roughness:.72});
 box(g,floor,0,-.06,0,w,.12,d,false);box(g,mat(0xe1dacb),0,4.06,0,w,.13,d,false);
 // Fully modeled store rooms with doors, display walls, pilasters, lighting fixtures, and furniture.
 box(g,theme,0,2.0,d/2,w,4,.22);box(g,W,-w/2,2,0,.22,4,d);box(g,W,w/2,2,0,.22,4,d);
 let entrance=d/-2;box(g,W,-w/4-.7,2,entrance,w/2-1.4,4,.22);box(g,W,w/4+.7,2,entrance,w/2-1.4,4,.22);box(g,theme,0,3.65,entrance,3,0.7,.25);
 const brandColor=s.type==='experience'||s.type==='shoe'?'#edf2e6':'#f3e6c8';
 if(isNaaw){if(s.type==='shoe')photoPlane(g,'assets/naaw/logo-white.png',0,3.0,d/2-.13,3.4,3.4*429/853,Math.PI,true,.35);else photoPlane(g,'assets/naaw/logo-white.png',0,3.55,-d/2+.14,2.0,2.0*429/853,0,true,.35);for(const side of [-1,1])photoPlane(g,'assets/naaw/logo-red.png',side*(w/2-.13),3.15,-d*.2,2.2,2.2*429/853,side*-Math.PI/2,true,.25);box(g,theme,0,.06,0,w-.6,.012,.9,false)}else sign(g,s.brand,s.type==='experience'?'DESIGN • TRY • FEEL THE CITY':s.type==='shoe'?'ORIGINAL SNEAKER RETAIL':s.type==='mall'?'FASHION · LIFESTYLE · FOOD':s.type==='arcade'?'BOWLING · GAMES · TICKETS':s.type==='cafe'?'FRESHLY BREWED':'LOCAL EVERYDAY ESSENTIALS',0,2.85,d/2-.16,Math.min(w-2,12),1.45,Math.PI,'#273a32',brandColor);
 // track lights / visual ceiling beams
 for(let x of [-w*.27,0,w*.27])for(let z=-d*.33;z<d*.48;z+=4){box(g,steel,x,3.83,z,.75,.10,.20,false);box(g,std(0xfff4d9,{emissive:0xffdf9e,emissiveIntensity:.8}),x,3.73,z,.30,.13,.18,false)}
 let amb=new THREE.PointLight(0xffecd6,45,22,1.4);amb.position.set(0,3.5,0);g.add(amb);
 const counterX=w/2-2.7,counterZ=d/2-3;
 if(!model('CheckoutCounter',g,counterX,0,counterZ)){mesh(g,rounded,theme,counterX,.6,counterZ,3.6,1.2,1.1);mesh(g,rounded,oak,counterX,1.23,counterZ,3.8,.15,1.25);
 box(g,dark,counterX-.65,1.52,counterZ,.55,.45,.12);box(g,steel,counterX-.65,1.3,counterZ,.45,.08,.4);box(g,dark,counterX+.65,1.34,counterZ,.24,.13,.38);}
 addRect(r.rects,cx+counterX,cz+counterZ,3.8,1.3);
 indoorMark(g,r.points,s.id+'-counter','Checkout','Browse items or buy with game cash',counterX,counterZ-1.9,'counter');
 indoorMark(g,r.points,s.id+'-exit','Exit to street','Return to the neighbourhood',0,entrance+1.1,'exit');
 const staff=human(g,{shirt:s.type==='experience'?0x24352d:0x708379,pants:0x3c403c,skin:0xb47c57,hairLong:isFemaleName(s.staff),height:1.03});staff.g.position.set(counterX,0,counterZ+1.15);staff.g.rotation.y=Math.PI;const npc=Object.assign(staff,{name:s.staff,role:s.type==='arcade'?'Arcade attendant':s.type==='cafe'?'Barista':s.type==='experience'?'NAAW experience guide':s.type==='shoe'?'NAAW sneaker specialist':'Retail associate',id:s.id+'-staff',indoor:s.id,baseX:cx+counterX,baseZ:cz+counterZ+1.15,seed:100+i,say:'',sayUntil:0,local:true,activity:'Assisting customers'});
 // Store NPCs are parented in scene coordinates, not the room group, so dialogue positioning stays accurate.
 scene.attach(staff.g);npc.g.visible=false;world.npcs.push(npc);s.room.staff=npc;
 if(s.type==='shoe'||s.type==='experience'){buildPremiumShowroom(g,r,s,indoorMark)
 }else if(s.type==='arcade'){buildArcadeHall(g,r,s,indoorMark)
 }else if(s.type==='cafe'){
  for(let x of [-w*.26,w*.13])for(let z of [-3.8,.4,4.6]){propTable(g,x,z,.70);chair(g,x-.95,z,Math.PI/2);chair(g,x+.95,z,-Math.PI/2);if(!model('CoffeeCup',g,x,.78,z))cyl(g,cream,x,.87,z,.1,.22);addRect(r.rects,cx+x,cz+z,1.5,1.45);}
  for(let k=0;k<3;k++){cyl(g,steel,counterX-.7+k*.38,1.55,counterZ+.23,.13,.48)}
  if(!model('EspressoMachine',g,counterX-.5,1.31,counterZ+.20,1,Math.PI)){mesh(g,rounded,dark,counterX-.5,1.73,counterZ+.38,1.35,.85,.57);for(let k=-.45;k<=.45;k+=.45)cyl(g,steel,counterX+k,1.3,counterZ-.1,.065,.2)}
  sign(g,'COFFEE BAR','Espresso · filter · cold brew',counterX,2.2,d/2-.18,4.8,.85,Math.PI,'#233a30','#f5e4c8');
  indoorMark(g,r.points,s.id+'-seat','Window seating','Sit and enjoy a coffee',-w*.26,-1.8,'seat');
 }else{
  // Walkable central mall corridor and multiple retail bays.
  for(let side of [-1,1])for(let zz=-d*.36;zz<d*.38;zz+=6.4){let x=side*(w/2-3.15);box(g,theme,x,1.2,zz,.18,2.4,5.5,false);let sh=shelf(g,x-side*1.0,zz,4.7,2.3,.85,Math.PI/2);for(let y of [.35,.93,1.51,2.07])for(let a of [-1.7,-.53,.55,1.62]){const item=s.items[Math.abs(Math.floor(a*4+y*10))%s.items.length];if(!model('FoldedGarment',sh,a,y+.04,0,1,0,{'Clothing tint':item[2]}))mesh(sh,rounded,mat(item[2]),a,y+.13,0,.56,.24,.47,false)}addRect(r.rects,cx+x-side,cz+zz,1.0,4.9);
   sign(g,side===1?'LIFESTYLE':'FASHION',s.type==='market'?'LOCAL GOODS':'RETAIL BAY',x-side*.3,2.9,zz,4.2,1.0,-side*Math.PI/2,'#e1c99d','#26382d');}
  for(let z of [-3,4]){if(!model('MallPlanter',g,0,0,z)){mesh(g,rounded,cream,0,.48,z,3.4,.96,2.1);cyl(g,mat(0x55764d),0,1.35,z,.44,.8);ball(g,leafMats[0],0,1.80,z,.68,.65,.68);}addRect(r.rects,cx,cz+z,3.5,2.2);}
  indoorMark(g,r.points,s.id+'-browse','Shopping aisle','Browse shops and products',0,-5,'browse');
 }
 for(let j=0;j<(s.type==='mall'?5:3);j++){let q=human(scene,{shirt:[0x9f9278,0x4c7772,0x9e6d68,0x6582a2,0xbca786][j],pants:0x39423f,skin:[0xa76b46,0xb9815c,0xc18b63][j%3],hairLong:j%2===0,build:.95});let x=cx+(j%2?1.65:-1.65),z=cz-d/2+3+j*2.2;q.g.position.set(x,0,z);q.g.visible=false;let shopper=Object.assign(q,{name:['Isha','Ved','Anika','Nirav','Riya'][j],role:'Customer',id:s.id+'-customer'+j,indoor:s.id,baseX:x,baseZ:z,seed:150+j,activity:'Browsing',say:'',sayUntil:0,local:true,walkDir:j%2?1:-1});world.npcs.push(shopper);r.shoppers.push(shopper)}
 // Local coordinates -> global coordinates for markers.
 r.points.forEach(p=>{p.x+=cx;p.z+=cz;p.store=s.id});
 r.enter={x:cx,z:cz-d/2+2.4};r.exit={x:cx,z:cz-d/2+1.1};
 return r;
}
export function extendWorld(scene,world){
 const city=world.city;
 // Alleys: narrow paved lanes behind the commercial streets and vertical lanes between buildings.
 let alley=std(0x8c8071,{map:roughTexture('#8b8378','tile')});let edge=mat(0x777a6c);
 for(let x of [-43,56])for(let z of [-38.5,37]){box(city,alley,x,.05,z,x<0?73:51,.10,4.3,false);box(city,edge,x,.12,z-2.2,x<0?73:51,.14,.2,false);box(city,edge,x,.12,z+2.2,x<0?73:51,.14,.2,false)}
 for(let x of [-36.5,42.0,-12.7]){box(city,alley,x,.045,-25,3.5,.09,38,false);box(city,alley,x,.045,25,3.5,.09,32,false);}
 for(let z of [-38,37])for(let x of [-66,-36,-14,35,58,77]){cyl(city,rail,x,2.2,z-1.9,.055,4.4);box(city,rail,x,4.36,z-1.45,.13,.1,.93);box(city,std(0xffebbb,{emissive:0xffd080,emissiveIntensity:.15}),x,4.25,z-1.02,.36,.11,.6,false)}
 // Shopfront signs and walkable entrance markers on the public street, not photo overlays.
 for(let s of stores){if(s.type==='arcade'){const body=std(0x252a40,{roughness:.65});box(city,body,s.x,2.6,-18.2,8.6,5.2,10.8);box(city,std(0x45496d,{roughness:.48,metalness:.3}),s.x,5.24,-18,8.8,.16,10.8);world.buildingRects.push({x:s.x,z:-18.2,w:8.6,d:10.8});}let z=s.z+(s.z<0?-1.1:1.1),front=s.z<0?1:-1;let facade=mat(s.theme),shopModel=model(s.type==='cafe'?'CafeFront':s.type==='shoe'||s.type==='experience'?'NaawFront':'MallFront',city,s.x,0,z,1,front===1?0:Math.PI);if(!shopModel){box(city,facade,s.x,1.55,z,6.2,3.1,.4);box(city,darkGlass,s.x,1.08,z+front*.25,1.75,2.16,.09);for(let signX of [-2.02,2.02])box(city,glass,s.x+signX,1.17,z+front*.255,2.05,2.12,.08);}const naawFront=s.type==='shoe'||s.type==='experience';sign(city,s.brand,s.type==='experience'?'EXPERIENCE CENTRE':s.type==='shoe'?'SNEAKER STORE':s.type==='cafe'?'COFFEE SHOP':s.type==='mall'?'MALL & FOOD COURT':s.type==='arcade'?'BOWLING • ARCADE':'SHOPPING CENTRE',s.x,2.77,z+front*.43,5.95,.52,front===1?0:Math.PI,naawFront?'#8c2424':'#23392f',naawFront?'#fbf6ee':'#f2e7d0');if(s.type==='arcade'){let neon=std(0x60d7f3,{emissive:0x60d7f3,emissiveIntensity:.95});for(const k of [-2.85,2.85])box(city,neon,s.x+k,1.5,z+front*.62,.07,2.7,.05,false);box(city,neon,s.x,3.13,z+front*.62,5.72,.07,.07,false);sign(city,'STRIKE CITY','10-PIN BOWLING & GAMES',s.x,4.32,z+front*.45,6.6,1.05,0,'#181832','#c7efff')}if(naawFront){photoPlane(city,'assets/naaw/logo-patch.jpg',s.x,3.75,z+front*.5,1.9,1.9*578/1024,front===1?0:Math.PI,false,.3);for(const [k,i2] of [[-2.3,0],[2.3,1]])naawWindow(city,[s.items[i2],s.items[i2+2]],s.x+k,z+front*.62,front===1?0:Math.PI)}
  let ring=new THREE.Mesh(new THREE.RingGeometry(.52,.66,30),new THREE.MeshBasicMaterial({color:0xffce8b,side:THREE.DoubleSide,transparent:true,opacity:.85}));ring.rotation.x=-Math.PI/2;ring.position.set(s.x,.27,s.z);city.add(ring);buildInterior(scene,world,s,stores.indexOf(s));
 }
 // Luxury vehicles: generic original premium sedan and SUV, fully 3D, drivable.
 const vehicles=[];
 // Every life has its own ride parked near home (no real brands): plus rentable cars and scooters around town.
 for(let [id,x,z,color,kind,owner] of [['bike-poor',-40,5.6,0x2f6db5,'Scooter','poor'],['bike-rent1',22,-5.6,0xd64534,'Scooter','rental'],['bike-rent2',-58,-5.6,0xf2f2f2,'Scooter','rental'],['bike-rent3',62,5.6,0x2b2b2b,'Scooter','rental'],['superbike-1',139,-5.6,0xd93924,'Superbike','rental'],['superbike-2',167,5.6,0x233e61,'Superbike','rental']]){let g=kind==='Superbike'?sportBike(color):scooter(color);city.add(g);g.position.set(x,.045,z);g.rotation.y=Math.PI/2;vehicles.push({id,g,label:kind,owner,heading:Math.PI/2,speed:0,len:1.9,bike:true})}
 for(let [id,x,z,color,kind,owner] of [['car-lux',-48,-5.2,0x202b34,'Premium sedan','lux'],['car-rental',48,5.3,0xd8dedb,'Luxury SUV','rental'],['car-sport',-66,5.4,0x984c39,'Sport saloon','rental'],['car-mid',36,-5.3,0x5d6d7e,'Family hatchback','mid'],['car-rent4',-20,5.3,0x8c2424,'Sport coupe','rental'],['car-rent5',70,-5.3,0x1f3d2b,'Luxury SUV','rental'],['car-rent6',-74,-5.3,0xc9c4b8,'Executive sedan','rental'],['car-rent7',14,-5.7,0x2c2c2c,'Grand tourer','rental'],['supercar-east',176,5.3,0xe24f19,'Supercar','rental']]){
  let g=car(city,kind==='Supercar'?'Supercar':kind.includes('SUV')?'SUV':kind.includes('hatchback')?'Hatchback':kind.includes('coupe')||kind.includes('tourer')?'Coupe':'Sedan',color);g.position.set(x,.045,z);g.rotation.y=Math.PI/2;if(!g.userData.assetName){box(g,steel,0,.52,1.84,1.1,.27,.05,false);for(let k=-.41;k<=.42;k+=.17)box(g,dark,k,.52,1.87,.055,.24,.045,false);box(g,glass,0,1.49,-.2,1.08,.025,1.3,false);}vehicles.push({id,g,label:kind,owner,heading:Math.PI/2,speed:0,len:3.85,color});
 }
 // Give each outdoor civilian a home, workplace, and clock-driven routine.
 world.npcs.filter(n=>!n.indoor).forEach((n,i)=>{const p=routineProfiles[i];n.profile=p?[p[1],p[2],p[3],p[4],p[5],p[6]]:[homeList[i%3],'poorWork',8,17,'coffee2','mall1'];n.activity='Out and about';n.path=[];n.targetId=null;n.idle=0;});
 for(let i=0;i<extraNames.length;i++){let h=homeList[i%3],home=lookup(h),p=human(city,{shirt:[0x987f5c,0x657b90,0x718268,0x9e7068,0x8a8d87][i%5],pants:[0x45535a,0x393e43,0x716657][i%3],skin:[0xa36a4d,0xb4805a,0xc38b68,0x946344][i%4],hairLong:isFemaleName(extraNames[i]),bag:i%4===0,height:.95+(i%4)*.033});const x=home.x+(i%5-2)*1.2,z=home.z+(home.z>0?-1:1)*.6;p.g.position.set(x,.24,z);world.npcs.push(Object.assign(p,{id:'living-'+i,name:extraNames[i],role:['Student','Retail assistant','Office worker','Designer','Resident'][i%5],profile:[h,['station','poorWork','midWork','luxWork'][i%4],8+i%3,15+i%5,['coffee1','coffee2','coffee3'][i%3],['naawExperience','naawSneakers','mall1','mall2','bazaarCentre'][i%5]],baseX:x,baseZ:z,seed:30+i,activity:'Out and about',path:[],targetId:null,say:'',sayUntil:0,idle:0}));}
 // Local residents in the expanded neighbourhood. These adult NPCs include people in need,
 // treated as individuals, not obstacles or stereotypes.
 for(const [id,name,role,x,z,col] of [['clinic-npc','Dr. Shah','Doctor',155,-10.2,0xe2e5e1],['garden-npc','Maya','Café worker',161,10.4,0x5d7162],['harbour-npc','Nikhil','Resident',124,10.3,0x65809a],['help-npc','Ramesh','Person seeking help',132,10.2,0x8c8175],['help-npc-2','Salim','Person seeking help',-31,10.2,0x74877c]]){let p=human(city,{shirt:col,pants:0x454746,skin:0xa36a4d,hairLong:name==='Maya',height:1});p.g.position.set(x,.24,z);world.npcs.push(Object.assign(p,{id,name,role,baseX:x,baseZ:z,seed:70,activity:'In the neighbourhood',profile:null,path:[],idle:0,pace:0,say:'',sayUntil:0}))}
 ['luxHome','midHome','poorHome'].forEach((id,i)=>{const sp=spots.find(x=>x.id===id);if(sp){stores.push(buildHome(scene,world,sp,i));stores.push(buildLobby(scene,world,sp,i))}});
 addBuildingInteriors(scene,world,stores,indoorMark);
 const airport=buildAirport(scene,world);stores.push(airport);spots.push(airport);
 const sports=buildSportsCentre(scene,world);stores.push(sports);spots.push(sports);
 world.stores=stores;world.vehicles=vehicles;world.indoor=null;return world;
}
export function activateRoom(world,id){for(let s of stores){const active=s.id===id;s.room.group.visible=active;s.room.staff.g.visible=active;s.room.shoppers.forEach(n=>n.g.visible=active)}world.indoor=id?storeById(id):null;world.city.visible=!id;return world.indoor}
export function walkable(world,x,z){if(!world.indoor)return canWalk(world.buildingRects,x,z);const r=world.indoor.room;if(Math.abs(x-r.cx)>r.w/2-.45||Math.abs(z-r.cz)>r.d/2-.45)return false;return !r.rects.some(v=>Math.abs(x-v.x)<v.w/2+.35&&Math.abs(z-v.z)<v.d/2+.35)}
export function currentSpots(world){return world.indoor?world.indoor.room.points:spots}
export function pathRoutine(world,n,time,dt,playerPos,talking,now,overrideId=null){
 if(n.indoor){if(world.indoor?.id!==n.indoor){n.g.visible=false;return 0}let shop=storeById(n.indoor);n.g.visible=!n.walkDir||storeOpen(shop,time)&&(Math.floor(time/75)+n.seed)%5!==0;if(!n.g.visible)return 0;if(talking){n.activity='Talking to you';return 0}if(n.local&&n.walkDir&&n.sayUntil<now){let next=n.g.position.z+n.walkDir*.54*dt;if(walkable(world,n.g.position.x,next)&&Math.abs(next-n.baseZ)<2.8){n.g.position.z=next;n.g.rotation.y=n.walkDir>0?0:Math.PI;return .54}else n.walkDir*=-1}return 0}
 if(!n.profile){n.g.visible=true;return 0}
 const r=overrideId?{id:overrideId,activity:'shopping'}:routine(n,time);
 if(talking){n.g.visible=true;n.activity='Talking to you';return 0}
 const dest=lookup(r.id);if(!dest)return 0;
 n.activity=activityLabels[r.activity];
 let x=dest.x+((n.seed%5)-2)*.65,z=dest.z+(dest.z>=0?-1:1)*.55;const p=n.g.position;
 if(n.targetId!==r.id){n.targetId=r.id;n.path=routeWalker(world,n,x,z);n.lastRoutine=r.activity;n.idle=0}
 let distance=Math.hypot(p.x-x,p.z-z);
 if(distance>=1.05&&!n.path.length){n.idle+=dt;if(n.idle>4){n.path=routeWalker(world,n,x,z);n.idle=0}n.g.visible=true;n.activity='Finding a way';return 0}
 if(distance<1.05){n.g.visible=r.activity!=='home';if(r.activity==='home')return 0;const a=now*.12+n.seed;if(r.activity==='shopping'||r.activity==='lunch'){let tx=x+Math.sin(a)*1.02,tz=z+Math.cos(a)*.55;if(canWalk(world.buildingRects,tx,tz)){let dx=tx-p.x,dz=tz-p.z,d=Math.hypot(dx,dz);if(d>.08){const nx=p.x+dx/d*Math.min(d,dt*.37),nz=p.z+dz/d*Math.min(d,dt*.37);if(pedestrianStaticClear(world,nx,nz)&&pedestrianVehicleClear(world,nx,nz,p.x,p.z)){p.x=nx;p.z=nz;n.g.rotation.y+=Math.atan2(Math.sin(Math.atan2(dx,dz)-n.g.rotation.y),Math.cos(Math.atan2(dx,dz)-n.g.rotation.y))*Math.min(1,dt*7);return .37}}}}return 0}
 n.g.visible=true;if(n.sayUntil>now)return 0;
 let point=n.path[0],dx=point.x-p.x,dz=point.z-p.z,dist=Math.hypot(dx,dz);if(dist<.30){n.path.shift();return 0}
 let speed=1.03+(n.seed%4)*.12,step=Math.min(dist,dt*speed),nx=p.x+dx/dist*step,nz=p.z+dz/dist*step;
 if(canWalk(world.buildingRects,nx,nz)&&pedestrianStaticClear(world,nx,nz)){if(!pedestrianVehicleClear(world,nx,nz,p.x,p.z)){n.activity='Waiting for traffic';return 0}p.x=nx;p.z=nz;n.idle=0;const want=Math.atan2(dx,dz);n.g.rotation.y+=Math.atan2(Math.sin(want-n.g.rotation.y),Math.cos(want-n.g.rotation.y))*Math.min(dt*7,1);return speed}
 n.idle+=dt;if(n.idle>2){n.path=routeWalker(world,n,x,z);n.idle=0}return 0;
}
export function vehicleWalkable(world,x,z){return !world.indoor&&[-.85,.85].every(dx=>[-1.4,1.4].every(dz=>canWalk(world.buildingRects,x+dx,z+dz)))}

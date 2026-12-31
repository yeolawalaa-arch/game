import {WATERFRONT_SPOTS,addWaterfront} from './waterfront.js';
import {COASTAL_SPOTS,BEACH_BOUNDS,addCoastalLeisure} from './coastalLeisure.js';
import {speechPose} from './conversation.js';
import * as THREE from 'three';
import {asphaltTexture,makeSea} from './visuals.js';
import {model,hasModel,blenderHuman,vehicleModel} from './assets.js';
import {wearNaaw,NAAW_SLUGS} from './naawShoe.js';
let naawPick=0;
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
export const mapBounds={x:198,z:84};
const rng=(()=>{let s=343290;return()=>((s=Math.imul(s,1664525)+1013904223>>>0)/4294967296)})();
const rand=(a,b)=>a+rng()*(b-a), pick=a=>a[Math.floor(rng()*a.length)];
const colors={road:0x383d3c, pavement:0xb6a69a, stone:0x948a7b};
const mat=(color,roughness=.86,metalness=0)=>new THREE.MeshStandardMaterial({color,roughness,metalness});
const std=(color,opts={})=>new THREE.MeshStandardMaterial({color,roughness:.86,...opts});
const geoBox=new THREE.BoxGeometry(1,1,1),rounded=new RoundedBoxGeometry(1,1,1,2,.12),sphereGeo=new THREE.SphereGeometry(1,20,14),cylGeo=new THREE.CylinderGeometry(1,1,1,10),capsuleGeo=new THREE.CapsuleGeometry(.5,1,8,14);
function mesh(parent,g,m,x,y,z,sx=1,sy=1,sz=1,cast=true){const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.scale.set(sx,sy,sz);o.castShadow=cast;o.receiveShadow=true;parent.add(o);return o}
function box(parent,m,x,y,z,w,h,d,cast=true){return mesh(parent,geoBox,m,x,y,z,w,h,d,cast)}
function ball(parent,m,x,y,z,w,h,d,cast=true){return mesh(parent,sphereGeo,m,x,y,z,w,h,d,cast)}
function cyl(parent,m,x,y,z,r,h,cast=true){return mesh(parent,cylGeo,m,x,y,z,r,h,r,cast)}
function canvasTexture(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;const ctx=c.getContext('2d');draw(ctx,w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t}
function roughTexture(base,kind){const t=canvasTexture(256,256,(ctx,w,h)=>{ctx.fillStyle=base;ctx.fillRect(0,0,w,h);for(let i=0;i<13000;i++){let x=rand(0,w),y=rand(0,h),shade=rng()<.5?'0,0,0':'255,255,255';ctx.fillStyle='rgba('+shade+','+rand(.015,.15)+')';ctx.fillRect(x,y,rand(1,4),rand(1,3))}if(kind==='tile'){ctx.strokeStyle='#665e544b';ctx.lineWidth=1;for(let k=0;k<=256;k+=32){ctx.beginPath();ctx.moveTo(0,k);ctx.lineTo(256,k);ctx.stroke();for(let q=0;q<=256;q+=64){let x=q+(k%64?32:0);ctx.beginPath();ctx.moveTo(x,k);ctx.lineTo(x,k+32);ctx.stroke()}}}});t.wrapS=t.wrapT=THREE.RepeatWrapping;return t}
const glass=std(0x4f777f,{metalness:.5,roughness:.23}), darkGlass=std(0x2c4950,{metalness:.5,roughness:.32}), rail=mat(0x333b36,.5,.5), cement=mat(0xb5aa96), curbMat=mat(0x99968b), stripe=mat(0xffd36e), white=mat(0xf3edda), trunkMat=mat(0x524336),leafMats=[mat(0x536f3d),mat(0x65854a),mat(0x355d3e)];
const atlasFacades=[std(0xc4b39d),std(0x9eafb3),std(0xaa917b),std(0xb4a38e)];
// Local procedural building materials: no scene photographs or external visual files.
for(let i=0;i<4;i++){const t=canvasTexture(512,512,(c,w,h)=>{const base=['#b9a78e','#8faaa9','#a38c75','#c29c6d'][i];c.fillStyle=base;c.fillRect(0,0,w,h);
for(let j=0;j<7000;j++){c.fillStyle=rng()<.5?'rgba(33,30,25,.055)':'rgba(245,239,221,.07)';c.fillRect(rand(0,w),rand(0,h),rand(1,5),rand(1,6))}
for(let row=0;row<4;row++){let y=row*128+12;c.fillStyle=i===1?'#c4d1c8':'#bdb0a0';c.fillRect(0,y+89,w,8);c.fillStyle='#8e8170';c.fillRect(0,y+98,w,4);for(let col=0;col<4;col++){let x=col*128+19;c.fillStyle=i===1?'#455c68':'#625c53';c.fillRect(x-5,y-5,100,83);let g=c.createLinearGradient(x,y,x+91,y+72);g.addColorStop(0,'#99aead');g.addColorStop(.35,'#5b737a');g.addColorStop(1,'#303f45');c.fillStyle=g;c.fillRect(x,y,90,73);c.fillStyle='#2d403d';c.fillRect(x+43,y,4,73);c.fillRect(x,y+40,90,3);c.strokeStyle='#8b9a91';c.strokeRect(x,y,90,73);if(i===2&&((row+col)%3===0)){c.fillStyle=['#b17b75','#cdb482','#758e8a'][col%3];c.fillRect(x+7,y+52,40,31);c.fillStyle='#c1af98';c.fillRect(x+57,y+60,29,13)}}}});t.anisotropy=4;atlasFacades[i].map=t;atlasFacades[i].color.set(0xffffff);atlasFacades[i].needsUpdate=true}
function signTexture(text,sub,bg='#e9b962',fg='#22251e'){return canvasTexture(640,192,(c,w,h)=>{c.fillStyle=bg;c.fillRect(0,0,w,h);c.fillStyle=fg;c.textAlign='center';c.textBaseline='middle';c.font='bold 54px system-ui';c.fillText(text,w/2,71,w-20);c.font='bold 25px system-ui';c.fillText(sub,w/2,136,w-20)})}
function sign(parent,text,sub,x,y,z,w,h,rotation=0,bg,fg){if(w>=2.5&&h>=.3&&hasModel('SignBoard')){let f=model('SignBoard',parent,x-Math.sin(rotation)*.095,y,z-Math.cos(rotation)*.095,1,rotation);f.scale.set(w/6.2,h/.82,.65);f.userData.noCollider=true}let m=new THREE.MeshBasicMaterial({map:signTexture(text,sub,bg,fg)});let s=new THREE.Mesh(new THREE.PlaneGeometry(w,h),m);s.position.set(x,y,z);s.rotation.y=rotation;parent.add(s);return s}
function billboardText(parent,text,x,y,z,scale=1){const t=signTexture(text,'MUMBAI','#243e30','#f6d295');let s=new THREE.Sprite(new THREE.SpriteMaterial({map:t,depthTest:true}));s.position.set(x,y,z);s.scale.set(4*scale,1.2*scale,1);parent.add(s);return s}
export const spots=[
 ...WATERFRONT_SPOTS,
 ...COASTAL_SPOTS,
 {id:'luxHome',x:-47,z:-11.2,label:'Sea View Residence',sub:'Bandra West · home',kind:'home',path:'lux',district:'Bandra West'},
 {id:'midHome',x:31,z:-11.2,label:'Shanti Apartments',sub:'Andheri · home',kind:'home',path:'mid',district:'Andheri'},
 {id:'poorHome',x:-45,z:11.2,label:'Ganesh Chawl',sub:'Dharavi · home',kind:'home',path:'poor',district:'Dharavi'},
 {id:'luxWork',x:46,z:11.2,label:'Kalpana Brand Works',sub:'Brand agency · BKC',kind:'work',path:'lux',district:'BKC'},
 {id:'midWork',x:64,z:-11.2,label:'Lotus Ledger Services',sub:'Accounts & payroll',kind:'work',path:'mid',district:'Lower Parel'},
 {id:'poorWork',x:22,z:11.2,label:'Rafiq General Store',sub:'Shop & deliveries',kind:'work',path:'poor',district:'Dadar'},
 {id:'chai',x:-22,z:11.2,label:'Anita Tai’s Chai',sub:'Chai · vada pav · thali',kind:'food',district:'Dadar'},
 {id:'park',x:20,z:-33,label:'Community Park',sub:'Rest and fresh air',kind:'park',district:'Andheri'},
 {id:'seafront',x:-76,z:3,label:'Sea promenade',sub:'Marine Drive-inspired',kind:'park',district:'Mumbai seafront'},
 {id:'station',x:12,z:35,label:'Dadar Local Station',sub:'Board a local · ₹15',kind:'travel',district:'Dadar',station:'Dadar'},
 {id:'andheriStation',x:10.8,z:-36,label:'Andheri Local Station',sub:'Board a local · ₹15',kind:'travel',district:'Andheri',station:'Andheri'},
 {id:'bkcMetro',x:99.5,z:35,label:'BKC Metro entrance',sub:'Metro · ₹20 game ticket',kind:'travel',district:'BKC',station:'BKC',service:'metro'},
 {id:'cityHospital',x:155,z:-12,label:'City Hospital',sub:'Check-up · family care',kind:'hospital',district:'Harbour Extension'},
 {id:'gardenDate',x:161,z:11,label:'Garden café & promenade',sub:'Meet friends · relax',kind:'date',district:'Harbour Extension'},
 {id:'nightVenue',x:180,z:12,label:'Lantern Night Lounge',sub:'Adult nightlife · mocktail bar',kind:'nightlife',district:'Harbour Extension'},
 {id:'licensedPropShop',x:-22,z:-38.8,label:'Licensed Gun Shop · Game display props',sub:'Fictional permit required · display only',kind:'civic',district:'Bandra West'},
 {id:'policeStation',x:43,z:-40.3,label:'Neighbourhood Police Station',sub:'Incident desk · resolve game fines',kind:'civic',district:'Andheri'},
 {id:'districtCourt',x:66,z:-38.3,label:'District Court',sub:'Fictional hearings · legal assistance',kind:'civic',district:'Andheri'},
 {id:'andheriMetro',x:99.5,z:-36,label:'Andheri Metro entrance',sub:'Metro · ₹20 game ticket',kind:'travel',district:'Andheri',station:'Andheri Metro',service:'metro'}
];
const buildingRects=[];
// Store fronts (see living.js) carry their own sign; the building behind them must not add a second, overlapping one.
const STOREFRONTS=[[-25,-10.4],[52,-10.4],[-66,-10.6],[14.5,11.4],[70,-10.5],[70,11.1],[-65,11.4],[-25,11.25]];
function facade(parent, x,z,w,d,h, style,label,sub,front=1){
 {const fz0=z+front*(d/2);if(label&&STOREFRONTS.some(([sx,sz])=>Math.abs(sx-x)<w/2+6&&Math.abs(sz-fz0)<3.5)){label=null;sub=null}}
 const asset=style===1?'OfficeFloor':style===2?'ChawlFloor':'ApartmentFloor';
 if(hasModel(asset)){
  const g=new THREE.Group();g.position.set(x,0,z);g.userData.building=true;parent.add(g);
  const levels=Math.max(2,Math.round(h/3.2)),height=h/levels;g.userData.facadeSpec={x,z,w,d,h,style,front,levels,height};
  for(let i=0;i<levels;i++){let f=model(i===0?'OfficeFloor':asset,g,0,i*height,0,1,front<0?Math.PI:0);f.scale.set(w/16,height/3.2,d/20);}
  const roof=model('RoofServices',g,0,h,0);if(roof)roof.scale.set(w/16,1,d/20);
  buildingRects.push({x,z,w:w+.36,d:d+.36});if(label){let fz=z+front*(d/2+.46);sign(parent,label,sub,x,2.38,fz,Math.min(w-1.15,8.5),.76,front===1?0:Math.PI,'#2d3e3b','#f1dfbd');}
  return g;
 }

 const side=mat(style===1?0xaab9ba:style===2?0xa6937f:0xd1c4b0),roof=mat(0x7f847d);
 const facade=atlasFacades[style];
 const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),[side,side,roof,roof,facade,facade]);b.position.set(x,h/2,z);b.castShadow=true;b.receiveShadow=true;parent.add(b);
 buildingRects.push({x,z,w:w+.4,d:d+.4});
 let fz=z+front*(d/2+.05);
 let base=style===1?mat(0xcdd5d3):style===2?mat(0xa2856d):mat(0xcdb89f);
 box(parent,base,x,.52,fz,w,1.04,.23);
 for(let y=3.5;y<h-.8;y+=3.15){box(parent,base,x,y,fz+front*.15,w,.15,.40,false);if(style!==3){for(let u=-w/2+1.8;u<w/2-.8;u+=3.9){box(parent,base,x+u,y-.18,fz+front*.40,2.8,.12,.70,false);box(parent,rail,x+u,y+.22,fz+front*.67,2.7,.045,.08,false);}}}
 for(let u=-w/2+1.3;u<w/2;u+=4.8)box(parent,base,x+u,h/2,fz+front*.14,.20,h,.35,false);
 if(label){box(parent,mat(0x283e33),x,2.2,fz+front*.26,Math.min(w-1,9),1.06,.28);sign(parent,label,sub,x,2.2,fz+front*.415,Math.min(w-1.15,8.7),.92,front===1?0:Math.PI,style===1?'#c9ded6':'#efd5a1','#22372a');box(parent,darkGlass,x,0.95,fz+front*.17,1.7,1.9,.1,false);}
 if(style===3){box(parent,mat(0x6d4938),x,2.7,fz+front*.85,w,.16,1.7);for(let k=-w/2+.5;k<w/2;k+=1.4)box(parent,mat(0xffd88a),x+k,2.71,fz+front*.85,.65,.19,1.7,false)}
 if(style!==1){cyl(parent,mat(0x40524a),x+w/3,h+.6,z,1.05,1.2);box(parent,base,x-w/3,h+.45,z,2,0.9,2)}
 return b;
}
function lamppost(parent,x,z){if(model('StreetLamp',parent,x,0,z))return;cyl(parent,rail,x,2.8,z,.075,5.6);box(parent,rail,x,5.56,z+.54,.12,.12,1.2);box(parent,std(0xffebbc,{emissive:0xffdf86,emissiveIntensity:.35}),x,5.43,z+1.08,.45,.12,.7,false)}
function tree(parent,x,z,size=1){if(model('RainTree',parent,x,0,z,size,rng()*Math.PI*2))return;cyl(parent,trunkMat,x,1.2*size,z,.15*size,2.4*size);for(let i=0;i<9;i++){ball(parent,pick(leafMats),x+rand(-.85,.85)*size,2.65*size+rand(-.15,.9)*size,z+rand(-.85,.85)*size,rand(.52,.91)*size,rand(.53,.94)*size,rand(.53,.91)*size)}}
function bench(parent,x,z,rot=0){let a=model('Bench',parent,x,.24,z,1,rot);if(a)return a;let g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=rot;parent.add(g);const wood=mat(0x77654a);box(g,wood,0,.53,0,2,.13,.58);box(g,wood,0,.95,-.25,2,.44,.12);for(let i of [-.7,.7])box(g,rail,i,.25,0,.13,.5,.5)}
function stall(parent,x,z){let a=model('VendorCart',parent,x,.24,z,1,Math.PI);if(a){sign(a,'ANITA TAI','CHAI • VADA PAV',0,2.17,.8,2.57,.42,0,'#633e31','#f1d7a4');return a}let g=new THREE.Group();g.position.set(x,0,z);parent.add(g);box(g,mat(0x524033),0,.65,0,2.7,1.3,1.1);box(g,mat(0xa77b45),0,1.39,0,3,.12,1.4);for(let a of [-1.25,1.25])for(let b of [-.5,.5])cyl(g,rail,a,2,b,.04,1.4);box(g,mat(0x8c5040),0,2.65,0,3.2,.13,1.7);sign(g,'ANITA TAI','CHAI • VADA PAV',0,2.34,-.84,2.8,.49,Math.PI,'#ead195','#35291d');for(let i=0;i<6;i++)cyl(g,mat(0xaebbb9,.28,.64),-1+i*.4,1.55,.1,.11,.26);return g}
function car(parent,type=0,color=0x242c28){let a=vehicleModel(typeof type==='string'?type:type===0?'Taxi':type===2?'SUV':'Sedan',parent,color);if(a)return a;let g=new THREE.Group();parent.add(g);let paint=mat(color,.38,.4),tire=mat(0x161917),hub=mat(0x8b9892,.4,.7),yellow=mat(0xf5bf36,.45,.3),windows=std(0x283f48,{roughness:.2,metalness:.5});let isTaxi=type===0;
 mesh(g,rounded,paint,0,.53,0,1.70,.72,3.6);mesh(g,rounded,isTaxi?yellow:paint,0,1.14,-.2,1.52,.72,1.88);mesh(g,rounded,windows,0,1.22,.73,1.34,.42,.055);mesh(g,rounded,windows,0,1.22,-1.13,1.33,.42,.055);for(let x of [-.768,.768]){mesh(g,rounded,windows,x,1.20,-.22,.04,.4,1.55);box(g,isTaxi?yellow:paint,x,1.22,-.22,.05,.43,.06,false);box(g,rail,x,.68,.48,.05,.06,.20,false)}if(isTaxi){box(g,yellow,0,1.58,-.2,.57,.13,.3);sign(g,'TAXI','',0,1.59,-.35,.57,.13,Math.PI,'#ffda58','#151c16')}
 for(let x of [-.83,.83])for(let z of [-1.17,1.17]){let wheel=cyl(g,tire,x,.33,z,.33,.22);wheel.rotation.z=Math.PI/2;let h=cyl(g,hub,x+(x>0?.13:-.13),.33,z,.14,.02,false);h.rotation.z=Math.PI/2}
 for(let x of [-.55,.55]){box(g,white,x,.61,1.82,.32,.20,.035,false);box(g,mat(0xb13426),x,.63,-1.82,.25,.17,.035,false)}box(g,rail,0,.27,1.83,1.55,.13,.08,false);box(g,rail,0,.27,-1.83,1.55,.13,.08,false);return g}
function human(parent,opts={}){
 const realistic=blenderHuman(parent,opts,rand(0,6),opts.height||rand(.94,1.09));if(realistic){wearNaaw(realistic,opts.naaw||NAAW_SLUGS[(naawPick++)%NAAW_SLUGS.length]);return realistic}
 const g=new THREE.Group();parent.add(g);
 const skin=mat(opts.skin||0xb47751),hair=mat(opts.hair||0x20221e),shirt=mat(opts.shirt||0x47636b),pants=mat(opts.pants||0x3d4748),shoe=mat(opts.shoe??[0x1e2843,0xa83a33,0x955b3c,0x4b3470,0x314052,0xd9cdb6][Math.floor(rng()*6)]),whiteEye=mat(0xe7dfcf),iris=mat(0x302d28);
 const lean=opts.build||1;
 // Proportional human figure, head, tapered torso, jointed limbs, articulated gait.
 let hip=new THREE.Group();hip.position.y=.92;g.add(hip);
 ball(hip,pants,0,0,0,.21*lean,.14,.12);
 let torsoShape=new THREE.LatheGeometry([new THREE.Vector2(.11,0),new THREE.Vector2(.169,.055),new THREE.Vector2(.176,.16),new THREE.Vector2(.187,.29),new THREE.Vector2(.221,.42),new THREE.Vector2(.22,.50),new THREE.Vector2(.176,.54),new THREE.Vector2(.082,.57),new THREE.Vector2(.069,.58)],24);let torso=new THREE.Mesh(torsoShape,shirt);torso.scale.set(lean,1,.73);torso.position.set(0,.015,0);torso.castShadow=true;hip.add(torso);
 cyl(hip,skin,0,.62,0,.071,.13);let head=new THREE.Group();head.position.set(0,.785,0);hip.add(head);
 ball(head,skin,0,0,0,.118,.155,.116);ball(head,skin,0,-.068,.032,.093,.08,.10);
 let haircap=mesh(head,new THREE.SphereGeometry(1,14,8,0,Math.PI*2,0,Math.PI*.58),hair,0,.045,-.007,.123,.12,.122);haircap.rotation.y=.4;
 if(opts.hairLong){ball(head,hair,0,-.02,-.075,.13,.18,.069);ball(head,hair,0,-.17,-.086,.10,.17,.062);}
 for(let x of [-.105,.105])ball(head,skin,x,-.01,0,.031,.051,.029);
 const eyes=[];for(let x of [-.045,.045]){eyes.push(ball(head,whiteEye,x,.01,.103,.025,.013,.013,false));eyes.push(ball(head,iris,x,.01,.115,.011,.012,.006,false));box(head,hair,x,.036,.108,.043,.008,.006,false)}
 ball(head,skin,0,-.021,.12,.023,.033,.032,false);
 const mouth=ball(head,mat(0x794838),0,-.067,.105,.041,.009,.011,false);
 if(opts.beard)ball(head,hair,0,-.09,.025,.083,.047,.08,false);
 const legs=[],arms=[];
 for(let side of [-1,1]){
  const thigh=new THREE.Group();thigh.position.set(side*.112*lean,-.015,0);hip.add(thigh);
  let upper=mesh(thigh,capsuleGeo,pants,0,-.21,0,.165,.205,.17); // capsule unit has total height 2
  let knee=new THREE.Group();knee.position.y=-.41;thigh.add(knee);
  mesh(knee,capsuleGeo,pants,0,-.175,0,.132,.18,.14);
  ball(knee,shoe,0,-.377,.07,.084,.07,.145);legs.push({thigh,knee});
  const shoulder=new THREE.Group();shoulder.position.set(side*.214*lean,.48,0);hip.add(shoulder);shoulder.rotation.z=side*.045;
  mesh(shoulder,capsuleGeo,shirt,0,-.09,0,.115,.105,.12);
  mesh(shoulder,capsuleGeo,skin,0,-.22,0,.09,.10,.094);
  let elbow=new THREE.Group();elbow.position.y=-.28;shoulder.add(elbow);
  mesh(elbow,capsuleGeo,skin,0,-.105,0,.088,.115,.091);
  ball(elbow,skin,0,-.235,0,.053,.076,.038);arms.push({shoulder,elbow});
 }
 if(opts.bag){mesh(hip,rounded,mat(0x35392b),0,.32,-.16,.26,.38,.17);for(let s of [-1,1])mesh(hip,rounded,rail,s*.12,.32,.12,.035,.42,.024,false)}
 let h=opts.height||rand(.94,1.09);g.scale.setScalar(h);
 return {g,hip,head,legs,arms,shirtMat:shirt,pantsMat:pants,shoeMat:shoe,eyes,mouth,phase:rand(0,6),walk:0,opts};
}
export function walkHuman(person,speed,dt,talking=false){
 person.motionSpeed=speed;person.motionTalking=talking;
 // Natural gait: stride grows with speed, knee flexes in swing and stays almost straight at heel strike,
 // counter-swinging arms with relaxed elbows, double vertical bob, forward lean when running,
 // breathing and weight shift when idle, and a real handshake when greeting.
 const target=speed<=2.1?Math.max(0,speed/2.1):Math.min(1.35,1+(speed-2.1)/3.9*.35);person.walk+=(target-person.walk)*(1-Math.exp(-dt*8));const w=Math.min(1,person.walk),run=Math.max(0,person.walk-1)/.35;
 {const stride=2*(.30+.07*run)*Math.max(.25,w)/(.61-.17*run)*(person.g.scale.y||1);person.phase+=dt*(speed>.05?Math.min(15,Math.max(1.0,Math.PI*2*speed/stride)):0)}person.idle=(person.idle||0)+dt;const ph=person.phase;
 for(let i=0;i<2;i++){const s=i?1:-1,f=ph+(i?Math.PI:0),sw=Math.sin(f);
  person.legs[i].thigh.rotation.z=0;person.legs[i].thigh.rotation.x=sw*(.48+.22*run)*w-.04*run;
  person.legs[i].knee.rotation.x=w*(.08+(.62+.5*run)*Math.max(0,Math.sin(f-1.2)))+(1-w)*.03;
  person.arms[i].shoulder.rotation.x=-sw*(.42+.25*run)*w+(1-w)*Math.sin(person.idle*1.3+i)*.02;
  person.arms[i].elbow.rotation.x=-(.18+.55*run+Math.max(0,-sw)*.25*w);
  person.arms[i].shoulder.rotation.z=s*(.06+.03*run)+(1-w)*s*.02}
 person.hip.position.y=.92-(person.real?.070*w:.0)+Math.abs(Math.cos(ph))*w*.02-.015*run+(1-w)*Math.sin(person.idle*1.6)*.003;
 person.hip.rotation.y=Math.sin(ph)*.09*w;person.hip.rotation.x=.05*run+.02*w;person.hip.position.x=Math.sin(ph)*w*.014+(1-w)*Math.sin(person.idle*.4)*.012;
 person.hip.rotation.z=Math.sin(ph)*.034*w+(1-w)*Math.sin(person.idle*.4)*.012;
 const talkingPose=person.talk&&!person.talk.finished?speechPose(person):{jaw:0,round:0,smile:0,beat:0};
 const speak=!!(person.talk&&!person.talk.finished),listen=talking&&!speak;
 // Head motion is independent of the walking phase, which intentionally stops at rest.
 const idle=person.idle,beat=talkingPose.beat,seed=person.seed||person.phase||1;
 person.head.rotation.z=speak?Math.sin(idle*1.3+seed)*.025:listen?Math.sin(idle*.9+seed)*.018:Math.sin(idle*.23)*.02;
 person.head.rotation.x=speak?-.045*beat:listen?.095*Math.sin(idle*2.4)*Math.pow(Math.max(0,Math.sin(idle*.71+seed)),5):- .03*run;
 person.head.rotation.y=talking?.028*Math.sin(idle*1.1+seed):(w<.1?Math.sin(idle*.31+person.phase*.01)*.35*Math.max(0,Math.sin(idle*.11)):0);
 if(talking&&w<.1){const emphasis=speak?Math.max(0,Math.sin(idle*1.6+seed))*.55+.20*beat:0;const hand=person.arms[(Math.floor(seed)%2)];hand.shoulder.rotation.x=-.11-.46*emphasis;hand.elbow.rotation.x=-.25-.92*emphasis;person.hip.rotation.y+=.028*Math.sin(idle*.72+seed);person.hip.rotation.z+=.012*Math.sin(idle*.9+seed);}
 if(person.face){const blinkCycle=4.2+(seed%1)*2,blinkTime=(idle+seed)%blinkCycle,blink=blinkTime<.19?Math.sin(Math.PI*blinkTime/.19):0;
  const alpha=1-Math.exp(-dt*22),face=person.face;
  face.jaw+=(talkingPose.jaw-face.jaw)*alpha;face.round+=(talkingPose.round-face.round)*alpha;face.smile+=((talkingPose.smile+(listen?.12:0))-face.smile)*alpha;face.blink=blink;
 }
 if(person.mouth)person.mouth.scale.y=person.blender?1+talkingPose.jaw*1.7:.009+talkingPose.jaw*.016;
 for(let e of person.eyes||[]){e.visible=!(person.idle%4.3<.12)}
 // Each stance foot travels backward at a uniform rate while its opposite foot swings
 // forward on a smooth arc. The real rig solves both ankles instead of rotating rigid shoes.
 if(person.real){
  const duty=.61-.17*run,reach=(.30+.07*run)*w;
  const feet=[0,1].map(i=>{
   const cycle=((ph/(2*Math.PI)+i*.5)%1+1)%1;
   if(cycle<duty){let a=cycle/duty;return {x:i?-.045:.045,y:0,z:reach*(1-2*a),pitch:0}}
   const a=(cycle-duty)/(1-duty),smooth=a*a*(3-2*a);
   return {x:i?-.045:.045,y:Math.sin(Math.PI*a)*(.11+.09*run)*w,z:reach*(2*smooth-1),pitch:Math.sin(2*Math.PI*a)*.15*w}
  });
  person.gait={feet,signature:person.legs.map(l=>[l.thigh.rotation.x,l.knee.rotation.x])};
 }
 if(talking||speak){const side=Math.sin(idle*.8+seed)>0?1:0,r=person.arms[side],sgn=side?1:-1;
   if(speak){r.shoulder.rotation.x=-.08-.30*beat;r.elbow.rotation.x=-.26-.46*beat;r.shoulder.rotation.z=sgn*(.08+.11*beat)}
   else {r.shoulder.rotation.x=-.025;r.elbow.rotation.x=-.17;r.shoulder.rotation.z=sgn*.07}
 }
 if(person.shake>0){person.shake-=dt;const r=person.arms[1],t=person.shake;r.shoulder.rotation.x=-.95+Math.sin(t*22)*.09;r.elbow.rotation.x=-.45;r.shoulder.rotation.z=.05;}
}
const names=[
 ['Anita Tai','Tea stall owner',-22,10.2,0xc7a45c,0x5c5d50,0xa86b49,true],
 ['Rafiq','General store owner',22,10.1,0xe1d6be,0x515c53,0x966543,false],
 ['Meera','Office manager',46,10.1,0xa6b7c4,0x3c4d5c,0xb47a56,true],
 ['Vikram','Commuter',-5,-10.1,0x69887c,0x364143,0xb07a56,false],
 ['Kabir','Neighbour',-43,10,0x8c6552,0x393f45,0xb07855,false],
 ['Neha','Designer',32,-10,0xccc1a7,0x53636d,0xbd875e,true],
 ['Sameer','Flatmate',-39,10,0x879456,0x36484b,0x9b6645,false],
 ['Pooja','Career mentor',-46,-10,0xb97e7d,0x656254,0xbb825b,true],
 ['Aarav','Neighbour',-52,-10,0x617791,0x32383f,0xa76f4e,false],
 ['Sana','Student',16,-10,0xacca9a,0x68706a,0xa76d50,true],
 ['Deepak','Taxi driver',-65,10,0xbaa780,0x444842,0x8a583b,false],
 ['Reena','Resident',56,-10,0x998caf,0x626156,0x9b6e51,true],
 ['Ishaan','Shopper',-10,12,0x729798,0x555c4f,0xb58159,false],
 ['Arjun','Office worker',65,-10,0xc1bdad,0x405260,0xbe8e60,false],
 ['Farah','Student',9,15,0xb78b5d,0x4a5962,0xc28e65,true]
];
export function createWorld(scene){
 const city=new THREE.Group();scene.add(city);const groundTex=roughTexture('#9e9789','dirt');groundTex.repeat.set(40,32);
 let ground=new THREE.Mesh(new THREE.PlaneGeometry(224,190),std(0xb8b2a2,{map:groundTex}));ground.rotation.x=-Math.PI/2;ground.position.x=8;ground.receiveShadow=true;city.add(ground);
 const roadTex=asphaltTexture();roadTex.repeat.set(34,3);
 const roadMat=std(0xcecece,{map:roadTex,bumpMap:roadTex,bumpScale:.035,roughness:.79});const vertical=roadTex.clone();vertical.repeat.set(3,27);const verticalMat=roadMat.clone();verticalMat.map=vertical;verticalMat.bumpMap=vertical;box(city,roadMat,0,.015,0,204,.04,14.8,false);box(city,verticalMat,0,.02,0,14.8,.05,164,false);
 // Ring road round the whole neighbourhood, so every street leads somewhere and cars loop instead of vanishing.
 {const ringMat=std(0xcecece,{map:roadTex,bumpMap:roadTex,bumpScale:.035,roughness:.79}),kerb=mat(0x9a958b),stripe=std(0xe2c45a,{roughness:.6}),white2=std(0xdedbd2,{roughness:.6});
  for(const x of [-96,96]){box(city,verticalMat,x,.018,0,12,.045,164,false);for(const e of [-6.25,6.25]){if(e*x<0){box(city,kerb,x+e,.07,-44.7,.5,.14,74.6,false);box(city,kerb,x+e,.07,44.7,.5,.14,74.6,false)}else box(city,kerb,x+e,.07,0,.5,.14,164,false)}for(let z=-70;z<70;z+=6)if(Math.abs(z)>9)box(city,stripe,x,.043,z,.16,.012,3,false)}
  for(const z of [-76,76]){box(city,ringMat,0,.017,z,204,.045,12,false);for(const e of [-6.25,6.25]){if(e*z<0){box(city,kerb,-55.45,.07,z+e,96.1,.14,.5,false);box(city,kerb,55.45,.07,z+e,96.1,.14,.5,false)}else box(city,kerb,0,.07,z+e,204,.14,.5,false)}for(let x=-90;x<90;x+=6)if(Math.abs(x)>9)box(city,stripe,x,.043,z,3,.012,.16,false)}
  // Low concrete crash barrier along the outer edge (the west side has the sea wall).
  {const jb=mat(0xb9b4a8),st=mat(0x2f3436);for(const zz of [-47,47]){box(city,jb,103.3,.42,zz,.55,.84,72,false);box(city,st,103.3,.88,zz,.2,.08,72,false);}for(const z of [-83.3,83.3]){box(city,jb,0,.42,z,208,.84,.55,false);box(city,st,0,.88,z,208,.08,.2,false)}for(let i=-100;i<=100;i+=20){box(city,st,i,.98,-83.3,.12,.25,.12,false);box(city,st,i,.98,83.3,.12,.25,.12,false)}}
  for(const [x,z] of [[-96,0],[96,0],[0,-76],[0,76]])for(let k=-2;k<=2;k++){const along=x?[x+(x>0?-7.8:7.8),z+k*1.6]:[x+k*1.6,z+(z>0?-7.8:7.8)];box(city,white2,along[0],.044,along[1],x?.5:1,.012,x?1:.5,false)}}
 const tile=roughTexture('#b4aea2','tile');tile.repeat.set(32,2);let tileMat=std(0xc1b8a8,{map:tile,bumpMap:tile,bumpScale:.018,roughness:.87});
 for(let z of [-9.0,9.0])for(const side of [-1,1]){const c=side*46.5;box(city,tileMat,c,.125,z,77,.23,3.7,false);box(city,curbMat,c,.23,z>0?7.2:-7.2,77,.22,.24,false)}
 for(let x of [-9,9])for(const side of [-1,1]){const c=side*36.5;box(city,tileMat,x,.125,c,3.7,.23,57,false);box(city,curbMat,x>0?7.2:-7.2,.23,c,.24,.22,57,false)}
 for(let x=-78;x<82;x+=8)if(Math.abs(x)>10)box(city,stripe,x,.05,0,3.5,.015,.13,false);
 for(let z=-57;z<60;z+=8)if(Math.abs(z)>10)box(city,stripe,0,.05,z,.13,.015,3.5,false);
 for(let x of [-8.5,8.5])for(let z=-5.9;z<=6.2;z+=1.3)box(city,white,x,.06,z,2.6,.015,.65,false);
 for(let z of [-8.5,8.5])for(let x=-5.9;x<=6.2;x+=1.3)box(city,white,x,.06,z,.65,.015,2.6,false);
 // Four connected street blocks, with approachable ground-level destinations.
 facade(city,-47,-24,17,24,26,1,'SEA VIEW','RESIDENCE',1);
 facade(city,-67,-24,15,24,16,0,'WESTSIDE','RESIDENCE',1);
 facade(city,-25,-24,17,24,14,0,'BANDRA MARKET','BAKERY & GROCERIES',1);
 facade(city,31,-22,18,20,17,0,'SHANTI','APARTMENTS',1);
 facade(city,52,-24,16,24,25,1,'LOTUS','OFFICE ANNEX',1);
 facade(city,69,-24,13,24,21,1,'LOTUS OFFICE','ACCOUNTS',1);
 facade(city,-45,23,20,20,9.5,2,'GANESH CHAWL','COMMUNITY HOUSING',-1);
 facade(city,-66,23,16,22,12,2,'SHREE SADAN','LOCAL HOMES',-1);
 facade(city,-25,22,14,19,13,3,'DADAR BAZAAR','FRESH PRODUCE',-1);
 facade(city,23,23,14,22,8,3,'RAFIQ STORE','GENERAL & PROVISIONS',-1);
 facade(city,46,26,20,28,27,1,'BKC STUDIO','CREATIVE OFFICE',-1);
 facade(city,70,25,17,26,16,0,'MUMBAI PLAZA','LOCAL SHOPS',-1);
 // Back streets, park and distant skyline.
 facade(city,-46,-50,19,18,18,0,null,null,1);facade(city,-22,-50,18,19,10,2,'LICENSED PROP SHOP','FICTIONAL DISPLAY COLLECTION',1);
 facade(city,43,-51,16,18,26,1,'POLICE STATION','INCIDENT REPORTS',1);facade(city,66,-50,15,20,31,1,'DISTRICT COURT','PUBLIC HEARING ROOM',1);
 facade(city,-47,49,20,17,10,2,null,null,-1);facade(city,-23,49,15,18,13,2,null,null,-1);
 facade(city,46,51,21,18,21,1,null,null,-1);facade(city,68,51,16,18,16,0,null,null,-1);
 // Neighborhood park in the north/east corner.
 box(city,mat(0x657650),18,.16,-39,11,.3,24,false);
 for(let z of [-29,-35,-43,-49]){tree(city,14,z,1.05);tree(city,23,z,.85)}
 bench(city,19,-31,Math.PI/2);bench(city,19,-45,-Math.PI/2);
 // Railway entrance and train platform model.
 const stationM=mat(0xbcaa88);box(city,stationM,12,.09,36,6,.18,9);for(let z of [32,40])for(let x of [9.4,14.6])cyl(city,rail,x,2.0,z,.09,3.2);
 box(city,mat(0x835c46),12,3.7,36,7,.19,10);
 sign(city,'MUMBAI LOCAL','SUBURBAN RAILWAY',12,3.3,31.0,5.8,1,Math.PI,'#f0d5a0','#2d3327');
 // Seafront hint and low wall.
 const sea=makeSea();city.add(sea);
 for(const [a,b] of [[-88,-49],[-43,88]]){box(city,cement,-104,.42,(a+b)/2,.7,.84,b-a,false);box(city,rail,-104,1.35,(a+b)/2,.1,.1,b-a,false)}for(let z=-84;z<88;z+=6){if(z>-49&&z<-43)continue;box(city,rail,-104,1.02,z,.12,.7,.12,false)}
 for(let x=-75;x<=76;x+=13)if(Math.abs(x)>8){lamppost(city,x,-7.7);lamppost(city,x,7.7);if(x%2===0)tree(city,x,-10.25,.75);else tree(city,x,10.35,.8)}
 for(let z of [-51,-38,-25,23,35,49]){lamppost(city,-7.8,z);lamppost(city,7.8,z)}
 stall(city,-22,12.55);
 for(let x of [-70,-15,38,72])bench(city,x,10.4,Math.PI);
 const parked=[];for(let x of [-64,-31,16,56]){let g=car(city,1,pick([0xafb2ad,0x5a7e85,0x7b6d50,0x6c3940]));g.position.set(x,.045,5.4);g.rotation.y=Math.PI/2;parked.push({g,len:4,heading:Math.PI/2})}
 // Atmospheric, dense skyline, beyond the playable area.
 for(let i=0;i<24;i++){let side=i%3;if(side===1)continue;let  x=side===0?rand(-77,85):side===1?rand(112,128):rand(-74,88),z=side===0?rand(-116,-100):side===1?rand(-80,80):rand(98,120),w=rand(8,17),d=rand(5,13),h=rand(17,51);let b=model(i%3===1?'OfficeFloor':'ApartmentFloor',city,x,0,z);if(b){b.scale.set(w/16,h/3.2,d/20);b.userData.noCollider=true;b.traverse(o=>{if(o.isMesh)o.castShadow=false})}else{box(city,atlasFacades[i%3],x,h/2,z,w,h,d,false);box(city,roofColor(),x,h+.4,z,w*.9,.8,d*.9,false)}}

 // Walkable eastern neighbourhood: a separate hospital, riverside gardens, nightlife and mixed housing.
 box(city,std(0xb8b2a2,{map:groundTex}),150,-.075,0,98,.14,165,false);
 box(city,roadMat,151,.015,0,100,.04,14.8,false);
 const eastRoad=verticalMat;box(city,eastRoad,186,.02,0,12,.05,138,false);box(city,eastRoad,110,.017,23,10,.045,58,false);
 for(const z of [-9,9])for(const [lo,hi] of [[102,104],[116,179],[193,196]]){const c=(lo+hi)/2;box(city,tileMat,c,.125,z,hi-lo,.23,3.7,false);box(city,curbMat,c,.23,z>0?7.2:-7.2,hi-lo,.22,.24,false)}
 for(let x=110;x<180;x+=8)box(city,stripe,x,.05,0,3.5,.015,.13,false);
 for(const z of [-46,46]){box(city,roadMat,150,.017,z,90,.045,12,false);for(let x=112;x<184;x+=8)box(city,stripe,x,.045,z,3,.012,.16,false)}
 facade(city,124,-25,18,23,16,2,'SADAN COLONY','COMMUNITY HOUSING',1);
 facade(city,155,-26,24,25,19,1,'CITY HOSPITAL','CHECK-UP • FAMILY CARE',1);
 facade(city,178,-26,11,21,32,1,'HARBOUR HEIGHTS','PREMIUM RESIDENCES',1);
 facade(city,123,26,18,24,12,2,'MILAN NAGAR','HOMES • RENTALS',-1);
 facade(city,153,26,23,23,12,0,'GARDEN CAFE','FOOD • FRIENDS',-1);
 facade(city,179,24,12,20,15,3,'LANTERN LOUNGE','AFTER DARK',-1);
 facade(city,124,-60,20,16,20,0,null,null,1);facade(city,154,-60,23,16,34,1,null,null,1);
 facade(city,124,60,18,16,10,2,null,null,-1);facade(city,154,60,22,16,24,1,null,null,-1);
 box(city,mat(0x6b8154),169,.16,34,10,.3,12,false);
 for(let i=0;i<4;i++){tree(city,166+(i%2)*5,30+Math.floor(i/2)*7,.9);bench(city,165+i*2.3,38,Math.PI)}
 for(let x=112;x<183;x+=14){lamppost(city,x,-7.7);lamppost(city,x,7.7)}
 for(const [x,z,rot] of [[132,10.4,Math.PI],[166,10.2,Math.PI]])bench(city,x,z,rot);
 const outer=mat(0x979b98);box(city,outer,196.4,.45,0,.7,.9,166,false);for(const z of [-83.3,83.3])box(city,outer,150,.45,z,97,.9,.6,false);
 const waterfront=addWaterfront(city,scene);
 addCoastalLeisure(city,buildingRects);
 // Interactive marker signs.
 for(let spot of spots){let ring=new THREE.Mesh(new THREE.RingGeometry(.51,.68,32),new THREE.MeshBasicMaterial({color:spot.kind==='home'?0xffbd74:spot.kind==='work'?0x8ee7a6:0xf1e9ab,side:THREE.DoubleSide,transparent:true,opacity:.9}));ring.rotation.x=-Math.PI/2;ring.position.set(spot.x,.275,spot.z);city.add(ring)}
 const traffic=[];for(let i=0;i<7;i++){const c=car(city,i%3===2?1:0,i%3===2?pick([0x9cafa9,0x8d4941,0x36616d]):0x272e29);traffic.push({g:c,axis:i===6?'z':'x',dir:i%2===0?1:-1,u:-75+i*23,speed:3.4+i*.38,lane:i%2===0?-3.25:3.25})}
 const npcList=names.map((n,i)=>{const [name,role,x,z,shirt,pants,skin,long]=n;const p=human(city,{shirt,pants,skin,hairLong:long,beard:i===1||i===10,bag:i%4===3,build:rand(.86,1.15),height:rand(.94,1.06)});p.g.position.set(x,.24,z);p.g.rotation.y=i%2?Math.PI/2:-Math.PI/2;return Object.assign(p,{id:'npc'+i,name,role,baseX:x,baseZ:z,route:(i<3||[4,5,7,8].includes(i))?0:rand(3,10),pace:rand(.56,1.14),direction:i%2?1:-1,wait:rand(0,4),say:'',sayUntil:0,talkPartner:null,talking:false,seed:i})});
 const player=human(scene,{shirt:0x496e65,pants:0x313d46,skin:0xb67e57,person:'M2',bag:true,height:1.04,build:1.00});player.g.position.y=.24;
 return {city,traffic,parked,sea,npcs:npcList,player,buildingRects,waterfront};
}
let rm;function roofColor(){return rm||(rm=mat(0x858f8c))}
export function canWalk(rects,x,z){if(x>195.5||Math.abs(z)>82.5)return false;if(x<-102.5&&(x<BEACH_BOUNDS.west||z<BEACH_BOUNDS.north||z>BEACH_BOUNDS.south))return false;for(let r of rects)if(Math.abs(x-r.x)<r.w/2+.4&&Math.abs(z-r.z)<r.d/2+.4)return false;return true;}
export { mat, std, mesh, box, ball, cyl, sign, human, car, rounded, geoBox, rail, white, glass, darkGlass, cement, leafMats, canvasTexture, roughTexture };

// A sidewalk stops at a crossing; characters stay level on zebra markings.
export function sidewalkAt(x,z){
 const h=Math.abs(Math.abs(z)-9)<1.86, v=Math.abs(Math.abs(x)-9)<1.86;
 return h&&((Math.abs(x)>8&&Math.abs(x)<85)||(x>=102&&x<=104)||(x>=116&&x<=179)||(x>=193&&x<=196))||v&&Math.abs(z)>8&&Math.abs(z)<65;
}

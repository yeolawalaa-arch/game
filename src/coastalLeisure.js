import * as THREE from 'three';
// Compact fictional game locations, not an accurate city model or a real hotel.
export const BEACH_BOUNDS={west:-132,east:-102.5,north:-64.5,south:-30.5};
export const BEACH_GATE={north:-49,south:-43};
export const COASTAL_SPOTS=[
 {id:'juhuBeach',x:-126,z:-46,label:'Juhu-inspired Beach',sub:'Sand · promenade · Arabian Sea',kind:'park',district:'Juhu Coast (game)'},
 {id:'heritageHotel',x:-78,z:-41.9,label:'Sagar Palace · Five-star heritage hotel',sub:'Luxury lobby · guest suite · gym · game-only ₹2,500/night',kind:'hotel',district:'Juhu Coast (game)'}
];
export const HOTEL_RATE=2500;
export const HOTEL_LOBBY='heritage-hotel-lobby',HOTEL_SUITE='heritage-hotel-suite';
export function hotelStayActive(s){const h=s?.hotelStay;return !!(h&&Number.isFinite(h.until)&&((s.day||1)*1440+(s.time||0))<h.until)}
export function hotelCheckIn(s){return {day:s.day,until:(s.day+1)*1440+11*60,rate:HOTEL_RATE,rested:false,slept:false,gymDay:-1}}
const geo=new THREE.BoxGeometry(1,1,1),cyl=new THREE.CylinderGeometry(1,1,1,10),cone=new THREE.ConeGeometry(1,1,10);
const mat=(color,opts={})=>new THREE.MeshStandardMaterial({color,roughness:.85,...opts});
function mesh(g,geom,m,x,y,z,w,h,d,shadow=false){const o=new THREE.Mesh(geom,m);o.position.set(x,y,z);o.scale.set(w,h,d);o.castShadow=shadow;o.receiveShadow=true;g.add(o);return o}
const box=(g,m,x,y,z,w,h,d,shadow=false)=>mesh(g,geo,m,x,y,z,w,h,d,shadow);
function texture(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=2;return t}
function board(g,x,y,z,w,h,title,sub,rot=0){const t=texture(640,180,(c,W,H)=>{c.fillStyle='#153c43';c.fillRect(0,0,W,H);c.strokeStyle='#d3b47d';c.lineWidth=4;c.strokeRect(6,6,W-12,H-12);c.textAlign='center';c.fillStyle='#fff2d7';c.font='bold 51px system-ui';c.fillText(title,W/2,68,W-26);c.font='bold 25px system-ui';c.fillText(sub,W/2,133,W-26)});const o=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:t,side:THREE.DoubleSide}));o.position.set(x,y,z);o.rotation.y=rot;g.add(o)}
export function addCoastalLeisure(city,rects){
 const g=new THREE.Group();g.name='Juhu coast & Sagar Palace';city.add(g);
 const sandT=texture(256,256,(c,W,H)=>{c.fillStyle='#d6bd89';c.fillRect(0,0,W,H);let n=57; for(let i=0;i<6500;i++){n=(n*1664525+1013904223)>>>0;const x=n%W;n=(n*1664525+1013904223)>>>0;const y=n%H;c.fillStyle=i%3?'#b49b7130':'#f7e7c443';c.fillRect(x,y,1+(i%3),1)}});
 sandT.wrapS=sandT.wrapT=THREE.RepeatWrapping;sandT.repeat.set(.8,.8);
 const sand=mat(0xe8d8b1,{map:sandT}), wet=mat(0xb79b6c,{roughness:.78}),paver=mat(0xcdb79b),wood=mat(0x684c37),bronze=mat(0x735338,{metalness:.24,roughness:.65}),cream=mat(0xf5deb4),leaf=mat(0x446844),dark=mat(0x24434a),red=mat(0xb14b3d),teal=mat(0x256d71),blue=mat(0x416e91);
 // The playable dry sand ends several metres before the animated waterline. The existing
 // sea shader remains the only water draw. The rest of the seawall stays intact.
 const shape=new THREE.Shape();shape.moveTo(-102.3,66);shape.lineTo(-102.3,29);shape.lineTo(-135.5,29);shape.quadraticCurveTo(-138,40,-136.3,48);shape.quadraticCurveTo(-134.8,58,-136.5,66);shape.closePath();
 const beach=new THREE.Mesh(new THREE.ShapeGeometry(shape,12),sand);beach.rotation.x=-Math.PI/2; // shape Y is -world Z
 beach.position.y=.115;beach.receiveShadow=true;g.add(beach);
 box(g,wet,-135.3,.027,-47.5,2.3,.05,36.7);
 box(g,paver,-106,.075,-47.5,7.0,.15,36.6);
 for(let z=-64;z<=-31;z+=1.8)box(g,cream,-106,.156,z,6.7,.009,.035);
 box(g,paver,-105,.073,-46,5.8,.145,5.4);
 // Marked pedestrian crossing over the existing ring road.
 for(let z=-48;z<=-44;z+=.8)box(g,cream,-96,.05,z,11.4,.011,.37);
 for(const z of [-50,-42]){box(g,dark,-103.8,.9,z,.11,1.8,.11);box(g,cream,-103.8,1.78,z,.45,.14,.45)}
 board(g,-103.8,2.8,-46,5.1,.95,'JUHU BEACH','FICTIONAL GAME COAST',Math.PI/2);
 // Sand seating, shade umbrellas, palms. Keep central walking route clear.
 for(const z of [-60,-33]){for(const x of [-116.5,-125]){
  box(g,bronze,x,1.0,z,.08,2,.08);const a=mesh(g,cone,z<-45?teal:red,x,2.03,z,1.65,.66,1.65);a.userData.noCollider=true;
  for(const dx of [-.85,.85]){box(g,wood,x+dx,.24,z+1.24,.7,.13,1.5);box(g,cream,x+dx,.35,z+1.24,.67,.12,1.42);for(const k of [-.48,.48])box(g,bronze,x+dx,.14,z+1.24+k,.055,.28,.06)}
 }}
 for(const z of [-62,-31])for(const x of [-109,-120]){
  mesh(g,cyl,wood,x,1.48,z,.14,2.96,.14);
  const crown=new THREE.Group();crown.position.set(x,3.02,z);crown.userData.noCollider=true;g.add(crown);
  for(let i=0;i<6;i++){const a=i*Math.PI/3,o=box(crown,leaf,Math.sin(a)*.9,.06,Math.cos(a)*.9,.36,.11,2.2);o.rotation.y=a;o.rotation.x=-.28}
 }
 // The staffed chaat kiosk is created by the city street-stall system.
 // Bins and guidepost near the boardwalk, outside the direct approach.
 for(const z of [-55,-39]){mesh(g,cyl,dark,-108.6,.38,z,.34,.76,.34);box(g,cream,-108.6,.78,z,.45,.07,.45)}
 board(g,-123.6,1.95,-54.2,3.4,.72,'JUHU COAST','KEEP THE BEACH CLEAN',0);
 // Original heritage-inspired five-star hotel silhouette. No real hotel logo or booking.
 const h=new THREE.Group();h.name='Sagar Palace fictional heritage hotel';h.position.set(-78,0,-53);g.add(h);
 const stone=mat(0xd7bd8b),shade=mat(0xb58f63),trim=mat(0xf5dcb1),plinth=mat(0x9d8060);
 const facadeT=texture(256,256,(c,W,H)=>{c.fillStyle='#cbb085';c.fillRect(0,0,W,H);for(let i=0;i<4;i++){let x=32+i*64;c.fillStyle='#eddbb4';c.beginPath();c.arc(x,54,24,Math.PI,0);c.lineTo(x+24,184);c.lineTo(x-24,184);c.closePath();c.fill();c.fillStyle='#405458';c.beginPath();c.arc(x,56,18,Math.PI,0);c.lineTo(x+18,174);c.lineTo(x-18,174);c.closePath();c.fill();c.strokeStyle='#a7bbba';c.lineWidth=2;c.beginPath();c.moveTo(x,48);c.lineTo(x,174);c.moveTo(x-17,111);c.lineTo(x+17,111);c.stroke();c.fillStyle='#e9d1a5';c.fillRect(x-27,185,54,8)}c.fillStyle='#a7875b';c.fillRect(0,231,W,12);c.fillStyle='#f4dfb8';c.fillRect(0,220,W,12)});
 facadeT.wrapS=facadeT.wrapT=THREE.RepeatWrapping;facadeT.repeat.set(2,4);
 const face=mat(0xffffff,{map:facadeT});
 box(h,plinth,0,.24,0,18,.48,18.3,true);box(h,stone,0,6.3,0,18,12.6,18,true);
 box(h,face,0,6.8,9.04,17.7,11.8,.07);
 for(const x of [-9,9])box(h,shade,x,6.3,0,.12,12.6,18,true);
 for(const y of [3.8,6.8,9.8,12.6])box(h,trim,0,y,9.12,18.4,.16,.36);
 for(const x of [-8.2,-4.3,4.3,8.2])box(h,trim,x,6.6,9.18,.32,12.5,.38);
 for(const x of [-6.8,6.8]){box(h,stone,x,13.25,0,4,1.4,4,true);mesh(h,cone,shade,x,14.51,0,2.3,1.5,2.3,true)}
 // Central curved dome, turret drum and finial.
 mesh(h,cyl,stone,0,13.4,0,2.85,1.75,2.85,true);
 const domeGeo=new THREE.SphereGeometry(1,20,12,0,Math.PI*2,0,Math.PI/2);
 mesh(h,domeGeo,red,0,14.3,0,3.15,3.25,3.15,true);mesh(h,cyl,bronze,0,17.5,0,.12,.8,.12,true);
 // Portico is decorative at roof height; front entrance marker sits in unobstructed street.
 box(h,trim,0,3.3,9.8,5.8,.25,2.2);
 for(const x of [-2.55,2.55])box(h,trim,x,1.73,10.60,.27,3.0,.27,true);
 board(h,0,4.05,9.43,6.8,.76,'SAGAR PALACE','FIVE-STAR HERITAGE • GAME HOTEL');
 rects.push({x:-78,z:-53,w:18.35,d:18.55});
 return g;
}

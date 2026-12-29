import * as THREE from 'three';
import {spots,mat,box,sign,canvasTexture} from './world.js';
import {BUS_STOPS} from './bus-service.js';
// Monsoon-ready shelters, readable route plates, timber benches, reflective
// bus-bay lines and tactile boarding strips. Furniture stays behind the clear
// pedestrian route (inside the sidewalk), never in the moving lane.
export function addBusStops(world){
 const city=world.city,paint=mat(0x9c3128,.45,.2),metal=mat(0x2c3938,.52,.65),trim=mat(0x9eaaa5,.38,.65),wood=mat(0x816748,.83),roof=mat(0xb2bbb6,.63,.22),yellow=mat(0xe9bd45,.65),cream=mat(0xf0e1c4,.74);
 const glass=new THREE.MeshPhysicalMaterial({color:0x789d9d,metalness:.05,roughness:.19,transparent:true,opacity:.18,depthWrite:false});
 const marking=canvasTexture(512,128,(c,w,h)=>{c.clearRect(0,0,w,h);c.fillStyle='#ead36f';c.textAlign='center';c.textBaseline='middle';c.font='bold 80px system-ui';c.fillText('BUS STOP',w/2,h/2,w-20)}),markMat=new THREE.MeshBasicMaterial({map:marking,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3});
 for(const s of BUS_STOPS){
  // Local +z points from the shelter backing toward the road.
  const g=new THREE.Group(),sgn=-s.side;g.position.set(s.cx,.235,s.side*10.18);g.rotation.y=s.side===1?Math.PI:0;city.add(g);
  // Roof posts are the only obstructions near the pavement rear.
  for(const x of [-2.38,2.38]){box(g,metal,x,1.27,-.38,.095,2.54,.095);box(g,trim,x,1.27,-.23,.07,2.54,.07);box(g,metal,x,.06,-.38,.23,.12,.23);}
  box(g,metal,0,2.49,.0,4.96,.12,1.33);box(g,roof,0,2.57,.05,5.14,.12,1.52);box(g,paint,0,2.52,.84,5.03,.22,.09);
  box(g,metal,0,.12,-.43,4.67,.10,.09);box(g,metal,0,2.23,-.43,4.67,.08,.09);
  for(const x of [-1.55,0,1.55]){box(g,glass,x,1.17,-.43,1.49,2.05,.025,false);box(g,metal,x-.775,1.18,-.43,.045,2.1,.07)}
  box(g,metal,1.55,.34,-.23,.07,.62,.32);box(g,metal,-1.55,.34,-.23,.07,.62,.32);box(g,wood,0,.54,-.20,3.4,.13,.53);box(g,wood,0,.92,-.40,3.4,.46,.09);for(let x of [-1.58,0,1.58])box(g,trim,x,.68,.04,.045,.27,.48,false);
  const fascia=sign(g,'CITY BUS  '+s.routeNo,s.name.toUpperCase()+' · '+s.direction.toUpperCase(),0,2.42,.89,4.84,.45,0,'#912e25','#fff3d9');fascia.userData.noCollider=true;
  const board=sign(g,'STOP  '+s.routeNo,'BOARD HERE • GAME FARE ₹12',-1.55,1.62,-.28,1.35,.60,0,'#f1e8d3','#352d26');board.userData.noCollider=true;
  const poster=sign(g,'मुंबई  MUMBAI',s.busRoute===0?'BANDRA ↔ ANDHERI':'BKC ↔ DADAR',1.54,1.62,-.28,1.35,.60,0,'#b94437','#fff3dc');poster.userData.noCollider=true;
  // Bus pole at the departure end, off the boarding point.
  box(g,metal,-2.61,1.25,.10,.075,2.50,.075);box(g,paint,-2.61,2.44,.10,.52,.48,.13);const flag=sign(g,s.routeNo,'BUS',-2.61,2.44,.175,.49,.46,0,'#972e24','#fff5d9');flag.userData.noCollider=true;
  // Road bay dashes between the two reflective ends. They are flat and non-colliding.
  for(let i=-4;i<=4;i+=1.5)box(city,yellow,s.cx+i,.062,s.side*6.88,1.0,.012,.11,false).userData.noCollider=true;
  for(const x of [-4.8,4.8])box(city,yellow,s.cx+x,.062,s.side*5.75,.11,.012,2.15,false).userData.noCollider=true;
  const label=new THREE.Mesh(new THREE.PlaneGeometry(4.15,1.05),markMat);label.rotation.x=-Math.PI/2;label.rotation.z=s.side<0?Math.PI/2:-Math.PI/2;label.position.set(s.cx,.066,s.side*5.35);label.userData.noCollider=true;city.add(label);
  // Tactile paving strip is flush and does not create invisible speed bumps.
  for(let i=0;i<13;i++){const x=s.cx-3+i*.5;box(city,cream,x,.245,s.side*7.72,.465,.014,.39,false).userData.noCollider=true;for(let k=-1;k<=1;k++)box(city,yellow,x+k*.135,.26,s.side*7.72,.07,.016,.26,false).userData.noCollider=true}
  spots.push({...s});
 }
 world.busStops=BUS_STOPS;return world;
}

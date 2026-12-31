import * as THREE from 'three';
import {AUTO_STOPS} from './rickshaw-service.js';
import {spots,mat,box,sign,canvasTexture} from './world.js';
// Slim permit-yellow flags and painted bays; boarding walkway stays unobstructed.
export function addAutoStands(world){
 const city=world.city,yellow=mat(0xf2c747,.55),black=mat(0x313735,.6);
 const tex=canvasTexture(400,128,(c,w,h)=>{c.clearRect(0,0,w,h);c.fillStyle='#f4d36e';c.font='bold 88px system-ui';c.textAlign='center';c.textBaseline='middle';c.fillText('AUTO',w/2,h/2)});
 const marking=new THREE.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3});
 for(const s of AUTO_STOPS){
  const x=s.cx-1.85*s.side,z=s.side*10;
  box(city,black,x,1.12,z,.075,2.24,.075);
  box(city,yellow,x,2.12,z,.79,.45,.12);
  for(const side of [-1,1])sign(city,'AUTO','₹35 GAME',x,2.12,z+side*.069,.75,.40,side===1?0:Math.PI,'#f2c747','#232722').userData.noCollider=true;
  for(let dx=-2.7;dx<=2.7;dx+=.9)box(city,yellow,s.cx+dx,.062,s.side*6.7,.61,.012,.08,false).userData.noCollider=true;
  const label=new THREE.Mesh(new THREE.PlaneGeometry(2.5,.82),marking);label.rotation.x=-Math.PI/2;label.rotation.z=s.side<0?Math.PI/2:-Math.PI/2;
  label.position.set(s.cx,.067,s.side*5.36);label.userData.noCollider=true;city.add(label);
  spots.push({...s});
 }
 world.autoStops=AUTO_STOPS;return world;
}

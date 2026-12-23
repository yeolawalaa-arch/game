import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {mergeGroup} from './batch.js';
// Mumbai-style three-wheeler auto-rickshaw (black body, yellow canopy), built from shapes. No brand marks.
const M={
 black:new THREE.MeshPhysicalMaterial({color:0x151617,roughness:.35,clearcoat:.6,clearcoatRoughness:.3}),
 yellow:new THREE.MeshPhysicalMaterial({color:0xe9b315,roughness:.45,clearcoat:.3}),
 canvas:new THREE.MeshStandardMaterial({color:0x1c1c1a,roughness:.95,side:THREE.DoubleSide}),
 seat:new THREE.MeshStandardMaterial({color:0x3a2a22,roughness:.8}),
 chrome:new THREE.MeshStandardMaterial({color:0xcfd2d4,metalness:.9,roughness:.25}),
 glass:new THREE.MeshPhysicalMaterial({color:0xb9d2dc,roughness:.05,transmission:.6,transparent:true,opacity:.35}),
 tyre:new THREE.MeshStandardMaterial({color:0x1a1a1a,roughness:.9}),
 rim:new THREE.MeshStandardMaterial({color:0x8a8d8f,metalness:.6,roughness:.4}),
 light:new THREE.MeshStandardMaterial({color:0xfff6d8,emissive:0xfff1c4,emissiveIntensity:.5}),
 tail:new THREE.MeshStandardMaterial({color:0x8a1010,emissive:0x5a0505,emissiveIntensity:.4}),
 plate:new THREE.MeshStandardMaterial({color:0xf0f0ea,roughness:.6})
};
function wheel(r=.24){const g=new THREE.Group();const t=new THREE.Mesh(new THREE.TorusGeometry(r*.78,r*.24,10,22),M.tyre);t.rotation.y=Math.PI/2;g.add(t);const h=new THREE.Mesh(new THREE.CylinderGeometry(r*.55,r*.55,.1,16),M.rim);h.rotation.z=Math.PI/2;g.add(h);g.userData.wheel=true;return g}
export function autoRickshaw(parent){
 const g=new THREE.Group();g.name='AutoRickshaw';
 const add=(geo,m,x,y,z,rx=0,ry=0,rz=0)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);o.rotation.set(rx,ry,rz);o.castShadow=true;o.receiveShadow=true;g.add(o);return o};
 // floor tub and rear body
 add(new RoundedBoxGeometry(1.32,.42,1.5,4,.12),M.black,0,.52,-.35);
 add(new RoundedBoxGeometry(1.36,.08,1.56,3,.03),M.yellow,0,.75,-.35);
 // front cowl tapering to the single front wheel
 const cowl=new THREE.Shape();cowl.moveTo(-.5,0);cowl.lineTo(.5,0);cowl.lineTo(.28,.62);cowl.lineTo(-.28,.62);cowl.closePath();
 const cg=new THREE.ExtrudeGeometry(cowl,{depth:.5,bevelEnabled:true,bevelSize:.05,bevelThickness:.05,bevelSegments:3});cg.translate(0,0,-.25);
 add(cg,M.black,0,.32,.78,0,0,0).scale.set(1,1,1);
 add(new RoundedBoxGeometry(.62,.5,.12,3,.04),M.yellow,0,1.12,.95,-.22);
 add(new THREE.BoxGeometry(.06,.62,.06),M.black,-.33,1.18,.9,-.2);add(new THREE.BoxGeometry(.06,.62,.06),M.black,.33,1.18,.9,-.2);
 add(new THREE.PlaneGeometry(.62,.5),M.glass,0,1.5,.84,-.25);
 add(new THREE.CircleGeometry(.08,16),M.light,0,.82,1.06);
 add(new THREE.BoxGeometry(.3,.12,.02),M.plate,0,.5,1.08);
 // handlebar
 add(new THREE.CylinderGeometry(.018,.018,.62,8),M.chrome,0,1.12,.62,0,0,Math.PI/2);
 // canopy: arched canvas roof with yellow skirt
 const roof=new THREE.CylinderGeometry(.74,.74,1.95,22,1,true,-Math.PI/2,Math.PI);roof.rotateZ(Math.PI/2);roof.rotateY(Math.PI/2);roof.scale(1,.42,1);
 add(roof,M.canvas,0,1.62,-.2);
 add(new RoundedBoxGeometry(1.5,.12,1.98,3,.05),M.yellow,0,1.6,-.2);
 for(const sx of [-.7,.7])for(const sz of [-1.1,.62])add(new THREE.CylinderGeometry(.022,.022,.95,8),M.chrome,sx,1.14,sz);
 // rear passenger bench and back
 add(new RoundedBoxGeometry(1.2,.16,.5,3,.05),M.seat,0,.86,-.72);add(new RoundedBoxGeometry(1.2,.5,.12,3,.05),M.seat,0,1.12,-1.0);
 add(new RoundedBoxGeometry(.42,.12,.34,3,.04),M.seat,0,.92,.32);
 for(const sx of [-.55,.55])add(new THREE.BoxGeometry(.14,.08,.02),M.tail,sx,.62,-1.11);
 add(new THREE.BoxGeometry(.32,.12,.02),M.plate,0,.56,-1.11);
 // wheels
 const fw=wheel(.22);fw.position.set(0,.22,1.02);g.add(fw);
 for(const sx of [-.6,.6]){const w=wheel(.24);w.position.set(sx,.24,-.62);g.add(w)}
 g.userData.noCollider=true;mergeGroup(g,o=>!!o.userData.wheel);g.userData.wheels=[];g.traverse(o=>{if(o.userData.wheel)g.userData.wheels.push(o)});
 if(parent)parent.add(g);return g;
}
export function spinRickshaw(g,dist){g.traverse(o=>{if(o.userData.wheel)o.rotation.x+=dist/.22})}

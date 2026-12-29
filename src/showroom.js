import * as THREE from 'three';
import {naawShoe,naawPair} from './naawShoe.js';

// Original boutique architecture around actual NAAW reference images. The furniture
// is physical, while thin trim, light sources and wall artwork never block navigation.
const unitBox=new THREE.BoxGeometry(1,1,1);
const unitPlane=new THREE.PlaneGeometry(1,1);
const unitCylinder=new THREE.CylinderGeometry(1,1,1,28);
const material=(color,roughness=.73,metalness=0,extra={})=>new THREE.MeshStandardMaterial({color,roughness,metalness,...extra});
const ivory=material(0xece3d0,.75),sand=material(0xbfa98d,.7),walnut=material(0x473327,.8),warmRed=material(0x751d24,.65),brass=material(0xc19b60,.38,.68),charcoal=material(0x28292a,.75),stone=material(0xe4dbcb,.42),olive=material(0x666c4b,.94);
const glow=material(0xfff5dc,.6,0,{emissive:0xffd6a0,emissiveIntensity:1.4});
const mirror=material(0xc5ced1,.09,.94);
const maps=new Map(),loader=new THREE.TextureLoader();
const texture=url=>{if(!maps.has(url)){const t=loader.load(url);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;maps.set(url,t)}return maps.get(url)};
function mesh(g,geometry,m,x,y,z,w,h,d,solid=true){const o=new THREE.Mesh(geometry,m);o.position.set(x,y,z);o.scale.set(w,h,d);o.castShadow=false;o.receiveShadow=true;o.userData.noCollider=!solid;g.add(o);return o;}
const box=(g,m,x,y,z,w,h,d,solid=true)=>mesh(g,unitBox,m,x,y,z,w,h,d,solid);
const cylinder=(g,m,x,y,z,w,h,d,solid=true)=>mesh(g,unitCylinder,m,x,y,z,w,h,d,solid);
function group(g,x,y,z,rot=0){const p=new THREE.Group();p.position.set(x,y,z);p.rotation.y=rot;g.add(p);return p}
function plate(g,t,x,y,z,w,h,rot=0){const m=new THREE.MeshBasicMaterial({map:t,side:THREE.FrontSide});const o=mesh(g,unitPlane,m,x,y,z,w,h,1,false);o.rotation.y=rot;return o}
function canvasLabel(title,sub,options={}){
 const key='sign:'+title+'|'+sub+'|'+JSON.stringify(options);
 if(maps.has(key))return maps.get(key);
 const c=document.createElement('canvas');c.width=768;c.height=192;
 const x=c.getContext('2d');x.fillStyle=options.dark?'#341f20':'#f7efdf';x.fillRect(0,0,768,192);
 x.strokeStyle=options.dark?'#9b7a4a':'#b2956c';x.lineWidth=4;x.strokeRect(9,9,750,174);
 x.textAlign='center';x.textBaseline='middle';x.fillStyle=options.dark?'#efe4cb':'#3b2b26';x.font='600 42px Georgia';x.fillText(title,384,75,728);
 x.font='500 23px system-ui';x.fillStyle=options.dark?'#cba87a':'#806848';x.fillText(sub,384,129,720);
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;maps.set(key,t);return t
}
function photoPoster(g,item,x,y,z,rot=0){
 const p=group(g,x,y,z,rot);p.userData.noCollider=true;
 box(p,walnut,0,0,0,1.49,1.95,.065,false);box(p,ivory,0,0,.044,1.39,1.85,.035,false);
 const img=new THREE.MeshBasicMaterial({map:texture('assets/naaw/cut/'+item[3]+'.png'),transparent:true,alphaTest:.04,depthWrite:false,toneMapped:false});
 mesh(p,unitPlane,img,0,.05,.07,1.20,.58,1,false);
 plate(p,canvasLabel('NAAW', 'Indian craft · everyday sneakers',{dark:true}),0,.63,.071,1.25,.31);
 plate(p,canvasLabel(item[0],'Original product photograph'),0,-.64,.071,1.25,.31);
}
function shoeSingle(g,item,x,y,z,length=.39,rot=Math.PI/2){
 if(!item?.[3])return;
 const p=naawShoe(item[3],length,true);p.position.set(x,y,z);p.rotation.y=rot;p.userData.noCollider=true;g.add(p);return p;
}
function pair(g,item,x,y,z,length=.36,rot=Math.PI/2){
 if(!item?.[3])return;
 const p=naawPair(item[3],length);p.position.set(x,y,z);p.rotation.y=rot;p.userData.noCollider=true;g.add(p);return p;
}
function addRect(r,x,z,w,d){r.rects.push({x:r.cx+x,z:r.cz+z,w,d})}
function shoebox(g,x,y,z,w=.39,h=.15,d=.26){
 const p=group(g,x,y,z);p.userData.noCollider=true;
 box(p,warmRed,0,h*.44,0,w,h*.88,d,false);box(p,walnut,0,h*.94,0,w+.02,.03,d+.02,false);
 box(p,ivory,0,h*.54,d*.5+.007,w*.46,h*.31,.014,false);
 box(p,brass,0,h*.54,d*.5+.015,w*.20,.008,.004,false);
}
function displayBay(g,s,side,z,bayIndex,w){
 // Back wall cabinet with integrated light rails; the shelf faces the walking aisle.
 const p=group(g,side*(w/2-.58),0,z,-side*Math.PI/2);
 const bayW=2.72;
 box(p,walnut,0,1.18,-.24,bayW,2.36,.15);
 box(p,ivory,0,1.67,-.144,bayW-.16,1.28,.045,false);
 box(p,warmRed,0,.37,0,bayW,.74,.66);
 box(p,stone,0,.76,0,bayW+.035,.07,.68);
 box(p,walnut,0,2.38,0,bayW+.07,.14,.68);
 for(const x of [-bayW*.5+.045,bayW*.5-.045])box(p,walnut,x,1.54,0,.09,1.66,.66);
 for(const x of [-.89,0,.89])box(p,brass,x,1.53,-.138,.017,1.47,.018,false);
 for(const y of [1.20,1.82]){
  box(p,stone,0,y,0,bayW-.18,.052,.56);
  box(p,brass,0,y-.021,.287,bayW-.18,.014,.018,false);
  box(p,glow,0,y+.014,-.21,bayW-.21,.022,.045,false);
 }
 box(p,glow,0,2.29,-.17,bayW-.2,.026,.1,false);
 for(const [k,x] of [[0,-.88],[1,0],[2,.88]]){
  const it=s.items[(bayIndex*3+k)%s.items.length];
  const it2=s.items[(bayIndex*3+k+3)%s.items.length];
  shoeSingle(p,it,x,1.233,.015,.39,Math.PI/2+.15);
  shoeSingle(p,it2,x,1.854,.015,.39,Math.PI/2-.13);
  plate(p,canvasLabel(it[0],'Design display'),x,1.12,.31,.78,.17);
  shoebox(p,x,.04,.24,.68,.18,.22);box(p,brass,x,.56,.337,.18,.023,.025,false);
 }
}
function island(g,r,s,x,z,offset){
 const p=group(g,x,0,z);
 box(p,walnut,0,.43,0,2.12,.86,1.5);
 box(p,warmRed,0,.44,.02,2.19,.72,1.54);
 box(p,brass,0,.87,0,2.12,.03,1.51,false);
 box(p,stone,0,.93,0,2.32,.10,1.69);
 // Layered product stands: the shape is at genuine sample dimensions, not oversized.
 for(let i=0;i<2;i++){
  const xx=i===0?-.56:.56,hh=i===0?.09:.22;
  cylinder(p,ivory,xx,.98+hh/2,-.02,.46,hh,.38);
  cylinder(p,brass,xx,.985,-.02,.47,.012,.39,false);
  pair(p,s.items[(offset+i)%s.items.length],xx,.98+hh+.007,-.02,.36,Math.PI/2+(i?-.25:.2));
 }
 plate(p,canvasLabel('NAAW','Craft · comfort · fit',{dark:true}),0,.49,-.786,1.18,.30,Math.PI);
 addRect(r,x,z,2.4,1.76);
}
function bench(g,r,x,z,w=3.55){
 const p=group(g,x,0,z);
 box(p,walnut,0,.22,0,w,.44,.94);box(p,brass,0,.047,0,w+.04,.06,.98,false);
 box(p,olive,0,.49,0,w+.02,.16,.98);
 // Upholstered segmented seams; visible framing and a real seated surface.
 for(let i=-1;i<=1;i++)box(p,walnut,i*w/3,.573,0,.012,.006,.93,false);
 box(p,olive,0,.78,-.44,w,.49,.16);
 addRect(r,x,z,w+.16,1.10);
}
function floorAccent(g,x,z,w,d){
 const p=box(g,material(0x743534,.9),x,.006,z,w,.012,d,false);p.receiveShadow=true;return p
}
function mirrorStation(g,x,z,w){
 const p=group(g,x,0,z);p.userData.noCollider=true;
 box(p,walnut,0,1.35,.0,w,2.25,.08,false);
 box(p,brass,0,1.35,-.049,w-.07,2.18,.02,false);
 box(p,mirror,0,1.35,-.067,w-.15,2.09,.02,false);
 box(p,glow,w*.5-.04,1.35,-.075,.018,2.05,.018,false);
 box(p,glow,-w*.5+.04,1.35,-.075,.018,2.05,.018,false);
}
export function buildPremiumShowroom(g,r,s,indoorMark){
 const {w,d}=r;
 // Red stitch-woven inlays lead into an uncluttered, 2.8m+ main walkway.
 for(const side of [-1,1]){
  floorAccent(g,side*1.14,0,.052,d-2.8);
  for(let z=-d/2+2.1;z<d/2-1;z+=.36)box(g,brass,side*1.29,.011,z,.055,.012,.13,false);
 }
 let k=0;
 for(const side of [-1,1])for(let z=-d*.34;z<d*.34;z+=3.45){
  displayBay(g,s,side,z,k++,w);addRect(r,side*(w/2-.58),z,.82,2.84);
 }
 island(g,r,s,-2.92,0,0);island(g,r,s,2.92,0,2);
 // Frame the back wall with two real NAAW cut-out campaign photos and a muted brand plaque.
 if(s.type==='shoe'){
  photoPoster(g,s.items[0],-w/2+2.4,1.92,d/2-.15,Math.PI);
  photoPoster(g,s.items[4],-w/2+4.15,1.92,d/2-.15,Math.PI);
  mirrorStation(g,-w/2+6.2,d/2-.24,1.15);
  const p=group(g,1.45,0,d/2-.18,Math.PI);
  plate(p,canvasLabel('Indian craft. Modern streetwear.','NAAW · From Gully to Globe',{dark:true}),0,2.15,.03,4.6,1.15);
 }else{
  // The existing full official catalogue in realism.js owns the entire rear wall.
  // Keep the two new campaign photos on the entrance wall, away from that gallery.
  photoPoster(g,s.items[0],-4.8,1.86,-d/2+.15,0);
  photoPoster(g,s.items[4],4.8,1.86,-d/2+.15,0);
 }
 if(s.type==='experience'){
  // Distinct try-on lounge and an interactive materials counter, corresponding to the existing
  // interaction IDs. Leave safeSpawn access around both without restricting the central aisle.
  bench(g,r,-3.5,-4.5,3.65);
  const p=group(g,0,0,4.5);
  cylinder(p,walnut,0,.48,0,1.24,.96,1.24);
  cylinder(p,brass,0,.91,0,1.29,.035,1.29,false);
  cylinder(p,stone,0,1.02,0,1.34,.18,1.34);
  for(let i=0;i<3;i++){const a=(i-1)*1.21,xx=Math.sin(a)*.8,zz=Math.cos(a)*.62;pair(p,s.items[(i*3)%s.items.length],xx,1.13,zz,.36,Math.PI/2-(i-1)*.28)}
  // Physical swatches and a small museum plaque on the raised main table.
  for(let i=0;i<5;i++)box(p,[olive,warmRed,sand,ivory,walnut][i],-.55+i*.26,1.125,-.62,.21,.025,.26,false);
  addRect(r,0,4.5,2.74,2.74);
  const gallery=group(g,w/2-.15,3.17,-5.5,-Math.PI/2);plate(gallery,canvasLabel('wearnaaw.com','Instagram  @naaw_official',{dark:true}),0,0,0,3.5,.88);
  const studio=group(g,-w/2+.15,3.16,3.8,Math.PI/2);plate(studio,canvasLabel('NAAW custom studio','Virtual materials · colour lab · game only',{dark:true}),0,0,0,4.9,.92);
  indoorMark(g,r.points,s.id+'-online','NAAW online','Website & Instagram',5.2,-5.5,'brand');
  indoorMark(g,r.points,s.id+'-custom','Customization studio','Design a virtual sneaker · game cash',0,-.7,'customStudio');
  indoorMark(g,r.points,s.id+'-experience','Experience table','Try a sneaker, explore materials',0,2.0,'experience');
  indoorMark(g,r.points,s.id+'-try','Try-on lounge','Choose your sneaker size',-3.5,-2.5,'try');
 }else{
  bench(g,r,-4.0,-4.6,2.8);
  indoorMark(g,r.points,s.id+'-try','Sneaker display','Inspect and try a pair',0,-2.3,'try');
 }
}

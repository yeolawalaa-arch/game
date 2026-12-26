import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js';
import {loadPeople,realPerson,peopleReady} from './people.js';
import {mergeGroup,bakeMerge} from './batch.js';
// Blender templates are authored with reusable mesh & articulated nodes. All GLBs are same-origin.
const versions='blender-20261222-v2';
const names=['architecture','storefronts','road-cars','road-transit','rail','people-wildlife','street-props','sneaker','interior-props'];
const templates=new Map(),materials=new Map(),errors=[];
export async function loadAssets(onProgress=()=>{}){
 const loader=new GLTFLoader();loader.setMeshoptDecoder(MeshoptDecoder);let done=0;const peopleP=loadPeople().catch(e=>console.warn('people',e));
 await Promise.all(names.map(async name=>{try{const gltf=await loader.loadAsync('assets/'+name+'.glb?v='+versions);for(const root of gltf.scene.children){root.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;if(o.material?.map)o.material.map.anisotropy=4;if(o.material?.normalMap)o.material.normalMap.anisotropy=4;}});templates.set(root.name,root)}}catch(e){errors.push(name);console.error('GLB unavailable:',name,e)}finally{onProgress(++done,names.length)}}));
 await peopleP;return {loaded:[...templates.keys()],errors:[...errors]};
}
export function assetStatus(){return {loaded:[...templates.keys()],errors:[...errors]}}
export const hasModel=name=>templates.has(name);
function tintMaterial(mat,color,unique=false){let key=mat.uuid+':'+color;if(!unique&&materials.has(key))return materials.get(key);let copy=mat.clone();copy.color.setHex(color);if(!unique)materials.set(key,copy);return copy}
export function model(name,parent=null,x=0,y=0,z=0,scale=1,rotation=0,tints={}){
 const source=templates.get(name);if(!source)return null;
 const g=source.clone(true);g.name=name;g.userData.assetName=name;g.position.set(x,y,z);g.scale.setScalar(scale);g.rotation.y=rotation;
 g.traverse(o=>{if(o.isMesh){const map=m=>{let entry=Object.entries(tints).find(([key])=>m.name.startsWith(key));return entry?tintMaterial(m,entry[1]):m};o.material=Array.isArray(o.material)?o.material.map(map):map(o.material);o.castShadow=true;o.receiveShadow=true}});
 if(parent)parent.add(g);return g;
}
// Colourways taken from the official NAAW product photos (wearnaaw.com catalog); everyone in the city wears NAAW.
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
// Real-looking daypack: padded body, front pocket with zips, top grab handle, side bottle pocket,
// shoulder straps that follow the chest, and a stitched NAAW patch.
const bagGeo=new RoundedBoxGeometry(.30,.42,.15,4,.06),pocketGeo=new RoundedBoxGeometry(.24,.18,.05,3,.03);let patchTex=null;
function fabric(color){const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');const col=new THREE.Color(color);x.fillStyle='#'+col.getHexString();x.fillRect(0,0,128,128);for(let i=0;i<2600;i++){const v=Math.random()*40-20;x.fillStyle='rgba('+(v>0?255:0)+','+(v>0?255:0)+','+(v>0?255:0)+','+Math.abs(v)/260+')';x.fillRect(Math.random()*128,Math.random()*128,2,1)}for(let y=0;y<128;y+=4){x.fillStyle='rgba(0,0,0,.05)';x.fillRect(0,y,128,1)}const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(2,2);t.colorSpace=THREE.SRGBColorSpace;return t}
const BAG_COLORS=[0x1f2a3a,0x3d4a2f,0x5a1f1f,0x2b2b2b,0x6b5843,0x8c2424];let bagPick=0;
export function backpack(color=BAG_COLORS[(bagPick++)%BAG_COLORS.length]){
 const g=new THREE.Group(),body=new THREE.MeshStandardMaterial({color:0xffffff,map:fabric(color),roughness:.88}),trim=new THREE.MeshStandardMaterial({color:new THREE.Color(color).multiplyScalar(.55),roughness:.7}),zip=new THREE.MeshStandardMaterial({color:0xb9b3a6,metalness:.8,roughness:.35});
 const add=(geo,m,x,y,z,sx=1,sy=1,sz=1)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);o.scale.set(sx,sy,sz);o.castShadow=true;o.userData.noCollider=true;g.add(o);return o};
 add(bagGeo,body,0,.31,-.205);add(pocketGeo,body,0,.21,-.29);
 const box=new THREE.BoxGeometry(1,1,1);add(box,zip,0,.30,-.317,.22,.008,.006);add(box,zip,0,.52,-.205,.26,.01,.155);add(box,trim,0,.10,-.205,.31,.03,.16);
 const handle=add(new THREE.TorusGeometry(.04,.009,6,14,Math.PI),trim,0,.525,-.19);handle.rotation.y=Math.PI/2;
 add(new THREE.CylinderGeometry(.04,.04,.12,12),trim,.16,.2,-.2);
 for(const sx of [-1,1]){const curve=new THREE.CatmullRomCurve3([new THREE.Vector3(sx*.09,.50,-.15),new THREE.Vector3(sx*.12,.55,-.04),new THREE.Vector3(sx*.13,.52,.06),new THREE.Vector3(sx*.125,.36,.115),new THREE.Vector3(sx*.11,.16,.10)]);add(new THREE.TubeGeometry(curve,16,.017,6,false),trim,0,0,0,1,1,1).scale.set(1,1,1)}
 patchTex||=(()=>{const t=new THREE.TextureLoader().load('assets/naaw/logo-patch.jpg');t.colorSpace=THREE.SRGBColorSpace;return t})();
 const patch=add(new THREE.PlaneGeometry(.11,.062),new THREE.MeshStandardMaterial({map:patchTex,roughness:.8}),0,.21,-.3155);patch.rotation.y=Math.PI;
 return g}
// Other bag styles so no two people carry the same thing.
const BAG_STYLES=['backpack','sling','tote','messenger','backpack','tote'];let stylePick=0;
function sideBag(style,color){const g=new THREE.Group(),body=new THREE.MeshStandardMaterial({color:0xffffff,map:fabric(color),roughness:.85}),trim=new THREE.MeshStandardMaterial({color:new THREE.Color(color).multiplyScalar(.5),roughness:.65}),metal=new THREE.MeshStandardMaterial({color:0xc9c2b0,metalness:.8,roughness:.3});
 const add=(geo,m,x,y,z)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=true;o.userData.noCollider=true;g.add(o);return o};
 const strap=(pts,r=.012)=>add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p=>new THREE.Vector3(...p))),24,r,6,false),trim,0,0,0);
 if(style==='sling'){add(new RoundedBoxGeometry(.24,.15,.07,3,.03),body,-.13,.28,.13);add(new THREE.BoxGeometry(.2,.006,.004),metal,-.13,.33,.166);strap([[-.24,.26,.12],[-.18,.42,.13],[0,.54,.12],[.13,.58,.02],[.12,.55,-.1],[-.02,.4,-.14],[-.2,.26,-.02]],.014)}
 else if(style==='tote'){add(new RoundedBoxGeometry(.34,.36,.11,3,.03),body,.27,.06,0);for(const dz of [-.035,.035])strap([[.27,.23,dz],[.24,.42,dz],[.21,.55,dz*.6],[.18,.57,0]],.011);add(new THREE.PlaneGeometry(.12,.068),new THREE.MeshStandardMaterial({map:patchTex,roughness:.8}),.441,.08,0).rotation.y=Math.PI/2}
 else{add(new RoundedBoxGeometry(.32,.25,.1,3,.03),body,.24,.1,0);add(new RoundedBoxGeometry(.33,.16,.025,3,.012),trim,.24,.16,.06).rotation.x=-.05;add(new THREE.BoxGeometry(.04,.05,.006),metal,.24,.1,.075);strap([[.11,.18,0],[.06,.4,.06],[0,.58,.04],[-.12,.56,-.02],[-.16,.4,-.12],[-.05,.22,-.1],[.11,.18,-.02]],.013)}
 return g}
export function anyBag(style=BAG_STYLES[(stylePick++)%BAG_STYLES.length],color){patchTex||=(()=>{const t=new THREE.TextureLoader().load('assets/naaw/logo-patch.jpg');t.colorSpace=THREE.SRGBColorSpace;return t})();const bg=style==='backpack'?backpack(color):sideBag(style,color??BAG_COLORS[(bagPick++)%BAG_COLORS.length]);bakeMerge(bg);return bg}
// Small accessories for variety.
const frameM=new THREE.MeshStandardMaterial({color:0x1a1a1a,roughness:.4,metalness:.3});
function glasses(head){const g=new THREE.Group();for(const sx of [-1,1]){const r=new THREE.Mesh(new THREE.TorusGeometry(.019,.0035,6,16),frameM);r.position.set(sx*.039,.009,.094);g.add(r)}const b=new THREE.Mesh(new THREE.BoxGeometry(.03,.004,.004),frameM);b.position.set(0,.012,.096);g.add(b);head.add(g)}
function cap(head,color){const m=new THREE.MeshStandardMaterial({color,roughness:.8});const c=new THREE.Mesh(new THREE.SphereGeometry(.1,18,10,0,Math.PI*2,0,Math.PI/2),m);c.position.set(0,.075,-.01);c.scale.set(1,.75,1.05);head.add(c);const v=new THREE.Mesh(new THREE.CylinderGeometry(.075,.075,.01,18,1,false,-Math.PI/2,Math.PI),m);v.position.set(0,.078,.07);v.scale.set(1,1,.9);head.add(v)}
// Skin, cloth and denim detail so people read as real fabric and skin rather than flat plastic.
function noiseTex(size,draw,rep){const c=document.createElement('canvas');c.width=c.height=size;const x=c.getContext('2d');draw(x,size);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rep,rep);return t}
let _skin,_weave,_denim;
function skinTex(){return _skin||=noiseTex(128,(x,n)=>{x.fillStyle='#bdbdbd';x.fillRect(0,0,n,n);for(let i=0;i<5000;i++){const v=170+Math.random()*60|0;x.fillStyle='rgba('+v+','+v+','+v+',.35)';x.fillRect(Math.random()*n,Math.random()*n,1.5,1.5)}},6)}
function weaveTex(){return _weave||=noiseTex(128,(x,n)=>{x.fillStyle='#d8d8d8';x.fillRect(0,0,n,n);for(let y=0;y<n;y+=2){x.fillStyle='rgba(0,0,0,'+(y%4?.06:.12)+')';x.fillRect(0,y,n,1)}for(let i=0;i<n;i+=2){x.fillStyle='rgba(255,255,255,.07)';x.fillRect(i,0,1,n)}for(let i=0;i<900;i++){x.fillStyle='rgba(0,0,0,.05)';x.fillRect(Math.random()*n,Math.random()*n,3,1)}},10)}
function denimTex(){return _denim||=noiseTex(128,(x,n)=>{x.fillStyle='#cfcfcf';x.fillRect(0,0,n,n);for(let i=-n;i<n*2;i+=3){x.strokeStyle='rgba(0,0,0,.13)';x.beginPath();x.moveTo(i,0);x.lineTo(i+n,n);x.stroke()}for(let i=0;i<1500;i++){const v=Math.random()<.5?255:0;x.fillStyle='rgba('+v+','+v+','+v+',.08)';x.fillRect(Math.random()*n,Math.random()*n,2,1)}},12)}
function realMaterial(m){const n=m.name||'';if(/skin/i.test(n)){const r=new THREE.MeshPhysicalMaterial({color:m.color,roughness:.58,sheen:.35,sheenRoughness:.6,sheenColor:new THREE.Color(0xffc4a8),bumpMap:skinTex(),bumpScale:.002});r.name=n;return r}
 if(/clothing|shirt|sleeve|cloth/i.test(n)){const r=new THREE.MeshStandardMaterial({color:m.color,roughness:.93,map:weaveTex(),bumpMap:weaveTex(),bumpScale:.004});r.name=n;return r}
 if(/trouser|denim|pants/i.test(n)){const r=new THREE.MeshStandardMaterial({color:m.color,roughness:.9,map:denimTex(),bumpMap:denimTex(),bumpScale:.004});r.name=n;return r}
 if(/hair|beard/i.test(n)){const r=new THREE.MeshPhysicalMaterial({color:m.color,roughness:.45,sheen:.6,sheenColor:new THREE.Color(0x6b5a4a)});r.name=n;return r}
 return m}
let varietySeed=7;const vr=()=>((varietySeed=Math.imul(varietySeed,1664525)+1013904223>>>0)/4294967296);
export const NAAW_SHOE_COLORS=[0x1e2843,0xa83a33,0x955b3c,0x4b3470,0x4a4a26,0x48352d,0x314052,0x8f7a66,0xd9cdb6,0xc08d72];
let shoeSeed=0;
export function blenderHuman(parent,opts,phase,height){
 if(peopleReady()){const p=realPerson(parent,opts,height);if(p){if((opts.bag||vr()<.55)&&p.bagAnchor){const b=anyBag(opts.bagStyle,opts.bagColor);b.traverse(o=>{if(o.isMesh)o.castShadow=false});p.bagAnchor.add(b)}if(vr()<.2)glasses(p.headAnchor);if(!opts.hairLong&&vr()<.14)cap(p.headAnchor,[0x8c2424,0x1f2a3a,0xe8e2d4,0x3d4a2f][Math.floor(vr()*4)]);return p}}
 const g=model('Civilian',parent,0,0,0,1,0,{'Clothing tint':opts.shirt||0x47636b,'Trouser tint':opts.pants||0x3d4748,'Skin tint':opts.skin||0xb47751});
 if(!g)return null;
 const find=n=>g.getObjectByName(n);const hip=find('Hip'),head=find('Head');
 if(!hip||!head){g.removeFromParent();return null}
 const arms=[0,1].map(i=>({shoulder:find('Shoulder'+i),elbow:find('Elbow'+i)})),legs=[0,1].map(i=>({thigh:find('Thigh'+i),knee:find('Knee'+i)}));
 if(arms.some(a=>!a.shoulder||!a.elbow)||legs.some(a=>!a.thigh||!a.knee)){g.removeFromParent();return null}
 for(const [n,on] of [['LongHair',opts.hairLong],['Beard',opts.beard],['Bag',opts.bag]]){let o=find(n);if(o)o.visible=!!on}{const bag=find('Bag');const wantBag=opts.bag||vr()<.55;if(bag){bag.visible=wantBag;bag.children.forEach(c=>c.visible=false);if(wantBag)bag.add(anyBag(opts.bagStyle,opts.bagColor))}
 // hair colour, glasses, caps and body build differ from person to person
 const hairTint=[0x16130f,0x1f1a14,0x2d2218,0x3b2a1c,0x6d6a66,0x1a1410][Math.floor(vr()*6)];g.traverse(o=>{if(o.isMesh){const ms=Array.isArray(o.material)?o.material:[o.material];ms.forEach((m,i)=>{if(/hair/i.test(m.name||'')&&!m.userData.varied){const c=m.clone();c.color.setHex(hairTint);c.userData.varied=true;if(Array.isArray(o.material))o.material[i]=c;else o.material=c}})}});
 g.traverse(o=>{if(o.isMesh&&!o.userData.naaw){if(Array.isArray(o.material))o.material=o.material.map(realMaterial);else o.material=realMaterial(o.material)}});if(vr()<.22)glasses(head);if(!opts.hairLong&&vr()<.16)cap(head,[0x8c2424,0x1f2a3a,0xe8e2d4,0x3d4a2f][Math.floor(vr()*4)]);opts.build??=.93+vr()*.18;}
 let shoeMat=null;g.traverse(o=>{if(o.isMesh){const cv=m=>{if(m.name.startsWith('Shoe tint')){shoeMat||=tintMaterial(m,opts.shoe??NAAW_SHOE_COLORS[(shoeSeed++)%NAAW_SHOE_COLORS.length],true);return shoeMat}return m};o.material=Array.isArray(o.material)?o.material.map(cv):cv(o.material)}});
 g.scale.set(height*(opts.build||1),height,height);
 return {g,hip,head,arms,legs,shoeMat:shoeMat||new THREE.MeshStandardMaterial({color:0x323432}),eyes:[find('EyeL'),find('EyeR')].filter(Boolean),mouth:find('Mouth'),phase,walk:0,opts,blender:true};
}
let seeGlass=null;const paintCache=new WeakMap();
function lacquer(m){if(paintCache.has(m))return paintCache.get(m);const p=new THREE.MeshPhysicalMaterial({name:m.name,color:m.color,map:m.map,normalMap:m.normalMap,roughness:.26,metalness:.55,clearcoat:1,clearcoatRoughness:.14,envMapIntensity:1.1});paintCache.set(m,p);return p}
export function vehicleModel(name,parent,color){
 const g=model(name,parent,0,0,0,1,0,{'CarPaintTint':color});if(!g)return null;
 seeGlass||=new THREE.MeshPhysicalMaterial({color:0x455860,roughness:.09,metalness:.16,transparent:true,opacity:.45,depthWrite:false,envMapIntensity:1,name:'Automotive glazing'});
 const keep=new Set([seeGlass]),wheels=[];
 g.traverse(o=>{if(!o.isMesh&&o.name.startsWith('Wheel_')&&!o.name.includes('Detail'))wheels.push(o);
 if(!o.isMesh)return;
 const convert=m=>{if(/Smoked glass/.test(m.name))return seeGlass;if(/CarPaintTint|charcoal paint|yellow paint|bus muted/i.test(m.name)){const p=lacquer(m);keep.add(p);return p}return m};
 o.material=Array.isArray(o.material)?o.material.map(convert):convert(o.material)});
 // Do not bake articulated wheels into the body; they need their original pivots.
 bakeMerge(g,{exclude:new Set(wheels),keep});for(const w of wheels){bakeMerge(w);w.traverse(o=>{if(o.isMesh)o.castShadow=false})}
 g.userData.wheels=wheels;g.userData.wheelRadius=name==='CityBus'?.44:name==='Rickshaw'?.29:.33;return g
}
export function spinWheels(g,distance){for(const w of g.userData.wheels||[])w.rotation.x=(w.rotation.x+distance/(g.userData.wheelRadius||.33))%(Math.PI*2)}

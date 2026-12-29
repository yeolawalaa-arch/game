import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js';
import {loadPeople,realPerson,peopleReady} from './people.js';
import {mergeGroup,bakeMerge} from './batch.js';
import {detailedVehicle} from './vehicle-detail.js';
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
// Padded woven pack with a curved back panel, gusset, two separate compartments,
// subtle piping, zipper slider, adjustable flat webbing and real shoulder straps.
export function backpack(color=BAG_COLORS[(bagPick++)%BAG_COLORS.length]){
 const g=new THREE.Group(),tex=fabric(color),body=new THREE.MeshStandardMaterial({color:0xffffff,map:tex,bumpMap:tex,bumpScale:.0016,roughness:.92}),trim=new THREE.MeshStandardMaterial({color:new THREE.Color(color).multiplyScalar(.45),roughness:.83}),web=new THREE.MeshStandardMaterial({color:0x242628,roughness:.92}),zip=new THREE.MeshStandardMaterial({color:0x96999a,metalness:.65,roughness:.4});
 const add=(geo,m,x,y,z)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=false;o.userData.noCollider=true;g.add(o);return o};
 // Back wall sits against torso; rear compartment bulges naturally rather than a rigid cube.
 const shell=new RoundedBoxGeometry(.32,.43,.19,6,.075);const a=shell.attributes.position;
 for(let i=0;i<a.count;i++){const y=a.getY(i),x=a.getX(i),z=a.getZ(i);a.setXYZ(i,x*(.90+.10*Math.cos(y*4.7)),y,z-(z<0?.015*Math.cos(x*9)*Math.cos(y*5):0))}shell.computeVertexNormals();
 add(shell,body,0,.29,-.228);add(new RoundedBoxGeometry(.275,.235,.075,5,.035),trim,0,.19,-.323);add(new RoundedBoxGeometry(.259,.219,.077,5,.036),body,0,.19,-.334);
 const curve=(pts,r,m=trim)=>add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p=>new THREE.Vector3(...p))),32,r,7,false),m,0,0,0);
 const arc=[[-.146,.16,-.242],[-.16,.36,-.226],[-.115,.475,-.24],[0,.505,-.252],[.115,.475,-.24],[.16,.36,-.226],[.146,.16,-.242]];curve(arc,.007);curve(arc.map(([x,y,z])=>[x*.96,y-.006,z-.012]),.0038,zip);
 curve([[-.117,.245,-.377],[-.08,.273,-.381],[0,.28,-.381],[.08,.273,-.381],[.117,.245,-.377]],.005,zip);
 const pull=add(new RoundedBoxGeometry(.013,.038,.008,2,.003),zip,.105,.235,-.387);pull.rotation.z=-.25;
 const mainPull=add(new RoundedBoxGeometry(.013,.04,.009,2,.003),zip,.12,.43,-.256);mainPull.rotation.z=.3;
 // Flat straps follow shoulder, chest, then lower attachment; no floating loops.
 for(const sx of [-1,1]){const pts=[[sx*.10,.48,-.16],[sx*.13,.52,-.055],[sx*.145,.49,.075],[sx*.145,.38,.145],[sx*.14,.26,.145],[sx*.105,.125,.085],[sx*.09,.10,-.15]];
  const c=new THREE.CatmullRomCurve3(pts.map(p=>new THREE.Vector3(...p))),geo=new THREE.TubeGeometry(c,24,.022,8,false);const pos=geo.attributes.position;
  for(let i=0;i<pos.count;i++){const t=Math.min(1,Math.floor(i/9)/24),center=c.getPointAt(t);pos.setX(i,center.x+(pos.getX(i)-center.x)*1.30);pos.setZ(i,center.z+(pos.getZ(i)-center.z)*.38)}geo.computeVertexNormals();add(geo,web,0,0,0);
  add(new RoundedBoxGeometry(.041,.035,.010,2,.004),zip,sx*.14,.26,.152);
  add(new RoundedBoxGeometry(.055,.154,.071,4,.023),trim,sx*.154,.17,-.23);
 }
 curve([[-.046,.496,-.23],[-.034,.542,-.226],[.034,.542,-.226],[.046,.496,-.23]],.009,web);
 add(new RoundedBoxGeometry(.30,.027,.15,3,.009),trim,0,.082,-.233);
 patchTex||=(()=>{const t=new THREE.TextureLoader().load('assets/naaw/logo-patch.jpg');t.colorSpace=THREE.SRGBColorSpace;return t})();
 const patch=add(new THREE.PlaneGeometry(.084,.043),new THREE.MeshStandardMaterial({map:patchTex,roughness:.85}),0,.171,-.3745);patch.rotation.y=Math.PI;
 return g}
// Backpack shaped to each avatar, with padding that follows the back profile
// and continuous webbing touching the front of the torso. The original static
// geometry remains as a fallback if a low-detail character is used.
function fittedBackpack(fit,color){
 const g=new THREE.Group();g.name='Fitted backpack';g.userData.fitted=true;
 const H=fit.h,W=Math.min(.31,fit.half*1.56),D=.145;
 const y0=H*.14,y1=H*.91,cy=(y0+y1)*.5,height=y1-y0;
 const tex=fabric(color),body=new THREE.MeshStandardMaterial({color:0xffffff,map:tex,bumpMap:tex,bumpScale:.0011,roughness:.92});
 const trim=new THREE.MeshStandardMaterial({color:new THREE.Color(color).multiplyScalar(.47),roughness:.92}),web=new THREE.MeshStandardMaterial({color:0x25282a,roughness:.97}),zip=new THREE.MeshStandardMaterial({color:0x96999a,metalness:.55,roughness:.48});
 const sample=(list,y,key)=>{const t=THREE.MathUtils.clamp(y/H*12,0,12),i=Math.floor(t);return THREE.MathUtils.lerp(list[i][key],list[Math.min(12,i+1)][key],t-i)};
 const back=y=>sample(fit.profile,y,'back')+.018,outer=y=>back(y)-D;
 const add=(geo,m,x=0,y=0,z=0)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=false;o.userData.noCollider=true;g.add(o);return o};
 // Back panel hugs the person: each cross section follows the model's rear
 // surface, so the shell cannot float at the waist or shoulder blades.
 const shell=new RoundedBoxGeometry(W,height,D,4,.045),a=shell.attributes.position;
 for(let i=0;i<a.count;i++){const y=a.getY(i)+cy;a.setY(i,y);a.setZ(i,a.getZ(i)+back(y)-D*.5)}
 shell.computeVertexNormals();add(shell,body);
 const pad=new RoundedBoxGeometry(W*.76,height*.87,.058,4,.025),pa=pad.attributes.position;for(let i=0;i<pa.count;i++){const y=pa.getY(i)+cy;pa.setY(i,y);pa.setZ(i,pa.getZ(i)+back(y)-.009)}pad.computeVertexNormals();add(pad,trim);
 const pocketY=H*.36,pocketH=height*.48,pocketW=W*.81;
 add(new RoundedBoxGeometry(pocketW,pocketH,.053,4,.025),trim,0,pocketY,outer(pocketY)-.019);
 add(new RoundedBoxGeometry(pocketW*.95,pocketH*.93,.044,4,.02),body,0,pocketY,outer(pocketY)-.036);
 const tube=(pts,r,m=trim)=>add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p=>new THREE.Vector3(...p))),24,r,6,false),m);
 const half=W*.47;
 tube([[-half,y0+.035,outer(y0+.035)],[-half,y1-.045,outer(y1-.045)],[-half*.72,y1-.008,outer(y1)], [0,y1+.004,outer(y1)], [half*.72,y1-.008,outer(y1)], [half,y1-.045,outer(y1-.045)],[half,y0+.035,outer(y0+.035)]],.0042,zip);
 const pz=outer(pocketY)-.060,py=pocketY+pocketH*.35;
 tube([[-pocketW*.40,py-.016,pz],[-pocketW*.31,py+.006,pz],[0,py+.013,pz],[pocketW*.31,py+.006,pz],[pocketW*.40,py-.016,pz]],.0035,zip);
 add(new RoundedBoxGeometry(.011,.025,.008,2,.003),zip,pocketW*.36,py-.012,pz);
 tube([[-.042,y1,back(y1)-.075],[-.032,y1+.036,back(y1)-.075],[.032,y1+.036,back(y1)-.075],[.042,y1,back(y1)-.075]],.007,web);
 // Webbing follows actual surface measurements. Flatten the ribbon along
 // the local normal rather than distorting a circular tube toward the torso.
 const ribbon=(pts,side)=>{
  const c=new THREE.CatmullRomCurve3(pts.map(p=>new THREE.Vector3(...p))),positions=[],indices=[],N=32;
  for(let i=0;i<=N;i++){const t=i/N,p=c.getPointAt(t),tangent=c.getTangentAt(t).normalize(),width=new THREE.Vector3(1,0,0).addScaledVector(tangent,-tangent.x).normalize();const norm=new THREE.Vector3().crossVectors(tangent,width).normalize();
   const w=(i<10||i>24?.011:.014);for(const [u,v] of [[-1,-1],[1,-1],[1,1],[-1,1]]){const q=p.clone().addScaledVector(width,u*w).addScaledVector(norm,v*.003);positions.push(q.x,q.y,q.z)}
   if(i<N){const k=i*4;for(let j=0;j<4;j++){const b=k+j,c0=k+(j+1)%4;indices.push(b,c0,c0+4,b,c0+4,b+4)}}
  }
  const q=new THREE.BufferGeometry();q.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));q.setIndex(indices);q.computeVertexNormals();add(q,web);
 };
 for(let i=0;i<2;i++){const side=i?1:-1,S=fit.straps[i],f=y=>sample(S,y,'front')-.007,r=y=>sample(S,y,'back')+.004,x=side*fit.half*.58,T=fit.shoulders[i];
  const points=[[x,y1-.025,back(y1)-.045],[x,H*.94,r(H*.94)-.006],[x,T.y+.007,T.back-.006],[x,T.y+.009,(T.back+T.front)*.5],[x,T.y+.004,T.front+.006],[x,H*.95,f(H*.95)],[x,H*.80,f(H*.80)],[x*.98,H*.59,f(H*.59)],[x*.97,H*.37,f(H*.37)],[x*1.06,H*.19,f(H*.19)],[side*W*.51,H*.15,0],[side*W*.47,y0+.025,back(y0)-.035]];
  ribbon(points,side);
  add(new RoundedBoxGeometry(.033,.028,.009,2,.003),zip,x*.97,H*.37,f(H*.37)+.007);
  add(new RoundedBoxGeometry(.048,.115,.048,3,.018),trim,side*W*.49,H*.30,outer(H*.30)+.03);
 }
 patchTex||=(()=>{const t=new THREE.TextureLoader().load('assets/naaw/logo-patch.jpg');t.colorSpace=THREE.SRGBColorSpace;return t})();const logo=add(new THREE.PlaneGeometry(.075,.038),new THREE.MeshStandardMaterial({map:patchTex,roughness:.92}),0,pocketY-.02,pz-.001);logo.rotation.y=Math.PI;
 g.userData.fit={height:H,width:W,contactBack:fit.profile.map(v=>v.back)};
 bakeMerge(g);return g;
}
// Other bag styles so no two people carry the same thing.
const BAG_STYLES=['backpack','sling','backpack','messenger','backpack','tote'];let stylePick=0;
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
 if(peopleReady()){const p=realPerson(parent,opts,height);if(p){if((opts.bag===true||(opts.bag!==false&&vr()<.48))&&p.bagAnchor){const b=p.bagFit?fittedBackpack(p.bagFit,opts.bagColor??BAG_COLORS[(bagPick++)%BAG_COLORS.length]):anyBag(opts.bagStyle,opts.bagColor);b.traverse(o=>{if(o.isMesh)o.castShadow=false});p.bagAnchor.add(b)}if(vr()<.2)glasses(p.headAnchor);if(!opts.hairLong&&vr()<.14)cap(p.headAnchor,[0x8c2424,0x1f2a3a,0xe8e2d4,0x3d4a2f][Math.floor(vr()*4)]);return p}}
 const g=model('Civilian',parent,0,0,0,1,0,{'Clothing tint':opts.shirt||0x47636b,'Trouser tint':opts.pants||0x3d4748,'Skin tint':opts.skin||0xb47751});
 if(!g)return null;
 const find=n=>g.getObjectByName(n);const hip=find('Hip'),head=find('Head');
 if(!hip||!head){g.removeFromParent();return null}
 const arms=[0,1].map(i=>({shoulder:find('Shoulder'+i),elbow:find('Elbow'+i)})),legs=[0,1].map(i=>({thigh:find('Thigh'+i),knee:find('Knee'+i)}));
 if(arms.some(a=>!a.shoulder||!a.elbow)||legs.some(a=>!a.thigh||!a.knee)){g.removeFromParent();return null}
 for(const [n,on] of [['LongHair',opts.hairLong],['Beard',opts.beard],['Bag',opts.bag]]){let o=find(n);if(o)o.visible=!!on}{const bag=find('Bag');const wantBag=opts.bag===true||(opts.bag!==false&&vr()<.48);if(bag){bag.visible=wantBag;bag.children.forEach(c=>c.visible=false);if(wantBag)bag.add(anyBag(opts.bagStyle,opts.bagColor))}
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
 const detailed=detailedVehicle(name,parent,color);if(detailed)return detailed;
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
export function spinWheels(g,distance){
 const data=g.userData,r=data.wheelRadius||.33;
 // Rotate the tyre/hub assembly independently of the stationary brake calipers.
 for(const w of data.wheelSpinners||data.wheels||[])w.rotation.x=(w.rotation.x+distance/r)%(Math.PI*2);
 if(data.frontWheelPivots?.length){const h=g.rotation.y,prev=data.wheelHeading??h,delta=Math.atan2(Math.sin(h-prev),Math.cos(h-prev));data.wheelHeading=h;
  // Estimate steering from the actual chassis turn per metre, damping quick
  // changes. Clamp it so the tyre remains in the existing wheel arch.
  const target=Math.abs(distance)>.012?THREE.MathUtils.clamp(Math.atan(delta*(data.wheelbase||2)/distance),-.40,.40):0;
  for(const w of data.frontWheelPivots)w.rotation.y=THREE.MathUtils.lerp(w.rotation.y,target,.23);
 }
}

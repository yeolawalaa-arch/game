import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {clone as cloneSkinned} from 'three/addons/utils/SkeletonUtils.js';
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js';
// Realistic people: full bodies with real hands and fingers, nails, lips, eyes, brows and hair, built from the
// CC0 MakeHuman base mesh (MPFB2) in Blender and skinned to a game skeleton. The game keeps animating the
// same simple joints as before (hip, head, thighs, knees, shoulders, elbows); each frame those joint
// rotations are copied onto the real skeleton, so every walk, run, handshake and rider pose carries over.
const VERSION='people-20261222-2';
const MALE=['M1','M2','M3','M4'],FEMALE=['F1','F2','F3','F4'];
const templates=new Map();
export async function loadPeople(){
 const loader=new GLTFLoader();loader.setMeshoptDecoder(MeshoptDecoder);
 await Promise.all([...MALE,...FEMALE].map(async id=>{try{const g=await loader.loadAsync('assets/people/'+id+'.glb?v='+VERSION);const root=g.scene.getObjectByName('Person_'+id)||g.scene;templates.set(id,prepare(root,id))}catch(e){console.warn('person',id,e)}}));
 return templates.size;
}
export const peopleReady=()=>templates.size>0;
const _q=new THREE.Quaternion(),_m=new THREE.Matrix4();
function restInfo(root){
 root.updateMatrixWorld(true);const inv=new THREE.Matrix4().copy(root.matrixWorld).invert();const info={};
 root.traverse(o=>{if(o.isBone){const m=new THREE.Matrix4().multiplyMatrices(inv,o.matrixWorld),p=new THREE.Vector3(),q=new THREE.Quaternion(),s=new THREE.Vector3();m.decompose(p,q,s);info[o.name]={p,q}}});
 return info;
}
function prepare(root,id){
 const rest=restInfo(root);let eyes=null;root.traverse(o=>{if(o.isMesh&&/Eyes/.test(o.name))eyes=o});
 let eyeC=new THREE.Vector3(0,1.6,.08);if(eyes){eyes.geometry.computeBoundingBox();eyes.geometry.boundingBox.getCenter(eyeC)}
 return {root,rest,id,female:id[0]==='F',kurta:['M4','F1','F3','F4'].includes(id),eyeC};
}
// ---------- materials ----------
const matCache=new Map();
function noise(size,draw,rep){const c=document.createElement('canvas');c.width=c.height=size;const x=c.getContext('2d');draw(x,size);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rep,rep);return t}
let poreTex,weave,denim,strands;
const pores=()=>poreTex||=noise(256,(x,n)=>{x.fillStyle='#808080';x.fillRect(0,0,n,n);for(let i=0;i<14000;i++){const v=110+Math.random()*40|0;x.fillStyle='rgb('+v+','+v+','+v+')';x.fillRect(Math.random()*n,Math.random()*n,1.2,1.2)}},9);
const cloth=()=>weave||=noise(128,(x,n)=>{x.fillStyle='#e2e2e2';x.fillRect(0,0,n,n);for(let y=0;y<n;y+=2){x.fillStyle='rgba(0,0,0,'+(y%4?.05:.1)+')';x.fillRect(0,y,n,1)}for(let i=0;i<n;i+=2){x.fillStyle='rgba(255,255,255,.08)';x.fillRect(i,0,1,n)}for(let i=0;i<700;i++){x.fillStyle='rgba(0,0,0,.05)';x.fillRect(Math.random()*n,Math.random()*n,3,1)}},14);
const jeans=()=>denim||=noise(128,(x,n)=>{x.fillStyle='#d4d4d4';x.fillRect(0,0,n,n);for(let i=-n;i<n*2;i+=3){x.strokeStyle='rgba(0,0,0,.12)';x.beginPath();x.moveTo(i,0);x.lineTo(i+n,n);x.stroke()}for(let i=0;i<1400;i++){const v=Math.random()<.5?255:0;x.fillStyle='rgba('+v+','+v+','+v+',.08)';x.fillRect(Math.random()*n,Math.random()*n,2,1)}},16);
const hairTex=()=>strands||=noise(128,(x,n)=>{x.fillStyle='#9a9a9a';x.fillRect(0,0,n,n);for(let i=0;i<900;i++){const v=Math.random()<.5?200:40;x.strokeStyle='rgba('+v+','+v+','+v+',.35)';const px=Math.random()*n,py=Math.random()*n;x.beginPath();x.moveTo(px,py);x.lineTo(px+Math.random()*3-1.5,py+14+Math.random()*12);x.stroke()}},6);
function material(kind,hex){
 const key=kind+':'+hex;if(matCache.has(key))return matCache.get(key);let m;const c=new THREE.Color(hex);
 if(kind==='Skin')m=new THREE.MeshPhysicalMaterial({color:c,roughness:.52,sheen:.4,sheenRoughness:.55,sheenColor:new THREE.Color(0xffb59a),bumpMap:pores(),bumpScale:.0015,clearcoat:.06,clearcoatRoughness:.6});
 else if(kind==='Lips')m=new THREE.MeshPhysicalMaterial({color:c,roughness:.34,clearcoat:.25,clearcoatRoughness:.4});
 else if(kind==='Nails')m=new THREE.MeshPhysicalMaterial({color:c,roughness:.22,clearcoat:.6});
 else if(kind==='Shirt')m=new THREE.MeshStandardMaterial({color:c,roughness:.92,map:cloth(),bumpMap:cloth(),bumpScale:.003});
 else if(kind==='Pants')m=new THREE.MeshStandardMaterial({color:c,roughness:.9,map:jeans(),bumpMap:jeans(),bumpScale:.003});
 else if(kind==='Hair'||kind==='Brows')m=new THREE.MeshPhysicalMaterial({color:c,roughness:.5,map:hairTex(),bumpMap:hairTex(),bumpScale:.002,sheen:.7,sheenRoughness:.35,sheenColor:new THREE.Color(0x8a7563)});
 else if(kind==='EyeWhite')m=new THREE.MeshPhysicalMaterial({color:0xece6dc,roughness:.15,clearcoat:1});
 else if(kind==='Iris')m=new THREE.MeshPhysicalMaterial({color:c,roughness:.2,clearcoat:1});
 else if(kind==='Pupil')m=new THREE.MeshStandardMaterial({color:0x050505,roughness:.1});
 else m=new THREE.MeshStandardMaterial({color:c});
 m.name=kind;matCache.set(key,m);return m;
}
const mul=(hex,k,r=1,g=1,b=1)=>{const c=new THREE.Color(hex);return new THREE.Color(Math.min(1,c.r*k*r),Math.min(1,c.g*k*g),Math.min(1,c.b*k*b)).getHex()};
// ---------- people ----------
let seed=11;const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);let pickM=0,pickF=0;
const live=new Set();
const HAIR=[0x0f0c0a,0x16120e,0x1e1712,0x2a1f17,0x3a2b1f,0x5e5a55,0x8d8984];
const IRIS=[0x2b1a0e,0x3a2312,0x241509,0x4a3018];
const LEGGINGS=[0xe6e0d2,0xd8ccb4,0x2b2b2e,0xf2efe8,0x8c2424,0x34445a];
export function realPerson(parent,opts={},height=1){
 const female=!!opts.hairLong;const ids=female?FEMALE:MALE;let id=opts.person||ids[(female?pickF++:pickM++)%ids.length];if(!templates.has(id))id=[...templates.keys()].find(k=>k[0]===(female?'F':'M'))||[...templates.keys()][0];
 const t=templates.get(id);if(!t)return null;
 const root=cloneSkinned(t.root);root.position.set(0,0,0);root.rotation.set(0,0,0);root.scale.set(1,1,1);
 const g=new THREE.Group();g.add(root);parent.add(g);
 const skin=opts.skin||0xb47751,hair=t.id==='M4'||t.id==='F4'?HAIR[5+Math.floor(rnd()*2)]:HAIR[Math.floor(rnd()*5)];
 const pants=t.kurta&&female?(opts.leggings??LEGGINGS[Math.floor(rnd()*LEGGINGS.length)]):(opts.pants||0x3d4748);
 const tints={Skin:skin,Lips:mul(skin,.78,1.12,.86,.86),Nails:mul(skin,1.22,1,.96,.94),Shirt:opts.shirt||0x47636b,Pants:pants,Hair:hair,Brows:hair,Iris:IRIS[Math.floor(rnd()*IRIS.length)],EyeWhite:0,Pupil:0};
 root.traverse(o=>{if(o.isMesh){o.castShadow=!/Eyes|Brows/.test(o.name);o.receiveShadow=true;const ms=(Array.isArray(o.material)?o.material:[o.material]).map(m=>{const k=Object.keys(tints).find(k=>(m.name||'').startsWith(k));return k?material(k,tints[k]):m});o.material=Array.isArray(o.material)?ms:ms[0]}});
 const bone=n=>root.getObjectByName(n);
 // virtual joints the game animates (same names and frames as the old figure)
 const hip=new THREE.Object3D();hip.position.y=.92;const head=new THREE.Object3D();
 const legs=['r','l'].map(s=>({thigh:new THREE.Object3D(),knee:new THREE.Object3D(),side:s}));
 const arms=['r','l'].map(s=>({shoulder:new THREE.Object3D(),elbow:new THREE.Object3D(),side:s}));
 const links=[];
 const link=(pivot,name)=>{const b=bone(name);if(!b)return;const r=t.rest[name],pr=t.rest[b.parent?.name]||{q:new THREE.Quaternion()};links.push({pivot,b,A:pr.q.clone().invert(),B:r.q.clone()})};
 link(hip,'pelvis');link(head,'head');for(const l of legs){link(l.thigh,'thigh_'+l.side);link(l.knee,'calf_'+l.side)}for(const a of arms){link(a.shoulder,'upperarm_'+a.side);link(a.elbow,'lowerarm_'+a.side)}
 const pelvis=bone('pelvis'),pelvisRest=pelvis?.position.clone(),rootQinv=(t.rest[pelvis?.parent?.name]?.q||new THREE.Quaternion()).clone().invert();
 // anchors: objects attached to bones but aligned with the body, for shoes, bags, glasses and caps
 const anchor=(name,pos)=>{const b=bone(name);if(!b)return null;const a=new THREE.Object3D();b.add(a);const r=t.rest[name];a.quaternion.copy(r.q).invert();a.position.copy(pos.clone().sub(r.p).applyQuaternion(r.q.clone().invert()));return a};
 const foot={r:t.rest.foot_r,l:t.rest.foot_l};
 legs.forEach(l=>{const f=foot[l.side];if(f){l.shoeAnchor=anchor('foot_'+l.side,new THREE.Vector3(f.p.x,0,f.p.z));}});
 const pr=t.rest.pelvis?.p||new THREE.Vector3(0,.92,0);
 const bagAnchor=anchor('spine_01',new THREE.Vector3(0,pr.y,0));{const ua=t.rest.upperarm_l?.p;if(bagAnchor&&ua)bagAnchor.scale.set(Math.abs(ua.x)/.214,(ua.y-pr.y)/.48,1)}
 const headAnchor=anchor('head',new THREE.Vector3(0,t.eyeC.y-.009,t.eyeC.z-.094));
 const person={g,hip,head,legs,arms,eyes:[],mouth:null,phase:rnd()*6,walk:0,opts,blender:true,real:true,headAnchor,bagAnchor,shoeMat:material('Shirt',0x323432),id:t.id,
  sync(){if(!g.visible)return;for(const L of links){_q.setFromEuler(L.pivot.rotation);L.b.quaternion.copy(L.A).multiply(_q).multiply(L.B)}
   if(pelvis){const d=new THREE.Vector3(hip.position.x,hip.position.y-.92,hip.position.z).applyQuaternion(rootQinv);pelvis.position.copy(pelvisRest).add(d)}}};
 g.scale.set(height*(opts.build||1),height,height);
 live.add(person);person.dispose=()=>live.delete(person);
 person.sync();return person;
}
// copy joint rotations onto skeletons of everyone who can be seen this frame
const _v=new THREE.Vector3();
export function syncPeople(camera){for(const p of live){if(!p.g.parent){live.delete(p);continue}let vis=true,o=p.g;while(o){if(!o.visible){vis=false;break}o=o.parent}if(!vis)continue;if(camera){p.g.getWorldPosition(_v);if(_v.distanceToSquared(camera.position)>120*120)continue}p.sync()}}

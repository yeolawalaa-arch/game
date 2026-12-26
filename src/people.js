import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {clone as cloneSkinned} from 'three/addons/utils/SkeletonUtils.js';
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js';
// Realistic people: full bodies with real hands and fingers, nails, lips, eyes, brows and hair, built from the
// CC0 MakeHuman base mesh (MPFB2) in Blender and skinned to a game skeleton. The game keeps animating the
// same simple joints as before (hip, head, thighs, knees, shoulders, elbows); each frame those joint
// rotations are copied onto the real skeleton, so every walk, run, handshake and rider pose carries over.
const VERSION='people-20261224-5';
const MALE=['M1','M2','M3','M4'],FEMALE=['F1','F2','F3','F4'];
const templates=new Map();
export async function loadPeople(){
 const loader=new GLTFLoader();loader.setMeshoptDecoder(MeshoptDecoder);
 await Promise.all([...MALE,...FEMALE].map(async id=>{try{const g=await loader.loadAsync('assets/people-v5/'+id+'.glb?v='+VERSION);const root=g.scene.getObjectByName('Person_'+id)||g.scene;templates.set(id,prepare(root,id))}catch(e){console.warn('person',id,e)}}));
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
 addPartAttribute(root);const rest=restInfo(root);
 const hd=rest.head?.p||new THREE.Vector3(0,1.55,.03);let eyeC=new THREE.Vector3(0,hd.y+.04,hd.z+.09);
 return {root,rest,id,female:id[0]==='F',kurta:['M4','F1','F3','F4'].includes(id),eyeC};
}
// ---------- materials ----------
// One material per person and one draw call: the mesh carries a part number per vertex (skin, lips, nails,
// shirt, trousers, hair, brows, eye white, iris, pupil) and the shader picks that part's colour and finish.
const ROUGH=[.52,.34,.24,.9,.86,.5,.6,.14,.2,.1];
function personMaterial(pal){
 const m=new THREE.MeshStandardMaterial({color:0xffffff,roughness:.6,metalness:0,side:THREE.DoubleSide});const cols=pal.map(h=>new THREE.Color(h));
 m.onBeforeCompile=sh=>{sh.uniforms.uPal={value:cols};sh.uniforms.uRgh={value:ROUGH};
  sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nattribute float part;\nvarying float vPart;\nvarying vec3 vHumanPos;').replace('#include <begin_vertex>','#include <begin_vertex>\nvPart=part;vHumanPos=position;');
  sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nuniform vec3 uPal[10];\nuniform float uRgh[10];\nvarying float vPart;\nvarying vec3 vHumanPos;').replace('#include <color_fragment>','#include <color_fragment>\nint pid=int(vPart+.5);vec3 pc=uPal[0];float pr=uRgh[0];for(int i=0;i<10;i++){if(i==pid){pc=uPal[i];pr=uRgh[i];}}float isCloth=float(pid==3||pid==4);float isSkin=float(pid==0);vec3 hp=vHumanPos;float weave=sin(hp.y*480.)*sin((hp.x+hp.z)*460.);float fine=sin(hp.x*240.+hp.y*116.)*sin(hp.z*275.-hp.y*133.);float aa=1.-smoothstep(.002,.016,length(fwidth(hp)));pc*=1.+isCloth*(.038*weave*aa+.025*sin(hp.x*31.+hp.z*9.))+isSkin*(.025*fine*aa+.025*sin(hp.y*18.+hp.x*8.));diffuseColor.rgb*=pc;').replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=pr;')};
 m.customProgramCacheKey=()=>'mumbai-person-2';m.name='Person';return m}
function addPartAttribute(root){root.traverse(o=>{if(o.isMesh&&o.geometry.attributes.uv1&&!o.geometry.attributes.part){const u=o.geometry.attributes.uv1,a=new Float32Array(u.count);for(let i=0;i<u.count;i++)a[i]=Math.min(9,Math.floor(u.getX(i)*16));o.geometry.setAttribute('part',new THREE.BufferAttribute(a,1));o.geometry.deleteAttribute('uv1')}})}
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
 const mat1=personMaterial(['Skin','Lips','Nails','Shirt','Pants','Hair','Brows','EyeWhite','Iris','Pupil'].map(k=>k==='EyeWhite'?0xece6dc:k==='Pupil'?0x060606:tints[k]));root.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;o.material=mat1}});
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
 const bagAnchor=anchor('spine_01',new THREE.Vector3(0,pr.y,0));{const ua=t.rest.upperarm_l?.p;if(bagAnchor&&ua)bagAnchor.scale.set(THREE.MathUtils.clamp(Math.abs(ua.x)/.214,.80,1.18),THREE.MathUtils.clamp((ua.y-pr.y)/.48,.85,1.15),1)}
 const headAnchor=anchor('head',new THREE.Vector3(0,t.eyeC.y-.009,t.eyeC.z-.094));
 const hand=t.rest.hand_r?.p;const handAnchor=hand?anchor('hand_r',hand):null;
 const person={g,hip,head,legs,arms,handAnchor,eyes:[],mouth:null,phase:rnd()*6,walk:0,opts,blender:true,real:true,headAnchor,bagAnchor,shoeMat:new THREE.MeshStandardMaterial({color:0x323432}),id:t.id,
  sync(){if(!g.visible)return;for(const L of links){_q.setFromEuler(L.pivot.rotation);L.b.quaternion.copy(L.A).multiply(_q).multiply(L.B)}
   if(pelvis){const d=new THREE.Vector3(hip.position.x,hip.position.y-.92,hip.position.z).applyQuaternion(rootQinv);pelvis.position.copy(pelvisRest).add(d)}}};
 g.scale.set(height*(opts.build||1),height,height);
 live.add(person);person.dispose=()=>live.delete(person);
 person.sync();return person;
}
// copy joint rotations onto skeletons of everyone who can be seen this frame
const _v=new THREE.Vector3();
export function syncPeople(camera){for(const p of live){if(!p.g.parent){live.delete(p);continue}let vis=true,o=p.g;while(o){if(!o.visible){vis=false;break}o=o.parent}if(!vis)continue;if(camera){p.g.getWorldPosition(_v);const d2=_v.distanceToSquared(camera.position);if(d2>90*90)continue;if(d2>28*28&&((p.tick=(p.tick||0)+1)&1))continue;const sh=d2<24*24;if(p.shadow!==sh){p.shadow=sh;p.g.traverse(o=>{if(o.isMesh&&o.material?.name==='Person')o.castShadow=sh})}}p.sync()}}

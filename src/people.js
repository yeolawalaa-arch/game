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
 addPartAttribute(root);const rest=restInfo(root);repairClothing(root,rest,id);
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
  sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nuniform vec3 uPal[10];\nuniform float uRgh[10];\nvarying float vPart;\nvarying vec3 vHumanPos;').replace('#include <color_fragment>','#include <color_fragment>\nint pid=int(vPart+.5);vec3 pc=uPal[0];float pr=uRgh[0];for(int i=0;i<10;i++){if(i==pid){pc=uPal[i];pr=uRgh[i];}}float isCloth=float(pid==3||pid==4);float isSkin=float(pid==0);vec3 hp=vHumanPos;float weave=sin(hp.y*480.)*sin((hp.x+hp.z)*460.);float fine=sin(hp.x*240.+hp.y*116.)*sin(hp.z*275.-hp.y*133.);float aa=1.-smoothstep(.002,.016,length(fwidth(hp)));float strand=sin(hp.x*740.+hp.z*90.+hp.y*24.);float clothFold=sin(hp.y*70.+hp.x*18.+hp.z*12.);pc*=1.+isCloth*(.075*weave*aa+.045*clothFold+.024*sin(hp.x*31.+hp.z*9.))+isSkin*(.035*fine*aa+.026*sin(hp.y*18.+hp.x*8.))+float(pid==5)*(.095*strand*aa+.055*sin(hp.x*90.+hp.z*65.));diffuseColor.rgb*=pc;').replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=pr;')};
 m.customProgramCacheKey=()=>'mumbai-person-4';m.name='Person';return m}
function addPartAttribute(root){root.traverse(o=>{if(o.isMesh&&o.geometry.attributes.uv1&&!o.geometry.attributes.part){const u=o.geometry.attributes.uv1,a=new Float32Array(u.count);for(let i=0;i<u.count;i++)a[i]=Math.min(9,Math.floor(u.getX(i)*16));o.geometry.setAttribute('part',new THREE.BufferAttribute(a,1));o.geometry.deleteAttribute('uv1')}})}
// Repair the open garment/body seams left by the low-poly asset export. A short
// skinned strip joins actual boundary vertices (not a floating primitive). Preserve
// their source weights and normals, so the collar and cuffs move with the original rig.
function repairClothing(root,rest,id){
 const waist=rest.pelvis?.p.y??.9;
 root.traverse(o=>{
  if(!o.isSkinnedMesh)return;
  const g=o.geometry,p=g.attributes.position,part=g.attributes.part,ix=g.index;if(!p||!part||!ix)return;
  const n=p.count,code=i=>part.getX(i)|0,point=i=>new THREE.Vector3(p.getX(i),p.getY(i),p.getZ(i));
  // Give long kurtas room around the thighs, especially on stairs and running.
  if(['M4','F1','F3','F4'].includes(id)){
   for(let i=0;i<n;i++)if(code(i)===3&&p.getY(i)<waist-.045&&Math.abs(p.getX(i))<.35){
    const amt=THREE.MathUtils.smoothstep(waist-p.getY(i),.045,.32);
    p.setX(i,p.getX(i)*(1+.09*amt));p.setZ(i,p.getZ(i)*(1+.18*amt)+Math.sign(p.getZ(i))*.023*amt);
   }
   p.needsUpdate=true;
  }
  const edges=new Map(),key=i=>[p.getX(i),p.getY(i),p.getZ(i)].map(x=>Math.round(x*20000)).join(',');
  function edge(a,b){const pa=code(a),pb=code(b);if(pa!==pb||![0,3,4].includes(pa))return;
   const x=key(a),y=key(b);if(x===y)return;const k=pa+':'+(x<y?x+'|'+y:y+'|'+x);let e=edges.get(k);if(e)e.count++;else edges.set(k,{a,b,part:pa,count:1});}
  for(let i=0;i<ix.count;i+=3){const a=ix.getX(i),b=ix.getX(i+1),c=ix.getX(i+2);edge(a,b);edge(b,c);edge(c,a)}
  const boundary=[...edges.values()].filter(e=>e.count===1),bins=new Map(),cell=.04;
  const components=new Map(),adj=new Map();let group=0;
  for(const e of boundary){const a=e.part+':'+key(e.a),b=e.part+':'+key(e.b);if(!adj.has(a))adj.set(a,[]);if(!adj.has(b))adj.set(b,[]);adj.get(a).push(b);adj.get(b).push(a)}
  for(const k of adj.keys()){if(components.has(k))continue;const stack=[k];components.set(k,++group);while(stack.length){for(const n of adj.get(stack.pop())||[]){if(!components.has(n)){components.set(n,group);stack.push(n)}}}}
  const hash=(x,y,z)=>x+','+y+','+z;
  for(const e of boundary)for(const i of [e.a,e.b]){const v=point(i),k=hash(Math.floor(v.x/cell),Math.floor(v.y/cell),Math.floor(v.z/cell));let b=bins.get(k);if(!b)bins.set(k,b=[]);b.push(i)}
  const nearest=(i,garment)=>{
   const v=point(i),x=Math.floor(v.x/cell),y=Math.floor(v.y/cell),z=Math.floor(v.z/cell);
   let winner=-1,best=(garment===3&&Math.abs(v.y-waist)<.1?.075:.049)**2;
   for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++)for(let c=-2;c<=2;c++)for(const j of bins.get(hash(x+a,y+b,z+c))||[]){
    const other=code(j);
    if(other===garment){
     const a=components.get(garment+':'+key(i)),b=components.get(garment+':'+key(j));
     if(!(garment===3&&['M4','F1','F3','F4'].includes(id)&&Math.abs(v.y-waist)<.12&&a!==b))continue;
    }
    // For waist seams allow trouser or skin; elsewhere only bridge to skin.
    if(other!==0&&Math.abs(v.y-waist)>.16)continue;
    const d=v.distanceToSquared(point(j));if(d<best){best=d;winner=j}
   }
   return winner;
  };
  const extra=[],indices=Array.from(ix.array),dup=new Map();
  function copy(i,garment){const k=i+':'+garment;if(dup.has(k))return dup.get(k);const a=n+extra.length;extra.push({i,garment});dup.set(k,a);return a}
  for(const e of boundary){
   if(e.part!==3&&e.part!==4)continue;
   // Don't stitch the bottom of a flowing kurta to leggings.
   if(e.part===3&&['M4','F1','F3','F4'].includes(id)&&Math.max(p.getY(e.a),p.getY(e.b))<waist-.18)continue;
   const a=nearest(e.a,e.part),b=nearest(e.b,e.part);if(a<0||b<0)continue;
   const i=copy(a,e.part),j=copy(b,e.part);
   if(a!==b)indices.push(e.a,i,j);indices.push(e.a,j,e.b);
  }
  if(extra.length){
   for(const [name,attr] of Object.entries(g.attributes)){
    const source=attr.isInterleavedBufferAttribute?attr.data.array:attr.array,stride=attr.isInterleavedBufferAttribute?attr.data.stride:attr.itemSize,offset=attr.isInterleavedBufferAttribute?attr.offset:0;
    const arr=new source.constructor((n+extra.length)*attr.itemSize);
    for(let i=0;i<n;i++)for(let j=0;j<attr.itemSize;j++)arr[i*attr.itemSize+j]=source[i*stride+offset+j];
    extra.forEach(({i,garment},k)=>{let dst=(n+k)*attr.itemSize,src=i*stride+offset;for(let j=0;j<attr.itemSize;j++)arr[dst+j]=name==='part'?garment:source[src+j]});
    g.setAttribute(name,new THREE.BufferAttribute(arr,attr.itemSize,attr.normalized));
   }
   g.setIndex(indices);
  }
  g.computeBoundingBox();g.computeBoundingSphere();
 });
}
const mul=(hex,k,r=1,g=1,b=1)=>{const c=new THREE.Color(hex);return new THREE.Color(Math.min(1,c.r*k*r),Math.min(1,c.g*k*g),Math.min(1,c.b*k*b)).getHex()};
// ---------- people ----------
let seed=11;const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);let pickM=0,pickF=0;
const live=new Set();
const HAIR=[0x0f0c0a,0x16120e,0x1e1712,0x2a1f17,0x3a2b1f,0x5e5a55,0x8d8984];
const IRIS=[0x2b1a0e,0x3a2312,0x241509,0x4a3018];
const LEGGINGS=[0xe6e0d2,0xd8ccb4,0x2b2b2e,0xf2efe8,0x8c2424,0x34445a];
// Two-bone inverse kinematics in model space. Solve only locomotion, never override vehicle,
 // train, lift, jumping or scripted poses. The shoe's contact point stays level with the ground.
const UP=new THREE.Vector3(0,1,0),FORWARD=new THREE.Vector3(0,0,1),X_AXIS=new THREE.Vector3(1,0,0);
const clamp=THREE.MathUtils.clamp;
function solveLeg(l,rest,pelvisQ,pelvisP,target,pitch){
 const u=l.upper,c=l.lower,f=l.foot;if(!u||!c||!f)return;
 const A=c.position.length(),B=f.position.length(),start=u.position.clone().applyQuaternion(pelvisQ).add(pelvisP);
 const footQ=new THREE.Quaternion().setFromAxisAngle(X_AXIS,pitch).multiply(rest['foot_'+l.side].q);
 const desired=target.clone().sub(l.shoeAnchor.position.clone().applyQuaternion(footQ));
 const diff=desired.clone().sub(start);let dist=diff.length();if(dist<.001)return;
 const axis=diff.multiplyScalar(1/dist);dist=clamp(dist,Math.abs(A-B)+.002,A+B-.0015);
 const end=start.clone().addScaledVector(axis,dist);
 let bend=FORWARD.clone().addScaledVector(axis,-FORWARD.dot(axis));
 if(bend.lengthSq()<1e-5)bend=UP.clone().addScaledVector(axis,-UP.dot(axis));bend.normalize();
 const along=(A*A-B*B+dist*dist)/(2*dist),off=Math.sqrt(Math.max(0,A*A-along*along));
 const knee=start.clone().addScaledVector(axis,along).addScaledVector(bend,off);
 const aim=(b,next,from,to)=>{
  const restQ=rest[b.name].q;
  const base=next.position.clone().applyQuaternion(restQ).normalize(),dir=to.clone().sub(from).normalize();
  return new THREE.Quaternion().setFromUnitVectors(base,dir).multiply(restQ);
 };
 const q1=aim(u,c,start,knee),q2=aim(c,f,knee,end);
 u.quaternion.copy(pelvisQ).invert().multiply(q1);c.quaternion.copy(q1).invert().multiply(q2);
 f.quaternion.copy(q2).invert().multiply(footQ);
}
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
 legs.forEach(l=>{const f=foot[l.side];l.upper=bone('thigh_'+l.side);l.lower=bone('calf_'+l.side);l.foot=bone('foot_'+l.side);l.footRest=l.foot?.quaternion.clone();if(f){l.footBase=new THREE.Vector3(f.p.x,0,f.p.z);l.shoeAnchor=anchor('foot_'+l.side,l.footBase);}});
 const pr=t.rest.pelvis?.p||new THREE.Vector3(0,.92,0);
 const bagAnchor=anchor('spine_01',new THREE.Vector3(0,pr.y,0));{const ua=t.rest.upperarm_l?.p;if(bagAnchor&&ua)bagAnchor.scale.set(THREE.MathUtils.clamp(Math.abs(ua.x)/.214,.80,1.18),THREE.MathUtils.clamp((ua.y-pr.y)/.48,.85,1.15),1)}
 const headAnchor=anchor('head',new THREE.Vector3(0,t.eyeC.y-.009,t.eyeC.z-.094));
 const hand=t.rest.hand_r?.p;const handAnchor=hand?anchor('hand_r',hand):null;
 const person={g,hip,head,legs,arms,handAnchor,eyes:[],mouth:null,phase:rnd()*6,walk:0,opts,blender:true,real:true,headAnchor,bagAnchor,shoeMat:new THREE.MeshStandardMaterial({color:0x323432}),id:t.id,
  sync(){if(!g.visible)return;for(const L of links){_q.setFromEuler(L.pivot.rotation);L.b.quaternion.copy(L.A).multiply(_q).multiply(L.B)}
   if(pelvis){
    const delta=new THREE.Vector3(hip.position.x,hip.position.y-.92,hip.position.z);
    pelvis.position.copy(pelvisRest).add(delta.clone().applyQuaternion(rootQinv));
    // Every frame starts from the original foot bind rotation so seated/jump poses do not inherit locomotion IK.
    for(const l of legs)if(l.footRest)l.foot.quaternion.copy(l.footRest);
    if(this.gait&&legs.every((l,i)=>Math.abs(l.thigh.rotation.x-this.gait.signature[i][0])<.0001&&Math.abs(l.knee.rotation.x-this.gait.signature[i][1])<.0001&&Math.abs(l.thigh.rotation.z)<.001)){
      const pq=(t.rest[pelvis.parent.name]?.q||new THREE.Quaternion()).clone().multiply(pelvis.quaternion),pp=t.rest.pelvis.p.clone().add(delta);
      for(let i=0;i<legs.length;i++){const l=legs[i],p=this.gait.feet[i];if(l.footBase&&l.shoeAnchor)solveLeg(l,t.rest,pq,pp,l.footBase.clone().add(new THREE.Vector3(p.x,p.y,p.z)),p.pitch)}
    }
   }}};
 g.scale.set(height*(opts.build||1),height,height);
 live.add(person);person.dispose=()=>live.delete(person);
 person.sync();return person;
}
// copy joint rotations onto skeletons of everyone who can be seen this frame
const _v=new THREE.Vector3();
export function syncPeople(camera){for(const p of live){if(!p.g.parent){live.delete(p);continue}let vis=true,o=p.g;while(o){if(!o.visible){vis=false;break}o=o.parent}if(!vis)continue;if(camera){p.g.getWorldPosition(_v);const d2=_v.distanceToSquared(camera.position);if(d2>90*90)continue;if(d2>28*28&&((p.tick=(p.tick||0)+1)&1))continue;const sh=d2<24*24;if(p.shadow!==sh){p.shadow=sh;p.g.traverse(o=>{if(o.isMesh&&o.material?.name==='Person')o.castShadow=sh})}}p.sync()}}

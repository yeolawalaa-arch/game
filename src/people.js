import * as THREE from 'three';
import {preloadV9,syncV9} from './human-v9.js';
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
 const loader=new GLTFLoader();loader.setMeshoptDecoder(MeshoptDecoder);const newer=preloadV9();
 await Promise.all([...MALE,...FEMALE].map(async id=>{try{const g=await loader.loadAsync('assets/people-v5/'+id+'.glb?v='+VERSION);const root=g.scene.getObjectByName('Person_'+id)||g.scene;templates.set(id,prepare(root,id))}catch(e){console.warn('person',id,e)}}));
 await newer;return templates.size;
}
export const peopleReady=()=>templates.size>0;
const _q=new THREE.Quaternion(),_m=new THREE.Matrix4();
function restInfo(root){
 root.updateMatrixWorld(true);const inv=new THREE.Matrix4().copy(root.matrixWorld).invert();const info={};
 root.traverse(o=>{if(o.isBone){const m=new THREE.Matrix4().multiplyMatrices(inv,o.matrixWorld),p=new THREE.Vector3(),q=new THREE.Quaternion(),s=new THREE.Vector3();m.decompose(p,q,s);info[o.name]={p,q}}});
 return info;
}
function prepare(root,id){
 addPartAttribute(root);const rest=restInfo(root);repairClothing(root,rest,id);buildFaceTargets(root);const bagFit=measureTorso(root,rest);
 const hd=rest.head?.p||new THREE.Vector3(0,1.55,.03);let eyeC=new THREE.Vector3(0,hd.y+.04,hd.z+.09);
 let faceInfo=null;root.traverse(o=>{if(o.isSkinnedMesh&&o.geometry.userData.faceInfo)faceInfo=o.geometry.userData.faceInfo});
 if(faceInfo)faceInfo.stubble=id==='M2'?.65:id==='M3'?1:id==='M4'?.45:0;
 return {root,rest,id,faceInfo,bagFit,female:id[0]==='F',kurta:['M4','F1','F3','F4'].includes(id),eyeC};
}
// ---------- materials ----------
// One material per person and one draw call: the mesh carries a part number per vertex (skin, lips, nails,
// shirt, trousers, hair, brows, eye white, iris, pupil) and the shader picks that part's colour and finish.
const ROUGH=[.72,.52,.42,.94,.9,.67,.72,.18,.24,.14];
function personMaterial(pal,info){
 const m=new THREE.MeshStandardMaterial({color:0xffffff,roughness:.6,metalness:0,side:THREE.DoubleSide});const cols=pal.map(h=>new THREE.Color(h));
 m.onBeforeCompile=sh=>{sh.uniforms.uPal={value:cols};sh.uniforms.uRgh={value:ROUGH};sh.uniforms.uMouth={value:info?.mouth||new THREE.Vector3(0,.765,.15)};sh.uniforms.uMouthWidth={value:info?.width||.033};sh.uniforms.uCollar={value:info?.collar||.68};sh.uniforms.uStubble={value:info?.stubble||0};
  sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nattribute float part;\nvarying float vPart;\nvarying vec3 vHumanPos;\nvarying vec3 vFacePos;\nvarying float vJaw;').replace('#include <begin_vertex>','#include <begin_vertex>\nvPart=part;vHumanPos=position;vJaw=0.;').replace('#include <morphtarget_vertex>','#include <morphtarget_vertex>\nvFacePos=transformed;\n#ifdef USE_MORPHTARGETS\nvJaw=morphTargetInfluences[0];\n#endif');
  sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nuniform vec3 uPal[10];\nuniform float uRgh[10];\nuniform vec3 uMouth;\nuniform float uMouthWidth,uCollar,uStubble;\nvarying float vPart;\nvarying vec3 vHumanPos;\nvarying vec3 vFacePos;\nvarying float vJaw;').replace('#include <color_fragment>','#include <color_fragment>\nint pid=int(vPart+.5);vec3 pc=uPal[0];float pr=uRgh[0];for(int i=0;i<10;i++){if(i==pid){pc=uPal[i];pr=uRgh[i];}}float isCloth=float(pid==3||pid==4);float isSkin=float(pid==0);vec3 hp=vHumanPos;float weave=sin(hp.y*480.)*sin((hp.x+hp.z)*460.);float fine=sin(hp.x*240.+hp.y*116.)*sin(hp.z*275.-hp.y*133.);float aa=1.-smoothstep(.002,.016,length(fwidth(hp)));float strand=sin(hp.x*740.+hp.z*90.+hp.y*24.);float clothFold=sin(hp.y*70.+hp.x*18.+hp.z*12.);pc*=1.+isCloth*(.075*weave*aa+.045*clothFold+.024*sin(hp.x*31.+hp.z*9.))+isSkin*(.035*fine*aa+.026*sin(hp.y*18.+hp.x*8.))+float(pid==5)*(.095*strand*aa+.055*sin(hp.x*90.+hp.z*65.));if(pid==0){\n float yy=hp.y-uMouth.y,xx=abs(hp.x-uMouth.x),zz=hp.z-uMouth.z;\n float cheek=exp(-pow((xx-uMouthWidth*1.53)/.032,2.)-pow((yy-.043)/.035,2.))*smoothstep(-.08,-.015,zz);\n float lower=exp(-pow((yy+.018)/.035,2.))*smoothstep(-.07,-.01,zz);\n float nostril=exp(-pow((xx-.016)/.011,2.)-pow((yy-.038)/.014,2.))*smoothstep(-.008,.018,zz);\n float underEye=exp(-pow((xx-.036)/.026,2.)-pow((yy-.076)/.014,2.))*smoothstep(-.08,-.02,zz);\n float grain=fract(sin(dot(floor(hp*850.),vec3(12.9898,78.233,37.719)))*43758.5453);\n pc=mix(pc,pc*vec3(1.12,.87,.80),cheek*.42);pc*=1.-underEye*.11-nostril*.12;\n pc=mix(pc,pc*vec3(.70,.75,.78),lower*uStubble*(.21+grain*.16*aa));\n pr=clamp(pr-.12*nostril-.075*cheek,.48,.86);\n } // Shade the inside of the moving mouth, instead of stretching the lower lip into a solid blob.\n if(pid==1){vec2 hole=vec2((vFacePos.x-uMouth.x)/(uMouthWidth*.68),(vFacePos.y-uMouth.y+.0035)/(.0027+vJaw*.008));float aperture=(1.-smoothstep(.62,1.08,dot(hole,hole)))*smoothstep(.08,.55,vJaw);pc=mix(pc,vec3(.042,.012,.010),aperture*.97);pr=mix(pr,.98,aperture);}\n // A continuous cloth collar conceals triangulated seams in close-up.\n if((pid==0||pid==3)&&abs(hp.x)<.17&&hp.y>uCollar-.07&&hp.y<uCollar+.013){float edge=uCollar-.004-.012*(1.-smoothstep(.025,.13,abs(hp.x)));float cloth=1.-smoothstep(edge-.002,edge+.002,hp.y);if(pid==0)pc=mix(pc,uPal[3]*.80,cloth);else pc*=1.-.14*(1.-smoothstep(.002,.010,abs(hp.y-edge)));}\n diffuseColor.rgb*=pc;').replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=pr;')};
 m.customProgramCacheKey=()=>'mumbai-person-6';m.name='Person';m.userData.outfitPalette=cols;return m}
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
  const boundary=[...edges.values()].filter(e=>e.count===1),bins=new Map(),cell=.075;
  const components=new Map(),adj=new Map();let group=0;
  for(const e of boundary){const a=e.part+':'+key(e.a),b=e.part+':'+key(e.b);if(!adj.has(a))adj.set(a,[]);if(!adj.has(b))adj.set(b,[]);adj.get(a).push(b);adj.get(b).push(a)}
  for(const k of adj.keys()){if(components.has(k))continue;const stack=[k];components.set(k,++group);while(stack.length){for(const n of adj.get(stack.pop())||[]){if(!components.has(n)){components.set(n,group);stack.push(n)}}}}
  const hash=(x,y,z)=>x+','+y+','+z;
  for(const e of boundary)for(const i of [e.a,e.b]){const v=point(i),k=hash(Math.floor(v.x/cell),Math.floor(v.y/cell),Math.floor(v.z/cell));let b=bins.get(k);if(!b)bins.set(k,b=[]);b.push(i)}
  const nearest=(i,garment)=>{
   const v=point(i),x=Math.floor(v.x/cell),y=Math.floor(v.y/cell),z=Math.floor(v.z/cell);
   let winner=-1,best=(garment===3&&Math.abs(v.y-waist)<.1?.075:.049)**2;
   for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)for(let c=-1;c<=1;c++)for(const j of bins.get(hash(x+a,y+b,z+c))||[]){
    const other=code(j);
    if(other===garment){
     const a=components.get(garment+':'+key(i)),b=components.get(garment+':'+key(j));
     if(!(garment===3&&['M4','F1','F3','F4'].includes(id)&&Math.abs(v.y-waist)<.12&&a!==b))continue;
    }
    // For waist seams allow trouser or skin; elsewhere only bridge to skin.
    if(other!==0&&Math.abs(v.y-waist)>.16)continue;
    const dx=v.x-p.getX(j),dy=v.y-p.getY(j),dz=v.z-p.getZ(j),d=dx*dx+dy*dy+dz*dz;if(d<best){best=d;winner=j}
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
// Four small, shared-per-model facial blend shapes derived from the actual lips
// and eye surfaces. Animation moves vertices before skinning; every cloned NPC
// has independent weights, without duplicating the body mesh or adding draw calls.
function buildFaceTargets(root){
 root.traverse(o=>{
  if(!o.isSkinnedMesh)return;
  const g=o.geometry,p=g.attributes.position,part=g.attributes.part;if(!p||!part)return;
  const mouth=new THREE.Box3(),eye=new THREE.Box3(),shirt=new THREE.Box3();
  for(let i=0;i<p.count;i++){const v=new THREE.Vector3(p.getX(i),p.getY(i),p.getZ(i));const code=part.getX(i)|0;if(code===1)mouth.expandByPoint(v);if(code===3)shirt.expandByPoint(v);if(code>=7&&code<=9)eye.expandByPoint(v)}
  if(mouth.isEmpty()||eye.isEmpty())return;
  const m=mouth.getCenter(new THREE.Vector3()),e=eye.getCenter(new THREE.Vector3());
  const width=(mouth.max.x-mouth.min.x)*.5,halfEye=(eye.max.y-eye.min.y)*.5;g.userData.faceInfo={mouth:m,width,collar:shirt.isEmpty()?.68:shirt.max.y};
  const arrays=Array.from({length:4},()=>new Float32Array(p.count*3));
  for(let i=0;i<p.count;i++){
   const k=i*3,code=part.getX(i)|0,x=p.getX(i),y=p.getY(i),z=p.getZ(i),dx=x-m.x,dy=y-m.y;
   if(code===0||code===1){
    const front=THREE.MathUtils.smoothstep(z,mouth.min.z-.036,mouth.min.z+.005);
    const central=1-THREE.MathUtils.smoothstep(Math.abs(dx),width*.55,width*1.8);
    const area=central*front*(1-THREE.MathUtils.smoothstep(Math.abs(dy),.015,.069));
    if(area>0){
     const split=Math.tanh(dy/.005);
     arrays[0][k+1]=area*(split<0?split*.010:split*.0035);
     arrays[0][k+2]=area*Math.min(0,split)*.003;
     arrays[1][k]=-dx*.30*area;arrays[1][k+2]=area*.007;
     const corners=THREE.MathUtils.smoothstep(Math.abs(dx),width*.3,width*.85);
     arrays[2][k]=dx*.12*area;arrays[2][k+1]=area*corners*.007;
    }
    // Upper lid follows the eyeball during a blink; bottom lid moves just a touch.
    const ax=Math.abs(x-e.x),nearEye=(1-THREE.MathUtils.smoothstep(Math.abs(ax-.034),.015,.030))*(1-THREE.MathUtils.smoothstep(Math.abs(y-e.y),halfEye*.7,halfEye*1.5))*THREE.MathUtils.smoothstep(z,eye.min.z,eye.max.z-.015);
    if(nearEye>0)arrays[3][k+1]=(e.y-y)*nearEye*.88;
   }
   if(code>=7&&code<=9){arrays[3][k+1]=(e.y-y)*.94;arrays[3][k+2]=-.0015}
  }
  g.morphTargetsRelative=true;g.morphAttributes.position=arrays.map((a,i)=>{const attr=new THREE.BufferAttribute(a,3);attr.name=['jawOpen','lipRound','smile','blink'][i];return attr});o.updateMorphTargets();
 });
}
// Measure each rig's actual dressed torso in its bind pose. The backpack,
// padding and straps use these per-model cross sections rather than one offset.
function measureTorso(root,rest){
 const waist=rest.pelvis?.p.y??.9,shoulder=rest.upperarm_l?.p||new THREE.Vector3(.19,waist+.44,0);
 const h=Math.max(.32,shoulder.y-waist),half=THREE.MathUtils.clamp(Math.abs(shoulder.x),.15,.25),points=[];
 root.updateMatrixWorld(true);
 const inv=new THREE.Matrix4().copy(root.matrixWorld).invert(),tmp=new THREE.Vector3();
 root.traverse(o=>{
  if(!o.isSkinnedMesh)return;
  const a=o.geometry.attributes.position,part=o.geometry.attributes.part;
  for(let i=0;i<a.count;i++){if(![0,3,4].includes(part?.getX(i)|0))continue;tmp.fromBufferAttribute(a,i);o.applyBoneTransform(i,tmp);tmp.applyMatrix4(o.matrixWorld).applyMatrix4(inv);
   if(tmp.y>waist-.02&&tmp.y<waist+h+.12&&Math.abs(tmp.x)<half*.98)points.push([tmp.x,tmp.y-waist,tmp.z]);
  }
 });
 const profile=[];
 for(let i=0;i<=12;i++){
  const y=h*i/12;let back=Infinity,front=-Infinity;
  for(const [x,Y,z] of points)if(Math.abs(Y-y)<h*.11&&Math.abs(x)<half*.84){back=Math.min(back,z);front=Math.max(front,z)}
  profile.push({back:Number.isFinite(back)?back:-.10,front:Number.isFinite(front)?front:.13});
 }
 // Measure anterior and posterior contact directly under each shoulder strap.
 const straps=[-1,1].map(side=>Array.from({length:13},(_,i)=>{
  const y=h*i/12,x=side*half*.58;let back=Infinity,front=-Infinity;
  for(const [X,Y,Z] of points)if(Math.abs(Y-y)<h*.12&&Math.abs(X-x)<.043){back=Math.min(back,Z);front=Math.max(front,Z)}
  return {back:Number.isFinite(back)?back:profile[i].back,front:Number.isFinite(front)?front:profile[i].front};
 }));
 const shoulders=[-1,1].map(side=>{const cx=side*half*.58,near=points.filter(([x,y])=>Math.abs(x-cx)<.026&&y>h*.82);const y=near.length?Math.max(...near.map(p=>p[1])):h+.045;const top=near.filter(p=>p[1]>y-.018);const back=top.length?Math.min(...top.map(p=>p[2])):profile[12].back;const front=top.length?Math.max(...top.map(p=>p[2])):profile[12].front;return {y,back,front}});
 return {h,half,profile,straps,shoulders};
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
// Reuse scratch vectors/quaternions across sequential solves. Previously each
// visible avatar allocated dozens of temporary objects every animation frame,
// which could produce garbage-collection spikes on mobile.
const ik={start:new THREE.Vector3(),footQ:new THREE.Quaternion(),desired:new THREE.Vector3(),anchor:new THREE.Vector3(),axis:new THREE.Vector3(),end:new THREE.Vector3(),bend:new THREE.Vector3(),knee:new THREE.Vector3(),base:new THREE.Vector3(),dir:new THREE.Vector3(),q1:new THREE.Quaternion(),q2:new THREE.Quaternion()};
function solveLeg(l,rest,pelvisQ,pelvisP,target,pitch){
 const u=l.upper,c=l.lower,f=l.foot;if(!u||!c||!f)return;
 const A=c.position.length(),B=f.position.length(),start=ik.start.copy(u.position).applyQuaternion(pelvisQ).add(pelvisP);
 const footQ=ik.footQ.setFromAxisAngle(X_AXIS,pitch).multiply(rest['foot_'+l.side].q);
 const desired=ik.desired.copy(target).sub(ik.anchor.copy(l.shoeAnchor.position).applyQuaternion(footQ));
 const axis=ik.axis.copy(desired).sub(start);let dist=axis.length();if(dist<.001)return;
 axis.multiplyScalar(1/dist);dist=clamp(dist,Math.abs(A-B)+.002,A+B-.0015);
 const end=ik.end.copy(start).addScaledVector(axis,dist);
 const bend=ik.bend.copy(FORWARD).addScaledVector(axis,-FORWARD.dot(axis));
 if(bend.lengthSq()<1e-5)bend.copy(UP).addScaledVector(axis,-UP.dot(axis));bend.normalize();
 const along=(A*A-B*B+dist*dist)/(2*dist),off=Math.sqrt(Math.max(0,A*A-along*along));
 const knee=ik.knee.copy(start).addScaledVector(axis,along).addScaledVector(bend,off);
 const aim=(out,b,next,from,to)=>{const restQ=rest[b.name].q;const base=ik.base.copy(next.position).applyQuaternion(restQ).normalize(),dir=ik.dir.copy(to).sub(from).normalize();return out.setFromUnitVectors(base,dir).multiply(restQ)};
 const q1=aim(ik.q1,u,c,start,knee),q2=aim(ik.q2,c,f,knee,end);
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
 const mat1=personMaterial(['Skin','Lips','Nails','Shirt','Pants','Hair','Brows','EyeWhite','Iris','Pupil'].map(k=>k==='EyeWhite'?0xece6dc:k==='Pupil'?0x060606:tints[k]),t.faceInfo);root.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;o.material=mat1}});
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
 const bagAnchor=anchor('spine_01',new THREE.Vector3(0,pr.y,0));
 const headAnchor=anchor('head',new THREE.Vector3(0,t.eyeC.y-.009,t.eyeC.z-.094));
 const hand=t.rest.hand_r?.p;const handAnchor=hand?anchor('hand_r',hand):null;
 const faces=[];root.traverse(o=>{if(o.isSkinnedMesh&&o.geometry.morphAttributes.position){o.updateMorphTargets();faces.push(o)}});
 const poseScratch={delta:new THREE.Vector3(),tmp:new THREE.Vector3(),pq:new THREE.Quaternion(),pp:new THREE.Vector3(),target:new THREE.Vector3()};
 const person={g,hip,head,legs,arms,v19Visual:root,setOutfit(shirt,pants){this.v9Shirt=shirt;this.v9Pants=pants;mat1.userData.outfitPalette[3].setHex(shirt);mat1.userData.outfitPalette[4].setHex(pants)},face:{jaw:0,round:0,smile:0,blink:0},faces,bagFit:t.bagFit,handAnchor,eyes:[],mouth:null,phase:rnd()*6,walk:0,opts,blender:true,real:true,headAnchor,bagAnchor,shoeMat:new THREE.MeshStandardMaterial({color:0x323432}),id:t.id,
  sync(){if(!g.visible)return;if(bagAnchor)bagAnchor.visible=!legs.every(l=>l.thigh.rotation.x<-.70&&l.knee.rotation.x>.50);for(const mesh of faces){const a=mesh.morphTargetInfluences;if(a){const active=this.useFace!==false;a[0]=active&&this.face.jaw>.006?this.face.jaw:0;a[1]=active&&this.face.round>.006?this.face.round:0;a[2]=active&&this.face.smile>.006?this.face.smile:0;a[3]=active&&this.face.blink>.006?this.face.blink:0}}for(const L of links){_q.setFromEuler(L.pivot.rotation);L.b.quaternion.copy(L.A).multiply(_q).multiply(L.B)}
   if(pelvis){
    const delta=poseScratch.delta.set(hip.position.x,hip.position.y-.92,hip.position.z);
    pelvis.position.copy(pelvisRest).add(poseScratch.tmp.copy(delta).applyQuaternion(rootQinv));
    // Every frame starts from the original foot bind rotation so seated/jump poses do not inherit locomotion IK.
    for(const l of legs)if(l.footRest)l.foot.quaternion.copy(l.footRest);
    if(this.useIK!==false&&this.gait&&legs.every((l,i)=>Math.abs(l.thigh.rotation.x-this.gait.signature[i][0])<.0001&&Math.abs(l.knee.rotation.x-this.gait.signature[i][1])<.0001&&Math.abs(l.thigh.rotation.z)<.001)){
      const pq=poseScratch.pq.identity();if(t.rest[pelvis.parent.name]?.q)pq.copy(t.rest[pelvis.parent.name].q);pq.multiply(pelvis.quaternion);const pp=poseScratch.pp.copy(t.rest.pelvis.p).add(delta);
      for(let i=0;i<legs.length;i++){const l=legs[i],p=this.gait.feet[i];if(l.footBase&&l.shoeAnchor)solveLeg(l,t.rest,pq,pp,poseScratch.target.set(l.footBase.x+p.x,l.footBase.y+p.y,l.footBase.z+p.z),p.pitch)}
    }
   }}};
 g.scale.set(height*(opts.build||1),height,height);
 live.add(person);person.dispose=()=>live.delete(person);
 person.sync();return person;
}
// copy joint rotations onto skeletons of everyone who can be seen this frame
const _v=new THREE.Vector3();
export function syncPeople(camera,mobile=false,focus=null,options={}){for(const p of live){if(!p.g.parent){live.delete(p);continue}let vis=true,o=p.g;while(o){if(!o.visible){vis=false;break}o=o.parent}if(!vis)continue;if(camera){p.g.getWorldPosition(_v);const d2=_v.distanceToSquared(camera.position);if(d2>90*90)continue;p.useIK=p===focus||d2<(mobile?22*22:30*30);p.useFace=p===focus||d2<(mobile?12*12:19*19);const stride=p===focus?1:mobile?(d2>34*34?4:d2>18*18?2:1):(d2>28*28?2:1);p.tick=(p.tick||0)+1;if(p.tick%stride)continue;const sh=d2<24*24;if(p.shadow!==sh){p.shadow=sh;p.g.traverse(o=>{if(o.isMesh&&o.material?.name==='Person')o.castShadow=sh})}}p.sync()}syncV9(live,camera,mobile,focus,options)}

import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {clone as cloneSkin} from 'three/addons/utils/SkeletonUtils.js';
// The original V19 person remains authoritative for collision, attachments, and special poses.
// Only a strictly bounded near-camera set renders the new licensed skinned characters.
const FILES={medium:'commuter_medium',low:'commuter_low',seat:'commuter_seated',male:'shopkeeper',female:'cafeowner'};
const HEIGHT={medium:1.8194896,low:1.8194896,seat:1.8194896,male:1.72,female:1.61};
const templates=new Map(),failures=[],instances=new WeakMap(),cachedActors=new Set();
const loader=new GLTFLoader(), tmp=new THREE.Vector3(),tmp2=new THREE.Vector3();
let loadPromise,stats={assets:[],failures:[],active:0,player:null,near:0};
const rootOf=p=>p.v19Visual||p.g.children.find(o=>o!==p.v9Root);
export function preloadV9(){
 if(!loadPromise)loadPromise=Promise.all(Object.entries(FILES).map(async([key,file])=>{
  try{const gltf=await loader.loadAsync('assets/people-v9/'+file+'.glb');const s=gltf.scene;
   if(!s.getObjectByName('Hips')||!gltf.animations.length)throw new Error('missing character rig');
   // In-place clips retain gait lean/bob; the existing game exclusively controls world height and translation.
   for(const clip of gltf.animations)if(clip.name==='Jump')for(const t of clip.tracks)if(t.name==='Hips.position')for(let i=1;i<t.values.length;i+=3)t.values[i]=.98734;
   s.traverse(o=>{if(o.isSkinnedMesh){o.frustumCulled=false;o.castShadow=false;o.receiveShadow=true;if(o.material?.map)o.material.map.anisotropy=2;if(o.material?.normalMap)o.material.normalMap.anisotropy=2;}});
   templates.set(key,{scene:s,clips:gltf.animations});
  }catch(e){failures.push(key);console.warn('Optional V9 character fallback:',key,e.message||e);}
 }));return loadPromise;
}
export const v9Report=()=>({...stats,assets:[...templates.keys()],failures:[...failures]});
const clothingTint=(p,mat)=>{
 const shirt=new THREE.Color(p.v9Shirt??p.opts?.shirt??0x496e65),pants=new THREE.Color(p.v9Pants??p.opts?.pants??0x313d46);
 const palette=mat.userData.v9Palette;if(palette){palette.shirt.copy(shirt);palette.pants.copy(pants);return;}
 const colors={shirt,pants};mat.userData.v9Palette=colors;mat.color.set(0xffffff);
 // Keep the textured seams and folds, while honoring the game's two wardrobe colors.
 mat.onBeforeCompile=shader=>{shader.uniforms.v9Shirt={value:colors.shirt};shader.uniforms.v9Pants={value:colors.pants};shader.vertexShader=shader.vertexShader.replace('#include <common>','#include <common>\nvarying float v9Height;').replace('#include <begin_vertex>','#include <begin_vertex>\nv9Height=position.y;');shader.fragmentShader=shader.fragmentShader.replace('#include <common>','#include <common>\nvarying float v9Height;\nuniform vec3 v9Shirt,v9Pants;').replace('#include <color_fragment>','#include <color_fragment>\ndiffuseColor.rgb*=mix(vec3(1.),mix(v9Pants,v9Shirt,smoothstep(.88,.98,v9Height)),.72);')};mat.customProgramCacheKey=()=> 'mumbai-v20-outfit-tint';
};
function make(p,key){
 const t=templates.get(key);if(!t)return null;const r=cloneSkin(t.scene),s=1.78/HEIGHT[key];r.name='V9-'+key;r.scale.setScalar(s);r.visible=false;
 const materials=[],bag=[],shoes=[];let boneCount=0;r.traverse(o=>{if(!o.isSkinnedMesh)return;boneCount=Math.max(boneCount,o.skeleton?.bones.length||0);const name=o.material?.name||'';
  if(/outfit/i.test(name)){o.material=o.material.clone();materials.push(o.material);clothingTint(p,o.material);}
  if(/backpack/i.test(name))bag.push(o);if(/^shoes$/i.test(name))shoes.push(o);o.castShadow=false;o.receiveShadow=true;
 });
 const animator=new THREE.AnimationMixer(r),actions=new Map(t.clips.map(clip=>[clip.name,animator.clipAction(clip)]));
 const hips=r.getObjectByName('Hips');r.updateMatrixWorld(true);
 // Fit branded shoes using each actual model shoe sole bounding box in bind space.
 const feet=['RightFoot','LeftFoot'].map((name,i)=>{
  const bone=r.getObjectByName(name);if(!bone)return null;const bounds=new THREE.Box3();
  for(const mesh of shoes){const a=mesh.geometry.getAttribute('position'),ix=mesh.geometry.index;
   if(!a||!ix)continue;for(let k=0;k<ix.count;k++){const j=ix.getX(k);tmp.fromBufferAttribute(a,j);if((i===0?tmp.x<0:tmp.x>=0)){tmp.applyMatrix4(mesh.matrixWorld);bounds.expandByPoint(tmp)}}}
  if(bounds.isEmpty())return null;const anchor=new THREE.Object3D();bone.add(anchor);bounds.getCenter(tmp);tmp.y=bounds.min.y;anchor.position.copy(bone.worldToLocal(tmp));anchor.quaternion.copy(bone.getWorldQuaternion(new THREE.Quaternion())).invert();return {anchor,shoe:null,source:null};
 });
 const v={r,key,actions,animator,hips,materials,bag,shoes,feet,boneCount,lastClock:null,clip:null,shirt:null,pants:null};
 p.g.add(r);return v;
}
function hide(p){const map=instances.get(p);if(!map)return;for(const v of map.values())v.r.visible=false;const old=rootOf(p);if(old)old.visible=true;}
function sourceClip(v,mode){const names={idle:'Idle',walk:'Walk',run:'Run',jump:'Jump',seat:'Sit idle (chair)',talk:'Talk with gestures'};const n=names[mode];return v.actions.has(n)?n:(v.actions.has('Idle')?'Idle':[...v.actions.keys()][0]);}
function renderV9(p,key,mode,clock,player){
 let map=instances.get(p);if(!map){map=new Map();instances.set(p,map);cachedActors.add(p)}let v=map.get(key);if(!v){v=make(p,key);if(!v){hide(p);return null}map.set(key,v)}
 for(const other of map.values())other.r.visible=other===v;const old=rootOf(p);if(old)old.visible=false;
 const clip=sourceClip(v,mode),dt=Math.max(0,Math.min(.18,clock-(v.lastClock??clock)));v.lastClock=clock;
 if(v.clip!==clip){const next=v.actions.get(clip),previous=v.actions.get(v.clip);next.reset().setEffectiveWeight(1).setLoop(mode==='jump'?THREE.LoopOnce:THREE.LoopRepeat,Infinity);next.clampWhenFinished=mode==='jump';next.play();if(previous&&previous!==next){previous.fadeOut(.16);next.fadeIn(.16)}v.clip=clip}
 const action=v.actions.get(clip),speed=p.motionSpeed||0;
 action.setEffectiveTimeScale(mode==='walk'?Math.max(.45,Math.min(1.8,speed/1.65)):mode==='run'?Math.max(.8,Math.min(1.8,speed/3.7)):mode==='jump'?action.getClip().duration/.72:1);
 v.animator.update(Math.max(dt,.001));
 v.r.position.set(0,0,0);if(mode==='seat'&&v.hips){v.r.updateMatrixWorld(true);v.hips.getWorldPosition(tmp);p.g.worldToLocal(tmp);v.r.position.set(-tmp.x,.92-tmp.y,-tmp.z)}
 if(v.shirt!==p.v9Shirt||v.pants!==p.v9Pants){for(const m of v.materials)clothingTint(p,m);v.shirt=p.v9Shirt;v.pants=p.v9Pants}
 for(const m of v.bag)m.visible=mode!=='seat'&&p.opts?.bag!==false;
 // Keep the exact V19 purchased/custom virtual sneaker geometry, including its colorway, in the V9 skeleton.
 let fitted=0;for(let i=0;i<v.feet.length;i++){const f=v.feet[i],source=p.legs[i]?.shoeAnchor?.userData.naawShoe||p.legs[i]?.knee?.userData.naawShoe;if(!f||!source)continue;
  if(f.source!==source){f.shoe?.removeFromParent();f.shoe=source.clone(true);f.shoe.position.set(0,0,0);f.shoe.scale.multiplyScalar(1/v.r.scale.x);f.shoe.traverse(o=>{if(o.isMesh)o.castShadow=false});f.anchor.add(f.shoe);f.source=source;}fitted++;
 }
 for(const m of v.shoes)m.visible=fitted!==2;
 v.r.visible=true;return {key,clip,rig:v.boneCount,shoeCount:fitted,seat:mode==='seat',bag:v.bag.some(x=>x.visible)};
}
export function syncV9(people,camera,mobile,focus,options={}){
 if(!camera||!templates.size)return;
 const hero=options.player,now=options.clock??performance.now()/1000;let active=0,near=0,player=null;
 const eligible=[];for(const p of people){if(!p.g.parent||!p.g.visible){hide(p);continue}let n=p.g,visible=true;while(n){if(!n.visible){visible=false;break}n=n.parent}if(!visible){hide(p);continue}p.g.getWorldPosition(tmp2);const d=tmp2.distanceToSquared(camera.position);if(p===hero){eligible.push({p,d,hero:true});continue}if(d<(mobile?7:13)**2&&(p===focus||p.indoor||p.id&&p.name))eligible.push({p,d,hero:false});else hide(p)}
 eligible.sort((a,b)=>Number(b.hero)-Number(a.hero)||Number(b.p===focus)-Number(a.p===focus)||a.d-b.d);
 const limit=options.lowQuality?0:mobile?1:2;
 for(const e of eligible){const p=e.p;if(e.hero){
  // Preserve proven game-specific hand/tool/eating/steering poses rather than inventing retargeting.
  if(options.special&&!options.autoSeated){hide(p);continue}
  const seated=!!options.autoSeated,mode=seated?'seat':options.jumping?'jump':p.motionSpeed>2.8?'run':p.motionSpeed>.10?'walk':'idle';
  const res=renderV9(p,seated?'seat':mobile||options.lowQuality?'low':'medium',mode,now,true);if(res){active++;player=res}
 }else if(near<limit&&!p.shake){const mode=p.motionTalking?'talk':p.motionSpeed>.1?'walk':'idle';const res=renderV9(p,p.opts?.hairLong?'female':'male',mode,now,false);if(res){active++;near++}}
 else hide(p)}
 // Retain only a few inactive NPC clones to bound long-session skinned-mesh memory.
 const cached=[...cachedActors].filter(p=>p!==hero);const cap=mobile?3:6;
 if(cached.length>cap){const stale=cached.filter(p=>![...instances.get(p).values()].some(v=>v.r.visible)).sort((a,b)=>Math.max(...[...instances.get(a).values()].map(v=>v.lastClock||0))-Math.max(...[...instances.get(b).values()].map(v=>v.lastClock||0)));for(const p of stale.slice(0,cached.length-cap)){for(const v of instances.get(p).values()){v.animator.stopAllAction();v.animator.uncacheRoot(v.r);v.r.removeFromParent();for(const mat of v.materials)mat.dispose()}instances.delete(p);cachedActors.delete(p);}}
 stats={active,near,player,cached:cachedActors.size};
}

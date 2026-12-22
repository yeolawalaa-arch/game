import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
// Blender templates are authored with reusable mesh & articulated nodes. All GLBs are same-origin.
const versions='blender-20261222-v2';
const names=['architecture','storefronts','road-cars','road-transit','rail','people-wildlife','street-props','sneaker','interior-props'];
const templates=new Map(),materials=new Map(),errors=[];
export async function loadAssets(onProgress=()=>{}){
 const loader=new GLTFLoader();let done=0;
 await Promise.all(names.map(async name=>{try{const gltf=await loader.loadAsync('assets/'+name+'.glb?v='+versions);for(const root of gltf.scene.children){root.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;if(o.material?.map)o.material.map.anisotropy=4;if(o.material?.normalMap)o.material.normalMap.anisotropy=4;}});templates.set(root.name,root)}}catch(e){errors.push(name);console.error('GLB unavailable:',name,e)}finally{onProgress(++done,names.length)}}));
 return {loaded:[...templates.keys()],errors:[...errors]};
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
export const NAAW_SHOE_COLORS=[0x1e2843,0xa83a33,0x955b3c,0x4b3470,0x4a4a26,0x48352d,0x314052,0x8f7a66,0xd9cdb6,0xc08d72];
let shoeSeed=0;
export function blenderHuman(parent,opts,phase,height){
 const g=model('Civilian',parent,0,0,0,1,0,{'Clothing tint':opts.shirt||0x47636b,'Trouser tint':opts.pants||0x3d4748,'Skin tint':opts.skin||0xb47751});
 if(!g)return null;
 const find=n=>g.getObjectByName(n);const hip=find('Hip'),head=find('Head');
 if(!hip||!head){g.removeFromParent();return null}
 const arms=[0,1].map(i=>({shoulder:find('Shoulder'+i),elbow:find('Elbow'+i)})),legs=[0,1].map(i=>({thigh:find('Thigh'+i),knee:find('Knee'+i)}));
 if(arms.some(a=>!a.shoulder||!a.elbow)||legs.some(a=>!a.thigh||!a.knee)){g.removeFromParent();return null}
 for(const [n,on] of [['LongHair',opts.hairLong],['Beard',opts.beard],['Bag',opts.bag]]){let o=find(n);if(o)o.visible=!!on}
 let shoeMat=null;g.traverse(o=>{if(o.isMesh){const cv=m=>{if(m.name.startsWith('Shoe tint')){shoeMat||=tintMaterial(m,opts.shoe??NAAW_SHOE_COLORS[(shoeSeed++)%NAAW_SHOE_COLORS.length],true);return shoeMat}return m};o.material=Array.isArray(o.material)?o.material.map(cv):cv(o.material)}});
 g.scale.set(height*(opts.build||1),height,height);
 return {g,hip,head,arms,legs,shoeMat:shoeMat||new THREE.MeshStandardMaterial({color:0x323432}),eyes:[find('EyeL'),find('EyeR')].filter(Boolean),mouth:find('Mouth'),phase,walk:0,opts,blender:true};
}
export function vehicleModel(name,parent,color){const g=model(name,parent,0,0,0,1,0,{'CarPaintTint':color});if(!g)return null;let wheels=[];g.traverse(o=>{if(!o.isMesh&&o.name.startsWith('Wheel_'))wheels.push(o)});g.userData.wheels=wheels;return g}
export function spinWheels(g,distance){for(let w of g.userData.wheels||[])w.rotation.x+=distance/.33}

import * as THREE from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
// Fold many small static meshes into one mesh per material, so the city costs a few hundred draw calls
// instead of thousands. skip(o) keeps an object (and everything under it) separate, e.g. wheels or wings.
function prep(o,inv){let g=o.geometry.clone();g.applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv,o.matrixWorld));
 for(const k of Object.keys(g.attributes))if(!['position','normal','uv'].includes(k))g.deleteAttribute(k);if(!g.attributes.normal)g.computeVertexNormals();if(!g.attributes.uv)g.setAttribute('uv',new THREE.BufferAttribute(new Float32Array(g.attributes.position.count*2),2));
 g.morphAttributes={};g.clearGroups();if(g.attributes.uv.itemSize!==2||g.attributes.position.itemSize!==3)return null;
 for(const k of ['position','normal','uv']){const a=g.attributes[k];if(a.isInterleavedBufferAttribute||a.normalized||!(a.array instanceof Float32Array)){const f=new Float32Array(a.count*a.itemSize);for(let i=0;i<a.count;i++)for(let c=0;c<a.itemSize;c++)f[i*a.itemSize+c]=a.getComponent?a.getComponent(i,c):a.array[i*a.itemSize+c];g.setAttribute(k,new THREE.BufferAttribute(f,a.itemSize))}}
 return g}
function mergeInto(root,meshes,keyOf){root.updateMatrixWorld(true);const inv=new THREE.Matrix4().copy(root.matrixWorld).invert(),bins=new Map();
 for(const o of meshes){const g=prep(o,inv);if(!g)continue;const key=keyOf(o)+(g.index?'i':'n');let b=bins.get(key);if(!b)bins.set(key,b={m:o.material,s:o.castShadow,r:o.receiveShadow,gs:[],os:[]});b.gs.push(g);b.os.push(o)}
 let made=0;for(const b of bins.values()){if(b.os.length<2)continue;const g=mergeGeometries(b.gs,false);if(!g)continue;g.computeBoundingSphere();for(const o of b.os)o.removeFromParent();const m=new THREE.Mesh(g,b.m);m.castShadow=b.s;m.receiveShadow=b.r;m.userData.noCollider=true;m.userData.merged=true;root.add(m);made++}
 return made}
const mergeable=o=>o.isMesh&&!o.isSkinnedMesh&&!o.isInstancedMesh&&!Array.isArray(o.material)&&o.geometry?.attributes?.position&&o.onBeforeRender===THREE.Object3D.prototype.onBeforeRender&&!o.userData.keepSeparate;
export function mergeGroup(root,skip=()=>false){const list=[];const visit=o=>{if(o!==root&&skip(o))return;if(mergeable(o))list.push(o);for(const c of o.children)visit(c)};visit(root);if(list.length<3)return root;
 mergeInto(root,list,o=>o.material.uuid+':'+o.castShadow+':'+o.receiveShadow);return root}
export function mergeSectors(root,exclude,size=32){const list=[];const visit=o=>{if(exclude.has(o)||o.visible===false)return;if(mergeable(o))list.push(o);for(const c of o.children)visit(c)};visit(root);
 root.updateMatrixWorld(true);const v=new THREE.Vector3();return mergeInto(root,list,o=>{o.getWorldPosition(v);return Math.floor((v.x+5000)/size)+','+Math.floor((v.z+5000)/size)+':'+o.material.uuid+':'+o.castShadow+':'+o.receiveShadow})}
// Share one material between all meshes that look the same, so they can be merged into one draw call.
export function dedupeMaterials(root,exclude=new Set(),keep=new Set()){const canon=new Map();let n=0;
 const key=m=>[m.type,m.color?.getHexString(),m.roughness,m.metalness,m.map?.uuid,m.normalMap?.uuid,m.bumpMap?.uuid,m.bumpScale,m.emissive?.getHexString(),m.emissiveIntensity,m.emissiveMap?.uuid,m.transparent,m.opacity,m.side,m.vertexColors,m.alphaTest,m.alphaMap?.uuid,m.roughnessMap?.uuid,m.depthWrite,m.flatShading,m.clearcoat,m.transmission].join('|');
 const fix=m=>{if(!m||keep.has(m)||m.onBeforeCompile!==THREE.Material.prototype.onBeforeCompile)return m;const k=key(m);const c=canon.get(k);if(c){if(c!==m)n++;return c}canon.set(k,m);return m};
 const visit=o=>{if(exclude.has(o))return;if(o.isMesh&&!o.isSkinnedMesh)o.material=Array.isArray(o.material)?o.material.map(fix):fix(o.material);for(const c of o.children)visit(c)};visit(root);return n}
// Split multi-material meshes into one mesh per material so they can join the merge too.
export function splitMultiMaterial(root,exclude=new Set()){const todo=[];const visit=o=>{if(exclude.has(o))return;if(o.isMesh&&!o.isSkinnedMesh&&!o.isInstancedMesh&&Array.isArray(o.material)&&o.geometry.groups.length)todo.push(o);for(const c of o.children)visit(c)};visit(root);
 for(const o of todo){const g=o.geometry,parts=[];for(const gr of g.groups){const m=o.material[gr.materialIndex];if(!m)continue;const ng=new THREE.BufferGeometry();
   if(g.index){for(const k in g.attributes)ng.setAttribute(k,g.attributes[k]);ng.setIndex(new THREE.BufferAttribute(g.index.array.slice(gr.start,gr.start+gr.count),1))}
   else{for(const k in g.attributes){const a=g.attributes[k];if(a.isInterleavedBufferAttribute)continue;ng.setAttribute(k,new THREE.BufferAttribute(a.array.slice(gr.start*a.itemSize,(gr.start+gr.count)*a.itemSize),a.itemSize,a.normalized))}}
   const mesh=new THREE.Mesh(ng,m);mesh.position.copy(o.position);mesh.quaternion.copy(o.quaternion);mesh.scale.copy(o.scale);mesh.castShadow=o.castShadow;mesh.receiveShadow=o.receiveShadow;mesh.userData={...o.userData};parts.push(mesh)}
  if(parts.length){const p=o.parent;parts.forEach(x=>p.add(x));p.remove(o)}}return todo.length}
// Small props do not need to cast shadows; this keeps the shadow pass light.
export function trimShadows(root,exclude=new Set(),minRadius=1.1){const v=new THREE.Vector3();root.updateMatrixWorld(true);const visit=o=>{if(exclude.has(o))return;if(o.isMesh&&o.castShadow&&!o.isInstancedMesh){if(!o.geometry.boundingSphere)o.geometry.computeBoundingSphere();o.getWorldScale(v);if(o.geometry.boundingSphere.radius*Math.max(v.x,v.y,v.z)<minRadius)o.castShadow=false}for(const c of o.children)visit(c)};visit(root)}
// The big one: fold every plain-coloured (untextured) mesh under root into a handful of meshes that carry their
// colour per vertex. Textured meshes are merged per texture. Instanced meshes are expanded and folded in too.
// Emissive or excluded materials are left alone so lights and signals can still change.
const bakedMats=new Map();
function bakedMaterial(rough,metal,transparent,opacity,side){const k=[rough,metal,transparent,opacity,side].join('|');if(!bakedMats.has(k))bakedMats.set(k,new THREE.MeshStandardMaterial({vertexColors:true,roughness:rough,metalness:metal,transparent,opacity,depthWrite:!transparent,side,name:'Baked colours'}));return bakedMats.get(k)}
const isPlain=m=>m&&!Array.isArray(m)&&(m.isMeshStandardMaterial||m.isMeshPhysicalMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshBasicMaterial)&&!m.map&&!m.alphaMap&&!m.normalMap&&!m.bumpMap&&!m.emissiveMap&&(!m.emissive||m.emissive.getHex()===0||m.emissiveIntensity===0)&&m.onBeforeCompile===THREE.Material.prototype.onBeforeCompile&&!m.vertexColors;
export function bakeMerge(root,{exclude=new Set(),keep=new Set(),plainOnly=false,instanced=true,sectorSize=0}={}){
 root.updateMatrixWorld(true);const inv=new THREE.Matrix4().copy(root.matrixWorld).invert(),bins=new Map(),done=new Set(),tmp=new THREE.Matrix4(),col=new THREE.Color();
 const add=(o,geo,mat,matrixWorld)=>{let g=geo.index?geo.toNonIndexed():geo.clone();g.applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv,matrixWorld));for(const k of Object.keys(g.attributes))if(!['position','normal','uv'].includes(k))g.deleteAttribute(k);if(!g.attributes.normal)g.computeVertexNormals();
  for(const k of ['position','normal']){const a=g.attributes[k];if(a.normalized||!(a.array instanceof Float32Array)){const f=new Float32Array(a.count*3);for(let i=0;i<a.count;i++){f[i*3]=a.getX(i);f[i*3+1]=a.getY(i);f[i*3+2]=a.getZ(i)}g.setAttribute(k,new THREE.BufferAttribute(f,3))}}
  g.morphAttributes={};g.clearGroups();let key,binMat;
  if(isPlain(mat)&&!keep.has(mat)){g.deleteAttribute('uv');const n=g.attributes.position.count,c=new Float32Array(n*3);col.copy(mat.color);for(let i=0;i<n;i++){c[i*3]=col.r;c[i*3+1]=col.g;c[i*3+2]=col.b}g.setAttribute('color',new THREE.BufferAttribute(c,3));
   const r=Math.round((mat.roughness??.8)*4)/4,mt=(mat.metalness??0)>.5?.7:0,tr=!!mat.transparent,op=tr?Math.round(mat.opacity*5)/5:1;binMat=bakedMaterial(r,mt,tr,op,mat.side);key='baked:'+binMat.uuid+':'+o.castShadow}
  else{if(plainOnly||keep.has(mat))return false;if(!g.attributes.uv)g.setAttribute('uv',new THREE.BufferAttribute(new Float32Array(g.attributes.position.count*2),2));else if(g.attributes.uv.normalized||!(g.attributes.uv.array instanceof Float32Array)){const a=g.attributes.uv,f=new Float32Array(a.count*2);for(let i=0;i<a.count;i++){f[i*2]=a.getX(i);f[i*2+1]=a.getY(i)}g.setAttribute('uv',new THREE.BufferAttribute(f,2))}binMat=mat;key='mat:'+mat.uuid+':'+o.castShadow}
  if(sectorSize){const e=matrixWorld.elements;key+=':'+Math.floor(e[12]/sectorSize)+','+Math.floor(e[14]/sectorSize)}let b=bins.get(key);if(!b)bins.set(key,b={m:binMat,s:o.castShadow,r:o.receiveShadow,gs:[]});b.gs.push(g);return true};
 const visit=o=>{if(exclude.has(o)||o.visible===false)return;
  if(o.isMesh&&!o.isSkinnedMesh&&o.geometry?.attributes?.position&&o.onBeforeRender===THREE.Object3D.prototype.onBeforeRender&&!o.userData.keepSeparate){
   if(Array.isArray(o.material)){const g=o.geometry;let ok=g.groups.length>0&&g.groups.every(gr=>{const m=o.material[gr.materialIndex];return !m||(!keep.has(m)&&(!plainOnly||isPlain(m)))});if(ok)for(const gr of g.groups){const m=o.material[gr.materialIndex];if(!m)continue;const sub=new THREE.BufferGeometry();if(g.index){for(const k in g.attributes)sub.setAttribute(k,g.attributes[k]);sub.setIndex(new THREE.BufferAttribute(g.index.array.slice(gr.start,gr.start+gr.count),1))}else{for(const k in g.attributes){const a=g.attributes[k];sub.setAttribute(k,new THREE.BufferAttribute(a.array.slice(gr.start*a.itemSize,(gr.start+gr.count)*a.itemSize),a.itemSize,a.normalized))}}if(!add(o,sub,m,o.matrixWorld))ok=false}if(ok)done.add(o)}
   else if(o.isInstancedMesh){if(!instanced||o.count>400){}else{let ok=true;for(let i=0;i<o.count;i++){o.getMatrixAt(i,tmp);if(!add(o,o.geometry,o.material,new THREE.Matrix4().multiplyMatrices(o.matrixWorld,tmp)))ok=false}if(ok)done.add(o)}}
   else if(add(o,o.geometry,o.material,o.matrixWorld))done.add(o)}
  for(const c of [...o.children])visit(c)};
 visit(root);for(const o of done)o.removeFromParent();
 let made=0;for(const b of bins.values()){const g=mergeGeometries(b.gs,false);if(!g)continue;g.computeBoundingSphere();const m=new THREE.Mesh(g,b.m);m.castShadow=b.s;m.receiveShadow=b.r;m.userData.noCollider=true;m.userData.merged=true;root.add(m);made++}
 return {merged:done.size,made}}
// Stop three.js recomputing the matrix of every still object each frame. A watchdog checks a few frozen objects
// per frame and wakes any that something moved, so nothing stays stuck.
const frozen=[];let fi=0;const _m=new THREE.Matrix4();
export function freezeStatic(root,exclude=new Set()){const walk=o=>{if(exclude.has(o))return;if(o!==root&&!o.isBone&&!o.isSkinnedMesh&&!o.isLight&&!o.isCamera&&o.matrixAutoUpdate){o.updateMatrix();o.matrixAutoUpdate=false;frozen.push(o)}for(const c of o.children)walk(c)};walk(root);return frozen.length}
export function watchFrozen(n=60){const L=frozen.length;if(!L)return;for(let k=0;k<n&&L;k++){fi=(fi+1)%frozen.length;const o=frozen[fi];if(!o||o.matrixAutoUpdate)continue;_m.compose(o.position,o.quaternion,o.scale);const a=_m.elements,b=o.matrix.elements;for(let i=0;i<16;i++)if(Math.abs(a[i]-b[i])>1e-6){o.matrixAutoUpdate=true;o.matrixWorldNeedsUpdate=true;frozen[fi]=frozen[frozen.length-1];frozen.pop();break}}}
export const frozenCount=()=>frozen.length;

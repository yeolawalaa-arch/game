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

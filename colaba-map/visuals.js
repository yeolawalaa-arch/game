import * as THREE from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {pointInPolygon} from './free-walk.js';

export function planarUV(geometry,metres=1) {
 const p=geometry.getAttribute('position'),uv=[];
 for(let i=0;i<p.count;i++)uv.push(p.getX(i)/metres,p.getZ(i)/metres);
 geometry.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
}
// Reused verified CC0 photographic source maps. The solid fallback stays playable.
export async function loadStreetMaterials(mats,renderer) {
 const loader=new THREE.TextureLoader(),jobs=[];
 for(const [name,mat,span,tint] of [['asphalt',mats.road,2.8,0x90979e],['pavers',mats.foot,3,0xc5bba7],['plaster',mats.wall,3,0xe2d9c9]]) {
  jobs.push((async()=>{const [map,normalMap,roughnessMap]=await Promise.all(['albedo','normal','roughness'].map(k=>loader.loadAsync('../assets/colaba-v22/'+name+'_'+k+'.jpg')));
   for(const t of [map,normalMap,roughnessMap]){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(1/span,1/span);t.anisotropy=Math.min(4,renderer.capabilities.getMaxAnisotropy());}
   map.colorSpace=THREE.SRGBColorSpace;mat.color.set(tint);mat.map=map;mat.normalMap=normalMap;mat.normalScale.set(.75,.75);mat.roughnessMap=roughnessMap;mat.roughness=1;mat.needsUpdate=true;if(name==='plaster'){mats.landmark.map=map;mats.landmark.normalMap=normalMap;mats.landmark.normalScale.set(.48,.48);mats.landmark.roughnessMap=roughnessMap;mats.landmark.color.set(0xc5af94);mats.landmark.needsUpdate=true;}
  })());
 }
 const results=await Promise.allSettled(jobs);return results.filter(r=>r.status==='fulfilled').length;
}
export function installLighting(scene,renderer) {
 const pmrem=new THREE.PMREMGenerator(renderer),env=new RoomEnvironment(),target=pmrem.fromScene(env,.045);
 scene.environment=target.texture;scene.environmentIntensity=.7;env.dispose();pmrem.dispose();
 // Original stylized sky gradient, no externally sourced imagery.
 const sky=new THREE.Mesh(new THREE.SphereGeometry(1100,32,16),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,uniforms:{zenith:{value:new THREE.Color(0x76b7e5)},horizon:{value:new THREE.Color(0xd7eced)},sun:{value:new THREE.Vector3(-.46,.80,.4).normalize()}},
 vertexShader:'varying vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:'uniform vec3 zenith,horizon,sun;varying vec3 ray;void main(){vec3 d=normalize(ray);float y=pow(clamp(d.y,0.,1.),.42);vec3 c=mix(horizon,zenith,y);float glow=pow(max(0.,dot(d,sun)),22.);c+=glow*vec3(.20,.12,.03);gl_FragColor=vec4(c,1.); #include <tonemapping_fragment>\n#include <colorspace_fragment>\n}'.replace(' #include','\n#include') }));
 sky.frustumCulled=false;sky.renderOrder=-100;scene.add(sky);
}
// Decorative windows and belt courses follow existing extruded footprint edges;
// they are not claimed to reproduce the real facade or enterable floor plan.
export function addIllustrativeFacades(scene,buildings){
 const windowData=[],trimData=[],beltData=[],v=new THREE.Vector3(),q=new THREE.Quaternion(),scale=new THREE.Vector3(),matrix=new THREE.Matrix4(),axis=new THREE.Vector3(0,1,0);
 let count=0;
 for(const b of buildings){
  if(b.height<3||/Gateway of India|Memorial/i.test(b.name))continue;
  const floors=Math.max(1,Math.min(14,Math.round(b.height/3.3))),floor=b.height/floors;
  for(let i=0;i<b.polygon.length;i++){
   const a=b.polygon[i],c=b.polygon[(i+1)%b.polygon.length],dx=c[0]-a[0],dz=c[1]-a[1],len=Math.hypot(dx,dz);
   if(len<2.8)continue;let nx=dz/len,nz=-dx/len;const mid=[(a[0]+c[0])/2,(a[1]+c[1])/2];
   if(pointInPolygon([mid[0]+nx*.15,mid[1]+nz*.15],b.polygon)){nx=-nx;nz=-nz}
   const yaw=Math.atan2(nx,nz),bay=Math.max(1,Math.floor(len/3.5)),spacing=len/bay;
   const at=(u,y,offset,w,h,d)=>{v.set(a[0]+dx*u+nx*offset,y,a[1]+dz*u+nz*offset);q.setFromAxisAngle(axis,yaw);scale.set(w,h,d);return matrix.compose(v,q,scale).clone()};
   for(let k=0;k<floors;k++){
    const y=(k+.55)*floor,h=Math.min(2.0,floor*.65),w=Math.min(1.75,spacing*.58);
    for(let j=0;j<bay;j++){if(count>=2600)break;const u=(j+.5)/bay;trimData.push(at(u,y,.025,w+.14,h+.14,.06));windowData.push(at(u,y,.065,w,h,.035));count++}
    if(k>0)beltData.push(at(.5,k*floor,.018,len-.12,.10,.055));
   }
  }
 }
 const put=(list,mat)=>{if(!list.length)return;const m=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),mat,list.length);list.forEach((a,i)=>m.setMatrixAt(i,a));m.instanceMatrix.needsUpdate=true;m.computeBoundingSphere();m.receiveShadow=true;scene.add(m);return m};
 put(trimData,new THREE.MeshStandardMaterial({color:0xc7bda7,roughness:.88}));
 const wm=new THREE.MeshStandardMaterial({color:0xa0b1bb,metalness:.15,roughness:.46,envMapIntensity:.38});
 const win=put(windowData,wm);if(win){const palette=[0x728c99,0x47616f,0x8ba2a8,0x354b59];for(let i=0;i<count;i++)win.setColorAt(i,new THREE.Color(palette[(i+(i>>3))%4]));win.instanceColor.needsUpdate=true;}
 put(beltData,new THREE.MeshStandardMaterial({color:0xb8afa0,roughness:.85}));return count;
}
export function makeWaterNormal(mat){
 const canvas=document.createElement('canvas');canvas.width=canvas.height=128;const ctx=canvas.getContext('2d'),im=ctx.createImageData(128,128);
 for(let y=0;y<128;y++)for(let x=0;x<128;x++){const u=x/128*Math.PI*2,v=y/128*Math.PI*2,k=(y*128+x)*4;im.data[k]=128+26*Math.cos(3*u+2*v)+12*Math.cos(8*u-4*v);im.data[k+1]=128+22*Math.cos(3*u+2*v)-12*Math.cos(8*u-4*v);im.data[k+2]=250;im.data[k+3]=255;}
 ctx.putImageData(im,0,0);const t=new THREE.CanvasTexture(canvas);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(.16,.16);mat.normalMap=t;mat.normalScale.set(.32,.32);mat.color.set(0x237f9b);mat.roughness=.48;mat.metalness=.02;mat.envMapIntensity=.24;mat.needsUpdate=true;return t;
}

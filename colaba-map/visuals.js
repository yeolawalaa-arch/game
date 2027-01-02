import * as THREE from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {photoStreetLighting} from '../src/photographic-lighting.js';
import {pointInPolygon,distanceToSegment} from './free-walk.js';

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
   map.colorSpace=THREE.SRGBColorSpace;mat.color.set(tint);mat.map=map;mat.normalMap=normalMap;mat.normalScale.set(.75,.75);mat.roughnessMap=roughnessMap;mat.roughness=1;mat.needsUpdate=true;if(name==='plaster'){mats.ground.map=map;mats.ground.normalMap=normalMap;mats.ground.normalScale.set(.19,.19);mats.ground.roughnessMap=roughnessMap;mats.ground.color.set(0x9b9e99);mats.ground.needsUpdate=true;mats.landmark.map=map;mats.landmark.normalMap=normalMap;mats.landmark.normalScale.set(.48,.48);mats.landmark.roughnessMap=roughnessMap;mats.landmark.color.set(0xc5af94);mats.landmark.needsUpdate=true;}
  })());
 }
 const results=await Promise.allSettled(jobs);return results.filter(r=>r.status==='fulfilled').length;
}
export function installLighting(scene,renderer) {
 const pmrem=new THREE.PMREMGenerator(renderer),env=new RoomEnvironment(),target=pmrem.fromScene(env,.045);
 scene.environment=target.texture;scene.environmentIntensity=.7;env.dispose();pmrem.dispose();
 const ready=photoStreetLighting(renderer,'../assets/visual-v29/wide_street_02_1k.hdr').then(photo=>{if(!photo)return false;scene.environment=photo.texture;scene.environmentIntensity=.52;target.dispose();return true});
 // Original stylized sky gradient, no externally sourced imagery.
 const sky=new THREE.Mesh(new THREE.SphereGeometry(1900,32,16),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,uniforms:{zenith:{value:new THREE.Color(0x76b7e5)},horizon:{value:new THREE.Color(0xd7eced)},sun:{value:new THREE.Vector3(-.46,.80,.4).normalize()}},
 vertexShader:'varying vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:'uniform vec3 zenith,horizon,sun;varying vec3 ray;void main(){vec3 d=normalize(ray);float y=pow(clamp(d.y,0.,1.),.42);vec3 c=mix(horizon,zenith,y);float glow=pow(max(0.,dot(d,sun)),22.);c+=glow*vec3(.20,.12,.03);gl_FragColor=vec4(c,1.); #include <tonemapping_fragment>\n#include <colorspace_fragment>\n}'.replace(' #include','\n#include') }));
 sky.frustumCulled=false;sky.renderOrder=-100;scene.add(sky);return ready;
}
// Decorative windows and belt courses follow existing extruded footprint edges;
// they are not claimed to reproduce the real facade or enterable floor plan.
export function addIllustrativeFacades(scene,buildings){
 const windowData=[],trimData=[],beltData=[],sills=[],lintels=[],mullions=[],balconies=[],railings=[],roofCornices=[],v=new THREE.Vector3(),q=new THREE.Quaternion(),scale=new THREE.Vector3(),matrix=new THREE.Matrix4(),axis=new THREE.Vector3(0,1,0);
 let count=0,bCount=0;const lowDetail=innerWidth<850,balconyLimit=lowDetail?95:200;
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
    for(let j=0;j<bay;j++){
     if(count>=2600)break;const u=(j+.5)/bay;
     trimData.push(at(u,y,.025,w+.18,h+.20,.09));windowData.push(at(u,y,.071,w,h,.035));
     sills.push(at(u,y-h*.5-.065,.13,w+.28,.09,.22));lintels.push(at(u,y+h*.5+.075,.085,w+.26,.10,.14));
     if(!lowDetail||count%2===0){mullions.push(at(u,y,.107,.045,h,.036));mullions.push(at(u,y+h*.05,.107,w,.045,.036));}
     // Bounded high-floor balconies; decorative, no fake accessible doors.
     if(k>0&&floor*k>3&&bCount<balconyLimit&&spacing>2.8&&((b.osm_id+i*13+j*3)%7===0)&&!/Gateway|Memorial|Churchgate railway/i.test(b.name)){
      const base=k*floor+.10,bw=Math.min(2.25,spacing*.76),d=.68;
      balconies.push(at(u,base,d*.5+.02,bw,.15,d));
      railings.push(at(u,base+.85,d,bw,.055,.055));
      for(let r=0;r<6;r++){const du=((r/5)-.5)*bw/len;railings.push(at(u+du,base+.425,d,.035,.83,.035));}
      bCount++;
     }
     count++;
    }
    if(k===floors-1)roofCornices.push(at(.5,b.height-.12,.11,len-.12,.24,.22));
    if(k>0)beltData.push(at(.5,k*floor,.018,len-.12,.10,.055));
   }
  }
 }
 const put=(list,mat)=>{if(!list.length)return;const m=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),mat,list.length);list.forEach((a,i)=>m.setMatrixAt(i,a));m.instanceMatrix.needsUpdate=true;m.computeBoundingSphere();m.receiveShadow=true;scene.add(m);return m};
 put(trimData,new THREE.MeshStandardMaterial({color:0xc7bda7,roughness:.88}));
 const wm=new THREE.MeshPhysicalMaterial({color:0x8eacbc,metalness:.33,roughness:.23,clearcoat:.45,clearcoatRoughness:.14,envMapIntensity:.85});
 const win=put(windowData,wm);if(win){const palette=[0x728c99,0x47616f,0x8ba2a8,0x354b59];for(let i=0;i<count;i++)win.setColorAt(i,new THREE.Color(palette[(i+(i>>3))%4]));win.instanceColor.needsUpdate=true;}
 put(beltData,new THREE.MeshStandardMaterial({color:0xb8afa0,roughness:.85}));
 const stone=new THREE.MeshStandardMaterial({color:0xbcb4a3,roughness:.83});const metal=new THREE.MeshStandardMaterial({color:0x373c40,roughness:.58,metalness:.45});put([...sills,...lintels,...balconies,...roofCornices],stone);put([...mullions,...railings],metal);scene.userData.facadeDetails={windows:count,sills:sills.length,lintels:lintels.length,mullions:mullions.length,balconies:bCount,railings:railings.length,cornices:roofCornices.length};return count;
}
export function makeWaterNormal(mat){
 const canvas=document.createElement('canvas');canvas.width=canvas.height=128;const ctx=canvas.getContext('2d'),im=ctx.createImageData(128,128);
 for(let y=0;y<128;y++)for(let x=0;x<128;x++){const u=x/128*Math.PI*2,v=y/128*Math.PI*2,k=(y*128+x)*4;im.data[k]=128+26*Math.cos(3*u+2*v)+12*Math.cos(8*u-4*v);im.data[k+1]=128+22*Math.cos(3*u+2*v)-12*Math.cos(8*u-4*v);im.data[k+2]=250;im.data[k+3]=255;}
 ctx.putImageData(im,0,0);const t=new THREE.CanvasTexture(canvas);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(.16,.16);mat.normalMap=t;mat.normalScale.set(.32,.32);mat.color.set(0x23576a);mat.roughness=.27;mat.metalness=.03;mat.envMapIntensity=.65;mat.needsUpdate=true;return t;
}


// Illustrative furniture, not surveyed street furniture. Every placement is
// deliberately outside mapped road/path corridors, footprints and the sea.
export function installStreetDetail(scene,geo,network){
 const [x0,z0,x1,z1]=geo.bounds_m,small=innerWidth<850,limit=small?28:56;
 const roadSegments=geo.roads.flatMap(r=>r.segments.map(([a,b])=>({a,b,w:r.width})));
 const polys=[...geo.buildings.map(b=>b.polygon),...(geo.sea?.length>2?[geo.sea]:[])];
 const placed=[],poles=[],arms=[],fixtures=[],bases=[],benches=[],benchLegs=[];
 const safe=p=>p[0]>x0+1.5&&p[0]<x1-1.5&&p[1]>z0+1.5&&p[1]<z1-1.5&&!network.canWalk(p)
   &&!polys.some(poly=>pointInPolygon(p,poly)||poly.some((a,i)=>distanceToSegment(p,a,poly[(i+1)%poly.length]).distance<.72))
   &&!roadSegments.some(s=>distanceToSegment(p,s.a,s.b).distance<s.w*.5+.46);
 const M=(p,y,sx,sy,sz,angle=0)=>new THREE.Matrix4().compose(new THREE.Vector3(p[0],y,p[1]),new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,1,0),angle),new THREE.Vector3(sx,sy,sz));
 for(const road of geo.roads.filter(r=>['footway','pedestrian','path','primary','secondary','tertiary'].includes(r.class))){
  for(const [a,b] of road.segments){
   if(placed.length>=limit)break;
   const dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz);
   if(len<10)continue;
   const angle=Math.atan2(dx,dz),nx=dz/len,nz=-dx/len;
   for(let m=6;m<len-2&&placed.length<limit;m+=22){
    for(const sign of [1,-1]){
     const u=m/len,off=road.width/2+1.1,p=[a[0]+dx*u+nx*off*sign,a[1]+dz*u+nz*off*sign];
     if(!safe(p)||placed.some(q=>Math.hypot(q[0]-p[0],q[1]-p[1])<14))continue;
     placed.push(p);
     const shoulder=Math.atan2(nx*sign,nz*sign);
     poles.push(M(p,2.42,.065,4.64,.065));bases.push(M(p,.14,.28,.28,.28));
     arms.push(M([p[0]-nx*sign*.38,p[1]-nz*sign*.38],4.67,.065,.065,.8,shoulder));
     fixtures.push(M([p[0]-nx*sign*.76,p[1]-nz*sign*.76],4.62,.23,.10,.43,shoulder));
     // On wide shoulder only, modest public bench outside the route.
     if(placed.length%5===0&&['footway','pedestrian','path'].includes(road.class)){
      const q=[p[0]+nx*sign*.85,p[1]+nz*sign*.85],back=[q[0]+nx*sign*.18,q[1]+nz*sign*.18];
      if(safe(q)&&safe([q[0]+dx/len*.72,q[1]+dz/len*.72])&&safe([q[0]-dx/len*.72,q[1]-dz/len*.72])){
       benches.push(M(q,.46,.44,.07,1.45,angle),M(back,.77,.065,.36,1.45,angle));
       for(const side of [-1,1])benchLegs.push(M([q[0]+dx/len*.53*side,q[1]+dz/len*.53*side],.22,.12,.44,.13,angle));
      }
     }
     break;
    }
   }
  }
 }
 const inst=(list,geometry,material)=>{if(!list.length)return;const mesh=new THREE.InstancedMesh(geometry,material,list.length);list.forEach((m,i)=>mesh.setMatrixAt(i,m));mesh.instanceMatrix.needsUpdate=true;mesh.computeBoundingSphere();mesh.receiveShadow=true;scene.add(mesh)};
 const metal=new THREE.MeshStandardMaterial({color:0x4b5052,metalness:.55,roughness:.47}),stone=new THREE.MeshStandardMaterial({color:0x77766c,roughness:.9}),light=new THREE.MeshStandardMaterial({color:0xdde0d4,roughness:.3,metalness:.15}),wood=new THREE.MeshStandardMaterial({color:0x64503a,roughness:.79});
 inst(poles,new THREE.CylinderGeometry(1,1,1,8),metal);inst([...bases],new THREE.BoxGeometry(1,1,1),stone);inst([...arms,...benchLegs],new THREE.BoxGeometry(1,1,1),metal);inst(fixtures,new THREE.BoxGeometry(1,1,1),light);inst(benches,new THREE.BoxGeometry(1,1,1),wood);
 return {lights:placed.length,benches:benches.length/2,clearance:placed.every(safe)};
}

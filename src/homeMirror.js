import * as THREE from 'three';
import {Reflector} from 'three/addons/objects/Reflector.js';
// Actual planar render, at most one small target in the visible apartment.
// Keep the avatar visible for the reflection pass even in first-person camera mode.
export function installHomeMirrors(world,phone){
 const pos=new THREE.Vector3(),camPos=new THREE.Vector3();
 for(const s of world.stores){
  const a=s.room?.mirrorAnchor;if(!a)continue;
  const m=new Reflector(new THREE.PlaneGeometry(.56,.70),{color:0xbec8c8,textureWidth:phone?144:224,textureHeight:phone?180:280,multisample:0,clipBias:.003});
  m.name='Working washbasin mirror';m.position.set(a.x,a.y,a.z);m.userData.noCollider=true;m.userData.reflections=0;s.room.group.add(m);s.room.mirror=m;
  const update=m.onBeforeRender;let last=-Infinity;
  m.onBeforeRender=function(renderer,scene,camera,...rest){
   // Only render a facing, nearby mirror in the currently occupied apartment.
   if(world.indoor!==s)return;
   pos.setFromMatrixPosition(m.matrixWorld);camPos.setFromMatrixPosition(camera.matrixWorld);
   if(camPos.z<=pos.z||camPos.distanceToSquared(pos)>36)return;
   const now=performance.now();if(now-last<(phone?125:80))return;last=now;
   const avatar=world.player.g,visible=avatar.visible,shadow=renderer.shadowMap.needsUpdate;
   try{avatar.visible=true;renderer.shadowMap.needsUpdate=false;update.call(this,renderer,scene,camera,...rest);m.userData.reflections++}
   finally{avatar.visible=visible;renderer.shadowMap.needsUpdate=shadow}
  };
 }
}

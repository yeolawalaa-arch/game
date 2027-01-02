import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';

// Mid-Engine Sports Coupe by Vinish.Dev, CC BY 4.0.
// This optional near-player asset stays within the existing collision envelope.
// Four steer/spin pivots wrap the original left/right wheel nodes without
// overwriting their authored mirrored orientation.
let template=null;
export async function loadSportsCoupe(){
 if(!template)template=await new GLTFLoader().loadAsync('../assets/visual-v29/mid-engine-sports-coupe.glb');
 const model=template.scene.clone(true),root=new THREE.Group();
 model.updateMatrixWorld(true);
 const original=new THREE.Box3().setFromObject(model),size=original.getSize(new THREE.Vector3()),center=original.getCenter(new THREE.Vector3());
 if(!Number.isFinite(size.x)||size.x<1||size.z<3)throw Error('Invalid sports coupe dimensions');
 const scale=Math.min(1,2.02/size.x,4.40/size.z);
 model.scale.setScalar(scale);model.position.set(-center.x*scale,-original.min.y*scale,-center.z*scale);root.add(model);
 const wheels=[],spin=[],fronts=[];
 for(const name of ['Wheel_FL','Wheel_FR','Wheel_RL','Wheel_RR']){
  const originalWheel=model.getObjectByName(name);if(!originalWheel||!originalWheel.parent)throw Error('Missing sports coupe wheel '+name);
  const parent=originalWheel.parent,pivot=new THREE.Group(),spinner=new THREE.Group();
  pivot.name=name+'_Steer';pivot.position.copy(originalWheel.position);spinner.name=name+'_Spin';originalWheel.position.set(0,0,0);
  parent.add(pivot);pivot.add(spinner);spinner.add(originalWheel);wheels.push(pivot);spin.push(spinner);if(name.startsWith('Wheel_F'))fronts.push(pivot);
 }
 let updateInstruments=null;model.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;
  if(o.material?.name==='Glass'){o.material=o.material.clone();o.material.transparent=true;o.material.opacity=.32;o.material.depthWrite=false;o.material.roughness=.12}
  if(o.material?.name?.startsWith('Paint_')){o.material=o.material.clone();o.material.roughness=.23;o.material.metalness=.52}
  if(o.material?.name==='Screens'&&o.material.map?.image){
   const original=o.material.map,canvas=document.createElement('canvas');canvas.width=canvas.height=1024;
   const ctx=canvas.getContext('2d'),drawBase=()=>ctx.drawImage(original.image,0,0,1024,1024);
   const map=new THREE.CanvasTexture(canvas);map.colorSpace=original.colorSpace;map.flipY=original.flipY;map.wrapS=original.wrapS;map.wrapT=original.wrapT;
   o.material=o.material.clone();o.material.map=map;o.material.emissiveMap=map;
   let last='';updateInstruments=(speed,gear,metres)=>{
    const key=speed+'|'+gear+'|'+Math.floor(metres);if(last===key)return;last=key;drawBase();ctx.textAlign='center';ctx.textBaseline='middle';
    const text=(content,x,y,w,h,font,color='#eff6f8',fill='#0b0d10')=>{ctx.fillStyle=fill;ctx.fillRect(x-w/2,y-h/2,w,h);ctx.fillStyle=color;ctx.font=font;ctx.fillText(content,x,y)};
    text(String(speed),256,99,56,56,'bold 52px sans-serif');text(gear,256,192,52,34,'bold 27px sans-serif','#6bd6f4','#132234');
    text(String(speed),80,634,90,58,'bold 52px sans-serif');text(gear,257,697,26,32,'bold 27px sans-serif','#e7d349');text(String(speed),640,621,102,75,'bold 68px sans-serif');
    text(gear,895,696,140,32,'bold 27px sans-serif','#70d9ef');
    text(Math.floor(metres)+' m',926,212,158,48,'bold 25px sans-serif','#e7f4f8','#0c1116');map.needsUpdate=true;
   };
   updateInstruments(0,'D',0);
  }
 }});
 const steering=model.getObjectByName('Steering_Wheel');
 root.userData={updateInstruments,steering,assetName:'Vinish Mid-Engine Sports Coupe',source:'vinish.dev CC BY 4.0',wheels,wheelSpinners:spin,frontWheelPivots:fronts,wheelRadius:.34*scale,wheelbase:2.64*scale,seat:[.35*scale+model.position.x,.35*scale+model.position.y-.92,-.16*scale+model.position.z],eye:[.35*scale+model.position.x,.94*scale+model.position.y,-.16*scale+model.position.z],scale,bounds:[size.x*scale/2,size.z*scale/2]};
 if(root.userData.bounds[0]>1.02||root.userData.bounds[1]>2.22)throw Error('Sports coupe outside existing collision envelope');
 return root;
}

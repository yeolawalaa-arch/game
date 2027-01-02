import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {loadSportsCoupe} from './sports-coupe.js';
import {detailedVehicle} from '../src/vehicle-detail.js';
import {createDriveNetwork,makeDrive,shiftDrive,stepDrive,parkWalkPoint} from './drive-network.js';
import {createWalkNetwork} from './free-walk.js';
import {createStreetCitizens} from './street-citizens.js';
import {planarUV,loadStreetMaterials,installLighting,addIllustrativeFacades,makeWaterNormal,installStreetDetail} from './visuals.js';
const $=id=>document.getElementById(id);const isMarine=location.pathname.includes('/marine-map/');const geo=await fetch(isMarine?'./data/marine-geo.json':'./data/colaba-geo.json').then(r=>{if(!r.ok)throw Error('Map data unavailable');return r.json()});
const network=createWalkNetwork(geo),embedToken=new URLSearchParams(location.hash.slice(1)).get('mumbai-embed'),embedded=!!embedToken&&window.parent!==window;
function notifyParent(type){if(embedded)window.parent.postMessage({namespace:'mumbai-colaba-v1',token:embedToken,type},location.origin)}
document.body.tabIndex=-1;
const driveNetwork=createDriveNetwork(geo,1.02,2.22);
const [x0,z0,x1,z1]=geo.bounds_m;const span=Math.max(x1-x0,z1-z0);const scene=new THREE.Scene();scene.background=new THREE.Color(0x8eb8cc);scene.fog=new THREE.FogExp2(0xa5bdc8,0.00056);
const renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});renderer.setPixelRatio(Math.min(devicePixelRatio,1.65));renderer.setSize(innerWidth,innerHeight);renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.12;$('scene').appendChild(renderer.domElement);
const citizens=createStreetCitizens(scene,geo,network,innerWidth<850);
const camera=new THREE.PerspectiveCamera(53,innerWidth/innerHeight,8,3000);const hemi=new THREE.HemisphereLight(0xdcefff,0x776759,1.70);scene.add(hemi);const sun=new THREE.DirectionalLight(0xffe3be,2.10);sun.position.set(-250,480,260);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-390,right:390,top:390,bottom:-390,near:1,far:1000});sun.shadow.bias=-.00015;scene.add(sun,sun.target);let photoReflectionReady=false;installLighting(scene,renderer).then(ok=>photoReflectionReady=ok);
const mats={ground:new THREE.MeshStandardMaterial({color:0x8e9686,roughness:1}),sea:new THREE.MeshStandardMaterial({color:0x1a7186,roughness:.38,metalness:.08}),road:new THREE.MeshStandardMaterial({color:0x444c52,roughness:.93}),foot:new THREE.MeshStandardMaterial({color:0xc1b59f,roughness:1}),marking:new THREE.MeshBasicMaterial({color:0xcac3ad}),building:new THREE.MeshStandardMaterial({color:0xbfb2a0,roughness:.9}),landmark:new THREE.MeshStandardMaterial({color:0xd2a46c,roughness:.86}),wall:new THREE.MeshStandardMaterial({color:0x8b8174,roughness:.92}),route:new THREE.MeshBasicMaterial({color:0x36eac3,transparent:true,opacity:.77,depthWrite:false}),dark:new THREE.MeshStandardMaterial({color:0x1c303d,roughness:.7})};
function meshPlane(poly,y,mat){const shape=new THREE.Shape();poly.forEach((p,i)=>i===0?shape.moveTo(p[0],-p[1]):shape.lineTo(p[0],-p[1]));shape.closePath();const g=new THREE.ShapeGeometry(shape);g.rotateX(-Math.PI/2);planarUV(g);const m=new THREE.Mesh(g,mat);m.position.y=y;m.receiveShadow=true;scene.add(m);return m;}
meshPlane([[x0,z0],[x1,z0],[x1,z1],[x0,z1]],-.10,mats.ground);if(geo.sea.length>=3)meshPlane(geo.sea,.015,mats.sea);
function roadMesh(mat,segments){let v=[];for(const {a,b,width,y} of segments){let dx=b[0]-a[0],dz=b[1]-a[1],d=Math.hypot(dx,dz);if(d<.01)continue;let nx=-dz/d*width/2,nz=dx/d*width/2,p=[a[0]+nx,y,a[1]+nz],q=[b[0]+nx,y,b[1]+nz],r=[b[0]-nx,y,b[1]-nz],s=[a[0]-nx,y,a[1]-nz];v.push(...p,...q,...r,...p,...r,...s)}const geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.Float32BufferAttribute(v,3));geometry.computeVertexNormals();planarUV(geometry);const m=new THREE.Mesh(geometry,mat);m.material.side=THREE.DoubleSide;m.receiveShadow=true;scene.add(m);return m}
const foot=new Set(['footway','path','steps','pedestrian']),roads=[],paths=[],lines=[];for(const r of geo.roads){for(const [a,b] of r.segments){const isFoot=foot.has(r.class);(isFoot?paths:roads).push({a,b,width:r.width,y:isFoot ? .12 : .08});if(!isFoot&&['primary','secondary','tertiary'].includes(r.class)&&r.width>=7){const n=Math.hypot(b[0]-a[0],b[1]-a[1]);for(let i=1;i+2<n;i+=9){const t=i/n,end=(i+3)/n;lines.push({a:[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],b:[a[0]+(b[0]-a[0])*end,a[1]+(b[1]-a[1])*end],width:.16,y:.15})}}}}roadMesh(mats.road,roads);roadMesh(mats.foot,paths);roadMesh(mats.marking,lines);
function extrude(b){const shape=new THREE.Shape();b.polygon.forEach((p,i)=>i===0?shape.moveTo(p[0],-p[1]):shape.lineTo(p[0],-p[1]));shape.closePath();const g=new THREE.ExtrudeGeometry(shape,{depth:b.height,bevelEnabled:false,curveSegments:1});g.rotateX(-Math.PI/2);const notable=b.name.includes('Gateway')||b.name.includes('Taj Mahal');const m=new THREE.Mesh(g,[notable?mats.landmark:mats.building,notable?mats.landmark:mats.wall]);m.castShadow=true;m.receiveShadow=true;m.userData.osm_id=b.osm_id;scene.add(m)}geo.buildings.forEach(extrude);const facadeWindows=addIllustrativeFacades(scene,geo.buildings),waterNormal=makeWaterNormal(mats.sea),streetDetail=installStreetDetail(scene,geo,network);let streetMaterials=0;loadStreetMaterials(mats,renderer).then(n=>streetMaterials=n);
function sprite(text,scale=1){const c=document.createElement('canvas');c.width=512;c.height=112;let x=c.getContext('2d');x.fillStyle='#0d2b37';x.strokeStyle='#f6d28b';x.lineWidth=4;x.beginPath();x.roundRect(5,5,502,102,18);x.fill();x.stroke();x.fillStyle='#f5e4bd';x.font='bold 37px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(text,256,56,474);let t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;let s=new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true,depthTest:false}));s.scale.set(64*scale,14*scale,1);s.renderOrder=20;return s}
const poiMarkers=[];for(const p of geo.poi){if(!(isMarine?['Hotel Marine Plaza','Churchgate railway station','Eros Cinema','InterContinental Marine Drive, Mumbai']:['Gateway of India','Taj Mahal Palace','Shivaji Maharaj Statue','INS Vikrant Memorial']).includes(p.name))continue;const mark=new THREE.Mesh(new THREE.CylinderGeometry(.7,.7,5,10),new THREE.MeshStandardMaterial({color:0xf6b747}));mark.position.set(p.pos[0],2.5,p.pos[1]);scene.add(mark);const s=sprite(p.name,p.name.includes('Gateway')?1.1:.84);s.position.set(p.pos[0],p.name.includes('Gateway')?31:p.name.includes('Taj Mahal')?27:12,p.pos[1]);scene.add(s);poiMarkers.push(s)}
const marker=new THREE.Group();let body=new THREE.Mesh(new THREE.CapsuleGeometry(.34,1.1,6,10),new THREE.MeshStandardMaterial({color:0x25bdab,roughness:.7}));body.position.y=.9;body.castShadow=true;marker.add(body);let head=new THREE.Mesh(new THREE.SphereGeometry(.21,12,8),new THREE.MeshStandardMaterial({color:0x735044,roughness:.65}));head.position.y=1.73;marker.add(head);let dot=new THREE.Mesh(new THREE.CylinderGeometry(3,3,.12,24),new THREE.MeshBasicMaterial({color:0x5be2d3,transparent:true,opacity:.75}));dot.position.y=.16;marker.add(dot);scene.add(marker);
let walker=null,walkerMixer=null,walkerActions=null,walkerClip=null,walkerBones=0;
const walkerAsset=innerWidth<850?'commuter_low':'commuter_medium';
new GLTFLoader().loadAsync('../assets/people-v9/'+walkerAsset+'.glb').then(g=>{
 const hips=g.scene.getObjectByName('Hips'),idle=g.animations.find(a=>a.name==='Idle'),walk=g.animations.find(a=>a.name==='Walk');
 if(!hips||!idle||!walk)throw Error('Walker rig incomplete');
 walker=g.scene;walker.scale.setScalar(1.78/1.8194896);walker.traverse(o=>{if(o.isSkinnedMesh){o.frustumCulled=false;o.castShadow=true;o.receiveShadow=true;walkerBones=Math.max(walkerBones,o.skeleton.bones.length);}});
 marker.add(walker);body.visible=head.visible=false;walkerMixer=new THREE.AnimationMixer(walker);walkerActions={Idle:walkerMixer.clipAction(idle),Walk:walkerMixer.clipAction(walk)};walkerActions.Idle.play();walkerClip='Idle';
 }).catch(e=>console.warn('Optional skinned Colaba walker unavailable',e.message));
function animateWalker(dt,moving){if(!walkerMixer)return;const desired=moving?'Walk':'Idle';if(walkerClip!==desired){let n=walkerActions[desired],o=walkerActions[walkerClip];n.reset().setEffectiveWeight(1).play();if(o){o.fadeOut(.15);n.fadeIn(.15)}walkerClip=desired;}walkerActions[desired].setEffectiveTimeScale(desired==='Walk'?(walkMode==='free'?1.27:Math.min(2,Number($('speed').value))):1);walkerMixer.update(dt);}
let routeGroup=new THREE.Group(),streetRouteGroup=new THREE.Group();scene.add(routeGroup,streetRouteGroup);streetRouteGroup.visible=false;let route=[],total=0,walked=0,active=false,currentSegment=0,mode='overview',renderCount=0,walkMode='route',freeDistance=0,freeStart=null,lastFreeMessage=0,freeCameraYaw=0;
const freeKeys=new Set(),freeTouches=new Map(),driveKeys=new Set(),driveTouches=new Map();function clearFree(){freeKeys.clear();freeTouches.clear();driveKeys.clear();driveTouches.clear()};let car=null,carKind='suv',carLoading=false,drive=null,driveView='chase',driverMixer=null,driverReady=false,driverLoading=false,driveMessage='',lastDriveBlock=0,wheelSpin=0;const graph=geo.graph.nodes;const adj=new Map();for(const [a,b,w,n] of geo.graph.edges){if(!adj.has(a))adj.set(a,[]);if(!adj.has(b))adj.set(b,[]);adj.get(a).push([b,w,n]);adj.get(b).push([a,w,n])}
function shortest(a,b){let D=new Map([[a,0]]),prev=new Map(),open=new Set([a]);while(open.size){let u=[...open].reduce((p,v)=>D.get(p)<=D.get(v)?p:v);open.delete(u);if(u===b){let ids=[u],names=[];while(prev.has(u)){let [p,n]=prev.get(u);ids.unshift(p);names.unshift(n);u=p}return {ids,names,length:D.get(b)}}for(const [v,w,n] of adj.get(u)||[]){let cost=D.get(u)+w;if(cost<(D.get(v)??Infinity)){D.set(v,cost);prev.set(v,[u,n]);open.add(v)}}}return null}
const choices=[...geo.poi].sort((a,b)=>a.name.localeCompare(b.name));for(const p of choices){for(const field of ['start','destination']){$(field).add(new Option(p.name,p.osm_id))}}$('start').value=String(geo.start_id||28846517);$('destination').value=String(geo.end_id||434893333);$('summary').textContent=`${Math.round(x1-x0)} × ${Math.round(z1-z0)} m · ${geo.roads.length} mapped roads and paths · ${geo.buildings.length} public footprints`;let state=null;
function getPOI(id){return choices.find(p=>String(p.osm_id)===$(id).value)}function setCameraMode(m){mode=m;camera.near=m==='overview'?8:.25;camera.updateProjectionMatrix();for(const id of ['overview','street'])$(id).setAttribute('aria-pressed',id===m?'true':'false');dot.visible=m==='overview';routeGroup.visible=m==='overview';streetRouteGroup.visible=m==='street'&&walkMode==='route';poiMarkers.forEach(s=>s.visible=m==='overview');if(m==='street')targetFollow(true)}
function clearRoute(){for(const group of [routeGroup,streetRouteGroup])for(const c of [...group.children]){group.remove(c);c.geometry.dispose()} }
function plan(){if(walkMode==='drive'&&drive&&Math.abs(drive.speed)>.05){driveNotice('Brake fully before returning to guided walking.');return}if(walkMode==='drive')endDriveVisual();walkMode='route';clearFree();$('freeControls').hidden=true;$('freeWalk').textContent='Explore freely';$('freeWalk').setAttribute('aria-pressed','false');active=false;$('walk').textContent='Walk';$('error').textContent='';clearRoute();const a=getPOI('start'),b=getPOI('destination');if(!a||!b){$('error').textContent='Choose two mapped points.';return}if(a.osm_id===b.osm_id){$('error').textContent='Choose a different destination.';return}let s=shortest(a.route_node,b.route_node);if(!s){$('error').textContent='No connected mapped route.';return}route=s.ids.map(k=>graph[k]);state={a,b,ids:s.ids,names:s.names};total=s.length;walked=0;currentSegment=0;$('distance').textContent=`${Math.round(total)} m simulated route`;$('offsets').textContent=`Mapped-network endpoints are ${a.route_offset_m} m & ${b.route_offset_m} m from the landmark centers.`;$('walk').disabled=total<=.01;$('reset').disabled=false;$('routeInfo').textContent=`${s.ids.length} mapped nodes · about ${Math.ceil(total/1.6/60)} min at real time. Stop at nearby mapped node, not inside landmark.`;let pts=[],marks=[];for(const p of route)pts.push(new THREE.Vector3(p[0],.20,p[1]));if(pts.length>1){for(let i=1;i<pts.length;i++){let a=pts[i-1],b=pts[i],l=a.distanceTo(b);if(l<.001)continue;let g=new THREE.BoxGeometry(2.8,.13,l+.25),m=new THREE.Mesh(g,mats.route);m.position.copy(a).lerp(b,.5);m.rotation.y=Math.atan2(b.x-a.x,b.z-a.z);routeGroup.add(m);
 // Street guidance is a thin dotted overlay, not a wide turquoise carpet.
 const dir=b.clone().sub(a).normalize();for(let d=.9;d<l;d+=3.2){const point=a.clone().addScaledVector(dir,d);point.y=.176;marks.push(new THREE.Matrix4().compose(point,new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,1,0),m.rotation.y),new THREE.Vector3(1,1,1)))}
 }}if(marks.length){const dashes=new THREE.InstancedMesh(new THREE.BoxGeometry(.17,.026,.86),mats.route,marks.length);marks.forEach((matrix,i)=>dashes.setMatrixAt(i,matrix));dashes.instanceMatrix.needsUpdate=true;dashes.computeBoundingSphere();streetRouteGroup.add(dashes)}routeGroup.visible=mode==='overview';streetRouteGroup.visible=mode==='street';updatePosition(0);if(mode==='street')targetFollow(true)}
function updatePosition(s){if(!route.length)return;let acc=0;currentSegment=0;let p=route[0],heading=0;for(let i=0;i<route.length-1;i++){let a=route[i],b=route[i+1],l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(acc+l>=s||i===route.length-2){let t=Math.min(1,Math.max(0,(s-acc)/Math.max(l,.0001)));p=[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];heading=Math.atan2(b[0]-a[0],b[1]-a[1]);currentSegment=i;break}acc+=l}marker.position.set(p[0],.11,p[1]);marker.rotation.y=heading;showGPS(p,state?.names[currentSegment]||'Mapped pedestrian network');$('progress').value=total>0?Math.min(1,s/total):0;}
function showGPS(p,name){let lat=geo.origin.lat-p[1]/6371008.8*180/Math.PI,lon=geo.origin.lon+p[0]/(6371008.8*Math.cos(geo.origin.lat*Math.PI/180))*180/Math.PI;$('coords').textContent=`${lat.toFixed(6)}° N, ${lon.toFixed(6)}° E`;$('streetName').textContent=name;}
const freeDir={KeyW:'north',ArrowUp:'north',KeyA:'west',ArrowLeft:'west',KeyS:'south',ArrowDown:'south',KeyD:'east',ArrowRight:'east'};
function setFreePosition(p){marker.position.set(p[0],.19,p[1]);showGPS(p,network.nearest(p)?.segment?.name||'Mapped public road');}
function enterFree(){
 if(walkMode==='drive'){parkDrive();return}
 if(walkMode==='free'){plan();return;}const start=network.snap([marker.position.x,marker.position.z]);if(!start){$('error').textContent='No clear mapped walking point nearby. Choose another route start.';return;}
 active=false;clearFree();walkMode='free';freeCameraYaw=marker.rotation.y;freeDistance=0;freeStart=start;clearRoute();$('error').textContent='';$('freeWalk').textContent='Guided route';$('freeWalk').setAttribute('aria-pressed','true');$('freeControls').hidden=false;$('walk').disabled=true;$('walk').textContent='Walk';$('reset').disabled=false;$('progress').value=0;$('distance').textContent='Free exploration';$('routeInfo').textContent='Move within mapped public roads and paths. Coastline, mapped building footprints and district boundary restrict movement. Choose Guided route to return to route planning.';$('offsets').textContent='No real navigation or building interiors.';setFreePosition(start);setCameraMode('street');if(innerWidth<=950){$('control').classList.add('collapsed');$('toggle').textContent='Expand';$('toggle').setAttribute('aria-expanded','false')}document.body.focus({preventScroll:true});
}
function stepFree(dt){const pressed=new Set([...freeKeys,...freeTouches.values()]);const side=Number(pressed.has('east'))-Number(pressed.has('west')),forward=Number(pressed.has('north'))-Number(pressed.has('south'));let dx=Math.sin(freeCameraYaw)*forward-Math.cos(freeCameraYaw)*side,dz=Math.cos(freeCameraYaw)*forward+Math.sin(freeCameraYaw)*side;if(dx===0&&dz===0){body.position.y=.90;head.position.y=1.73;return;}const old=[marker.position.x,marker.position.z],r=network.move(old,dx,dz,dt);if(r.moved>.00001){freeDistance+=r.moved;marker.rotation.y=Math.atan2(r.pos[0]-old[0],r.pos[1]-old[1]);setFreePosition(r.pos);body.position.y=.90+Math.sin(freeDistance*4.5)*.055;head.position.y=1.73+Math.sin(freeDistance*4.5)*.055;$('freeHint').textContent='WASD/hold · '+freeDistance.toFixed(1)+' m walked'}else if(performance.now()>lastFreeMessage){$('freeHint').textContent='Mapped walk limit · turn along road';lastFreeMessage=performance.now()+250}}
const driveDir={KeyW:'accel',ArrowUp:'accel',KeyS:'brake',ArrowDown:'brake',Space:'brake',KeyA:'left',ArrowLeft:'left',KeyD:'right',ArrowRight:'right'};
addEventListener('keydown',e=>{if(e.code==='Escape'){clearFree();if(embedded){e.preventDefault();notifyParent('return');return}}
 if(walkMode==='drive'&&!e.target.matches?.('input,select,textarea')){
  if(driveDir[e.code]){e.preventDefault();driveKeys.add(driveDir[e.code]);return}
  if(!e.repeat&&e.code==='KeyR'){e.preventDefault();shiftCar();return}
  if(!e.repeat&&e.code==='KeyF'){e.preventDefault();parkDrive();return}
  if(!e.repeat&&e.code==='KeyC'){e.preventDefault();toggleDriveCamera();return}
 }
 if(walkMode!=='free'||!freeDir[e.code]||e.target.matches?.('input,select,textarea'))return;
 e.preventDefault();freeKeys.add(freeDir[e.code])
});
addEventListener('keyup',e=>{if(freeDir[e.code])freeKeys.delete(freeDir[e.code]);if(driveDir[e.code])driveKeys.delete(driveDir[e.code])});addEventListener('blur',clearFree);document.addEventListener('visibilitychange',()=>{if(document.hidden)clearFree()});
for(const b of document.querySelectorAll('[data-walk]')){b.addEventListener('pointerdown',e=>{if(walkMode!=='free')return;e.preventDefault();b.setPointerCapture(e.pointerId);freeTouches.set(e.pointerId,b.dataset.walk)});for(const event of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(event,e=>freeTouches.delete(e.pointerId))}
function driveNotice(text){driveMessage=text;$('driveHint').textContent=text}
function endDriveVisual(){clearFree();$('driveControls').hidden=true;marker.visible=true;if(car)car.visible=false;drive=null;for(const id of ['start','destination','speed','overview','street','freeWalk','plan','reset','carChoice'])$(id).disabled=false}
async function makeCar(){
 if(!car){car=detailedVehicle('SUV',scene,0x285069);car.visible=false;}const targetCar=car;car.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true; if(!Array.isArray(o.material)&&o.material?.name==='Laminated glazing'){o.material=o.material.clone();o.material.color.set(0xbcd4dd);o.material.opacity=.20;o.material.metalness=.08;}}});
 const seat=car.userData.seat;
 if(!driverLoading){
  driverLoading=true;
  try{
   const loader=new GLTFLoader(),g=await loader.loadAsync('../assets/people-v9/commuter_seated.glb');
   if(car!==targetCar)return;const root=new THREE.Group();root.position.set(...seat);targetCar.add(root);root.add(g.scene);if(carKind==='sport')g.scene.scale.setScalar(.87);
   g.scene.updateMatrixWorld(true);const hips=g.scene.getObjectByName('Hips'),hip=new THREE.Vector3();
   if(hips){hips.getWorldPosition(hip);root.worldToLocal(hip);g.scene.position.set(-hip.x,.92-hip.y,-hip.z)}
   g.scene.traverse(o=>{if(o.isSkinnedMesh){o.frustumCulled=false;o.castShadow=false;o.receiveShadow=true}});
   driverMixer=new THREE.AnimationMixer(g.scene);const clip=g.animations.find(a=>a.name.toLowerCase().includes('sit'))||g.animations[0];if(clip)driverMixer.clipAction(clip).play();driverReady=!!hips;
  }catch(e){console.warn('Colaba driver asset unavailable',e.message)}
 }return car;
}
function syncDrive(dt=0){
 if(!car||!drive)return;car.position.set(drive.pos[0],.12,drive.pos[1]);car.rotation.y=drive.yaw;
 wheelSpin+=drive.speed*dt/(car.userData.wheelRadius||.35);for(const w of car.userData.wheelSpinners||[])w.rotation.x=wheelSpin;
 for(const w of car.userData.frontWheelPivots||[])w.rotation.y=drive.steer;
 if(car.userData.steering)car.userData.steering.rotation.z=-drive.steer*2.2;
 car.userData.updateInstruments?.(Math.round(Math.abs(drive.speed)*3.6),drive.gear,drive.distance);
 driverMixer?.update(dt);marker.position.copy(car.position);marker.rotation.y=drive.yaw;
 $('driveState').textContent=drive.gear+' · '+Math.round(Math.abs(drive.speed)*3.6)+' km/h · '+drive.distance.toFixed(1)+' m';
 $('driveGear').textContent='GEAR '+drive.gear;$('driveGear').setAttribute('aria-label','Change gear, current '+drive.gear);
 showGPS(drive.pos,driveNetwork.nearest(drive.pos)?.name||'Mapped drive network');
}
async function enterDrive(){
 if(walkMode==='drive'||carLoading)return;
 const selected=$('carChoice').value;
 if(!['suv','sport'].includes(selected))return;
 if(!car||carKind!==selected){
  carLoading=true;active=false;clearFree();$('driveHere').disabled=true;$('freeDrive').disabled=true;
  try{
   const next=selected==='sport'?await loadSportsCoupe():null;
   if(car)scene.remove(car);car=next;carKind=selected;driverMixer=null;driverReady=false;driverLoading=false;
   if(car){car.visible=false;scene.add(car);}
  }catch(err){$('error').textContent='Sports coupe could not load. Choose SUV or retry.';console.warn(err.message);return}
  finally{carLoading=false;$('driveHere').disabled=false;$('freeDrive').disabled=false}
 }
 const p=[marker.position.x,marker.position.z],start=driveNetwork.findStart(p);
 if(!start){$('error').textContent='No car-sized mapped road nearby. Select another start point.';return}
 active=false;clearFree();clearRoute();$('error').textContent='';$('walk').textContent='Walk';$('walk').disabled=true;
 walkMode='drive';drive=makeDrive(start.pos,start.yaw);driveView='chase';wheelSpin=0;marker.visible=false;
 $('freeControls').hidden=true;$('driveControls').hidden=false;$('driveCarTitle').textContent=(isMarine?'MARINE DRIVE':'COLABA')+' · '+(carKind==='sport'?'SPORTS COUPE':'CITY SUV');
 $('freeWalk').textContent='Explore freely';$('freeWalk').setAttribute('aria-pressed','false');
 for(const id of ['start','destination','speed','overview','street','freeWalk','plan','reset','carChoice'])$(id).disabled=true;
 $('distance').textContent='Mapped driving';$('offsets').textContent='Estimated road widths and fictional gameplay. Not real navigation.';
 $('routeInfo').textContent='Vehicle starts '+Math.round(start.distance)+' m from the current point, on a mapped car-sized road.';
 $('progress').value=0;
 // Creating the detailed model is synchronous before its optional seated-human asset finishes.
 const pending=makeCar();car.visible=true;syncDrive();setCameraMode('street');
 if(innerWidth<=950){$('control').classList.add('collapsed');$('toggle').textContent='Expand';$('toggle').setAttribute('aria-expanded','false')}
 driveNotice('W accelerate · A/D steer · S/Space brake · R gear · F park');document.body.focus({preventScroll:true});
 await pending;if(walkMode==='drive')syncDrive();
}
function shiftCar(){if(!drive)return;driveNotice(shiftDrive(drive)?'Gear '+drive.gear+' selected.':'Stop fully before changing gear.');syncDrive()}
function toggleDriveCamera(){driveView=driveView==='chase'?'cockpit':'chase';$('driveCamera').textContent=driveView==='chase'?'Cabin view':'Chase view';targetFollow(true)}
function parkDrive(){
 if(!drive)return;const point=parkWalkPoint(drive,driveNetwork,network);
 if(!point){driveNotice(Math.abs(drive.speed)>.05?'Brake fully before leaving the car.':'No mapped walking surface at either door. Park at a wider road.');return}
 endDriveVisual();walkMode='route';marker.position.set(point[0],.19,point[1]);enterFree();
}
function updateDrive(dt){
 const pressed=new Set([...driveKeys,...driveTouches.values()]);
 stepDrive(drive,driveNetwork,{accel:pressed.has('accel'),brake:pressed.has('brake'),steer:Number(pressed.has('right'))-Number(pressed.has('left'))},dt);syncDrive(dt);
 if(drive.blocked&&performance.now()>lastDriveBlock){driveNotice('Mapped road limit · brake or steer away.');lastDriveBlock=performance.now()+700}
}
for(const b of document.querySelectorAll('[data-drive]')){
 b.addEventListener('pointerdown',e=>{if(walkMode!=='drive')return;e.preventDefault();b.setPointerCapture(e.pointerId);driveTouches.set(e.pointerId,b.dataset.drive)});
 for(const event of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(event,e=>driveTouches.delete(e.pointerId));
}
$('driveHere').onclick=enterDrive;$('freeDrive').onclick=enterDrive;$('driveGear').onclick=shiftCar;$('driveCamera').onclick=toggleDriveCamera;$('parkCar').onclick=parkDrive;
$('freeWalk').onclick=enterFree;$('guideAgain').onclick=()=>{plan();$('control').classList.remove('collapsed');$('toggle').textContent='Collapse';$('toggle').setAttribute('aria-expanded','true')};
let az=-.62,elev=.91,radius=span*(innerWidth<760?1.8:1.52);let focus=new THREE.Vector3(10,0,0),drag=null;
let shadowKey='';
function updateStreetShadows(){const overview=mode==='overview',p=marker.position,x=overview?0:Math.round(p.x/4)*4,z=overview?0:Math.round(p.z/4)*4,r=overview?390:42,k=x+':'+z+':'+r;if(k===shadowKey)return;shadowKey=k;sun.target.position.set(x,0,z);sun.position.set(x-250,480,z+260);Object.assign(sun.shadow.camera,{left:-r,right:r,top:r,bottom:-r});sun.shadow.camera.updateProjectionMatrix();}
function targetOverview(){if(camera.fov!==53||camera.near!==8){camera.fov=53;camera.near=8;camera.updateProjectionMatrix()}camera.position.set(focus.x+radius*Math.cos(elev)*Math.sin(az),focus.y+radius*Math.sin(elev),focus.z+radius*Math.cos(elev)*Math.cos(az));camera.lookAt(focus)}
function targetFollow(immediate=false){const p=marker.position,h=walkMode==='free'?freeCameraYaw:marker.rotation.y,dir=new THREE.Vector3(Math.sin(h),0,Math.cos(h));
 if(walkMode==='drive'&&car){
  if(driveView==='cockpit'){const eye=car.localToWorld(new THREE.Vector3(...(car.userData.eye||[.39,1.32,-.06])));if(camera.fov!==67||camera.near!==.045){camera.fov=67;camera.near=.045;camera.updateProjectionMatrix()}camera.position.copy(eye);camera.lookAt(eye.clone().addScaledVector(dir,16).add(new THREE.Vector3(0,-.55,0)));return}
  if(camera.fov!==53||camera.near!==.25){camera.fov=53;camera.near=.25;camera.updateProjectionMatrix()}const wanted=p.clone().addScaledVector(dir,-8.5).add(new THREE.Vector3(0,3.6,0));
  if(immediate)camera.position.copy(wanted);else camera.position.lerp(wanted,.12);camera.lookAt(p.clone().addScaledVector(dir,3.5).add(new THREE.Vector3(0,1.05,0)));return;
 }
 if(camera.fov!==53||camera.near!==.25){camera.fov=53;camera.near=.25;camera.updateProjectionMatrix()}const wanted=p.clone().addScaledVector(dir,-9).add(new THREE.Vector3(0,5.3,0));if(immediate)camera.position.copy(wanted);else camera.position.lerp(wanted,.10);camera.lookAt(p.clone().addScaledVector(dir,14).add(new THREE.Vector3(0,2.0,0)))}
renderer.domElement.addEventListener('pointerdown',e=>{if(mode!=='overview'&&walkMode!=='free')return;renderer.domElement.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY]});renderer.domElement.addEventListener('pointermove',e=>{if(!drag)return;if(walkMode==='free'&&mode==='street'){freeCameraYaw-=(e.clientX-drag[0])*.006;drag=[e.clientX,e.clientY];return;}az-=(e.clientX-drag[0])*.006;elev=Math.max(.22,Math.min(1.47,elev+(e.clientY-drag[1])*.006));drag=[e.clientX,e.clientY]});for(const event of ['pointerup','pointercancel'])renderer.domElement.addEventListener(event,()=>drag=null);renderer.domElement.addEventListener('wheel',e=>{e.preventDefault();if(mode==='overview')radius=Math.max(150,Math.min(1600,radius*Math.exp(e.deltaY*.001)))},{passive:false});
$('plan').onclick=plan;for(const id of ['start','destination'])$(id).onchange=plan;$('walk').onclick=()=>{if(walked>=total-.001)walked=0;active=!active;$('walk').textContent=active?'Pause':'Walk';};$('reset').onclick=()=>{clearFree();if(walkMode==='free'){freeDistance=0;setFreePosition(freeStart);$('freeHint').textContent='WASD/hold · reset';return}active=false;walked=0;$('walk').textContent='Walk';updatePosition(0)};$('overview').onclick=()=>setCameraMode('overview');$('street').onclick=()=>setCameraMode('street');$('toggle').onclick=()=>{let c=$('control').classList.toggle('collapsed');$('toggle').textContent=c?'Expand':'Collapse';$('toggle').setAttribute('aria-expanded',String(!c))};addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)});
addEventListener('message',e=>{if(!embedded||e.origin!==location.origin||e.source!==window.parent||e.data?.namespace!=='mumbai-colaba-v1'||e.data.token!==embedToken||e.data.type!=='transfer-request')return;if(walkMode==='drive'){notifyParent('transfer-blocked');driveNotice('Park and leave the car before changing districts.');return}active=false;clearFree();notifyParent('transfer-ok')});
plan();$('loading').remove();let prev=performance.now();function loop(now){requestAnimationFrame(loop);let dt=Math.min((now-prev)/1000,.1);prev=now;const pastX=marker.position.x,pastZ=marker.position.z;if(walkMode==='drive'&&drive){updateDrive(dt)}else if(walkMode==='free'){stepFree(dt)}else if(active){walked=Math.min(total,walked+dt*1.6*Number($('speed').value));updatePosition(walked);body.position.y=.90+Math.sin(walked*4.5)*.055;head.position.y=1.73+Math.sin(walked*4.5)*.055;if(walked>=total-.001){active=false;$('walk').textContent='Walk again';$('routeInfo').textContent=`Arrived near ${state.b.name} · ${Math.round(total)} m walked. Stop is ${state.b.route_offset_m} m from mapped landmark center.`}}animateWalker(dt,walkMode!=='drive'&&Math.hypot(marker.position.x-pastX,marker.position.z-pastZ)>.001);citizens.update(dt,marker.position,mode==='street',walkMode==='drive');waterNormal.offset.x=(waterNormal.offset.x+dt*.008)%1;waterNormal.offset.y=(waterNormal.offset.y+dt*.003)%1;updateStreetShadows();if(mode==='overview')targetOverview();else targetFollow();renderer.render(scene,camera);renderCount++;if(renderCount===1&&embedded){notifyParent('ready');document.body.focus({preventScroll:true})}}requestAnimationFrame(loop);
// Deterministic public test hook exposes only aggregate, read-only geographical QA state.
window.__geoQA=()=>({district:isMarine?'marine':'colaba',citizens:citizens.report(),streetMaterials,facadeWindows,photoReflectionReady,facadeDetails:scene.userData.facadeDetails,streetDetail,streetGuideMarks:streetRouteGroup.children[0]?.count||0,streetGuideBatches:streetRouteGroup.children.length,wideRouteVisible:routeGroup.visible,walkerBones,walkerClip,walkerReady:!!walker,roads:geo.roads.length,buildings:geo.buildings.length,vertices:Object.keys(graph).length,edges:geo.graph.edges.length,routeNodes:route.length,routeLength:total,distanceWalked:walked,active,renderCount,mode,marker:[marker.position.x,marker.position.z],drawCalls:renderer.info.render.calls,triangles:renderer.info.render.triangles,routeEndpoint:route.at(-1),walkMode,freeCameraYaw,freeDistance,freeWalkable:network.canWalk([marker.position.x,marker.position.z]),freeRoad:network.nearest([marker.position.x,marker.position.z])?.segment?.name||null,activeFreeInputs:freeKeys.size+freeTouches.size,webgl:renderer.capabilities.isWebGL2,drive:drive?{pos:[...drive.pos],yaw:drive.yaw,gear:drive.gear,speed:drive.speed,distance:drive.distance,blocked:drive.blocked,driveable:driveNetwork.canDrive(drive.pos,drive.yaw),inputs:driveKeys.size+driveTouches.size,view:driveView,driverReady,kind:carKind,asset:car?.userData?.assetName,bounds:car?.userData?.bounds,spinners:car?.userData?.wheelSpinners?.map(w=>w.rotation.x)||[],steerPivots:car?.userData?.frontWheelPivots?.map(w=>w.rotation.y)||[],instrumentDynamic:!!car?.userData?.updateInstruments,wheels:car?.userData?.wheels?.length||0}:null});

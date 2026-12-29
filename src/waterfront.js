import * as THREE from 'three';

// An original compact interpretation of the Colaba waterfront, not a surveyed replica.
export const WATERFRONT_SPOTS=[
 {id:'colabaGateway',x:-82.5,z:43,label:'Colaba Heritage Gateway',sub:'Open-air sandstone arch · sea views',kind:'park',district:'Colaba Waterfront'},
 {id:'colabaFerry',x:-87.8,z:59,label:'Colaba Ferry Booking',sub:'Harbour sightseeing cruise · ₹120',kind:'ferry',district:'Colaba Waterfront',service:'ferry'},
 {id:'colabaChai',x:-79.5,z:64,label:'Colaba Waterfront Chai',sub:'Cutting chai · vada pav · thali',kind:'food',district:'Colaba Waterfront'}
];
export const FERRY_DURATION=24,FERRY_FARE=120;
const mat=(color,roughness=.85,metalness=0)=>new THREE.MeshStandardMaterial({color,roughness,metalness});
const boxGeo=new THREE.BoxGeometry(1,1,1);
function box(g,m,x,y,z,w,h,d){const o=new THREE.Mesh(boxGeo,m);o.position.set(x,y,z);o.scale.set(w,h,d);o.castShadow=h>.4;o.receiveShadow=true;g.add(o);return o}
function cylinder(g,m,x,y,z,r,h){const o=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,12),m);o.position.set(x,y,z);o.castShadow=true;g.add(o);return o}
function sign(g,x,y,z,w,h,title,sub,rotate=0){const c=document.createElement('canvas');c.width=640;c.height=224;const ctx=c.getContext('2d');ctx.fillStyle='#17373b';ctx.fillRect(0,0,640,224);ctx.strokeStyle='#dfbe80';ctx.lineWidth=7;ctx.strokeRect(7,7,626,210);ctx.fillStyle='#f4e7cb';ctx.textAlign='center';ctx.font='bold 55px system-ui';ctx.fillText(title,320,95,590);ctx.font='bold 29px system-ui';ctx.fillText(sub,320,156,590);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;const o=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:t}));o.position.set(x,y,z);o.rotation.y=rotate;g.add(o)}
function arch(g,stone,x,z){ // Shape with semicircular inner opening; two separate piers keep the arch walkable.
 const w=4.8,h=3.6,r=1.7;
 const shape=new THREE.Shape();shape.moveTo(-w/2,0);shape.lineTo(-r,0);shape.absarc(0,0,r,Math.PI,0,true);shape.lineTo(w/2,0);shape.lineTo(w/2,h);shape.lineTo(-w/2,h);shape.closePath();
 const o=new THREE.Mesh(new THREE.ExtrudeGeometry(shape,{depth:1.18,bevelEnabled:false,curveSegments:20}),stone);o.position.set(x,3.8,z-.59);o.castShadow=true;o.receiveShadow=true;g.add(o);
}
export function addWaterfront(city,scene){
 const g=new THREE.Group();g.name='Colaba Heritage Plaza';city.add(g);
 const paving=mat(0xc5b7a4),edge=mat(0x968879),sand=mat(0xc5a073),trim=mat(0xdfb985),teal=mat(0x234b4c,.48,.22),wood=mat(0x8f5d3c);
 // Ground lies east of ring road, leaving traffic corridor and junctions unchanged.
 box(g,paving,-82.5,.022,52.1,13.5,.07,35.5);
 for(let z=35;z<69;z+=1.8)box(g,edge,-82.5,.065,z,13.3,.012,.035);
 for(let x=-89;x<-75.7;x+=1.6)box(g,edge,x,.066,52,0.035,.012,35.3);
 // Heritage entrance: open clearance 3.4m, and both sides of gate walkable.
 for(const x of [-85,-80]){box(g,sand,x,1.96,48.5,1.6,3.9,2.4);for(let y of [.18,.34,1.1,3.55,3.8])box(g,trim,x,y,48.5,1.84,.16,2.62);box(g,sand,x,5.1,48.5,1.44,2.0,2.0);box(g,trim,x,6.18,48.5,1.84,.22,2.45);
 const c=new THREE.Mesh(new THREE.ConeGeometry(.98,1.2,8),sand);c.position.set(x,6.82,48.5);c.castShadow=true;g.add(c)}
 arch(g,sand,-82.5,48.5);box(g,trim,-82.5,7.48,48.5,6.7,.22,2.65);
 sign(g,-82.5,6.65,49.9,3.8,.63,'COLABA','HERITAGE WATERFRONT');
 sign(g,-82.5,6.65,47.1,3.8,.63,'COLABA','HERITAGE WATERFRONT',Math.PI);
 // Ticket booth and awning, set behind the marker instead of obstructing the pedestrian gate.
 box(g,sand,-87.1,1.1,63.3,2.6,2.2,2.4);box(g,teal,-87.1,1.67,62.06,1.85,.84,.08);box(g,trim,-87.1,2.38,63.3,3.2,.22,3.1);
 sign(g,-87.1,2.27,61.68,2.8,.65,'FERRY TICKETS','HARBOUR CRUISE',Math.PI);
 box(g,wood,-79.2,.95,67.4,2.8,1.9,2.4);box(g,teal,-79.2,2.1,67.4,3.2,.19,2.75);sign(g,-79.2,1.77,66.18,2.7,.55,'CUTTING CHAI','COLABA',Math.PI);
 for(const z of [37,55,67]){cylinder(g,teal,-76.6,1.6,z,.07,3.2);box(g,trim,-76.6,3.2,z,.36,.22,.36)}
 for(const z of [38,54]){box(g,wood,-88.1,.62,z,1.6,.14,.45);for(const dx of [-.58,.58])box(g,teal,-88.1+dx,.34,z,.1,.55,.4)}
 // Offshore pier and boat are beyond playable collision boundary; boarding is modeled as an
 // escorted timed loop, with a fixed dry-land save point rather than an unsafe offshore spawn.
 box(g,edge,-109.8,.62,59,11.5,.22,3.5);for(const z of [57.35,60.65])for(const x of [-107,-112,-115])cylinder(g,wood,x,.56,z,.15,2.0);
 for(const z of [57.4,60.6])box(g,teal,-110.5,1.52,z,10.7,.07,.08);
 sign(g,-112,2.1,57.25,4.0,.75,'COLABA JETTY','SIGHTSEEING ONLY',Math.PI);
 const boat=new THREE.Group();boat.name='Harbour sightseeing ferry';boat.userData.dynamic=true;boat.userData.noCollider=true;scene.add(boat);
 const hull=mat(0xf0ede2,.54,.15),blue=mat(0x276777,.44,.22),deck=mat(0xd5b188);
 const shape=new THREE.Shape();shape.moveTo(-1.65,-3.7);shape.lineTo(1.65,-3.7);shape.lineTo(1.65,2.5);shape.quadraticCurveTo(1.2,4,0,4.6);shape.quadraticCurveTo(-1.2,4,-1.65,2.5);shape.closePath();
 const body=new THREE.Mesh(new THREE.ExtrudeGeometry(shape,{depth:.65,bevelEnabled:true,bevelThickness:.11,bevelSize:.11,curveSegments:10}),blue);body.rotation.x=Math.PI/2;body.position.y=.34;boat.add(body);
 box(boat,deck,0,.45,0,3.15,.16,6.65);box(boat,hull,0,1.30,1.35,2.35,1.55,2.25);box(boat,teal,0,1.73,2.50,1.94,.55,.055);box(boat,hull,0,2.14,1.35,2.7,.13,2.55);
 for(const x of [-1.53,1.53]){for(let z=-3;z<=2.8;z+=.95)cylinder(boat,hull,x,.95,z,.038,.9);box(boat,blue,x,1.43,-.16,.07,.06,6.35)}
 for(let z=-2.7;z<-.6;z+=.85){box(boat,wood,0,.83,z,1.75,.15,.42);box(boat,blue,0,.6,z,.11,.45,.12);box(boat,hull,0,1.15,z-.18,1.75,.31,.07)}
 for(const x of [-1.24,1.24]){const life=new THREE.Mesh(new THREE.TorusGeometry(.3,.08,8,18),mat(0xf36e46));life.rotation.y=Math.PI/2;life.position.set(x,1.42,.12);boat.add(life)}
 for(const x of [-1.8,1.8])for(let z=-2.5;z<2.5;z+=1.6){const f=cylinder(boat,teal,x,.23,z,.22,.62);f.rotation.z=Math.PI/2}
 box(boat,blue,0,2.57,1.75,.12,.95,.10);
 setFerryPose(boat,0);return {boat};
}
// Loop lies entirely west of sea wall; returning at exactly the same safe pickup point.
export function ferryPose(progress){const a=Math.max(0,Math.min(1,progress))*Math.PI*2;return {x:-145+27*Math.cos(a),z:59-32*Math.sin(a),yaw:Math.atan2(-27*Math.sin(a),-32*Math.cos(a))}}
export function setFerryPose(boat,t){const p=ferryPose(t/FERRY_DURATION);boat.position.set(p.x,-.15+.12*Math.sin(t*2),p.z);boat.rotation.set(.023*Math.sin(t*1.4),p.yaw,.045*Math.sin(t*1.8));return p}

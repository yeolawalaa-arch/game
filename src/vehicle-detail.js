// Original proportioned automotive models, built from separate coachwork, wheel wells,
// glazing, cabin fixtures, tyres, functional doors and lamp assemblies. No external brands.
import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {mergeGroup} from './batch.js';
const V=(x,y,z)=>new T.Vector3(x,y,z), cache=new Map(), mats=new Map();
function mat(name,color,roughness=.5,metalness=0,extra={}){let k=name+':'+color;if(!mats.has(k)){const m=new T.MeshPhysicalMaterial({name,color,roughness,metalness,...extra});mats.set(k,m)}return mats.get(k)}
const rubber=mat('Tyre rubber',0x13161a,.88),tread=mat('Tyre tread',0x25282a,.88),dark=mat('Underbody',0x15191c,.7),chrome=mat('Machined alloy',0xbfc5c8,.24,.85),alloy=mat('Alloy shadow',0x3a4249,.3,.7),brake=mat('Brake disc',0x747b80,.47,.8),caliper=mat('Caliper',0xb83e26,.35,.5),trim=mat('Rubber seals',0x11171b,.86),leather=mat('Cabin upholstery',0x383331,.83),stitch=mat('Upholstery piping',0xa49a8b,.8),glass=mat('Laminated glazing',0x2b424f,.055,.28,{transparent:true,opacity:.63,depthWrite:false,side:T.DoubleSide,envMapIntensity:1.3}),headlight=mat('Headlamp projector',0xd6e7ee,.1,.25,{emissive:0xa1c9ed,emissiveIntensity:.16}),tail=mat('Red LED',0xa20915,.22,.3,{emissive:0xb5131d,emissiveIntensity:.4}),amber=mat('Indicator',0xf19b28,.25,.25),paint=(c)=>mat('Automotive lacquer',c,.22,.53,{clearcoat:1,clearcoatRoughness:.065,envMapIntensity:1.16}),roofCanvas=mat('Woven auto roof',0x232527,.95),gold=paint(0xe5b520);
const grilleMesh=mat('Deep grille mesh',0x121619,.68,.16),dashScreen=mat('Instrument LCD',0x22394a,.26,.1,{emissive:0x3e768d,emissiveIntensity:.35}),fogLamp=mat('Fog light',0xbfd5df,.2,.35,{emissive:0xd4e8ed,emissiveIntensity:.10}),reverseLamp=mat('Clear rear light',0xe4e2cf,.16,.2,{emissive:0xe4e2cf,emissiveIntensity:.05});
const coords=new T.BoxGeometry(1,1,1),baseSphere=new T.SphereGeometry(1,16,10);
function add(g,geo,m,x=0,y=0,z=0){const o=new T.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=!m.transparent;o.receiveShadow=true;o.userData.noCollider=true;g.add(o);return o}
function box(g,m,x,y,z,w,h,d){const o=add(g,coords,m,x,y,z);o.scale.set(w,h,d);return o}
function rb(g,m,x,y,z,w,h,d,r=.04){return add(g,new RoundedBoxGeometry(w,h,d,Math.min(w,h,d)<.14?1:2,Math.min(r,w/2,h/2,d/2)),m,x,y,z)}
function ell(g,m,x,y,z,rx,ry,rz){const o=add(g,baseSphere,m,x,y,z);o.scale.set(rx,ry,rz);return o}
function rod(g,m,a,b,r=.012,n=8){a=V(...a);b=V(...b);const d=b.clone().sub(a),o=add(g,new T.CylinderGeometry(r,r,d.length(),n),m);o.position.copy(a.addScaledVector(d,.5));o.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());return o}
function path(g,m,points,r=.01){const c=new T.CatmullRomCurve3(points.map(p=>V(...p)));return add(g,new T.TubeGeometry(c,Math.max(10,points.length*3),r,6,false),m)}
function surface(g,m,rows,cols,fn,reverse=false){let p=[],u=[],idx=[];for(let i=0;i<=rows;i++)for(let j=0;j<=cols;j++){p.push(...fn(j/cols,i/rows));u.push(j/cols,i/rows)}for(let i=0;i<rows;i++)for(let j=0;j<cols;j++){let a=i*(cols+1)+j,b=a+cols+1;idx.push(...(reverse?[a,b,a+1,b,b+1,a+1]:[a,a+1,b,b,a+1,b+1]))}const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(p,3));geo.setAttribute('uv',new T.Float32BufferAttribute(u,2));geo.setIndex(idx);geo.computeVertexNormals();return add(g,geo,m)}
function panel(g,m,a,b,c,d,reverse=false){return surface(g,m,5,5,(u,v)=>a.map((x,i)=>(x*(1-u)+b[i]*u)*(1-v)+(d[i]*(1-u)+c[i]*u)*v),reverse)}
// A reusable fine-grained tread texture replaces 80+ tiny tread meshes per
// tyre. The profile retains real rounded shoulder geometry and tyre width.
let treadMaterial=null;
function tyreMaterial(){
 if(treadMaterial)return treadMaterial;
 const c=document.createElement('canvas');c.width=512;c.height=128;const ctx=c.getContext('2d');
 ctx.fillStyle='#333537';ctx.fillRect(0,0,512,128);
 for(let i=0;i<1400;i++){const x=(i*73)%512,y=(i*31)%128;ctx.fillStyle=i%3?'#383a3c':'#292b2d';ctx.fillRect(x,y,1+(i%3),1)}
 // Lathe UV: X circles the wheel; the central band is the contact patch.
 ctx.strokeStyle='#151719';ctx.lineWidth=2.5;for(const y of [31,39,49,59,67,78,86]){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(512,y);ctx.stroke()}
 for(let i=-1;i<40;i++){const x=i*14;ctx.lineWidth=1.7;ctx.beginPath();ctx.moveTo(x-4,25);ctx.lineTo(x+2,38);ctx.lineTo(x-2,49);ctx.stroke();ctx.beginPath();ctx.moveTo(x+4,67);ctx.lineTo(x-1,79);ctx.lineTo(x+5,91);ctx.stroke()}
 ctx.fillStyle='#5c5e60';ctx.font='9px sans-serif';for(let x=12;x<500;x+=96){ctx.fillText('MUMBAI • RADIAL',x,18);ctx.fillText('RADIAL',x,102)}
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.wrapS=T.RepeatWrapping;map.anisotropy=4;
 treadMaterial=new T.MeshStandardMaterial({name:'Textured rubber with grooves',map,roughness:.91,metalness:0,bumpMap:map,bumpScale:.004});return treadMaterial;
}
function tireGeometry(radius,width){const p=[[-.5,.59],[-.49,.78],[-.46,.91],[-.38,.98],[-.25,1],[.25,1],[.38,.98],[.46,.91],[.49,.78],[.5,.59],[.44,.59],[-.44,.59],[-.5,.59]].map(([x,r])=>new T.Vector2(radius*r,x*width));const geo=new T.LatheGeometry(p,32);geo.rotateZ(Math.PI/2);return geo}
function wheel(radius,width){
 const key='wheel-v11:'+radius+':'+width;if(cache.has(key))return cache.get(key).clone(true);
 const assembly=new T.Group(),spin=new T.Group(),near=new T.Group(),simple=new T.Group();
 spin.name='WheelSpin';assembly.add(spin);near.name='WheelDetail';add(near,tireGeometry(radius,width),tyreMaterial());
 // Machined split spokes expose a proper disc, while the caliper remains
 // stationary on the hub instead of visibly rotating with the tyre.
 for(const s of [-1,1]){
  const outer=add(near,new T.TorusGeometry(radius*.68,.013,5,28),chrome,s*width*.48);outer.rotation.y=Math.PI/2;
  const bezel=add(near,new T.TorusGeometry(radius*.62,.012,5,28),alloy,s*width*.35);bezel.rotation.y=Math.PI/2;
  const disc=add(near,new T.CylinderGeometry(radius*.49,radius*.49,.014,24),brake,s*width*.20);disc.rotation.z=Math.PI/2;
  for(let k=0;k<5;k++){const a=k*Math.PI*2/5,x=s*width*.45;for(const dab of [-.20,.20]){
   const end=a+dab;rod(near,alloy,[x,Math.cos(a)*radius*.16,Math.sin(a)*radius*.16],[x,Math.cos(end)*radius*.64,Math.sin(end)*radius*.64],.019,5);
   rod(near,chrome,[x+s*.010,Math.cos(a)*radius*.16,Math.sin(a)*radius*.16],[x+s*.010,Math.cos(end)*radius*.64,Math.sin(end)*radius*.64],.008,5)
  }}
  let hub=add(near,new T.CylinderGeometry(radius*.18,radius*.18,.025,14),alloy,s*width*.49);hub.rotation.z=Math.PI/2;
  for(let k=0;k<5;k++){const a=k*Math.PI*2/5;box(near,chrome,s*(width*.50+.009),Math.cos(a)*radius*.115,Math.sin(a)*radius*.115,.009,.012,.012)}
 }
 // Calipers at rear side of each wheel; never part of spin geometry.
 const calipers=new T.Group();for(const sign of [-1,1]){let o=rb(calipers,caliper,sign*width*.30,radius*.28,-radius*.33,.030,.11,.07,.012);o.rotation.x=-.36;}
 mergeGroup(calipers);for(const o of calipers.children)o.castShadow=false;
 const calLOD=new T.LOD();calLOD.name='FixedBrakeLOD';calLOD.addLevel(calipers,0);calLOD.addLevel(new T.Group(),17,.12);assembly.add(calLOD);
 mergeGroup(near);near.traverse(o=>{if(o.isMesh)o.castShadow=false});
 const t=add(simple,new T.CylinderGeometry(radius,radius,width,18),rubber);t.rotation.z=Math.PI/2;
 for(const side of [-1,1]){const h=add(simple,new T.CylinderGeometry(radius*.67,radius*.67,.013,14),alloy,side*width*.50);h.rotation.z=Math.PI/2;const rim=add(simple,new T.TorusGeometry(radius*.63,.012,4,14),chrome,side*(width*.50+.009));rim.rotation.y=Math.PI/2}
 simple.traverse(o=>{if(o.isMesh)o.castShadow=false});const lod=new T.LOD();lod.name='WheelLOD';lod.addLevel(near,0);lod.addLevel(simple,17,.12);spin.add(lod);
 cache.set(key,assembly);return assembly.clone(true)
}
const profiles={
 Sedan:{half:1.98,w:.9,roof:1.49,belt:.85,front:.80,back:-1.37,roofF:.23,roofB:-.77,axle:1.21,r:.33,tire:.225},
 SUV:{half:2.03,w:.95,roof:1.77,belt:1.01,front:.81,back:-1.75,roofF:.40,roofB:-1.43,axle:1.25,r:.38,tire:.25},
 Hatchback:{half:1.82,w:.84,roof:1.48,belt:.86,front:.77,back:-1.57,roofF:.22,roofB:-1.28,axle:1.10,r:.32,tire:.205},
 Coupe:{half:2.01,w:.94,roof:1.33,belt:.81,front:.77,back:-1.55,roofF:.16,roofB:-.61,axle:1.23,r:.34,tire:.255},
 Supercar:{half:2.06,w:1.01,roof:1.18,belt:.74,front:.93,back:-1.44,roofF:.42,roofB:-.45,axle:1.26,r:.35,tire:.27},
 Taxi:{half:1.82,w:.84,roof:1.54,belt:.85,front:.77,back:-1.49,roofF:.22,roofB:-1.18,axle:1.10,r:.32,tire:.21}
};
let plateMat;
function plate(g,x,y,z,back=false,taxi=false){const key=taxi?'taxi':'general';if(!plateMat)plateMat={};if(!plateMat[key]){const c=document.createElement('canvas');c.width=256;c.height=64;const ctx=c.getContext('2d');ctx.fillStyle=taxi?'#e7bb29':'#e9e8dd';ctx.fillRect(0,0,256,64);ctx.strokeStyle='#323233';ctx.lineWidth=3;ctx.strokeRect(4,4,248,56);ctx.fillStyle='#14171a';ctx.font='bold 35px monospace';ctx.textAlign='center';ctx.textBaseline='middle';ctx.textAlign='left';ctx.fillStyle=taxi?'#4a3c21':'#344b70';ctx.fillRect(4,5,32,54);ctx.fillStyle='#f5f4ef';ctx.font='bold 11px sans-serif';ctx.fillText('IND',8,31);ctx.textAlign='center';ctx.fillStyle='#15181b';ctx.font='bold 27px monospace';ctx.fillText(taxi?'MH TAXI 07':'MH LIFE 03',146,32);ctx.fillStyle='#b8b8ac';ctx.fillRect(44,8,4,4);ctx.fillRect(240,8,4,4);let map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;plateMat[key]=new T.MeshStandardMaterial({map,roughness:.79})}const o=add(g,new T.PlaneGeometry(.47,.115),plateMat[key],x,y,z);o.rotation.y=back?Math.PI:0}
let cabinScreenMaterial=null,clusterMaterial=null,doorSpeakerMaterial=null;
function cabinTextures(){
 if(cabinScreenMaterial)return;
 const canvas=(w,h,draw)=>{const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t};
 const screen=canvas(512,256,(x,w,h)=>{x.fillStyle='#111f2b';x.fillRect(0,0,w,h);x.strokeStyle='#4b7187';x.lineWidth=4;x.strokeRect(7,7,w-14,h-14);x.fillStyle='#d3e6ec';x.font='bold 19px sans-serif';x.fillText('MUMBAI  /  MEDIA',25,34);for(let i=0;i<3;i++){x.fillStyle='#243b4a';x.beginPath();x.roundRect(26+i*155,67,140,112,12);x.fill();x.fillStyle='#80d4db';x.font='bold 16px sans-serif';x.fillText(['RADIO','MAP','CLIMATE'][i],42+i*155,151);x.strokeStyle='#89c6cc';x.lineWidth=3;x.beginPath();if(i===0){for(let k=0;k<4;k++){x.moveTo(63+k*15,90);x.lineTo(63+k*15,127-k*6)}}else if(i===1){x.moveTo(202,124);x.lineTo(227,92);x.lineTo(251,113);x.lineTo(286,91)}else{x.arc(402,108,23,0,Math.PI*2)}x.stroke()}x.fillStyle='#8fa7b1';x.font='15px sans-serif';x.fillText('VIRTUAL CITY VEHICLE',25,224)});
 cabinScreenMaterial=new T.MeshStandardMaterial({name:'Detailed centre console interface',map:screen,emissiveMap:screen,emissive:0x9aa9b5,emissiveIntensity:.32,roughness:.34});
 const cluster=canvas(512,192,(x,w,h)=>{x.fillStyle='#111418';x.fillRect(0,0,w,h);for(const cx of [125,387]){x.strokeStyle='#6b7f8b';x.lineWidth=7;x.beginPath();x.arc(cx,97,72,.8*Math.PI,2.2*Math.PI);x.stroke();for(let i=0;i<=12;i++){const a=(.8+1.4*i/12)*Math.PI;const r=65;x.strokeStyle=i%3===0?'#e6f2f4':'#7e969e';x.lineWidth=i%3===0?4:2;x.beginPath();x.moveTo(cx+Math.cos(a)*r,97+Math.sin(a)*r);x.lineTo(cx+Math.cos(a)*(r-12),97+Math.sin(a)*(r-12));x.stroke()}x.fillStyle='#b5d4d9';x.font='bold 14px sans-serif';x.textAlign='center';x.fillText(cx===125?'km/h':'rpm',cx,123)}x.fillStyle='#173542';x.fillRect(214,41,84,70);x.fillStyle='#9fe6da';x.textAlign='center';x.font='bold 20px monospace';x.fillText('DRIVE',256,83);x.font='12px sans-serif';x.fillText('SIM',256,133)});
 clusterMaterial=new T.MeshStandardMaterial({name:'Realistic printed gauge cluster',map:cluster,emissiveMap:cluster,emissive:0x658a98,emissiveIntensity:.23,roughness:.45});
 const speaker=canvas(128,128,(x,w,h)=>{x.fillStyle='#34373a';x.fillRect(0,0,w,h);for(let j=3;j<h;j+=6)for(let i=3;i<w;i+=6){x.fillStyle='#101214';x.beginPath();x.arc(i+(j%12===3?2:0),j,1.65,0,Math.PI*2);x.fill()}});
 doorSpeakerMaterial=new T.MeshStandardMaterial({name:'Perforated cabin speaker',map:speaker,roughness:.91,bumpMap:speaker,bumpScale:.002});
}
function makeCar(kind,c){
 cabinTextures();const p=profiles[kind],g=new T.Group(),coach=new T.Group(),{w,half,belt,roof,front,back,roofF,roofB,axle,r,tire}=p;g.add(coach);const isSport=kind==='Supercar'||kind==='Coupe',isTaxi=kind==='Taxi',isSUV=kind==='SUV',body=paint(isTaxi?0x171b1d:c),top=isTaxi?gold:body;
 const low=z=>{let arc=.27;for(const a of [-axle,axle]){const d=Math.abs(z-a),rad=r+.065;if(d<rad)arc=Math.max(arc,r+Math.sqrt(rad*rad-d*d))}return arc};
 const width=z=>w*(.84+.16*Math.min(1,(half-Math.abs(z))/.27)+.023*Math.exp(-Math.pow((Math.abs(z)-axle)/.37,2)));
 const beltAt=z=>Math.max(low(z)+.021,belt-(isSport?.15:.105)*Math.pow(Math.abs(z)/half,3));
 const side=(s,z,v)=>[s*width(z)*(.91+.09*Math.sin(Math.PI*v)),low(z)+(beltAt(z)-low(z))*v,z];
 const doorStart=-.35,doorEnd=.76,mid=[-half,doorStart,doorEnd,half];
 // Split outer left side into a real hinged door and separate fenders.
 let door=new T.Group();door.name='DriverDoor';door.position.set(w*.97,0,doorEnd);g.add(door);
 for(const s of [-1,1])for(let i=0;i<3;i++){let a=mid[i],b=mid[i+1];const isDoor=s===1&&i===1,par=isDoor?door:coach;const offset=isDoor?door.position:V(0,0,0);
 surface(par,body,Math.ceil((b-a)*18),8,(u,v)=>{let z=a+(b-a)*v;const q=side(s,z,u);return q.map((x,k)=>x-[offset.x,offset.y,offset.z][k])},s===-1);
 if(isDoor){rb(door,leather,-.045,.65,-.57,.10,.47,1.05,.04);rb(door,trim,-.07,.72,-.58,.11,.09,.75,.03);const speaker=add(door,new T.CircleGeometry(.079,24),doorSpeakerMaterial,-.101,.51,-.28);speaker.rotation.y=-Math.PI/2;rb(door,chrome,-.108,.673,-.64,.014,.025,.17,.007)}
 }
 // Hood, rear deck, roof: convex polished panel surfaces with shoulder and character lines.
 for(const [a,b] of [[-half,back],[front,half]])surface(coach,body,14,12,(u,v)=>{let z=a+(b-a)*v,x=(u*2-1)*width(z)*.91;return [x,beltAt(z)+.045*(1-Math.pow(u*2-1,2)),z]},true);
 // Thin sill, front/rear bumpers and wheel-well liners.
 for(const s of [-1,1]){rb(coach,dark,s*w*.89,.255,0,.13,.11,1.50,.03);
 for(const a of [-axle,axle]){const pts=[];for(let j=0;j<=20;j++){const t=Math.PI*j/20;pts.push([s*width(a+Math.cos(t)*(r+.065))*.93,r+Math.sin(t)*(r+.065),a+Math.cos(t)*(r+.065)])}path(coach,isSUV?trim:body,pts,.016);
 // Inner arch liner closes the wheel cavity; the tyre turns independently.
 surface(coach,trim,20,4,(u,v)=>{const t=v*Math.PI,z=a+Math.cos(t)*(r+.065),y=r+Math.sin(t)*(r+.065);return [s*(width(z)*.93-u*.26),y,z]},s===-1);
 let wh=wheel(r,tire);wh.name='Wheel_'+s+'_'+a;wh.userData.front=a>0;wh.position.set(s*(w-.09),r,a);g.add(wh)}}
 for(const [a,s] of [[-half,-1],[half,1]]){surface(coach,body,12,18,(u,v)=>{const f=(u*2-1),x=f*width(a)*(.91+.09*Math.sin(Math.PI*v));return [x,.27+v*(beltAt(a)-.27)+.045*v*(1-f*f),a+s*.018*(1-f*f)]},s<0)}
 // Cabin floor, visible interior dashboard, sculpted seats and steering wheel.
 rb(coach,dark,0,.345,(front+back)/2,w*1.70,.09,front-back,.04);
 const seatZ=-.10,seatY=isSUV?.58:isSport?.40:.47;
 for(const x of [-.39,.39]){rb(coach,leather,x,seatY,seatZ,.45,.16,.49,.065);const backrest=rb(coach,leather,x,seatY+.27,seatZ-.23,.44,.57,.15,.065);backrest.rotation.x=-.12;rb(coach,leather,x,seatY+.61,seatZ-.27,.24,.17,.14,.055);for(const sx of [-.17,.17])path(coach,stitch,[[x+sx,seatY+.085,seatZ+.18],[x+sx,seatY+.084,seatZ],[x+sx,seatY+.23,seatZ-.17]],.007)}
 if(!isSport){rb(coach,leather,0,seatY,-1.02,w*1.39,.17,.42,.06);rb(coach,leather,0,seatY+.27,-1.20,w*1.37,.49,.16,.055)}
 rb(coach,trim,0,belt-.10,front-.10,w*1.64,.16,.37,.05);rb(coach,alloy,0,belt-.04,front-.29,.31,.10,.035,.025);
 rb(coach,dashScreen,0,belt-.04,front-.311,.25,.075,.010,.012);const screen=add(coach,new T.PlaneGeometry(.245,.070),cabinScreenMaterial,0,belt-.04,front-.318);screen.rotation.y=Math.PI;for(const vx of [-.19,.19])rb(coach,alloy,vx,belt-.08,front-.30,.073,.028,.014,.004);
 rb(coach,trim,.39,belt+.020,front-.22,.34,.095,.16,.034);
 const cluster=add(coach,new T.PlaneGeometry(.27,.103),clusterMaterial,.39,belt+.027,front-.307);cluster.rotation.y=Math.PI;
 for(const vx of [-.465,-.315]){const a=rb(coach,dashScreen,vx,belt-.020,front-.315,.071,.056,.011,.012);a.rotation.x=.03}
 for(let i=0;i<3;i++)rb(coach,chrome,-.08+i*.075,belt-.144,front-.32,.035,.018,.012,.005);
 // Rear-view mirror, sun visors and pedal surfaces give believable cabin detail.
 rod(coach,trim,[0,roof-.07,roofF-.03],[0,roof-.16,roofF+.06],.011);
 rb(coach,trim,0,roof-.16,roofF+.03,.30,.075,.045,.015);
 rb(coach,chrome,0,roof-.16,roofF+.001,.261,.051,.010,.01);
 for(const x of [-.36,.36])rb(coach,trim,x,roof-.08,roofF-.04,.41,.035,.16,.012);
 for(const x of [.34,.45])rb(coach,chrome,x,.42,front-.12,.047,.11,.021,.011);
 let sw=add(coach,new T.TorusGeometry(.155,.023,9,28),trim,.39,belt-.035,front-.34);sw.rotation.x=.35;rod(coach,chrome,[.26,belt-.035,front-.34],[.52,belt-.035,front-.34],.012);
 rb(coach,leather,0,seatY+.08,.00,.20,.14,.77,.05);box(coach,chrome,0,seatY+.18,.20,.04,.10,.04);
 const rw=w*.64,bw=w*.87,cy=roof-.045,windowM=glass;
 // Curved roof crown and slope windows, visibly separate from the opaque body.
 surface(coach,top,14,16,(u,v)=>{const z=roofB+(roofF-roofB)*v,xx=(u*2-1)*rw*(1+.013*Math.sin(Math.PI*v));return [xx,cy+.045*(1-(u*2-1)**2),z]},true);
 panel(coach,windowM,[-bw,beltAt(front)+.006,front],[bw,beltAt(front)+.006,front],[rw,cy,roofF],[-rw,cy,roofF]);
 panel(coach,windowM,[bw,beltAt(back)+.006,back],[-bw,beltAt(back)+.006,back],[-rw,cy,roofB],[rw,cy,roofB]);
 // Wiper assemblies follow the windscreen plane instead of floating above it.
 const wind=(x,t)=>[x,beltAt(front)+.009+(cy-beltAt(front)-.009)*t,front+(roofF-front)*t+.013];
 for(const side of [-1,1]){const a=wind(side*.23,.045),b=wind(side*.08,.14),c=wind(side*.43,.22);rod(coach,trim,a,b,.009,6);rod(coach,trim,b,c,.008,6);rod(coach,trim,wind(side*.04,.13),wind(side*.51,.25),.008,6)}
 if(isSUV||kind==='Hatchback'||isTaxi){let y=beltAt(back)+.20,z=back+(roofB-back)*.18-.016;rod(coach,trim,[.09,y,z],[-.32,y-.035,z-.016],.010,6)}
 for(const s of [-1,1]){
  const edge=[s*bw,beltAt(front),front],af=[s*rw,cy,roofF],ab=[s*rw,cy,roofB],tailEdge=[s*bw,beltAt(back),back];
  path(coach,top,[edge,af,ab,tailEdge],.029);
  path(coach,trim,[[s*bw,beltAt(back)+.012,back],[s*bw,belt+.012,-.5],[s*bw,belt+.012,.46],edge],.014);
  // Window on driver door moves with the lower panel. Fixed rear window is separate.
  const sep=-.34,rt=[s*rw,cy,(roofB+roofF)/2-.06],b0=[s*bw,belt,sep],b1=[s*bw,beltAt(front),front];
  panel(coach,windowM,tailEdge,b0,rt,ab,s<0);
  if(s===1){const off=door.position.toArray(),f=q=>q.map((x,i)=>x-off[i]);panel(door,windowM,f(b0),f(b1),f(af),f(rt),true);path(door,trim,[f(b0),f(rt),f(af),f(b1)],.017);rb(door,chrome,.043,belt-.115,-.99,.034,.028,.16,.011)}
  else{panel(coach,windowM,b0,b1,af,rt);rb(coach,chrome,s*(w-.025),belt-.115,-.23,.034,.025,.15,.009)}
  path(coach,top,[b0,rt],.026);
 if(s===-1)for(const z of [-.35,.76]){const pts=[];for(let j=0;j<=8;j++){let q=side(s,z,.06+j*.11);q[0]-=.004;pts.push(q)}path(coach,trim,pts,.004)}
 for(const [a,b] of [[-half+.16,-.36],[.76,half-.24]]){const pts=[];for(let j=0;j<=10;j++){let q=side(s,a+(b-a)*j/10,.72);q[0]+=s*.004;pts.push(q)}path(coach,body,pts,.008)}
 if(!isSport)rb(coach,chrome,s*(w-.025),belt-.105,-.94,.025,.025,.15,.009);
  // Raised mirrors: glass on rear-facing surface, shaped body and integrated repeaters.
  rod(coach,trim,[s*bw,belt+.09,front-.12],[s*(w+.045),belt+.15,front-.10],.025);
  ell(coach,body,s*(w+.075),belt+.17,front-.10,.142,.065,.12);
  rb(coach,chrome,s*(w+.085),belt+.17,front-.208,.21,.083,.015,.015);
  rb(coach,headlight,s*(w+.07),belt+.17,front+.008,.18,.014,.01,.005);
  // Headlamps fit the front shoulders, with inner projectors and slim LED signature.
  const x=s*w*.60,z=half+.018,y=beltAt(half)-.055;
  const hd=isSport?.075:isSUV?.145:.105;const lampWidth=isSport?.49:isSUV?.42:.45;
  rb(coach,trim,x,y,z,lampWidth,hd,.035,.025);
  const lift=isSport?.050:isSUV?.046:.028;
  const strip=[[x-s*.20,y+.015,z+.025],[x-s*.07,y+.012,z+.031],[x+s*.06,y+lift*.6,z+.027],[x+s*.19,y+lift,z+.010]];path(coach,headlight,strip,.010);
  for(let j=0;j<2;j++){ell(coach,alloy,x+s*(j-.5)*.115,y-hd*.12,z+.023,.043,.034,.012);ell(coach,fogLamp,x+s*(j-.5)*.115,y-hd*.12,z+.033,.026,.023,.009)}
  rb(coach,amber,x+s*.184,y-.027,z+.02,.058,.017,.011,.006);
  const ry=beltAt(-half)-.055,rz=-half-.025,tailW=isSport?.54:.45;
  rb(coach,trim,x,ry,rz,tailW,.15,.05,.04);rb(coach,tail,x,ry+.026,rz-.032,tailW-.035,.043,.023,.015);
  rb(coach,reverseLamp,x-s*.09,ry-.041,rz-.035,.14,.026,.023,.008);
  path(coach,tail,[[x+s*.16,ry+.043,rz-.041],[x+s*.204,ry+.015,rz-.041],[x+s*.204,ry-.04,rz-.038]],.010);
  rb(coach,tail,s*w*.68,.33,-half-.044,.18,.033,.019,.011);
  if(isSport){rb(coach,trim,s*.67,.45,-.60,.05,.20,.43,.025);rb(coach,trim,s*.61,.36,half+.03,.40,.18,.03,.022)}
  let ex=add(coach,new T.CylinderGeometry(.062,.062,.14,18),chrome,s*.62,.27,-half-.08);ex.rotation.x=Math.PI/2;let bore=add(coach,new T.CircleGeometry(.046,18),dark,s*.62,.27,-half-.154);bore.rotation.y=Math.PI;
 }
 // Distinct fascia families; sport cars have large lower ducts, SUVs
 // tougher lower cladding, taxis/hatches wear narrower practical grilles.
 const zz=half+.025,grY=isSUV?.55:isSport?.39:.45,grW=isSUV?1.12:isSport?1.04:isTaxi?.70:.94,grH=isSUV?.27:isSport?.17:.20;
 rb(coach,chrome,0,grY,zz,grW+.035,grH+.026,.027,.035);
 rb(coach,grilleMesh,0,grY,zz+.016,grW,grH,.026,.028);
 if(isSUV){for(let i=0;i<7;i++)rb(coach,alloy,(i-3)*.145,grY,zz+.034,.055,grH-.037,.014,.006)}
 else if(isSport){for(let i=0;i<4;i++)rb(coach,alloy,0,grY-grH*.34+i*.037,zz+.034,grW-.07,.009,.012,.004)}
 else{for(let i=0;i<3;i++)rb(coach,chrome,0,grY-grH*.29+i*.056,zz+.035,grW-.055,.013,.014,.004)}
 // Lower bumper insert and fog lamps in recessed outer surrounds.
 for(const sign of [-1,1]){const lx=sign*w*.67;rb(coach,trim,lx,.36,zz+.012,isSport?.38:.26,isSport?.175:.13,.046,.030);
  if(isSport){for(let i=0;i<3;i++)rb(coach,alloy,lx,.305+i*.048,zz+.039,.28,.013,.015,.006)}
  else {rb(coach,alloy,lx,.36,zz+.036,.12,.072,.017,.019);ell(coach,fogLamp,lx,.36,zz+.047,.042,.030,.013)}}
 rb(coach,isSUV?trim:body,0,.275,zz,1.60,.11,.085,.028);
 rb(coach,dark,0,.222,zz+.012,1.48,.055,.061,.018);rb(coach,trim,0,.265,-half-.034,1.47,.081,.075,.022);
 // Flush hood seams and two subtle pressed character ribs running along bonnet.
 for(let side of [-1,1]){let pts=[];for(let k=0;k<=9;k++){const u=k/9,z=front+.035+(half-front-.11)*u;let x=side*width(z)*(.69+.06*u),f=x/(width(z)*.91);pts.push([x,beltAt(z)+.045*(1-f*f)+.003,z])}path(coach,trim,pts,.0032)}
 // Modest original maker badge (not a real automotive brand).
 ell(coach,chrome,0,beltAt(half)-.015,zz+.014,.051,.021,.009);ell(coach,alloy,0,beltAt(half)-.015,zz+.024,.035,.012,.008);
 plate(coach,0,.30,half+.083,false,isTaxi);plate(coach,0,.40,-half-.07,true,isTaxi);
 if(isTaxi){rb(coach,gold,0,roof+.09,-.18,.49,.18,.33,.05);
  const c=document.createElement('canvas');c.width=128;c.height=32;const x=c.getContext('2d');x.fillStyle='#f8d24a';x.fillRect(0,0,128,32);x.fillStyle='#1a2025';x.font='bold 20px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('TAXI',64,16);
  const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;const lamp=new T.MeshBasicMaterial({map:tex});
  add(coach,new T.PlaneGeometry(.36,.10),lamp,0,roof+.09,-.004);const back=add(coach,new T.PlaneGeometry(.36,.10),lamp,0,roof+.09,-.356);back.rotation.y=Math.PI;
 }
 if(kind==='Supercar'){rb(coach,alloy,0,.90,-1.74,1.85,.075,.28,.03);for(const x of [-.62,.62])rb(coach,trim,x,.78,-1.74,.075,.22,.12,.018)}
 // Preserve real door hinges and spinning wheels while merging static car meshes.
 mergeGroup(coach);mergeGroup(door);
 // At distance retain the correct silhouette, window rake, wheel arches,
 // paint and lamps using coarse surfaces. Keep wheels outside this LOD.
 const nearBody=new T.Group(),farBody=new T.Group();nearBody.add(coach,door);
 const farGlass=mat('Distance laminated glazing',0x243a46,.19,.24);
 for(const sideSign of [-1,1]){
  surface(farBody,body,30,3,(u,v)=>side(sideSign,-half+2*half*v,u),sideSign===-1);
  panel(farBody,farGlass,[sideSign*bw,beltAt(back),back],[sideSign*bw,beltAt(front),front],[sideSign*rw,cy,roofF],[sideSign*rw,cy,roofB],sideSign>0);
  rb(farBody,headlight,sideSign*w*.60,beltAt(half)-.055,half+.027,.41,.062,.029,.012);
  rb(farBody,tail,sideSign*w*.60,beltAt(-half)-.03,-half-.04,.41,.062,.022,.01);
  rb(farBody,trim,sideSign*w*.9,.25,0,.13,.10,1.45,.017)
 }
 for(const [from,to] of [[-half,back],[front,half]])surface(farBody,body,5,6,(u,v)=>{const z=from+(to-from)*v,f=u*2-1;return [f*width(z)*.91,beltAt(z)+.045*(1-f*f),z]},true);
 for(const [z,sgn] of [[-half,-1],[half,1]])surface(farBody,body,4,8,(u,v)=>{const f=u*2-1;return [f*width(z)*(.91+.09*Math.sin(Math.PI*v)),.27+v*(beltAt(z)-.27),z+sgn*.018*(1-f*f)]},sgn<0);
 surface(farBody,top,5,6,(u,v)=>{const f=u*2-1;return [f*rw,cy+.045*(1-f*f),roofB+(roofF-roofB)*v]},true);
 panel(farBody,farGlass,[-bw,beltAt(front),front],[bw,beltAt(front),front],[rw,cy,roofF],[-rw,cy,roofF]);
 panel(farBody,farGlass,[bw,beltAt(back),back],[-bw,beltAt(back),back],[-rw,cy,roofB],[rw,cy,roofB]);
 // B-pillars, bumpers and the plate stay readable far away.
 for(const sign of [-1,1])for(const z of [front-.11,(roofF+roofB)*.5,back+.13])rod(farBody,top,[sign*bw,belt+.02,z],[sign*rw,cy,Math.max(roofB,Math.min(roofF,z))],.022,5);
 rb(farBody,grilleMesh,0,grY,half+.034,grW,grH,.037,.02);
 rb(farBody,trim,0,.255,-half-.035,w*1.55,.08,.063,.015);
 if(isTaxi)rb(farBody,gold,0,roof+.09,-.18,.49,.18,.33,.04);
 mergeGroup(farBody);const bodyLOD=new T.LOD();bodyLOD.name='VehicleBodyLOD';bodyLOD.addLevel(nearBody,0);bodyLOD.addLevel(farBody,28,.12);g.add(bodyLOD);
 g.userData.assetName=kind;g.userData.wheelRadius=r;g.userData.wheelbase=axle*2;g.userData.bounds=[w+.035,half+.16];g.userData.seat=[.39,seatY-.92,seatZ];g.userData.driverSide=1;return g;
}
function makeRickshaw(){
 const g=new T.Group(),body=new T.Group();g.add(body);const black=paint(0x202326),yellow=paint(0xe2b425);
 // Open passenger cabin, three wheels, actual tubular roof pillars, windshield, meters and seat.
 rb(body,black,0,.49,-.32,1.30,.48,1.78,.19);rb(body,black,0,.48,.70,.65,.43,.65,.16);
 rb(body,yellow,0,.92,.66,.92,.42,.48,.12);rb(body,roofCanvas,0,1.82,-.19,1.35,.18,1.88,.08);
 for(const s of [-1,1]){rod(body,yellow,[s*.61,.68,-1.09],[s*.60,1.76,-1.09],.047);rod(body,yellow,[s*.43,1.08,.87],[s*.54,1.72,.63],.042);rod(body,trim,[s*.60,1.75,-1.07],[s*.54,1.72,.63],.025);
 rb(body,black,s*.58,.63,-.77,.14,.39,.66,.05);rb(body,yellow,s*.57,1.72,-.12,.05,.10,1.55,.02);
 rb(body,tail,s*.43,.65,-1.21,.15,.13,.055,.022);rb(body,amber,s*.44,.96,.89,.10,.07,.03,.02);
 ell(body,chrome,s*.66,1.32,.71,.10,.065,.035);rod(body,chrome,[s*.44,1.18,.73],[s*.66,1.32,.71],.016);
 let wh=wheel(.30,.145);wh.name='Wheel_'+s;wh.position.set(s*.57,.30,-.75);g.add(wh)}
 panel(body,glass,[-.43,1.08,.88],[.43,1.08,.88],[.52,1.72,.63],[-.52,1.72,.63]);path(body,trim,[[-.40,1.11,.88],[0,1.11,.88],[.40,1.11,.88]],.022);
 rb(body,leather,0,.75,.21,.48,.13,.43,.05);rb(body,leather,0,1.00,.00,.48,.40,.12,.04);
 rb(body,leather,0,.77,-.71,1.08,.16,.50,.055);rb(body,leather,0,1.09,-.99,1.08,.53,.13,.05);
 rod(body,chrome,[-.35,1.13,.66],[.35,1.13,.66],.024);rb(body,trim,-.27,1.16,.66,.20,.12,.09,.025);
 ell(body,alloy,0,.89,.941,.164,.141,.035);ell(body,headlight,0,.89,.963,.129,.112,.035);rb(body,trim,0,.59,1.12,.35,.16,.16,.07);
 // Familiar Mumbai permit and fare-meter cues without displaying a real plate.
 const mcanvas=document.createElement('canvas');mcanvas.width=96;mcanvas.height=32;const ctx=mcanvas.getContext('2d');ctx.fillStyle='#202729';ctx.fillRect(0,0,96,32);ctx.fillStyle='#ff6644';ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='bold 19px monospace';ctx.fillText('FARE',48,16);const map=new T.CanvasTexture(mcanvas);map.colorSpace=T.SRGBColorSpace;add(body,new T.PlaneGeometry(.16,.055),new T.MeshBasicMaterial({map}),-.27,1.16,.605).rotation.y=Math.PI;
 for(const side of [-1,1]){rb(body,gold,side*.60,.65,-.61,.035,.034,.60,.008);rb(body,chrome,side*.63,.54,-.39,.045,.031,.43,.007);
  rod(body,trim,[side*.52,.88,-1.06],[side*.49,1.53,-1.06],.017,6);rb(body,amber,side*.54,.70,-1.24,.087,.043,.028,.009)}
 rb(body,alloy,0,.58,-1.23,.73,.055,.045,.019);
 let front=wheel(.29,.14);front.name='Wheel_front';front.userData.front=true;front.position.set(0,.29,.92);g.add(front);ell(body,black,0,.48,.91,.20,.11,.31);plate(body,0,.54,-1.24,true,true);mergeGroup(body);g.userData.assetName='Rickshaw';g.userData.wheelRadius=.3;g.userData.wheelbase=1.67;g.userData.bounds=[.69,1.30];g.userData.seat=[0,-.14,.21];return g;
}
// Original Mumbai-inspired city bus, with an auditable road footprint,
// actual empty cabin rather than a solid body behind painted windows, and
// independent sliding passenger doors on the +X curb side.
function makeCityBus(){
 const g=new T.Group(),body=new T.Group();g.add(body);
 const red=mat('City bus vermilion',0xa52d27,.36,.24,{clearcoat:.46,clearcoatRoughness:.2}),
 cream=mat('City bus cream enamel',0xdacfaa,.47,.14),rubberStep=mat('Rubber bus floor',0x414549,.92),
 enamel=mat('Window mullion beige',0xc7baa0,.55,.13),seatMat=mat('Woven bus vinyl',0x354d59,.82),seatFrame=mat('Bus seating frames',0x5e6667,.54,.5),
 handRail=mat('Bus rail yellow',0xe8b638,.43,.26),busGlass=mat('Bus safety glazing',0x628088,.13,.17,{transparent:true,opacity:.36,side:T.DoubleSide,depthWrite:false,envMapIntensity:.95});
 const w=1.06,L=3.45,wheelR=.43,axles=[-2.14,2.47],floor=.61,roofY=2.80;
 const doorA=1.365,doorB=2.195;
 // Chassis, underbody, wheel arch liners and separate anti-slip cabin floor.
 rb(body,dark,0,.29,0,1.73,.24,5.96,.05);box(body,rubberStep,0,floor-.065,0,1.91,.10,6.55);
 rb(body,cream,0,2.73,0,2.11,.22,6.83,.09);
 rb(body,cream,0,2.86,0,1.62,.075,5.93,.03);
 rb(body,red,0,.49,L,1.99,.48,.11,.04);rb(body,red,0,.49,-L,1.99,.48,.11,.04);
 rb(body,trim,0,.235,L+.012,1.94,.13,.10,.035);rb(body,trim,0,.235,-L-.012,1.94,.13,.10,.035);
 const arch=(z)=>{let y=.31;for(const a of axles){const d=Math.abs(z-a),r=wheelR+.055;if(d<r)y=Math.max(y,wheelR+Math.sqrt(r*r-d*d))}return y};
 for(const s of [-1,1]){
   const cuts=s>0?[[-L,doorA],[doorB,L]]:[[-L,L]];
   for(const [a,b] of cuts){surface(body,red,Math.ceil((b-a)*13),2,(u,v)=>{const z=a+(b-a)*v,lo=arch(z);return [s*w,lo+(1.24-lo)*u,z]},s<0)}
   // Cream belt stripe and roof fascia have a gap at the moving door.
   for(const [a,b] of cuts){box(body,cream,s*(w-.005),1.25,(a+b)/2,.022,.096,b-a);box(body,cream,s*(w-.005),2.59,(a+b)/2,.022,.17,b-a)}
   box(body,cream,s*(w-.005),2.70,0,.018,.09,6.78);
   const windows=s>0?[[-3.33,-2.17],[-2.10,-.91],[-.84,.35],[.42,doorA],[doorB,3.33]]:[[-3.33,-2.12],[-2.05,-.84],[-.77,.44],[.51,1.72],[1.79,3.33]];
   for(const [a,b] of windows){
    const z=(a+b)/2,wd=b-a;
    // Separate glass panes with rubber seals and a small sliding upper sash.
    box(body,busGlass,s*(w-.01),1.95,z,.015,1.15,wd-.026);
    box(body,enamel,s*(w-.004),1.90,z,.035,.025,wd-.026);
    box(body,trim,s*(w+.002),2.49,z,.019,.023,wd-.020);box(body,trim,s*(w+.002),1.37,z,.019,.023,wd-.020);
    box(body,enamel,s*(w-.006),1.95,a,.049,1.20,.042);box(body,enamel,s*(w-.006),1.95,b,.049,1.20,.042);
    box(body,enamel,s*(w-.007),2.20,z+.18,.028,.48,.022);
   }
   // Drip rail, stepped wheel arches, markers, side access-panels.
   box(body,trim,s*(w+.004),2.60,0,.022,.026,6.72);
   for(const az of axles){const pts=[];for(let i=0;i<=20;i++){const t=Math.PI*i/20;pts.push([s*(w+.004),wheelR+(wheelR+.055)*Math.sin(t),az+(wheelR+.055)*Math.cos(t)])}path(body,trim,pts,.018);
    surface(body,trim,20,3,(u,v)=>{const t=v*Math.PI,z=az+(wheelR+.055)*Math.cos(t),y=wheelR+(wheelR+.055)*Math.sin(t);return[s*(w-u*.22),y,z]},s<0)}
   for(const z of [-2.95,-.85,.57,3.04])rb(body,amber,s*(w+.012),.56,z,.015,.054,.14,.012);
   for(const z of [-1.42,-.35]){box(body,trim,s*(w+.003),.75,z,.009,.38,.82);box(body,red,s*(w+.010),.75,z,.011,.355,.793);rb(body,alloy,s*(w+.018),.80,z+.22,.014,.026,.11,.005)}
   if(s<0)for(let i=0;i<8;i++)rb(body,trim,-(w+.007),.76,-3.10+i*.071,.011,.022,.035,.003);
   for(const az of axles){const wh=wheel(wheelR,.22);wh.name='Wheel_bus_'+s+'_'+az;wh.userData.front=az>0;wh.position.set(s*.97,wheelR,az);g.add(wh)}
 }
 // End walls, real glass, external route signs and familiar lamp clusters.
 for(const sign of [-1,1]){
   const z=sign*L;
   rb(body,red,0,1.0,z,2.10,.52,.08,.018);rb(body,cream,0,2.57,z,2.08,.20,.08,.021);
   box(body,busGlass,0,1.93,z,1.95,1.12,.028);
   box(body,trim,0,1.36,z,1.97,.03,.037);box(body,trim,0,2.50,z,1.97,.032,.037);
   box(body,enamel,0,1.93,z,.04,1.17,.045);
   for(const s of [-1,1]){const x=s*.77,yy=sign>0?.77:.81;rb(body,trim,x,yy,z+sign*.033,.30,.23,.047,.033);
    if(sign>0){rb(body,headlight,x,yy+.034,z+.062,.235,.102,.022,.019);rb(body,amber,x,yy-.061,z+.062,.19,.044,.023,.011);rb(body,fogLamp,x,.38,z+.064,.112,.064,.023,.011)}
    else{rb(body,tail,x,yy+.052,z-.062,.223,.075,.023,.019);rb(body,amber,x,yy-.025,z-.062,.197,.047,.023,.01);rb(body,reverseLamp,x,yy-.073,z-.062,.13,.028,.022,.008)}
   }
 }
 // Small wipers sit on the outer face of front windscreen.
 for(const s of [-1,1]){rod(body,trim,[s*.24,1.42,L+.035],[s*.44,1.75,L+.037],.015,6);rod(body,trim,[s*.34,1.57,L+.039],[s*.64,1.92,L+.039],.014,6)}
 rb(body,grilleMesh,0,.76,L+.050,1.02,.18,.029,.025);for(let i=0;i<5;i++)box(body,alloy,0,.695+i*.029,L+.068,.94,.009,.014);
 for(let i=0;i<7;i++)box(body,trim,0,.77+i*.038,-L-.048,1.01,.011,.020);
 plate(body,0,.39,L+.074,false,true);plate(body,0,.40,-L-.074,true,true);
 function busSign(w,h,fg,bg,lines){const cn=document.createElement('canvas');cn.width=384;cn.height=80;const c=cn.getContext('2d');c.fillStyle=bg;c.fillRect(0,0,384,80);c.textAlign='center';c.textBaseline='middle';c.fillStyle=fg;c.font='bold 28px sans-serif';c.fillText(lines[0],192,27);c.font='bold 16px sans-serif';c.fillText(lines[1],192,58);const map=new T.CanvasTexture(cn);map.colorSpace=T.SRGBColorSpace;return {geo:new T.PlaneGeometry(w,h),mat:new T.MeshBasicMaterial({map})}}
 const display=busSign(1.55,.23,'#ffc663','#212528',['MUMBAI CITY BUS','NEIGHBOURHOOD SERVICE']);
 add(body,display.geo,display.mat,0,2.585,L+.053);const rearDisplay=add(body,display.geo,display.mat,0,2.585,-L-.053);rearDisplay.rotation.y=Math.PI;
 const sideBoard=busSign(2.00,.38,'#f7edc8','#9d2a25',['MUMBAI CITY BUS','SAFE • CITY SERVICE']);
 for(const s of [-1,1]){const sign=add(body,sideBoard.geo,sideBoard.mat,s*(w+.018),1.03,-.44);sign.rotation.y=s*Math.PI/2}
 // Mirrors, real open aisle, driver position, vinyl seats, stanchions,
 // grab handles, floor steps and a modest interior ceiling light.
 for(const s of [-1,1]){rod(body,trim,[s*.91,2.35,L-.22],[s*1.13,2.37,L+.035],.031,6);rb(body,trim,s*1.13,2.23,L+.03,.155,.31,.098,.027);rb(body,chrome,s*1.13,2.23,L-.026,.122,.252,.014,.018)}
 for(const z of [-2.66,-1.84,-1.02,-.20,.62]){
   for(const s of [-1,1]){
    if(s>0&&z>.55)continue;
    const x=s*.60;rb(body,seatMat,x,.97,z,.64,.12,.49,.04);rb(body,seatMat,x,1.23,z-.245,.64,.44,.09,.030);
    box(body,seatFrame,x,.76,z-.04,.07,.33,.07);rod(body,seatFrame,[x-s*.23,.94,z-.23],[x-s*.23,.77,z+.22],.024,6);
    rod(body,handRail,[x-s*.28,1.39,z-.25],[x+s*.20,1.39,z-.25],.017,6);
   }
 }
 rb(body,seatMat,-.59,1.06,2.28,.53,.14,.48,.04);rb(body,seatMat,-.59,1.37,2.02,.53,.58,.12,.034);
 rb(body,trim,-.58,1.22,3.03,.70,.20,.41,.05);const steering=add(body,new T.TorusGeometry(.18,.026,7,24),alloy,-.58,1.39,2.83);steering.rotation.x=.82;rod(body,trim,[-.76,1.39,2.83],[-.40,1.39,2.83],.017,6);
 rb(body,dashScreen,-.56,1.34,2.84,.24,.065,.018,.009);rb(body,trim,.42,1.02,2.96,.57,.41,.26,.035);
 for(const z of [-2.68,-.99,.65]){for(const s of [-1,1]){rod(body,handRail,[s*.39,floor,z],[s*.39,2.57,z],.026,8);}rod(body,handRail,[-.39,2.52,z],[.39,2.52,z],.022,8)}
 for(const s of [-1,1]){rod(body,handRail,[s*.36,2.49,-2.8],[s*.36,2.49,1.05],.026,8);for(let i=0;i<6;i++){const z=-2.55+i*.61;rod(body,trim,[s*.36,2.48,z],[s*.36,2.31,z],.009,5);let grip=add(body,new T.TorusGeometry(.075,.011,5,12),handRail,s*.36,2.24,z);grip.rotation.y=Math.PI/2}}
 const cabinLight=mat('Bus interior light',0xf4e4bc,.55,.02,{emissive:0xffe3a7,emissiveIntensity:.42});
 for(const z of [-1.8,-.35,1.08])rb(body,cabinLight,0,2.61,z,.33,.040,.62,.014);
 // The +X passenger entrance has two genuinely movable panels.
 box(body,trim,1.003,.44,(doorA+doorB)/2,.19,.15,doorB-doorA);
 box(body,rubberStep,.92,.32,(doorA+doorB)/2,.32,.065,doorB-doorA);
 for(const z of [doorA,doorB]){box(body,cream,w-.008,1.53,z,.047,1.95,.048);rod(body,handRail,[.80,.63,z],[.80,2.38,z],.024,7)}
 box(body,cream,w-.008,2.52,(doorA+doorB)/2,.05,.10,doorB-doorA);
 for(const [name,z] of [['BusFrontDoorL',1.57],['BusFrontDoorR',1.99]]){
   const d=new T.Group();d.name=name;d.position.set(w+.008,0,z);g.add(d);
   // thin real glazed leaves; clear centre when panels slide apart.
   box(d,red,0,.88,0,.045,.70,.40);box(d,cream,0,1.26,0,.047,.075,.40);
   box(d,busGlass,0,1.86,0,.035,1.10,.351);
   for(const dz of [-.188,.188])box(d,trim,0,1.51,dz,.053,1.91,.031);
   box(d,cream,0,2.42,0,.053,.06,.401);rb(d,alloy,.029,1.30,0,.021,.10,.068,.01);
   mergeGroup(d);
 }
 mergeGroup(body);
 g.userData.assetName='CityBus';g.userData.bounds=[1.08,3.50];g.userData.wheelRadius=wheelR;g.userData.wheelbase=axles[1]-axles[0];
 g.userData.seat=[-.59,.14,2.28];g.userData.passengerDoorSide=1;return g;
}
function copyCar(t){const g=t.clone(true);g.userData={...t.userData};g.userData.wheels=g.children.filter(o=>o.name.startsWith('Wheel_'));g.userData.wheelSpinners=g.userData.wheels.map(o=>o.getObjectByName('WheelSpin')||o);g.userData.frontWheelPivots=g.userData.wheels.filter(o=>o.userData.front);return g}
export function detailedVehicle(kind,parent,color){if(!profiles[kind]&&kind!=='Rickshaw'&&kind!=='CityBus')return null;const key=kind+':'+color;if(!cache.has(key))cache.set(key,kind==='Rickshaw'?makeRickshaw():kind==='CityBus'?makeCityBus():makeCar(kind,color));const g=copyCar(cache.get(key));if(parent)parent.add(g);return g}
export function detailedBike(color,sport=true){
 const key='bike:'+sport+':'+color;if(cache.has(key))return copyCar(cache.get(key));const g=new T.Group(),b=new T.Group();g.add(b);const p=paint(color),r=sport?.33:.27,ax=sport?.72:.62,wy=r;
 for(const z of [-ax,ax]){let w=wheel(r,sport?(z<0?.18:.13):.12);w.name='Wheel_'+z;w.userData.front=z>0;w.position.set(0,wy,z);g.add(w)}
 const seatY=sport?.85:.75;const frame=sport?alloy:p;
 for(const s of [-1,1]){rod(b,chrome,[s*.12,wy,ax],[s*.10,1.00,.36],.031);rod(b,chrome,[s*.12,wy,-ax],[s*.14,.57,-.06],.032);
 rod(b,frame,[s*.12,.78,.40],[s*.16,.48,-.21],.040);rod(b,frame,[s*.16,.48,-.21],[s*.10,.73,-.57],.033);
 rod(b,trim,[s*.22,.51,.05],[s*.30,.51,.05],.024);rb(b,trim,s*.30,.51,.05,.10,.03,.10,.014);
 rod(b,chrome,[s*.15,.97,.39],[s*.35,1.02,.37],.024);rb(b,trim,s*.33,1.02,.37,.15,.047,.047,.02);rod(b,chrome,[s*.23,1.03,.39],[s*.39,1.14,.46],.012);ell(b,trim,s*.40,1.15,.46,.095,.045,.035);rb(b,chrome,s*.40,1.15,.425,.14,.061,.013,.018)}
 if(sport){
  surface(b,p,15,20,(u,v)=>{const a=u*Math.PI*2,z=-.38+v*.76,rx=.04+.23*Math.sin(Math.PI*v)**.65,ry=.055+.18*Math.sin(Math.PI*v)**.75;return [Math.sin(a)*rx,.76+Math.cos(a)*ry,z]},true);rb(b,leather,0,seatY,-.41,.34,.10,.46,.043);ell(b,p,0,.78,-.72,.21,.12,.28);
  // sculpted fairing, radiator intakes, windscreen and front fender.
  for(const s of [-1,1]){surface(b,p,14,12,(u,v)=>{let z=-.14+v*.77,y=.43+u*.39;const x=s*(.16+.16*Math.sin(Math.PI*v)*Math.sin(Math.PI*u*.87));return [x,y+(1-v)*.04+v*.02,z]},s===-1);
  rb(b,trim,s*.265,.59,.33,.045,.18,.24,.027);for(let i=0;i<4;i++)rb(b,alloy,s*.285,.50+i*.047,.33,.024,.018,.20,.004)}
  surface(b,p,12,14,(u,v)=>{const f=u*2-1,z=.30+v*.44;return [f*(.26-.09*v),.86+.17*(1-f*f)-.055*v,z]},true);
  rb(b,trim,0,.92,.69,.37,.13,.045,.02);for(const s of [-1,1])path(b,headlight,[[s*.025,.913,.722],[s*.12,.93,.717],[s*.175,.954,.69]],.018);
  surface(b,glass,9,12,(u,v)=>{const f=u*2-1;return [f*(.20-.05*v),1.00+.19*v-.035*f*f,.56-.16*v]},true);
  for(let i=0;i<6;i++)rb(b,alloy,0,.39+i*.039,-.04,.32,.023,.29,.01);
  for(const x of [-.09,.09]){rod(b,chrome,[x,.50,.07],[x,.32,.34],.023);rod(b,chrome,[x,.32,.34],[x,.28,-.42],.025)}
  rod(b,chrome,[.24,.40,-.09],[.24,.47,-.68],.055,16);
 }else{
  ell(b,p,0,.58,-.38,.26,.20,.51);rb(b,leather,0,seatY,-.33,.38,.11,.69,.05);rb(b,p,0,.39,.02,.41,.11,.74,.045);ell(b,p,0,.74,.46,.26,.38,.16);ell(b,p,0,1.00,.44,.23,.14,.15);ell(b,headlight,0,1.02,.58,.17,.09,.043);rb(b,chrome,.20,.36,-.5,.11,.09,.43,.035)
 }
 ell(b,p,0,wy+r*.91,ax,.18,.09,.32);rb(b,tail,0,seatY+.025,-ax-.16,.25,.075,.035,.022);plate(b,0,seatY-.14,-ax-.20,true);mergeGroup(b);g.userData.wheelRadius=r;g.userData.wheelbase=ax*2;g.userData.bounds=[.41,ax+.23];g.userData.seat=[0,seatY-.92,-.35];g.userData.assetName=sport?'Superbike':'Scooter';cache.set(key,g);return copyCar(g)
}

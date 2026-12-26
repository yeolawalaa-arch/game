// Original proportioned automotive models, built from separate coachwork, wheel wells,
// glazing, cabin fixtures, tyres, functional doors and lamp assemblies. No external brands.
import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {mergeGroup} from './batch.js';
const V=(x,y,z)=>new T.Vector3(x,y,z), cache=new Map(), mats=new Map();
function mat(name,color,roughness=.5,metalness=0,extra={}){let k=name+':'+color;if(!mats.has(k)){const m=new T.MeshPhysicalMaterial({name,color,roughness,metalness,...extra});mats.set(k,m)}return mats.get(k)}
const rubber=mat('Tyre rubber',0x13161a,.88),tread=mat('Tyre tread',0x25282a,.88),dark=mat('Underbody',0x15191c,.7),chrome=mat('Machined alloy',0xbfc5c8,.24,.85),alloy=mat('Alloy shadow',0x3a4249,.3,.7),brake=mat('Brake disc',0x747b80,.47,.8),caliper=mat('Caliper',0xb83e26,.35,.5),trim=mat('Rubber seals',0x11171b,.86),leather=mat('Cabin upholstery',0x383331,.83),stitch=mat('Upholstery piping',0xa49a8b,.8),glass=mat('Laminated glazing',0x2b424f,.055,.28,{transparent:true,opacity:.79,depthWrite:false,side:T.DoubleSide,envMapIntensity:1.3}),headlight=mat('Headlamp projector',0xd6e7ee,.1,.25,{emissive:0xa1c9ed,emissiveIntensity:.16}),tail=mat('Red LED',0xa20915,.22,.3,{emissive:0xb5131d,emissiveIntensity:.4}),amber=mat('Indicator',0xf19b28,.25,.25),paint=(c)=>mat('Automotive lacquer',c,.22,.53,{clearcoat:1,clearcoatRoughness:.09,envMapIntensity:1.08}),roofCanvas=mat('Woven auto roof',0x232527,.95),gold=paint(0xe5b520);
const coords=new T.BoxGeometry(1,1,1),baseSphere=new T.SphereGeometry(1,16,10);
function add(g,geo,m,x=0,y=0,z=0){const o=new T.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=!m.transparent;o.receiveShadow=true;o.userData.noCollider=true;g.add(o);return o}
function box(g,m,x,y,z,w,h,d){const o=add(g,coords,m,x,y,z);o.scale.set(w,h,d);return o}
function rb(g,m,x,y,z,w,h,d,r=.04){return add(g,new RoundedBoxGeometry(w,h,d,Math.min(w,h,d)<.14?1:2,Math.min(r,w/2,h/2,d/2)),m,x,y,z)}
function ell(g,m,x,y,z,rx,ry,rz){const o=add(g,baseSphere,m,x,y,z);o.scale.set(rx,ry,rz);return o}
function rod(g,m,a,b,r=.012,n=8){a=V(...a);b=V(...b);const d=b.clone().sub(a),o=add(g,new T.CylinderGeometry(r,r,d.length(),n),m);o.position.copy(a.addScaledVector(d,.5));o.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());return o}
function path(g,m,points,r=.01){const c=new T.CatmullRomCurve3(points.map(p=>V(...p)));return add(g,new T.TubeGeometry(c,Math.max(10,points.length*3),r,6,false),m)}
function surface(g,m,rows,cols,fn,reverse=false){let p=[],u=[],idx=[];for(let i=0;i<=rows;i++)for(let j=0;j<=cols;j++){p.push(...fn(j/cols,i/rows));u.push(j/cols,i/rows)}for(let i=0;i<rows;i++)for(let j=0;j<cols;j++){let a=i*(cols+1)+j,b=a+cols+1;idx.push(...(reverse?[a,b,a+1,b,b+1,a+1]:[a,a+1,b,b,a+1,b+1]))}const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(p,3));geo.setAttribute('uv',new T.Float32BufferAttribute(u,2));geo.setIndex(idx);geo.computeVertexNormals();return add(g,geo,m)}
function panel(g,m,a,b,c,d,reverse=false){return surface(g,m,5,5,(u,v)=>a.map((x,i)=>(x*(1-u)+b[i]*u)*(1-v)+(d[i]*(1-u)+c[i]*u)*v),reverse)}
function tireGeometry(radius,width){const p=[[-.5,.59],[-.49,.78],[-.46,.91],[-.38,.98],[-.28,1],[.28,1],[.38,.98],[.46,.91],[.49,.78],[.5,.59],[.44,.59],[-.44,.59],[-.5,.59]].map(([x,r])=>new T.Vector2(radius*r,x*width));const geo=new T.LatheGeometry(p,40);geo.rotateZ(Math.PI/2);return geo}
function wheel(radius,width){const key='wheel:'+radius+':'+width;if(cache.has(key))return cache.get(key).clone(true);const w=new T.Group();w.name='Wheel_Detailed';add(w,tireGeometry(radius,width),rubber);
 // Circumferential channels plus staggered shoulder blocks are modelled, not painted onto a solid disk.
 for(let k=0;k<40;k++){const a=k*Math.PI*2/28;for(const f of [-1,1]){let s=box(w,tread,f*width*.35,Math.cos(a)*radius*.988,Math.sin(a)*radius*.988,width*.18,.0025,radius*.055);s.rotation.x=a;s.rotation.y=f*.25}}
 for(const s of [-1,1]){let outer=add(w,new T.TorusGeometry(radius*.69,.018,8,32),chrome,s*width*.48);outer.rotation.y=Math.PI/2;
 const disc=add(w,new T.CylinderGeometry(radius*.48,radius*.48,.015,32),brake,s*width*.18);disc.rotation.z=Math.PI/2;
 rb(w,caliper,s*width*.29,radius*.32,.02,.045,.13,.07,.016);
 for(let k=0;k<5;k++){const a=k*Math.PI*2/5;for(const d of [-.18,.18]){let x=s*width*.45;rod(w,alloy,[x,Math.cos(a)*radius*.16,Math.sin(a)*radius*.16],[x,Math.cos(a+d)*radius*.64,Math.sin(a+d)*radius*.64],.021);rod(w,chrome,[x+s*.010,Math.cos(a)*radius*.16,Math.sin(a)*radius*.16],[x+s*.01,Math.cos(a+d)*radius*.64,Math.sin(a+d)*radius*.64],.009)}}
 let hub=add(w,new T.CylinderGeometry(radius*.18,radius*.18,.025,20),alloy,s*width*.49);hub.rotation.z=Math.PI/2;
 for(let k=0;k<5;k++){const a=k*Math.PI*2/5;ell(w,chrome,s*(width*.50+.017),Math.cos(a)*radius*.125,Math.sin(a)*radius*.125,.012,.012,.012)}}
 mergeGroup(w);w.traverse(o=>{if(o.isMesh)o.castShadow=false});
 const simple=new T.Group(),t=add(simple,new T.CylinderGeometry(radius,radius,width,18),rubber);t.rotation.z=Math.PI/2;
 for(const s of [-1,1]){const h=add(simple,new T.CylinderGeometry(radius*.69,radius*.69,.018,16),alloy,s*width*.5);h.rotation.z=Math.PI/2;let rim=add(simple,new T.TorusGeometry(radius*.63,.018,5,16),chrome,s*(width*.5+.013));rim.rotation.y=Math.PI/2}
 simple.traverse(o=>{if(o.isMesh)o.castShadow=false});const pivot=new T.Group(),lod=new T.LOD();lod.addLevel(w,0);lod.addLevel(simple,17,0.12);pivot.add(lod);cache.set(key,pivot);return pivot.clone(true)}
const profiles={
 Sedan:{half:1.98,w:.9,roof:1.49,belt:.85,front:.80,back:-1.37,roofF:.23,roofB:-.77,axle:1.21,r:.33,tire:.225},
 SUV:{half:2.03,w:.95,roof:1.77,belt:1.01,front:.81,back:-1.75,roofF:.40,roofB:-1.43,axle:1.25,r:.38,tire:.25},
 Hatchback:{half:1.82,w:.84,roof:1.48,belt:.86,front:.77,back:-1.57,roofF:.22,roofB:-1.28,axle:1.10,r:.32,tire:.205},
 Coupe:{half:2.01,w:.94,roof:1.33,belt:.81,front:.77,back:-1.55,roofF:.16,roofB:-.61,axle:1.23,r:.34,tire:.255},
 Supercar:{half:2.06,w:1.01,roof:1.18,belt:.74,front:.93,back:-1.44,roofF:.42,roofB:-.45,axle:1.26,r:.35,tire:.27},
 Taxi:{half:1.82,w:.84,roof:1.54,belt:.85,front:.77,back:-1.49,roofF:.22,roofB:-1.18,axle:1.10,r:.32,tire:.21}
};
let plateMat;
function plate(g,x,y,z,back=false,taxi=false){const key=taxi?'taxi':'general';if(!plateMat)plateMat={};if(!plateMat[key]){const c=document.createElement('canvas');c.width=256;c.height=64;const ctx=c.getContext('2d');ctx.fillStyle=taxi?'#e7bb29':'#e9e8dd';ctx.fillRect(0,0,256,64);ctx.strokeStyle='#323233';ctx.lineWidth=3;ctx.strokeRect(4,4,248,56);ctx.fillStyle='#14171a';ctx.font='bold 35px monospace';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('MH GAME',128,32);let map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;plateMat[key]=new T.MeshStandardMaterial({map,roughness:.79})}const o=add(g,new T.PlaneGeometry(.47,.115),plateMat[key],x,y,z);o.rotation.y=back?Math.PI:0}
function makeCar(kind,c){
 const p=profiles[kind],g=new T.Group(),coach=new T.Group(),{w,half,belt,roof,front,back,roofF,roofB,axle,r,tire}=p;g.add(coach);const isSport=kind==='Supercar'||kind==='Coupe',isTaxi=kind==='Taxi',isSUV=kind==='SUV',body=paint(isTaxi?0x171b1d:c),top=isTaxi?gold:body;
 const low=z=>{let arc=.27;for(const a of [-axle,axle]){const d=Math.abs(z-a),rad=r+.065;if(d<rad)arc=Math.max(arc,r+Math.sqrt(rad*rad-d*d))}return arc};
 const width=z=>w*(.84+.16*Math.min(1,(half-Math.abs(z))/.27)+.023*Math.exp(-Math.pow((Math.abs(z)-axle)/.37,2)));
 const beltAt=z=>belt-(isSport?.15:.105)*Math.pow(Math.abs(z)/half,3);
 const side=(s,z,v)=>[s*width(z)*(.91+.09*Math.sin(Math.PI*v)),low(z)+(beltAt(z)-low(z))*v,z];
 const doorStart=-.35,doorEnd=.76,mid=[-half,doorStart,doorEnd,half];
 // Split outer left side into a real hinged door and separate fenders.
 let door=new T.Group();door.name='DriverDoor';door.position.set(w*.97,0,doorEnd);g.add(door);
 for(const s of [-1,1])for(let i=0;i<3;i++){let a=mid[i],b=mid[i+1];const isDoor=s===1&&i===1,par=isDoor?door:coach;const offset=isDoor?door.position:V(0,0,0);
 surface(par,body,Math.ceil((b-a)*18),8,(u,v)=>{let z=a+(b-a)*v;const q=side(s,z,u);return q.map((x,k)=>x-[offset.x,offset.y,offset.z][k])},s===-1);
 if(isDoor){rb(door,leather,-.045,.65,-.57,.10,.47,1.05,.04);rb(door,trim,-.07,.72,-.58,.11,.09,.75,.03)}
 }
 // Hood, rear deck, roof: convex polished panel surfaces with shoulder and character lines.
 for(const [a,b] of [[-half,back],[front,half]])surface(coach,body,14,12,(u,v)=>{let z=a+(b-a)*v,x=(u*2-1)*width(z)*.91;return [x,beltAt(z)+.045*(1-Math.pow(u*2-1,2)),z]},true);
 // Thin sill, front/rear bumpers and wheel-well liners.
 for(const s of [-1,1]){rb(coach,dark,s*w*.89,.255,0,.13,.11,1.50,.03);
 for(const a of [-axle,axle]){const pts=[];for(let j=0;j<=20;j++){const t=Math.PI*j/20;pts.push([s*width(a+Math.cos(t)*(r+.065))*.93,r+Math.sin(t)*(r+.065),a+Math.cos(t)*(r+.065)])}path(coach,isSUV?trim:body,pts,.016);
 // Inner arch liner closes the wheel cavity; the tyre turns independently.
 surface(coach,trim,20,4,(u,v)=>{const t=v*Math.PI,z=a+Math.cos(t)*(r+.065),y=r+Math.sin(t)*(r+.065);return [s*(width(z)*.93-u*.26),y,z]},s===-1);
 let wh=wheel(r,tire);wh.name='Wheel_'+s+'_'+a;wh.position.set(s*(w-.09),r,a);g.add(wh)}}
 for(const [a,s] of [[-half,-1],[half,1]]){surface(coach,body,12,18,(u,v)=>{const f=(u*2-1),x=f*width(a)*(.91+.09*Math.sin(Math.PI*v));return [x,.27+v*(beltAt(a)-.27)+.045*v*(1-f*f),a+s*.018*(1-f*f)]},s<0)}
 // Cabin floor, visible interior dashboard, sculpted seats and steering wheel.
 rb(coach,dark,0,.345,(front+back)/2,w*1.70,.09,front-back,.04);
 const seatZ=-.10,seatY=isSUV?.58:isSport?.40:.47;
 for(const x of [-.39,.39]){rb(coach,leather,x,seatY,seatZ,.45,.16,.49,.065);const backrest=rb(coach,leather,x,seatY+.27,seatZ-.23,.44,.57,.15,.065);backrest.rotation.x=-.12;rb(coach,leather,x,seatY+.61,seatZ-.27,.24,.17,.14,.055);for(const sx of [-.17,.17])path(coach,stitch,[[x+sx,seatY+.085,seatZ+.18],[x+sx,seatY+.084,seatZ],[x+sx,seatY+.23,seatZ-.17]],.007)}
 if(!isSport){rb(coach,leather,0,seatY,-1.02,w*1.39,.17,.42,.06);rb(coach,leather,0,seatY+.27,-1.20,w*1.37,.49,.16,.055)}
 rb(coach,trim,0,belt-.10,front-.10,w*1.64,.16,.37,.05);rb(coach,alloy,0,belt-.04,front-.29,.31,.10,.035,.025);
 let sw=add(coach,new T.TorusGeometry(.155,.023,9,28),trim,.39,belt-.035,front-.34);sw.rotation.x=.35;rod(coach,chrome,[.26,belt-.035,front-.34],[.52,belt-.035,front-.34],.012);
 rb(coach,leather,0,seatY+.08,.00,.20,.14,.77,.05);box(coach,chrome,0,seatY+.18,.20,.04,.10,.04);
 const rw=w*.64,bw=w*.87,cy=roof-.045,windowM=glass;
 // Curved roof crown and slope windows, visibly separate from the opaque body.
 surface(coach,top,14,16,(u,v)=>{const z=roofB+(roofF-roofB)*v,xx=(u*2-1)*rw*(1+.013*Math.sin(Math.PI*v));return [xx,cy+.045*(1-(u*2-1)**2),z]},true);
 panel(coach,windowM,[-bw,beltAt(front)+.006,front],[bw,beltAt(front)+.006,front],[rw,cy,roofF],[-rw,cy,roofF]);
 panel(coach,windowM,[bw,beltAt(back)+.006,back],[-bw,beltAt(back)+.006,back],[-rw,cy,roofB],[rw,cy,roofB]);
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
  const hd=isSport?.075:.105;rb(coach,trim,x,y,z,.45,hd,.035,.025);
  const strip=[ [x-s*.20,y+.015,z+.025],[x,y+.025,z+.028],[x+s*.19,y+.042,z+.010] ];path(coach,headlight,strip,.013);
  for(let j=0;j<2;j++)ell(coach,chrome,x+s*(j-.5)*.105,y-.014,z+.023,.031,.026,.012);
  rb(coach,amber,x+s*.184,y-.02,z+.02,.058,.017,.01,.006);
  rb(coach,trim,x,beltAt(-half)-.055,-half-.025,.47,.15,.05,.04);rb(coach,tail,x,beltAt(-half)-.035,-half-.055,.43,.067,.025,.023);
  rb(coach,headlight,x-s*.12,beltAt(-half)-.09,-half-.054,.12,.034,.026,.01);
  if(isSport){rb(coach,trim,s*.67,.45,-.60,.05,.20,.43,.025);rb(coach,trim,s*.61,.36,half+.03,.40,.18,.03,.022)}
  let ex=add(coach,new T.CylinderGeometry(.062,.062,.14,18),chrome,s*.62,.27,-half-.08);ex.rotation.x=Math.PI/2;let bore=add(coach,new T.CircleGeometry(.046,18),dark,s*.62,.27,-half-.154);bore.rotation.y=Math.PI;
 }
 // Distinct grille families and plate. Taxi roof and seat are separately recognisable.
 rb(coach,trim,0,.43,half+.017,isSport?1.12:.98,.20,.032,.038);
 for(let i=0;i<7;i++)rb(coach,isSport?alloy:chrome,(-.39+i*.13),.43,half+.043,.012,.153,.013,.005);
 rb(coach,body,0,.29,half+.02,1.60,.12,.09,.034);rb(coach,dark,0,.222,half+.037,1.48,.058,.064,.018);plate(coach,0,.30,half+.083,false,isTaxi);plate(coach,0,.40,-half-.07,true,isTaxi);
 if(isTaxi){rb(coach,gold,0,roof+.09,-.18,.49,.18,.33,.05);rb(coach,trim,0,roof+.09,-.004,.36,.10,.013,.018);rb(coach,gold,0,roof+.09,-.001,.27,.05,.01,.01)}
 if(kind==='Supercar'){rb(coach,alloy,0,.90,-1.74,1.85,.075,.28,.03);for(const x of [-.62,.62])rb(coach,trim,x,.78,-1.74,.075,.22,.12,.018)}
 // Preserve real door hinges and spinning wheels while merging static car meshes.
 mergeGroup(coach);mergeGroup(door);g.userData.assetName=kind;g.userData.wheelRadius=r;g.userData.bounds=[w+.035,half+.16];g.userData.seat=[.39,seatY-.92,seatZ];g.userData.driverSide=1;return g;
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
 ell(body,headlight,0,.89,.94,.15,.13,.05);rb(body,trim,0,.59,1.12,.35,.16,.16,.07);
 let front=wheel(.29,.14);front.name='Wheel_front';front.position.set(0,.29,.92);g.add(front);ell(body,black,0,.48,.91,.20,.11,.31);plate(body,0,.54,-1.24,true,true);mergeGroup(body);g.userData.assetName='Rickshaw';g.userData.wheelRadius=.3;g.userData.bounds=[.69,1.30];g.userData.seat=[0,-.14,.21];return g;
}
function copyCar(t){const g=t.clone(true);g.userData={...t.userData};g.userData.wheels=g.children.filter(o=>o.name.startsWith('Wheel_'));return g}
export function detailedVehicle(kind,parent,color){if(!profiles[kind]&&kind!=='Rickshaw')return null;const key=kind+':'+color;if(!cache.has(key))cache.set(key,kind==='Rickshaw'?makeRickshaw():makeCar(kind,color));const g=copyCar(cache.get(key));if(parent)parent.add(g);return g}
export function detailedBike(color,sport=true){
 const key='bike:'+sport+':'+color;if(cache.has(key))return copyCar(cache.get(key));const g=new T.Group(),b=new T.Group();g.add(b);const p=paint(color),r=sport?.33:.27,ax=sport?.72:.62,wy=r;
 for(const z of [-ax,ax]){let w=wheel(r,sport?(z<0?.18:.13):.12);w.name='Wheel_'+z;w.position.set(0,wy,z);g.add(w)}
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
 ell(b,p,0,wy+r*.91,ax,.18,.09,.32);rb(b,tail,0,seatY+.025,-ax-.16,.25,.075,.035,.022);plate(b,0,seatY-.14,-ax-.20,true);mergeGroup(b);g.userData.wheelRadius=r;g.userData.bounds=[.41,ax+.23];g.userData.seat=[0,seatY-.92,-.35];g.userData.assetName=sport?'Superbike':'Scooter';cache.set(key,g);return copyCar(g)
}

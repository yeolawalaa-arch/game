import * as THREE from 'three';
// In-game phone apps (all names are made up for the game): two food apps, a ride app and a social app,
// plus the delivery rider on a scooter, and a home console with a playable mini game.
export const FOOD_APPS=[
 {id:'khaana',name:'Khaana Express',color:'#d64534',menu:[['Vada pav combo',90,18,3,6],['Chicken biryani',320,40,4,12],['Paneer thali',260,38,6,10],['Masala dosa',150,26,4,8],['Margherita pizza',420,36,1,12]]},
 {id:'swaad',name:'Swaad Now',color:'#f08a1c',menu:[['Pav bhaji',180,30,3,10],['Butter chicken + naan',380,42,3,12],['Veg hakka noodles',210,28,2,9],['Cold coffee',140,12,0,8],['Gulab jamun (4 pc)',120,10,0,9]]}];
export const RIDE_TYPES=[['Bike',49,1.9],['Auto',89,1.4],['Cab',199,1.1]];
export const RIDE_APP='SawaariGo',SOCIAL_APP='Chaupal',CONSOLE='PlayBox 5';

// ---------- scooter + rider ----------
export function scooter(color=0xd64534){const g=new THREE.Group(),paint=new THREE.MeshStandardMaterial({color,roughness:.35,metalness:.3}),black=new THREE.MeshStandardMaterial({color:0x1c1c1c,roughness:.8}),chrome=new THREE.MeshStandardMaterial({color:0xd9d9d9,metalness:.9,roughness:.2}),seat=new THREE.MeshStandardMaterial({color:0x2a2420,roughness:.7});
 const add=(geo,m,x,y,z,rx=0,rz=0)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);o.rotation.set(rx,0,rz);o.castShadow=true;g.add(o);return o};
 for(const z of [-.62,.6]){const t=add(new THREE.TorusGeometry(.2,.065,10,24),black,0,.27,z,0,0);t.rotation.y=Math.PI/2;const h=add(new THREE.CylinderGeometry(.1,.1,.1,16),chrome,0,.27,z,0,Math.PI/2)}
 add(new THREE.CapsuleGeometry(.2,.7,6,14),paint,0,.48,-.18,Math.PI/2);add(new THREE.BoxGeometry(.34,.1,.62),seat,0,.72,-.25);
 add(new THREE.BoxGeometry(.3,.5,.12),paint,0,.62,.42,-.25);add(new THREE.CylinderGeometry(.025,.025,.7,8),chrome,0,1.0,.5,0,Math.PI/2);add(new THREE.CylinderGeometry(.075,.075,.06,16),new THREE.MeshStandardMaterial({color:0xfff6d8,emissive:0xfff0c0,emissiveIntensity:.6}),0,.95,.6,Math.PI/2);
 add(new THREE.BoxGeometry(.06,.6,.06),chrome,0,.7,.5,-.3);
 return g}
export function deliveryBox(app){const c=document.createElement('canvas');c.width=256;c.height=256;const x=c.getContext('2d');x.fillStyle=app.color;x.fillRect(0,0,256,256);x.fillStyle='#fff';x.font='bold 44px system-ui';x.textAlign='center';x.fillText(app.name.split(' ')[0].toUpperCase(),128,120);x.font='bold 30px system-ui';x.fillText(app.name.split(' ')[1]?.toUpperCase()||'',128,168);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;const m=new THREE.MeshStandardMaterial({map:t,roughness:.6});const b=new THREE.Mesh(new THREE.BoxGeometry(.46,.42,.42),m);b.castShadow=true;return b}

// ---------- Mini game on the console: "Mumbai Rush" (dodge traffic in an auto) ----------
export function playConsole(onExit){
 const wrap=document.createElement('div');wrap.style.cssText='position:fixed;inset:0;z-index:60;background:#05070a;display:flex;flex-direction:column;align-items:center;justify-content:center;font-family:system-ui;color:#fff';
 wrap.innerHTML='<div style="font-size:13px;letter-spacing:.2em;opacity:.7">'+CONSOLE+'</div><canvas width="420" height="640" style="max-width:94vw;max-height:76vh;border-radius:14px;background:#2b2f33;touch-action:none"></canvas><div style="margin-top:10px;display:flex;gap:10px"><button data-a="l" style="padding:14px 26px;font-size:20px;border-radius:12px">◀</button><button data-a="x" style="padding:14px 18px;border-radius:12px">Exit</button><button data-a="r" style="padding:14px 26px;font-size:20px;border-radius:12px">▶</button></div><div style="font-size:12px;opacity:.6;margin-top:6px">A/D or ← → to switch lanes · Esc to quit</div>';
 document.body.append(wrap);const cv=wrap.querySelector('canvas'),x=cv.getContext('2d');
 let lane=1,cars=[],t=0,score=0,speed=260,alive=true,best=+localStorage.getItem('playbox-best')||0,raf,last=performance.now(),spawn=0;
 const L=i=>70+i*140;
 const key=e=>{if(e.code==='ArrowLeft'||e.code==='KeyA')lane=Math.max(0,lane-1);else if(e.code==='ArrowRight'||e.code==='KeyD')lane=Math.min(2,lane+1);else if(e.code==='Escape')quit();else if(!alive&&(e.code==='Space'||e.code==='Enter'))restart();e.stopPropagation();e.preventDefault()};
 function restart(){cars=[];t=0;score=0;speed=260;alive=true;lane=1}
 function quit(){cancelAnimationFrame(raf);removeEventListener('keydown',key,true);wrap.remove();onExit?.(Math.floor(best))}
 wrap.querySelectorAll('button').forEach(b=>b.onclick=()=>{const a=b.dataset.a;if(a==='l')lane=Math.max(0,lane-1);else if(a==='r')lane=Math.min(2,lane+1);else quit();if(!alive&&a!=='x')restart()});
 addEventListener('keydown',key,true);
 function car(cx,cy,col,auto){x.save();x.translate(cx,cy);if(auto){x.fillStyle='#1d1d1d';x.fillRect(-36,-52,72,104);x.fillStyle='#f2c91c';x.fillRect(-34,-50,68,58);x.fillStyle='#2a6b3a';x.fillRect(-34,8,68,40)}else{x.fillStyle=col;x.beginPath();x.roundRect(-34,-56,68,112,14);x.fill();x.fillStyle='rgba(160,200,230,.8)';x.fillRect(-26,-36,52,22);x.fillRect(-26,20,52,18)}x.restore()}
 function frame(now){const dt=Math.min(.05,(now-last)/1000);last=now;raf=requestAnimationFrame(frame);
  x.fillStyle='#34383c';x.fillRect(0,0,420,640);x.fillStyle='#c9c2b2';x.fillRect(0,0,14,640);x.fillRect(406,0,14,640);
  t+=dt;const off=(t*speed)%80;x.fillStyle='#e9e3d4';for(let k of [140,280])for(let y=-80+off;y<640;y+=80)x.fillRect(k-3,y,6,40);
  if(alive){score+=dt*10;speed+=dt*6;spawn-=dt;if(spawn<=0){spawn=Math.max(.45,1.2-t*.01);cars.push({l:Math.floor(Math.random()*3),y:-70,c:['#d64534','#2f6db5','#e8e8e8','#262626','#3f7d4b'][Math.floor(Math.random()*5)]})}
   for(const c of cars)c.y+=speed*dt;cars=cars.filter(c=>c.y<720);if(cars.some(c=>c.l===lane&&Math.abs(c.y-560)<100)){alive=false;best=Math.max(best,score);localStorage.setItem('playbox-best',Math.floor(best))}}
  for(const c of cars)car(L(c.l),c.y,c.c,false);car(L(lane),560,'',true);
  x.fillStyle='#fff';x.font='bold 22px system-ui';x.fillText('MUMBAI RUSH',18,34);x.font='16px system-ui';x.fillText('Score '+Math.floor(score)+'   Best '+Math.floor(best),18,58);
  if(!alive){x.fillStyle='rgba(0,0,0,.6)';x.fillRect(0,250,420,140);x.fillStyle='#fff';x.font='bold 30px system-ui';x.textAlign='center';x.fillText('TAKKAR!',210,300);x.font='16px system-ui';x.fillText('Space / ◀ ▶ to play again',210,340);x.textAlign='left'}
 }
 raf=requestAnimationFrame(frame);
}

// ---------- Social feed ----------
const PLACES={coffee1:'Arabian Bean',coffee2:'Local Grounds',coffee3:'Harbour Roast',mall1:'Mumbai Central Plaza',mall2:'Westside Galleria',naawSneakers:'NAAW Sneakers',naawExperience:'NAAW Experience Centre',bazaarCentre:'Dadar Shopping Centre',station:'Dadar station',park:'the park',seafront:'Sea promenade'};
const LINES={commute:['Local mein aaj bhi jagah nahi mili 😅','Traffic ne aaj phir late kara diya','Morning commute, earphones in 🎧'],work:['Kaam full on chal raha hai','Meeting pe meeting...','Aaj ka target almost done ✅'],lunch:['Lunch break! Kuch tasty mila','Dabba time 🍱','Vada pav break, best break'],shopping:['Thodi shopping ho gayi 🛍️','Naye NAAW sneakers try kiye, mast fit!','Window shopping bas 😄'],evening:['Sunset dekha aaj, Mumbai ❤️','Chai aur dost, bas aur kya chahiye','Evening walk done'],return:['Ghar pahunch gaye, ab aaram','Long day, ab chill'],home:['Ghar pe hi hoon aaj']};
export function socialFeed(npcs,time,playerPosts=[]){const out=[...playerPosts.map(p=>({...p,me:true}))];const list=npcs.filter(n=>!n.indoor&&n.name).slice(0,40);
 for(let i=0;i<list.length;i++){const n=list[i],a=n.lastRoutine||'evening',pool=LINES[a]||LINES.evening,txt=pool[(Math.floor(time/45)+i)%pool.length];const where=PLACES[n.targetId]||'';const mins=((i*37+Math.floor(time))%180)+2;out.push({who:n.name,role:n.role,text:txt+(where?' · @ '+where:''),ago:mins<60?mins+'m':Math.floor(mins/60)+'h',likes:(n.seed*13|0)%97+3,id:n.id})}
 return out.slice(0,18)}

// Original two-wheeled sports model: separate forks, fairing, brake rotors and
// wheel pivots. Fast-looking styling without changing safe driving controls.
export function sportBike(color=0xdc421c){
 const g=new THREE.Group(),paint=new THREE.MeshPhysicalMaterial({color,metalness:.55,roughness:.25,clearcoat:1,clearcoatRoughness:.12}),black=new THREE.MeshStandardMaterial({color:0x171a1d,roughness:.72}),chrome=new THREE.MeshStandardMaterial({color:0xc1c7c8,metalness:.9,roughness:.25}),glass=new THREE.MeshStandardMaterial({color:0x293f50,roughness:.17,metalness:.3}),lamp=new THREE.MeshStandardMaterial({color:0xf3efe0,emissive:0xffffe5,emissiveIntensity:.35});
 function add(geo,m,x,y,z,parent=g){const a=new THREE.Mesh(geo,m);a.position.set(x,y,z);a.receiveShadow=true;a.castShadow=true;parent.add(a);return a}
 function rod(x1,y1,z1,x2,y2,z2,r,m){const a=new THREE.Vector3(x1,y1,z1),b=new THREE.Vector3(x2,y2,z2),p=a.clone().lerp(b,.5),mesh=add(new THREE.CylinderGeometry(r,r,a.distanceTo(b),8),m,p.x,p.y,p.z);mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),b.sub(a).normalize());return mesh}
 const wheels=[];for(const z of [-.68,.72]){const pivot=new THREE.Group();pivot.position.set(0,.32,z);g.add(pivot);wheels.push(pivot);const t=add(new THREE.TorusGeometry(.25,.07,12,32),black,0,0,0,pivot);t.rotation.y=Math.PI/2;const rim=add(new THREE.TorusGeometry(.18,.023,10,24),chrome,0,0,0,pivot);rim.rotation.y=Math.PI/2;const brake=add(new THREE.CylinderGeometry(.14,.14,.035,24),chrome,0,0,0,pivot);brake.rotation.z=Math.PI/2;for(let k=0;k<5;k++){const s=add(new THREE.BoxGeometry(.09,.025,.18),chrome,0,0,0,pivot);s.rotation.x=k*Math.PI/5}}
 add(new THREE.CapsuleGeometry(.18,.53,8,18),paint,0,.75,.04).rotation.x=Math.PI/2;
 add(new THREE.SphereGeometry(.34,20,12),paint,0,.8,.05).scale.set(.8,.66,1.32);
 add(new THREE.BoxGeometry(.31,.10,.56),black,0,.86,-.40);
 add(new THREE.SphereGeometry(.25,20,10),paint,0,.94,.45).scale.set(1,.62,1.3);
 add(new THREE.SphereGeometry(.17,18,10),glass,0,1.04,.48).scale.set(1.2,.57,1.1);
 add(new THREE.BoxGeometry(.29,.075,.075),lamp,0,.91,.72);
 add(new THREE.BoxGeometry(.28,.07,.05),new THREE.MeshStandardMaterial({color:0xac2525,emissive:0x8a1414,emissiveIntensity:.45}),0,.91,-.72);
 for(const x of [-.13,.13]){rod(x,.32,.72,x,.94,.37,.028,chrome);rod(x,.32,-.68,x,.55,-.13,.04,chrome);rod(x,.7,.38,x,.59,-.38,.04,black)}
 add(new THREE.BoxGeometry(.38,.36,.38),black,0,.48,-.04);
 rod(-.28,1.01,.34,.28,1.01,.34,.027,black);
 rod(.25,.38,-.65,.25,.49,-.18,.045,chrome);
 g.userData.wheels=wheels;g.userData.wheelRadius=.32;return g
}

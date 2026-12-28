import * as THREE from 'three';
// Original arcade basketball. Five attempts, two virtual points per successful shot.
const clamp=(n,a,b)=>Math.min(b,Math.max(a,n));
const CSS=`
#ml-hoops {position:fixed;inset:0;z-index:100000;background:#090b17;color:white;font:500 14px/1.4 system-ui,sans-serif;display:flex;flex-direction:column;overflow:hidden;padding-top:env(safe-area-inset-top);padding-bottom:env(safe-area-inset-bottom)}
#ml-hoops * {box-sizing:border-box} #ml-hoops header {display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 14px;background:#121426;border-bottom:1px solid #513f77}
#ml-hoops .brand {font-size:19px;font-weight:900;letter-spacing:1px} #ml-hoops .brand small {display:block;font-size:10px;color:#ecaa65;letter-spacing:1px}
#ml-hoops button {background:#343053;color:white;border:1px solid #8a7abe;border-radius:8px;padding:10px 15px;font-weight:800;font-size:14px;cursor:pointer;touch-action:manipulation}
#ml-hoops button:disabled {opacity:.45}
#ml-hoops .board {display:flex;justify-content:center;gap:30px;flex:0 0 auto;padding:7px;background:#181a2b;font-weight:800}
#ml-hoops .board b {color:#ffa745;font-variant-numeric:tabular-nums}
#ml-hoops .stage {flex:1;min-height:120px;position:relative;overflow:hidden}
#ml-hoops canvas {width:100%;height:100%;display:block;touch-action:none}
#ml-hoops .status {position:absolute;top:9px;left:50%;transform:translateX(-50%);white-space:nowrap;background:#111526dd;color:#fff;padding:7px 12px;border:1px solid #9e8bb5;border-radius:8px;pointer-events:none;font-weight:800}
#ml-hoops .controls {display:grid;grid-template-columns:1fr 1fr auto;gap:12px;align-items:end;padding:10px 14px;background:#151827;border-top:1px solid #353c59}
#ml-hoops label {display:flex;flex-direction:column;color:#cdd0e0;font-weight:700;font-size:12px;min-width:0}
#ml-hoops input[type=range] {width:100%;height:35px;accent-color:#ffa745;margin:0}
#ml-hoops .shoot {background:#ffa745;color:#1c1020;border:0;min-width:90px;min-height:44px}
#ml-hoops .hint {background:#151827;color:#a9adc1;font-size:11px;padding:0 9px 7px}
@media(max-width:560px){#ml-hoops header{padding:7px 9px} #ml-hoops .brand{font-size:14px} #ml-hoops .board{gap:14px;font-size:12px} #ml-hoops .controls{padding:7px;gap:6px} #ml-hoops .shoot{min-width:74px;padding:8px}}
`;
function material(color,roughness=.6,metalness=0){return new THREE.MeshStandardMaterial({color,roughness,metalness})}
function box(p,w,h,d,m,x,y,z){const a=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);a.position.set(x,y,z);p.add(a);return a}
function ring(p,r,t,m,x,y,z,rot=0){const a=new THREE.Mesh(new THREE.TorusGeometry(r,t,8,28),m);a.rotation.x=rot;a.position.set(x,y,z);p.add(a);return a}
function curved(p,points,m,r=.014){const geo=new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points),points.length*2,r,5,false);p.add(new THREE.Mesh(geo,m))}
function courtTex(){const c=document.createElement('canvas');c.width=256;c.height=512;const g=c.getContext('2d');for(let i=0;i<20;i++){g.fillStyle=i%2?'#c5985a':'#b58b4f';g.fillRect(i*12.8,0,12.8,512);g.fillStyle='#8b6035';g.fillRect(i*12.8,0,.7,512)}g.strokeStyle='#fff0d2';g.lineWidth=3;g.strokeRect(6,6,244,500);g.strokeRect(62,12,132,164);g.beginPath();g.arc(128,176,66,0,Math.PI*2);g.stroke();g.beginPath();g.moveTo(0,340);g.lineTo(256,340);g.stroke();const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t}
function basketball(scene){const orange=material(0xcc6528,.84),black=material(0x311810,.85),g=new THREE.Group();g.add(new THREE.Mesh(new THREE.SphereGeometry(.16,26,20),orange));for(let i=0;i<3;i++){const a=new THREE.Mesh(new THREE.TorusGeometry(.159,.004,5,40),black);if(i===1)a.rotation.x=Math.PI/2;else if(i===2)a.rotation.y=Math.PI/2;g.add(a)}scene.add(g);return g}
export function shotVelocity(power,aim){const p=clamp(Number(power),0,100);return{x:clamp(Number(aim),-100,100)*.021,vz:-5.1-(p-65)*.026,vy:6.45+(p-65)*.049}}
export function openBasketball({onFinish=()=>{},onClose=()=>{},qaManual=false}={}){
 if(document.getElementById('ml-hoops'))return null;
 const el=document.createElement('section');el.id='ml-hoops';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label','Arcade basketball');el.innerHTML='<style>'+CSS+'</style><header><div class="brand">STRIKE CITY · HOOP STREET <small>MUMBAI GAME ZONE · 5 SHOTS</small></div><button id="ml-hoops-exit">Exit ✕</button></header><div class="board"><span>POINTS <b class="score">0</b></span><span>SHOTS <b class="attempts">0/5</b></span></div><div class="stage"><div class="status" aria-live="polite">Aim and shoot!</div></div><div class="controls"><label>AIM <span class="aimText">Centre</span><input aria-label="Aim" id="hoop-aim" type="range" min="-100" max="100" value="0"></label><label>POWER <span class="powerText">65%</span><input aria-label="Power" id="hoop-power" type="range" min="20" max="100" value="65"></label><button class="shoot">SHOOT ▶</button></div><div class="hint">Land a descending shot inside the rim. Drag to aim; use the sliders or ← → and Space.</div>';const prev=document.activeElement;document.body.append(el);
 const $=s=>el.querySelector(s),stage=$('.stage'),aim=$('#hoop-aim'),power=$('#hoop-power'),shoot=$('.shoot'),status=$('.status');let renderer;
 try{renderer=new THREE.WebGLRenderer({antialias:innerWidth>600,powerPreference:'low-power'})}catch(e){el.remove();onClose();return null}
 renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.5));renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.3;stage.prepend(renderer.domElement);
 const scene=new THREE.Scene();scene.background=new THREE.Color(0x121326);scene.add(new THREE.HemisphereLight(0xdcdfff,0x697080,2));const sun=new THREE.DirectionalLight(0xffdfb0,2.2);sun.position.set(-3,6,3);scene.add(sun);const backlight=new THREE.DirectionalLight(0x9772ff,1.8);backlight.position.set(3,3,-4);scene.add(backlight);
 const black=material(0x1a1b2a,.52),steel=material(0x85899c,.4,.65),cream=material(0xf9f4df,.62),orange=material(0xec5f22,.45,.4),deep=material(0x1f2142,.7),led=new THREE.MeshBasicMaterial({color:0x9a70ff}),gold=new THREE.MeshBasicMaterial({color:0xffaa49});
 box(scene,12,.3,14,black,0,-.4,0);box(scene,12,6,.3,deep,0,3,-4.5);box(scene,.3,6,14,deep,5.8,3,0);box(scene,.3,6,14,deep,-5.8,3,0);
 box(scene,2.65,.2,6.8,new THREE.MeshStandardMaterial({map:courtTex(),roughness:.54}),0,.05,-.05);const RIM={x:0,y:2.85,z:-2.6,r:.32};
 for(let x of [-1.48,1.48]){box(scene,.13,.28,6.8,black,x,.22,.02);box(scene,.05,.05,6.8,led,x,.39,.02);box(scene,.13,3.3,.13,steel,x,1.8,-3.2);box(scene,.13,2.8,.13,steel,x,1.6,2.85);box(scene,.07,.07,6.0,steel,x,3.1,-.18);for(let z=-3;z<2.9;z+=.25)box(scene,.027,2.5,.027,steel,x,1.84,z)}
 box(scene,2.8,.15,6.15,deep,0,3.22,-.1);box(scene,2.8,.05,.2,gold,0,3.12,2.85);box(scene,.3,.14,6.1,led,-1.3,3.1,-.1);box(scene,.3,.14,6.1,led,1.3,3.1,-.1);
 // Transparent-ish acrylic backboard mounted on a steel frame.
 box(scene,1.95,1.15,.10,new THREE.MeshStandardMaterial({color:0xa6c6d6,transparent:true,opacity:.68,roughness:.22,metalness:.12}),0,3.03,-3.0);
 for(const x of [-.97,.97])box(scene,.045,1.2,.15,cream,x,3.03,-2.94);for(const y of [2.44,3.62])box(scene,1.96,.045,.15,cream,0,y,-2.94);
 for(const x of [-.38,.38])box(scene,.035,.48,.025,cream,x,2.97,-2.925);for(const y of [2.73,3.20])box(scene,.78,.035,.025,cream,0,y,-2.925);
 ring(scene,RIM.r,.023,orange,0,RIM.y,RIM.z,-Math.PI/2);box(scene,.22,.10,.28,orange,0,RIM.y,-2.96);
 const net=material(0xf5eed8,.84);for(let i=0;i<12;i++){let a=i/12*Math.PI*2,b=(i+1.5)/12*Math.PI*2;for(let s of [-1,1]){let end=b+s*.38;curved(scene,[new THREE.Vector3(Math.cos(a)*RIM.r,2.83,Math.sin(a)*RIM.r+RIM.z),new THREE.Vector3(Math.cos((a+end)/2)*.24,2.63,Math.sin((a+end)/2)*.24+RIM.z),new THREE.Vector3(Math.cos(end)*.20,2.37,Math.sin(end)*.20+RIM.z)],net,.009)}}ring(scene,.20,.009,net,0,2.37,RIM.z,-Math.PI/2);
 // Twin neighbouring game machines, arcade environment trim.
 for(const x of [-3.5,3.5]){box(scene,1.86,.28,4.2,deep,x,.1,-1);box(scene,1.8,2.6,.25,black,x,1.5,-3.1);box(scene,1.65,.55,.1,led,x,2.55,-2.92);box(scene,1.45,.87,.07,cream,x,1.67,-2.9);ring(scene,.23,.02,orange,x,1.46,-2.55,-Math.PI/2);for(let z=-3;z<1;z+=.5){box(scene,.045,.05,.4,gold,x-.89,.23,z);box(scene,.045,.05,.4,gold,x+.89,.23,z)}}
 const ball=basketball(scene);for(let i=0;i<3;i++){let b=basketball(scene);b.position.set(-.58+i*.54,.42,2.63)}
 const camera=new THREE.PerspectiveCamera(48,1,.1,40);
 const aimGuide=new THREE.Line(new THREE.BufferGeometry(),new THREE.LineDashedMaterial({color:0xffdfad,dashSize:.1,gapSize:.12,transparent:true,opacity:.75}));scene.add(aimGuide);
 let dead=false,phase='ready',score=0,attempts=0,elapsed=0,raf=0,last=0,v={x:0,vy:0,vz:0},scored=false,finishSent=false,resizeObserver,drag=null;
 function refresh(){const n=Number(aim.value);$('.aimText').textContent=Math.abs(n)<3?'Centre':(n<0?'Left ':'Right ')+Math.abs(n)+'%';$('.powerText').textContent=power.value+'%';$('.score').textContent=score;$('.attempts').textContent=attempts+'/5';if(phase==='ready'){const move=shotVelocity(power.value,aim.value),pts=[];for(let t=0;t<1.3;t+=.045)pts.push(new THREE.Vector3(move.x*t,1.23+move.vy*t-4.9*t*t,2.4+move.vz*t));aimGuide.geometry.dispose();aimGuide.geometry=new THREE.BufferGeometry().setFromPoints(pts);aimGuide.computeLineDistances()}}
 function resetBall(){phase='ready';elapsed=0;scored=false;ball.position.set(0,1.23,2.4);ball.rotation.set(0,0,0);shoot.disabled=aim.disabled=power.disabled=false;shoot.textContent='SHOOT ▶';aimGuide.visible=true;status.textContent='Shot '+(attempts+1)+' of 5';refresh()}
 function fire(){if(phase==='done'){attempts=score=0;finishSent=false;resetBall();return}if(phase!=='ready')return;attempts++;phase='flight';elapsed=0;scored=false;v=shotVelocity(power.value,aim.value);shoot.disabled=aim.disabled=power.disabled=true;aimGuide.visible=false;status.textContent='In the air…';refresh();}
 function step(dt){elapsed+=dt;if(phase==='flight'){
  const oldY=ball.position.y,oldZ=ball.position.z;v.vy-=9.8*dt;ball.position.x+=v.x*dt;ball.position.y+=v.vy*dt;ball.position.z+=v.vz*dt;ball.rotation.x-=v.vz*dt*1.7;ball.rotation.z+=v.x*dt*2;
  if(!scored&&oldY>=RIM.y&&ball.position.y<RIM.y&&v.vy<0&&Math.hypot(ball.position.x,ball.position.z-RIM.z)<RIM.r-.11){scored=true;score+=2;status.textContent='SWISH! +2';refresh();}
  // Backboard and cage bounce. Rim collision is approximate but retains the descending-shot rule.
  if(oldZ> -2.85&&ball.position.z<=-2.85&&ball.position.y>2.42&&ball.position.y<3.66&&Math.abs(ball.position.x)<1.0)v.vz=Math.abs(v.vz)*.5;
  if(Math.abs(ball.position.x)>1.25){ball.position.x=clamp(ball.position.x,-1.25,1.25);v.x*=-.6}
  if(ball.position.z<-3.15){ball.position.z=-3.15;v.vz=Math.abs(v.vz)*.48}
  if(ball.position.y<.31){ball.position.y=.31;v.vy=Math.abs(v.vy)*.37;v.vz*=.55;v.x*=.6}
  if(elapsed>1.85){phase='result';elapsed=0;status.textContent=scored?'Nice shot! +2':'Missed · adjust your aim';}
 }else if(phase==='result'&&elapsed>.8){if(attempts<5)resetBall();else{phase='done';status.textContent='FINAL SCORE · '+score+'/10';shoot.textContent='PLAY AGAIN';shoot.disabled=false;if(!finishSent){finishSent=true;onFinish({score,frames:[],game:'basketball',attempts})}}}}
 aim.oninput=power.oninput=refresh;shoot.onclick=fire;
 function resize(){const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();camera.position.set(0,camera.aspect<.85?2.8:2.5,camera.aspect<.85?6.8:6.3);camera.lookAt(0,1.9,-.3)}
 const canvas=renderer.domElement;canvas.addEventListener('pointerdown',e=>{if(phase==='ready'){drag=e.pointerId;canvas.setPointerCapture?.(drag);aim.value=clamp((e.clientX-canvas.getBoundingClientRect().left)/canvas.clientWidth*200-100,-100,100);refresh()}});canvas.addEventListener('pointermove',e=>{if(e.pointerId===drag){aim.value=clamp((e.clientX-canvas.getBoundingClientRect().left)/canvas.clientWidth*200-100,-100,100);refresh()}});for(const n of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(n,()=>drag=null);
 function key(e){if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();close();return}if(e.target===aim||e.target===power){e.stopImmediatePropagation();return}if(['ArrowLeft','ArrowRight',' ','Enter'].includes(e.key)){e.preventDefault();e.stopImmediatePropagation();if(e.key.startsWith('Arrow')&&phase==='ready'){aim.value=clamp(Number(aim.value)+(e.key==='ArrowRight'?7:-7),-100,100);refresh()}else if(e.key===' '||e.key==='Enter')fire()}}
 function close(){if(dead)return;dead=true;cancelAnimationFrame(raf);window.removeEventListener('resize',resize);document.removeEventListener('keydown',key,true);resizeObserver?.disconnect();const geo=new Set(),mats=new Set(),textures=new Set();scene.traverse(o=>{if(o.geometry)geo.add(o.geometry);if(o.material)mats.add(o.material)});for(const m of mats){for(const v of Object.values(m))if(v?.isTexture)textures.add(v);m.dispose()}geo.forEach(g=>g.dispose());textures.forEach(t=>t.dispose());renderer.dispose();renderer.forceContextLoss();el.remove();if(prev?.isConnected)prev.focus?.();onClose()}
 $('#ml-hoops-exit').onclick=close;document.addEventListener('keydown',key,true);window.addEventListener('resize',resize);if(window.ResizeObserver){resizeObserver=new ResizeObserver(resize);resizeObserver.observe(stage)}
 resetBall();resize();function animate(now){if(dead)return;const dt=last?Math.min(.045,(now-last)/1000):.016;last=now;const n=Math.max(1,Math.ceil(dt/.008));for(let i=0;i<n;i++)step(dt/n);renderer.render(scene,camera);if(!qaManual)raf=requestAnimationFrame(animate)}if(qaManual)animate(1);else raf=requestAnimationFrame(animate);$('#ml-hoops-exit').focus();return {close,...(qaManual?{step(seconds){for(let t=0;t<seconds;t+=.008)step(.008);animate(last+16);return {phase,score,attempts,status:status.textContent}},context:renderer.getContext()}: {})};
}

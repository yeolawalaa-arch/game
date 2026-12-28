import * as THREE from 'three';
export {openBasketball} from './hoops.js';

// Original Mumbai arcade bowling. No network, real-money transactions, or external assets.
// A rack uses ten pins; a game has ten frames and real strike/spare bonus scoring.
export function bowlingScore(rolls){
 let i=0,score=0,frames=[];
 for(let f=0;f<10;f++){
  const a=rolls[i],b=rolls[i+1];if(a===undefined)break;
  if(a===10){if(b===undefined||rolls[i+2]===undefined)break;score+=10+b+rolls[i+2];i++;}
  else if(b===undefined)break;
  else if(a+b===10){if(rolls[i+2]===undefined)break;score+=10+rolls[i+2];i+=2;}
  else{score+=a+b;i+=2;}
  frames.push(score);
 }
 return {score,frames};
}
export function bowlingRack(){
 const p=[];for(let r=0;r<4;r++)for(let j=0;j<=r;j++)p.push({x:(j-r/2)*.42,z:-10.6-r*.37});
 return p;
}
const clamp=(n,a,b)=>Math.min(b,Math.max(a,n));
const css=`
#ml-arcade{position:fixed;inset:0;z-index:100000;background:#080a12;color:#fff;font:500 14px/1.4 system-ui,sans-serif;display:flex;flex-direction:column;overflow:hidden;box-sizing:border-box;padding-top:env(safe-area-inset-top);padding-bottom:env(safe-area-inset-bottom)}
#ml-arcade *{box-sizing:border-box}
#ml-arcade header{display:flex;align-items:center;gap:14px;padding:10px 15px;background:#121421;border-bottom:1px solid #3c3670;flex:0 0 auto}
#ml-arcade .brand{flex:1;min-width:0;font-size:17px;font-weight:900;letter-spacing:1.8px;text-transform:uppercase;color:#ece9ff}
#ml-arcade .brand small{display:block;font-size:10px;color:#bba5ff;font-weight:600;letter-spacing:1px}
#ml-arcade button{cursor:pointer;border:1px solid #8072c3;background:#2e2450;color:white;border-radius:9px;padding:9px 15px;font:inherit;font-weight:800;touch-action:manipulation}
#ml-arcade button:hover{background:#544391}#ml-arcade button:disabled{opacity:.45;cursor:default}
#ml-arcade .stage{position:relative;flex:1;min-height:100px;overflow:hidden;background:radial-gradient(ellipse at center,#19192a,#090a12)}
#ml-arcade canvas{display:block;width:100%;height:100%;touch-action:none}
#ml-arcade .status{position:absolute;top:12px;left:50%;transform:translateX(-50%);white-space:nowrap;background:rgba(13,16,28,.85);padding:6px 12px;border-radius:9px;border:1px solid #8881b0;pointer-events:none;font-weight:900;letter-spacing:.4px}
#ml-arcade .scoreboard{display:flex;justify-content:center;gap:4px;padding:8px 10px;background:#111420;flex:0 0 auto;overflow:hidden}
#ml-arcade .frame{display:grid;min-width:0;flex:1;max-width:65px;text-align:center;background:#1d2030;border:1px solid #363b58;border-radius:5px;padding:3px 1px;font-size:12px;font-variant-numeric:tabular-nums}
#ml-arcade .frame.active{border-color:#e9a536;background:#453224}#ml-arcade .frame b{color:#ffcf74;font-size:10px}#ml-arcade .frame strong{font-size:12px;color:#f0ebfa;white-space:nowrap}#ml-arcade .frame small{height:16px;color:#aab1c9}
#ml-arcade .controls{display:grid;grid-template-columns:1fr 1fr auto;align-items:end;gap:10px;padding:10px 15px;background:#111420;border-top:1px solid #373a53;flex:0 0 auto}
#ml-arcade label{display:flex;flex-direction:column;color:#c9c9df;font-size:12px;font-weight:700;gap:5px;min-width:0}
#ml-arcade input[type=range]{width:100%;accent-color:#e9a536;touch-action:pan-x;min-height:30px;margin:0}
#ml-arcade .roll{background:linear-gradient(135deg,#ffcc78,#eb8e36);color:#1b1225;border:0;font-size:16px;min-width:105px;min-height:44px}
#ml-arcade .hint{font-size:11px;color:#9fa9be;padding:0 15px 8px;background:#111420;flex:0 0 auto}
@media(max-width:560px){#ml-arcade header{padding:7px 10px}#ml-arcade .brand{font-size:13px}#ml-arcade .brand small{font-size:9px}#ml-arcade .scoreboard{gap:2px;padding:5px 5px}#ml-arcade .frame strong{font-size:10px}#ml-arcade .frame small{font-size:10px}#ml-arcade .controls{padding:7px;gap:7px;grid-template-columns:1fr 1fr auto}#ml-arcade .roll{min-width:74px;font-size:14px;padding:9px}#ml-arcade .hint{padding:0 8px 6px}#ml-arcade .status{font-size:12px;top:7px}}
`;
function woodTexture(){
 const c=document.createElement('canvas');c.width=512;c.height=1024;const g=c.getContext('2d');let s=7;
 const rand=()=>((s=Math.imul(s,1664525)+1013904223>>>0)/4294967296);
 for(let j=0;j<30;j++){const x=j*c.width/30,w=c.width/30,base=192+rand()*27;g.fillStyle=`rgb(${base|0},${base*.76|0},${base*.47|0})`;g.fillRect(x,0,w+1,c.height);g.fillStyle='#7a522e';g.globalAlpha=.36;g.fillRect(x,0,1,c.height);g.globalAlpha=.12;for(let k=0;k<36;k++){g.fillStyle=rand()<.5?'#754222':'#fff0bc';g.fillRect(x+rand()*w,rand()*1024,rand()+.3,20+rand()*220)}g.globalAlpha=1;}
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t;
}
function signTexture(text,sub,color='#e3abff'){
 const c=document.createElement('canvas');c.width=512;c.height=128;const g=c.getContext('2d');g.fillStyle='#17172a';g.fillRect(0,0,512,128);g.strokeStyle=color;g.lineWidth=4;g.strokeRect(5,5,502,118);g.font='bold 53px system-ui';g.textAlign='center';g.textBaseline='middle';g.shadowColor=color;g.shadowBlur=10;g.fillStyle=color;g.fillText(text,256,48);g.shadowBlur=0;g.font='700 18px system-ui';g.fillStyle='#eee';g.fillText(sub,256,99);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t;
}
function mat(color,roughness=.62,metalness=0){return new THREE.MeshStandardMaterial({color,roughness,metalness})}
function box(parent,w,h,d,m,x,y,z){const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);parent.add(o);return o;}
function plate(scene,tex,w,h,x,y,z){const p=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:tex}));p.position.set(x,y,z);scene.add(p);return p;}
function pinModel(white,red){
 const p=new THREE.Group(),profile=[[0,0],[.072,0],[.107,.06],[.124,.18],[.117,.30],[.086,.39],[.055,.47],[.049,.54],[.06,.62],[.063,.68],[.048,.73],[0,.76]].map(([x,y])=>new THREE.Vector2(x,y));
 const body=new THREE.Mesh(new THREE.LatheGeometry(profile,20),white);p.add(body);
 for(const h of [.48,.54]){const band=new THREE.Mesh(new THREE.CylinderGeometry(.056,.056,.035,20),red);band.position.y=h;p.add(band)}
 return p;
}
export function openArcade({onFinish=()=>{},onClose=()=>{},qaManual=false}={}){
 const previous=document.getElementById('ml-arcade');if(previous)return null;
 const el=document.createElement('section');el.id='ml-arcade';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label','Arcade bowling');
 el.innerHTML='<style>'+css+'</style><header><div class="brand">STRIKE CITY · NEON LANES<small>MUMBAI GAME ZONE · TEN-PIN BOWLING</small></div><strong id="ml-arcade-total" aria-live="polite">0 pts</strong><button id="ml-arcade-exit" aria-label="Leave arcade">Exit ✕</button></header><div class="scoreboard" aria-label="Bowling scorecard"></div><div class="stage"><div class="status" aria-live="polite">Frame 1 · Ball 1</div></div><div class="controls"><label>AIM <span id="ml-aim-text">Centre</span><input aria-label="Aim" id="ml-aim" type="range" min="-100" max="100" value="0"></label><label>POWER <span id="ml-power-text">70%</span><input aria-label="Power" id="ml-power" type="range" min="35" max="100" value="70"></label><button class="roll">ROLL ▶</button></div><div class="hint">Aim for the pocket, set power and roll. Drag the lane or use ← →; Space to bowl.</div>';
 document.body.append(el);
 const $=s=>el.querySelector(s),stage=$('.stage'),status=$('.status'),rollBtn=$('.roll'),aim=$('#ml-aim'),power=$('#ml-power'),scoreboard=$('.scoreboard'),prevFocus=document.activeElement;
 let renderer;try{renderer=new THREE.WebGLRenderer({antialias:innerWidth>600,powerPreference:'low-power'});}catch(e){el.remove();onClose();return null}
 renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.5));renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.3;stage.prepend(renderer.domElement);
 const scene=new THREE.Scene();scene.background=new THREE.Color(0x121325);scene.fog=new THREE.Fog(0x121325,18,39);
 const camera=new THREE.PerspectiveCamera(48,1,.1,65);scene.add(new THREE.HemisphereLight(0xdfdeff,0x51463f,1.6));
 const key=new THREE.DirectionalLight(0xffe8c3,2.2);key.position.set(2,8,5);scene.add(key);const rim=new THREE.DirectionalLight(0xb59aff,1.8);rim.position.set(-3,3,-10);scene.add(rim);
 const wood=new THREE.MeshStandardMaterial({map:woodTexture(),roughness:.3,metalness:.08});
 const black=mat(0x171521,.34,.15),plum=mat(0x251f43,.6),violet=new THREE.MeshBasicMaterial({color:0xa15eff}),cyan=new THREE.MeshBasicMaterial({color:0x40b1fc}),warm=new THREE.MeshBasicMaterial({color:0xffd39b}),dark=mat(0x10121f,.8),silver=mat(0x8a91a3,.26,.8),white=mat(0xf9f5ec,.26),red=mat(0xe22936,.35);
 box(scene,16,.3,28,dark,0,-.5,-3);box(scene,16,5,.4,plum,0,2.1,-14);box(scene,.4,5,26,plum,-7.5,2.1,-3);box(scene,.4,5,26,plum,7.5,2.1,-3);
 for(let lane=-1;lane<=1;lane++){
  const x=lane*3.25;
  box(scene,2.58,.17,20.8,wood,x,-.10,-3.4);box(scene,2.58,.17,3.3,wood,x,-.10,8.63);
  for(const side of [-1,1]){box(scene,.30,.12,20.8,black,x+side*1.44,-.17,-3.4);box(scene,.08,.2,20.8,silver,x+side*1.27,-.035,-3.4);box(scene,.052,.05,20.8,lane===0?violet:cyan,x+side*1.62,.025,-3.4);}
  box(scene,2.7,.06,.055,black,x,.005,6.2);
  for(let i=-2;i<=2;i++){const arrow=new THREE.Mesh(new THREE.ConeGeometry(.05,.15,3),black);arrow.rotation.x=-Math.PI/2;arrow.position.set(x+i*.41,.021,1.1-Math.abs(i)*.24);scene.add(arrow)}
  box(scene,2.9,.35,1.3,black,x,.16,-13);box(scene,2.83,.8,.35,black,x,1.1,-12.6);box(scene,2.8,.075,.15,lane===0?violet:cyan,x,1.55,-12.4);
  plate(scene,signTexture('LANE '+(lane+2),lane===0?'YOU ARE READY':'NEON LANES',lane===0?'#ffd18c':'#bca5ff'),2.7,.68,x,2.35,-13.73);
  if(lane!==0){for(const b of bowlingRack()){const p=pinModel(white,red);p.position.set(x+b.x,0,b.z);scene.add(p)}}
 }
 // Warm ceiling panels, glowing lane dividers, set-back seats and premium ball return.
 for(let z=5;z>-13;z-=3.7){box(scene,13,.15,.28,black,0,4.45,z);for(let x of [-3.25,0,3.25])box(scene,2.36,.055,.13,warm,x,4.34,z);}
 for(let x of [-5.7,5.7]){box(scene,1.1,.37,4.4,plum,x,.45,6);box(scene,.25,.75,4.4,black,x+(x>0?.57:-.57),.88,6);for(let z of [4,5.5,7])box(scene,.88,.06,.025,violet,x,.66,z)}
 box(scene,.68,.62,2.45,black,2.38,.32,5.8);box(scene,.63,.07,2.3,silver,2.38,.65,5.8);box(scene,.68,.4,.76,black,2.38,.86,4.85);plate(scene,signTexture('RETURN','BALL RACK','#83ccff'),.66,.16,2.38,1.12,5.23);
 const ballGeo=new THREE.SphereGeometry(.235,32,24),ballM=mat(0x2946b6,.20,.28);
 for(let i=0;i<3;i++){const o=new THREE.Mesh(ballGeo,mat([0xe35193,0x49d6ae,0x6429b4][i],.21,.22));o.position.set(2.38,.89,5.5+i*.65);scene.add(o)}
 const ball=new THREE.Group();const mesh=new THREE.Mesh(ballGeo,ballM);ball.add(mesh);
 for(const [x,y,z,r] of [[-.078,.213,.025,.036],[.022,.224,.062,.035],[.05,.19,-.12,.048]]){const h=new THREE.Mesh(new THREE.SphereGeometry(r,12,10),black);h.position.set(x,y,z);h.scale.y=.31;ball.add(h)}
 scene.add(ball);
 const line=new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(),new THREE.Vector3()]),new THREE.LineDashedMaterial({color:0xfbd98d,dashSize:.24,gapSize:.19,transparent:true,opacity:.8}));scene.add(line);
 // Small soft blob shadows are cheaper and smoother than a second real-time shadow map on phones.
 const shadowCanvas=document.createElement('canvas');shadowCanvas.width=shadowCanvas.height=64;const sg=shadowCanvas.getContext('2d'),grad=sg.createRadialGradient(32,32,0,32,32,31);grad.addColorStop(0,'rgba(20,14,12,.46)');grad.addColorStop(1,'rgba(20,14,12,0)');sg.fillStyle=grad;sg.fillRect(0,0,64,64);const shadowTex=new THREE.CanvasTexture(shadowCanvas),shadowMat=new THREE.MeshBasicMaterial({map:shadowTex,transparent:true,depthWrite:false});
 function shadow(w){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,w),shadowMat);m.rotation.x=-Math.PI/2;m.position.y=.015;scene.add(m);return m;}
 const ballShadow=shadow(.75);let pins=[];for(const b of bowlingRack()){const o=pinModel(white,red);scene.add(o);pins.push({o,sh:shadow(.37),x:b.x,z:b.z,baseX:b.x,baseZ:b.z,vx:0,vz:0,tilt:0,dir:0,fallen:false,active:true})}
 let frame=1,throwNo=1,rolls=[],cards=Array.from({length:10},()=>[]),dead=false,phase='ready',elapsed=0,last=0,raf=0,before=10,frameFirst=0,frameSecond=0,target=0,from=0,speed=0,hook=0,ballZ=6,ballX=0,finishSent=false,drag=null;let resizeObserver;
 function refresh(){
  const scores=bowlingScore(rolls);$('#ml-arcade-total').textContent=scores.score+' pts';
  scoreboard.innerHTML=cards.map((a,i)=>{let marks=a.map((v,j)=>v===10?'X':j>0&&a[j-1]!==10&&a[j-1]+v===10?'/':v===0?'–':v).join(' ');return '<div class="frame'+(i===frame-1&&phase!=='done'?' active':'')+'"><b>'+(i+1)+'</b><strong>'+(marks||'·')+'</strong><small>'+(scores.frames[i]??'')+'</small></div>'}).join('');
 }
 function setRack(all){for(const p of pins){if(all){p.active=true;p.fallen=false;p.x=p.baseX;p.z=p.baseZ;p.tilt=0;p.dir=0;}else if(p.fallen)p.active=false;p.vx=0;p.vz=0;p.o.visible=p.active;p.sh.visible=p.active;p.o.position.set(p.x,0,p.z);p.o.rotation.set(0,0,0);p.sh.position.set(p.x,.015,p.z)}}
 function resetBall(){ballZ=6;ballX=0;ball.position.set(0,.235,6);ball.rotation.set(0,0,0);ball.visible=true;ballShadow.visible=true;line.visible=true;phase='ready';rollBtn.disabled=false;rollBtn.textContent='ROLL ▶';aim.disabled=power.disabled=false;status.textContent='Frame '+frame+' · Ball '+throwNo;refresh();}
 function settings(){const n=Number(aim.value);$('#ml-aim-text').textContent=Math.abs(n)<4?'Centre':(n<0?'Left ':'Right ')+Math.abs(n)+'%';$('#ml-power-text').textContent=power.value+'%';if(phase==='ready'){let t=n/100;ballX=t*.47;ball.position.set(ballX,.235,6);const end=t*1.65;const arr=line.geometry.attributes.position;arr.setXYZ(0,ballX,.04,5.7);arr.setXYZ(1,end,.04,-11.4);arr.needsUpdate=true;line.computeLineDistances();}}
 aim.oninput=power.oninput=settings;
 function startRoll(){if(dead||phase!=='ready')return;phase='rolling';elapsed=0;before=pins.filter(p=>p.active&&!p.fallen).length;from=ballX;target=Number(aim.value)/100*1.65;hook=(Number(power.value)-70)*.003;speed=5.3+Number(power.value)*.082;rollBtn.disabled=true;aim.disabled=power.disabled=true;line.visible=false;status.textContent='Ball rolling…';}
 function knock(p,dx,dz,force=1){if(!p.active||p.fallen)return;p.fallen=true;p.dir=Math.atan2(dx,dz);p.vx=dx*force;p.vz=dz*force;p.tilt=.02;}
 function finishRoll(){
  const count=before-pins.filter(p=>p.active&&!p.fallen).length;rolls.push(count);cards[frame-1].push(count);refresh();phase='result';elapsed=0;
  status.textContent=count===10&&before===10?'STRIKE!':count===before&&before<10?'SPARE!':count+' pin'+(count===1?'':'s')+' down';
 }
 function next(){
  let a=cards[frame-1];if(frame<10){if(a[0]===10||a.length===2){frame++;throwNo=1;setRack(true)}else{throwNo=2;setRack(false)}}
  else{if(a.length===1){throwNo=2;setRack(a[0]===10)}
   else if(a.length===2&&(a[0]===10||a[0]+a[1]===10)){throwNo=3;setRack(a[0]!==10||a[1]===10)}
   else{phase='done';status.textContent='Game complete! '+bowlingScore(rolls).score+' points';rollBtn.textContent='PLAY AGAIN';rollBtn.disabled=false;aim.disabled=power.disabled=true;refresh();if(!finishSent){finishSent=true;onFinish({score:bowlingScore(rolls).score,frames:cards.map(a=>[...a]),game:'bowling'})}return}}
  aim.value='0';resetBall();settings();
 }
 function replay(){frame=1;throwNo=1;rolls=[];cards=Array.from({length:10},()=>[]);finishSent=false;setRack(true);resetBall();settings();}
 rollBtn.onclick=()=>phase==='done'?replay():startRoll();
 function physics(dt){
  elapsed+=dt;
  if(phase==='rolling'){
   const prevX=ballX;ballZ-=speed*dt;let q=clamp((6-ballZ)/18,0,1);ballX=from+(target-from)*q+hook*Math.sin(q*Math.PI);ball.position.set(ballX,.235,ballZ);const gutter=Math.abs(ballX)>1.19;if(gutter)ball.position.y=.12;
   ball.rotation.x-=speed*dt/.235;ball.rotation.z+=(ballX-prevX)/.235;
   if(!gutter)for(const p of pins){if(p.active&&!p.fallen&&Math.hypot(p.x-ballX,p.z-ballZ)<.34+Math.min(.08,speed*dt*.25)){let dx=p.x-ballX;let dz=-.75;knock(p,dx*4.5,dz,speed*.35);speed*=.92;}}
   if(ballZ<-12.6){phase='settling';elapsed=0;ball.visible=false;ballShadow.visible=false;}
  }
  if(phase==='rolling'||phase==='settling'){
   for(const p of pins){if(!p.active||!p.fallen)continue;
    p.tilt=Math.min(Math.PI*.52,p.tilt+dt*5.3);p.x+=p.vx*dt;p.z+=p.vz*dt;const damping=Math.pow(.09,dt);p.vx*=damping;p.vz*=damping;
    p.x=clamp(p.x,-1.4,1.4);p.z=clamp(p.z,-12.4,-9.5);
    p.o.position.set(p.x,Math.sin(p.tilt)*.08,p.z);p.o.rotation.set(Math.cos(p.dir)*p.tilt,0,-Math.sin(p.dir)*p.tilt);
    for(const k of pins){if(!k.active||k.fallen)continue;const d=Math.hypot(k.x-p.x,k.z-p.z),reach=.22+Math.sin(p.tilt)*.32;if(d<reach&&Math.hypot(p.vx,p.vz)>.3){let dx=(k.x-p.x)/(d||1),dz=(k.z-p.z)/(d||1);let mag=Math.hypot(p.vx,p.vz)*.73;knock(k,dx,dz,mag);p.vx*=.78;p.vz*=.78;}}
   }
   if(phase==='settling'&&elapsed>1.30)finishRoll();
  }else if(phase==='result'&&elapsed>1.55)next();
 }
 function resize(){const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();}
 function keydown(e){if(dead)return;const inRange=e.target===aim||e.target===power;if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();close();return;}if(inRange){e.stopImmediatePropagation();return;}if(['ArrowLeft','ArrowRight',' ','Enter'].includes(e.key)){e.preventDefault();e.stopImmediatePropagation();if(phase==='ready'&&e.key.startsWith('Arrow')){aim.value=clamp(Number(aim.value)+(e.key==='ArrowRight'?7:-7),-100,100);settings()}else if(e.key===' '||e.key==='Enter')rollBtn.click();}}
 const canvas=renderer.domElement;canvas.addEventListener('pointerdown',e=>{if(phase==='ready'){drag=e.pointerId;canvas.setPointerCapture?.(drag);aim.value=clamp((e.clientX-canvas.getBoundingClientRect().left)/canvas.clientWidth*200-100,-100,100);settings();}});
 canvas.addEventListener('pointermove',e=>{if(drag===e.pointerId&&phase==='ready'){aim.value=clamp((e.clientX-canvas.getBoundingClientRect().left)/canvas.clientWidth*200-100,-100,100);settings();}});
 for(const name of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(name,()=>drag=null);
 function close(){if(dead)return;dead=true;cancelAnimationFrame(raf);document.removeEventListener('keydown',keydown,true);resizeObserver?.disconnect();window.removeEventListener('resize',resize);const geos=new Set(),mats=new Set(),tex=new Set();scene.traverse(o=>{if(o.geometry)geos.add(o.geometry);if(o.material)(Array.isArray(o.material)?o.material:[o.material]).forEach(m=>mats.add(m));});mats.forEach(m=>{for(const v of Object.values(m))if(v?.isTexture)tex.add(v);m.dispose()});geos.forEach(g=>g.dispose());tex.forEach(t=>t.dispose());renderer.dispose();renderer.forceContextLoss();el.remove();if(prevFocus?.isConnected)prevFocus.focus?.();onClose();}
 $('#ml-arcade-exit').onclick=close;document.addEventListener('keydown',keydown,true);window.addEventListener('resize',resize);if(window.ResizeObserver){resizeObserver=new ResizeObserver(resize);resizeObserver.observe(stage)}
 setRack(true);resetBall();settings();resize();
 function animate(now){if(dead)return;const dt=last?Math.min(.045,(now-last)/1000):.016;last=now;const steps=Math.max(1,Math.ceil(dt/.008));for(let i=0;i<steps;i++)physics(dt/steps);ballShadow.position.set(ball.position.x,.015,ball.position.z);for(const p of pins){p.sh.position.x=p.x;p.sh.position.z=p.z}
  const follow=phase==='rolling'?clamp(6-ballZ,0,14)*.65:phase==='settling'||phase==='result'?9:0;const portrait=camera.aspect<.9;const want=new THREE.Vector3(0,portrait?4.9:3.65,(portrait?11.3:10.2)-follow);if(!camera.position.length())camera.position.copy(want);camera.position.lerp(want,clamp(dt*4,0,1));camera.lookAt(0,.65,-5-follow*.43);renderer.render(scene,camera);if(!qaManual)raf=requestAnimationFrame(animate)}
 if(qaManual)animate(1);else raf=requestAnimationFrame(animate);$('#ml-arcade-exit').focus();
 return {close,...(qaManual?{step(seconds){for(let t=0;t<seconds;t+=.008)physics(.008);animate(last+16);return {phase,frame,throwNo,rolls:[...rolls],pins:pins.filter(p=>p.active&&!p.fallen).length,status:status.textContent}},context:renderer.getContext()}: {})};
}

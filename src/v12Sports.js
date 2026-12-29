// Fictional Mumbai community sports centre. Original geometry and game-only activities.
import * as THREE from 'three';
import {box,mat,std,sign,human} from './world.js';
export const SPORTS_ID='communitySports';
export const SPORTS_ENTRY={x:68,z:39.6};
export const ACTIVITY=Object.freeze({
 gym:{title:'Circuit training',fee:90,minutes:35,attempts:8,goal:5},
 football:{title:'Penalty practice',fee:120,minutes:25,attempts:5,goal:3},
 cricket:{title:'Six-ball batting practice',fee:100,minutes:25,attempts:6,goal:12},
 badminton:{title:'Badminton return drill',fee:80,minutes:20,attempts:8,goal:5}
});
const C=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const bright=0x7cdfcc;
function marker(r,id,label,sub,kind,x,z){const m=new THREE.Mesh(new THREE.RingGeometry(.46,.60,30),new THREE.MeshBasicMaterial({color:kind==='exit'?0xffc77c:bright,side:THREE.DoubleSide,transparent:true,opacity:.9}));m.rotation.x=-Math.PI/2;m.position.set(x,.035,z);m.userData.noCollider=true;r.group.add(m);r.points.push({id,label,sub,kind,x:r.cx+x,z:r.cz+z,store:SPORTS_ID})}
function rect(r,x,z,w,d){r.rects.push({x:r.cx+x,z:r.cz+z,w,d})}
function pipe(g,m,a,b,r=.055){const one=new THREE.Vector3(...a),two=new THREE.Vector3(...b),d=two.clone().sub(one),o=new THREE.Mesh(new THREE.CylinderGeometry(r,r,d.length(),10),m);o.position.copy(one.add(two).multiplyScalar(.5));o.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());o.castShadow=true;g.add(o);return o}
function ball(g,m,x,y,z,r=.13){const o=new THREE.Mesh(new THREE.SphereGeometry(r,18,12),m);o.position.set(x,y,z);o.castShadow=true;g.add(o);return o}
function weight(g,m,x,y,z,rot=0){const q=new THREE.Group();q.position.set(x,y,z);q.rotation.y=rot;g.add(q);pipe(q,mat(0xb3b8bb),[-.29,0,0],[.29,0,0],.055);for(const s of [-1,1]){pipe(q,m,[s*.18,0,0],[s*.32,0,0],.15);pipe(q,m,[s*.23,0,0],[s*.34,0,0],.19)}}
function texture(){const c=document.createElement('canvas');c.width=c.height=256;const a=c.getContext('2d');a.fillStyle='#343b3c';a.fillRect(0,0,256,256);let d=185;const rng=()=>((d=Math.imul(d,1664525)+1013904223>>>0)/4294967296);for(let i=0;i<6500;i++){a.fillStyle=rng()>.55?'#545c5d':'#212829';a.globalAlpha=.3+rng()*.2;a.fillRect(rng()*256,rng()*256,1.4,1.4)}a.globalAlpha=1;a.strokeStyle='#232c2a';a.strokeRect(0,0,255,255);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(11,8);t.colorSpace=THREE.SRGBColorSpace;return t}
export function buildSportsCentre(scene,world){
 const s={id:SPORTS_ID,...SPORTS_ENTRY,label:'Mumbai Community Sports Centre',sub:'Gym · football · cricket · badminton',district:'BKC',kind:'sports',type:'sports',from:6,to:23,theme:0x176e69,items:[],streetExit:{...SPORTS_ENTRY}};
 const x=s.x,fac=new THREE.Group();fac.position.set(x,0,41.6);world.city.add(fac);
 const teal=mat(0x246b68),steel=mat(0x819498,.45,.54),rubber=mat(0x232b2c,.94),orange=mat(0xe5a748),white=mat(0xe8e8da),glass=mat(0x577e82,.19,.4),dark=mat(0x263d41),turf=mat(0x457356,.98);
 box(fac,teal,0,2.95,0,7.0,.72,.5,false);box(fac,steel,0,3.38,-.17,7.4,.16,1.5,false);
 for(const q of [-2.38,2.38])box(fac,glass,q,1.30,.05,2.2,2.5,.13,false);
 for(const q of [-3.3,3.3])box(fac,dark,q,1.54,0,.14,3.08,.3,false);
 sign(fac,'COMMUNITY SPORTS','GYM · FOOTBALL · CRICKET · BADMINTON',0,2.98,-.285,6.65,.62,Math.PI,'#153e40','#f6f4dc');
 const entry=new THREE.Mesh(new THREE.RingGeometry(.52,.69,30),new THREE.MeshBasicMaterial({color:bright,side:THREE.DoubleSide,transparent:true,opacity:.94}));entry.rotation.x=-Math.PI/2;entry.position.set(x,.18,s.z);entry.userData.noCollider=true;world.city.add(entry);
 // Separate room; public corridor, real collision rectangles and four equipment stations.
 const cx=1040,cz=-40,w=29,d=24,g=new THREE.Group();g.position.set(cx,0,cz);g.visible=false;scene.add(g);
 const r=s.room={group:g,cx,cz,w,d,rects:[],points:[],shoppers:[],enter:{x:cx,z:cz-9.4}};
 box(g,std(0x545b5b,{map:texture(),roughness:.91}),0,-.075,0,w,.15,d,false);
 box(g,white,0,4.58,0,w,.14,d,false);for(const k of [-1,1])box(g,white,k*(w/2),2.25,0,.20,4.5,d);
 box(g,white,0,2.25,d/2,w,4.5,.19);for(const k of [-1,1])box(g,white,k*8,2.25,-d/2,12.9,4.5,.19);
 for(const z of [-8,-2,4,10]){box(g,dark,0,4.36,z,w,.16,.19,false);for(const x of [-10,0,10])box(g,std(0xfff6de,{emissive:0xffedcd,emissiveIntensity:.8}),x,4.25,z,3.1,.09,.22,false)}
 const lamp=new THREE.PointLight(0xf1faff,52,28,1.7);lamp.position.set(0,4.0,0);g.add(lamp);
 sign(g,'COMMUNITY SPORTS CENTRE','TRAIN · PLAY · FEEL GOOD',0,3.75,d/2-.15,11,.9,Math.PI,'#173d40','#eaf5e8');
 sign(g,'EXIT','BACK TO BKC',0,3.9,-d/2+.12,5.7,.8,0,'#173d40','#f4f4e7');
 // Reception bench and water cooler occupy the sides, not the central path.
 box(g,teal,-10.8,.56,-8.25,4.2,1.13,1.02);box(g,white,-10.8,1.16,-8.25,4.3,.13,1.14,false);rect(r,-10.8,-8.25,4.4,1.15);
 box(g,dark,11.2,.58,-8.6,2.7,1.16,.58);box(g,glass,11.2,1.45,-8.6,.48,.65,.48);rect(r,11.2,-8.6,2.7,.65);
 // Gym bay: treadmills, padded bench/barbell and dumbbell racks.
 const gymX=-8;box(g,teal,gymX,.005,-2.4,10,.025,10,false);sign(g,'FITNESS CIRCUIT','TIMED REP CHALLENGE',gymX,3.1,2.5,6.5,.78,Math.PI,'#193d40','#eff4e5');
 for(const z of [-3.8,-.9]){const x=-11.1;box(g,rubber,x,.13,z,2.25,.26,.88);box(g,steel,x,.2,z,1.97,.03,.68,false);
  for(const side of [-1,1])pipe(g,steel,[x+.85,.22,z+side*.36],[x+1.04,1.07,z+side*.36],.055);box(g,dark,x+.98,1.15,z,.25,.22,.68);rect(r,x,z,2.35,1)}
 for(const z of [-4.1,-.8]){const x=-5.2;box(g,rubber,x,.68,z,1.85,.18,.55);pipe(g,steel,[x-.68,.1,z],[x-.68,.68,z],.07);pipe(g,steel,[x+.68,.1,z],[x+.68,.68,z],.07);for(const side of [-1,1])pipe(g,steel,[x-.7,.15,z+side*.55],[x-.7,1.4,z+side*.55],.07);pipe(g,steel,[x-.7,1.33,z-.72],[x-.7,1.33,z+.72],.035);for(const side of [-1,1])pipe(g,rubber,[x-.7,1.33,z+side*.48],[x-.7,1.33,z+side*.65],.23);rect(r,x,z,2,1.5)}
 box(g,dark,-9.7,.55,1.8,3.5,1.1,.65);for(let i=0;i<4;i++)weight(g,rubber,-11+i*.85,1.18,1.8);rect(r,-9.7,1.8,3.6,.8);
 // Football, cricket and badminton practice bays. Mesh turf/lines and fixed nets.
 box(g,turf,7.5,.008,2.7,10.9,.026,16.4,false);
 const line=(x,z,ww,dd)=>box(g,white,x,.029,z,ww,.017,dd,false);
 for(const x of [2.3,12.7])line(x,2.7,.06,15.6);for(const z of [-5.1,10.5])line(7.5,z,10.4,.06);
 line(7.5,2.7,10.4,.06);line(7.5,7.4,6,.06);line(4.5,8.9,.06,3);line(10.5,8.9,.06,3);
 for(const x of [5.5,9.5])pipe(g,white,[x,.05,10.1],[x,2.05,10.1],.055);pipe(g,white,[5.5,2.05,10.1],[9.5,2.05,10.1],.055);
 for(let k=0;k<=12;k++)pipe(g,steel,[5.5+k/3,.08,10.6],[5.5+k/3,2.05,10.6],.012);
 for(let k=0;k<=6;k++)pipe(g,steel,[5.5,.10+k*.31,10.6],[9.5,.10+k*.31,10.6],.012);
 rect(r,7.5,10.4,4.1,.8);ball(g,white,7.5,.14,6.3,.14);
 // Separate marked cricket strip and racquet net, visibly authentic shared hall.
 box(g,mat(0xc1b48e),-8.2,.007,7,10.4,.027,7.4,false);for(const z of [4,9.8])line(-8.2,z,6.9,.06);
 for(const x of [-8.39,-8.2,-8.01])pipe(g,orange,[x,.04,9.65],[x,.8,9.65],.035);pipe(g,orange,[-8.41,.8,9.65],[-7.99,.8,9.65],.03);rect(r,-8.2,9.65,.5,.25);
 box(g,white,-12.5,.22,7.4,.45,.5,.95,false);ball(g,mat(0x9d4b39),-12.1,.1,7.4,.08);pipe(g,mat(0xa77842),[-11.7,.065,7.3],[-10.3,.065,7.3],.065);
 for(const x of [-12.5,-4.1])pipe(g,white,[x,.04,5.1],[x,1.28,5.1],.035);
 for(let i=0;i<32;i++)pipe(g,steel,[-12.5+i*.27,.45,5.1],[-12.5+i*.27,1.25,5.1],.007);
 for(let i=0;i<6;i++)pipe(g,steel,[-12.5,.45+i*.16,5.1],[-4.1,.45+i*.16,5.1],.009);
 // Net does not intersect the four interaction anchors; transparent barrier rectangle.
 rect(r,-8.3,5.1,8.6,.14);
 sign(g,'PRACTICE TURF','FOOTBALL · CRICKET · BADMINTON',7.5,3.2,10.9,9,.82,Math.PI,'#173d40','#eff5de');
 marker(r,'sports-gym','Fitness circuit','8 timing attempts · train with game cash','sports-gym',-8,-2.2);
 marker(r,'sports-football','Football penalty drill','Aim and time five kicks','sports-football',8,3.9);
 marker(r,'sports-cricket','Cricket batting nets','Play a full six-ball drill','sports-cricket',-2.7,8.1);
 marker(r,'sports-badminton','Badminton return drill','React to eight shuttle feeds','sports-badminton',-2.7,4);
 marker(r,'sports-exit','Exit to street','Back to BKC','exit',0,-10.9);
 const h=human(g,{shirt:0x217c73,pants:0x25343a,skin:0xa77552,hairLong:false,height:1.01,bag:false});h.g.position.set(-11.2,0,-7.35);h.g.rotation.y=0;scene.attach(h.g);h.g.visible=false;
 r.staff=Object.assign(h,{id:'sports-coach',name:'Coach Arjun',role:'Fitness and sports coach',indoor:SPORTS_ID,baseX:cx-11.2,baseZ:cz-7.35,seed:331,activity:'Training players',say:'',sayUntil:0,local:true});world.npcs.push(r.staff);
 return s;
}
// Pure deterministic timing mechanics, independent of rendering.
export const pulse=t=>.5+.5*Math.sin(t*3.1-1.57);
export const keeper=t=>.82*Math.sin(t*1.9+.46);
export function evaluateAttempt(kind,phase,aim=0,t=0){
 const dist=Math.abs(C(phase)-.68);
 if(kind==='football'){const quality=dist<.12,keeperAt=keeper(t+.7),save=Math.abs(C(aim,-1,1)*.84-keeperAt)<.26;return {points:quality&&!save?1:0,label:!quality?'Wide of the goal':save?'Keeper saves!':'GOAL!',save,quality};}
 if(kind==='cricket'){const runs=dist<.055?6:dist<.11?4:dist<.17?2:dist<.24?1:0;return {points:runs,label:runs===6?'SIX!':runs===4?'FOUR!':runs?runs+' runs':'Dot ball'};}
 const good=dist<(kind==='gym'?.12:.15);return {points:good?1:0,label:good?(kind==='gym'?'Good rep!':'Clean return!'):(kind==='gym'?'Missed rhythm':'Missed shuttle')};
}
const CSS=`
#ml-sports{position:fixed;inset:0;z-index:100020;display:flex;flex-direction:column;background:#14282c;color:#eef8ed;font:600 14px/1.4 system-ui;overflow:auto;padding:env(safe-area-inset-top) 0 env(safe-area-inset-bottom)}
#ml-sports *{box-sizing:border-box}#ml-sports header,#ml-sports footer{display:flex;align-items:center;gap:10px;justify-content:space-between;background:#1d4245;padding:12px}
#ml-sports header b{font-size:18px;display:block}#ml-sports small{display:block;color:#b3d4cc;font-size:11px}
#ml-sports button{font:750 13px system-ui;min-height:45px;cursor:pointer;touch-action:manipulation;border:1px solid #62918e;border-radius:8px;background:#325c5b;color:#f2f8ed;padding:10px 14px}
#ml-sports button.primary,#ml-sports button.selected{background:#f0cc86;color:#173c3c}#ml-sports button:disabled{opacity:.5}
#ml-sports .stage{flex:1;min-height:200px;height:70%;position:relative;overflow:hidden;background:#142a30}#ml-sports canvas{width:100%;height:100%;display:block}
#ml-sports .hud{display:flex;justify-content:space-between;padding:8px 14px;background:#18373b}#ml-sports .result{color:#f5d393;font-size:15px;text-align:center;min-height:22px;margin:5px}
#ml-sports .timing{margin:6px 14px 10px;position:relative;height:18px;border-radius:10px;background:#436062;overflow:hidden;border:1px solid #a1b9ad}#ml-sports .sweet{position:absolute;left:56%;width:24%;height:100%;background:#76ce91}#ml-sports .needle{position:absolute;width:6px;border-radius:3px;height:100%;background:#fff5d9;left:0%;box-shadow:0 0 9px #fff9ab}
#ml-sports .action-row{display:flex;gap:8px;padding:6px 14px;flex-wrap:wrap;justify-content:center}#ml-sports .action-row button{flex:1}#ml-sports .hint{text-align:center;color:#bed7ce;font-size:12px;padding:0 6px 6px}#ml-sports [hidden]{display:none!important}
@media(max-width:440px){#ml-sports header,#ml-sports footer{padding:8px}#ml-sports header b{font-size:15px}#ml-sports button{padding:8px;font-size:12px}#ml-sports .action-row{padding:4px 8px}#ml-sports .stage{min-height:135px}}
`;
export function openSportsActivity({kind,onFinish=()=>{},onClose=()=>{},qaManual=false}={}){
 const opt=ACTIVITY[kind];if(!opt||document.getElementById('ml-sports'))return null;
 const prev=document.activeElement,el=document.createElement('section');el.id='ml-sports';el.role='dialog';el.setAttribute('aria-modal','true');el.setAttribute('aria-label',opt.title);el.innerHTML='<style>'+CSS+'</style><header><div><small>MUMBAI COMMUNITY SPORTS</small><b>'+opt.title+'</b></div><button class="close">Leave practice ✕</button></header><div class="stage"><canvas aria-label="Practice view"></canvas></div><div class="hud"><span class="count">Attempt 1 / '+opt.attempts+'</span><span class="score">Score 0</span></div><div class="result">Time your action!</div><div class="timing"><i class="sweet"></i><i class="needle"></i></div><div class="action-row aims" '+(kind==='football'?'':'hidden')+'><button data-aim="-1">Aim left</button><button class="selected" data-aim="0">Aim centre</button><button data-aim="1">Aim right</button></div><div class="action-row"><button class="primary act">'+({gym:'Complete rep',football:'Shoot',cricket:'Swing bat',badminton:'Return shuttle'}[kind])+'</button><button class="primary finish" hidden>Return to sports centre</button></div><div class="hint">'+(kind==='football'?'Choose a target and shoot in the green zone. Read the moving goalkeeper.':'Tap or press Space with the needle inside the green zone. Aim for its centre.')+'</div>';document.body.append(el);
 const $=s=>el.querySelector(s),canvas=$('canvas'),ctx=canvas.getContext('2d');if(!ctx){el.remove();return null}let time=0,attempt=0,score=0,aim=0,result=null,animation=0,dead=false,done=false,last=0,raf=0;
 const rect=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h)},line=(x,y,X,Y,c,w=2)=>{ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(X,Y);ctx.stroke()},circle=(x,y,r,c)=>{ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill()},person=(x,y,s,c,pose=0)=>{circle(x,y-33*s,8*s,'#c19376');line(x,y-24*s,x,y+6*s,c,15*s);line(x,y+4*s,x-9*s,y+31*s,'#253d42',6*s);line(x,y+4*s,x+9*s,y+31*s,'#253d42',6*s);line(x,y-19*s,x-14*s,y-5*s-pose*15*s,c,5*s);line(x,y-19*s,x+14*s,y-5*s-pose*15*s,c,5*s)};
 function draw(){const W=canvas.width,H=canvas.height;if(!W||!H)return;ctx.clearRect(0,0,W,H);ctx.fillStyle='#142a30';ctx.fillRect(0,0,W,H);ctx.save();const fit=Math.min(W/640,H/380);ctx.translate((W-640*fit)/2,(H-380*fit)/2);ctx.scale(fit,fit);
  const sky=ctx.createLinearGradient(0,0,0,380);sky.addColorStop(0,'#24454d');sky.addColorStop(.45,'#426c6a');sky.addColorStop(1,'#142c31');rect(0,0,640,380,sky);
  // Dim-lit spectator stands, floodlight reflections and perspective turf.
  for(let i=0;i<8;i++){rect(i*80+4,23,72,56,'#35535a');rect(i*80+9,29,62,8,'#a5b9ad');for(let j=0;j<7;j++)rect(i*80+11+j*8,48,5,10,'#61847f')}
  if(kind==='gym'){
   rect(0,210,640,170,'#343e42');for(let i=0;i<7;i++)line(i*100,210,i*118-70,380,'#48585a');for(let j=0;j<4;j++)line(0,230+j*42,640,230+j*42,'#48585a');rect(78,166,482,10,'#517275');rect(130,288,380,16,'#182b2f');
   for(const x of [190,450]){rect(x-5,110,10,188,'#aab8b5');rect(x-21,285,42,9,'#839997')}
   const lift=result?Math.sin((1-animation/.55)*Math.PI):0,cy=230-55*lift;person(320,247,2.2,'#2fa38b',.8+lift);
   line(210,cy,430,cy,'#b8c8c2',8);for(const x of [232,408]){rect(x-13,cy-20,26,40,'#182d32');rect(x-20,cy-15,40,30,'#31464a')}
  }else{
   for(let k=0;k<6;k++)rect(0,112+k*44,640,44,k%2?'#2f6550':'#396e55');line(0,345,195,113,'#d0d9b2',3);line(640,345,445,113,'#d0d9b2',3);line(0,340,640,340,'#d0d9b2',3);
   if(kind==='football'){
    const gx=164,gy=95,gw=312,gh=126;rect(gx,gy,gw,gh,'#294750');for(let i=0;i<=12;i++)line(gx+i*gw/12,gy,gx+i*gw/12,gy+gh,'#557e7e',1.4);for(let i=0;i<=6;i++)line(gx,gy+i*gh/6,gx+gw,gy+i*gh/6,'#557e7e',1.4);line(gx,gy,gx+gw,gy,'#f4f6e6',6);line(gx,gy,gx,gy+gh,'#f4f6e6',6);line(gx+gw,gy,gx+gw,gy+gh,'#f4f6e6',6);
    const kx=320+keeper(time)*134;person(kx,185,1.1,'#e8b361',.7);
    const tx=320+aim*122;circle(tx,147,9,'#e9d79a');line(tx-12,147,tx+12,147,'#f0d99b');line(tx,135,tx,159,'#f0d99b');
    let q=result?1-animation/.55:0,bx=320+(tx-320)*q,by=323+(148-323)*q;circle(bx,by,12-6*q,'#e7e8da');circle(bx+2,by-1,3,'#32404a');person(277,312,.97,'#257e75',0);
   }else if(kind==='cricket'){
    ctx.fillStyle='#c4ae7b';ctx.beginPath();ctx.moveTo(260,114);ctx.lineTo(380,114);ctx.lineTo(450,355);ctx.lineTo(190,355);ctx.closePath();ctx.fill();line(191,340,449,340,'#f9f0cd');line(260,132,380,132,'#f9f0cd');
    for(let i=-1;i<=1;i++)line(320+i*8,321,320+i*8,289,'#edd4a3',5);line(305,289,335,289,'#edd4a3',4);person(320,130,.65,'#dfc286',.4);person(280,300,1.15,'#318989',result?1:0);line(285,281,315,323,'#b78955',8);
    const q=result?1-animation/.55:pulse(time),by=result&&result.points>0?305-q*165:138+q*179,bx=result&&result.points>0?325+q*155:320;circle(bx,by,5,'#b33f3a');
   }else{
    line(133,197,507,197,'#e9f3e9',5);for(let x=138;x<508;x+=14)line(x,197,x,238,'#afc5bc',1);for(let y=205;y<238;y+=8)line(134,y,506,y,'#afc5bc',1);line(133,196,133,242,'#f5ecd6',5);line(507,196,507,242,'#f5ecd6',5);
    person(320,146,.82,'#b89e71',.2);person(272,299,1.11,'#33a295',result?1:.2);line(289,273,315,245,'#d6d1b6',5);circle(322,237,12,'#a9d5cc');
    let q=result?1-animation/.55:pulse(time);const by=result&&result.points?285-q*153:135+q*142;circle(320,by,4,'#f4efda');line(318,by-3,314,by-11,'#f4efda',2);line(322,by-3,326,by-11,'#f4efda',2);
   }
  }
  ctx.restore();
 }
 const update=()=>{const phase=pulse(time);$('.needle').style.left=(phase*100).toFixed(2)+'%';$('.count').textContent=done?'Practice complete':'Attempt '+Math.min(opt.attempts,attempt+1)+' / '+opt.attempts;$('.score').textContent=(kind==='cricket'?'Runs ':'Score ')+score;$('.act').disabled=!!result||done;$('.finish').hidden=!done;$('.act').hidden=done;draw()};
 function resize(){const W=canvas.clientWidth,H=canvas.clientHeight;if(!W||!H)return;const scale=Math.min(devicePixelRatio||1,1.45);canvas.width=Math.max(1,Math.round(W*scale));canvas.height=Math.max(1,Math.round(H*scale));draw()}
 function step(dt){if(dead)return;time+=C(dt,0,10);if(animation>0){animation=Math.max(0,animation-dt);if(!animation&&result){result=null;if(done)$('.result').textContent=score>=opt.goal?'Practice goal achieved!':'Practice complete. Try again to beat your score.';else $('.result').textContent='Ready for next attempt'}}update()}
 function action(){if(dead||done||result)return;result=evaluateAttempt(kind,pulse(time),aim,time);attempt++;score+=result.points;animation=.55;$('.result').textContent=result.label;if(attempt===opt.attempts){done=true;onFinish({kind,score,attempts:attempt,achieved:score>=opt.goal});}update();return result}
 function choose(n){aim=C(n,-1,1);el.querySelectorAll('[data-aim]').forEach(b=>b.classList.toggle('selected',+b.dataset.aim===aim));update()}
 function frame(now){if(dead)return;const dt=last?Math.min(.08,(now-last)/1000):.016;last=now;if(!document.hidden)step(dt);if(!qaManual)raf=requestAnimationFrame(frame)}
 function close(){if(dead)return;dead=true;cancelAnimationFrame(raf);window.removeEventListener('resize',resize);document.removeEventListener('keydown',key,true);el.remove();if(prev?.isConnected)prev.focus?.();onClose({kind,completed:done,score})}
 function key(e){if(e.code==='Escape'){e.preventDefault();e.stopImmediatePropagation();close()}else if(e.code==='Space'||e.code==='Enter'){e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)action()}else if(kind==='football'&&['ArrowLeft','ArrowRight','ArrowUp'].includes(e.code)){e.preventDefault();e.stopImmediatePropagation();choose(e.code==='ArrowLeft'?-1:e.code==='ArrowRight'?1:0)}}
 el.querySelectorAll('[data-aim]').forEach(b=>b.onclick=()=>choose(+b.dataset.aim));$('.act').onclick=action;$('.finish').onclick=close;$('.close').onclick=close;window.addEventListener('resize',resize);document.addEventListener('keydown',key,true);resize();update();$('.close').focus();if(!qaManual)raf=requestAnimationFrame(frame);
 return {close,...(qaManual?{step:seconds=>{step(seconds);return {time,phase:pulse(time),keeper:keeper(time+.7),attempt,score,done,aim}},action,aim:choose}: {})}
}

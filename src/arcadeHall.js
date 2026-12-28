import * as THREE from 'three';
import {box,ball,cyl,sign,mat,std,roughTexture} from './world.js';

// A walkable, original gaming venue: stepped ceiling, carpet, illuminated machines,
// two lanes, ball return and seating. All dimensions share the existing room collision grid.
export function buildArcadeHall(g,r,s,mark){
 const {w,d,cx,cz}=r;
 const midnight=mat(0x171a30,.65),cabinet=std(0x151821,{metalness:.35,roughness:.55}),wood=std(0xc39861,{roughness:.34}),trim=std(0x423a61,{roughness:.45,metalness:.2}),silver=std(0xb0b4c4,{metalness:.7,roughness:.36}),white=mat(0xf6f2e9),red=mat(0xe3374b);
 const glow=(color,strength=.9)=>std(color,{emissive:color,emissiveIntensity:strength,roughness:.55});
 const cyan=glow(0x32c9df),purple=glow(0x9f6ef3),orange=glow(0xff983e);
 const carpet=roughTexture('#25283e','dirt');carpet.repeat.set(8,10);box(g,std(0x393a55,{map:carpet,bumpMap:carpet,bumpScale:.01,roughness:.95}),0,.001,0,w-.25,.025,d-.25,false);
 for(const x of [-w/2+.22,w/2-.22]){box(g,midnight,x,2.0,0,.07,3.9,d-.3,false);box(g,cyan,x,2.75,0,.085,.055,d-.6,false);box(g,purple,x,.22,0,.085,.045,d-.6,false)}
 box(g,midnight,0,2,d/2-.14,w-.24,3.8,.08,false);
 for(const x of [-9,-4,2,7]){box(g,midnight,x,3.79,0,1,.15,d-1,false);box(g,x<0?cyan:purple,x,3.69,0,.07,.045,d-1.4,false)}
 const rect=(x,z,w,d)=>r.rects.push({x:cx+x,z:cz+z,w,d});
 sign(g,'STRIKE CITY','BOWLING  •  ARCADE  •  SOCIAL',0,3.0,d/2-.23,8.3,1.25,Math.PI,'#161b32','#e8faff');
 // Lanes are fenced at the foul line; the playable 3D lane is launched here.
 const length=16,start=-4.3,end=start+length,center=(start+end)/2;
 for(const [i,x] of [[0,-8.4],[1,-4.5]]){
  box(g,trim,x,.12,center,3.72,.24,length,false);box(g,wood,x,.165,center,2.96,.06,length,false);
  for(let k=-7;k<=7;k++)box(g,mat(k%2?0xb78a55:0xd3a774),x+k*.195,.197,center,.192,.007,length-.1,false);
  for(const sx of [-1,1]){box(g,midnight,x+sx*1.65,.17,center,.30,.13,length,false);box(g,cyan,x+sx*1.85,.21,center,.035,.03,length,false)}
  box(g,red,x,.205,start+.35,2.95,.009,.035,false);
  for(let k=-2;k<=2;k++){let a=box(g,mat(0x5d412c),x+k*.39,.205,start+3.3,.06,.008,.25,false);a.rotation.y=-k*.02}
  // Proper pin silhouettes as lathed pieces.
  const pinGeo=new THREE.LatheGeometry([[0,0],[.105,.025],[.13,.10],[.117,.23],[.075,.31],[.042,.39],[.052,.46],[.075,.49],[.065,.55],[0,.57]].map(([a,b])=>new THREE.Vector2(a,b)),18);
  for(let row=0;row<4;row++)for(let j=0;j<=row;j++){const p=new THREE.Mesh(pinGeo,white);p.position.set(x+(j-row/2)*.32,.20,end-1.35+row*.33);p.receiveShadow=true;p.castShadow=true;p.userData.noCollider=true;g.add(p);const band=cyl(g,red,p.position.x,.20+.39,p.position.z,.057,.045);band.userData.noCollider=true}
  box(g,cabinet,x,1.53,end+.12,3.52,2.3,.44,false);
  sign(g,'LANE 0'+(i+1),'READY  •  10 PIN',x,2.7,end-.13,2.4,.69,Math.PI,'#0f1730','#9deeff');
  box(g,silver,x,.68,start-.25,3.68,.05,.11,false);for(const k of [-1,1])cyl(g,silver,x+k*1.75,.34,start-.25,.045,.68);
  rect(x,center,3.76,length+.2);
 }
 // Ball return rack, bench and score kiosk, placed away from playable markers.
 box(g,cabinet,-6.45,.42,-7.1,.85,.84,1.5);box(g,silver,-6.45,.86,-7.1,.72,.08,1.42);
 for(let i=0;i<3;i++){const b=ball(g,std([0x1f6ebf,0x9a37ac,0xef7b27][i],{roughness:.25,metalness:.16}),-6.45,.99,-7.58+i*.48,.16,.16,.16);b.userData.noCollider=true}rect(-6.45,-7.1,.9,1.55);
 box(g,trim,-10.15,.32,-8.5,2.6,.64,1.05);box(g,purple,-10.15,.16,-8.5,2.45,.045,1,false);rect(-10.15,-8.5,2.6,1.1);
 mark(g,r.points,s.id+'-bowling','Ten-pin bowling','Play 3D bowling · game ₹180',-4.55,-6.45,'bowling');
 // Detailed cabinets on the opposite wall. Active basketball game nearby.
 for(let i=0;i<4;i++){
  const z=-5.9+i*3.1,x=w/2-1.18,led=[cyan,purple,orange,cyan][i];
  const cab=new THREE.Group();cab.position.set(x,0,z);cab.rotation.y=-Math.PI/2;g.add(cab);
  box(cab,cabinet,0,1.05,0,1.18,2.1,.8);box(cab,led,-.57,1.0,.44,.056,1.98,.05,false);box(cab,led,.57,1.0,.44,.056,1.98,.05,false);
  const screen=sign(cab,['DRIFT','RHYTHM','RALLY','PIXEL'][i],['Racing simulator','Dance challenge','Arcade racer','Prize counter'][i],0,1.49,.425,1.04,.68,0,'#162444','#ccf4ff');screen.userData.noCollider=true;
  box(cab,trim,0,.93,.48,1.18,.15,.38);for(let j=0;j<3;j++)cyl(cab,[red,led,orange][j],-.3+j*.26,1.025,.53,.065,.045);cyl(cab,silver,.37,1.12,.53,.055,.15);
  box(cab,led,0,2.15,.1,1.1,.10,.56,false);
  rect(x,z,1.0,1.28);
 }
 // Basketball cage: realistic backboard, hoops, net and balls. Skill challenge launches at front.
 const bx=3.5,bz=1.0;
 box(g,trim,bx,.40,bz,2.8,.8,4.6);box(g,mat(0x25293b),bx,.82,bz,2.65,.08,4.45,false);
 for(const dx of [-1.32,1.32]){box(g,silver,bx+dx,1.42,bz,.04,1.2,4.5,false);for(let j=0;j<6;j++)box(g,silver,bx+dx,1.43,bz-2+j*.85,.045,1.2,.045,false)}
 box(g,white,bx,2.65,bz+1.94,2.05,1.25,.10);box(g,red,bx,2.55,bz+1.86,.68,.42,.02,false);box(g,white,bx,2.55,bz+1.845,.59,.34,.02,false);
 const hoop=new THREE.Mesh(new THREE.TorusGeometry(.27,.025,8,32),red);hoop.rotation.x=-Math.PI/2;hoop.position.set(bx,2.32,bz+1.50);g.add(hoop);
 for(let k=0;k<12;k++){const a=k*Math.PI/6;const nt=new THREE.Mesh(new THREE.CylinderGeometry(.009,.009,.34,4),white);nt.position.set(bx+Math.cos(a)*.20,2.15,bz+1.5+Math.sin(a)*.20);nt.rotation.z=Math.cos(a)*.17;nt.userData.noCollider=true;g.add(nt)}
 for(let i=0;i<3;i++)ball(g,std(0xd97529,{roughness:.78}),bx-.7+i*.65,1.01,bz-1.78,.13,.13,.13);
 sign(g,'HOOP SHOT','BASKETBALL',bx,3.35,bz+1.92,2.4,.45,Math.PI,'#28294a','#ffdeae');
 rect(bx,bz,2.9,4.65);mark(g,r.points,s.id+'-hoops','Basketball challenge','Arcade free throw · game ₹60',bx,bz-3.3,'hoops');
 // Prize display, cash counter signage and LED ceiling profiles.
 sign(g,'GAME CARD','BOWLING ₹180 · HOOPS ₹60',w/2-2.7,2.5,d/2-.23,4.2,.85,Math.PI,'#1b2436','#e4fbff');
}

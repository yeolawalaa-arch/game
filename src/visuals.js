import * as THREE from 'three';

// A continuous horizon, layered clouds and a physical-looking sun. The sky is a
// single draw call, not thousands of billboard objects or an imported photo.
const vertex = `
 varying vec3 vDir;
 void main(){vDir=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}
`;
const fragment = `
 varying vec3 vDir;
 uniform vec3 uSun;
 uniform float uDay, uWet, uTime, uDusk;
 float hash(vec2 x){return fract(sin(dot(x,vec2(127.1,311.7)))*43758.5453);}
 float noise(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
 float fbm(vec2 p){return .56*noise(p)+.27*noise(p*2.11)+.12*noise(p*4.29)+.05*noise(p*8.57);}
 void main(){
 vec3 d=normalize(vDir);
 float h=max(0.,d.y), day=clamp(uDay,0.,1.);
 vec3 night=mix(vec3(.025,.036,.065),vec3(.075,.105,.135),exp(-h*5.));
 vec3 zenith=mix(vec3(.065,.29,.55),vec3(.30,.35,.39),uWet);
 vec3 horizon=mix(vec3(.67,.79,.84),vec3(.55,.60,.62),uWet);
 vec3 warm=vec3(.94,.52,.26);
 float sunDot=max(0.,dot(d,uSun));float glow=pow(sunDot,9.)*exp(-h*2.);
 horizon=mix(horizon,warm,glow*uDusk*.70);
 vec3 col=mix(night,mix(horizon,zenith,pow(h,.48)),sqrt(day));
 vec2 cloudUV=d.xz/max(.13,h+.19)*1.25+vec2(uTime*.010,uTime*.004);
 float cloud=fbm(cloudUV*1.4)+.12*noise(cloudUV*.52);
 float density=smoothstep(.49-uWet*.13,.74-uWet*.09,cloud)*smoothstep(.018,.13,h);
 vec3 cc=mix(vec3(.76,.78,.78),vec3(.31,.35,.39),uWet);
 cc*=.18+day*.82; cc+=vec3(.20,.11,.045)*glow*uDusk;
 col=mix(col,cc,density*.84);
 col+=vec3(1.,.74,.43)*pow(sunDot,320.)*.7*day*(1.-uWet);
 col+=vec3(2.6,1.8,1.1)*smoothstep(.99978,.99994,sunDot)*day*(1.-uWet);
 col=mix(vec3(.29,.35,.36)*max(.16,day),col,smoothstep(-.13,0.,d.y));
 gl_FragColor=vec4(col,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }
`;
function panorama(night=false){
 const c=document.createElement('canvas');c.width=1024;c.height=512;const ctx=c.getContext('2d'),g=ctx.createLinearGradient(0,0,0,512);
 for(const [p,col] of (night?[[0,'#17283f'],[.49,'#52627b'],[.52,'#24282c'],[1,'#242a30']]:[[0,'#2866a9'],[.26,'#7ba3ca'],[.48,'#dae4dd'],[.56,'#9d9885'],[1,'#3d4143']]))g.addColorStop(p,col);
 ctx.fillStyle=g;ctx.fillRect(0,0,1024,512);
 let seed=4812;const rng=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 // Broad city and sky reflections on paint/glass, with softly lit facade bands.
 for(let x=0;x<1024;){let w=12+rng()*28,h=10+rng()*74,y=263-h;ctx.fillStyle=night?'#293344':['#858c8b','#a4a39a','#89939a','#b8b0a1'][Math.floor(rng()*4)];ctx.fillRect(x,y,w,h);for(let r=y+5;r<260;r+=7){ctx.fillStyle=night?'#cba96b':'#c2ced3';for(let cx=x+3;cx<x+w-4;cx+=6)if(!night||rng()>.75)ctx.fillRect(cx,r,3,3)}x+=w+2+rng()*8}
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.mapping=THREE.EquirectangularReflectionMapping;return t;
}
export function createVisuals(scene,renderer,pmrem,interior){
 const u={uSun:{value:new THREE.Vector3(-.55,.65,.32).normalize()},uDay:{value:1},uWet:{value:0},uTime:{value:0},uDusk:{value:0}};
 const sky=new THREE.Mesh(new THREE.SphereGeometry(160,28,18),new THREE.ShaderMaterial({uniforms:u,vertexShader:vertex,fragmentShader:fragment,side:THREE.BackSide,depthWrite:false,depthTest:true,fog:false}));
 sky.frustumCulled=false;sky.renderOrder=-100;sky.name='Mumbai atmospheric sky';sky.userData.noCollider=true;scene.add(sky);
 const day=panorama(),night=panorama(true);
 const dayEnv=pmrem.fromEquirectangular(day).texture,nightEnv=pmrem.fromEquirectangular(night).texture;day.dispose();night.dispose();
 const fogNight=new THREE.Color(0x233347),fogDay=new THREE.Color(0xa5bbc6),fogRain=new THREE.Color(0x8c9a9e),amb=new THREE.Color(0xd3e6f6),ambNight=new THREE.Color(0x8c9dbd),sunDay=new THREE.Color(0xffefd9),sunDusk=new THREE.Color(0xffbd84);
 return {sky,step({camera,sun,hemi,world,hour,seconds,target,solar,daylight,dusk}){
   const wet=world.weather?.wet||0,indoor=!!world.indoor,night=solar<.05;
   sky.visible=!indoor;sky.position.copy(camera.position);u.uDay.value=daylight;u.uWet.value=wet;u.uTime.value=seconds;u.uDusk.value=dusk;
   const az=(hour-6)/12.8*Math.PI,alt=Math.max(.045,solar);
   u.uSun.value.set(-Math.cos(az),alt*1.35,Math.sin(az*.75)*.65+.2).normalize();if(world.sea){const s=world.sea.material.uniforms;s.time.value=seconds;s.day.value=daylight;s.wet.value=wet;s.sunDir.value.copy(u.uSun.value)}
   scene.environment=indoor?interior:night?nightEnv:dayEnv;
   scene.environmentIntensity=indoor?.67:.25+daylight*.54;
   hemi.color.copy(ambNight).lerp(amb,Math.min(1,daylight*1.5));hemi.intensity=indoor?1.6:.28+daylight*.80;
   sun.color.copy(sunDay).lerp(sunDusk,dusk*.72);
   sun.intensity=indoor?.65:.08+daylight*3.05;
   sun.target.position.set(target.x,0,target.z);sun.position.copy(u.uSun.value).multiplyScalar(65).add(sun.target.position);sun.target.updateMatrixWorld();
   scene.background.copy(fogNight).lerp(fogDay,Math.sqrt(daylight)).lerp(fogRain,wet*.55);scene.fog.color.copy(scene.background);scene.fog.density=indoor?.001:.0047+wet*.0068;
 }};
}

// Seeded asphalt aggregate, faint wheel-polish and fine cracks. Keep each material
// texture local and tiled; no huge downloads or scene-sized decals.
let asphalt;
export function asphaltTexture(){
 if(asphalt)return asphalt;
 let seed=1532;const r=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const n=512,c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d'),im=x.createImageData(n,n);
 for(let j=0;j<n;j++)for(let i=0;i<n;i++){const k=(j*n+i)*4,lanes=1.9*Math.sin(i/n*Math.PI*4),v=69+lanes+(r()-.5)*30+(r()<.06?r()*33:0);im.data[k]=v;im.data[k+1]=v+1;im.data[k+2]=v+1;im.data[k+3]=255}
 x.putImageData(im,0,0);
 for(let i=0;i<48;i++){const a=r()*n,b=r()*n,rad=10+r()*38,g=x.createRadialGradient(a,b,0,a,b,rad);g.addColorStop(0,i%2?'rgba(14,15,15,.16)':'rgba(139,130,113,.13)');g.addColorStop(1,'rgba(50,50,50,0)');x.fillStyle=g;x.fillRect(a-rad,b-rad,rad*2,rad*2)}
 for(let i=0;i<8;i++){let a=r()*n,b=r()*n;x.beginPath();x.moveTo(a,b);for(let j=0;j<7;j++){a+=(r()-.5)*18;b+=r()*12;x.lineTo(a,b)}x.strokeStyle='rgba(13,14,15,.34)';x.lineWidth=.6+r();x.stroke()}
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;asphalt=t;return t;
}

// Mumbai's humid climate leaves streaks along concrete and plaster instead of
// uniform, newly painted walls. The shader uses world coordinates, so repeat
// floors do not all have identical marks. The existing glTF normal maps remain.
const weathered=new WeakSet();
function weatherWall(m){
 if(!m||weathered.has(m)||!m.isMeshStandardMaterial||!/weathered|stucco|basalt/i.test(m.name))return;
 weathered.add(m);
 m.onBeforeCompile=s=>{
   s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vCityPos;')
    .replace('#include <project_vertex>',`#include <project_vertex>
     vec4 cp=vec4(transformed,1.);
     #ifdef USE_INSTANCING
     cp=instanceMatrix*cp;
     #endif
     vCityPos=(modelMatrix*cp).xyz;`);
   s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
     varying vec3 vCityPos;
     float wh(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
     float wn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(wh(i),wh(i+vec2(1.,0.)),f.x),mix(wh(i+vec2(0.,1.)),wh(i+1.),f.x),f.y);}`)
    .replace('#include <color_fragment>',`#include <color_fragment>
     vec3 cp=vCityPos;vec2 xz=cp.xz;
     float streak=wn(xz*3.1+cp.y*.015)*wn(vec2(cp.x+cp.z,cp.y)*vec2(1.0,.24));
     float grime=smoothstep(.35,.7,streak)*.22+(1.-smoothstep(0.,.6,cp.y))*.10;
     diffuseColor.rgb*=mix(vec3(1.),vec3(.64,.59,.47),grime);
     diffuseColor.rgb*=.92+.13*wn(xz*1.8+cp.y*.28);`);
 };
 m.customProgramCacheKey=()=>'mumbai-facade-weather-v1';m.needsUpdate=true;
}
// Road paint follows Mumbai's left-hand traffic lanes. All markings are
// non-colliding flat geometry and will be folded into the existing static batches.
function streetSurfaceDetails(city){
 const paint=new THREE.MeshStandardMaterial({color:0xd9d8cd,roughness:.92}),line=new THREE.BoxGeometry(1,.004,1);
 function marking(x,z,w,d,rot=0,geo=line){
  const o=new THREE.Mesh(geo,paint);o.position.set(x,.054,z);o.scale.set(w,1,d);o.rotation.y=rot;o.receiveShadow=true;o.userData.noCollider=true;city.add(o);return o;
 }
 // Road edge markings, clear of zebra crossings and multi-road junctions.
 for(const z of [-6.83,6.83])for(const [a,b] of [[-88,-12],[12,88],[107,177],[193,198]])marking((a+b)/2,z,b-a,.10);
 for(const x of [-6.83,6.83])for(const [a,b] of [[-65,-12],[12,65]])marking(x,(a+b)/2,.10,b-a);
 for(const x of [-101.65,-90.35,90.35,101.65])for(const [a,b] of [[-65,-11],[11,65]])marking(x,(a+b)/2,.10,b-a);
 // Stop bars before the existing crossing, not across any pedestrian path.
 for(const sign of [-1,1]){marking(sign*12,sign*3.25,.28,5.7);marking(-sign*3.25,sign*12,5.7,.28)}
 const shape=new THREE.Shape();shape.moveTo(-.16,-1.12);shape.lineTo(.16,-1.12);shape.lineTo(.16,.26);shape.lineTo(.49,.26);shape.lineTo(0,1.03);shape.lineTo(-.49,.26);shape.lineTo(-.16,.26);shape.closePath();
 const arrow=new THREE.ShapeGeometry(shape);arrow.rotateX(-Math.PI/2);
 for(const x of [-68,-39,-18,18,39,70,127,157]){marking(x,-3.25,1,1,-Math.PI/2,arrow);marking(x,3.25,1,1,Math.PI/2,arrow)}
 for(const z of [-50,-25,25,50]){marking(3.25,z,1,1,Math.PI,arrow);marking(-3.25,z,1,1,0,arrow)}
}
const architecturalGlass=new WeakSet();
function polishWindow(m){
 if(!m||architecturalGlass.has(m)||!m.isMeshStandardMaterial||!/smoked glass/i.test(m.name))return;
 architecturalGlass.add(m);m.color.setHex(0x466371);m.metalness=.42;m.roughness=.18;m.envMapIntensity=1.25;m.needsUpdate=true;
}
export function detailBuildings(city){
 const wall=new THREE.MeshStandardMaterial({color:0xc2bcb0,roughness:.83});
 const steel=new THREE.MeshStandardMaterial({color:0x494d48,roughness:.62,metalness:.35});
 const grille=new THREE.MeshStandardMaterial({color:0x323c40,roughness:.55,metalness:.35});
 const fanGeo=new THREE.CylinderGeometry(.19,.19,.025,16);
 const cube=new THREE.BoxGeometry(1,1,1),pipeGeo=new THREE.CylinderGeometry(.04,.04,1,8);
 const add=(geo,m,x,y,z,sx=1,sy=1,sz=1)=>{
   let o=new THREE.Mesh(geo,m);o.position.set(x,y,z);o.scale.set(sx,sy,sz);o.receiveShadow=true;o.castShadow=false;o.userData.noCollider=true;city.add(o);return o;
 };
 const buildings=city.children.filter(o=>o.userData.building);let seq=0;
 for(const b of buildings){
   b.traverse(o=>{if(o.isMesh)for(const m of (Array.isArray(o.material)?o.material:[o.material])){weatherWall(m);polishWindow(m)}});
   const bb=new THREE.Box3().setFromObject(b),mid=new THREE.Vector3();bb.getCenter(mid);
   const face=mid.z<0?bb.max.z+.12:bb.min.z-.12,dir=mid.z<0?1:-1,h=bb.max.y,bw=bb.max.x-bb.min.x;
   if(bw<8||h<7)continue;
   const xPipe=bb.min.x+.22;add(pipeGeo,steel,xPipe,(h+3.4)/2,face+dir*.06,1,h-3.4,1);
   for(let y=5.4;y<h-1.8;y+=3.25){
     const x=mid.x+(seq%3-1)*bw*.23+1.15;
     add(cube,wall,x,y,face+dir*.17,.68,.49,.37);
     const fan=add(fanGeo,grille,x,y,face+dir*.37);fan.rotation.x=Math.PI/2;
     add(cube,steel,x-.33,y-.28,face+dir*.12,.045,.12,.44);
     add(cube,steel,x+.33,y-.28,face+dir*.12,.045,.12,.44);
   }
   seq++;
 }
 streetSurfaceDetails(city);
}

// Animated Arabian Sea: continuous analytic swell, short wind ripples, position-dependent foam
// at the promenade, physically inspired Fresnel + sun highlights. One mesh and one shader.
export function makeSea(){
 const u={time:{value:0},day:{value:1},wet:{value:0},sunDir:{value:new THREE.Vector3(.4,.8,.2)}};
 const geo=new THREE.PlaneGeometry(530,510,72,72);geo.rotateX(-Math.PI/2);
 const m=new THREE.ShaderMaterial({uniforms:u,side:THREE.DoubleSide,vertexShader:`
 varying vec3 wp;uniform float time;
 void main(){vec4 q=modelMatrix*vec4(position,1.);float edge=smoothstep(1.,6.,abs(q.x+104.));
 q.y+=edge*(.20*sin(q.x*.26+q.z*.12-time*.85)+.10*sin(q.z*.48-q.x*.38+time*1.35)+.045*sin(q.x*.92+q.z*.53-time*1.7));
 wp=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}`,fragmentShader:`
 varying vec3 wp;uniform float time,day,wet;uniform vec3 sunDir;
 void main(){vec2 p=wp.xz;vec3 n=normalize(vec3(-.11*cos(p.x*.26+p.y*.12-time*.85)-.15*cos(p.x*1.4+p.y*.9-time*2.3),1.,-.13*cos(p.y*.48-p.x*.38+time*1.35)-.10*cos(p.y*1.9-time*1.9)));
 vec3 v=normalize(cameraPosition-wp),l=normalize(sunDir),ref=reflect(-v,n);float fresnel=pow(1.-max(0.,dot(n,v)),4.8);float spec=pow(max(0.,dot(normalize(v+l),n)),66.);
 vec3 deep=mix(vec3(.025,.15,.20),vec3(.12,.28,.29),wet);vec3 sh=vec3(.12,.33,.42);float shad=.88+.12*sin(p.x*.23+p.y*.47-time*.8);
 vec3 water=mix(deep*shad,sh,fresnel*.84);float shore=abs(p.x+104.);float crest=sin(p.x*1.55+p.y*.13-time*1.45)+.34*sin(p.y*.71+time*.6);float foam=(1.-smoothstep(0.,5.,shore))*smoothstep(.69,1.2,crest);
 water=mix(water,vec3(.69,.77,.76),foam*.76);water+=vec3(1.,.85,.64)*spec*day*.85;water*=.14+day*.86;
 float d=length(cameraPosition-wp);water=mix(water,mix(vec3(.03,.058,.09),vec3(.53,.66,.73),day),smoothstep(90.,310.,d)*.70);
 gl_FragColor=vec4(water,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`});
 const o=new THREE.Mesh(geo,m);o.position.set(-369,-.24,0);o.userData.noCollider=true;o.userData.dynamic=true;o.name='Arabian Sea';o.frustumCulled=false;return o
}

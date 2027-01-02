import * as THREE from 'three';
import {photoStreetLighting} from './photographic-lighting.js';

// A continuous horizon, layered clouds and a physical-looking sun. The sky is a
// single draw call, not thousands of billboard objects or an imported photo.
const vertex = `
 varying vec3 vDir;
 void main(){vDir=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}
`;
const fragment = `
 varying vec3 vDir;
 uniform vec3 uSun;
 uniform float uDay, uWet, uTime, uDusk, uQuality;
 float hash(vec2 x){return fract(sin(dot(x,vec2(127.1,311.7)))*43758.5453);}
 float noise(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
 float fbm(vec2 p){float f=.56*noise(p)+.27*noise(p*2.11)+.12*noise(p*4.29);if(uQuality<1.5)f+=.05*noise(p*8.57);else f+=.025;return f;}
 void main(){
 vec3 d=normalize(vDir);
 float h=max(0.,d.y), day=clamp(uDay,0.,1.), moisture=clamp(uWet,0.,1.);
 // Humid Mumbai atmosphere: low sun scatter near the horizon, richer blue above
 // and a soft veil on rainy days rather than flat, oversaturated blue.
 vec3 night=mix(vec3(.009,.017,.036),vec3(.042,.065,.090),exp(-h*5.4));
 vec3 zenith=mix(vec3(.040,.155,.34),vec3(.20,.245,.285),moisture);
 vec3 horizon=mix(vec3(.58,.69,.75),vec3(.40,.46,.49),moisture);
 float sunDot=max(0.,dot(d,uSun)),glow=pow(sunDot,7.)*exp(-h*2.4);
 float twilight=uDusk*glow*(1.-moisture*.65);
 horizon=mix(horizon,vec3(.88,.38,.17),twilight*.82);
 vec3 col=mix(night,mix(horizon,zenith,pow(h,.43)),smoothstep(.02,.92,day));
 col+=vec3(.18,.068,.026)*twilight;
 vec2 cloudUV=d.xz/max(.12,h+.19)*1.25+vec2(uTime*.010,uTime*.004);
 float cloud=fbm(cloudUV*1.4)+.12*noise(cloudUV*.52);
 float density=smoothstep(.49-moisture*.13,.74-moisture*.09,cloud)*smoothstep(.012,.14,h);
 // Dense cloud cores are grey-blue, thin edges catch warm sunlight.
 float edge=1.-smoothstep(.54-moisture*.10,.75-moisture*.07,cloud);
 vec3 core=mix(vec3(.38,.46,.53),vec3(.16,.19,.22),moisture);
 vec3 rim=mix(vec3(.89,.91,.90),vec3(.36,.41,.46),moisture);
 vec3 cc=mix(core,rim,edge);
 cc*=.10+day*.90;cc+=vec3(.22,.095,.032)*twilight*edge;
 col=mix(col,cc,density*.87);
 float disc=smoothstep(.99976,.99994,sunDot)*day*(1.-moisture)*(1.-density*.68);
 col+=vec3(1.,.70,.40)*pow(sunDot,210.)*.46*day*(1.-moisture*.86);
 col+=vec3(2.5,1.8,1.16)*disc;
 col=mix(vec3(.18,.225,.255)*max(.14,day),col,smoothstep(-.13,0.,d.y));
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
// Shared, continuously changing uniforms. Building and road shader variants use
// these references without recompiling materials or adding city-wide light sources.
const cityNight={value:0},cityWet={value:0};
let previousSkylineGlow=-1;
export function createVisuals(scene,renderer,pmrem,interior){
 const u={uSun:{value:new THREE.Vector3(-.55,.65,.32).normalize()},uDay:{value:1},uWet:{value:0},uTime:{value:0},uDusk:{value:0},uQuality:{value:0}};
 const sky=new THREE.Mesh(new THREE.SphereGeometry(160,28,18),new THREE.ShaderMaterial({uniforms:u,vertexShader:vertex,fragmentShader:fragment,side:THREE.BackSide,depthWrite:false,depthTest:true,fog:false}));
 sky.frustumCulled=false;sky.renderOrder=-100;sky.name='Mumbai atmospheric sky';sky.userData.noCollider=true;scene.add(sky);
 const day=panorama(),night=panorama(true);
 let dayTarget=pmrem.fromEquirectangular(day),dayEnv=dayTarget.texture,photoReady=false;const nightEnv=pmrem.fromEquirectangular(night).texture;day.dispose();night.dispose();
 photoStreetLighting(renderer,'assets/visual-v29/wide_street_02_1k.hdr').then(target=>{if(!target)return;const old=dayTarget;dayTarget=target;if(scene.environment===dayEnv)scene.environment=target.texture;dayEnv=target.texture;photoReady=true;old.dispose();});
 const fogNight=new THREE.Color(0x253448),fogDay=new THREE.Color(0xb2c4cc),fogRain=new THREE.Color(0x89989e),fogDusk=new THREE.Color(0xb8a79b);
 const amb=new THREE.Color(0xd5e4ee),ambNight=new THREE.Color(0xa0b4d5),sunDay=new THREE.Color(0xfff5e7),sunDusk=new THREE.Color(0xffa66e),groundDay=new THREE.Color(0xa3947e),groundNight=new THREE.Color(0x565f70),direction=new THREE.Vector3();
 return {sky,photographicReady:()=>photoReady,step({camera,sun,hemi,world,hour,seconds,target,solar,daylight,dusk,qualityTier=0}){
   const wet=world.weather?.wet||0,indoor=!!world.indoor,night=solar<.05;
   const darkness=1-THREE.MathUtils.smoothstep(solar,.015,.28),twilight=THREE.MathUtils.clamp(1-Math.abs(solar)*3.1,0,1);
   cityNight.value=darkness;cityWet.value=wet;
   const skyGlow=.03+darkness*.85;
   if(Math.abs(previousSkylineGlow-skyGlow)>.012){for(const m of world.city.userData.skylineMaterials||[])m.emissiveIntensity=skyGlow;previousSkylineGlow=skyGlow;}
   sky.visible=!indoor;sky.position.copy(camera.position);u.uDay.value=daylight;u.uWet.value=wet;u.uTime.value=seconds;u.uDusk.value=dusk;u.uQuality.value=qualityTier;
   const az=(hour-5.7)/12.8*Math.PI,alt=Math.max(-.22,solar*1.32);
   u.uSun.value.set(-Math.cos(az),alt,Math.sin(az*.75)*.65+.2).normalize();
   if(world.sea){const s=world.sea.material.uniforms;s.time.value=seconds;s.day.value=daylight;s.wet.value=wet;s.sunDir.value.copy(u.uSun.value)}
   scene.environment=indoor?interior:night?nightEnv:dayEnv;
   // ACES preserves bright highlights. Keep low-contrast shadows readable after dark
   // without turning the daytime city into a washed-out flat image.
   scene.environmentIntensity=indoor?.66:photoReady&&!night?.16+daylight*.36+wet*.08:.19+daylight*.55+wet*.08;
   hemi.color.copy(ambNight).lerp(amb,Math.min(1,daylight*1.55));hemi.groundColor.copy(groundNight).lerp(groundDay,Math.min(1,daylight*1.45));hemi.intensity=indoor?1.58:.40+daylight*.62+wet*.11;
   sun.color.copy(sunDay).lerp(sunDusk,twilight*(1.-darkness)*.82);
   sun.intensity=indoor?.68:.065+daylight*2.73*(1.-wet*.20);
   direction.copy(u.uSun.value);direction.y=Math.max(.075,direction.y);direction.normalize();
   sun.target.position.set(target.x,0,target.z);sun.position.copy(direction).multiplyScalar(65).add(sun.target.position);sun.target.updateMatrixWorld();
   scene.background.copy(fogNight).lerp(fogDay,Math.sqrt(daylight)).lerp(fogDusk,twilight*(1.-darkness)*.36).lerp(fogRain,wet*.48);scene.fog.color.copy(scene.background);scene.fog.density=indoor?.001:.0039+wet*.0071+darkness*.0008;

 }};
}

// Seeded asphalt aggregate, faint wheel-polish and fine cracks. Keep each material
// texture local and tiled; no huge downloads or scene-sized decals.
let asphalt;
export function asphaltTexture(){
 if(asphalt)return asphalt;
 let seed=1532;const r=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const n=512,c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d'),im=x.createImageData(n,n);
 for(let j=0;j<n;j++)for(let i=0;i<n;i++){const k=(j*n+i)*4,lanes=2.0*Math.sin(i/n*Math.PI*4),coarse=3.2*Math.sin(i*.049+j*.031)+2.4*Math.cos(i*.022-j*.043),grain=(r()-.5)*30,pebble=r()<.075?r()*38:0,v=74+lanes+coarse+grain+pebble;im.data[k]=v;im.data[k+1]=v+.4;im.data[k+2]=v-.6;im.data[k+3]=255}
 x.putImageData(im,0,0);
 for(let i=0;i<48;i++){const a=r()*n,b=r()*n,rad=10+r()*38,g=x.createRadialGradient(a,b,0,a,b,rad);g.addColorStop(0,i%2?'rgba(14,15,15,.16)':'rgba(139,130,113,.13)');g.addColorStop(1,'rgba(50,50,50,0)');x.fillStyle=g;x.fillRect(a-rad,b-rad,rad*2,rad*2)}
 // Slightly darker old tyre-polished paths and repaired seams in the aggregate.
 for(let k=0;k<7;k++){const py=r()*n,px=r()*n,len=18+r()*55;x.fillStyle='rgba(32,34,35,.11)';x.fillRect(px,py,len,1+r()*2);}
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
     float damp=wn(vec2(cp.x+cp.z,cp.y*.18)*.68);
     float grime=smoothstep(.28,.65,streak)*.31+(1.-smoothstep(.12,1.6,cp.y))*.17;
     diffuseColor.rgb*=mix(vec3(1.),vec3(.60,.57,.50),grime);
     diffuseColor.rgb*=.91+.16*wn(xz*1.8+cp.y*.28)-.035*damp;`);
 };
 m.customProgramCacheKey=()=>'mumbai-facade-weather-v2';m.needsUpdate=true;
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
 // Recessed storm drain covers sit flush at the pavement edge, with
 // individually spaced dark slots (visual, not collision geometry).
 const grateMat=new THREE.MeshStandardMaterial({color:0x303538,metalness:.62,roughness:.61}),slotMat=new THREE.MeshStandardMaterial({color:0x171a1b,roughness:.93});
 const grate=(x,z,rot=0)=>{const base=new THREE.Mesh(line,grateMat);base.position.set(x,.052,z);base.scale.set(.67,1,.34);base.rotation.y=rot;base.userData.noCollider=true;base.receiveShadow=true;city.add(base);
 for(let j=-2;j<=2;j++){const o=new THREE.Mesh(line,slotMat);const d=j*.10;o.position.set(x+Math.cos(rot)*d,.055,z-Math.sin(rot)*d);o.scale.set(.045,1,.25);o.rotation.y=rot;o.userData.noCollider=true;city.add(o)}};
 for(const x of [-70,-46,-22,22,46,70,128,151,171])for(const z of [-6.72,6.72])grate(x,z);
 for(const z of [-48,-24,24,48])for(const x of [-6.72,6.72])grate(x,z,Math.PI/2);

}
const architecturalGlass=new WeakSet(),urbanRoads=new WeakSet();
function materialWorldVarying(shader,name){
 shader.vertexShader=shader.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 '+name+';')
  .replace('#include <project_vertex>',`#include <project_vertex>
    vec4 localCity=vec4(transformed,1.);
    #ifdef USE_INSTANCING
    localCity=instanceMatrix*localCity;
    #endif
    ${name}=(modelMatrix*localCity).xyz;`);
}
function polishWindow(m){
 if(!m||architecturalGlass.has(m)||!m.isMeshStandardMaterial||!/smoked glass/i.test(m.name))return;
 architecturalGlass.add(m);m.color.setHex(0x566e78);m.metalness=.33;m.roughness=.23;m.envMapIntensity=1.20;
 // Individual panes have subtly different shades and some are warmly occupied
 // after dark. Variation is fixed by world position, not frame randomisation.
 m.onBeforeCompile=shader=>{
   shader.uniforms.uMumbaiNight=cityNight;shader.uniforms.uMumbaiWet=cityWet;
   materialWorldVarying(shader,'vMumbaiWindow');
   shader.fragmentShader=shader.fragmentShader.replace('#include <common>',`#include <common>
     varying vec3 vMumbaiWindow;
     uniform float uMumbaiNight,uMumbaiWet;
     float mwid(vec3 p){vec3 cell=floor(p/vec3(2.65,3.15,2.65));return fract(sin(dot(cell,vec3(12.9898,78.233,31.42)))*43758.5453);}`)
   .replace('#include <color_fragment>',`#include <color_fragment>
     float pane=mwid(vMumbaiWindow);
     diffuseColor.rgb*=.75+.32*pane;
     diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.83,.93,1.04),uMumbaiWet*.4);`)
   .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
     totalEmissiveRadiance+=vec3(.35,.19,.075)*smoothstep(.61,.74,pane)*uMumbaiNight;`);
 };
 m.customProgramCacheKey=()=>'mumbai-architectural-windows-v1';m.needsUpdate=true;
}
function finishRoad(m){
 if(!m||urbanRoads.has(m)||!m.isMeshStandardMaterial||!m.map)return;
 urbanRoads.add(m);
 m.onBeforeCompile=shader=>{
   shader.uniforms.uMumbaiNight=cityNight;shader.uniforms.uMumbaiWet=cityWet;
   materialWorldVarying(shader,'vMumbaiRoad');
   shader.fragmentShader=shader.fragmentShader.replace('#include <common>',`#include <common>
     varying vec3 vMumbaiRoad;
     uniform float uMumbaiNight,uMumbaiWet;
     float pool(float along,float across,float interval,float offset){
      float dx=mod(along+offset+interval*.5,interval)-interval*.5;
      return 1.-smoothstep(.9,5.9,length(vec2(dx,abs(across)-5.8)));}
    `)
    .replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
      // Damp roads develop broad glossy patches; avoid mirror-like dry asphalt.
      float wetPatch=.5+.5*sin(vMumbaiRoad.x*.57+vMumbaiRoad.z*.43)*cos(vMumbaiRoad.z*.61-vMumbaiRoad.x*.37);
      roughnessFactor=clamp(roughnessFactor-uMumbaiWet*.14*wetPatch,.21,.96);`)
    .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
      // Warm nearby streetlight pools on the road, with stronger glints when wet;
      // one cheap fragment calculation, not hundreds of shadow-casting point lights.
      vec2 rp=vMumbaiRoad.xz;
      float hp=pool(rp.x,rp.y,rp.x>104.?14.:13.,rp.x>104.?-112.:75.);
      float vp=pool(rp.y,rp.x,13.,51.);
      float lamps=max(hp*(1.-smoothstep(7.0,10.,abs(rp.y))),vp*(1.-smoothstep(7.0,10.,abs(rp.x))));
      totalEmissiveRadiance+=vec3(.135,.072,.030)*lamps*uMumbaiNight*(.73+uMumbaiWet*.27);`);
 };
 m.customProgramCacheKey=()=>'mumbai-asphalt-night-wet-v1';m.needsUpdate=true;
}
export function detailBuildings(city){
 // Apply only to existing flat asphalt meshes. The shared road material stays
 // compatible with the wet-weather roughness update and traffic collision logic.
 for(const o of city.children)if(o.isMesh&&o.scale.x>=14&&o.scale.y<=.055&&o.position.y<.04&&o.material?.map)finishRoad(o.material);
 const wall=new THREE.MeshStandardMaterial({color:0xc2bcb0,roughness:.83});
 const steel=new THREE.MeshStandardMaterial({color:0x494d48,roughness:.62,metalness:.35});
 const grille=new THREE.MeshStandardMaterial({color:0x323c40,roughness:.55,metalness:.35});
 const fanGeo=new THREE.CylinderGeometry(.19,.19,.025,16);
 const cube=new THREE.BoxGeometry(1,1,1),pipeGeo=new THREE.CylinderGeometry(.04,.04,1,8);
 const add=(geo,m,x,y,z,sx=1,sy=1,sz=1)=>{
   let o=new THREE.Mesh(geo,m);o.position.set(x,y,z);o.scale.set(sx,sy,sz);o.receiveShadow=true;o.castShadow=false;o.userData.noCollider=true;city.add(o);return o;
 };
 const buildings=city.children.filter(o=>o.userData.building);let seq=0;
 const terracotta=new THREE.MeshStandardMaterial({color:0x935b40,roughness:.93}),potGrey=new THREE.MeshStandardMaterial({color:0x58635a,roughness:.83}),greens=[0x435f36,0x627e45,0x778b4b].map(color=>new THREE.MeshStandardMaterial({color,roughness:.96}));
 const textiles=[0xd2c4ad,0x6d829d,0xb47861,0x657a64,0xb0a7a0].map(color=>new THREE.MeshStandardMaterial({color,roughness:.94,side:THREE.DoubleSide}));
 const planterGeo=new THREE.CylinderGeometry(.13,.095,.20,8),leafGeo=new THREE.IcosahedronGeometry(1,0),clothGeo=new THREE.PlaneGeometry(1,1,3,2);
 // Subtle ripples in the draped fabric, not perfectly rigid rectangles.
 {const p=clothGeo.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,Math.sin(p.getX(i)*15)*.023*Math.max(.2,.5-p.getY(i)));clothGeo.computeVertexNormals()}
 function decorateBalconies(b,index){
   const t=b.userData.facadeSpec;if(!t||t.style===1)return;
   // ApartmentFloor's balcony centers are -6,-2,2,6 and the front lip
   // is at local z=11.02; first floor uses OfficeFloor and has no balcony.
   for(let floor=1;floor<t.levels;floor++){
     const sy=t.height/3.2,sz=t.d/20,sx=t.w/16,fy=floor*t.height,dir=t.front;
     const frontZ=t.z+dir*(10.55*sz);
     const cell=(index*7+floor*3)%4,x=t.x+(-6+cell*4)*sx;
     if((index+floor)%3!==0){const px=x-.83*sx,py=fy+.62*sy+.11;
       add(planterGeo,index%2?terracotta:potGrey,px,py,frontZ,1.12,1,1.12);
       for(let k=0;k<3;k++)add(leafGeo,greens[(floor+k)%3],px+(k-1)*.12,py+.22+(k%2)*.09,frontZ+(k%2)*.08,.13,.18,.12);
     }
     if(t.style===0&&(index+floor)%4===1){
       const drape=add(clothGeo,textiles[(index+floor)%textiles.length],x+.35*sx,fy+1.20*sy,t.z+dir*(11.11*sz),.73*sx,.63*sy,1);
       drape.rotation.y=dir<0?Math.PI:0;
     }
   }
 }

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
   decorateBalconies(b,seq);seq++;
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
 void main(){vec4 q=modelMatrix*vec4(position,1.);float beach=smoothstep(-68.,-65.,q.z)*(1.-smoothstep(-30.,-27.,q.z));float shoreX=mix(-104.,-136.,beach);float edge=smoothstep(1.,6.,abs(q.x-shoreX));
 float a=q.x*.22+q.z*.12-time*.78,b=q.z*.43-q.x*.27+time*1.12,c=q.x*.69+q.z*.53-time*1.53;
 q.y+=edge*(.19*sin(a)+.09*sin(b)+.042*sin(c));
 wp=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}`,fragmentShader:`
 varying vec3 wp;uniform float time,day,wet;uniform vec3 sunDir;
 void main(){
 vec2 p=wp.xz;
 float a=p.x*.22+p.y*.12-time*.78,b=p.y*.43-p.x*.27+time*1.12,c=p.x*.69+p.y*.53-time*1.53;
 float ripple1=cos(p.x*1.9+p.y*.68-time*2.15),ripple2=cos(p.y*1.44-p.x*.82+time*1.83);
 float dx=.19*.22*cos(a)-.09*.27*cos(b)+.042*.69*cos(c)+(.043+wet*.035)*ripple1;
 float dz=.19*.12*cos(a)+.09*.43*cos(b)+.042*.53*cos(c)+(.037+wet*.03)*ripple2;
 vec3 n=normalize(vec3(-dx,1.,-dz)),v=normalize(cameraPosition-wp),l=normalize(sunDir),ref=reflect(-v,n);
 float fresnel=.025+.975*pow(1.-max(0.,dot(n,v)),5.);
 float spec=pow(max(0.,dot(normalize(v+l),n)),mix(110.,50.,wet));
 vec3 deep=mix(vec3(.022,.125,.17),vec3(.085,.19,.205),wet);
 float horizon=smoothstep(0.,.72,max(0.,ref.y));
 vec3 reflected=mix(vec3(.47,.57,.62),vec3(.075,.28,.50),horizon);
 reflected=mix(reflected,vec3(.29,.36,.38),wet*.73);
 float sparkle=pow(max(0.,dot(ref,l)),32.)*(1.-wet*.68);
 vec3 water=mix(deep*(.87+.13*sin(a+b)),reflected,fresnel*.88);
 float beach=smoothstep(-68.,-65.,p.y)*(1.-smoothstep(-30.,-27.,p.y));float shore=abs(p.x-mix(-104.,-136.,beach)),crest=sin(shore*1.70-time*1.38+.26*sin(p.y*.37))+sin(p.y*.76+time*.37)*.25;
 float foam=(1.-smoothstep(.25,5.5,shore))*smoothstep(.58,1.14,crest);
 float bubbles=smoothstep(.34,.88,.5+.5*sin(p.x*14.0+p.y*8.1)*sin(p.y*13.2-p.x*6.1));
 water=mix(water,vec3(.74,.82,.80),foam*(.48+.30*bubbles));
 water+=vec3(1.,.79,.47)*(spec*.81+sparkle*.11)*day;
 water*=.14+day*.86;
 float d=length(cameraPosition-wp);water=mix(water,mix(vec3(.025,.046,.071),vec3(.49,.62,.69),day),smoothstep(95.,325.,d)*.66);
 gl_FragColor=vec4(water,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`});
 const o=new THREE.Mesh(geo,m);o.position.set(-369,-.24,0);o.userData.noCollider=true;o.userData.dynamic=true;o.name='Arabian Sea';o.frustumCulled=false;return o
}

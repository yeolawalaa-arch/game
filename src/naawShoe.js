import * as THREE from 'three';
import {NAAW_PROFILES} from './naawProfiles.js';
// Real-looking 3D NAAW sneakers.
// The side silhouette of each shoe is traced from its official wearnaaw.com product photo, lofted into a
// rounded 3D shoe (toe box, heel, tapered collar), and the same photo is projected onto both sides, so the
// colours, panels, stitching and sole match the real product from every side view.
export const NAAW_SLUGS=Object.keys(NAAW_PROFILES);
const geoCache=new Map(),matCache=new Map(),loader=new THREE.TextureLoader();
function photoMaterial(slug){
 if(!matCache.has(slug)){const t=loader.load('assets/naaw/tex/'+slug+'.jpg');t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;
  matCache.set(slug,new THREE.MeshStandardMaterial({map:t,roughness:.68,metalness:0}))}
 return matCache.get(slug)
}
function shoeGeometry(slug){
 if(geoCache.has(slug))return geoCache.get(slug);
 const p=NAAW_PROFILES[slug],N=p.t.length-1,R=26,L=1,H=1/p.a,W=.36*L;// unit length shoe; height from the photo's aspect
 const pos=[],uv=[],idx=[];
 for(let i=0;i<=N;i++){
  const u=i/N,top=p.t[i],bot=p.b[i],h=Math.max(.004,(top-bot)/2)*H,c=((top+bot)/2-p.b.reduce((a,b)=>Math.min(a,b),1))*H;
  // width: rounded toe and heel, widest at the ball of the foot
  const ends=Math.pow(Math.max(0,Math.sin(Math.PI*Math.min(1,Math.max(0,(u-.005)/.99)))),.42),ball=1+.08*Math.cos((u-.28)*Math.PI*1.6);
  const w=W*.5*ends*ball;
  for(let j=0;j<=R;j++){
   const a=j/R*Math.PI*2,ca=Math.cos(a),sa=Math.sin(a);
   const y=c+h*Math.sign(sa)*Math.pow(Math.abs(sa),.55);const t=(y-(c-h))/(2*h||1);
   const x=w*(1-.42*Math.max(0,t-.35))*Math.sign(ca)*Math.pow(Math.abs(ca),.45);
   pos.push(x,y,(.5-u)*L);uv.push(u,(y/H-0)+p.b.reduce((a,b)=>Math.min(a,b),1));
  }
 }
 for(let i=0;i<N;i++)for(let j=0;j<R;j++){const a=i*(R+1)+j,b=a+R+1;idx.push(a,b,a+1,b,b+1,a+1)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();
 geoCache.set(slug,g);return g
}
// A single shoe, toe pointing +z, sole resting on y=0, centred on x.
export function naawShoe(slug,length=.3){const m=new THREE.Mesh(shoeGeometry(slug),photoMaterial(slug));m.scale.setScalar(length);m.castShadow=true;m.receiveShadow=true;m.userData.naaw=slug;return m}
// A displayed pair (left shoe slightly ahead), as on a shelf or plinth.
export function naawPair(slug,length=.34){const g=new THREE.Group();const a=naawShoe(slug,length),b=naawShoe(slug,length);a.position.set(-length*.2,0,length*.06);b.position.set(length*.2,0,-length*.06);b.scale.x*=-1;g.add(a,b);g.userData.naaw=slug;return g}
// Put NAAW shoes on a person: replaces the plain shoe meshes on both feet.
export function wearNaaw(h,slug){
 if(!h?.legs)return;
 for(const [k,leg] of h.legs.entries()){const knee=leg.knee;if(!knee)continue;
  if(knee.userData.naawShoe){knee.userData.naawShoe.geometry=shoeGeometry(slug);knee.userData.naawShoe.material=photoMaterial(slug);continue}
  knee.traverse(o=>{if(o.isMesh&&o!==knee.userData.naawShoe){const ms=Array.isArray(o.material)?o.material:[o.material];if(ms.some(m=>/Shoe tint|EVA sole/i.test(m.name||'')))o.visible=false}});
  const s=naawShoe(slug,.27);s.position.set(0,-.456,.044);if(k===1)s.scale.x*=-1;knee.add(s);knee.userData.naawShoe=s;
 }
 h.naawSlug=slug;
}

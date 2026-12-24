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
function shoeGeometry(slug,lo=false){
 const ck=slug+(lo?':lo':'');if(geoCache.has(ck))return geoCache.get(ck);
 const p0=NAAW_PROFILES[slug],step=lo?3:1,p={a:p0.a,t:p0.t.filter((_,i)=>i%step===0||i===p0.t.length-1),b:p0.b.filter((_,i)=>i%step===0||i===p0.b.length-1)},N=p.t.length-1,R=lo?12:30,L=1,H=1/p.a,W=.37*L,minB=Math.min(...p.b);
 const pos=[],uv=[],idx=[];
 // Smooth the traced silhouette a little so stitching noise does not ripple the 3D surface.
 const sm=a=>a.map((v,i)=>(a[Math.max(0,i-1)]+2*v+a[Math.min(a.length-1,i+1)])/4);const T=sm(p.t),B=sm(p.b);
 for(let i=0;i<=N;i++){
  const u=i/N,top=T[i],bot=B[i],h=Math.max(.004,(top-bot)/2)*H,c=((top+bot)/2-minB)*H;
  // plan view: rounded toe and heel (super-ellipse), widest at the ball of the foot, slimmer at the heel
  const e=Math.abs(2*u-1),round=Math.pow(Math.max(0,1-Math.pow(e,3.2)),1/3.2),ball=1+.10*Math.cos((u-.3)*Math.PI*1.4)-.08*Math.max(0,u-.7);
  const w=W*.5*round*ball;
  for(let j=0;j<=R;j++){
   const a=j/R*Math.PI*2,ca=Math.cos(a),sa=Math.sin(a);
   const y=c+h*Math.sign(sa)*Math.pow(Math.abs(sa),.5);const t=(y-(c-h))/(2*h||1);
   const x=w*(1-.38*Math.max(0,t-.4))*Math.sign(ca)*Math.pow(Math.abs(ca),.42);
   pos.push(x,y,(.5-u)*L);
   // project the product photo from the side; keep samples just inside the silhouette edge
   const v=Math.min(top-.035,Math.max(bot+.02,y/H+minB));uv.push(Math.min(.985,Math.max(.015,u)),v);
  }
 }
 for(let i=0;i<N;i++)for(let j=0;j<R;j++){const a=i*(R+1)+j,b=a+R+1;idx.push(a,b,a+1,b,b+1,a+1)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();
 // Heel opening: the foot goes in here, so it reads as a real shoe from above and behind.
 const ui=Math.round(.74*N),collarY=(T[ui]-minB)*H-.012;g.userData.collar={y:collarY,z:(.5-.74)*L,len:.30*L,w:W*.30};
 geoCache.set(ck,g);return g
}
const collarMat=new THREE.MeshStandardMaterial({color:0x2b2521,roughness:.9});const collarGeo=new THREE.CircleGeometry(1,28);
// A single shoe, toe pointing +z, sole resting on y=0, centred on x.
export function naawShoe(slug,length=.3,lo=false){const geo=shoeGeometry(slug,lo);const m=new THREE.Mesh(geo,photoMaterial(slug));m.scale.setScalar(length);m.castShadow=true;m.receiveShadow=true;m.userData.naaw=slug;
 const c=geo.userData.collar,o=new THREE.Mesh(collarGeo,collarMat);o.rotation.x=-Math.PI/2;o.position.set(0,c.y,c.z);o.scale.set(c.w,c.len/2,1);o.userData.noCollider=true;if(!lo)m.add(o);else m.castShadow=false;return m}
// A displayed pair (left shoe slightly ahead), as on a shelf or plinth.
export function naawPair(slug,length=.34){const g=new THREE.Group();const a=naawShoe(slug,length),b=naawShoe(slug,length);a.position.set(-length*.2,0,length*.06);b.position.set(length*.2,0,-length*.06);b.scale.x*=-1;g.add(a,b);g.userData.naaw=slug;return g}
// Put NAAW shoes on a person: replaces the plain shoe meshes on both feet.
export function wearNaaw(h,slug){
 if(!h?.legs)return;
 for(const [k,leg] of h.legs.entries()){const knee=leg.shoeAnchor||leg.knee;if(!knee)continue;const real=!!leg.shoeAnchor;
  if(knee.userData.naawShoe){const old=knee.userData.naawShoe,n=naawShoe(slug,.27,true);n.position.copy(old.position);n.scale.x*=Math.sign(old.scale.x);knee.remove(old);knee.add(n);knee.userData.naawShoe=n;continue}
  knee.traverse(o=>{if(o.isMesh&&o!==knee.userData.naawShoe){const ms=Array.isArray(o.material)?o.material:[o.material];if(ms.some(m=>/Shoe tint|EVA sole/i.test(m.name||'')))o.visible=false}});
  const s=naawShoe(slug,.27,true);if(real)s.position.set(0,.036,.05);else s.position.set(0,-.456,.044);if(k===1)s.scale.x*=-1;knee.add(s);knee.userData.naawShoe=s;
 }
 h.naawSlug=slug;
}

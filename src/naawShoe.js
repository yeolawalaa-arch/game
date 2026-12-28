import * as THREE from 'three';
import {NAAW_PROFILES} from './naawProfiles.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
// Real-looking 3D NAAW sneakers.
// The side silhouette of each shoe is traced from its official wearnaaw.com product photo, lofted into a
// rounded 3D shoe (toe box, heel, tapered collar), and the same photo is projected onto both sides, so the
// colours, panels, stitching and sole match the real product from every side view.
export const NAAW_SLUGS=Object.keys(NAAW_PROFILES);
const geoCache=new Map(),matCache=new Map(),detailCache=new Map(),loader=new THREE.TextureLoader();
// Material colours sampled by eye from the official side photographs already in the game.
// Keep coloured suede, laces and rubber true to each style; tread and interior geometry are approximations.
const palette={
 'naaw-zari-red':[0xa52124,0xa52124,0xc9b799],
 'naaw-zari-denim':[0x27405a,0x364e68,0xc9c3c1],
 'naaw-zari-mocha-brown':[0x322520,0x3c2b21,0xc7b89e],
 'naaw-kantha-olive-green':[0x394126,0x394126,0xbbbba7],
 'naaw-kantha-blue':[0x182735,0x202e40,0xc0bdb0],
 'naaw-kantha-tan':[0xa46943,0x9f6844,0xcdb99f],
 'naaw-kantha-chocolate-brown':[0x3e3128,0x443329,0xc4b7a6],
 'naaw-neelkanth':[0x1f2d4d,0x17264c,0xd1cfc3],
 'naaw-rooh':[0xd29a84,0x9b6a47,0xd0aa91],
 'naaw-chikenkadi-purple':[0x39265a,0x462c72,0xc0b6bf],
};
const microMaterial=new Map();
function plain(hex,rough=.83){
 const key=hex+':'+rough;if(!microMaterial.has(key))microMaterial.set(key,new THREE.MeshStandardMaterial({color:hex,roughness:rough,metalness:0}));
 return microMaterial.get(key)
}
function surfaceDetail(slug,base){
 if(detailCache.has(slug))return detailCache.get(slug);
 const O=base.userData.outline,[lace,sole,lining]=palette[slug]||[0xe0d3bc,0x514338,0xcabca3];
 const byMaterial=new Map(),add=(geometry,mat)=>{let a=byMaterial.get(mat);if(!a)byMaterial.set(mat,a=[]);a.push(geometry);};
 const tube=(points,r,mat,segments=12)=>add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(...p))),segments,r,5,false),mat);
 const surf=(u)=>{const f=u*(O.T.length-1),i=Math.min(Math.floor(f),O.T.length-2),t=f-i;return (THREE.MathUtils.lerp(O.T[i],O.T[i+1],t)-O.minB)*O.H};
 const ybot=u=>{const f=u*(O.B.length-1),i=Math.min(Math.floor(f),O.B.length-2),t=f-i;return (THREE.MathUtils.lerp(O.B[i],O.B[i+1],t)-O.minB)*O.H};
 const laceMat=plain(lace,.9),eyeMat=plain(new THREE.Color(lace).multiplyScalar(.62).getHex(),.78),soleMat=plain(sole,.92),inMat=plain(0x242322,.92),rimMat=plain(lining,.95);
 // The opening is sculpted into the loft above; a shaped, shadow-coloured insole follows that
 // recess instead of placing a flat black circle over the top of the product.
 const center=.748,span=.128,half=.108,n=36;
 let ap=[],av=[],ix=[];
 for(let row=0;row<=12;row++){
  const r=row/12;
  for(let j=0;j<=n;j++){
   const a=j/n*Math.PI*2,u=center+Math.sin(a)*span*r,x=Math.cos(a)*half*r;
   const y=surf(u)-.006-.074*Math.max(0,1-r*r);
   ap.push(x,y,.5-u);av.push(.5+x/(half*2),.5+(u-center)/(span*2))
  }
 }
 for(let i=0;i<12;i++)for(let j=0;j<n;j++){let a=i*(n+1)+j,b=a+n+1;ix.push(a,b,a+1,b,b+1,a+1)}
 const inner=new THREE.BufferGeometry();inner.setAttribute('position',new THREE.Float32BufferAttribute(ap,3));inner.setAttribute('uv',new THREE.Float32BufferAttribute(av,2));inner.setIndex(ix);inner.computeVertexNormals();
 // DoubleSide keeps the inserted lining visible from either winding direction.
 inMat.side=THREE.DoubleSide;add(inner,inMat);
 let rim=[];for(let i=0;i<=36;i++){const a=i/36*Math.PI*2,u=center+Math.sin(a)*span;rim.push([Math.cos(a)*half,surf(u)-.006,.5-u])}
 tube(rim,.013,rimMat,44);
 // Raised lace loops and crossing strands with photo-matched colours. All geometry is merged
 // per shared colour/material, so even a large product wall has bounded draw-call cost.
 const us=[.275,.331,.387,.443,.499,.555],xs=us.map(u=>.106-.036*(u-.275)/(.555-.275));
 for(let k=0;k<us.length;k++){
  const u=us[k],x=xs[k],y=surf(u)-.019;
  for(const side of [-1,1]){
   const eye=new THREE.TorusGeometry(.014,.005,5,8);eye.rotateX(Math.PI/2);eye.translate(side*x,y,.5-u);add(eye,eyeMat)
  }
 }
 for(let k=0;k<us.length-1;k++){
  const u=us[k],v=us[k+1],m=(u+v)/2,x=xs[k],xx=xs[k+1];
  for(const side of [-1,1])tube([[side*x,surf(u)-.013,.5-u],[side*x*.45,surf(u)*.36+surf(m)*.64+.014,.5-u-.016],[-side*xx*.42,surf(m)+.017,.5-m-.015],[-side*xx,surf(v)-.013,.5-v]],.0085,laceMat,12)
 }
 const z=.5-us[5],y=surf(us[5])+.015;
 tube([[0,y,z],[-.038,y+.012,z-.025],[-.081,y+.006,z-.017],[-.04,y+.005,z+.014],[0,y,z]],.0074,laceMat,16);
 tube([[0,y,z],[.046,y+.014,z-.033],[.078,y+.008,z-.012],[.041,y,z+.017],[0,y,z]],.0074,laceMat,16);
 // Distinct, low-profile rubber tread bands for a credible underside when rotating the sample.
 // Keep within the rounded sole footprint, not a second bulky sole floating underneath.
 for(let i=0;i<12;i++){
  const u=.10+i*.069,w=.145*Math.pow(Math.max(.001,1-Math.pow(Math.abs(2*u-1),3.2)),1/3.2);
  for(const side of [-1,1]){
   const tread=new THREE.BoxGeometry(w*.87,.014,.034);tread.rotateY(side*.17);tread.translate(side*w*.49,Math.max(.008,ybot(u)-.004),.5-u);add(tread,soleMat)
  }
 }
 // Small heel tab on Zari styles is visible in the side reference photo.
 if(slug.includes('zari')||slug.includes('chikenkadi')){
  const u=.935,y=surf(u);
  tube([[0,y-.035,.5-u],[0,y+.025,.5-u-.026],[0,y+.041,.5-u-.003],[0,y-.018,.5-u+.014]],.010,laceMat,16)
 }
 const parts=[];
 for(const [mat,gs] of byMaterial){
  const indexed=gs.map(g=>g.index?g.toNonIndexed():g);
  const geo=mergeGeometries(indexed,false);if(geo){geo.computeBoundingSphere();parts.push({geo,mat})}
  for(const g of indexed)if(!gs.includes(g))g.dispose();for(const g of gs)g.dispose()
 }
 detailCache.set(slug,parts);return parts
}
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
   let y=c+h*Math.sign(sa)*Math.pow(Math.abs(sa),.5);const t=(y-(c-h))/(2*h||1);
   const x=w*(1-.38*Math.max(0,t-.4))*Math.sign(ca)*Math.pow(Math.abs(ca),.42);
   // Real collar volume: dip the upper surface into a shallow opening while leaving
   // the leather side profile unchanged. Preserve the simpler geometry for worn shoes.
   if(!lo&&sa>0){const uFit=(u-.748)/.128,xFit=x/.108,r2=uFit*uFit+xFit*xFit;if(r2<1)y-=.074*(1-r2);}
   pos.push(x,y,(.5-u)*L);
   // project the product photo from the side; keep samples just inside the silhouette edge
   const v=Math.min(.985,Math.max(.015,Math.min(top-.025,Math.max(bot+.015,y/H+minB))));uv.push(Math.min(.985,Math.max(.015,u)),v);
  }
 }
 for(let i=0;i<N;i++)for(let j=0;j<R;j++){const a=i*(R+1)+j,b=a+R+1;idx.push(a,b,a+1,b,b+1,a+1)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();
 // Heel opening: the foot goes in here, so it reads as a real shoe from above and behind.
 const ui=Math.round(.74*N),collarY=(T[ui]-minB)*H-.012;g.userData.collar={y:collarY,z:(.5-.74)*L,len:.30*L,w:W*.30};
 g.userData.outline={T,B,H,minB};geoCache.set(ck,g);return g
}
// A single shoe, toe pointing +z, sole resting on y=0, centred on x.
export function naawShoe(slug,length=.3,lo=false){const geo=shoeGeometry(slug,lo);const m=new THREE.Mesh(geo,photoMaterial(slug));m.scale.setScalar(length);m.castShadow=true;m.receiveShadow=true;m.userData.naaw=slug;
 if(!lo){for(const {geo:detail,mat} of surfaceDetail(slug,geo)){const o=new THREE.Mesh(detail,mat);o.userData.noCollider=true;o.castShadow=false;o.receiveShadow=true;m.add(o)}}else m.castShadow=false;return m}
// A displayed pair (left shoe slightly ahead), as on a shelf or plinth.
export function naawPair(slug,length=.34){const g=new THREE.Group();const a=naawShoe(slug,length),b=naawShoe(slug,length);a.position.set(-length*.2,0,length*.06);b.position.set(length*.2,0,-length*.06);// Side-photo loft is symmetric; avoid a negative mesh scale when batching display pairs.
 a.rotation.y=-.06;b.rotation.y=.06;g.add(a,b);g.userData.naaw=slug;return g}
// Put NAAW shoes on a person: replaces the plain shoe meshes on both feet.
export function wearNaaw(h,slug){
 if(!h?.legs)return;
 for(const [k,leg] of h.legs.entries()){const knee=leg.shoeAnchor||leg.knee;if(!knee)continue;const real=!!leg.shoeAnchor;
  if(knee.userData.naawShoe){const old=knee.userData.naawShoe,n=naawShoe(slug,.27,true);n.position.copy(old.position);n.scale.x*=Math.sign(old.scale.x);knee.remove(old);knee.add(n);knee.userData.naawShoe=n;continue}
  knee.traverse(o=>{if(o.isMesh&&o!==knee.userData.naawShoe){const ms=Array.isArray(o.material)?o.material:[o.material];if(ms.some(m=>/Shoe tint|EVA sole/i.test(m.name||'')))o.visible=false}});
  const s=naawShoe(slug,.27,true);if(real)s.position.set(0,0,.05);else s.position.set(0,-.456,.044);if(k===1)s.scale.x*=-1;knee.add(s);knee.userData.naawShoe=s;
 }
 h.naawSlug=slug;
}

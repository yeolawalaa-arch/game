import * as THREE from 'three';
import {model} from './assets.js';

// Original virtual concept colours; no physical manufacturing, stock or website orders.
export const SWATCHES={
 upper:[['Indigo',0x304966,0],['Olive',0x687344,0],['Clay red',0x9b4439,150],['Mocha',0x5a443a,150],['Pearl',0xb8ac96,100],['Midnight',0x242a32,0]],
 sole:[['Ivory',0xeee5cd,0],['Gum',0xbc8a56,200],['Graphite',0x4e5353,150],['Sand',0xd5c6ab,100]],
 stitch:[['Natural',0xe6d5b0,0],['Gold',0xc49543,300],['Terracotta',0xd28062,150],['Ink',0x35465c,100]]
};
export const DEFAULT_DESIGN={upper:0,sole:0,stitch:0};
export function normalizeDesign(d={}){const result={};for(const k of Object.keys(SWATCHES))result[k]=Number.isInteger(d?.[k])&&d[k]>=0&&d[k]<SWATCHES[k].length?d[k]:0;return result}
export const designColors=d=>Object.fromEntries(Object.entries(normalizeDesign(d)).map(([k,v])=>[k,SWATCHES[k][v][1]]));
export const designPrice=d=>3500+Object.entries(normalizeDesign(d)).reduce((n,[k,v])=>n+SWATCHES[k][v][2],0);
export const designKey=d=>Object.values(normalizeDesign(d)).join('-');
export const designName=d=>'NAAW Studio · '+Object.entries(normalizeDesign(d)).map(([k,v])=>SWATCHES[k][v][0]).join(' / ');
export function buyCustom(s,design,charge){const d=normalizeDesign(design),id=designKey(d);s.inventory||=[];if(s.inventory.some(x=>x.custom&&designKey(x.custom)===id))return false;const price=designPrice(d);if(!charge(price))return false;for(const item of s.inventory)item.equipped=false;const item={label:designName(d),color:designColors(d).upper,custom:d,equipped:true};s.inventory.push(item);return item}
export const OUTFITS=[
 ['Everyday Mumbai',0x496e65,0x313d46],
 ['Office smart',0xd3e1e4,0x273746],
 ['Weekend streetwear',0x9d454d,0x38373c],
 ['Earth tones',0xa58b66,0x515947],
 ['Midnight casual',0x292d38,0x6e7173]
];
export const outfitIndex=i=>Number.isInteger(i)&&i>=0&&i<OUTFITS.length?i:0;
export function applyOutfit(h,index){const [,shirt,pants]=OUTFITS[outfitIndex(index)];if(h?.setOutfit)h.setOutfit(shirt,pants);else{h?.shirtMat?.color.setHex(shirt);h?.pantsMat?.color.setHex(pants)}}
export function customShoe(design,length=.27){
 const c=designColors(design);
 const g=model('CraftSneaker',null,0,0,0,length/.783,0,{'Sneaker upper tint':c.upper,'Cream EVA sole':c.sole,'Cotton stitch':c.stitch,'Rubber':new THREE.Color(c.sole).multiplyScalar(.66).getHex(),'Dark painted steel':new THREE.Color(c.upper).multiplyScalar(.45).getHex()});
 if(g){g.position.y=.026*length/.783;return g}
 // Local low-poly emergency fallback; avoid requiring a live asset fetch.
 const fallback=new THREE.Group();fallback.scale.setScalar(length);const mats=[c.upper,c.sole,c.stitch].map(color=>new THREE.MeshStandardMaterial({color,roughness:.8}));
 const shoe=(geo,mat,x,y,z,sx=1,sy=1,sz=1)=>{const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);m.scale.set(sx,sy,sz);fallback.add(m)};
 shoe(new THREE.SphereGeometry(1,16,10),mats[0],0,.15,.04,.17,.16,.47);shoe(new THREE.SphereGeometry(1,16,10),mats[1],0,.048,0,.20,.055,.50);shoe(new THREE.SphereGeometry(1,12,8),mats[0],0,.20,-.23,.14,.19,.25);
 for(let i=0;i<4;i++)shoe(new THREE.BoxGeometry(.16,.02,.022),mats[2],0,.30-i*.025,-.08+i*.07);
 return fallback
}
export function wearCustom(h,design){if(!h?.legs)return;for(const [k,l] of h.legs.entries()){const a=l.shoeAnchor||l.knee;if(!a)continue;const old=a.userData.naawShoe,n=customShoe(design,.27);if(old){n.position.copy(old.position);a.remove(old)}else{n.position.set(0,l.shoeAnchor?0:-.456,l.shoeAnchor?.05:.044);a.traverse(o=>{if(o.isMesh&&(Array.isArray(o.material)?o.material:[o.material]).some(m=>/Shoe tint|EVA sole/i.test(m.name||'')))o.visible=false})}n.scale.x*=k===1?-1:1;a.add(n);a.userData.naawShoe=n;}h.naawSlug=null;h.customDesign=normalizeDesign(design)}

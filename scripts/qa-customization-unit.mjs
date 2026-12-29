import assert from 'node:assert/strict';
import {normalizeDesign,designPrice,designKey,designColors,buyCustom,outfitIndex,applyOutfit,wearCustom,customShoe} from '../src/customization.js';
import * as THREE from 'three';
const d={upper:2,sole:1,stitch:1};assert.deepEqual(normalizeDesign({upper:99,sole:-1,stitch:'1'}),{upper:0,sole:0,stitch:0});assert.equal(designPrice(d),4150);assert.equal(designKey(d),'2-1-1');
const s={inventory:[{slug:'naaw-zari-denim',equipped:true}],cash:5000};const charge=n=>{if(s.cash<n)return false;s.cash-=n;return true};
assert.equal(buyCustom(s,d,()=>false),false);assert.equal(s.inventory.length,1);const i=buyCustom(s,d,charge);assert(i.equipped);assert.equal(s.cash,850);assert.equal(s.inventory.length,2);assert(!s.inventory[0].equipped);assert.equal(buyCustom(s,d,charge),false);assert.equal(s.cash,850);assert.equal(designKey(JSON.parse(JSON.stringify(s)).inventory[1].custom),designKey(d));
const model=customShoe(d,.27);assert(model.children.length>2);const box=new THREE.Box3().setFromObject(model);assert(box.max.z-box.min.z>.24 && box.max.z-box.min.z<.30);
const h={legs:[{shoeAnchor:new THREE.Group()},{shoeAnchor:new THREE.Group()}],shirtMat:new THREE.MeshStandardMaterial(),pantsMat:new THREE.MeshStandardMaterial()};wearCustom(h,d);assert(h.legs.every(l=>l.shoeAnchor.children.length===1));wearCustom(h,{upper:1});assert(h.legs.every(l=>l.shoeAnchor.children.length===1));assert.equal(h.customDesign.upper,1);applyOutfit(h,2);assert.equal(h.shirtMat.color.getHex(),0x9d454d);assert.equal(h.pantsMat.color.getHex(),0x38373c);assert.equal(outfitIndex(999),0);
console.log('PASS design combination validation, quote, charge exactly once, duplicate protection, save restore, footwear fit/fallback replacements, outfit palettes');

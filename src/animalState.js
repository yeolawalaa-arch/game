// Local, fictional animal-care save state. No accounts, real purchases or rewards.
export const PET_SPECIES=Object.freeze({dog:Object.freeze({name:'Moti',label:'Dog',coat:0x9c6c3e}),cat:Object.freeze({name:'Mishti',label:'Cat',coat:0xb7a38b})});
export const PET_FOOD=60;
const isDay=n=>Number.isSafeInteger(n)&&n>=1;
const validSpecies=s=>typeof s==='string'&&Object.prototype.hasOwnProperty.call(PET_SPECIES,s);
export function petStatus(state){
 const p=state?.petLife;if(!p||typeof p!=='object'||Array.isArray(p)||!validSpecies(p.species))return null;
 const day=isDay(state.day)?state.day:1;
 return {species:p.species,name:PET_SPECIES[p.species].name,bond:Number.isFinite(p.bond)?Math.max(0,Math.min(100,Math.round(p.bond))):0,following:p.following===true,adoptedDay:isDay(p.adoptedDay)?Math.min(day,p.adoptedDay):day,lastFed:isDay(p.lastFed)&&p.lastFed<=day?p.lastFed:0,lastPet:isDay(p.lastPet)&&p.lastPet<=day?p.lastPet:0};
}
export function adoptPet(state,species,atRescue){
 if(!state||!isDay(state.day)||!atRescue||!validSpecies(species)||petStatus(state))return false;
 state.petLife={species,bond:10,following:true,adoptedDay:state.day,lastFed:state.day,lastPet:0};return true;
}
export function carePet(state,action,near,charge){
 const p=petStatus(state);if(!p||!near)return {ok:false,reason:'Visit your companion first.'};
 if(action==='feed'){
  if(p.lastFed===state.day)return {ok:false,reason:'Already fed today.'};
  if(typeof charge!=='function'||!charge(-PET_FOOD,'Pet food','food'))return {ok:false,reason:'Not enough game cash.'};
  p.lastFed=state.day;p.bond=Math.min(100,p.bond+5);
 }else if(action==='pet'){
  if(p.lastPet===state.day)return {ok:false,reason:'You already played together today.'};
  p.lastPet=state.day;p.bond=Math.min(100,p.bond+3);
 }else return {ok:false,reason:'Unknown care action.'};
 state.petLife=p;return {ok:true};
}
export function setFollowing(state,on,atRescue){
 const p=petStatus(state);if(!p||!atRescue)return false;
 p.following=on===true;state.petLife=p;return true;
}

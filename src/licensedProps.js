// A fictional local-game collection licence. No real firearms, permits or commerce.
import {pendingCases} from './law.js';
export const LICENSE_FEE=350;
export const LICENSE_DAYS=7;
export const PROP_SHOP='licensedPropShop';
export const PROP_ITEMS=Object.freeze([
 Object.freeze({id:'display-classic',label:'Classic display prop (game only)',price:950,color:0xc48d52}),
 Object.freeze({id:'display-sport',label:'Sport display prop (game only)',price:1350,color:0x517b81})
]);
const dayOf=s=>Number.isInteger(s?.day)&&s.day>0?s.day:1;
export function licenseStatus(s){
 const day=dayOf(s),p=s?.propPermit,valid=!!p&&Number.isInteger(p.issued)&&p.issued>0&&p.issued<=day&&p.expires===p.issued+LICENSE_DAYS-1;
 if(!valid)return {active:false,label:'No game permit',permit:null};
 const active=day<=p.expires;
 return {active,label:active?'Active through game day '+p.expires:'Expired after game day '+p.expires,permit:{issued:p.issued,expires:p.expires}};
}
export function issuePropPermit(s,charge){
 if(licenseStatus(s).active)return {ok:false,message:'Your game permit is already active.'};
 if(pendingCases(s).length)return {ok:false,message:'Resolve pending fictional city incident cases first.'};
 if(!Number.isFinite(s.cash)||s.cash<LICENSE_FEE)return {ok:false,message:'Not enough game cash for the permit.'};
 if(!charge(LICENSE_FEE))return {ok:false,message:'Game permit fee was not paid.'};
 const issued=dayOf(s);s.propPermit={issued,expires:issued+LICENSE_DAYS-1};
 return {ok:true,permit:s.propPermit,message:'Fictional collection permit issued.'};
}
export function buyDisplayProp(s,id,charge){
 const item=PROP_ITEMS.find(i=>i.id===id);
 if(!item)return {ok:false,message:'Unknown fictional item.'};
 if(!licenseStatus(s).active)return {ok:false,message:'An active game permit is required.'};
 if(pendingCases(s).length)return {ok:false,message:'Resolve pending fictional city incidents first.'};
 if(!Array.isArray(s.inventory))s.inventory=[];
 if(s.inventory.some(i=>i?.propId===id))return {ok:false,message:'This display prop is already in your collection.'};
 if(!Number.isFinite(s.cash)||s.cash<item.price)return {ok:false,message:'Not enough game cash.'};
 if(!charge(item.price,item))return {ok:false,message:'Game purchase was not paid.'};
 s.inventory.push({label:item.label,propId:item.id,color:item.color,equipped:false,displayOnly:true});
 return {ok:true,message:'Display prop added to in-game inventory.'};
}

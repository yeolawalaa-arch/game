// Rendering profiles and a foreground frame budget. Rendering changes never alter
// simulation rules, navigation, collisions or high-detail close-up geometry.
export const QUALITY_MODES=Object.freeze(['auto','low','medium','high','ultra']);
const PROFILES=Object.freeze({
 auto:{name:'Auto',phoneDpr:1.25,deskDpr:1.65,phonePixels:1550000,deskPixels:3600000,phoneFps:60,deskFps:60,tier:0,far:420,phoneShadow:1024,deskShadow:2048},
 low:{name:'Low / Smooth',phoneDpr:.90,deskDpr:1.10,phonePixels:850000,deskPixels:1450000,phoneFps:30,deskFps:30,tier:2,far:280,phoneShadow:512,deskShadow:1024},
 medium:{name:'Medium',phoneDpr:1.10,deskDpr:1.35,phonePixels:1100000,deskPixels:2350000,phoneFps:30,deskFps:60,tier:1,far:340,phoneShadow:1024,deskShadow:1024},
 high:{name:'High',phoneDpr:1.40,deskDpr:1.75,phonePixels:1550000,deskPixels:3200000,phoneFps:60,deskFps:60,tier:0,far:420,phoneShadow:1024,deskShadow:2048},
 ultra:{name:'Ultra',phoneDpr:1.65,deskDpr:2.00,phonePixels:1800000,deskPixels:3600000,phoneFps:60,deskFps:60,tier:0,far:420,phoneShadow:1024,deskShadow:2048}
});
export function normalizeQuality(mode){return mode==='smooth'?'low':QUALITY_MODES.includes(mode)?mode:'auto'}
export function deviceBudget({phone=false,cores=0,memory=0}={}){
 const constrained=phone&&((Number.isFinite(cores)&&cores>0&&cores<=4)||(Number.isFinite(memory)&&memory>0&&memory<=3));
 return {phone:!!phone,constrained,maxRatio:constrained?1:Infinity,maxPixels:constrained?1050000:Infinity,maxFps:constrained?30:60};
}
export function qualityProfile(mode,phone=false,budget=deviceBudget({phone})){
 const p=PROFILES[normalizeQuality(mode)];
 return {name:p.name,tier:Math.max(p.tier,budget.constrained?1:0),far:p.far,shadow:Math.min(phone?p.phoneShadow:p.deskShadow,budget.constrained?512:Infinity),fps:Math.min(phone?p.phoneFps:p.deskFps,budget.maxFps??60),maxRatio:Math.min(phone?p.phoneDpr:p.deskDpr,budget.maxRatio??Infinity),pixels:Math.min(phone?p.phonePixels:p.deskPixels,budget.maxPixels??Infinity)};
}
export function resolutionLimit(mode,phone,width,height,dpr=1,budget=deviceBudget({phone})){
 const p=qualityProfile(mode,phone,budget),area=Math.max(1,Number(width)*Number(height)||1);
 return Math.max(.1,Math.min(Number(dpr)||1,p.maxRatio,Math.sqrt(p.pixels/area)));
}
export function createQualityBudget(phone,ratio=1,budget=deviceBudget({phone})){
 return {phone,budget,pr:ratio,ema:16.7,slowTime:0,fastTime:0,last:0,lastChange:0,renderTier:0,paceFps:60};
}
export function resetQualityBudget(q,ratio,mode='auto'){
 const p=qualityProfile(mode,q.phone,q.budget);q.pr=ratio;q.last=0;q.ema=1000/p.fps;q.slowTime=0;q.fastTime=0;q.lastChange=0;q.renderTier=p.tier;q.paceFps=p.fps;return q;
}
export function targetFrameRate(mode,q){
 const p=qualityProfile(mode,q.phone,q.budget);
 return q.phone&&q.renderTier===2?Math.min(p.fps,30):p.fps;
}
export function qualityFrame(q,now,cap,mode,observedTarget=targetFrameRate(mode,q)){
 const p=qualityProfile(mode,q.phone,q.budget),nominal=1000/observedTarget;
 const elapsed=q.last?now-q.last:nominal;q.last=now;
 // reset by caller on hidden tab / arcade; clamp genuine foreground stalls.
 const ms=Math.max(1,Math.min(150,elapsed));q.ema+=(ms-q.ema)*.07;
 const floor=Math.min(cap,q.phone?.58:.72),target=observedTarget===30?42:(q.phone?29:23.5);
 let next=Math.min(q.pr||cap,cap);q.renderTier=Math.max(p.tier,q.renderTier);
 // Legacy smooth remains a fixed lower-load profile for existing callers.
 if(mode==='smooth'){next=cap;q.renderTier=2;q.slowTime=q.fastTime=0;}
 else{
  const high=q.ema>target+3,low=q.ema<(observedTarget===30?36.5:19);
  if(high){q.slowTime+=ms;q.fastTime=0}
  else if(low){q.fastTime+=ms;q.slowTime=0}
  else{q.slowTime=Math.max(0,q.slowTime-ms*1.5);q.fastTime=0}
  if(q.slowTime>=950&&now-q.lastChange>1100){next=Math.max(floor,next-.10);q.renderTier=Math.min(2,q.renderTier+1);q.slowTime=0;q.lastChange=now}
  if(q.fastTime>=6500&&now-q.lastChange>3000){next=Math.min(cap,next+.065);q.renderTier=Math.max(p.tier,q.renderTier-1);q.fastTime=0;q.lastChange=now}
 }
 const changed=Math.abs(next-q.pr)>.008;q.pr=next;q.paceFps=targetFrameRate(mode,q);
 return {changed,ratio:next,tier:q.renderTier,frameMs:q.ema,targetFps:q.paceFps};
}
export function budgetShadowCadence(mode,q){
 const p=qualityProfile(mode,q.phone,q.budget),tier=Math.max(p.tier,q.renderTier);
 if(['high','ultra'].includes(normalizeQuality(mode)))return (q.phone?4:3)+tier*2;
 return (q.phone?5:4)+tier*4;
}
// rAF pacing: skip surplus callbacks, render at the target cadence, tolerate
// display-time jitter without accumulating drift. Never delay after a stall.
export function createFramePacer(){return {next:0,interval:0}}
export function resetFramePacer(p){p.next=0;p.interval=0}
export function shouldRenderFrame(p,now,fps){
 const interval=1000/Math.max(1,Math.min(60,fps||60));
 if(!p.next||Math.abs(interval-p.interval)>.01||now>p.next+interval*3){p.interval=interval;p.next=now+interval;return true}
 if(now+1.0<p.next)return false;
 p.next+=interval;if(p.next<now-interval)p.next=now+interval;return true;
}

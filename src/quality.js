// Frame-budget controller: adapt GPU resolution and shadow cadence without touching
// simulation speed, input, physics, navigation or near-camera model fidelity.
export function resolutionLimit(mode,phone,width,height,dpr=1){
 const max=mode==='high'?(phone?1.65:2):mode==='smooth'?(phone?.90:1.10):(phone?1.25:1.65);
 return Math.max(.55,Math.min(dpr||1,max,Math.sqrt((phone?1550000:3600000)/Math.max(1,width*height))));
}
export function createQualityBudget(phone,ratio=1){
 return {phone,pr:ratio,ema:16.7,slowTime:0,fastTime:0,last:0,lastChange:0,renderTier:0};
}
export function resetQualityBudget(q,ratio){q.pr=ratio;q.last=0;q.ema=16.7;q.slowTime=0;q.fastTime=0;q.lastChange=0;q.renderTier=0;return q}
export function qualityFrame(q,now,cap,mode){
 const elapsed=q.last?now-q.last:16.7;q.last=now;
 // Long foreground stalls are still evidence of a heavy frame. Hidden-tab time
 // is reset by the caller so idle/browser suspension cannot force a downgrade.
 const ms=Math.max(1,Math.min(150,elapsed));
 q.ema+=(ms-q.ema)*.07;
 const floor=Math.min(cap,q.phone?.58:.72),target=q.phone?30:23.5;
 let next=Math.min(q.pr||cap,cap);
 if(mode!=='auto'){next=cap;q.renderTier=mode==='smooth'?2:0;q.slowTime=q.fastTime=0;}
 else{
  const high=q.ema>target+4,low=q.ema<(q.phone?19.5:16.3);
  if(high){q.slowTime+=ms;q.fastTime=0}
  else if(low){q.fastTime+=ms;q.slowTime=0}
  else{q.slowTime=Math.max(0,q.slowTime-ms*1.5);q.fastTime=0}
  if(q.slowTime>=950&&now-q.lastChange>1100){next=Math.max(floor,next-.10);q.renderTier=Math.min(2,q.renderTier+1);q.slowTime=0;q.lastChange=now}
  if(q.fastTime>=5800&&now-q.lastChange>2500){next=Math.min(cap,next+.065);q.renderTier=Math.max(0,q.renderTier-1);q.fastTime=0;q.lastChange=now}
 }
 const changed=Math.abs(next-q.pr)>.008;q.pr=next;
 return {changed,ratio:next,tier:q.renderTier,frameMs:q.ema};
}
export function budgetShadowCadence(mode,q){if(mode==='high')return q.phone?4:3;if(mode==='smooth')return q.phone?12:9;return (q.phone?5:4)+q.renderTier*4;}

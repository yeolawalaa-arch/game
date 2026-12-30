// Fictional game transmission. Signed wheel motion must pass through a stopped
// frame before changing direction. These are simulation values, not real-car advice.
export const STOP_SPEED=.12;
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
const finite=(v,d=0)=>Number.isFinite(v)?v:d;
export function normalizeGear(gear,bike=false){return !bike&&gear==='R'?'R':'D'}
export function canSelectGear(speed,bike,requested){return Number.isFinite(speed)&&Math.abs(speed)<=STOP_SPEED&&['D','R'].includes(requested)&&(!bike||requested==='D')}
export function stepTransmission({speed=0,gear='D',command=0,brake=false,bike=false,powered=true,condition=100}={},dt=.04){
 dt=clamp(finite(dt),0,.12);speed=finite(speed);command=clamp(finite(command),-1,1);gear=normalizeGear(gear,bike);
 const maxForward=(bike?13:15)*(finite(condition,100)<20?.65:1),maxReverse=bike?0:3.1;
 speed=clamp(speed,-maxReverse,maxForward);
 const stop=(rate)=>Math.sign(speed)*Math.max(0,Math.abs(speed)-rate*dt)||0;
 // A deliberate brake always wins. A bike has no reverse gear.
 if(brake||bike&&command<0)return {speed:stop(9.4),gear,throttle:0,braking:true};
 if(Math.abs(command)<.025)return {speed:stop(1.7),gear,throttle:0,braking:false};
 // The old direction is retained while rolling; opposite input first stops,
 // and only a later simulation step can engage the opposite gear.
 if(speed*command<0)return {speed:stop(8.8*Math.abs(command)),gear,throttle:command,braking:true};
 if(!powered)return {speed:stop(1.7),gear,throttle:0,braking:false};
 const requested=command<0?'R':'D';
 gear=normalizeGear(requested,bike);
 return {speed:clamp(speed+command*(bike?5.3:4.4)*dt,-maxReverse,maxForward),gear,throttle:command,braking:false};
}

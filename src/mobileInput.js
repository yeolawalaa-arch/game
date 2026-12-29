// Shared touch and standard-mapping Gamepad input. Inputs are local to the
// active player; disconnected/paused controls cannot leak movement or actions.
export const TOUCH_DEFAULTS=Object.freeze({sensitivity:1,size:1,opacity:1,gamepad:true});
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
function bounded(v,a,b,fallback){return typeof v==='number'&&Number.isFinite(v)?clamp(v,a,b):fallback}
export function normalizeInputSettings(raw={}){
 raw=raw&&typeof raw==='object'?raw:{};
 return {sensitivity:bounded(raw.sensitivity,.65,1.35,1),size:bounded(raw.size,.8,1.22,1),opacity:bounded(raw.opacity,.5,1,1),gamepad:typeof raw.gamepad==='boolean'?raw.gamepad:true};
}
function axis(v){return typeof v==='number'&&Number.isFinite(v)?clamp(v,-1,1):0}
export function touchVector(clientX,clientY,rect,sensitivity=1){
 const r=Math.max(1,rect.width*.39),dx=(clientX-rect.left-rect.width/2)/r,dy=-(clientY-rect.top-rect.height/2)/r;
 return unit(dx*sensitivity,dy*sensitivity);
}
function unit(x,y){const n=Math.max(1,Math.hypot(x,y));return {x:x/n,y:y/n}}
export function stickVector(x,y,deadzone=.18){
 x=axis(x);y=axis(y);const m=Math.hypot(x,y);if(m<=deadzone)return{x:0,y:0};
 const scaled=clamp((m-deadzone)/(1-deadzone),0,1);return{x:x/m*scaled,y:y/m*scaled};
}
export function selectMovement(keyboard,touch,pad){
 for(const s of [keyboard,touch,pad])if(s&&Math.hypot(s.x,s.y)>1e-4)return unit(axis(s.x),axis(s.y));
 return{x:0,y:0};
}
const none=()=>({move:{x:0,y:0},look:{x:0,y:0},run:false,actions:{interact:false,drive:false,view:false,jump:false},connected:false});
export function createGamepadInput(){return {index:null,armed:false,buttons:[]}}
const pressed=(p,i)=>!!p.buttons?.[i]?.pressed||Number(p.buttons?.[i]?.value)>.6;
const value=(p,i)=>clamp(Number(p.buttons?.[i]?.value)||0,0,1);
const known=p=>p&&p.connected!==false&&p.mapping==='standard'&&p.axes?.length>=4&&p.buttons?.length>=12;
export function readGamepadInput(memory,pads,active,driving=false){
 const out=none();if(!active){memory.armed=false;memory.buttons=[];return out}
 const pad=Array.from(pads||[]).find(p=>known(p)&&p.index===memory.index)||Array.from(pads||[]).find(known);
 if(!pad){memory.index=null;memory.armed=false;memory.buttons=[];return out}
 out.connected=true;if(memory.index!==pad.index){memory.index=pad.index;memory.armed=false;memory.buttons=[]}
 const buttons=Array.from({length:16},(_,i)=>pressed(pad,i));
 let move=stickVector(pad.axes[0],-pad.axes[1]),look=stickVector(pad.axes[2],-pad.axes[3],.22);
 const rt=value(pad,7),lt=value(pad,6);
 // Require a neutral release after connecting or resuming from menus, chat,
 // inspection, hidden tabs, mini-games or transit. No action from a held button.
 if(!memory.armed){memory.buttons=buttons;if(!buttons.some(Boolean)&&Math.hypot(move.x,move.y)<.02&&Math.hypot(look.x,look.y)<.02&&rt<.08&&lt<.08)memory.armed=true;return out}
 if(driving&&(rt>.10||lt>.10))move={x:move.x,y:rt-lt};
 if(Math.hypot(move.x,move.y)<1e-4)move=unit(Number(buttons[15])-Number(buttons[14]),Number(buttons[12])-Number(buttons[13]));
 const rising=i=>buttons[i]&&!memory.buttons[i];out.move=move;out.look=look;out.run=buttons[4];
 out.actions={interact:rising(0),drive:rising(2),view:rising(3),jump:rising(1)};
 memory.buttons=buttons;return out;
}

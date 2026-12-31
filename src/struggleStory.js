// An original fictional, optional career story. Every goal depends on actual
// simulated activity/state; there is no "claim" button and no extra cash reward.
const CHAPTERS=Object.freeze([
 {id:'begin',title:'01 · A small beginning',text:'A new day, a rented room or a better home, and a city full of opportunity. Before chasing success, take care of yourself.',goals:[['ready','Freshen up at your own home'],['meal','Eat a meal or stop for chai']]},
 {id:'earn',title:'02 · The long commute',text:'Mumbai moves fast. Getting to work, managing time and earning your first shift matter more than easy money.',goals:[['commute','Ride the bus, auto, Local or Metro'],['work','Complete a job shift or business workday']]},
 {id:'save',title:'03 · Make every rupee count',text:'Bills arrive, life gets expensive. Keep a little money safe and show up for your home.',goals:[['household','Cook in your kitchen or settle a game bill'],['savings','Build ₹500 in game savings']]},
 {id:'grow',title:'04 · Build a life of your own',text:'A slow climb becomes momentum. Make connections and build something that can last.',goals:[['people','Meet two different residents in one game day'],['errand','Complete a household shopping errand'],['career','Complete work on three different game days, or open an in-game business']]}
]);
export {CHAPTERS};
const flags=['ready','meal','commute','work','household','savings','people','errand','career'];
export function storyState(s){
 if(!s.struggleStory||typeof s.struggleStory!=='object'||Array.isArray(s.struggleStory))s.struggleStory={flags:{},workDays:[],complete:[]};
 const st=s.struggleStory;if(!st.flags||typeof st.flags!=='object'||Array.isArray(st.flags))st.flags={};
 if(!Array.isArray(st.workDays))st.workDays=[];if(!Array.isArray(st.complete))st.complete=[];
 return st;
}
export function storyUpdate(s){
 if(!s)return false;
 const before=JSON.stringify(s.struggleStory??null),st=storyState(s),paid=s.dailyLife?.day===s.day?s.dailyLife.paid||{}:{};
 for(const name of ['ready','meal','commute','work','household','people','errand'])if(paid[name]===true)st.flags[name]=true;
 if(paid.work===true&&Number.isInteger(s.day)&&!st.workDays.includes(s.day))st.workDays.push(s.day);
 if(Number.isFinite(s.bankBalance)&&s.bankBalance>=500)st.flags.savings=true;
 if(st.workDays.length>=3||Array.isArray(s.biz)&&s.biz.length>0)st.flags.career=true;
 // Completion in story order, once per chapter. Existing saves may already meet goals.
 for(const c of CHAPTERS){if(!c.goals.every(([k])=>st.flags[k]===true))break;if(!st.complete.includes(c.id))st.complete.push(c.id)}
 return before!==JSON.stringify(st);
}
export function storyView(s){const st=storyState(s);return {complete:CHAPTERS.filter(c=>st.complete.includes(c.id)).length,current:CHAPTERS.find(c=>!st.complete.includes(c.id))||null,flags:st.flags,workDays:st.workDays.length}}

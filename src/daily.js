// Daily objectives are earned by playing, not simply clicking a claim button.
// The day and action IDs are saved with the existing character state.
export const DAILY = [
 {id:'ready',label:'Get ready for the day',desc:'Freshen up at the washbasin in your own home.',target:1,reward:15},
 {id:'commute',label:'Morning commute',desc:'Complete a Local, Metro, city bus or shared auto ride.',target:1,reward:120},
 {id:'work',label:'Earn a living',desc:'Finish a work shift or manage your business.',target:1,reward:250},
 {id:'meal',label:'Take a break',desc:'Buy a meal or chai.',target:1,reward:70},
 {id:'people',label:'Neighbourhood connections',desc:'Meet two different people today.',target:2,reward:100},
 {id:'errand',label:'Run an errand',desc:'Buy a non-food item from a street vendor or general store.',target:1,reward:25},
 {id:'household',label:'Take care of home',desc:'Cook a meal in your kitchen or settle an outstanding bill.',target:1,reward:30},
 {id:'wellbeing',label:'Make time for yourself',desc:'Relax in a park or finish a session at Strike City.',target:1,reward:35},
 {id:'sleep',label:'Rest for tomorrow',desc:'Sleep at your own home to finish the day.',target:1,reward:20}
];
export function dailyState(state){
 if(!state.dailyLife||state.dailyLife.day!==state.day) state.dailyLife={day:state.day,progress:{},paid:{}};
 return state.dailyLife;
}
export function dailyEvent(state,id,key){
 const m=DAILY.find(m=>m.id===id);if(!m||!state)return null;
 const d=dailyState(state);d.progress[id]||=[];
 if(!d.progress[id].includes(key))d.progress[id].push(key);
 if(d.progress[id].length<m.target||d.paid[id])return null;
 d.paid[id]=true;return m;
}
export function dailyCount(state){const d=dailyState(state);return DAILY.filter(m=>d.paid[m.id]).length}

// Fictional adult characters only. Relationships are mutual and never bought.
// Family milestones are non-explicit, with appointments and in-game care costs.
export const ADULTS=new Set(['Meera','Neha','Reena','Pooja','Vikram','Aarav','Kabir','Arjun','Sameer']);
export function familyState(s){return s.family||=( {partner:null,dates:0,affinity:{},child:null,pregnancy:null,donations:{}} )}
export function canDate(s,n){return ADULTS.has(n.name)&&(s.friends?.[n.id]||0)>=3}
export function dateResult(s,n){
 const f=familyState(s);f.lastDateDay||={};if(!canDate(s,n)||f.partner&&f.partner.id!==n.id||f.lastDateDay[n.id]===s.day)return false;f.lastDateDay[n.id]=s.day;
 f.affinity[n.id]=(f.affinity[n.id]||0)+1;f.dates++;
 if(f.affinity[n.id]>=3&&!f.partner)f.partner={id:n.id,name:n.name,since:s.day};
 return true;
}
export function startFamily(s){const f=familyState(s);if(!f.partner||f.child||f.pregnancy||(f.affinity[f.partner.id]||0)<5)return false;f.pregnancy={due:s.day+7,visits:0};return true}
export function deliverBaby(s){const f=familyState(s);if(!f.pregnancy||f.pregnancy.due>s.day||f.pregnancy.visits<1)return false;f.child={name:'Baby',born:s.day};f.pregnancy=null;return true}

// Jobs, companies and the money ledger. All company and app names are made up for the game.
export const COMPANIES=[
 {id:'kalpana',name:'Kalpana Brand Works',sector:'Brand & ad agency',spot:'luxWork',formal:true,from:10,to:19,
  roles:[['Junior designer',4200,1],['Brand strategist',12000,1],['Creative director',21000,3]]},
 {id:'lotus',name:'Lotus Ledger Services',sector:'Accounts & payroll firm',spot:'midWork',formal:true,from:9,to:18,
  roles:[['Data entry operator',1300,1],['Office executive',2600,1],['Accounts manager',4800,2]]},
 {id:'rafiq',name:'Rafiq General Store',sector:'Kirana & home delivery',spot:'poorWork',formal:false,from:8,to:21,
  roles:[['Delivery helper',600,1],['Shop assistant',800,1],['Store in-charge',1400,2]]},
 {id:'naaw',name:'NAAW Sneakers',sector:'Sneaker retail',spot:'naawSneakers',formal:true,from:10,to:22,
  roles:[['Sales associate',1500,1],['Senior sneaker stylist',2600,2],['Store manager',5200,3]]},
 {id:'chai',name:'Anita Tai’s Chai',sector:'Chai & snacks stall',spot:'chai',formal:false,from:6,to:15,
  roles:[['Stall helper',500,1],['Cook',750,2]]}
];
export const JOB_APP='KaamKhoj';
export const GIG_APP='Khaana Express Partner';
const DEFAULT={lux:['kalpana',1],mid:['lotus',1],poor:['rafiq',1]};
export function defaultJob(path){const [c,r]=DEFAULT[path];return makeJob(c,r)}
// keep old saves in step with today's pay
export function refreshJob(job){const c=COMPANIES.find(x=>x.id===job?.company);if(!c)return job;const r=c.roles[job.roleIndex]||c.roles[0];return {...job,role:r[0],wage:r[1],from:c.from,to:c.to,formal:c.formal,name:c.name,spot:c.spot}}
export function makeJob(cid,ri){const c=COMPANIES.find(x=>x.id===cid),r=c.roles[ri];return {company:c.id,name:c.name,role:r[0],wage:r[1],spot:c.spot,from:c.from,to:c.to,formal:c.formal,roleIndex:ri}}
export function companyOf(job){return COMPANIES.find(c=>c.id===job.company)}
// Payslip for one shift: formal jobs deduct provident fund (kept as savings) and income tax at source.
export function payslip(job,gross){const lines=[['Shift salary · '+job.name,gross]];let pf=0,tds=0;if(job.formal){pf=Math.round(gross*.12);lines.push(['PF katauti (savings mein jama)',-pf])}if(gross>=10000){tds=Math.round(gross*.2);lines.push(['Income tax (TDS)',-tds])}else if(gross>=3000){tds=Math.round(gross*.1);lines.push(['Income tax (TDS)',-tds])}else if(job.formal&&gross>=1500){tds=Math.round(gross*.05);lines.push(['Income tax (TDS)',-tds])}return {lines,net:gross-pf-tds,pf,tds}}
// What a household pays every day, split into the real reasons.
const BILLS={
 lux:[['Ghar ka kiraya · Sea View Residence (₹1.8 lakh/mahina)',6000,'rent'],['Society maintenance',500,'bills'],['Bijli bill (AC wala ghar)',700,'bills'],['Phone + WiFi',100,'bills'],['Ration, doodh aur kaamwali',500,'food']],
 mid:[['Ghar ka kiraya · Shanti Apartments (₹30,000/mahina)',1000,'rent'],['Bijli + paani',150,'bills'],['Phone + WiFi',40,'bills'],['Ration aur doodh',260,'food']],
 poor:[['Kholi ka kiraya · Ganesh Chawl (₹7,000/mahina)',230,'rent'],['Bijli (shared meter)',45,'bills'],['Phone recharge',15,'bills'],['Ration',90,'food']]
};
export function dailyBills(path){return BILLS[path]||BILLS.mid}
export const CAT_LABEL={salary:'Salary',gig:'Gig kamai',rent:'Kiraya',bills:'Bills',food:'Khaana',travel:'Safar',shopping:'Shopping',fine:'Fine/nuksaan',cheat:'Cheat',business:'Business',mission:'Mission inaam',other:'Aur'};
// Interview: chance grows with skill, mood and how far the role is above your level.
export function interviewChance(state,role){const need=role[2];const lv=state.level||1;let p=.45+(state.skill||0)/200+(state.mood||50)/400-(need-lv)*.3;if(need>lv+1)p=0;return Math.max(0,Math.min(.95,p))}
export const INTERVIEW_Q=[
 ['Apne baare mein batao.','Main mehnati hoon, time pe aata hoon aur seekhne ko ready hoon.','Kuch khaas nahi, bas paise chahiye.'],
 ['Pressure mein kaise kaam karte ho?','List bana ke ek ek kaam khatam karta hoon.','Main pressure mein kaam nahi karta.'],
 ['Customer gussa ho toh kya karoge?','Shaanti se suno, maafi maango, aur problem solve karo.','Usko bol dunga baad mein aana.'],
 ['Hum tumhe kyun lein?','Mera experience aur attitude is kaam ke liye fit hai.','Kyunki aur koi nahi mila hoga.']
];

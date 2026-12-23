// Businesses you can own, meetings that change how they do, and NAAW brand missions with rewards.
// All business names are made up for the game.
export const BIZ_APP='Mera Dhanda';
export const BUSINESSES=[
 {id:'vadapav',name:'Vada pav thela',for:['poor','mid','lux'],setup:12000,spot:'chai',sales:[1400,2600],costs:[['Kachcha maal (aloo, besan, pav)',.42],['Gas cylinder ka hissa',.06]],staff:0,rent:60,rentWhy:'BMC hawker fee'},
 {id:'kirana',name:'Kirana store',for:['mid','lux'],setup:150000,spot:'poorWork',sales:[5000,9500],costs:[['Maal ki kharidi (wholesale)',.68]],staff:500,rent:700,rentWhy:'Dukaan ka kiraya'},
 {id:'cloudkitchen',name:'Cloud kitchen (Khaana Express pe)',for:['mid','lux'],setup:250000,spot:'midWork',sales:[6000,14000],costs:[['Raw material',.34],['Khaana Express commission',.22],['Packaging',.05]],staff:900,rent:800,rentWhy:'Kitchen ka kiraya'},
 {id:'cafe',name:'Chhota cafe',for:['lux'],setup:1200000,spot:'coffee3',sales:[18000,36000],costs:[['Coffee beans, doodh, bakery',.3],['Bijli aur paani',.05]],staff:4000,rent:3500,rentWhy:'Cafe ka kiraya (Lower Parel)'},
 {id:'resale',name:'Sneaker resale studio',for:['lux'],setup:2000000,spot:'naawExperience',sales:[20000,60000],costs:[['Stock kharidi',.55],['Shipping',.04]],staff:3000,rent:4000,rentWhy:'Studio ka kiraya'}
];
export const MEETINGS=[
 {kind:'supplier',who:'Supplier · Mehta Traders',purpose:'Kachcha maal sasta karne ki baat',effect:'cost',value:.12,days:7},
 {kind:'investor',who:'Investor · Rhea Kapoor',purpose:'Business mein paisa lagane ki baat',effect:'cash',value:.25,days:0},
 {kind:'client',who:'Bada client · Hotel Sagar',purpose:'Roz ka bulk order',effect:'sales',value:.2,days:7}
];
// One day of trading: returns the itemised lines that hit the ledger.
export function businessDay(b,biz,managed,boosts,rnd=Math.random){
 const base=b.sales[0]+(b.sales[1]-b.sales[0])*rnd();const sales=Math.round(base*(managed?1:.72)*(1+(boosts.sales||0)));
 const lines=[['Bikri · '+b.name,sales]];for(const [why,k] of b.costs)lines.push([why,-Math.round(sales*k*(1-(boosts.cost||0)))]);
 if(b.staff)lines.push(['Staff ki tankhwah',-b.staff]);lines.push([b.rentWhy,-b.rent]);
 return lines}
// NAAW brand missions: what to do, how it is checked, and the reward.
export const MISSIONS=[
 {id:'firstpair',title:'Pehla NAAW pair',how:'NAAW Sneakers ya Experience Centre se koi bhi NAAW joota khareedo.',reward:500,rewardWhy:'₹500 cashback'},
 {id:'tryon',title:'Experience Centre ghoomo',how:'NAAW Experience Centre jao aur koi joota haath mein utha ke dekho.',reward:300,rewardWhy:'₹300 voucher'},
 {id:'talk',title:'NAAW ki baat failao',how:'3 logon se NAAW ke baare mein baat karo (chat mein “NAAW” likho).',reward:1000,rewardWhy:'₹1,000 ambassador bonus',count:3},
 {id:'post',title:'Chaupal pe NAAW post',how:'Chaupal app pe NAAW ke baare mein post karo.',reward:800,rewardWhy:'₹800 creator reward'},
 {id:'parcel',title:'NAAW parcel delivery',how:'NAAW Sneakers se parcel uthao aur customer tak 3 minute mein pahunchao.',reward:1500,rewardWhy:'₹1,500 delivery inaam'},
 {id:'shift',title:'NAAW store pe ek shift',how:'NAAW Sneakers mein naukri lo aur ek shift poori karo.',reward:1000,rewardWhy:'₹1,000 joining bonus'},
 {id:'drop',title:'Shaam ka sneaker drop',how:'Shaam 6 se 8 ke beech NAAW Sneakers pahuncho, naya drop wahi milta hai.',reward:2000,rewardWhy:'₹2,000 drop credit'}
];

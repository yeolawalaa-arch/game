// Local fictional account. No real currency, payments, identity, network or interest.
const amountOK=n=>Number.isSafeInteger(n)&&n>=0;
const positive=n=>Number.isSafeInteger(n)&&n>0;
const error=message=>({ok:false,message});
export function initEconomy(state){
 if(state.bankBalance==null)state.bankBalance=0;
 if(!Array.isArray(state.bankTransfers))state.bankTransfers=[];
 if(!Array.isArray(state.tx))state.tx=[];
 if(state.earned==null)state.earned=0;
 if(state.spent==null)state.spent=0;
 return state;
}
export function balanceOf(state){
 const cash=state.cash,bank=state.bankBalance??0;
 return amountOK(cash)&&amountOK(bank)&&amountOK(cash+bank)?{cash,bank,total:cash+bank}:null;
}
export function parseGameAmount(value){
 if(typeof value==='number')return positive(value)?value:null;
 if(typeof value!=='string'||!/^\d+$/.test(value.trim()))return null;
 const n=Number(value.trim());return positive(n)?n:null;
}
function retainedFlow(state,day){
 let income=0,expense=0;
 for(const row of state.tx||[]){if(row.d!==day||!Number.isSafeInteger(row.v))continue;if(row.v>0)income+=row.v;else expense-=row.v;}
 return {day,income,expense,partial:(state.tx||[]).length>=160&&state.tx[159]?.d===day};
}
export function currentFlow(state){
 const f=state.dailyCashFlow;
 return f?.day===state.day&&amountOK(f.income)&&amountOK(f.expense)?{...f}:retainedFlow(state,state.day);
}
export function transferGameCash(state,direction,raw){
 initEconomy(state);
 const amt=parseGameAmount(raw),b=balanceOf(state);
 if(!['deposit','withdraw'].includes(direction))return error('Choose deposit or withdrawal.');
 if(amt===null)return error('Enter a positive whole rupee amount (digits only).');
 if(!b)return error('Invalid saved balance; transfer cannot continue.');
 const source=direction==='deposit'?b.cash:b.bank;
 if(amt>source)return error('Insufficient '+(direction==='deposit'?'wallet':'savings')+' balance.');
 const cash=b.cash+(direction==='deposit'?-amt:amt),bank=b.total-cash;
 if(!amountOK(cash)||!amountOK(bank)||cash+bank!==b.total)return error('Balance could not be validated.');
 state.cash=cash;state.bankBalance=bank;
 state.bankTransfers=[{d:state.day,t:Math.round(state.time),direction,amount:amt,cash,bank},...state.bankTransfers].slice(0,120);
 return {ok:true,amount:amt,cash,bank,total:b.total};
}
// Actual income/expense, unlike transfers. Keep exact daily flow after migration even
// if the recent transaction display rolls over. Older save reconstruction can be partial.
export function recordGameCash(state,raw,reason,category){
 initEconomy(state);
 if(typeof raw!=='number'||!Number.isFinite(raw))return error('Invalid game transaction.');
 const val=Math.round(raw),b=balanceOf(state);
 if(!Number.isSafeInteger(val)||!b)return error('Invalid saved balance or game transaction.');
 if(val<0&&b.cash< -val)return {ok:false,short:-val-b.cash,message:'Insufficient wallet balance.'};
 const next=b.cash+val,earned=state.earned+Math.max(0,val),spent=state.spent+Math.max(0,-val),flow=currentFlow(state);
 const income=flow.income+Math.max(0,val),expense=flow.expense+Math.max(0,-val);
 if(![next,next+b.bank,earned,spent,income,expense].every(amountOK))return error('Game balance limit reached.');
 if(!val)return {ok:true,val:0};
 state.cash=next;state.earned=earned;state.spent=spent;
 state.dailyCashFlow={day:state.day,income,expense,partial:!!flow.partial};
 state.tx=[{d:state.day,t:Math.round(state.time),v:val,r:reason,c:category},...state.tx].slice(0,160);
 return {ok:true,val};
}
export function bankSummary(state){const b=balanceOf(state),flow=currentFlow(state);return {balances:b,flow,businessCount:Array.isArray(state.biz)?state.biz.length:0,inventoryCount:Array.isArray(state.inventory)?state.inventory.length:0}}

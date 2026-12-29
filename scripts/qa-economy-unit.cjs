const {buildSync}=require('esbuild'),assert=require('node:assert/strict'),fs=require('fs'),os=require('os'),path=require('path');
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'economy-test-'));const file=path.join(dir,'bank.cjs');
try{
 buildSync({entryPoints:[path.join(__dirname,'../src/economy-bank.js')],bundle:true,platform:'node',format:'cjs',outfile:file,logLevel:'silent'});
 const b=require(file),s={cash:85000,day:1,time:420,earned:0,spent:0,tx:[],inventory:['x'],biz:['y']};b.initEconomy(s);
 assert.equal(s.bankBalance,0); assert.deepEqual(b.balanceOf(s),{cash:85000,bank:0,total:85000});
 for(const value of ['-1','0','1.1','NaN','1e6','Infinity','10000000000000000000000','',-1,NaN,Infinity,100000]){const old=JSON.stringify(s);assert.equal(b.transferGameCash(s,'deposit',value).ok,false,String(value));assert.equal(JSON.stringify(s),old)}
 assert(b.transferGameCash(s,'deposit',' 5000 ').ok);assert.deepEqual(b.balanceOf(s),{cash:80000,bank:5000,total:85000});assert.equal(s.earned,0);assert.equal(s.spent,0);assert.equal(s.tx.length,0);
 assert(!b.transferGameCash(s,'withdraw','5001').ok);assert(b.transferGameCash(s,'withdraw','1250').ok);assert.deepEqual(b.balanceOf(s),{cash:81250,bank:3750,total:85000});assert.equal(s.bankTransfers.length,2);
 assert(b.recordGameCash(s,1000,'salary','salary').ok);assert(b.recordGameCash(s,-230,'lunch','food').ok);assert.equal(s.earned,1000);assert.equal(s.spent,230);assert.deepEqual(b.currentFlow(s),{day:1,income:1000,expense:230,partial:false});
 for(let i=0;i<200;i++)assert(b.recordGameCash(s,1,'test','other').ok);assert.equal(s.tx.length,160);assert.equal(b.currentFlow(s).income,1200);
 s.day=2;assert.equal(b.currentFlow(s).income,0);assert(b.recordGameCash(s,50,'test','other').ok);assert.equal(b.currentFlow(s).income,50);const snapshot=JSON.parse(JSON.stringify(s));b.initEconomy(snapshot);assert.deepEqual(b.bankSummary(snapshot),b.bankSummary(s));
 for(const v of [NaN,Infinity,-1e12,Number.MAX_SAFE_INTEGER+1]){const old=JSON.stringify(s);assert(!b.recordGameCash(s,v,'bad','other').ok);assert.equal(JSON.stringify(s),old)}
 const legacy={cash:100,day:3,time:100,tx:[{d:3,v:25},{d:3,v:-10},{d:2,v:11}],earned:36,spent:10};b.initEconomy(legacy);assert.equal(b.currentFlow(legacy).income,25);assert.equal(b.currentFlow(legacy).expense,10);assert(b.transferGameCash(legacy,'deposit','100').ok);assert.equal(legacy.earned,36);assert.equal(legacy.spent,10);
 console.log('PASS unit: old-save migration, amount validation, overdraft protection, conservation, separated transfers, capped ledger with exact day flow, save round-trip')
}finally{fs.rmSync(dir,{recursive:true,force:true})}

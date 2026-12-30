const assert=require('node:assert/strict'),esbuild=require('esbuild'),Module=require('node:module');
const m=new Module('qa-v16');m._compile(esbuild.buildSync({entryPoints:['src/licensedProps.js'],bundle:true,format:'cjs',write:false,platform:'node'}).outputFiles[0].text,'qa-v16');const {licenseStatus,issuePropPermit,buyDisplayProp,LICENSE_DAYS,LICENSE_FEE,PROP_ITEMS}=m.exports;
const s={day:1,cash:5000,inventory:[],law:{cases:[],resolved:0,next:1}};let debit=0;const charge=n=>{if(s.cash<n)return false;s.cash-=n;debit+=n;return true};
assert(!buyDisplayProp(s,PROP_ITEMS[0].id,charge).ok);assert.equal(debit,0);
s.law.cases.push({id:1,status:'reported'});assert(!issuePropPermit(s,charge).ok);s.law.cases[0].status='closed';let cash=s.cash;assert(issuePropPermit(s,charge).ok);assert.equal(s.cash,cash-LICENSE_FEE);assert(!issuePropPermit(s,charge).ok);assert(licenseStatus(s).active);
assert(!buyDisplayProp(s,'fake',charge).ok);cash=s.cash;assert(buyDisplayProp(s,PROP_ITEMS[0].id,charge).ok);assert.equal(s.cash,cash-PROP_ITEMS[0].price);assert.equal(s.inventory.length,1);assert(s.inventory[0].displayOnly);assert(!s.inventory[0].equipped);assert(!buyDisplayProp(s,PROP_ITEMS[0].id,charge).ok);
s.day=LICENSE_DAYS+1;assert(!licenseStatus(s).active);assert(!buyDisplayProp(s,PROP_ITEMS[1].id,charge).ok);assert(issuePropPermit(s,charge).ok);s.cash=0;assert(!buyDisplayProp(s,PROP_ITEMS[1].id,charge).ok);
const saved=JSON.parse(JSON.stringify(s));assert(licenseStatus(saved).active);assert.equal(saved.inventory[0].propId,PROP_ITEMS[0].id);assert(!licenseStatus({day:1,propPermit:{issued:1,expires:999}}).active);
console.log('PASS game-only permit, pending incident, renewal, expiry, unknown item, insufficient funds, duplicate, persistence and inventory');

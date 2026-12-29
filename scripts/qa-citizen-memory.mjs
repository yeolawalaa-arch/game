import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const src=readFileSync(new URL('../src/citizenMemory.js',import.meta.url),'utf8');
const m=await import('data:text/javascript;base64,'+Buffer.from(src).toString('base64'));
const n={id:'citizen-1',name:'Meera',role:'Commuter'};
let s={name:'Addy',day:1,time:480};
assert.equal(m.rememberCitizen(s,n,'',true),null);
assert.equal(m.socialResponse(s,n,'Can I buy chai?',0),null);
assert.equal(m.socialResponse(s,n,'salary',0),null);
assert.equal(m.socialResponse(s,{...n,indoor:'court'},'hello',0),null);
for(const [lang,query,topic] of [['hinglish','Kaise ho?','greet'],['hi','मौसम कैसा है?','weather'],['mr','आजचा बेत काय?','plans'],['en','Thank you','thanks']]){
 s.dialogLanguage=lang;
 const result=m.socialResponse(s,n,query,0);
 assert.equal(result.topic,topic);assert.ok(result.reply.length>9);
 m.rememberCitizen(s,n,result.topic);
 assert.equal(s.citizenMemories[n.id].last,topic);
}
s=JSON.parse(JSON.stringify(s));s.day=2;
const prior=m.rememberCitizen(s,n,'',true);
assert.match(m.citizenGreeting(s,n,prior,'Hi'),/your thanks/);
assert.equal(s.citizenMemories[n.id].visits,2);
assert.ok(!JSON.stringify(s).includes('Kaise ho?'));
for(let i=0;i<150;i++)m.rememberCitizen(s,{id:'id'+i},'mood',true);
assert.equal(Object.keys(s.citizenMemories).length,80);
console.log('PASS four-language contextual small talk, persistent bounded topic memory, transactional guard');

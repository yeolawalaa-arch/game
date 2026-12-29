// Bounded local game memory; stores only topic labels, never raw player messages.
export const LANGUAGES=Object.freeze({hinglish:'Hinglish',hi:'हिन्दी',mr:'मराठी',en:'English'});
export const languageOf=s=>Object.hasOwn(LANGUAGES,s?.dialogLanguage)?s.dialogLanguage:'hinglish';
const rules=[
 ['mood',/tired|sad|stress|tension|thak|dukhi|दुख|थक|परेशान|उदास|काळजी/iu],
 ['weather',/weather|rain|monsoon|baarish|mausam|barish|मौसम|बारिश|पाऊस|हवामान/iu],
 ['plans',/\b(plan|plans|today|day|aaj|din)\b|आज|दिन/iu],
 ['thanks',/thanks|thank you|shukriya|dhany|धन्यवाद|आभार/iu],
 ['friendship',/friend|dost|दोस्त|मित्र|मैत्री/iu],
 ['identity',/\b(name|naam)\b|नाम|नाव|who are you/iu],
 ['greet',/^(hello|hi|hey|kaise ho|kaisa hai|kya haal|namaste|good morning|good evening|aap kaise ho|namaskar)\b|नमस्ते|नमस्कार|कैसे हो|कसे आहात/iu],
 ['work',/work|job|kaam|naukri|काम|नौकरी|नोकरी/iu],
 ['money',/paisa|salary|money|budget|rent|पैसा|पगार|भाडे/iu],
 ['travel',/train|local|travel|mumbai|metro|bus|मुंबई|प्रवास/iu],
 ['family',/family|ghar|home|घर|कुटुंब/iu],
 ['food',/chai|tea|thali|khana|food|lunch|चाय|चहा|जेवण|खाना/iu]
];
const labels={
 hinglish:{mood:'energy aur mood',weather:'mausam',plans:'aaj ke plans',thanks:'tumhari shukriya wali baat',friendship:'dosti',identity:'pehchaan',greet:'hello',work:'kaam',money:'budget',travel:'safar',family:'ghar',food:'khaana'},
 hi:{mood:'तुम्हारा हाल',weather:'मौसम',plans:'आज की योजना',thanks:'धन्यवाद',friendship:'दोस्ती',identity:'परिचय',greet:'नमस्ते',work:'काम',money:'बजट',travel:'सफ़र',family:'परिवार',food:'खाना'},
 mr:{mood:'तुझी तब्येत',weather:'हवामान',plans:'आजचा बेत',thanks:'आभार',friendship:'मैत्री',identity:'ओळख',greet:'नमस्कार',work:'काम',money:'बजेट',travel:'प्रवास',family:'कुटुंब',food:'जेवण'},
 en:{mood:'how you felt',weather:'the weather',plans:'your plans',thanks:'your thanks',friendship:'friendship',identity:'getting to know each other',greet:'our hello',work:'work',money:'your budget',travel:'travel',family:'family',food:'food'}
};
const safeTopic=t=>Object.hasOwn(labels.en,t)?t:'';
export function topicOf(text){const q=String(text).slice(0,400);return rules.find(([,r])=>r.test(q))?.[0]||''}
export function rememberCitizen(s,n,topic='',visit=false){
 const id=String(n?.id||'').slice(0,80);if(!id||['__proto__','constructor','prototype'].includes(id))return null;
 const book=s.citizenMemories&&typeof s.citizenMemories==='object'&&!Array.isArray(s.citizenMemories)?s.citizenMemories:(s.citizenMemories={});
 const day=Math.max(1,Math.min(999999,Number(s.day)||1)),old=Object.hasOwn(book,id)?book[id]:null;
 const record={visits:Math.min(9999,Math.max(0,Number(old?.visits)||0)+(visit?1:0)),turns:Math.min(9999,Math.max(0,Number(old?.turns)||0)+(topic?1:0)),day,last:safeTopic(topic)||safeTopic(old?.last),language:languageOf(s)};
 book[id]=record;const ids=Object.keys(book);if(ids.length>80){ids.sort((a,b)=>(Number(book[a]?.day)||0)-(Number(book[b]?.day)||0));for(const key of ids.filter(k=>k!==id).slice(0,ids.length-80))delete book[key]}
 return old;
}
export function citizenGreeting(s,n,previous,fallback){
 const lang=languageOf(s),name=s.name||'friend',topic=previous?.last?labels[lang][safeTopic(previous.last)]:null;
 if(previous?.visits&&topic)return {hinglish:`Arre ${name}, phir mil gaye! Last time ${topic} ki baat hui thi. Aaj kya haal hai?`,hi:`फिर मिलकर अच्छा लगा, ${name}! पिछली बार ${topic} की बात हुई थी। आज कैसा दिन है?`,mr:`पुन्हा भेटून छान वाटलं, ${name}! मागच्या वेळी ${topic} याबद्दल बोललो. आज कसा दिवस आहे?`,en:`Good to see you again, ${name}. We talked about ${topic} last time. How is your day going?`}[lang];
 return lang==='hinglish'?fallback:{hi:`नमस्ते, मैं ${n.name} हूँ। आपका दिन कैसा जा रहा है?`,mr:`नमस्कार, मी ${n.name}. आजचा दिवस कसा चाललाय?`,en:`Hi, I'm ${n.name}. How's your day going?`}[lang];
}
// Only non-transactional social topics are handled here; existing role/job/shop logic stays authoritative.
export function socialResponse(s,n,text,turn=0){
 const topic=topicOf(text),lang=languageOf(s),q=String(text).toLowerCase();
 if(n.indoor||n.name==='Anita Tai'||n.name==='Rafiq')return null;
 if(/salary|money|job|work|food|chai|thali|promotion|kaam|naukri|rent|paise|buy|purchase|price|mission|sneaker|naaw|train|metro|bus|hospital|काम|नोकरी|चाय|चहा|खाना|जेवण|पैसा|किराया/.test(q))return null;
 const hours=Number(s.time)||0,busy=hours>=450&&hours<1080,commuter=n.role==='Commuter';
 const choices={
  greet:{hinglish:[commuter?'Local ka rush khatam hua, ab thoda aaram. Tum kaise ho?':'Main theek hoon. Tumhara aaj ka din kaisa hai?','Achha laga tumse milke. Aaj kahan ja rahe ho?'],hi:['मैं ठीक हूँ। आप कैसे हैं?','आपसे मिलकर अच्छा लगा। आज कहाँ जा रहे हैं?'],mr:['मी ठीक आहे. तुम्ही कसे आहात?','भेटून छान वाटलं. आज कुठे निघालात?'],en:['Doing well, thanks. How about you?','Nice to see you. Where are you headed today?']},
  mood:{hinglish:['Arre, Mumbai ke rush mein kabhi thakna normal hai. Thoda baith kar saans lo.','Aaram se, dost. Ek chhota break le lo.'],hi:['मुंबई की भागदौड़ में थक जाना स्वाभाविक है। थोड़ा आराम कर लो।','अपना ख्याल रखो। कुछ देर बैठो और आराम करो।'],mr:['मुंबईच्या धावपळीत दमायला होतंच. थोडा आराम कर.','स्वतःची काळजी घे. जरा वेळ बस.'],en:['Mumbai can get exhausting. Take a quiet break.','Take care of yourself. A little rest might help.']},
  weather:{hinglish:['Samundar ke paas hawa achhi lagti hai. Mausam badle toh road par dhyan rakhna.'],hi:['समुद्र के पास हवा अच्छी लगती है। मौसम बदले तो सड़क पर ध्यान रखना।'],mr:['समुद्राजवळ छान वारा असतो. पाऊस आला तर रस्त्यावर काळजी घे.'],en:['The sea breeze is lovely. Keep an eye on the roads when the weather changes.']},
  plans:{hinglish:[busy?'Abhi din busy hai. Shaam ko ghar ya seafront par aaram karunga.':'Ab ghar jaakar thoda rest. Kal phir naya din.'],hi:[busy?'अभी दिन व्यस्त है। शाम को आराम करने का मन है।':'अब घर जाकर आराम करूँगा।'],mr:[busy?'आत्ता दिवस गडबडीचा आहे. संध्याकाळी थोडा आराम करेन.':'आता घरी जाऊन आराम करेन.'],en:[busy?'Busy day so far. I hope to unwind later.':'I am winding down for the day.']},
  thanks:{hinglish:['Arre koi baat nahi, dost!'],hi:['कोई बात नहीं, दोस्त!'],mr:['काही हरकत नाही, मित्रा!'],en:['Anytime. Happy to help!']},
  friendship:{hinglish:['Bilkul dost. Kabhi seafront pe baith kar baat karenge.'],hi:['ज़रूर दोस्त। कभी समुद्र के पास बैठकर बात करेंगे।'],mr:['नक्कीच मित्रा. कधीतरी समुद्राजवळ बसून गप्पा मारूया.'],en:['Of course. Let’s catch up by the seafront sometime.']},
  identity:{hinglish:[`Main ${n.name} hoon. Yahin Mumbai mein rehta hoon.`],hi:[`मैं ${n.name} हूँ। मुंबई में रहता हूँ।`],mr:[`मी ${n.name}. इथे मुंबईत राहतो.`],en:[`I'm ${n.name}, a local resident.`]}
 };
 const lines=choices[topic]?.[lang];return lines?{topic,reply:lines[(turn%lines.length+lines.length)%lines.length]}:null;
}
export function socialChoices(lang){return ({hi:['नमस्ते','आज क्या योजना है?','मौसम कैसा है?','धन्यवाद'],mr:['नमस्कार','आजचा बेत काय?','हवामान कसे आहे?','आभार'],en:['Hello','What are your plans today?','How is the weather?','Thank you']})[lang]||null}

// Local speech and viseme timing. No account, microphone, external API or remote dialogue model.
const cap=(n,a,b)=>Math.max(a,Math.min(b,n));
const now=()=>performance.now()/1000;
const vowel=/[aeiouāīūएऐओऔअआइईउऊऋेैोौंािीुूृ]/i;
const round=/[ouwओऔउऊोौुू]/i;
const lips=/[bmpमबप]/i;
const pause=/[\s,.!?;:।…—]/;
export function speechDuration(text){return cap(String(text).trim().split(/\s+/).length*.34+.16+(String(text).match(/[.!?।]/g)||[]).length*.14,.45,21)}
export function viseme(text,progress,phase=0){
 const a=Array.from(String(text));if(!a.length||progress<0||progress>=1)return {jaw:0,round:0,smile:0,beat:0};
 const k=cap(progress*a.length,0,a.length-.0001),i=Math.floor(k),x=a[i],next=a[i+1]||'',f=k-i;
 if(pause.test(x))return {jaw:.025,round:0,smile:.03,beat:0};
 const mouth=lips.test(x)?.04:vowel.test(x)?.78:.35,rr=round.test(x)?.74:0;
 let jaw=mouth*(.55+.45*Math.sin(Math.PI*f));
 if(lips.test(next)&&f>.65)jaw*=1-(f-.65)*1.8;
 return {jaw:cap(jaw,0,1),round:rr*(.5+.5*Math.sin(Math.PI*f)),smile:/[ieईइेीि]/i.test(x)?.45:.06,beat:(.3+.7*Math.sin(Math.PI*f))*Math.max(0,Math.sin(phase*2.1))};
}
export function beginVisualSpeech(person,text,t=now()){
 if(!person)return;person.talk={text:String(text),start:t,duration:speechDuration(text),boundary:0,boundaryTime:t,boundaryActive:false,finished:false};
}
export function endVisualSpeech(person){if(person?.talk){person.talk.finished=true;person.talk.end=now()}}
export function speechPose(person,activeText='',t=now()){
 const line=person.talk;
 if(!line||line.finished)return {jaw:0,round:0,smile:0,beat:0};
 const elapsed=t-line.start;let progress=elapsed/line.duration;
 if(line.boundaryActive){
  const source=Array.from(line.text),start=cap(line.boundary,0,Math.max(0,source.length-1));
  // Boundary gives the spoken word; interpolate vowels within it until the next callback.
  let end=start;while(end<source.length&&!pause.test(source[end]))end++;
  progress=(start+Math.min(Math.max(1,end-start)-.01,Math.max(0,t-line.boundaryTime)*13))/Math.max(1,source.length);
 }
 if(elapsed>Math.max(25,line.duration*2.0)||(!line.boundaryActive&&progress>=1)){endVisualSpeech(person);return {jaw:0,round:0,smile:0,beat:0}}
 return viseme(line.text,cap(progress,0,.9999),elapsed);
}
const femaleNames=/female|veena|lekha|isha|kiyara|neerja|swara|sangeeta|aditi|raveena|pooja|kavya|kalpana|moira|samantha|zira|amelie|ava|allison|karen|tessa|serena|victoria|susan/i;
const maleNames=/male|rishi|prabhat|madhur|arjun|ravi|hemant|rahul|daniel|alex|fred|tom|oliver|ryan|david|james|george/i;
function gender(name){if(femaleNames.test(name))return 'f';if(maleNames.test(name))return 'm';return ''}
function voiceScore(v,female,hindi){
 const lang=v.lang||'',name=v.name||'',sex=gender(name),desired=female?'f':'m';
 let score=(hindi?/^hi[-_]IN/i.test(lang)?24:/^en[-_]IN/i.test(lang)?8:0:/^en[-_]IN/i.test(lang)?24:/^hi[-_]IN/i.test(lang)?6:/^en/i.test(lang)?4:0);
 if(sex===desired)score+=11;else if(sex)score-=8;
 if(/natural|neural|premium|enhanced/i.test(name))score+=5;
 if(v.localService)score+=2;
 return score;
}
export function chooseVoice(voices,person,text,language){
 const female=!!(person?.opts?.hairLong??person?.hairLong),hindi=/[\u0900-\u097f]/.test(text);
 // Use Indian English for Latin Hinglish. Use Hindi for Devanagari, not a pitch-shifted wrong voice.
 const preferred=language==='mr'&&hindi?voices.filter(v=>/^mr[-_]/i.test(v.lang)):language==='hi'&&hindi?voices.filter(v=>/^hi[-_]/i.test(v.lang)):[];
 const compatible=preferred.length?preferred:voices.filter(v=>hindi?/^(hi|en)[-_]/i.test(v.lang):/^en[-_]/i.test(v.lang));
 if(language==='mr'&&hindi&&!preferred.length)return null;
 const pool=(compatible.length?compatible:voices).slice().sort((a,b)=>voiceScore(b,female,hindi)-voiceScore(a,female,hindi));
 return pool[0]||null;
}
export class VoiceDirector {
 constructor({synth=globalThis.speechSynthesis,Utterance=globalThis.SpeechSynthesisUtterance,status=()=>{}}={}){
  this.synth=synth;this.Utterance=Utterance;this.status=status;this.active=null;this.serial=0;
  // Warm up installed voices, which often arrive asynchronously.
  try{synth?.getVoices()}catch{}
 }
 stop({silent=false}={}){
  this.serial++;if(this.active)endVisualSpeech(this.active.person);
  this.active=null;try{this.synth?.cancel()}catch{};if(!silent)this.status('Listening');
 }
 speak(person,text,{enabled=true,volume=1,ambient=false,language}={}){
  this.stop({silent:true});const token=this.serial,clean=String(text).replace(/₹\s*([\d,]+)/g,'$1 rupees').replace(/\bNAAW\b/g,'Naaw').replace(/\s+/g,' ').trim();
  if(!clean)return;
  beginVisualSpeech(person,clean);const rec=this.active={person,text:clean,ambient,token,start:now(),audio:false};
  if(!ambient)this.status(enabled?'Speaking…':'Subtitles');
  if(!enabled||!this.synth||!this.Utterance)return;
  try{
   const voice=chooseVoice(this.synth.getVoices(),person,clean,language);if(!voice){if(!ambient)this.status('Subtitles · voice unavailable');return}
   const u=new this.Utterance(clean);u.voice=voice;u.lang=voice.lang;const seed=String(person.id||person.name||'x').split('').reduce((s,c)=>s+c.charCodeAt(0),0);
   u.rate=.94+(seed%7)*.018;u.pitch=.97+(seed%5)*.018;u.volume=cap(volume,0,1);
   u.onstart=()=>{if(this.serial!==token)return;beginVisualSpeech(person,clean);rec.audio=true;rec.start=now();if(!ambient)this.status('Speaking…')};
   u.onboundary=e=>{if(this.serial!==token||!person.talk)return;if(Number.isFinite(e.charIndex)){person.talk.boundary=e.charIndex;person.talk.boundaryTime=now();person.talk.boundaryActive=true}};
   u.onend=()=>{if(this.serial===token){endVisualSpeech(person);this.active=null;if(!ambient)this.status('Listening')}};
   u.onerror=()=>{if(this.serial!==token)return;rec.audio=false;if(person.talk){person.talk.boundaryActive=false;person.talk.start=now()}if(!ambient)this.status('Subtitles · voice unavailable')};
   rec.utterance=u;this.synth.speak(u);
  }catch{if(!ambient)this.status('Subtitles · voice unavailable')}
 }
 tick(){
  const a=this.active;if(!a)return;
  const line=a.person.talk;
  if(!line||line.finished||now()-a.start>Math.max(25,speechDuration(a.text)*2)){this.stop({silent:a.ambient});return}
  if(!a.audio&&now()-line.start>line.duration){this.stop({silent:a.ambient})}
 }
}

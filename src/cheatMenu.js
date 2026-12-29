/* The cheats are strictly local sandbox features, not real payments or online services. */
export const CHEAT_DETAILS=[
 ['PAISA','₹1,00,000 game cash','Add virtual rupees only.'],
 ['TAAKAT','Restore your stats','Set health, energy and mood to full.'],
 ['TURBO','Toggle turbo running','Faster sprint; press again to switch off.'],
 ['BAARISH','Rain weather','Switch the simulated city weather to rain.'],
 ['DHOOP','Clear weather','Switch the simulated city weather to clear.'],
 ['NAAWJOOTA','NAAW sneaker collection','Unlock the simulated NAAW sneaker inventory.'],
 ['GAADI','Summon a premium car','Place a car on a clear road nearby, if possible.'],
 ['RAAT','Night mode','Switch to simulated 9:00 PM.'],
 ['SUBAH','Morning mode','Switch to simulated 8:00 AM.']
];
export function normalizeCheat(v){return String(v||'').trim().toUpperCase().replace(/\s+/g,'')}
export const cheatMarkup=()=>'<div class="cheat-console"><div class="cheat-notice"><strong>Local sandbox</strong> · No real cash, purchases or online advantage. Codes modify only your current local life save.</div><form id="cheatForm"><label for="cheatInput">Enter a cheat code</label><div class="cheat-input-row"><input id="cheatInput" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="e.g. PAISA" maxlength="24" /><button class="primary" type="submit">Apply</button></div><div class="cheat-status" id="cheatStatus" aria-live="polite">Pick a code below or enter it manually.</div></form><div id="cheatCards" class="cheat-cards"></div></div>';
export function mountCheatConsole(root,{codes,activate}){
 const form=root.querySelector('#cheatForm'),input=root.querySelector('#cheatInput'),cards=root.querySelector('#cheatCards'),status=root.querySelector('#cheatStatus');
 function submitCode(value){
  const code=normalizeCheat(value);if(!Object.hasOwn(codes,code)){status.textContent='Unknown code. Choose one of the codes below.';status.classList.add('error');input.setAttribute('aria-invalid','true');return}
  status.classList.remove('error');input.removeAttribute('aria-invalid');input.value=code;activate(code);
 }
 form.onsubmit=e=>{e.preventDefault();submitCode(input.value)};
 for(const [code,title,desc] of CHEAT_DETAILS){if(!Object.hasOwn(codes,code))continue;const b=document.createElement('button');b.type='button';b.className='cheat-card';b.dataset.code=code;const group=document.createElement('span'),k=document.createElement('code'),t=document.createElement('b'),d=document.createElement('small'),arrow=document.createElement('span');k.textContent=code;t.textContent=title;d.textContent=desc;arrow.textContent='›';arrow.className='atlas-chevron';group.append(k,t,d);b.append(group,arrow);b.onclick=()=>submitCode(code);cards.append(b)}
}
